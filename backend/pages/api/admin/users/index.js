const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).end();

  const { page = '1', limit = '20', search } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const where = search
    ? { OR: [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }] }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: { id: true, name: true, email: true, role: true, isVerified: true, createdAt: true, _count: { select: { orders: true } } },
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
    }),
    prisma.user.count({ where }),
  ]);
  res.json({ users, total });
}

export default requireAdmin(handler);
