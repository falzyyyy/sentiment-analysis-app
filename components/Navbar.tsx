'use client';

import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="sticky top-0 z-50 border-b-4 border-brutal-black bg-brutal-yellow"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brutal-black flex items-center justify-center">
              <span className="text-brutal-yellow font-mono font-bold text-lg">BS</span>
            </div>
            <div>
              <h1 className="font-mono font-bold text-base leading-tight text-brutal-black">
                BODY SHAMING
              </h1>
              <p className="font-mono text-xs text-brutal-black/70 leading-tight">
                DETECTOR v1.0
              </p>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 border-2 border-brutal-black bg-brutal-white px-3 py-1">
              <div className="w-2 h-2 bg-brutal-green animate-pulse" />
              <span className="font-mono text-xs font-bold uppercase">IndoBERT Active</span>
            </div>
          </div>

          {/* Mobile indicator */}
          <div className="sm:hidden flex items-center gap-2 border-2 border-brutal-black bg-brutal-white px-2 py-1">
            <div className="w-2 h-2 bg-brutal-green animate-pulse" />
            <span className="font-mono text-[10px] font-bold">LIVE</span>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-t-2 border-brutal-black bg-brutal-black text-brutal-yellow overflow-hidden">
        <div className="marquee-container py-1">
          <span className="marquee-content font-mono text-xs tracking-widest">
            ★ POWERED BY INDOBERT &nbsp;&nbsp; ★ ACCURACY: 99.50% &nbsp;&nbsp; ★ F1-MACRO: 99.05% &nbsp;&nbsp;
            ★ DETEKSI BODY SHAMING BERBAHASA INDONESIA &nbsp;&nbsp; ★ REAL-TIME ANALYSIS &nbsp;&nbsp;
            ★ POWERED BY INDOBERT &nbsp;&nbsp; ★ ACCURACY: 99.50% &nbsp;&nbsp; ★ F1-MACRO: 99.05% &nbsp;&nbsp;
            ★ DETEKSI BODY SHAMING BERBAHASA INDONESIA &nbsp;&nbsp; ★ REAL-TIME ANALYSIS &nbsp;&nbsp;
          </span>
        </div>
      </div>
    </motion.nav>
  );
}
