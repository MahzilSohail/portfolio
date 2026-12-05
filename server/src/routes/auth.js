import { Router } from 'express';
import { getDb, verifyPassword, logActivity } from '../db/database.js';
import { ADMIN_COOKIE_NAME, signAdminToken, requireAdmin } from '../middleware/auth.js';
import { createRateLimiter, getClientIp, resetRateLimit } from '../middleware/rateLimit.js';

const router = Router();
const loginLimiter = createRateLimiter({
  namespace: 'login',
  limit: 5,
  windowMs: 15 * 60 * 1000,
  message: 'Too many login attempts.'
});

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const email = req.body?.email?.trim().toLowerCase();
    const password = req.body?.password;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    resetRateLimit(`login:${getClientIp(req)}`);

    const token = await signAdminToken({
      sub: String(user.id),
      email: user.email,
      name: user.name,
      role: user.role
    });

    logActivity('LOGIN', 'auth', `Admin logged in (${user.email})`);

    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie(ADMIN_COOKIE_NAME, { path: '/' });
  return res.json({ success: true });
});

router.get('/me', requireAdmin, (req, res) => {
  return res.json({
    authenticated: true,
    user: {
      id: req.adminUser.sub,
      email: req.adminUser.email,
      name: req.adminUser.name,
      role: req.adminUser.role
    }
  });
});

export default router;
