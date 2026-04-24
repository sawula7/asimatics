const prisma = require('../../../../lib/prisma');
const { requireAuth } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  const existing = await prisma.address.findFirst({ where: { id: req.query.id, userId: req.user.id } });
  if (!existing) return res.status(404).json({ error: 'Address not found' });

  if (req.method === 'PUT') {
    const { firstName, lastName, address1, address2, city, state, postalCode, country, phone, isDefault } = req.body;

    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: req.user.id, type: existing.type, id: { not: existing.id } },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.update({
      where: { id: existing.id },
      data: { firstName, lastName, address1, address2, city, state, postalCode, country, phone, isDefault: !!isDefault },
    });
    return res.json(address);
  }

  if (req.method === 'DELETE') {
    await prisma.address.delete({ where: { id: existing.id } });
    return res.json({ message: 'Address deleted' });
  }

  res.status(405).end();
}

export default requireAuth(handler);
