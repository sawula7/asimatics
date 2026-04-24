const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'GET') {
    const order = await prisma.order.findUnique({
      where: { id: req.query.id },
      include: {
        user: { select: { name: true, email: true } },
        items: true,
        shippingAddress: true,
        billingAddress: true,
      },
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    return res.json(order);
  }

  if (req.method === 'PUT') {
    const { status, paymentStatus } = req.body;
    const order = await prisma.order.update({
      where: { id: req.query.id },
      data: { ...(status && { status }), ...(paymentStatus && { paymentStatus }) },
    });
    return res.json(order);
  }

  res.status(405).end();
}

export default requireAdmin(handler);
