'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SentimentResultCard from '@/components/SentimentResultCard';
import LoadingAnimation from '@/components/LoadingAnimation';
import HistoryLogs from '@/components/HistoryLogs';
import ModelInfoCard from '@/components/ModelInfoCard';
import CsvUploader from '@/components/CsvUploader';
import ResearchAnalytics from '@/components/ResearchAnalytics';
import { useAnalysisStore } from '@/stores/analysisStore';

export default function Home() {
  const { currentResult, isAnalyzing, clearResult, batchResults } = useAnalysisStore();
  const [csvOpen, setCsvOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero + Input */}
      <HeroSection onCsvClick={() => setCsvOpen(true)} />

      {/* Loading State */}
      <AnimatePresence>
        {isAnalyzing && (
          <section className="py-8 bg-brutal-cream">
            <LoadingAnimation />
          </section>
        )}
      </AnimatePresence>

      {/* Result */}
      <AnimatePresence>
        {currentResult && !isAnalyzing && (
          <section id="result-section" className="py-12 bg-brutal-cream bg-grid">
            <SentimentResultCard
              result={currentResult}
              onNewAnalysis={clearResult}
            />
          </section>
        )}
      </AnimatePresence>

      {/* History & Model Info */}
      <section className="py-12 px-4 bg-brutal-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* History */}
            <div className="lg:col-span-1">
              <h2 className="font-mono font-bold text-lg uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="inline-block w-4 h-4 bg-brutal-yellow border-2 border-brutal-black" />
                Riwayat
              </h2>
              <HistoryLogs />
            </div>

            {/* Model Info */}
            <div className="lg:col-span-2">
              <h2 className="font-mono font-bold text-lg uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="inline-block w-4 h-4 bg-brutal-pink border-2 border-brutal-black" />
                Model Info
              </h2>
              <ModelInfoCard />
            </div>
          </div>
        </div>
      </section>

      {/* Research Analytics Section */}
      <section className="py-12 px-4 bg-brutal-white border-t-4 border-brutal-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-mono font-bold text-2xl uppercase tracking-tighter mb-8 flex items-center gap-3">
            <span className="w-8 h-8 bg-brutal-green border-4 border-brutal-black" />
            Research Analytics & Insights v1.0
          </h2>
          <ResearchAnalytics batchResults={batchResults} />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-brutal-black bg-brutal-black text-brutal-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-mono font-bold text-sm">BODY SHAMING DETECTOR v1.0</p>
            <p className="font-mono text-xs text-brutal-white/50 mt-1">
              Skripsi Project — IndoBERT Sentiment Analysis
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 border-2 border-brutal-yellow bg-brutal-yellow/10 text-brutal-yellow font-mono text-xs font-bold">
              IndoBERT
            </span>
            <span className="px-3 py-1 border-2 border-brutal-blue bg-brutal-blue/10 text-brutal-blue font-mono text-xs font-bold">
              BI-LSTM
            </span>
          </div>
        </div>
      </footer>

      {/* CSV Modal */}
      <CsvUploader isOpen={csvOpen} onClose={() => setCsvOpen(false)} />
    </main>
  );
}
