import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Code, Terminal } from 'lucide-react';

export default function Footer() {
  const { personal, socials } = portfolioData;

  return (
    <footer className="py-12 border-t border-slate-900 bg-slate-950 text-slate-400">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-slate-200">
            {personal.name} • {personal.role}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Built with React, Vite & Tailwind CSS. Designed for campus placements.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-900 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="p-2 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-900 transition-colors"
          >
            <Code className="w-4 h-4" />
          </a>

          <a
            href={socials.codeforces}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Codeforces"
            className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-900 transition-colors"
          >
            <Terminal className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
