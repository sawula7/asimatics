const prisma = require('../../../lib/prisma');
const { requireAuth } = require('../../../lib/auth');
const cors = require('../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'GET') {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    return res.json(user);
  }

  if (req.method === 'PUT') {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { name },
      select: { id: true, name: true, email: true, role: true },
    });
    return res.json(user);
  }

  res.status(405).end();
}

export default requireAuth(handler);
