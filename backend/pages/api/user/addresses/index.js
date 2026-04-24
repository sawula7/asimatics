const prisma = require('../../../../lib/prisma');
const { requireAuth } = require('../../../../lib/auth');
const cors = require('../../../../lib/cors');

async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method === 'GET') {
    const addresses = await prisma.address.findMany({
      where: { userId: req.user.id },
      orderBy: { isDefault: 'desc' },
    });
    return res.json(addresses);
  }

  if (req.method === 'POST') {
    const { type = 'shipping', firstName, lastName, address1, address2, city, state, postalCode, country, phone, isDefault } = req.body;
    if (!firstName || !lastName || !address1 || !city || !state || !postalCode || !country)
      return res.status(400).json({ error: 'Required address fields missing' });

    if (isDefault) {
      await prisma.address.updateMany({ where: { userId: req.user.id, type }, data: { isDefault: false } });
    }

    const address = await prisma.address.create({
      data: { userId: req.user.id, type, firstName, lastName, address1, address2, city, state, postalCode, country, phone, isDefault: !!isDefault },
    });
    return res.status(201).json(address);
  }

  res.status(405).end();
}

export default requireAuth(handler);
