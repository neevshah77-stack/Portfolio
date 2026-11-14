import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { 
  Mail, 
  FileText, 
  ArrowRight, 
  Code, 
  Terminal, 
  ExternalLink 
} from 'lucide-react';

export default function Hero() {
  const { personal, socials } = portfolioData;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[500px] sm:h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-cyan-950/70 border border-cyan-800/60 text-cyan-300 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{personal.status}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100">
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">
              {personal.name}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl font-semibold text-slate-300 max-w-3xl mx-auto">
            {personal.role}
          </p>

          {/* Tagline */}
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {personal.tagline}
          </p>

          {/* Call to Actions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-slate-600 transition-all transform hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Resume PDF</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800/60 border border-slate-800 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Quick Social Badges */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all"
            >
              <GithubIcon className="w-5 h-5" />
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-500/30 hover:bg-slate-800 transition-all"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <a
              href={socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-amber-400 hover:border-amber-500/30 transition-all"
            >
              <Code className="w-4 h-4 text-amber-500" />
              <span>LeetCode</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>

            <a
              href={socials.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-blue-400 hover:border-blue-500/30 transition-all"
            >
              <Terminal className="w-4 h-4 text-blue-500" />
              <span>Codeforces</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-center hover:border-slate-700 transition-colors">
            <p className="text-2xl font-bold text-slate-100">DSA & CP</p>
            <p className="text-xs font-medium text-slate-400 mt-1">Problem Solving on LeetCode & Codeforces</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-center hover:border-slate-700 transition-colors">
            <p className="text-2xl font-bold text-cyan-400">React & Modern Web</p>
            <p className="text-xs font-medium text-slate-400 mt-1">Component-driven Frontend Development</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-center hover:border-slate-700 transition-colors">
            <p className="text-2xl font-bold text-emerald-400">CS Fundamentals</p>
            <p className="text-xs font-medium text-slate-400 mt-1">OOP, OS, DBMS & Computer Networks</p>
          </div>
        </div>
      </div>
    </section>
  );
}
