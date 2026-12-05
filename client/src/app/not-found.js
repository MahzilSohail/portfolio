import Link from 'next/link';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050816] text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center p-8 rounded-2xl border border-cyan-500/20 bg-slate-900/70 backdrop-blur-xl shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-6">
          <Terminal className="w-3.5 h-3.5" />
          <span>ERR_NODE_NOT_FOUND :: 404</span>
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-white mb-3">
          Sector Not Found
        </h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          The route you requested does not exist or has been moved to another coordinate in the portfolio system.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium hover:opacity-90 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Core</span>
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 text-slate-200 hover:border-cyan-400/50 transition"
          >
            <span>Read Blog</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
