import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover } from '../utils/cyberAudio';
import { GithubIcon } from './Icons';
import { Terminal, Code, ExternalLink, Zap, Flame, ShieldAlert } from 'lucide-react';

export default function CyberCoding() {
  const { codingTelemetry } = portfolioData;

  const getIcon = (platform) => {
    switch (platform) {
      case 'CODEFORCES':
        return <Terminal className="w-6 h-6 text-[#00F0FF]" />;
      case 'LEETCODE':
        return <Code className="w-6 h-6 text-[#FCEE0A]" />;
      case 'GITHUB':
        return <GithubIcon className="w-6 h-6 text-[#FF003C]" />;
      default:
        return <Zap className="w-6 h-6 text-[#FCEE0A]" />;
    }
  };

  return (
    <section id="telemetry" className="py-24 border-t border-[#1C2132] bg-[#08090D] relative cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1F2E] pb-6">
          <div>
            <div className="text-xs font-tech text-[#FCEE0A] uppercase tracking-widest flex items-center gap-2">
              <span>[ 03 // CODING_TELEMETRY ]</span>
              <span className="w-8 h-[1px] bg-[#FCEE0A]"></span>
              <span>ALGORITHMIC_WARFARE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase mt-2">
              COMPETITIVE TELEMETRY
            </h2>
          </div>
          <div className="text-xs font-tech text-slate-400">
            METRICS // <span className="text-[#00F0FF]">LIVE_PROOF_OF_WORK</span>
          </div>
        </div>

        {/* 3 Major Coding Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {codingTelemetry.map((item) => (
            <div
              key={item.platform}
              onMouseEnter={playCyberHover}
              className={`flex flex-col justify-between p-6 sm:p-7 bg-[#0B0E17] border-2 ${item.borderClass} clip-cyber-sm transition-all duration-300 group hover:-translate-y-1 shadow-xl shadow-black/60 relative`}
            >
              {/* Corner status tag */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-[#111420] border border-slate-800">
                  {getIcon(item.platform)}
                </div>
                <span className={`text-[11px] font-tech font-bold px-2 py-0.5 border ${item.textAccent} border-current`}>
                  {item.statusTag}
                </span>
              </div>

              <div>
                <p className="text-xs font-tech text-slate-400 uppercase tracking-wider">
                  @{item.handle}
                </p>
                <h3 className={`text-2xl font-black font-heading mt-1 ${item.textAccent}`}>
                  {item.platform}
                </h3>

                <div className="my-4 p-3 bg-[#08090D] border-l-2 border-current font-tech">
                  <div className={`text-lg font-black font-heading ${item.textAccent}`}>
                    {item.metric}
                  </div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-widest">
                    {item.subMetric}
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-tech text-slate-300 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                className="w-full inline-flex items-center justify-between px-4 py-3 bg-[#111422] hover:bg-[#181D30] text-xs font-tech font-bold text-white border border-slate-700 hover:border-white transition-all uppercase tracking-wider"
              >
                <span>OPEN {item.platform} NEXUS</span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
              </a>
            </div>
          ))}
        </div>

        {/* Tactical HUD Telemetry Banner */}
        <div className="mt-12 p-6 bg-[#0E111B] border-l-4 border-[#00F0FF] border-y border-r border-[#1C2233] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-xs font-tech text-[#00F0FF] font-bold flex items-center gap-2 justify-center sm:justify-start">
              <ShieldAlert className="w-4 h-4 text-[#00F0FF]" />
              <span>RECRUITER INTEL // WHY THIS MATTERS FOR PLACEMENTS</span>
            </div>
            <p className="text-xs sm:text-sm font-tech text-slate-300 max-w-2xl">
              Competitive programming is not just about solving puzzles—it proves an engineer can analyze time/space complexities on the fly, structure clean modular code, and handle extreme edge cases under interview pressure.
            </p>
          </div>

          <a
            href={portfolioData.socials.codeforces}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playCyberClick}
            onMouseEnter={playCyberHover}
            className="shrink-0 px-5 py-2.5 bg-[#00F0FF] hover:bg-[#FCEE0A] text-black font-heading font-black text-xs uppercase clip-cyber-btn transition-colors"
          >
            INSPECT CODEFORCES →
          </a>
        </div>

      </div>
    </section>
  );
}
