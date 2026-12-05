import { Router } from 'express';
import { getDb, logActivity } from '../db/database.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { sendContactNotification } from '../utils/mailer.js';

const router = Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactLimiter = createRateLimiter({
  namespace: 'contact',
  limit: 5,
  windowMs: 15 * 60 * 1000,
  message: 'Too many messages sent.'
});

router.post('/', contactLimiter, async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot anti-spam check
    if (body.website && String(body.website).trim().length > 0) {
      return res.json({ success: true, message: 'Message received.' });
    }

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Name must be between 2 and 120 characters.' });
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 180) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (subject.length < 2 || subject.length > 200) {
      return res.status(400).json({ error: 'Subject must be between 2 and 200 characters.' });
    }
    if (message.length < 8 || message.length > 5000) {
      return res.status(400).json({ error: 'Message must be between 8 and 5000 characters.' });
    }

    const db = getDb();
    const info = db
      .prepare('INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)')
      .run(name, email, subject, message);

    logActivity('MESSAGE', 'contact', `New message from ${name} (${email}): ${subject}`);

    let emailNotified = false;
    try {
      const mailRes = await sendContactNotification({ name, email, subject, message });
      emailNotified = mailRes.sent;
    } catch (mailErr) {
      console.error('Contact email notification failed:', mailErr);
    }

    return res.status(201).json({
      success: true,
      id: Number(info.lastInsertRowid),
      emailNotified
    });
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return res.status(500).json({ error: 'Failed to submit message.' });
  }
});

export default router;
