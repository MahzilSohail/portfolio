import { Router } from 'express';
import { getDb, logActivity } from '../db/database.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAdmin, (_req, res) => {
  try {
    const db = getDb();
    const messages = db
      .prepare('SELECT * FROM messages ORDER BY created_at DESC, id DESC')
      .all()
      .map((m) => ({
        id: m.id,
        name: m.name,
        email: m.email,
        subject: m.subject,
        message: m.message,
        isRead: Boolean(m.is_read),
        createdAt: m.created_at
      }));
    return res.json({ messages });
  } catch (err) {
    console.error('GET /api/messages error:', err);
    return res.status(500).json({ error: 'Failed to load messages.' });
  }
});

router.patch('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM messages WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Message not found.' });

    const isRead = req.body?.isRead !== undefined ? (req.body.isRead ? 1 : 0) : (existing.is_read ? 0 : 1);
    db.prepare('UPDATE messages SET is_read = ? WHERE id = ?').run(isRead, Number(req.params.id));
    return res.json({ success: true, isRead: Boolean(isRead) });
  } catch (err) {
    console.error('PATCH /api/messages/:id error:', err);
    return res.status(500).json({ error: 'Failed to update message.' });
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT subject FROM messages WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Message not found.' });

    db.prepare('DELETE FROM messages WHERE id = ?').run(Number(req.params.id));
    logActivity('DELETE', 'message', `Deleted message "${existing.subject}"`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/messages/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete message.' });
  }
});

export default router;
