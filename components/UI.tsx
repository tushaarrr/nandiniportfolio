import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { StaggeredText } from './Motion';

// --- SECTION TITLE ---
interface SectionTitleProps {
  children: string; // Changed to string to enforce text for animation
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children, subtitle }) => {
  return (
    <div className="mb-8 sm:mb-10 md:mb-12">
      <div className="flex items-center gap-2 sm:gap-3 mb-2">
        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-500 animate-pulse"></span>
        <div className="text-xs sm:text-sm font-mono text-cyan-500 uppercase tracking-[0.2em]">
          <StaggeredText text={children} staggerValue={0.03} />
        </div>
      </div>
      {subtitle && (
        <div className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-white">
          <StaggeredText text={subtitle} staggerValue={0.02} delay={0.3} />
        </div>
      )}
    </div>
  );
};

// --- BENTO CARD ---
interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  title?: string;
  subtitle?: string;
  tags?: string[];
  link?: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({ children, className = "", delay = 0, title, subtitle, tags, link }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay }}
      className={`group relative overflow-hidden bg-[#0A0A0A] border border-white/5 hover:border-white/10 transition-colors duration-500 rounded-xl sm:rounded-2xl p-4 sm:p-6 ${className}`}
    >
      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        {(title || subtitle) && (
          <div className="mb-3 sm:mb-4 flex justify-between items-start gap-2">
            <div className="flex-1 min-w-0">
              {subtitle && <span className="text-[10px] sm:text-xs font-mono text-cyan-600 uppercase tracking-wider mb-1 block">{subtitle}</span>}
              {title && <h3 className="text-lg sm:text-xl md:text-2xl font-display text-white group-hover:text-cyan-100 transition-colors break-words">{title}</h3>}
            </div>
            {link && (
               <a href={link} target="_blank" rel="noreferrer" className="p-1.5 sm:p-2 rounded-full bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white transition-all transform group-hover:-translate-y-1 group-hover:translate-x-1 flex-shrink-0">
                 <ArrowUpRight size={14} className="sm:w-4 sm:h-4" />
               </a>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-grow text-slate-400 text-xs sm:text-sm leading-relaxed">
          {children}
        </div>

        {/* Footer Tags */}
        {tags && (
          <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10px] uppercase font-mono tracking-wide rounded-full border border-white/5 bg-white/[0.02] text-slate-400">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- STAT CARD ---
export const StatCard: React.FC<{ label: string; value: string; delay?: number }> = ({ label, value, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-xl bg-white/[0.02] border border-white/5"
  >
    <span className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-1 sm:mb-2">{value}</span>
    <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-widest text-center">{label}</span>
  </motion.div>
);