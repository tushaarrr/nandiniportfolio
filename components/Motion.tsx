import React, { ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- TYPEWRITER / STAGGERED TEXT ---
export const StaggeredText: React.FC<{ text: string; className?: string; delay?: number; staggerValue?: number }> = ({ text, className = "", delay = 0, staggerValue = 0.05 }) => {
  const letters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: staggerValue, delayChildren: delay }
    })
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      style={{ overflow: 'hidden', display: 'inline-block' }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index} className="inline-block whitespace-pre">
          {letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

// --- FADE IN UP ---
export const FadeInUp: React.FC<{ children: ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- MARQUEE ---
export const Marquee: React.FC<{ children: ReactNode; direction?: 'left' | 'right'; speed?: number }> = ({ children, direction = 'left', speed = 20 }) => {
  return (
    <div className="flex overflow-hidden relative w-full py-4 mask-image-edges">
      <motion.div
        className="flex gap-16 min-w-full flex-nowrap items-center whitespace-nowrap"
        animate={{
          x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
};

// --- STAGGERED LIST ---
export const StaggeredList: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        visible: { transition: { staggerChildren: 0.15 } }
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
      }}
    >
      {children}
    </motion.div>
  );
};