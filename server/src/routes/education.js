import { Router } from 'express';
import { getDb, logActivity } from '../db/database.js';
import { optionalAdmin, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAdmin, (req, res) => {
  try {
    const isAdmin = req.query.all === '1' && Boolean(req.adminUser);
    const db = getDb();
    const rows = db
      .prepare(
        isAdmin
          ? 'SELECT * FROM education ORDER BY sort_order ASC, id ASC'
          : 'SELECT * FROM education WHERE published = 1 ORDER BY sort_order ASC, id ASC'
      )
      .all()
      .map((r) => ({ ...r, published: Boolean(r.published) }));

    return res.json({ education: rows });
  } catch (err) {
    console.error('GET /api/education error:', err);
    return res.status(500).json({ error: 'Failed to load education.' });
  }
});

router.post('/', requireAdmin, (req, res) => {
  try {
    const body = req.body || {};
    const date = body.date?.trim();
    const title = body.title?.trim();
    const institution = body.institution?.trim();

    if (!date || !title || !institution) {
      return res.status(400).json({ error: 'Date, title, and institution are required.' });
    }

    const db = getDb();
    const info = db
      .prepare(
        'INSERT INTO education (date, title, institution, score, details, published, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        date,
        title,
        institution,
        body.score?.trim() || '',
        body.details?.trim() || '',
        body.published === false ? 0 : 1,
        Number(body.sortOrder || 0)
      );

    const created = db.prepare('SELECT * FROM education WHERE id = ?').get(info.lastInsertRowid);
    logActivity('CREATE', 'education', `Added education "${title}"`);
    return res.status(201).json({ education: { ...created, published: Boolean(created.published) } });
  } catch (err) {
    console.error('POST /api/education error:', err);
    return res.status(500).json({ error: 'Failed to create education entry.' });
  }
});

router.put('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM education WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Education entry not found.' });

    const body = req.body || {};
    const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

    db.prepare(
      'UPDATE education SET date = ?, title = ?, institution = ?, score = ?, details = ?, published = ? WHERE id = ?'
    ).run(
      body.date?.trim() ?? existing.date,
      body.title?.trim() ?? existing.title,
      body.institution?.trim() ?? existing.institution,
      body.score !== undefined ? body.score.trim() : existing.score,
      body.details !== undefined ? body.details.trim() : existing.details,
      published,
      Number(req.params.id)
    );

    const updated = db.prepare('SELECT * FROM education WHERE id = ?').get(Number(req.params.id));
    logActivity('UPDATE', 'education', `Updated education "${updated.title}"`);
    return res.json({ education: { ...updated, published: Boolean(updated.published) } });
  } catch (err) {
    console.error('PUT /api/education/:id error:', err);
    return res.status(500).json({ error: 'Failed to update education entry.' });
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT title FROM education WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Education entry not found.' });
    db.prepare('DELETE FROM education WHERE id = ?').run(Number(req.params.id));
    logActivity('DELETE', 'education', `Deleted education "${existing.title}"`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/education/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete education entry.' });
  }
});

export default router;
