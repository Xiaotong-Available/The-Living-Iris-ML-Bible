'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

export default function ArithmeticProgressionVisualizer() {
  const [a1, setA1] = useState(1);
  const [d, setD] = useState(2);
  const [n, setN] = useState(10);
  const [viewMode, setViewMode] = useState<'scatter' | 'line' | 'both'>('both');

  // 生成等差数列
  const generateSequence = () => {
    const sequence = [];
    for (let i = 0; i < n; i++) {
      const value = a1 + i * d;
      sequence.push({
        index: i,
        value: value,
        formula: `a${i} = ${a1} + ${i} × ${d} = ${value}`
      });
    }
    return sequence;
  };

  const data = generateSequence();
  const sum = data.reduce((acc, item) => acc + item.value, 0);
  const average = sum / n;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Controls */}
      <div className="mb-6 space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          {/* 首项 a1 */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              首项 a₁
            </label>
            <input
              type="range"
              min="-10"
              max="10"
              step="1"
              value={a1}
              onChange={(e) => setA1(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center mt-1 text-sm font-mono text-cyan-600">{a1}</div>
          </div>

          {/* 公差 d */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              公差 d
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.5"
              value={d}
              onChange={(e) => setD(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center mt-1 text-sm font-mono text-cyan-600">{d}</div>
          </div>

          {/* 项数 n */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              项数 n
            </label>
            <input
              type="range"
              min="3"
              max="20"
              step="1"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center mt-1 text-sm font-mono text-cyan-600">{n}</div>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setViewMode('scatter')}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              viewMode === 'scatter'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            散点图
          </button>
          <button
            onClick={() => setViewMode('line')}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              viewMode === 'line'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            折线图
          </button>
          <button
            onClick={() => setViewMode('both')}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              viewMode === 'both'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            组合图
          </button>
        </div>
      </div>

      {/* Visualization */}
      <motion.div
        key={`${a1}-${d}-${n}-${viewMode}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <ResponsiveContainer width="100%" height={300}>
          {viewMode === 'scatter' ? (
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="index"
                type="number"
                label={{ value: '项数 n', position: 'insideBottom', offset: -5 }}
                stroke="#64748b"
              />
              <YAxis
                label={{ value: '值 aₙ', angle: -90, position: 'insideLeft' }}
                stroke="#64748b"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Scatter data={data} fill="#0891b2" />
            </ScatterChart>
          ) : viewMode === 'line' ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="index"
                label={{ value: '项数 n', position: 'insideBottom', offset: -5 }}
                stroke="#64748b"
              />
              <YAxis
                label={{ value: '值 aₙ', angle: -90, position: 'insideLeft' }}
                stroke="#64748b"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="value" stroke="#0891b2" strokeWidth={2} />
            </LineChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="index"
                label={{ value: '项数 n', position: 'insideBottom', offset: -5 }}
                stroke="#64748b"
              />
              <YAxis
                label={{ value: '值 aₙ', angle: -90, position: 'insideLeft' }}
                stroke="#64748b"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="value" stroke="#0891b2" strokeWidth={2} />
              <Scatter data={data} fill="#0891b2" />
            </LineChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-xs text-slate-600 mb-1">通项公式</div>
          <div className="text-sm font-mono text-slate-900">
            aₙ = {a1} + (n-1)×{d}
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-xs text-slate-600 mb-1">前n项和</div>
          <div className="text-lg font-bold text-green-600">{sum.toFixed(1)}</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-xs text-slate-600 mb-1">平均值</div>
          <div className="text-lg font-bold text-purple-600">{average.toFixed(2)}</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="text-xs text-slate-600 mb-1">末项</div>
          <div className="text-lg font-bold text-amber-600">
            {data[data.length - 1]?.value.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Sequence Display */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="text-sm font-semibold text-slate-900 mb-3">数列展示</div>
        <div className="flex flex-wrap gap-2">
          {data.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg"
            >
              <div className="text-xs text-slate-500">a_{idx}</div>
              <div className="text-sm font-mono font-semibold text-cyan-600">
                {item.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Formula Display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4"
      >
        <div className="text-sm font-semibold text-slate-900 mb-2">📐 数学公式</div>
        <div className="space-y-2 text-sm text-slate-700">
          <div>
            <strong>通项公式：</strong>
            <span className="font-mono ml-2">aₙ = a₁ + (n-1)d</span>
          </div>
          <div>
            <strong>前n项和：</strong>
            <span className="font-mono ml-2">Sₙ = n(a₁ + aₙ)/2 = na₁ + n(n-1)d/2</span>
          </div>
          <div>
            <strong>当前参数：</strong>
            <span className="font-mono ml-2">
              S_{n} = {n}×{a1} + {n}×{n - 1}×{d}/2 = {sum.toFixed(1)}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
