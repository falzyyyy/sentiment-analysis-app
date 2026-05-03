'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalysisStore } from '@/stores/analysisStore';
import BrutalButton from './ui/BrutalButton';
import BrutalBadge from './ui/BrutalBadge';

export default function HistoryLogs() {
  const { history, loadHistory, clearHistory } = useAnalysisStore();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  if (history.length === 0) {
    return (
      <div className="border-4 border-brutal-black bg-brutal-white p-8 shadow-brutal text-center">
        <p className="font-mono text-sm text-brutal-black/50">
          Belum ada riwayat analisis.
        </p>
        <p className="font-mono text-xs text-brutal-black/30 mt-1">
          Hasil analisis akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="border-4 border-brutal-black bg-brutal-white shadow-brutal">
      {/* Header */}
      <div className="flex items-center justify-between border-b-4 border-brutal-black px-4 py-3 bg-brutal-gray">
        <h3 className="font-mono font-bold text-sm uppercase tracking-widest text-brutal-black">
          📋 Riwayat ({history.length})
        </h3>
        <BrutalButton variant="danger" size="sm" onClick={clearHistory}>
          Hapus
        </BrutalButton>
      </div>

      {/* Log List */}
      <div className="divide-y-2 divide-brutal-black max-h-[500px] overflow-y-auto">
        <AnimatePresence>
          {history.map((log, index) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="px-4 py-3 hover:bg-brutal-cream/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-brutal-black truncate">
                    &ldquo;{log.input_text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <BrutalBadge
                    label={log.is_body_shaming ? 'BS' : 'NON-BS'}
                    variant={log.is_body_shaming ? 'negative' : 'positive'}
                    size="sm"
                  />
                  <span className="font-mono text-xs font-bold text-brutal-black">
                    {(log.confidence_score * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <span className="font-mono text-[10px] text-brutal-black/40">
                  {new Date(log.created_at).toLocaleString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                <span className="font-mono text-[10px] text-brutal-black/40">
                  {log.model_used} · {log.processing_time_ms}ms
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
