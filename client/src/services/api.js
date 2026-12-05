export function getBackendUrl() {
  return process.env.BACKEND_URL || 'http://127.0.0.1:5000';
}

/**
 * Fetch data from the Express backend API (for Next.js Server Components).
 */
export async function fetchServerApi(endpoint, options = {}) {
  const url = `${getBackendUrl()}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const res = await fetch(url, {
    cache: 'no-store',
    ...options
  });
  return res;
}
