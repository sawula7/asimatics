const prisma = require('../../../lib/prisma');
const cors = require('../../../lib/cors');

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).end();

  const { slug } = req.query;
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: { category: true },
  });

  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
}
