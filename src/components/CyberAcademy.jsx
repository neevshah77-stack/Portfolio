import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberHover } from '../utils/cyberAudio';
import { GraduationCap, BookOpen, Binary, Award, MapPin } from 'lucide-react';

export default function CyberAcademy() {
  const { education } = portfolioData;

  return (
    <section id="academy" className="py-24 border-t border-[#1C2132] bg-[#07080B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1F2E] pb-6">
          <div>
            <div className="text-xs font-tech text-[#00F0FF] uppercase tracking-widest flex items-center gap-2">
              <span>[ 02 // ACADEMIC_INDEX ]</span>
              <span className="w-8 h-[1px] bg-[#00F0FF]"></span>
              <span>DJSCE_SPEC</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase mt-2">
              ACADEMY & EDUCATION
            </h2>
          </div>
          <div className="text-xs font-tech text-slate-400">
            LOCATION // <span className="text-white">{education.location}</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Institution Dossier Card */}
          <div className="lg:col-span-7 bg-[#0A0D15] border-2 border-[#1E2436] p-6 sm:p-8 clip-cyber-lg hover:border-[#FCEE0A] transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-[#FCEE0A] text-black font-heading font-black text-xs uppercase clip-cyber-tag">
                {education.batch}
              </span>
              <span className="font-tech text-xs text-slate-400">
                TIMELINE // {education.timeline}
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <p className="text-xs font-tech text-[#00F0FF] uppercase tracking-wider">
                {education.institutionAcronym} // MUMBAI UNIVERSITY AFFILIATED
              </p>
              <h3 className="text-2xl sm:text-3xl font-black font-heading text-white group-hover:text-[#FCEE0A] transition-colors">
                {education.institution}
              </h3>
              <p className="text-base sm:text-lg font-bold font-heading text-[#00F0FF]">
                {education.degree}
              </p>
            </div>

            <p className="font-tech text-sm text-slate-300 leading-relaxed mb-6 border-l-2 border-[#FCEE0A] pl-4 bg-[#0F1320]/50 py-2">
              Pursuing foundational training in Computer Science with advanced focus on Data Science, algorithmic efficiency, distributed computing, and data pipelines at Dwarkadas J. Sanghvi College of Engineering.
            </p>

            {/* Directives checklist */}
            <div className="space-y-2">
              <div className="text-xs font-tech font-bold uppercase text-slate-400">
                CORE CURRICULAR DIRECTIVES:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {education.coreDirectives.map((directive, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={playCyberHover}
                    className="p-2.5 bg-[#0D101A] border border-[#1A2030] text-xs font-tech text-slate-300 flex items-center gap-2 hover:border-[#00F0FF] transition-colors"
                  >
                    <Binary className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                    <span>{directive}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Mindset & Rebel Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A0D15] border border-[#1E2436] p-6 clip-cyber-sm">
              <div className="text-xs font-tech text-[#FCEE0A] uppercase tracking-wider mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#FCEE0A]" />
                <span>THE REBEL PHILOSOPHY</span>
              </div>
              <h4 className="font-heading font-black text-lg text-white mb-2">
                BEYOND TEXTBOOK ROTE
              </h4>
              <p className="font-tech text-xs sm:text-sm text-slate-300 leading-relaxed">
                Rather than treating university coursework as passive theory, I bridge academic data structures directly with real competitive programming contests and high-performance frontend architectures.
              </p>
            </div>

            <div className="bg-[#0A0D15] border border-[#1E2436] p-6 clip-cyber-sm">
              <div className="text-xs font-tech text-[#FF003C] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#FF003C]" />
                <span>PLACEMENT INTENT // 2026-2029</span>
              </div>
              <h4 className="font-heading font-black text-lg text-white mb-2">
                TECHNICAL RIGOR FOR SDE ROLES
              </h4>
              <p className="font-tech text-xs sm:text-sm text-slate-300 leading-relaxed">
                Targeting high-impact Software Development Engineer (SDE) internships and full-time placement pipelines that demand disciplined problem solving, clean system architecture, and fast technical learning.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
