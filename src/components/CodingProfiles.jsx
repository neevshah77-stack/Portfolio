import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { Terminal, Code, ExternalLink, Trophy, Flame } from 'lucide-react';

export default function CodingProfiles() {
  const { codingProfiles } = portfolioData;

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'LeetCode':
        return <Code className="w-6 h-6 text-amber-400" />;
      case 'Codeforces':
        return <Terminal className="w-6 h-6 text-blue-400" />;
      case 'GitHub':
        return <GithubIcon className="w-6 h-6 text-purple-400" />;
      default:
        return <Trophy className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="coding-stats" className="py-20 border-t border-slate-900 bg-slate-950/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-950/50 border border-amber-800/40 mb-3">
            <Flame className="w-3.5 h-3.5" />
            Proof of Work
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Competitive Coding & Profiles</h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Where I solve algorithmic challenges, analyze time/space complexity, and practice under contest pressure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {codingProfiles.map((profile) => (
            <div
              key={profile.platform}
              className="flex flex-col justify-between p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 group shadow-lg shadow-black/40"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                    {getPlatformIcon(profile.platform)}
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${profile.color}`}>
                    {profile.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {profile.platform}
                </h3>
                
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  @{profile.handle}
                </p>

                <div className="my-4 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/60 inline-block">
                  <span className="text-sm font-bold text-slate-200">
                    {profile.highlight}
                  </span>
                </div>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {profile.description}
                </p>
              </div>

              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <span>View {profile.platform} Profile</span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          ))}
        </div>

        {/* Placement Highlight Banner */}
        <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/30 to-slate-900/60 border border-cyan-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-semibold text-slate-200">
              💡 Why Interviewers Love Coding Profiles
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Consistent ratings demonstrate strong foundational problem solving, algorithmic thinking, and debugging discipline under time constraints.
            </p>
          </div>
          <a
            href={portfolioData.socials.codeforces}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-semibold px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 transition-colors"
          >
            Check Contest Rating →
          </a>
        </div>
      </div>
    </section>
  );
}
