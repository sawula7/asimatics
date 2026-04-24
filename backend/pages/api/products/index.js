const prisma = require('../../../lib/prisma');
const cors = require('../../../lib/cors');

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).end();

  const { category, search, page = '1', limit = '12' } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const where = { isActive: true };
  if (category) where.category = { slug: category };
  if (search) where.name = { contains: search, mode: 'insensitive' };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: parseInt(limit),
    }),
    prisma.product.count({ where }),
  ]);

  res.json({ products, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
}
