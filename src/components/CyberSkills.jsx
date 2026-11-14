import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberHover } from '../utils/cyberAudio';
import { Cpu, Terminal, Layers, Wrench } from 'lucide-react';

export default function CyberSkills() {
  const { skillModules } = portfolioData;

  const getModuleIcon = (idx) => {
    switch (idx) {
      case 'MOD_01':
        return <Terminal className="w-4 h-4 text-[#00F0FF]" />;
      case 'MOD_02':
        return <Cpu className="w-4 h-4 text-[#FCEE0A]" />;
      case 'MOD_03':
        return <Layers className="w-4 h-4 text-[#FF003C]" />;
      default:
        return <Wrench className="w-4 h-4 text-[#39FF14]" />;
    }
  };

  return (
    <section id="cyberware" className="py-24 border-t border-[#1C2132] bg-[#07080B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1F2E] pb-6">
          <div>
            <div className="text-xs font-tech text-[#FF003C] uppercase tracking-widest flex items-center gap-2">
              <span>[ 04 // CYBERWARE_MODULES ]</span>
              <span className="w-8 h-[1px] bg-[#FF003C]"></span>
              <span>TECHNICAL_MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase mt-2">
              CYBERWARE & SKILLS
            </h2>
          </div>
          <div className="text-xs font-tech text-slate-400">
            LOADOUT // <span className="text-[#FCEE0A]">COMBAT_READY</span>
          </div>
        </div>

        {/* 4 Skill Modules in 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillModules.map((module) => (
            <div
              key={module.moduleIndex}
              onMouseEnter={playCyberHover}
              className="p-6 sm:p-7 bg-[#0A0D15] border-2 border-[#1E2436] hover:border-[#FCEE0A] transition-colors clip-cyber-sm group"
            >
              {/* Module Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#161B29]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#121624] border border-slate-800">
                    {getModuleIcon(module.moduleIndex)}
                  </div>
                  <div>
                    <span className="text-[10px] font-tech text-slate-500 uppercase tracking-widest block">
                      {module.moduleIndex}
                    </span>
                    <h3 className="font-heading font-black text-lg text-white group-hover:text-[#FCEE0A] transition-colors">
                      {module.title}
                    </h3>
                  </div>
                </div>
                <div className="w-2.5 h-2.5 bg-[#FCEE0A] clip-cyber-tag opacity-70 group-hover:opacity-100"></div>
              </div>

              {/* Skills Progress telemetry */}
              <div className="space-y-4 font-tech text-xs">
                {module.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="font-bold tracking-wider">{skill.name}</span>
                      <span className="text-[#00F0FF]">{skill.level}</span>
                    </div>
                    {/* Cyberpunk Progress Bar */}
                    <div className="h-2 w-full bg-[#121624] border border-[#1E2538] overflow-hidden p-[1px]">
                      <div
                        className="h-full transition-all duration-700"
                        style={{
                          width: skill.level,
                          backgroundColor: module.accent,
                          boxShadow: `0 0 8px ${module.accent}40`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
