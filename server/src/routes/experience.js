import { Router } from 'express';
import { getDb, mapExperienceRow, logActivity } from '../db/database.js';
import { optionalAdmin, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAdmin, (req, res) => {
  try {
    const isAdmin = req.query.all === '1' && Boolean(req.adminUser);
    const db = getDb();
    const rows = db
      .prepare(
        isAdmin
          ? 'SELECT * FROM experiences ORDER BY sort_order ASC, id ASC'
          : 'SELECT * FROM experiences WHERE published = 1 ORDER BY sort_order ASC, id ASC'
      )
      .all()
      .map(mapExperienceRow);

    return res.json({ experiences: rows });
  } catch (err) {
    console.error('GET /api/experience error:', err);
    return res.status(500).json({ error: 'Failed to load experience.' });
  }
});

router.post('/', requireAdmin, (req, res) => {
  try {
    const body = req.body || {};
    const role = body.role?.trim();
    const company = body.company?.trim();
    const date = body.date?.trim();

    if (!role || !company || !date) {
      return res.status(400).json({ error: 'Role, company, and date are required.' });
    }

    const bullets = Array.isArray(body.bullets)
      ? body.bullets
      : String(body.bullets || '').split('\n').map((s) => s.trim()).filter(Boolean);

    const db = getDb();
    const info = db
      .prepare(`
        INSERT INTO experiences (role, company, type, date, certificate_link, bullets, published, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        role,
        company,
        body.type?.trim() || 'Full-Time',
        date,
        body.certificateLink?.trim() || '',
        JSON.stringify(bullets),
        body.published === false ? 0 : 1,
        Number(body.sortOrder || 0)
      );

    const created = mapExperienceRow(db.prepare('SELECT * FROM experiences WHERE id = ?').get(info.lastInsertRowid));
    logActivity('CREATE', 'experience', `Added experience "${role}" at ${company}`);
    return res.status(201).json({ experience: created });
  } catch (err) {
    console.error('POST /api/experience error:', err);
    return res.status(500).json({ error: 'Failed to create experience.' });
  }
});

router.put('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM experiences WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Experience not found.' });

    const body = req.body || {};
    const bullets = body.bullets !== undefined
      ? (Array.isArray(body.bullets)
          ? body.bullets
          : String(body.bullets).split('\n').map((s) => s.trim()).filter(Boolean))
      : JSON.parse(existing.bullets || '[]');

    const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

    db.prepare(`
      UPDATE experiences SET role = ?, company = ?, type = ?, date = ?, certificate_link = ?, bullets = ?, published = ?
      WHERE id = ?
    `).run(
      body.role?.trim() ?? existing.role,
      body.company?.trim() ?? existing.company,
      body.type?.trim() ?? existing.type,
      body.date?.trim() ?? existing.date,
      body.certificateLink !== undefined ? body.certificateLink.trim() : existing.certificate_link,
      JSON.stringify(bullets),
      published,
      Number(req.params.id)
    );

    const updated = mapExperienceRow(db.prepare('SELECT * FROM experiences WHERE id = ?').get(Number(req.params.id)));
    logActivity('UPDATE', 'experience', `Updated experience "${updated.role}"`);
    return res.json({ experience: updated });
  } catch (err) {
    console.error('PUT /api/experience/:id error:', err);
    return res.status(500).json({ error: 'Failed to update experience.' });
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT role, company FROM experiences WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Experience not found.' });
    db.prepare('DELETE FROM experiences WHERE id = ?').run(Number(req.params.id));
    logActivity('DELETE', 'experience', `Deleted experience "${existing.role}" at ${existing.company}`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/experience/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete experience.' });
  }
});

export default router;
