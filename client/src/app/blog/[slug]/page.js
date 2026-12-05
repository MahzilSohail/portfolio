import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchServerApi } from '@/services/api';
import { ArrowLeft, Calendar } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function loadPost(slug) {
  try {
    const res = await fetchServerApi(`/api/blog/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.post || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await loadPost(slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt
    }
  };
}

function renderMarkdown(markdown) {
  const lines = String(markdown || '').split('\n');
  const elements = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-6 space-y-1.5 text-slate-300 my-4">
          {listItems.map((item, idx) => (
            <li key={idx}>{formatInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      listItems.push(trimmed.slice(2));
      return;
    }
    flushList(idx);

    if (!trimmed) return;
    if (trimmed.startsWith('### ')) {
      elements.push(<h3 key={idx} className="text-xl font-semibold text-white mt-6 mb-2">{trimmed.slice(4)}</h3>);
    } else if (trimmed.startsWith('## ')) {
      elements.push(<h2 key={idx} className="text-2xl font-bold text-white mt-8 mb-3">{trimmed.slice(3)}</h2>);
    } else if (trimmed.startsWith('# ')) {
      elements.push(<h1 key={idx} className="text-3xl font-bold text-white mt-4 mb-4">{trimmed.slice(2)}</h1>);
    } else {
      elements.push(<p key={idx} className="text-slate-300 leading-relaxed my-3">{formatInline(trimmed)}</p>);
    }
  });

  flushList('end');
  return elements;
}

function formatInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-sm font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await loadPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#050816] text-slate-100 py-14 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 md:p-10 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-4">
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

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">{post.title}</h1>
          <div className="border-t border-slate-800 pt-6">
            {renderMarkdown(post.content)}
          </div>
        </article>
      </div>
    </main>
  );
}
