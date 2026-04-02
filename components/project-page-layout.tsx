import Link from "next/link"
import type { Project } from "@/lib/projects"

interface Props {
  project: Project
}

export default function ProjectPageLayout({ project }: Props) {
  return (
    <main className="min-h-screen bg-background pt-24 pb-32 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Back navigation */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors mb-12 group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Portfolio
        </Link>

        {/* Hero */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.accent} bg-clip-text text-transparent border border-white/20`}>
              {project.category}
            </span>
            {project.featured && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold border border-cyan-500/40 text-cyan-300 bg-cyan-500/10">
                Featured Project
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-pretty">{project.title}</h1>
          <p className="text-xl text-gray-300 mb-6 leading-relaxed">{project.tagline}</p>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all text-sm font-semibold"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {project.urlLabel ?? project.url}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>

        {/* Stack */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-sm font-semibold text-gray-300 bg-white/5 rounded-lg border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem */}
        <div className="mb-10">
          <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-gradient-to-b from-red-500/60 to-orange-500/60" />
            <h2 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-4">The Problem</h2>
            <p className="text-gray-300 leading-relaxed text-lg">{project.problem}</p>
          </div>
        </div>

        {/* Solution */}
        <div className="mb-10">
          <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-gradient-to-b from-cyan-500/60 to-violet-500/60" />
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">The Solution</h2>
            <p className="text-gray-300 leading-relaxed text-lg">{project.solution}</p>
          </div>
        </div>

        {/* Results */}
        <div className="mb-12">
          <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-gradient-to-b from-green-500/60 to-emerald-500/60" />
            <h2 className="text-xs font-bold text-green-400 uppercase tracking-widest mb-6">Results & Impact</h2>
            <ul className="space-y-3">
              {project.results.map((result, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <span className="text-green-400 font-bold mt-0.5 shrink-0">✓</span>
                  <span className="leading-relaxed">{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-4 items-center justify-between pt-8 border-t border-white/10">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50"
            >
              View Live Project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ) : (
            <a
              href="mailto:emmanuelmrchukwuebuka@gmail.com?subject=Project Inquiry"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold transition-all duration-300 shadow-lg shadow-cyan-500/30"
            >
              Enquire About This Project
            </a>
          )}

          <Link
            href="/#contact"
            className="px-8 py-4 rounded-xl border border-violet-500/50 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400 transition-all duration-300 font-semibold"
          >
            Work With Me
          </Link>
        </div>

      </div>
    </main>
  )
}
