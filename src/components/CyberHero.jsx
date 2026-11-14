import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover } from '../utils/cyberAudio';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Terminal, Code, ArrowUpRight, Crosshair, ShieldCheck, Zap } from 'lucide-react';

export default function CyberHero() {
  const { personal, socials } = portfolioData;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="specs" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden cyber-grid">
      {/* Background neon ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00F0FF]/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[250px] bg-[#FCEE0A]/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Directives */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status bar & chip identifier */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#10131E] border-l-2 border-[#FCEE0A] text-[#FCEE0A] font-tech text-xs tracking-wider uppercase">
              <span className="w-2 h-2 bg-[#FCEE0A] animate-ping inline-block"></span>
              <span>{personal.status}</span>
              <span className="text-slate-600">//</span>
              <span className="text-slate-400">{personal.chipId}</span>
            </div>

            {/* Giant Cyberpunk Headline */}
            <div className="space-y-1">
              <p className="font-tech text-xs sm:text-sm text-[#00F0FF] tracking-widest uppercase flex items-center gap-2">
                <Crosshair className="w-3.5 h-3.5 text-[#00F0FF]" />
                NETRUNNER // DATA SCIENCE SPECIALIST
              </p>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-heading text-white tracking-tight uppercase leading-none hover-glitch">
                {personal.name.split(' ')[0]}
                <span className="text-[#FCEE0A] block sm:inline sm:ml-4">
                  {personal.name.split(' ')[1]}
                </span>
              </h1>
            </div>

            {/* Tactical Tagline */}
            <div className="p-4 bg-[#0D0F17] border-l-4 border-[#00F0FF] border-y border-r border-[#1C2132] font-tech text-slate-300 text-sm sm:text-base leading-relaxed">
              <div className="text-[11px] text-[#00F0FF] mb-1 font-bold">
                DIRECTIVE_LOG // 0x2029
              </div>
              <p>{personal.heroDescription}</p>
            </div>

            {/* Tactical Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#dossiers"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="px-6 py-3.5 bg-[#FCEE0A] hover:bg-[#00F0FF] text-black font-heading font-black text-sm tracking-wider uppercase clip-cyber-btn transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2 shadow-lg shadow-[#FCEE0A]/20"
              >
                <span>INITIALIZE DOSSIERS</span>
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </a>

              <a
                href="#telemetry"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="px-6 py-3.5 bg-[#10131E] hover:bg-[#181D2E] text-white border border-[#00F0FF]/50 hover:border-[#00F0FF] font-heading font-bold text-sm tracking-wider uppercase clip-cyber-btn transition-all duration-200 flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-[#00F0FF]" />
                <span>CODEFORCES & LEETCODE</span>
              </a>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="px-5 py-3.5 bg-[#141622] hover:bg-[#1E2235] text-[#FF003C] hover:text-white border border-[#FF003C]/40 hover:border-[#FF003C] font-tech text-xs tracking-wider uppercase clip-cyber-btn transition-colors"
              >
                RESUME.DAT ↗
              </a>
            </div>

            {/* Cyber Network Links */}
            <div className="pt-4 flex items-center gap-3 font-tech text-xs">
              <span className="text-slate-500 uppercase">ACCESS_KEYS:</span>
              
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="p-2 bg-[#10121A] border border-[#202538] hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] transition-colors"
                title="GitHub Nexus"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="p-2 bg-[#10121A] border border-[#202538] hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="px-3 py-1.5 bg-[#10121A] border border-[#202538] hover:border-[#00F0FF] text-slate-300 hover:text-[#00F0FF] transition-colors flex items-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>CF // neevshah77</span>
              </a>

              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="px-3 py-1.5 bg-[#10121A] border border-[#202538] hover:border-[#FCEE0A] text-slate-300 hover:text-[#FCEE0A] transition-colors flex items-center gap-1.5"
              >
                <Code className="w-3.5 h-3.5 text-[#FCEE0A]" />
                <span>LC // I0H2VqUIAr</span>
              </a>
            </div>
          </div>

          {/* Right Column: Cyberpunk Photo & HUD Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md p-4 bg-[#0A0C14] border-2 border-[#1E2335] shadow-2xl shadow-cyan-950/20 clip-photo-frame group">
              
              {/* Corner reticles */}
              <div className="absolute top-2 left-2 text-[10px] font-tech text-[#00F0FF] flex items-center gap-1">
                <span>[+]</span>
                <span>TARGET_LOCK</span>
              </div>
              <div className="absolute top-2 right-2 text-[10px] font-tech text-[#FCEE0A]">
                NETRUNNER // LVL.99
              </div>

              {/* Avatar Picture with cybernetic overlays */}
              <div className="relative mt-6 mb-4 aspect-square bg-[#0F121C] border border-[#00F0FF]/30 overflow-hidden clip-cyber-sm">
                <img
                  src={imgError ? "https://avatars.githubusercontent.com/u/247197797?v=4" : (personal.avatarUrl || "/neev.jpg")}
                  alt={personal.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />

                {/* Scanline & Reticle Overlay */}
                <div className="absolute inset-0 cyber-scanlines opacity-40 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent font-tech flex items-center justify-between text-xs">
                  <div className="text-white font-bold tracking-wider">
                    {personal.name}
                  </div>
                  <div className="text-[#00F0FF] text-[10px]">
                    ID // 0xNEEV77
                  </div>
                </div>
              </div>

              {/* Bio Telemetry Specs inside frame */}
              <div className="space-y-2 font-tech text-xs border-t border-[#1C2132] pt-3">
                <div className="flex justify-between text-slate-400">
                  <span>ACADEMY:</span>
                  <span className="text-[#FCEE0A] font-bold">DJSCE MUMBAI</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>SPECIALIZATION:</span>
                  <span className="text-[#00F0FF]">CSE (DATA SCIENCE)</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>OPERATIONAL CLASS:</span>
                  <span className="text-white">BATCH 2029</span>
                </div>
              </div>

              {/* Bottom decorative barcode */}
              <div className="mt-3 pt-2 border-t border-slate-900 flex items-center justify-between font-tech text-[10px] text-slate-500">
                <span>||||| |||| || ||||||| |||</span>
                <span className="text-emerald-400">BIOMETRICS // ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quick Telemetry Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-[#0A0D15] border-l-2 border-[#00F0FF] border-y border-r border-[#1A1F30]">
            <div className="text-[10px] font-tech text-slate-500 uppercase">PLATFORM // 01</div>
            <div className="font-heading font-black text-xl text-[#00F0FF] mt-0.5">CODEFORCES</div>
            <div className="text-xs font-tech text-slate-300 mt-1">@neevshah77 • Div. 2 Contests</div>
          </div>

          <div className="p-4 bg-[#0A0D15] border-l-2 border-[#FCEE0A] border-y border-r border-[#1A1F30]">
            <div className="text-[10px] font-tech text-slate-500 uppercase">PLATFORM // 02</div>
            <div className="font-heading font-black text-xl text-[#FCEE0A] mt-0.5">LEETCODE</div>
            <div className="text-xs font-tech text-slate-300 mt-1">200+ Problems Compiled</div>
          </div>

          <div className="p-4 bg-[#0A0D15] border-l-2 border-[#FF003C] border-y border-r border-[#1A1F30]">
            <div className="text-[10px] font-tech text-slate-500 uppercase">ACADEMY // SPEC</div>
            <div className="font-heading font-black text-xl text-[#FF003C] mt-0.5">DJSCE '29</div>
            <div className="text-xs font-tech text-slate-300 mt-1">CSE (Data Science)</div>
          </div>

          <div className="p-4 bg-[#0A0D15] border-l-2 border-[#39FF14] border-y border-r border-[#1A1F30]">
            <div className="text-[10px] font-tech text-slate-500 uppercase">STACK CORE</div>
            <div className="font-heading font-black text-xl text-[#39FF14] mt-0.5">C++ / REACT</div>
            <div className="text-xs font-tech text-slate-300 mt-1">Full-Stack & Algorithms</div>
          </div>
        </div>

      </div>
    </section>
  );
}
