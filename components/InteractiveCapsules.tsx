import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const skills = [
  { text: "Cognitive Health AI", color: "bg-cyan-500/10 border-cyan-400/20 text-cyan-200", x: -180, y: 0, rotate: -6 },
  { text: "MRI Analysis", color: "bg-violet-500/10 border-violet-400/20 text-violet-200", x: 180, y: -20, rotate: 4 },
  { text: "Applied ML", color: "bg-blue-500/10 border-blue-400/20 text-blue-200", x: -100, y: 80, rotate: -3 },
  { text: "Founder Mindset", color: "bg-emerald-500/10 border-emerald-400/20 text-emerald-200", x: 100, y: 100, rotate: 3 },
  { text: "Data Storytelling", color: "bg-pink-500/10 border-pink-400/20 text-pink-200", x: 0, y: 140, rotate: 0 },
];

export const InteractiveCapsules: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full z-30 pointer-events-none flex items-center justify-center">
      <div className="relative w-full max-w-4xl h-[400px] mt-[400px] md:mt-[300px]">
        
        {/* "Drag Capsules" Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -mt-12 text-[10px] font-mono uppercase tracking-[0.3em] text-slate-500"
        >
          Drag Capsules
        </motion.div>

        {skills.map((skill, i) => (
          <motion.div
            key={i}
            drag
            dragConstraints={containerRef}
            initial={{ x: skill.x * 2, y: skill.y * 2, opacity: 0, scale: 0.5 }}
            animate={{ x: skill.x, y: skill.y, opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              damping: 20,
              stiffness: 100,
              delay: 1.5 + i * 0.1 
            }}
            whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 50 }}
            whileHover={{ scale: 1.05, cursor: 'grab', zIndex: 40 }}
            className={`absolute left-1/2 top-0 pointer-events-auto px-5 py-2.5 rounded-full border backdrop-blur-md shadow-lg ${skill.color} transition-colors duration-300`}
            style={{ rotate: skill.rotate }}
          >
            <span className="text-xs md:text-sm font-medium whitespace-nowrap select-none">
              {skill.text}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};