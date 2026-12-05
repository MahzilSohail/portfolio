import nodemailer from 'nodemailer';

export async function sendContactNotification({ name, email, subject, message }) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const notifyTo = process.env.CONTACT_NOTIFY_EMAIL || process.env.ADMIN_EMAIL || 'mahzilsohail1@gmail.com';

  if (!host || !user || !pass) {
    console.info('[Mailer] SMTP not configured. Skipping email notification for:', subject);
    return { sent: false, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  const fromAddress = process.env.SMTP_FROM || user;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${fromAddress}>`,
    to: notifyTo,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `New contact message from ${name} (${email}):\n\n${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0f172a; color: #e2e8f0; border-radius: 8px;">
        <h2 style="color: #22d3ee; margin-top: 0;">New Portfolio Message</h2>
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <div style="background: #1e293b; padding: 16px; border-radius: 6px; margin-top: 12px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `
  });

  return { sent: true };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
