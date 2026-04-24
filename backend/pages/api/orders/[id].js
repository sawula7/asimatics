const prisma = require('../../../lib/prisma');
const { requireAuth } = require('../../../lib/auth');
const cors = require('../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return res.status(405).end();

  const order = await prisma.order.findFirst({
    where: { id: req.query.id, userId: req.user.id },
    include: {
      items: { include: { product: { select: { images: true, slug: true } } } },
      shippingAddress: true,
      billingAddress: true,
    },
  });

  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
}

export default requireAuth(handler);
