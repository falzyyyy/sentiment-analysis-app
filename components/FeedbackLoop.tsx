'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrutalButton from './ui/BrutalButton';

interface FeedbackLoopProps {
  predictionId: string;
}

export default function FeedbackLoop({ predictionId }: FeedbackLoopProps) {
  const [state, setState] = useState<'idle' | 'asking' | 'submitted'>('idle');
  const [correctLabel, setCorrectLabel] = useState<string>('');
  const [comment, setComment] = useState('');

  const handleCorrect = () => {
    setState('submitted');
  };

  const handleWrong = () => {
    setState('asking');
  };

  const handleSubmitCorrection = () => {
    // Save feedback locally
    const feedback = {
      id: crypto.randomUUID(),
      log_id: predictionId,
      correct_label: correctLabel,
      user_comment: comment,
      created_at: new Date().toISOString(),
    };

    // Store in localStorage
    const existing = JSON.parse(localStorage.getItem('model_feedback') || '[]');
    existing.push(feedback);
    localStorage.setItem('model_feedback', JSON.stringify(existing));

    setState('submitted');
  };

  return (
    <div className="border-4 border-brutal-black bg-brutal-white p-4 shadow-brutal-sm">
      <h4 className="font-mono font-bold text-xs uppercase tracking-widest text-brutal-black/70 mb-3">
        🧪 Model Feedback
      </h4>

      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
          >
            <p className="font-mono text-sm text-brutal-black">Apakah prediksi ini benar?</p>
            <div className="flex gap-2">
              <BrutalButton variant="success" size="sm" onClick={handleCorrect}>
                ✅ Benar
              </BrutalButton>
              <BrutalButton variant="danger" size="sm" onClick={handleWrong}>
                ❌ Salah
              </BrutalButton>
            </div>
          </motion.div>
        )}

        {state === 'asking' && (
          <motion.div
            key="asking"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <p className="font-mono text-sm text-brutal-black">Pilih label yang benar:</p>
            <div className="flex gap-2">
              <button
                onClick={() => setCorrectLabel('body_shaming')}
                className={`px-4 py-2 border-2 border-brutal-black font-mono text-sm font-bold cursor-pointer
                  ${correctLabel === 'body_shaming'
                    ? 'bg-brutal-red text-white shadow-brutal-sm'
                    : 'bg-white hover:bg-red-50'
                  }`}
              >
                Body Shaming
              </button>
              <button
                onClick={() => setCorrectLabel('non_body_shaming')}
                className={`px-4 py-2 border-2 border-brutal-black font-mono text-sm font-bold cursor-pointer
                  ${correctLabel === 'non_body_shaming'
                    ? 'bg-brutal-green text-black shadow-brutal-sm'
                    : 'bg-white hover:bg-green-50'
                  }`}
              >
                Non-Body Shaming
              </button>
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Komentar opsional..."
              className="w-full border-2 border-brutal-black p-2 font-mono text-sm resize-none"
              rows={2}
            />
            <BrutalButton
              variant="dark"
              size="sm"
              onClick={handleSubmitCorrection}
              disabled={!correctLabel}
            >
              Kirim Koreksi
            </BrutalButton>
          </motion.div>
        )}

        {state === 'submitted' && (
          <motion.div
            key="submitted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 border-2 border-brutal-green bg-green-50 p-3"
          >
            <span className="text-lg">🎉</span>
            <p className="font-mono text-sm text-brutal-black font-bold">
              Terima kasih! Feedback telah disimpan.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
