import { Router } from 'express';
import { getDb, mapBlogRow, logActivity } from '../db/database.js';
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
    const isAdmin = req.query.all === '1' && Boolean(req.adminUser);
    const db = getDb();
    const posts = db
      .prepare(
        isAdmin
          ? 'SELECT * FROM blog_posts ORDER BY created_at DESC'
          : 'SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC'
      )
      .all()
      .map(mapBlogRow);
    return res.json({ posts });
  } catch (err) {
    console.error('GET /api/blog error:', err);
    return res.status(500).json({ error: 'Failed to load blog posts.' });
  }
});

router.get('/:slug', optionalAdmin, (req, res) => {
  try {
    const db = getDb();
    const row = db
      .prepare('SELECT * FROM blog_posts WHERE slug = ? OR id = ?')
      .get(req.params.slug, Number(req.params.slug) || -1);
    if (!row || (!row.published && !req.adminUser)) {
      return res.status(404).json({ error: 'Post not found.' });
    }
    return res.json({ post: mapBlogRow(row) });
  } catch (err) {
    console.error('GET /api/blog/:slug error:', err);
    return res.status(500).json({ error: 'Failed to load blog post.' });
  }
});

router.post('/', requireAdmin, (req, res) => {
  try {
    const body = req.body || {};
    const title = body.title?.trim();
    const excerpt = body.excerpt?.trim();
    const content = body.content?.trim();

    if (!title || !excerpt || !content) {
      return res.status(400).json({ error: 'Title, excerpt, and content are required.' });
    }

    const slug = slugify(body.slug || title) || `post-${Date.now()}`;
    const db = getDb();
    if (db.prepare('SELECT id FROM blog_posts WHERE slug = ?').get(slug)) {
      return res.status(409).json({ error: `Slug "${slug}" already exists.` });
    }

    const tags = Array.isArray(body.tags)
      ? body.tags
      : String(body.tags || '').split(',').map((s) => s.trim()).filter(Boolean);

    const info = db
      .prepare(
        'INSERT INTO blog_posts (slug, title, excerpt, content, tags, cover_image, published) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
      .run(
        slug,
        title,
        excerpt,
        content,
        JSON.stringify(tags),
        body.coverImage?.trim() || '',
        body.published === false ? 0 : 1
      );

    const created = mapBlogRow(db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(info.lastInsertRowid));
    logActivity('CREATE', 'blog', `Published blog post "${title}"`);
    return res.status(201).json({ post: created });
  } catch (err) {
    console.error('POST /api/blog error:', err);
    return res.status(500).json({ error: 'Failed to create blog post.' });
  }
});

router.put('/:slug', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db
      .prepare('SELECT * FROM blog_posts WHERE slug = ? OR id = ?')
      .get(req.params.slug, Number(req.params.slug) || -1);
    if (!existing) return res.status(404).json({ error: 'Post not found.' });

    const body = req.body || {};
    const tags = body.tags !== undefined
      ? (Array.isArray(body.tags)
          ? body.tags
          : String(body.tags).split(',').map((s) => s.trim()).filter(Boolean))
      : JSON.parse(existing.tags || '[]');
    const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

    db.prepare(`
      UPDATE blog_posts SET
        title = ?, excerpt = ?, content = ?, tags = ?, cover_image = ?, published = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      body.title?.trim() ?? existing.title,
      body.excerpt?.trim() ?? existing.excerpt,
      body.content?.trim() ?? existing.content,
      JSON.stringify(tags),
      body.coverImage !== undefined ? body.coverImage.trim() : existing.cover_image,
      published,
      existing.id
    );

    const updated = mapBlogRow(db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(existing.id));
    logActivity('UPDATE', 'blog', `Updated blog post "${updated.title}"`);
    return res.json({ post: updated });
  } catch (err) {
    console.error('PUT /api/blog/:slug error:', err);
    return res.status(500).json({ error: 'Failed to update blog post.' });
  }
});

router.delete('/:slug', requireAdmin, (req, res) => {
  try {
    const db = getDb();
    const existing = db
      .prepare('SELECT id, title FROM blog_posts WHERE slug = ? OR id = ?')
      .get(req.params.slug, Number(req.params.slug) || -1);
    if (!existing) return res.status(404).json({ error: 'Post not found.' });
    db.prepare('DELETE FROM blog_posts WHERE id = ?').run(existing.id);
    logActivity('DELETE', 'blog', `Deleted blog post "${existing.title}"`);
    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/blog/:slug error:', err);
    return res.status(500).json({ error: 'Failed to delete blog post.' });
  }
});

export default router;
