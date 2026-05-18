'use client';

import React, { useState } from 'react';

export default function ArithmeticSequenceExplorer() {
  const [firstTerm, setFirstTerm] = useState(1);
  const [commonDiff, setCommonDiff] = useState(1);
  const [numTerms, setNumTerms] = useState(30);
  const [viewMode, setViewMode] = useState<'sequence' | 'cumsum'>('sequence');

  const generateSequence = () => {
    const sequence: number[] = [];
    for (let k = 0; k < numTerms; k++) {
      sequence.push(firstTerm + k * commonDiff);
    }
    return sequence;
  };

  const generateCumSum = (sequence: number[]) => {
    const cumsum: number[] = [];
    let sum = 0;
    for (let i = 0; i < sequence.length; i++) {
      sum += sequence[i];
      cumsum.push(sum);
    }
    return cumsum;
  };

  const calculateSum = () => {
    return (numTerms * (2 * firstTerm + (numTerms - 1) * commonDiff)) / 2;
  };

  const renderPlot = () => {
    const width = 700, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const sequence = generateSequence();
    const data = viewMode === 'sequence' ? sequence : generateCumSum(sequence);
    
    const maxY = Math.max(...data.map(Math.abs)) * 1.1;
    const minY = Math.min(0, Math.min(...data) * 1.1);

    const scaleX = (k: number) => margin.left + (k / (numTerms - 1)) * plotWidth;
    const scaleY = (val: number) => margin.top + plotHeight - ((val - minY) / (maxY - minY)) * plotHeight;

    const stems: React.ReactElement[] = [];
    data.forEach((val, idx) => {
      const x = scaleX(idx);
      const y0 = scaleY(0);
      const y1 = scaleY(val);
      
      stems.push(
        <g key={`stem-${idx}`}>
          <line x1={x} y1={y0} x2={x} y2={y1} stroke="#3B82F6" strokeWidth="2" />
          <circle cx={x} cy={y1} r="4" fill="#3B82F6" />
        </g>
      );
    });

    // Axes
    const xTicks = [0, Math.floor(numTerms / 4), Math.floor(numTerms / 2), Math.floor(numTerms * 3 / 4), numTerms - 1];
    const yTicks = Array.from({ length: 6 }, (_, i) => minY + (i / 5) * (maxY - minY));

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {yTicks.map((tick, i) => (
          <line
            key={`grid-y-${i}`}
            x1={margin.left}
            y1={scaleY(tick)}
            x2={width - margin.right}
            y2={scaleY(tick)}
            stroke="#E5E7EB"
            strokeWidth="0.5"
          />
        ))}

        {/* Stems */}
        {stems}

        {/* Axes */}
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {xTicks.map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick)} y1={scaleY(0) - 5} x2={scaleX(tick)} y2={scaleY(0) + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick)} y={scaleY(0) + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick + 1}
            </text>
          </g>
        ))}

        {/* Y ticks */}
        {yTicks.map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin.left - 5} y1={scaleY(tick)} x2={margin.left + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin.left - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick.toFixed(0)}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          Index, k
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          {viewMode === 'sequence' ? 'Term, aₖ' : 'Cumulative Sum, Sₖ'}
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">等差数列探索器</h3>
        <p className="text-slate-600">
          调节首项a和公差d，观察数列和累积和的变化
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">数列公式</h4>
            <div className="bg-white p-3 rounded space-y-2 text-sm">
              <div className="font-mono text-blue-700">
                aₖ = a + (k-1)d
              </div>
              <div className="text-xs text-slate-600">
                通项公式
              </div>
              <div className="font-mono text-green-700 mt-3">
                Sₙ = n(2a + (n-1)d)/2
              </div>
              <div className="text-xs text-slate-600">
                前n项和公式
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">参数设置</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  首项 a: {firstTerm}
                </label>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  value={firstTerm}
                  onChange={(e) => setFirstTerm(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  公差 d: {commonDiff}
                </label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={commonDiff}
                  onChange={(e) => setCommonDiff(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  项数 n: {numTerms}
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={numTerms}
                  onChange={(e) => setNumTerms(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">视图模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('sequence')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'sequence'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                数列项 aₖ
              </button>
              <button
                onClick={() => setViewMode('cumsum')}
                className={`w-full px-3 py-2 rounded text-sm transition-all ${
                  viewMode === 'cumsum'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                累积和 Sₖ
              </button>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">计算结果</h4>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">前n项和:</span>
                <span className="font-semibold text-blue-700">{calculateSum().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">第n项:</span>
                <span className="font-semibold text-green-700">
                  {(firstTerm + (numTerms - 1) * commonDiff).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📈 等差数列特征</h4>
        <div className="text-sm text-purple-800 space-y-1">
          <p>• <strong>线性增长</strong>：每项比前一项增加固定的公差d</p>
          <p>• <strong>图形特征</strong>：在坐标系中，各项在一条直线上</p>
          <p>• <strong>累积和</strong>：二次函数增长（d≠0时）</p>
          <p>• <strong>求和公式</strong>：Sₙ = n·(首项 + 末项)/2</p>
        </div>
      </div>
    </div>
  );
}
