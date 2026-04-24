const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const prisma = require('../../../lib/prisma');
const { sendVerificationEmail } = require('../../../lib/email');
const cors = require('../../../lib/cors');

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).end();

  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: 'All fields are required' });

  if (password.length < 8)
    return res.status(400).json({ error: 'Password must be at least 8 characters' });

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const hashed = await bcrypt.hash(password, 12);
  const verificationToken = uuidv4();

  const user = await prisma.user.create({
    data: { name, email, password: hashed, verificationToken },
  });

  try {
    await sendVerificationEmail(email, name, verificationToken);
  } catch (err) {
    console.error('Email send failed:', err.message);
  }

  res.status(201).json({ message: 'Registration successful. Please verify your email.' });
}
