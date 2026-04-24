const { v4: uuidv4 } = require('uuid');
const prisma = require('../../../lib/prisma');
const { sendPasswordResetEmail } = require('../../../lib/email');
const cors = require('../../../lib/cors');

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).end();

  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });

  const user = await prisma.user.findUnique({ where: { email } });
  // Always return success to prevent email enumeration
  if (!user) return res.json({ message: 'If that email exists, a reset link has been sent.' });

  const resetToken = uuidv4();
  const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

  await prisma.user.update({
    where: { id: user.id },
    data: { resetToken, resetTokenExpiry },
  });

  try {
    await sendPasswordResetEmail(email, user.name, resetToken);
  } catch (err) {
    console.error('Email send failed:', err.message);
  }

  res.json({ message: 'If that email exists, a reset link has been sent.' });
}
