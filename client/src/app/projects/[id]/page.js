import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchServerApi } from '@/services/api';
import { ArrowLeft, ExternalLink, Layers, CheckCircle, Award, ShieldAlert, Sparkles } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';

export const dynamic = 'force-dynamic';

async function loadProject(id) {
  try {
    const res = await fetchServerApi(`/api/projects/${encodeURIComponent(id)}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.project || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = await loadProject(id);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.title,
    description: project.shortDesc,
    openGraph: {
      title: `${project.title} | Mahzil Sohail`,
      description: project.shortDesc,
      images: project.image ? [project.image] : ['/images/Mahzil.png']
    }
  };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const project = await loadProject(id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#050816] text-slate-100 py-14 px-6">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio Projects</span>
        </Link>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8 md:p-10 shadow-2xl space-y-8">
          <header className="space-y-4 border-b border-slate-800 pb-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              {project.tag}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h1>
            <p className="text-lg text-slate-300 leading-relaxed">{project.shortDesc}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-sm font-medium hover:opacity-90 transition"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-cyan-500/40 text-cyan-300 text-sm font-medium hover:bg-cyan-500/10 transition"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </header>

          {project.image && (
            <div className="rounded-xl overflow-hidden border border-slate-800">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full max-h-96 object-cover"
              />
            </div>
          )}

          {project.screenshots?.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-white">Screenshots</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.screenshots.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    loading="lazy"
                    className="rounded-xl border border-slate-800 w-full h-52 object-cover"
                  />
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Tech Stack &amp; Architecture</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200 text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>System Overview</span>
            </h2>
            <p className="text-slate-300 leading-relaxed">{project.description}</p>
          </section>

          {project.role && (
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Engineering Role &amp; Contributions</span>
              </h2>
              <p className="text-slate-300 leading-relaxed">{project.role}</p>
            </section>
          )}

          {project.challenges && (
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Challenges Solved</span>
              </h2>
              <p className="text-slate-300 leading-relaxed">{project.challenges}</p>
            </section>
          )}

          {project.outcomes && (
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Outcomes &amp; Impact</span>
              </h2>
              <p className="text-slate-300 leading-relaxed">{project.outcomes}</p>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
