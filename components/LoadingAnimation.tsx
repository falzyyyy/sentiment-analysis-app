'use client';

import { motion } from 'framer-motion';

export default function LoadingAnimation() {
  const blocks = Array.from({ length: 9 });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center py-16"
    >
      {/* Grid loading blocks */}
      <div className="grid grid-cols-3 gap-1 mb-6">
        {blocks.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
            className="w-8 h-8 border-2 border-brutal-black bg-brutal-yellow"
          />
        ))}
      </div>

      {/* Analyzing text */}
      <div className="flex items-center gap-1">
        <span className="font-mono font-bold text-lg tracking-widest text-brutal-black">
          ANALYZING
        </span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="font-mono font-bold text-lg text-brutal-black"
        >
          ...
        </motion.span>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-4 border-2 border-brutal-black mt-4 overflow-hidden bg-brutal-white">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="h-full bg-brutal-black"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, #000 0px, #000 8px, #FFD700 8px, #FFD700 12px)',
          }}
        />
      </div>

      <p className="font-mono text-xs text-brutal-black/50 mt-3">
        Memproses teks dengan model IndoBERT...
      </p>
    </motion.div>
  );
}
