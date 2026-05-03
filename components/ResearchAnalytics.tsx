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
  
  // Calculate distribution
  const bsCount = batchResults.filter(r => r.is_body_shaming).length;
  const nonBsCount = batchResults.length - bsCount;
  
  const distributionData = [
    { name: 'Body Shaming', value: bsCount },
    { name: 'Non-Body Shaming', value: nonBsCount },
  ];

  return (
    <div className="space-y-8">
      {/* 1. Comparison Metrics Bar Chart */}
      <BrutalCard color="bg-brutal-white" shadowColor="#000000">
        <h3 className="font-mono font-bold text-lg mb-6 uppercase tracking-widest border-b-4 border-brutal-black pb-2">
          📊 Performance Comparison (%)
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#000" />
              <XAxis dataKey="name" stroke="#000" tick={{ fontClassName: 'font-mono', fontSize: 12 }} />
              <YAxis stroke="#000" tick={{ fontClassName: 'font-mono', fontSize: 12 }} domain={[90, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '4px solid #FFD700', borderRadius: 0 }}
                itemStyle={{ color: '#FFD700', fontFamily: 'monospace' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="indobert" name="IndoBERT" fill="#FFD700" stroke="#000" strokeWidth={2} />
              <Bar dataKey="bilstm" name="BI-LSTM" fill="#448AFF" stroke="#000" strokeWidth={2} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BrutalCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 2. Batch Distribution (If data exists) */}
        <BrutalCard color="bg-brutal-cream" shadowColor="#FF69B4">
          <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
            📈 Current Batch Distribution
          </h3>
          {hasBatchData ? (
            <div className="h-[250px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#000" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center">
                <span className="font-mono text-2xl font-bold">{batchResults.length}</span>
                <span className="font-mono text-[10px] text-brutal-black/50 uppercase">Total Rows</span>
              </div>
            </div>
          ) : (
            <div className="h-[250px] flex flex-col items-center justify-center text-center opacity-30">
              <span className="text-4xl mb-2">📁</span>
              <p className="font-mono text-xs">Upload CSV untuk melihat distribusi label</p>
            </div>
          )}
        </BrutalCard>

        {/* 3. Confusion Matrix Preview (Static Research Result) */}
        <BrutalCard color="bg-brutal-white" shadowColor="#00E676">
          <h3 className="font-mono font-bold text-sm mb-4 uppercase tracking-widest">
            🧩 Confusion Matrix (IndoBERT)
          </h3>
          <div className="grid grid-cols-2 gap-2 font-mono text-center">
            <div className="col-span-2 grid grid-cols-3 gap-2">
              <div />
              <div className="text-[10px] font-bold">PRED: BS</div>
              <div className="text-[10px] font-bold">PRED: NON</div>
            </div>
            <div className="flex items-center justify-center text-[10px] font-bold rotate-[-90deg] h-20 w-10">ACTUAL</div>
            <div className="grid grid-cols-2 gap-2 flex-1 h-20">
              <div className="bg-brutal-red/20 border-2 border-brutal-black flex items-center justify-center font-bold text-sm">99%</div>
              <div className="bg-brutal-gray border-2 border-brutal-black flex items-center justify-center text-xs">1%</div>
              <div className="bg-brutal-gray border-2 border-brutal-black flex items-center justify-center text-xs">0.5%</div>
              <div className="bg-brutal-green/20 border-2 border-brutal-black flex items-center justify-center font-bold text-sm">99.5%</div>
            </div>
          </div>
          <p className="font-mono text-[10px] text-brutal-black/50 mt-4 text-center">
            *Berdasarkan hasil pengujian pada dataset X (Twitter)
          </p>
        </BrutalCard>
      </div>
    </div>
  );
}
