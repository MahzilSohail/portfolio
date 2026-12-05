import path from 'node:path';
import { pathToFileURL } from 'node:url';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { getDb } from './db/database.js';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import skillRoutes from './routes/skills.js';
import experienceRoutes from './routes/experience.js';
import educationRoutes from './routes/education.js';
import blogRoutes from './routes/blog.js';
import contactRoutes from './routes/contact.js';
import messageRoutes from './routes/messages.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';

export function createApp() {
  // Initialize SQLite schema & seed data on boot
  getDb();

  const app = express();
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';

  app.use(
    cors({
      origin: clientUrl,
      credentials: true
    })
  );
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());
  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'portfolio-server' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/skills', skillRoutes);
  app.use('/api/experience', experienceRoutes);
  app.use('/api/education', educationRoutes);
  app.use('/api/blog', blogRoutes);
  app.use('/api/contact', contactRoutes);
  app.use('/api/messages', messageRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/upload', uploadRoutes);

  app.use((err, _req, res, _next) => {
    console.error('Unhandled server error:', err);
    res.status(400).json({ error: err.message || 'Bad request' });
  });

  return app;
}

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  const port = Number(process.env.PORT || 5000);
  const app = createApp();
  app.listen(port, () => {
    console.log(`[Server] Express API running on http://localhost:${port}`);
  });
}
