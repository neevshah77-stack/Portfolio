import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Layers, Code2, Globe, Cpu, Wrench } from 'lucide-react';

export default function Skills() {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="w-5 h-5 text-blue-400" />,
      items: skills.languages,
      badgeColor: 'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:border-blue-500/40',
    },
    {
      title: 'Web & Frameworks',
      icon: <Globe className="w-5 h-5 text-cyan-400" />,
      items: skills.web,
      badgeColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:border-cyan-500/40',
    },
    {
      title: 'Core CS Fundamentals',
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      items: skills.csFundamentals,
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:border-emerald-500/40',
    },
    {
      title: 'Developer Tools & Platforms',
      icon: <Wrench className="w-5 h-5 text-purple-400" />,
      items: skills.tools,
      badgeColor: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-500/40',
    },
  ];

  return (
    <section id="skills" className="py-20 border-t border-slate-900 bg-slate-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 mb-3">
            <Layers className="w-3.5 h-3.5" />
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Skills & Competencies</h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Technologies and foundational engineering concepts I leverage to build software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-200">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${category.badgeColor}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

