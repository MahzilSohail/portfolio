import { Router } from 'express';
import { getDb, logActivity } from '../db/database.js';
import { optionalAdmin, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAdmin, (req, res) => {
  try {
    const isAdmin = req.query.all === '1' && Boolean(req.adminUser);
    const db = getDb();

    const skillRows = db
      .prepare(
        isAdmin
          ? 'SELECT * FROM skills ORDER BY sort_order ASC, id ASC'
          : 'SELECT * FROM skills WHERE published = 1 ORDER BY sort_order ASC, id ASC'
      )
      .all();

    const courseRows = db
      .prepare(
        isAdmin
          ? 'SELECT * FROM academic_courses ORDER BY sort_order ASC, id ASC'
          : 'SELECT * FROM academic_courses WHERE published = 1 ORDER BY sort_order ASC, id ASC'
      )
      .all();

    const categories = { languages: [], frameworks: [], databases: [], tools: [] };
    for (const row of skillRows) {
      if (!categories[row.category]) categories[row.category] = [];
      categories[row.category].push({
        id: row.id,
        name: row.name,
        category: row.category,
        percentage: row.percentage,
        published: Boolean(row.published)
      });
    }

    return res.json({
      skills: skillRows.map((r) => ({
        id: r.id,
        name: r.name,
        category: r.category,
        percentage: r.percentage,
        published: Boolean(r.published),
        sortOrder: r.sort_order
      })),
      categories,
      courses: courseRows.map((c) => c.name),
      courseItems: courseRows.map((c) => ({
        id: c.id,
        name: c.name,
        published: Boolean(c.published)
      }))
    });
  } catch (err) {
    console.error('GET /api/skills error:', err);
    return res.status(500).json({ error: 'Failed to load skills.' });
  }
});

router.post('/', requireAdmin, (req, res) => {
  try {
    const body = req.body || {};
    const db = getDb();

    if (body.itemType === 'course') {
      const name = body.name?.trim();
      if (!name) return res.status(400).json({ error: 'Course name is required.' });
      const info = db
        .prepare('INSERT INTO academic_courses (name, published, sort_order) VALUES (?, ?, ?)')
        .run(name, body.published === false ? 0 : 1, Number(body.sortOrder || 0));
      logActivity('CREATE', 'course', `Added academic course "${name}"`);
      return res.status(201).json({
        course: { id: Number(info.lastInsertRowid), name, published: body.published !== false }
      });
    }

    const name = body.name?.trim();
    const category = body.category?.trim();
    let percentage = String(body.percentage || '80%').trim();
    if (!percentage.endsWith('%')) percentage = `${percentage}%`;

    if (!name || !category) {
      return res.status(400).json({ error: 'Skill name and category are required.' });
    }

    const info = db
      .prepare('INSERT INTO skills (name, category, percentage, published, sort_order) VALUES (?, ?, ?, ?, ?)')
      .run(name, category, percentage, body.published === false ? 0 : 1, Number(body.sortOrder || 0));

    const created = db.prepare('SELECT * FROM skills WHERE id = ?').get(info.lastInsertRowid);
    logActivity('CREATE', 'skill', `Added skill "${name}" (${category})`);
    return res.status(201).json({
      skill: {
        id: created.id,
        name: created.name,
        category: created.category,
        percentage: created.percentage,
        published: Boolean(created.published)
      }
    });
  } catch (err) {
    console.error('POST /api/skills error:', err);
    return res.status(500).json({ error: 'Failed to create skill.' });
  }
});

router.put('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM skills WHERE id = ?').get(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Skill not found.' });

    const body = req.body || {};
    let percentage = body.percentage !== undefined ? String(body.percentage).trim() : existing.percentage;
    if (!percentage.endsWith('%')) percentage = `${percentage}%`;
    const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

    db.prepare('UPDATE skills SET name = ?, category = ?, percentage = ?, published = ? WHERE id = ?').run(
      body.name?.trim() ?? existing.name,
      body.category?.trim() ?? existing.category,
      percentage,
      published,
      Number(req.params.id)
    );

    const updated = db.prepare('SELECT * FROM skills WHERE id = ?').get(Number(req.params.id));
    logActivity('UPDATE', 'skill', `Updated skill "${updated.name}"`);
    return res.json({
      skill: {
        id: updated.id,
        name: updated.name,
        category: updated.category,
        percentage: updated.percentage,
        published: Boolean(updated.published)
      }
    });
  } catch (err) {
    console.error('PUT /api/skills/:id error:', err);
    return res.status(500).json({ error: 'Failed to update skill.' });
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    if (req.query.type === 'course') {
      const course = db.prepare('SELECT name FROM academic_courses WHERE id = ?').get(Number(req.params.id));
      if (!course) return res.status(404).json({ error: 'Course not found.' });
      db.prepare('DELETE FROM academic_courses WHERE id = ?').run(Number(req.params.id));
      logActivity('DELETE', 'course', `Deleted course "${course.name}"`);
      return res.json({ success: true });
    }

    const skill = db.prepare('SELECT name FROM skills WHERE id = ?').get(Number(req.params.id));
    if (!skill) return res.status(404).json({ error: 'Skill not found.' });
    db.prepare('DELETE FROM skills WHERE id = ?').run(Number(req.params.id));
    logActivity('DELETE', 'skill', `Deleted skill "${skill.name}"`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/skills/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete skill.' });
  }
});

export default router;
