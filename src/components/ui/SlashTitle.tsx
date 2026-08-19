import React from 'react';
import { motion } from 'framer-motion';

interface SlashTitleProps {
  text: string;
  className?: string;
  align?: 'left' | 'center';
  size?: 'md' | 'lg';
}

const PALETTE = [
  'bg-p5-red text-white',
  'bg-p5-black text-p5-red border-2 border-p5-red',
  'bg-p5-white text-p5-black',
];

const ROTATIONS = [-3, 2, -1.5, 2.5, -2, 1.5];

/**
 * Chapter-card style title: each word gets its own tilted, diagonally-clipped
 * block alternating red / black / white — a nod to Persona 5's title cards,
 * built from scratch with plain CSS (no game assets involved).
 */
const SlashTitle: React.FC<SlashTitleProps> = ({ text, className = '', align = 'left', size = 'lg' }) => {
  const words = text.split(' ');
  const sizeClass = size === 'lg' ? 'text-3xl sm:text-4xl md:text-6xl px-3 md:px-5 py-1.5' : 'text-xl md:text-2xl px-2.5 py-1';

  return (
    <div className={`flex flex-wrap gap-2 md:gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 12, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: ROTATIONS[i % ROTATIONS.length] }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: i * 0.06, ease: [0.76, 0, 0.24, 1] }}
          className={`font-display uppercase leading-none inline-block p5-clip-tag shadow-[3px_3px_0_rgba(0,0,0,0.5)] ${sizeClass} ${PALETTE[i % PALETTE.length]}`}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

export default SlashTitle;
