'use client';

import { motion } from 'framer-motion';
import BrutalButton from './ui/BrutalButton';
import BrutalInput from './ui/BrutalInput';
import ModelSettings from './ModelSettings';
import { useAnalysisStore } from '@/stores/analysisStore';

interface HeroSectionProps {
  onCsvClick: () => void;
}

export default function HeroSection({ onCsvClick }: HeroSectionProps) {
  const { inputText, setInputText, analyze, isAnalyzing, selectedModel, setSelectedModel } = useAnalysisStore();

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    try {
      await analyze();
    } catch {
      // Error handled in store
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleAnalyze();
    }
  };

  return (
    <section className="relative py-12 sm:py-20 px-4 bg-brutal-cream bg-dots overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-8 right-8 w-24 h-24 border-4 border-brutal-black opacity-10 hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 left-12 w-16 h-16 bg-brutal-pink border-4 border-brutal-black opacity-20 hidden lg:block"
      />

      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <div className="inline-block border-4 border-brutal-black bg-brutal-black text-brutal-yellow px-4 py-1 mb-4 shadow-brutal-sm">
            <span className="font-mono text-xs sm:text-sm font-bold tracking-widest">SKRIPSI PROJECT</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[0.9] mb-4 text-brutal-black">
            BODY
            <br />
            SHAMING
            <br />
            <span className="inline-block bg-brutal-yellow border-4 border-brutal-black px-3 py-1 shadow-brutal-sm -rotate-1">
              DETECTOR
            </span>
          </h1>

          <p className="font-mono text-sm sm:text-base text-brutal-black/70 max-w-lg mt-6">
            Deteksi komentar body shaming berbahasa Indonesia menggunakan model{' '}
            <span className="font-bold text-brutal-black bg-brutal-yellow px-1">IndoBERT</span>{' '}
            dengan akurasi <span className="font-bold">99.50%</span>
          </p>
        </motion.div>

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <BrutalInput
            id="main-input"
            label="Masukkan Teks untuk Dianalisis"
            placeholder="Contoh: &quot;kamu kok gendut banget sih, diet dong!&quot;"
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            charCount
            maxChars={500}
          />

          {/* Model Selector */}
          <div className="flex flex-wrap gap-4 mt-6 p-4 border-4 border-brutal-black bg-brutal-white shadow-brutal-sm">
            <span className="font-mono font-bold text-xs uppercase tracking-widest text-brutal-black/50 w-full mb-1">
              Pilih Model AI:
            </span>
            <button
              onClick={() => setSelectedModel('indobert')}
              className={`flex-1 py-2 px-4 font-mono font-bold text-sm border-2 border-brutal-black transition-all
                ${selectedModel === 'indobert' 
                  ? 'bg-brutal-yellow text-brutal-black shadow-brutal-sm -translate-x-1 -translate-y-1' 
                  : 'bg-white hover:bg-brutal-cream'}`}
            >
              🚀 IndoBERT (Best)
            </button>
            <button
              onClick={() => setSelectedModel('bilstm')}
              className={`flex-1 py-2 px-4 font-mono font-bold text-sm border-2 border-brutal-black transition-all
                ${selectedModel === 'bilstm' 
                  ? 'bg-brutal-blue text-white shadow-brutal-sm -translate-x-1 -translate-y-1' 
                  : 'bg-white hover:bg-brutal-cream'}`}
            >
              🧠 BI-LSTM
            </button>
          </div>

          <div className="mt-4">
            <ModelSettings />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <BrutalButton
              id="analyze-button"
              variant="dark"
              size="lg"
              onClick={handleAnalyze}
              isLoading={isAnalyzing}
              disabled={!inputText.trim()}
              className="flex-1 sm:flex-none"
            >
              🔍 ANALYZE!
            </BrutalButton>

            <BrutalButton
              id="csv-upload-button"
              variant="ghost"
              size="lg"
              onClick={onCsvClick}
              className="flex-1 sm:flex-none"
            >
              📁 Upload CSV
            </BrutalButton>
          </div>

          <p className="font-mono text-xs text-brutal-black/40 mt-2">
            Tekan Ctrl+Enter untuk analisis cepat
          </p>
        </motion.div>
      </div>
    </section>
  );
}
