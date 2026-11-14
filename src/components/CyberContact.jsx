import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { playCyberClick, playCyberHover } from '../utils/cyberAudio';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail, Send, Copy, Check, Terminal, Radio } from 'lucide-react';

export default function CyberContact() {
  const { personal, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    playCyberClick();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    playCyberClick();
    const mailtoUrl = `mailto:${personal.email}?subject=RECRUITMENT // INQUIRY from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(
      `SENDER: ${formData.name}\nEMAIL: ${formData.email}\n\nTRANSMISSION:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="neural-link" className="py-24 border-t border-[#1C2132] bg-[#07080B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A1F2E] pb-6">
          <div>
            <div className="text-xs font-tech text-[#FCEE0A] uppercase tracking-widest flex items-center gap-2">
              <span>[ 06 // NEURAL_LINK ]</span>
              <span className="w-8 h-[1px] bg-[#FCEE0A]"></span>
              <span>DIRECT_TRANSMISSION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase mt-2">
              INITIALIZE CONTACT
            </h2>
          </div>
          <div className="text-xs font-tech text-slate-400">
            CHANNEL // <span className="text-[#39FF14]">SECURE_SOCKET</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Access Keys */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Copy Email Box */}
            <div className="p-6 bg-[#0B0E17] border-2 border-[#1E2436] clip-cyber-sm">
              <div className="text-xs font-tech text-[#00F0FF] uppercase tracking-wider mb-1 flex items-center gap-2">
                <Radio className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
                <span>PRIMARY COMMS FREQUENCY</span>
              </div>
              <p className="font-tech text-lg text-white font-bold my-2 select-all">
                {personal.email}
              </p>
              <button
                onClick={handleCopy}
                onMouseEnter={playCyberHover}
                className="w-full mt-2 py-3 bg-[#111624] hover:bg-[#1A2035] text-xs font-tech font-bold uppercase tracking-wider text-[#FCEE0A] border border-[#FCEE0A]/40 hover:border-[#FCEE0A] flex items-center justify-center gap-2 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#39FF14]" />
                    <span className="text-[#39FF14]">FREQUENCY COPIED TO CLIPBOARD!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>COPY EMAIL FREQUENCY</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Network Cards */}
            <div className="p-6 bg-[#0B0E17] border-2 border-[#1E2436] clip-cyber-sm space-y-3 font-tech text-xs">
              <span className="text-slate-500 uppercase tracking-widest block mb-2">
                SECURE SOCIAL PIPES:
              </span>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="flex items-center justify-between p-3.5 bg-[#0D101C] hover:bg-[#141A2E] border border-slate-800 hover:border-[#00F0FF] text-white transition-colors"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-4 h-4 text-[#00F0FF]" />
                  <span className="font-bold">LINKEDIN // NEEV SHAH</span>
                </div>
                <span className="text-[#00F0FF]">TRANSMIT ↗</span>
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playCyberClick}
                onMouseEnter={playCyberHover}
                className="flex items-center justify-between p-3.5 bg-[#0D101C] hover:bg-[#141A2E] border border-slate-800 hover:border-[#FCEE0A] text-white transition-colors"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-[#FCEE0A]" />
                  <span className="font-bold">GITHUB // NEEVSHAH77-STACK</span>
                </div>
                <span className="text-[#FCEE0A]">TRANSMIT ↗</span>
              </a>
            </div>

            {/* Tactical Recruiter Note */}
            <div className="p-4 bg-[#0A0C14] border-l-2 border-[#FCEE0A] font-tech text-xs text-slate-400">
              ⚡ Open to discussions regarding 2027/2028 technical internships, competitive programming collaborations, and SDE development roles.
            </div>
          </div>

          {/* Right Column: Terminal Transmission Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#0B0E17] border-2 border-[#1E2436] clip-cyber-lg">
              <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#161B29] font-tech text-xs">
                <span className="text-[#00F0FF] font-bold">SEND_PACKET.EXE</span>
                <span className="text-slate-500">ENCRYPTION // AES-256</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 font-tech text-xs">
                <div>
                  <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                    // SENDER_IDENTIFIER (NAME)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Recruiter or Hiring Lead"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080A10] border border-[#20273A] text-white placeholder-slate-600 focus:outline-none focus:border-[#FCEE0A] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                    // RETURN_ADDRESS (EMAIL)
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="lead@techcorp.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080A10] border border-[#20273A] text-white placeholder-slate-600 focus:outline-none focus:border-[#00F0FF] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                    // TRANSMISSION_PAYLOAD (MESSAGE)
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Input message payload, project proposal, or interview opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#080A10] border border-[#20273A] text-white placeholder-slate-600 focus:outline-none focus:border-[#00F0FF] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={playCyberHover}
                  className="w-full py-4 bg-[#FCEE0A] hover:bg-[#00F0FF] text-black font-heading font-black text-xs sm:text-sm uppercase tracking-widest clip-cyber-btn transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#FCEE0A]/20"
                >
                  <Send className="w-4 h-4 stroke-[3]" />
                  <span>TRANSMIT PACKET VIA MAILTO</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
