const nodemailer = require('nodemailer');

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const FROM = process.env.SMTP_FROM || 'RouterPower Backup <no-reply@routerpowerbackup.com>';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

async function sendVerificationEmail(to, name, token) {
  const link = `${FRONTEND_URL}/auth/verify-email?token=${token}`;
  await createTransport().sendMail({
    from: FROM,
    to,
    subject: 'Verify your RouterPower Backup account',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0d0d1a;color:#f8fafc;padding:40px;border-radius:12px;">
        <h1 style="color:#3b82f6;margin-bottom:8px;">RouterPower Backup</h1>
        <h2>Welcome, ${name}!</h2>
        <p>Thank you for registering. Please verify your email address to activate your account.</p>
        <a href="${link}" style="display:inline-block;margin:24px 0;padding:14px 32px;background:#3b82f6;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;">Verify Email Address</a>
        <p style="color:#94a3b8;font-size:14px;">This link expires in 24 hours. If you did not register, ignore this email.</p>
      </div>
    `,
  });
}

async function sendPasswordResetEmail(to, name, token) {
  const link = `${FRONTEND_URL}/auth/reset-password?token=${token}`;
  await createTransport().sendMail({
    from: FROM,
    to,
    subject: 'Reset your RouterPower Backup password',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0d0d1a;color:#f8fafc;padding:40px;border-radius:12px;">
        <h1 style="color:#3b82f6;margin-bottom:8px;">RouterPower Backup</h1>
        <h2>Password Reset Request</h2>
        <p>Hi ${name}, click the button below to reset your password.</p>
        <a href="${link}" style="display:inline-block;margin:24px 0;padding:14px 32px;background:#3b82f6;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;">Reset Password</a>
        <p style="color:#94a3b8;font-size:14px;">This link expires in 1 hour. If you did not request a reset, ignore this email.</p>
      </div>
    `,
  });
}

async function sendOrderConfirmationEmail(to, name, order) {
  const itemsHtml = order.items
    .map(
      (i) =>
        `<tr>
          <td style="padding:8px;border-bottom:1px solid #1e293b;">${i.name}</td>
          <td style="padding:8px;border-bottom:1px solid #1e293b;text-align:center;">${i.quantity}</td>
          <td style="padding:8px;border-bottom:1px solid #1e293b;text-align:right;">$${(i.price * i.quantity).toFixed(2)}</td>
        </tr>`
    )
    .join('');

  await createTransport().sendMail({
    from: FROM,
    to,
    subject: `Order Confirmed — #${order.orderNumber}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;background:#0d0d1a;color:#f8fafc;padding:40px;border-radius:12px;">
        <h1 style="color:#3b82f6;margin-bottom:8px;">RouterPower Backup</h1>
        <h2>Order Confirmed!</h2>
        <p>Hi ${name}, your order <strong>#${order.orderNumber}</strong> has been received.</p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0;">
          <thead>
            <tr style="background:#1e293b;">
              <th style="padding:10px;text-align:left;">Product</th>
              <th style="padding:10px;text-align:center;">Qty</th>
              <th style="padding:10px;text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        <div style="text-align:right;padding:12px 0;border-top:2px solid #3b82f6;">
          <strong>Order Total: $${order.total.toFixed(2)}</strong>
        </div>
        <p style="color:#94a3b8;font-size:14px;">We will notify you once your order ships. Thank you for shopping with RouterPower Backup!</p>
      </div>
    `,
  });
}

module.exports = { sendVerificationEmail, sendPasswordResetEmail, sendOrderConfirmationEmail };
