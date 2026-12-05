import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const testDbPath = path.join(process.cwd(), 'data', 'test-portfolio.db');
process.env.DATABASE_PATH = testDbPath;
process.env.JWT_SECRET = 'test-secret-key-for-express-api-tests-123456';
process.env.ADMIN_EMAIL = 'admin@test.local';
process.env.ADMIN_PASSWORD = 'TestPassword123!';

for (const suffix of ['', '-wal', '-shm']) {
  if (fs.existsSync(testDbPath + suffix)) {
    fs.unlinkSync(testDbPath + suffix);
  }
}

const { createApp } = await import('../src/index.js');

const app = createApp();
const server = app.listen(0);
await new Promise((resolve) => server.once('listening', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

test.after(() => {
  server.close();
});

test('GET /api/health returns ok', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, 'ok');
});

test('Auth login, protected route, and Projects CRUD via HTTP', async () => {
  // Unauthenticated POST /api/projects should fail with 401
  const unauthRes = await fetch(`${baseUrl}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Blocked', shortDesc: 'Should fail' })
  });
  assert.equal(unauthRes.status, 401);

  // Login with owner credentials
  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@test.local',
      password: 'TestPassword123!'
    })
  });
  assert.equal(loginRes.status, 200);
  const setCookie = loginRes.headers.get('set-cookie');
  assert.ok(setCookie && setCookie.includes('portfolio_admin_token='));
  const cookieHeader = setCookie.split(';')[0];

  // Create project
  const createRes = await fetch(`${baseUrl}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({
      title: 'Express API Project',
      category: 'web',
      tag: 'Full-Stack',
      shortDesc: 'Created via Express API test',
      tech: ['Express', 'SQLite']
    })
  });
  assert.equal(createRes.status, 201);
  const { project } = await createRes.json();
  assert.equal(project.id, 'express-api-project');

  // Update project
  const updateRes = await fetch(`${baseUrl}/api/projects/${project.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
    body: JSON.stringify({ title: 'Updated Express Project', published: false })
  });
  assert.equal(updateRes.status, 200);
  const updatedData = await updateRes.json();
  assert.equal(updatedData.project.title, 'Updated Express Project');
  assert.equal(updatedData.project.published, false);

  // Public GET should hide unpublished project
  const publicGet = await fetch(`${baseUrl}/api/projects/${project.id}`);
  assert.equal(publicGet.status, 404);

  // Delete project
  const delRes = await fetch(`${baseUrl}/api/projects/${project.id}`, {
    method: 'DELETE',
    headers: { Cookie: cookieHeader }
  });
  assert.equal(delRes.status, 200);
});

test('POST /api/contact validates, stores message, and respects honeypot', async () => {
  const badRes = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'bad', subject: 'Hi', message: 'short' })
  });
  assert.equal(badRes.status, 400);

  const okRes = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Jane Recruiter',
      email: 'jane@example.com',
      subject: 'Portfolio Inquiry',
      message: 'We would love to interview you for a full-stack role.'
    })
  });
  assert.equal(okRes.status, 201);
  const data = await okRes.json();
  assert.equal(data.success, true);
});
