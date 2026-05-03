'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Papa from 'papaparse';
import BrutalButton from './ui/BrutalButton';
import BrutalBadge from './ui/BrutalBadge';
import { predictBatch } from '@/lib/api';
import { PredictionResponse } from '@/lib/types';
import { useAnalysisStore } from '@/stores/analysisStore';

interface CsvUploaderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CsvUploader({ isOpen, onClose }: CsvUploaderProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string[][]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [selectedColumn, setSelectedColumn] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<PredictionResponse[]>([]);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setError('');
    setResults([]);

    Papa.parse(f, {
      preview: 6,
      complete: (result) => {
        if (result.data.length > 0) {
          const h = result.data[0] as string[];
          setHeaders(h);
          setPreview(result.data.slice(1, 6) as string[][]);
          // Auto-select text column
          const textCol = h.find(
            (col) => col.toLowerCase().includes('text') || col.toLowerCase().includes('full_text')
          );
          if (textCol) setSelectedColumn(textCol);
        }
      },
    });
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const f = e.dataTransfer.files[0];
      if (f && f.name.endsWith('.csv')) {
        handleFile(f);
      } else {
        setError('Hanya file CSV yang diterima');
      }
    },
    [handleFile]
  );

  const handleAnalyzeBatch = async () => {
    if (!file || !selectedColumn) return;

    setIsProcessing(true);
    setError('');

    try {
      const result = await new Promise<Papa.ParseResult<Record<string, string>>>((resolve) => {
        Papa.parse(file, {
          header: true,
          complete: resolve,
        });
      });

      const texts = result.data
        .map((row) => row[selectedColumn])
        .filter((t): t is string => !!t && t.trim().length > 0);

      if (texts.length === 0) {
        setError('Tidak ada teks yang ditemukan di kolom yang dipilih');
        setIsProcessing(false);
        return;
      }

      const response = await predictBatch(texts);
      setResults(response.results);
      useAnalysisStore.getState().setBatchResults(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses file');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResults = () => {
    if (results.length === 0) return;

    const csvData = [
      ['input_text', 'clean_text', 'prediction', 'confidence', 'is_body_shaming', 'model_used'],
      ...results.map((r) => [
        r.input_text,
        r.clean_text,
        r.prediction,
        r.confidence.toString(),
        r.is_body_shaming.toString(),
        r.model_used,
      ]),
    ];

    const csv = csvData.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `results_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-brutal-black/50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border-4 border-brutal-black bg-brutal-white shadow-brutal-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-4 border-brutal-black px-6 py-4 bg-brutal-yellow">
            <h2 className="font-mono font-bold text-lg uppercase tracking-wider">📁 CSV Batch Analysis</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 border-2 border-brutal-black bg-brutal-white font-mono font-bold flex items-center justify-center hover:bg-brutal-red hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-4">
            {/* Drop Zone */}
            {!file && (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`
                  border-4 border-dashed cursor-pointer p-12 text-center transition-colors
                  ${isDragging
                    ? 'border-brutal-yellow bg-yellow-50'
                    : 'border-brutal-black bg-brutal-cream hover:bg-yellow-50'
                  }
                `}
              >
                <p className="font-mono font-bold text-lg mb-2">📄 Drop CSV di sini</p>
                <p className="font-mono text-sm text-brutal-black/50">atau klik untuk pilih file</p>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
              </div>
            )}

            {/* File Info */}
            {file && (
              <div className="border-2 border-brutal-black p-3 flex items-center justify-between bg-brutal-cream">
                <span className="font-mono text-sm">📎 {file.name}</span>
                <button
                  onClick={() => {
                    setFile(null);
                    setPreview([]);
                    setHeaders([]);
                    setResults([]);
                  }}
                  className="font-mono text-xs font-bold text-brutal-red hover:underline cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            )}

            {/* Column Selector */}
            {headers.length > 0 && (
              <div>
                <label className="font-mono text-xs font-bold uppercase tracking-widest block mb-2">
                  Pilih Kolom Teks:
                </label>
                <select
                  value={selectedColumn}
                  onChange={(e) => setSelectedColumn(e.target.value)}
                  className="w-full border-4 border-brutal-black p-2 font-mono text-sm bg-brutal-white"
                >
                  <option value="">-- Pilih Kolom --</option>
                  {headers.map((h) => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Preview */}
            {preview.length > 0 && (
              <div className="overflow-x-auto">
                <p className="font-mono text-xs font-bold uppercase mb-2">Preview (5 baris):</p>
                <table className="w-full border-2 border-brutal-black font-mono text-xs">
                  <thead>
                    <tr className="bg-brutal-gray">
                      {headers.map((h) => (
                        <th key={h} className="border border-brutal-black px-2 py-1 text-left">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} className="border border-brutal-black px-2 py-1 truncate max-w-[200px]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Analyze Button */}
            {file && selectedColumn && results.length === 0 && (
              <BrutalButton
                variant="dark"
                size="lg"
                onClick={handleAnalyzeBatch}
                isLoading={isProcessing}
                className="w-full"
              >
                🚀 Analisis Batch
              </BrutalButton>
            )}

            {/* Error */}
            {error && (
              <div className="border-2 border-brutal-red bg-red-50 p-3">
                <p className="font-mono text-sm text-brutal-red font-bold">❌ {error}</p>
              </div>
            )}

            {/* Results Summary */}
            {results.length > 0 && (
              <div className="space-y-3">
                <div className="border-2 border-brutal-black bg-brutal-cream p-4">
                  <p className="font-mono text-sm font-bold mb-2">📊 Hasil: {results.length} teks dianalisis</p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <BrutalBadge label="BS" variant="negative" size="sm" />
                      <span className="font-mono text-sm">
                        {results.filter((r) => r.is_body_shaming).length}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BrutalBadge label="Non-BS" variant="positive" size="sm" />
                      <span className="font-mono text-sm">
                        {results.filter((r) => !r.is_body_shaming).length}
                      </span>
                    </div>
                  </div>
                </div>

                <BrutalButton variant="success" size="md" onClick={downloadResults} className="w-full">
                  📥 Download Hasil CSV
                </BrutalButton>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
