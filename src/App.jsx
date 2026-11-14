import React from 'react';
import CyberNavbar from './components/CyberNavbar';
import CyberHero from './components/CyberHero';
import CyberAcademy from './components/CyberAcademy';
import CyberCoding from './components/CyberCoding';
import CyberSkills from './components/CyberSkills';
import CyberProjects from './components/CyberProjects';
import CyberContact from './components/CyberContact';
import CyberFooter from './components/CyberFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08090C] text-[#E0E2EC] relative selection:bg-[#FCEE0A] selection:text-black">
      {/* Background Cyberpunk Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none cyber-grid z-0 opacity-40"></div>
      
      {/* Top Navbar */}
      <CyberNavbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <CyberHero />
        <CyberAcademy />
        <CyberCoding />
        <CyberSkills />
        <CyberProjects />
        <CyberContact />
      </main>

      {/* Footer */}
      <CyberFooter />
    </div>
  );
}
