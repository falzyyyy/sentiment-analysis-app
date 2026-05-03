'use client';

import { motion } from 'framer-motion';
import BrutalCard from './ui/BrutalCard';

const modelData = {
  indobert: {
    name: 'IndoBERT',
    fullName: 'indobenchmark/indobert-base-p1',
    task: 'Binary Classification (Body Shaming)',
    data: 'Indonesian Twitter/X Comments',
    metrics: {
      accuracy: 0.9950,
      f1_macro: 0.9905,
      precision: 0.9905,
      recall: 0.9905,
    },
    config: { epochs: 10, batch_size: 32, threshold: 0.5, lr: '2e-5' },
  },
  bilstm: {
    name: 'BI-LSTM',
    fullName: 'Bidirectional LSTM (Custom)',
    task: 'Binary Classification (Body Shaming)',
    data: 'Indonesian Twitter/X Comments',
    metrics: {
      accuracy: 0.9813,
      f1_macro: 0.9646,
      precision: 0.9631,
      recall: 0.9661,
    },
    config: { epochs: 10, batch_size: 32, threshold: 0.5, lr: '1e-3' },
  },
};

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs text-brutal-black/70 w-20 shrink-0">{label}</span>
      <div className="flex-1 h-4 border-2 border-brutal-black bg-brutal-white overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="font-mono text-xs font-bold text-brutal-black w-16 text-right">
        {(value * 100).toFixed(2)}%
      </span>
    </div>
  );
}

export default function ModelInfoCard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* IndoBERT Card */}
      <BrutalCard color="bg-brutal-white" shadowColor="#FFD700">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 border-2 border-brutal-black bg-brutal-yellow">
              <span className="font-mono font-bold text-sm">🏆 BEST</span>
            </div>
            <h3 className="font-mono font-bold text-xl text-brutal-black">IndoBERT</h3>
          </div>

          <div className="space-y-1">
            <p className="font-mono text-xs text-brutal-black/50">
              Base: {modelData.indobert.fullName}
            </p>
            <p className="font-mono text-xs text-brutal-black/50">
              Task: {modelData.indobert.task}
            </p>
            <p className="font-mono text-xs text-brutal-black/50">
              Data: {modelData.indobert.data}
            </p>
          </div>

          <div className="border-t-2 border-brutal-black pt-4 space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-brutal-black/70">
              Test Metrics
            </p>
            <MetricBar label="Accuracy" value={modelData.indobert.metrics.accuracy} color="#FFD700" />
            <MetricBar label="F1-Macro" value={modelData.indobert.metrics.f1_macro} color="#FFD700" />
            <MetricBar label="Precision" value={modelData.indobert.metrics.precision} color="#FFD700" />
            <MetricBar label="Recall" value={modelData.indobert.metrics.recall} color="#FFD700" />
          </div>

          <div className="border-t-2 border-brutal-black pt-3">
            <div className="flex flex-wrap gap-2">
              {Object.entries(modelData.indobert.config).map(([key, val]) => (
                <span key={key} className="px-2 py-0.5 border border-brutal-black bg-brutal-cream font-mono text-[10px]">
                  {key}: {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </BrutalCard>

      {/* BI-LSTM Card */}
      <BrutalCard color="bg-brutal-white" shadowColor="#448AFF">
        <div className="space-y-4">
          <h3 className="font-mono font-bold text-xl text-brutal-black">BI-LSTM</h3>

          <div className="space-y-1">
            <p className="font-mono text-xs text-brutal-black/50">
              Base: {modelData.bilstm.fullName}
            </p>
            <p className="font-mono text-xs text-brutal-black/50">
              Task: {modelData.bilstm.task}
            </p>
            <p className="font-mono text-xs text-brutal-black/50">
              Data: {modelData.bilstm.data}
            </p>
          </div>

          <div className="border-t-2 border-brutal-black pt-4 space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-brutal-black/70">
              Test Metrics
            </p>
            <MetricBar label="Accuracy" value={modelData.bilstm.metrics.accuracy} color="#448AFF" />
            <MetricBar label="F1-Macro" value={modelData.bilstm.metrics.f1_macro} color="#448AFF" />
            <MetricBar label="Precision" value={modelData.bilstm.metrics.precision} color="#448AFF" />
            <MetricBar label="Recall" value={modelData.bilstm.metrics.recall} color="#448AFF" />
          </div>

          <div className="border-t-2 border-brutal-black pt-3">
            <div className="flex flex-wrap gap-2">
              {Object.entries(modelData.bilstm.config).map(([key, val]) => (
                <span key={key} className="px-2 py-0.5 border border-brutal-black bg-brutal-cream font-mono text-[10px]">
                  {key}: {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </BrutalCard>
    </div>
  );
}
