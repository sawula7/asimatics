const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).end();

  const [totalUsers, totalOrders, totalProducts, revenueAgg, recentOrders] = await Promise.all([
    prisma.user.count({ where: { role: 'USER' } }),
    prisma.order.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.aggregate({ where: { paymentStatus: 'PAID' }, _sum: { total: true } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  res.json({
    totalUsers,
    totalOrders,
    totalProducts,
    totalRevenue: revenueAgg._sum.total || 0,
    recentOrders,
  });
}

export default requireAdmin(handler);
