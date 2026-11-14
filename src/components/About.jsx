import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award, Compass, Sparkles } from 'lucide-react';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 border-t border-slate-900 bg-slate-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">About Me</h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            My journey, academic foundation, and what drives my curiosity in tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Summary Box */}
          <div className="md:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h3 className="text-lg font-bold text-slate-200 mb-3 flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                Who I Am
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {about.summary}
              </p>
            </div>

            {/* Core Interests */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <h3 className="text-lg font-bold text-slate-200 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" />
                Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {about.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-800/80 text-slate-200 border border-slate-700/80"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Academic Card */}
          <div className="md:col-span-5">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                Education
              </span>

              <h3 className="text-xl font-bold text-slate-100 mt-1">
                {about.education.degree}
              </h3>

              <p className="text-slate-300 text-sm font-medium mt-1">
                {about.education.institution}
              </p>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs sm:text-sm text-slate-400">
                <span className="font-mono">{about.education.timeline}</span>
                <span className="px-2.5 py-1 rounded-md bg-cyan-950/50 border border-cyan-800/40 text-cyan-300 font-semibold">
                  {about.education.score}
                </span>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-800/40 border border-slate-800 text-xs text-slate-400">
                💡 <span className="text-slate-300 font-medium">Placement Tip:</span> Keep your CGPA visible if ≥ 7.5 or 8.0, and highlight core coursework in your interviews.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

