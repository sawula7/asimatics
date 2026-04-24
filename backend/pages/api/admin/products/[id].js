const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'PUT') {
    const { name, slug, description, price, comparePrice, images, specs, stock, categoryId, isActive } = req.body;
    const product = await prisma.product.update({
      where: { id: req.query.id },
      data: { name, slug, description, price: parseFloat(price), comparePrice: comparePrice ? parseFloat(comparePrice) : null, images, specs, stock: parseInt(stock), categoryId, isActive },
    });
    return res.json(product);
  }

  if (req.method === 'DELETE') {
    await prisma.product.update({ where: { id: req.query.id }, data: { isActive: false } });
    return res.json({ message: 'Product deactivated' });
  }

  res.status(405).end();
}

export default requireAdmin(handler);
