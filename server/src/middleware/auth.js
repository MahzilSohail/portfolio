import { SignJWT, jwtVerify } from 'jose';

export const ADMIN_COOKIE_NAME = 'portfolio_admin_token';

function getJwtSecret() {
  const secret = process.env.JWT_SECRET || 'dev-only-change-this-secret-in-production-32chars';
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function verifyAdminToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (payload.role !== 'admin') return null;
    return payload;
  } catch {
    return null;
  }
}

export function extractTokenFromReq(req) {
  if (req.cookies?.[ADMIN_COOKIE_NAME]) {
    return req.cookies[ADMIN_COOKIE_NAME];
  }
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

export async function optionalAdmin(req, _res, next) {
  const token = extractTokenFromReq(req);
  req.adminUser = await verifyAdminToken(token);
  next();
}

export async function requireAdmin(req, res, next) {
  const token = extractTokenFromReq(req);
  const session = await verifyAdminToken(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized. Admin login required.' });
  }
  req.adminUser = session;
  next();
}
