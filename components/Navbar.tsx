import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layers, Cpu, Code, Mail, Briefcase } from 'lucide-react';

const navItems = [
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Cpu },
  { id: 'skills', label: 'Architecture', icon: Layers },
  { id: 'education', label: 'Education', icon: Terminal }, // Changed ID to match section
  { id: 'contact', label: 'Signal', icon: Mail },
];

export const Navbar: React.FC = () => {
  const [activeTab, setActiveTab] = useState('');

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed top-3 sm:top-6 left-0 right-0 z-50 flex justify-center px-2 sm:px-4"
    >
      <div className="flex items-center gap-0.5 sm:gap-1 p-1.5 sm:p-2 rounded-full border border-white/10 bg-[#050505]/80 backdrop-blur-md shadow-2xl shadow-cyan-900/10 overflow-x-auto scrollbar-hide">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="relative px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full group transition-all duration-300 min-w-fit"
          >
            {activeTab === item.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-white/5 rounded-full border border-white/5"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            
            <div className="relative flex items-center gap-1 sm:gap-2 z-10">
              <item.icon size={12} className={`sm:w-[14px] sm:h-[14px] transition-colors duration-300 ${activeTab === item.id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              <span className={`text-[10px] sm:text-xs font-mono uppercase tracking-wide transition-colors duration-300 hidden md:inline-block ${activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
                {item.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};