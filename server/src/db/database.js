import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  seedProjects,
  seedSkills,
  seedCourses,
  seedExperiences,
  seedEducation
} from './seedData.js';

let dbInstance = null;

/**
 * Hash a plaintext password using Node's built-in scrypt with a random 16-byte salt.
 */
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

/**
 * Verify a plaintext password against a stored `salt:hash` string in constant time.
 */
export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const keyBuffer = Buffer.from(key, 'hex');
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}

/**
 * Returns a singleton SQLite DatabaseSync connection and ensures schema + seed data exist.
 */
export function getDb() {
  if (dbInstance) return dbInstance;

  const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'portfolio.db');
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  initializeSchema(db);
  seedDatabase(db);

  dbInstance = db;
  return dbInstance;
}

function initializeSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      tag TEXT NOT NULL,
      github TEXT DEFAULT '',
      live_demo TEXT DEFAULT '',
      image TEXT DEFAULT '',
      screenshots TEXT NOT NULL DEFAULT '[]',
      short_desc TEXT NOT NULL,
      tech TEXT NOT NULL DEFAULT '[]',
      description TEXT NOT NULL,
      role TEXT DEFAULT '',
      outcomes TEXT DEFAULT '',
      challenges TEXT DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'sparkles',
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      percentage TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS academic_courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      company TEXT NOT NULL,
      type TEXT NOT NULL,
      date TEXT NOT NULL,
      certificate_link TEXT DEFAULT '',
      bullets TEXT NOT NULL DEFAULT '[]',
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      title TEXT NOT NULL,
      institution TEXT NOT NULL,
      score TEXT DEFAULT '',
      details TEXT DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      cover_image TEXT DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT NOT NULL,
      entity TEXT NOT NULL,
      details TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function seedDatabase(db) {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL || 'mahzilsohail1@gmail.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
    const adminName = process.env.ADMIN_NAME || 'Mahzil Sohail';
    db.prepare(
      'INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)'
    ).run(adminEmail, adminName, hashPassword(adminPassword), 'admin');
  }

  const existingProjectIds = new Set(
    db.prepare('SELECT id FROM projects').all().map((r) => r.id)
  );
  const insertProj = db.prepare(`
    INSERT INTO projects (
      id, title, category, tag, github, live_demo, image, screenshots,
      short_desc, tech, description, role, outcomes, challenges, icon, published, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  seedProjects.forEach((p, idx) => {
    if (!existingProjectIds.has(p.id)) {
      insertProj.run(
        p.id,
        p.title,
        p.category,
        p.tag,
        p.github || '',
        p.liveDemo || '',
        p.image || '',
        JSON.stringify(p.screenshots || []),
        p.shortDesc,
        JSON.stringify(p.tech || []),
        p.description,
        p.role || '',
        p.outcomes || '',
        p.challenges || '',
        p.icon || 'sparkles',
        1,
        idx
      );
    }
  });

  const existingSkillNames = new Set(
    db.prepare('SELECT name FROM skills').all().map((r) => r.name)
  );
  const insertSkill = db.prepare(
    'INSERT INTO skills (name, category, percentage, published, sort_order) VALUES (?, ?, ?, 1, ?)'
  );
  let order = 0;
  for (const [category, items] of Object.entries(seedSkills)) {
    for (const item of items) {
      if (!existingSkillNames.has(item.name)) {
        insertSkill.run(item.name, category, item.percentage, order);
      }
      order++;
    }
  }

  const courseCount = db.prepare('SELECT COUNT(*) as count FROM academic_courses').get().count;
  if (courseCount === 0) {
    const insertCourse = db.prepare(
      'INSERT INTO academic_courses (name, published, sort_order) VALUES (?, 1, ?)'
    );
    seedCourses.forEach((name, idx) => insertCourse.run(name, idx));
  }

  const expCount = db.prepare('SELECT COUNT(*) as count FROM experiences').get().count;
  if (expCount === 0) {
    const insertExp = db.prepare(`
      INSERT INTO experiences (role, company, type, date, certificate_link, bullets, published, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `);
    seedExperiences.forEach((exp, idx) => {
      insertExp.run(
        exp.role,
        exp.company,
        exp.type,
        exp.date,
        exp.certificateLink || '',
        JSON.stringify(exp.bullets || []),
        idx
      );
    });
  }

  const eduCount = db.prepare('SELECT COUNT(*) as count FROM education').get().count;
  if (eduCount === 0) {
    const insertEdu = db.prepare(
      'INSERT INTO education (date, title, institution, score, details, published, sort_order) VALUES (?, ?, ?, ?, ?, 1, ?)'
    );
    seedEducation.forEach((edu, idx) => {
      insertEdu.run(edu.date, edu.title, edu.institution, edu.score, edu.details, idx);
    });
  }

  const blogCount = db.prepare('SELECT COUNT(*) as count FROM blog_posts').get().count;
  if (blogCount === 0) {
    db.prepare(`
      INSERT INTO blog_posts (slug, title, excerpt, content, tags, published)
      VALUES (?, ?, ?, ?, ?, 1)
    `).run(
      'engineering-full-stack-portfolio-nextjs-express-sqlite',
      'Engineering a Full-Stack 3D Portfolio with Next.js, Express & SQLite',
      'How I architected a high-performance 3D WebGL portfolio backed by a dedicated Express REST API, SQLite database, JWT authentication, and a custom Admin CMS.',
      `# Engineering a Full-Stack 3D Portfolio\n\nBuilding a modern developer portfolio requires balancing **visual impact** with **real full-stack engineering**.\n\n## Architecture Highlights\n\n- **Client**: Next.js, React 19, Three.js WebGL scenes, and Framer Motion.\n- **Server**: Dedicated Express.js REST API with validation, rate limiting, and honeypot spam protection.\n- **Database**: Embedded SQLite persistence with normalized tables for projects, skills, experience, education, blog posts, and contact messages.\n- **Security**: Salted \`scrypt\` password hashing, HTTP-only JWT session cookies, and protected admin endpoints.`,
      JSON.stringify(['Next.js', 'Express.js', 'Full-Stack', 'SQLite'])
    );
  }
}

export function logActivity(action, entity, details = '') {
  try {
    const db = getDb();
    db.prepare('INSERT INTO activity_logs (action, entity, details) VALUES (?, ?, ?)').run(
      action,
      entity,
      details
    );
  } catch (err) {
    console.error('Failed to log activity:', err);
  }
}

export function mapProjectRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    tag: row.tag,
    github: row.github,
    liveDemo: row.live_demo,
    image: row.image,
    screenshots: safeJsonParse(row.screenshots, []),
    shortDesc: row.short_desc,
    tech: safeJsonParse(row.tech, []),
    description: row.description,
    role: row.role,
    outcomes: row.outcomes,
    challenges: row.challenges,
    icon: row.icon,
    published: Boolean(row.published),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function mapExperienceRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    role: row.role,
    company: row.company,
    type: row.type,
    date: row.date,
    certificateLink: row.certificate_link,
    bullets: safeJsonParse(row.bullets, []),
    published: Boolean(row.published),
    sortOrder: row.sort_order
  };
}

export function mapBlogRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    tags: safeJsonParse(row.tags, []),
    coverImage: row.cover_image,
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}
