'use client';

import { motion } from 'framer-motion';
import { PredictionResponse } from '@/lib/types';

interface SentimentGaugeProps {
  result: PredictionResponse;
}

export default function SentimentGauge({ result }: SentimentGaugeProps) {
  const confidence = result.confidence * 100;
  const isBodyShaming = result.is_body_shaming;

  const bsScore = isBodyShaming ? confidence : 100 - confidence;
  const nonBsScore = isBodyShaming ? 100 - confidence : confidence;

  return (
    <div className="space-y-4">
      <h3 className="font-mono font-bold text-sm uppercase tracking-widest text-brutal-black/70">
        Confidence Score
      </h3>

      {/* Body Shaming Bar */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="font-mono text-xs font-bold text-brutal-black">BODY SHAMING</span>
          <span className="font-mono text-xs font-bold text-brutal-black">{bsScore.toFixed(1)}%</span>
        </div>
        <div className="w-full h-6 border-2 border-brutal-black bg-brutal-white overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${bsScore}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="h-full bg-brutal-red"
          />
        </div>
      </div>

      {/* Non-Body Shaming Bar */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="font-mono text-xs font-bold text-brutal-black">NON-BODY SHAMING</span>
          <span className="font-mono text-xs font-bold text-brutal-black">{nonBsScore.toFixed(1)}%</span>
        </div>
        <div className="w-full h-6 border-2 border-brutal-black bg-brutal-white overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${nonBsScore}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
            className="h-full bg-brutal-green"
          />
        </div>
      </div>
    </div>
  );
}
