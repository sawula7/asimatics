const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'GET') {
    const { page = '1', limit = '20', search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const where = search ? { name: { contains: search, mode: 'insensitive' } } : {};
    const [products, total] = await Promise.all([
      prisma.product.findMany({ where, include: { category: true }, skip, take: parseInt(limit), orderBy: { createdAt: 'desc' } }),
      prisma.product.count({ where }),
    ]);
    return res.json({ products, total });
  }

  if (req.method === 'POST') {
    const { name, slug, description, price, comparePrice, images, specs, stock, categoryId, isActive } = req.body;
    if (!name || !slug || !description || !price || !categoryId)
      return res.status(400).json({ error: 'Required fields missing' });

    const product = await prisma.product.create({
      data: { name, slug, description, price: parseFloat(price), comparePrice: comparePrice ? parseFloat(comparePrice) : null, images: images || [], specs: specs || {}, stock: parseInt(stock) || 0, categoryId, isActive: isActive !== false },
    });
    return res.status(201).json(product);
  }

  res.status(405).end();
}

export default requireAdmin(handler);
