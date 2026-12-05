import { fetchServerApi } from '@/services/api';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const staticRoutes = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 }
  ];

  let projectRoutes = [];
  let blogRoutes = [];

  try {
    const [projRes, blogRes] = await Promise.all([
      fetchServerApi('/api/projects'),
      fetchServerApi('/api/blog')
    ]);
    if (projRes.ok) {
      const { projects = [] } = await projRes.json();
      projectRoutes = projects.map((p) => ({
        url: `${baseUrl}/projects/${p.id}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.7
      }));
    }
    if (blogRes.ok) {
      const { posts = [] } = await blogRes.json();
      blogRoutes = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.7
      }));
    }
  } catch {
    // Fallback to static routes if backend is unreachable during build
  }

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
