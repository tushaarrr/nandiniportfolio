import React from 'react';
import { motion } from 'framer-motion';

interface Hero3DProps {
  className?: string;
  scale?: number;
}

export const Hero3D: React.FC<Hero3DProps> = ({ className = "h-[500px] w-full", scale = 1 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: scale }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex justify-center items-center"
      >
        {/* Ambient Glow Behind Robot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-cyan-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-violet-500/10 rounded-full blur-[80px]" />
        
        {/* Robot Image with Floating Animation */}
        <motion.img 
          src="https://i.imgur.com/kS5xJ0r.png" 
          alt="AI Robot Assistant"
          className="relative w-[280px] md:w-[380px] h-auto object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          animate={{ y: [-20, 10, -20] }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />

        {/* Optional: Subtle Reflection/Shadow at the bottom */}
        <motion.div 
           className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-4 bg-black/40 blur-xl rounded-[100%]"
           animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.2, 0.4] }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

      </motion.div>
    </div>
  );
};