'use client';

import { useAnalysisStore } from '@/stores/analysisStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function ModelSettings() {
  const { modelConfig, updateConfig } = useAnalysisStore();

  return (
    <div className="border-4 border-brutal-black bg-brutal-cream p-4 shadow-brutal-sm">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-mono font-bold text-xs uppercase tracking-widest text-brutal-black">
          ⚙️ Model Configuration
        </h4>
        <div className="flex gap-2">
          <button
            onClick={() => updateConfig({ mode: 'system' })}
            className={`px-3 py-1 font-mono text-[10px] font-bold border-2 border-brutal-black transition-all
              ${modelConfig.mode === 'system' ? 'bg-brutal-black text-white' : 'bg-white text-brutal-black'}`}
          >
            SYSTEM
          </button>
          <button
            onClick={() => updateConfig({ mode: 'manual' })}
            className={`px-3 py-1 font-mono text-[10px] font-bold border-2 border-brutal-black transition-all
              ${modelConfig.mode === 'manual' ? 'bg-brutal-yellow text-brutal-black' : 'bg-white text-brutal-black'}`}
          >
            MANUAL
          </button>
        </div>
      </div>

      <AnimatePresence>
        {modelConfig.mode === 'manual' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-4 overflow-hidden"
          >
            {/* Threshold Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-mono text-[10px] font-bold uppercase text-brutal-black/60">
                  Confidence Threshold
                </label>
                <span className="font-mono text-xs font-bold bg-brutal-black text-brutal-yellow px-1">
                  {modelConfig.threshold.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.05"
                value={modelConfig.threshold}
                onChange={(e) => updateConfig({ threshold: parseFloat(e.target.value) })}
                className="w-full accent-brutal-black cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[8px] text-brutal-black/40">
                <span>SENSITIVE (0.1)</span>
                <span>STRICT (0.9)</span>
              </div>
            </div>

            {/* Toggles */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => updateConfig({ use_cleaner: !modelConfig.use_cleaner })}
                className={`p-2 border-2 border-brutal-black font-mono text-[10px] font-bold text-left flex items-center justify-between
                  ${modelConfig.use_cleaner ? 'bg-brutal-green/20' : 'bg-white opacity-50'}`}
              >
                <span>TEXT CLEANER</span>
                <span>{modelConfig.use_cleaner ? 'ON' : 'OFF'}</span>
              </button>
              <button
                onClick={() => updateConfig({ mask_keywords: !modelConfig.mask_keywords })}
                className={`p-2 border-2 border-brutal-black font-mono text-[10px] font-bold text-left flex items-center justify-between
                  ${modelConfig.mask_keywords ? 'bg-brutal-pink/20' : 'bg-white opacity-50'}`}
              >
                <span>KEYWORD MASK</span>
                <span>{modelConfig.mask_keywords ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {modelConfig.mode === 'system' && (
        <p className="font-mono text-[10px] text-brutal-black/40 italic">
          *System mode menggunakan ambang batas 0.50 dan pembersihan teks otomatis (Disarankan).
        </p>
      )}
    </div>
  );
}
