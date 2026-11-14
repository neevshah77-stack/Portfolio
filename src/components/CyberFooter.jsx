import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover } from '../utils/cyberAudio';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Terminal, Code, ArrowUp } from 'lucide-react';

export default function CyberFooter() {
  const { personal, socials, education } = portfolioData;

  const scrollToTop = () => {
    playCyberClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#1C2132] bg-[#050608] font-tech text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#141824]">
          <div className="text-center md:text-left space-y-1">
            <div className="font-heading font-black text-sm text-white flex items-center gap-2 justify-center md:justify-start">
              <span className="w-2 h-2 bg-[#FCEE0A]"></span>
              <span>{personal.name}</span>
              <span className="text-[#00F0FF]">// {education.institutionAcronym}</span>
            </div>
            <p className="text-slate-500">
              {education.department} • {education.batch}
            </p>
          </div>

          {/* Social access keys */}
          <div className="flex items-center gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playCyberClick}
              onMouseEnter={playCyberHover}
              aria-label="GitHub"
              className="p-2.5 bg-[#0C0F18] border border-[#1E2538] hover:border-[#FCEE0A] text-slate-300 hover:text-[#FCEE0A] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playCyberClick}
              onMouseEnter={playCyberHover}
              aria-label="LinkedIn"
              className="p-2.5 bg-[#0C0F18] border border-[#1E2538] hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={socials.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playCyberClick}
              onMouseEnter={playCyberHover}
              aria-label="Codeforces"
              className="p-2.5 bg-[#0C0F18] border border-[#1E2538] hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </a>

            <a
              href={socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playCyberClick}
              onMouseEnter={playCyberHover}
              aria-label="LeetCode"
              className="p-2.5 bg-[#0C0F18] border border-[#1E2538] hover:border-[#FCEE0A] text-slate-300 hover:text-[#FCEE0A] transition-colors"
            >
              <Code className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              onMouseEnter={playCyberHover}
              className="ml-2 px-3 py-2.5 bg-[#FCEE0A] hover:bg-[#00F0FF] text-black font-heading font-black text-xs uppercase flex items-center gap-1 clip-cyber-tag transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[3]" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            TERMINAL // DJSCE.CSE_DS.NEEV_SHAH • ALL PROTOCOLS VERIFIED
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#00F0FF]">ZERO_AI_SLOP_CERTIFIED</span>
            <span>|||| |||||| |||</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
