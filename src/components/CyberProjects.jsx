import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover } from '../utils/cyberAudio';
import { GithubIcon } from './Icons';
import { FolderGit2, ExternalLink, ChevronRight, Terminal } from 'lucide-react';

export default function CyberProjects() {
  const { projects, socials } = portfolioData;

  return (
    <section id="dossiers" className="py-24 border-t border-[#1C2132] bg-[#08090D] relative cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1F2E] pb-6">
          <div>
            <div className="text-xs font-tech text-[#00F0FF] uppercase tracking-widest flex items-center gap-2">
              <span>[ 05 // PROJECT_DOSSIERS ]</span>
              <span className="w-8 h-[1px] bg-[#00F0FF]"></span>
              <span>DEPLOYED_SYSTEMS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase mt-2">
              FEATURED DOSSIERS
            </h2>
          </div>
          <div className="text-xs font-tech text-slate-400">
            SOURCE // <span className="text-[#FCEE0A]">GITHUB_VERIFIED</span>
          </div>
        </div>

        {/* Project Dossier Cards */}
        <div className="space-y-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={playCyberHover}
              className="p-6 sm:p-8 bg-[#0B0E17] border-2 border-[#1E2436] hover:border-[#00F0FF] transition-all duration-300 clip-cyber-lg relative group shadow-2xl shadow-black/80"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#161B29]">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-[#101420] border border-[#232B40] text-xs font-tech text-[#00F0FF]">
                    {project.id}
                  </span>
                  <span className="text-xs font-tech text-slate-400 tracking-wider">
                    CATEGORY // <span className="text-white">{project.category}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playCyberClick}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#121624] hover:bg-[#1A2035] text-white border border-slate-700 hover:border-white text-xs font-tech uppercase tracking-wider transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>SOURCE_CODE</span>
                  </a>

                  {project.live && project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playCyberClick}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#FCEE0A] hover:bg-[#00F0FF] text-black text-xs font-heading font-black uppercase clip-cyber-tag transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 stroke-[3]" />
                      <span>LIVE_EXEC</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Tagline */}
              <div className="mb-5">
                <h3 className="text-2xl sm:text-3xl font-black font-heading text-white group-hover:text-[#FCEE0A] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-tech text-slate-300 mt-2 leading-relaxed max-w-3xl">
                  {project.tagline}
                </p>
              </div>

              {/* Technical Telemetry Specs */}
              <div className="my-5 p-4 bg-[#07090F] border-l-2 border-[#00F0FF] space-y-2">
                <div className="text-[11px] font-tech text-[#00F0FF] uppercase font-bold tracking-wider">
                  SYSTEM_SPECIFICATIONS & HIGHLIGHTS:
                </div>
                <div className="space-y-1.5">
                  {project.telemetry.map((tItem, tIdx) => (
                    <div key={tIdx} className="flex items-start gap-2 text-xs font-tech text-slate-300">
                      <ChevronRight className="w-3.5 h-3.5 text-[#FCEE0A] shrink-0 mt-0.5" />
                      <span>{tItem}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-4 border-t border-[#161B29] flex flex-wrap items-center gap-2 font-tech text-xs">
                <span className="text-slate-500 uppercase mr-1">CHIPS:</span>
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#101422] border border-[#1F263A] text-slate-300 hover:text-[#00F0FF] hover:border-[#00F0FF] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Repos CTA */}
        <div className="mt-12 text-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playCyberClick}
            onMouseEnter={playCyberHover}
            className="inline-flex items-center gap-3 px-6 py-3 bg-[#111422] hover:bg-[#191F33] border-2 border-slate-700 hover:border-[#00F0FF] text-white font-tech text-sm uppercase tracking-wider transition-all"
          >
            <GithubIcon className="w-4 h-4 text-[#00F0FF]" />
            <span>EXPLORE FULL GITHUB MATRIX [@neevshah77-stack] →</span>
          </a>
        </div>

      </div>
    </section>
  );
}
