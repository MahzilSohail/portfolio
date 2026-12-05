import { Router } from 'express';
import { getDb, mapProjectRow, logActivity } from '../db/database.js';
import { optionalAdmin, requireAdmin } from '../middleware/auth.js';

const router = Router();

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

router.get('/', optionalAdmin, (req, res) => {
  try {
    const { category, tech, all } = req.query;
    const isAdmin = all === '1' && Boolean(req.adminUser);
    const db = getDb();

    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (!isAdmin) {
      query += ' AND published = 1';
    }
    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(String(category));
    }

    query += ' ORDER BY sort_order ASC, created_at DESC';
    let rows = db.prepare(query).all(...params).map(mapProjectRow);

    if (tech) {
      const techLower = String(tech).toLowerCase();
      rows = rows.filter((p) => p.tech.some((t) => t.toLowerCase().includes(techLower)));
    }

    return res.json({ projects: rows });
  } catch (err) {
    console.error('GET /api/projects error:', err);
    return res.status(500).json({ error: 'Failed to load projects.' });
  }
});

router.get('/:id', optionalAdmin, (req, res) => {
  try {
    const db = getDb();
    const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    if (!row || (!row.published && !req.adminUser)) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    return res.json({ project: mapProjectRow(row) });
  } catch (err) {
    console.error('GET /api/projects/:id error:', err);
    return res.status(500).json({ error: 'Failed to load project.' });
  }
});

router.post('/', requireAdmin, (req, res) => {
  try {
    const body = req.body || {};
    const title = body.title?.trim();
    const shortDesc = body.shortDesc?.trim();
    const description = body.description?.trim() || shortDesc;

    if (!title || !shortDesc) {
      return res.status(400).json({ error: 'Title and short description are required.' });
    }

    const id = slugify(body.id || title) || `project-${Date.now()}`;
    const db = getDb();
    if (db.prepare('SELECT id FROM projects WHERE id = ?').get(id)) {
      return res.status(409).json({ error: `A project with ID "${id}" already exists.` });
    }

    const tech = Array.isArray(body.tech)
      ? body.tech
      : String(body.tech || '').split(',').map((s) => s.trim()).filter(Boolean);
    const screenshots = Array.isArray(body.screenshots) ? body.screenshots : [];

    db.prepare(`
      INSERT INTO projects (
        id, title, category, tag, github, live_demo, image, screenshots,
        short_desc, tech, description, role, outcomes, challenges, icon, published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      title,
      body.category?.trim() || 'web',
      body.tag?.trim() || 'Full-Stack',
      body.github?.trim() || '',
      body.liveDemo?.trim() || '',
      body.image?.trim() || '',
      JSON.stringify(screenshots),
      shortDesc,
      JSON.stringify(tech),
      description,
      body.role?.trim() || '',
      body.outcomes?.trim() || '',
      body.challenges?.trim() || '',
      body.icon?.trim() || 'sparkles',
      body.published === false ? 0 : 1,
      Number(body.sortOrder || 0)
    );

    const created = mapProjectRow(db.prepare('SELECT * FROM projects WHERE id = ?').get(id));
    logActivity('CREATE', 'project', `Created project "${title}"`);
    return res.status(201).json({ project: created });
  } catch (err) {
    console.error('POST /api/projects error:', err);
    return res.status(500).json({ error: 'Failed to create project.' });
  }
});

router.put('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    const body = req.body || {};
    const tech = body.tech !== undefined
      ? (Array.isArray(body.tech)
          ? body.tech
          : String(body.tech).split(',').map((s) => s.trim()).filter(Boolean))
      : JSON.parse(existing.tech);

    const screenshots = body.screenshots !== undefined
      ? (Array.isArray(body.screenshots) ? body.screenshots : [])
      : JSON.parse(existing.screenshots || '[]');

    const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

    db.prepare(`
      UPDATE projects SET
        title = ?, category = ?, tag = ?, github = ?, live_demo = ?, image = ?,
        screenshots = ?, short_desc = ?, tech = ?, description = ?, role = ?,
        outcomes = ?, challenges = ?, icon = ?, published = ?, sort_order = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      body.title?.trim() ?? existing.title,
      body.category?.trim() ?? existing.category,
      body.tag?.trim() ?? existing.tag,
      body.github !== undefined ? body.github.trim() : existing.github,
      body.liveDemo !== undefined ? body.liveDemo.trim() : existing.live_demo,
      body.image !== undefined ? body.image.trim() : existing.image,
      JSON.stringify(screenshots),
      body.shortDesc?.trim() ?? existing.short_desc,
      JSON.stringify(tech),
      body.description?.trim() ?? existing.description,
      body.role !== undefined ? body.role.trim() : existing.role,
      body.outcomes !== undefined ? body.outcomes.trim() : existing.outcomes,
      body.challenges !== undefined ? body.challenges.trim() : existing.challenges,
      body.icon?.trim() ?? existing.icon,
      published,
      body.sortOrder !== undefined ? Number(body.sortOrder) : existing.sort_order,
      req.params.id
    );

    const updated = mapProjectRow(db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id));
    logActivity('UPDATE', 'project', `Updated project "${updated.title}"`);
    return res.json({ project: updated });
  } catch (err) {
    console.error('PUT /api/projects/:id error:', err);
    return res.status(500).json({ error: 'Failed to update project.' });
  }
});

router.delete('/:id', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT title FROM projects WHERE id = ?').get(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
    logActivity('DELETE', 'project', `Deleted project "${existing.title}"`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/projects/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete project.' });
  }
});

export default router;
