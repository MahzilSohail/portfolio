import Link from 'next/link';
import { fetchServerApi } from '@/services/api';
import { ArrowLeft, Calendar, ArrowRight, BookOpen } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Engineering Blog',
  description: 'Technical articles, system architecture notes, and full-stack development insights by Mahzil Sohail.'
};

export default async function BlogPage() {
  let posts = [];
  try {
    const res = await fetchServerApi('/api/blog');
    if (res.ok) {
      const data = await res.json();
      posts = data.posts || [];
    }
  } catch {
    posts = [];
  }

  return (
    <main className="min-h-screen bg-[#050816] text-slate-100 py-14 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Technical Writing</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Engineering Blog</h1>
          <p className="text-slate-400 mt-2">
            Architecture deep dives, full-stack lessons, and software engineering notes.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/60 text-center text-slate-400">
            No blog posts published yet.
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="p-6 md:p-8 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-cyan-500/40 transition"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                  <Link href={`/blog/${post.slug}`} className="hover:text-cyan-400 transition">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-slate-300 mb-4 leading-relaxed">{post.excerpt}</p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
