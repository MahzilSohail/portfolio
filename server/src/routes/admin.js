import { Router } from 'express';
import { getDb } from '../db/database.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/overview', requireAdmin, (_req, res) => {
  try {
    const db = getDb();
    const stats = {
      totalProjects: db.prepare('SELECT COUNT(*) as c FROM projects').get().c,
      publishedProjects: db.prepare('SELECT COUNT(*) as c FROM projects WHERE published = 1').get().c,
      totalSkills: db.prepare('SELECT COUNT(*) as c FROM skills').get().c,
      totalExperiences: db.prepare('SELECT COUNT(*) as c FROM experiences').get().c,
      totalEducation: db.prepare('SELECT COUNT(*) as c FROM education').get().c,
      totalPosts: db.prepare('SELECT COUNT(*) as c FROM blog_posts').get().c,
      totalMessages: db.prepare('SELECT COUNT(*) as c FROM messages').get().c,
      unreadMessages: db.prepare('SELECT COUNT(*) as c FROM messages WHERE is_read = 0').get().c
    };

    const recentActivity = db
      .prepare('SELECT * FROM activity_logs ORDER BY id DESC LIMIT 12')
      .all();

    return res.json({ stats, recentActivity });
  } catch (err) {
    console.error('GET /api/admin/overview error:', err);
    return res.status(500).json({ error: 'Failed to load overview.' });
  }
});

export default router;
