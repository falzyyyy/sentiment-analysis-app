'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { PredictionResponse } from '@/lib/types';
import BrutalButton from './ui/BrutalButton';
import BrutalBadge from './ui/BrutalBadge';
import SentimentGauge from './SentimentGauge';
import FeedbackLoop from './FeedbackLoop';

interface SentimentResultCardProps {
  result: PredictionResponse;
  onNewAnalysis: () => void;
}

export default function SentimentResultCard({ result, onNewAnalysis }: SentimentResultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);

  const isBodyShaming = result.is_body_shaming;
  const confidence = (result.confidence * 100).toFixed(1);

  const bgColor = isBodyShaming ? 'bg-red-50' : 'bg-green-50';
  const accentColor = isBodyShaming ? '#FF3333' : '#00E676';

  const handleShare = async () => {
    if (!cardRef.current) return;
    setIsSaving(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        backgroundColor: '#FFF8E7',
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `sentiment-result-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to save image:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-4xl mx-auto px-4"
    >
      {/* Result Card */}
      <div
        ref={cardRef}
        className={`border-4 border-brutal-black ${bgColor} p-6 sm:p-8`}
        style={{ boxShadow: `8px 8px 0px 0px ${accentColor}` }}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <BrutalBadge
              label={isBodyShaming ? '⚠️ BODY SHAMING' : '✅ NON-BODY SHAMING'}
              variant={isBodyShaming ? 'negative' : 'positive'}
              size="lg"
            />
          </div>
          <div className="font-mono text-xs text-brutal-black/50">
            Model: {result.model_used} · {result.processing_time_ms}ms
          </div>
        </div>

        {/* Confidence Score - Big Number */}
        <div className="mb-6">
          <span className="font-mono text-6xl sm:text-7xl font-extrabold text-brutal-black leading-none">
            {confidence}%
          </span>
          <p className="font-mono text-sm text-brutal-black/60 mt-1">
            Tingkat keyakinan model
          </p>
        </div>

        {/* Input Text */}
        <div className="border-2 border-brutal-black bg-brutal-white p-4 mb-6">
          <p className="font-mono text-xs text-brutal-black/50 mb-1 uppercase tracking-widest">Input Teks</p>
          <p className="text-base text-brutal-black leading-relaxed">
            &ldquo;{result.input_text}&rdquo;
          </p>
        </div>

        {/* Clean Text */}
        <div className="border-2 border-brutal-black/30 bg-brutal-white/50 p-4 mb-6">
          <p className="font-mono text-xs text-brutal-black/50 mb-1 uppercase tracking-widest">Preprocessed</p>
          <p className="font-mono text-sm text-brutal-black/70">
            {result.clean_text}
          </p>
        </div>

        {/* Gauge */}
        <SentimentGauge result={result} />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <BrutalButton
          id="new-analysis-button"
          variant="primary"
          size="md"
          onClick={onNewAnalysis}
          className="flex-1"
        >
          🔄 Analisis Baru
        </BrutalButton>
        <BrutalButton
          id="share-button"
          variant="ghost"
          size="md"
          onClick={handleShare}
          isLoading={isSaving}
          className="flex-1"
        >
          📷 Simpan Gambar
        </BrutalButton>
      </div>

      {/* Feedback */}
      <div className="mt-6">
        <FeedbackLoop predictionId={result.input_text} />
      </div>
    </motion.div>
  );
}
