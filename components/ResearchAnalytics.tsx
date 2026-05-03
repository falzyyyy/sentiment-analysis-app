'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, PieChart, Pie } from 'recharts';
import { motion } from 'framer-motion';
import BrutalCard from './ui/BrutalCard';

const comparisonData = [
  { name: 'Accuracy', indobert: 99.50, bilstm: 98.13 },
  { name: 'F1-Macro', indobert: 99.05, bilstm: 96.46 },
  { name: 'Precision', indobert: 99.05, bilstm: 96.31 },
  { name: 'Recall', indobert: 99.05, bilstm: 96.61 },
];

const COLORS = ['#FF3333', '#00E676']; // Red for BS, Green for Non-BS

interface ResearchAnalyticsProps {
  batchResults?: any[];
}

export default function ResearchAnalytics({ batchResults = [] }: ResearchAnalyticsProps) {
  const hasBatchData = batchResults.length > 0;
  
  // 1. Calculate distribution
  const bsCount = batchResults.filter(r => r.is_body_shaming).length;
  const nonBsCount = batchResults.length - bsCount;
  const distributionData = [
    { name: 'Body Shaming', value: bsCount },
    { name: 'Non-Body Shaming', value: nonBsCount },
  ];

  // 2. Keyword Frequency (Simplified WordCloud)
  const getKeywords = () => {
    const bsTexts = batchResults.filter(r => r.is_body_shaming).map(r => r.clean_text).join(' ');
    const words = bsTexts.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const counts: Record<string, number> = {};
    words.forEach(w => counts[w] = (counts[w] || 0) + 1);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([text, value]) => ({ text, value }));
  };
  const keywords = hasBatchData ? getKeywords() : [];

  // 3. CSV Download
  const downloadResults = () => {
    const headers = ['Original Text', 'Clean Text', 'Prediction', 'Confidence'];
    const rows = batchResults.map(r => [
      `"${r.input_text.replace(/"/g, '""')}"`,
      `"${r.clean_text.replace(/"/g, '""')}"`,
      r.prediction,
      r.confidence.toFixed(4)
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'analysis_results.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Top Controls (Only if data exists) */}
      {hasBatchData && (
        <div className="flex justify-end">
          <button 
            onClick={downloadResults}
            className="bg-brutal-pink text-brutal-black font-mono font-bold py-2 px-6 border-4 border-brutal-black shadow-brutal-sm hover:-translate-x-1 hover:-translate-y-1 transition-all"
          >
            📥 DOWNLOAD FULL REPORT (.CSV)
          </button>
        </div>
      )}

      {/* 1. Comparison & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <BrutalCard color="bg-brutal-white" shadowColor="#000000">
          <h3 className="font-mono font-bold text-lg mb-6 uppercase tracking-widest border-b-4 border-brutal-black pb-2">
            📊 Model Performance
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis domain={[90, 100]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="indobert" fill="#FFD700" stroke="#000" />
                <Bar dataKey="bilstm" fill="#448AFF" stroke="#000" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </BrutalCard>

        <BrutalCard color="bg-brutal-cream" shadowColor="#FF69B4">
          <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
            📈 Batch Distribution
          </h3>
          {hasBatchData ? (
            <div className="h-[250px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distributionData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value">
                    {distributionData.map((_, i) => <Cell key={i} fill={COLORS[i]} stroke="#000" />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-brutal-black/30 italic font-mono text-sm">
              Upload CSV untuk melihat data
            </div>
          )}
        </BrutalCard>
      </div>

      {/* 2. Keywords & Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <BrutalCard color="bg-brutal-yellow/10" shadowColor="#FFD700">
          <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
            🔠 Top Body Shaming Keywords
          </h3>
          {hasBatchData ? (
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={keywords} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="text" type="category" width={80} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#FF3333" stroke="#000" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-brutal-black/30 italic font-mono text-sm">
              Belum ada data batch
            </div>
          )}
        </BrutalCard>

        <BrutalCard color="bg-brutal-white" shadowColor="#00E676">
          <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
            🧩 Confusion Matrix (Reference)
          </h3>
          {/* ... confusion matrix code ... */}
          <div className="grid grid-cols-2 gap-2 font-mono text-center h-[250px] items-center">
             <div className="grid grid-cols-2 gap-2 flex-1 h-32">
                <div className="bg-brutal-red/20 border-2 border-brutal-black flex items-center justify-center font-bold text-sm">99%</div>
                <div className="bg-brutal-gray border-2 border-brutal-black flex items-center justify-center text-xs">1%</div>
                <div className="bg-brutal-gray border-2 border-brutal-black flex items-center justify-center text-xs">0.5%</div>
                <div className="bg-brutal-green/20 border-2 border-brutal-black flex items-center justify-center font-bold text-sm">99.5%</div>
              </div>
              <div className="text-[10px] text-left pl-4 space-y-1">
                <p><b>TP:</b> 99%</p>
                <p><b>TN:</b> 99.5%</p>
                <p><b>FP:</b> 0.5%</p>
                <p><b>FN:</b> 1%</p>
              </div>
          </div>
        </BrutalCard>
      </div>

      {/* 3. Detailed Results Table (Only if data exists) */}
      {hasBatchData && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <BrutalCard color="bg-brutal-white" shadowColor="#000">
            <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
              📝 Detailed Analysis Results
            </h3>
            <div className="max-h-[400px] overflow-auto border-4 border-brutal-black">
              <table className="w-full font-mono text-xs text-left">
                <thead className="bg-brutal-black text-white sticky top-0">
                  <tr>
                    <th className="p-3 border-r border-brutal-white/20">Text</th>
                    <th className="p-3 border-r border-brutal-white/20">Prediction</th>
                    <th className="p-3">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-brutal-black">
                  {batchResults.map((r, i) => (
                    <tr key={i} className={r.is_body_shaming ? 'bg-brutal-red/10' : 'bg-brutal-green/10'}>
                      <td className="p-3 border-r border-brutal-black font-medium">{r.input_text}</td>
                      <td className="p-3 border-r border-brutal-black">
                        <span className={`px-2 py-1 border-2 border-brutal-black font-bold uppercase ${r.is_body_shaming ? 'bg-brutal-red text-white' : 'bg-brutal-green'}`}>
                          {r.prediction}
                        </span>
                      </td>
                      <td className="p-3 font-bold">{(r.confidence * 100).toFixed(2)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BrutalCard>
        </motion.div>
      )}
    </div>
  );
}
