import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover, toggleCyberSound, isCyberSoundEnabled } from '../utils/cyberAudio';
import { Volume2, VolumeX, Menu, X, Terminal, Cpu } from 'lucide-react';

export default function CyberNavbar() {
  const [soundOn, setSoundOn] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSoundToggle = () => {
    const nextState = toggleCyberSound();
    setSoundOn(nextState);
    if (nextState) playCyberClick();
  };

  const navLinks = [
    { label: 'SPECS', num: '01', href: '#specs' },
    { label: 'ACADEMY', num: '02', href: '#academy' },
    { label: 'TELEMETRY', num: '03', href: '#telemetry' },
    { label: 'CYBERWARE', num: '04', href: '#cyberware' },
    { label: 'DOSSIERS', num: '05', href: '#dossiers' },
    { label: 'NEURAL-LINK', num: '06', href: '#neural-link' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#08090C]/90 backdrop-blur-md border-b border-[#1F2433]">
      {/* Top telemetry bar */}
      <div className="bg-[#0B0D14] border-b border-[#181C28] px-4 py-1 text-[11px] font-tech text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[#00F0FF]">
            <span className="w-1.5 h-1.5 bg-[#00F0FF] animate-pulse"></span>
            SYS.NODE // DJSCE.MUMBAI
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline text-[#FCEE0A] font-semibold">
            PROTOCOL // CSE-DS-2029
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-400 font-tech">
            TIME // <span className="text-slate-200">{timeStr || '00:00:00'}</span>
          </span>
          <button
            onClick={handleSoundToggle}
            onMouseEnter={playCyberHover}
            className="flex items-center gap-1 text-[10px] uppercase font-tech px-2 py-0.5 border border-slate-700 hover:border-[#FCEE0A] text-slate-300 hover:text-[#FCEE0A] transition-colors"
          >
            {soundOn ? <Volume2 className="w-3 h-3 text-[#FCEE0A]" /> : <VolumeX className="w-3 h-3 text-red-500" />}
            <span className="hidden md:inline">{soundOn ? 'SFX: ON' : 'SFX: MUTE'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          onClick={playCyberClick}
          onMouseEnter={playCyberHover}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 bg-[#FCEE0A] text-black flex items-center justify-center font-heading font-black text-lg clip-cyber-sm group-hover:bg-[#00F0FF] transition-colors">
            N
          </div>
          <div>
            <div className="font-heading font-black text-lg tracking-wider text-white group-hover:text-[#FCEE0A] transition-colors flex items-center gap-1">
              <span>{portfolioData.personal.name}</span>
              <span className="text-[#00F0FF] text-xs font-tech font-normal">[077]</span>
            </div>
            <div className="text-[10px] font-tech text-slate-400 tracking-widest uppercase -mt-0.5">
              DJSCE // DATA SCIENCE SDE
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.num}
              href={link.href}
              onClick={playCyberClick}
              onMouseEnter={playCyberHover}
              className="text-xs font-tech tracking-wider text-slate-300 hover:text-[#00F0FF] transition-colors flex items-center gap-1 group py-1"
            >
              <span className="text-[#FCEE0A] text-[10px] group-hover:text-[#00F0FF] font-bold">
                {link.num}
              </span>
              <span>{link.label}</span>
            </a>
          ))}

          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playCyberClick}
            onMouseEnter={playCyberHover}
            className="px-4 py-2 bg-[#FCEE0A] hover:bg-[#00F0FF] text-black font-heading font-bold text-xs tracking-wider uppercase clip-cyber-btn transition-all transform hover:-translate-y-0.5 shadow-md shadow-[#FCEE0A]/20"
          >
            RESUME.PDF ↗
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-3">
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-[#FCEE0A] text-black font-heading font-bold text-[11px] clip-cyber-btn"
          >
            RESUME
          </a>
          <button
            onClick={() => {
              setMobileOpen(!mobileOpen);
              playCyberClick();
            }}
            className="p-1.5 border border-[#1F2433] text-slate-300 hover:text-[#FCEE0A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0C13] border-b border-[#FCEE0A]/30 px-6 py-5 space-y-3 font-tech">
          {navLinks.map((link) => (
            <a
              key={link.num}
              href={link.href}
              onClick={() => {
                setMobileOpen(false);
                playCyberClick();
              }}
              className="block text-sm text-slate-200 hover:text-[#FCEE0A] py-1 border-b border-slate-900"
            >
              <span className="text-[#00F0FF] mr-2">[{link.num}]</span>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
