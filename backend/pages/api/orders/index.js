const { v4: uuidv4 } = require('uuid');
const prisma = require('../../../lib/prisma');
const { requireAuth } = require('../../../lib/auth');
const { sendOrderConfirmationEmail } = require('../../../lib/email');
const cors = require('../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'GET') {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { items: true, shippingAddress: true },
      orderBy: { createdAt: 'desc' },
    });
    return res.json(orders);
  }

  if (req.method === 'POST') {
    const { items, shippingAddressId, billingAddressId, notes } = req.body;

    if (!items?.length || !shippingAddressId || !billingAddressId)
      return res.status(400).json({ error: 'Items, shipping address, and billing address required' });

    // Validate addresses belong to user
    const [shipAddr, billAddr] = await Promise.all([
      prisma.address.findFirst({ where: { id: shippingAddressId, userId: req.user.id } }),
      prisma.address.findFirst({ where: { id: billingAddressId, userId: req.user.id } }),
    ]);
    if (!shipAddr || !billAddr)
      return res.status(400).json({ error: 'Invalid address' });

    // Fetch products and validate stock
    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({ where: { id: { in: productIds }, isActive: true } });
    if (products.length !== items.length)
      return res.status(400).json({ error: 'One or more products not found' });

    let subtotal = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (product.stock < item.quantity)
        throw new Error(`Insufficient stock for ${product.name}`);
      subtotal += product.price * item.quantity;
      return { productId: product.id, quantity: item.quantity, price: product.price, name: product.name };
    });

    const tax = parseFloat((subtotal * 0.1).toFixed(2));
    const shippingCost = subtotal >= 50 ? 0 : 5.99;
    const total = parseFloat((subtotal + tax + shippingCost).toFixed(2));
    const orderNumber = `RPB-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: req.user.id,
        subtotal,
        tax,
        shippingCost,
        total,
        shippingAddressId,
        billingAddressId,
        notes,
        items: { create: orderItems },
      },
      include: { items: true },
    });

    // Decrement stock
    await Promise.all(
      orderItems.map((oi) =>
        prisma.product.update({
          where: { id: oi.productId },
          data: { stock: { decrement: oi.quantity } },
        })
      )
    );

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    try {
      await sendOrderConfirmationEmail(user.email, user.name, order);
    } catch (err) {
      console.error('Order email failed:', err.message);
    }

    return res.status(201).json(order);
  }

  res.status(405).end();
}

export default requireAuth(handler);
