import React, { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export const Background: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = ({ clientX, clientY }: MouseEvent) => {
      mouseX.set(clientX);
      mouseY.set(clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      <div className="fixed inset-0 w-full h-full bg-[#050505] z-[-1] overflow-hidden">
        
        {/* --- Interactive Spotlight (White/Slate Mix) --- */}
        <motion.div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 80%)`,
          }}
        />

        {/* --- Architectural Pillars (Vertical Lights - Monochromatic) --- */}
        {/* Pillar 1: Left-Center */}
        <motion.div 
          className="absolute top-0 left-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-slate-700/20 to-transparent"
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-0 left-[20%] w-[100px] h-full bg-slate-700/5 blur-[80px]"
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Pillar 2: Right-Center */}
        <motion.div 
          className="absolute top-0 right-[25%] w-[1px] h-full bg-gradient-to-b from-transparent via-slate-600/20 to-transparent"
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
         <motion.div 
          className="absolute top-0 right-[25%] w-[100px] h-full bg-slate-600/5 blur-[80px]"
          animate={{ opacity: [0, 0.15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Pillar 3: Far Right */}
        <motion.div 
          className="absolute top-0 right-[5%] w-[1px] h-full bg-gradient-to-b from-transparent via-slate-800/10 to-transparent"
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        
        {/* --- Ambient Floor Glow --- */}
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-slate-950/20 via-black to-transparent blur-3xl" />
        
        {/* --- Scanline Texture --- */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01),rgba(255,255,255,0.03))] z-[1] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
      </div>
    </>
  );
};