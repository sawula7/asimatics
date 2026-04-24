const prisma = require('../../../../lib/prisma');
const { requireAdmin } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'PUT') return res.status(405).end();

  const { role, isVerified } = req.body;
  const user = await prisma.user.update({
    where: { id: req.query.id },
    data: { ...(role && { role }), ...(isVerified !== undefined && { isVerified }) },
    select: { id: true, name: true, email: true, role: true, isVerified: true },
  });
  res.json(user);
}

export default requireAdmin(handler);
