import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { FolderGit2, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const { projects, socials } = portfolioData;

  return (
    <section id="projects" className="py-20 border-t border-slate-900 bg-slate-950/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Portfolio Highlights
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Featured Projects</h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Real projects demonstrating problem solving, architectural design, and clean code practices.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all duration-300 shadow-xl shadow-black/20 group"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 px-2.5 py-1 rounded-md bg-cyan-950/50 border border-cyan-800/40">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-100 mt-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>

                  {project.live && project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-colors font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Key Features / Impact */}
              <div className="mb-6 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Key Technical Highlights:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-500 mr-2">Tech:</span>
                {project.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Repos CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-400 mb-3">
            Want to explore all my repositories and experiments?
          </p>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
          >
            <GithubIcon className="w-4 h-4 text-purple-400" />
            <span>Visit @neevshah77-stack on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
