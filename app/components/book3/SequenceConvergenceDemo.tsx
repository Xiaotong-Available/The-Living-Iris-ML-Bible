'use client';

import React, { useState } from 'react';

type SequenceType = 'geometric' | 'harmonic' | 'factorial';

interface SequenceInfo {
  id: SequenceType;
  name: string;
  formula: string;
  limit: string;
  color: string;
}

const sequences: SequenceInfo[] = [
  {
    id: 'geometric',
    name: '几何级数',
    formula: '∑(1/2ᵏ)',
    limit: '2',
    color: '#3B82F6'
  },
  {
    id: 'harmonic',
    name: '调和级数变形',
    formula: '∑(1/((k+1)(k+2)))',
    limit: '1',
    color: '#10B981'
  },
  {
    id: 'factorial',
    name: '阶乘倒数',
    formula: '∑(1/k!)',
    limit: 'e ≈ 2.718',
    color: '#8B5CF6'
  }
];

export default function SequenceConvergenceDemo() {
  const [selectedSeq, setSelectedSeq] = useState<SequenceType>('factorial');

  const generateSequence = (type: SequenceType, maxN: number) => {
    const partialSums: number[] = [];
    
    for (let n = 0; n <= maxN; n++) {
      let sum = 0;
      
      for (let k = 0; k <= n; k++) {
        switch (type) {
          case 'geometric':
            sum += 1 / Math.pow(2, k);
            break;
          case 'harmonic':
            sum += 1 / ((k + 1) * (k + 2));
            break;
          case 'factorial':
            sum += 1 / factorial(k);
            break;
        }
      }
      
      partialSums.push(sum);
    }
    
    return partialSums;
  };

  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const getLimit = (type: SequenceType): number => {
    switch (type) {
      case 'geometric':
        return 2;
      case 'harmonic':
        return 1;
      case 'factorial':
        return Math.E;
    }
  };

  const renderPlot = () => {
    const width = 700, height = 400;
    const margin = { left: 60, right: 40, top: 40, bottom: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const maxN = 100;
    const sequence = generateSequence(selectedSeq, maxN);
    const limit = getLimit(selectedSeq);
    const seqInfo = sequences.find(s => s.id === selectedSeq)!;

    // Log scale for x-axis
    const scaleX = (k: number) => {
      if (k === 0) return margin.left;
      const logK = Math.log10(k + 1);
      const logMax = Math.log10(maxN + 1);
      return margin.left + (logK / logMax) * plotWidth;
    };

    const scaleY = (val: number) => {
      const maxY = Math.max(3, limit * 1.2);
      return margin.top + plotHeight - (val / maxY) * plotHeight;
    };

    const points: React.ReactElement[] = [];
    sequence.forEach((val, k) => {
      if (k % 1 === 0) {
        const x = scaleX(k);
        const y = scaleY(val);
        points.push(
          <circle key={`point-${k}`} cx={x} cy={y} r="2" fill={seqInfo.color} />
        );
      }
    });

    // X-axis ticks (log scale)
    const xTicks = [1, 2, 5, 10, 20, 50, 100];

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        <line x1={margin.left} y1={scaleY(limit)} x2={width - margin.right} y2={scaleY(limit)} stroke="#EF4444" strokeWidth="2" strokeDasharray="5,5" />
        <text x={width - margin.right - 5} y={scaleY(limit) - 5} fontSize="10" textAnchor="end" fill="#EF4444" fontWeight="bold">
          Limit = {limit.toFixed(3)}
        </text>

        {/* Points */}
        {points}

        {/* Axes */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />
        <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="#374151" strokeWidth="2" />

        {/* X ticks */}
        {xTicks.map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={scaleX(tick - 1)} y1={height - margin.bottom - 5} x2={scaleX(tick - 1)} y2={height - margin.bottom + 5} stroke="#374151" strokeWidth="1.5" />
            <text x={scaleX(tick - 1)} y={height - margin.bottom + 20} fontSize="10" textAnchor="middle" fill="#64748B">
              {tick}
            </text>
          </g>
        ))}

        {/* Y ticks */}
        {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={margin.left - 5} y1={scaleY(tick)} x2={margin.left + 5} y2={scaleY(tick)} stroke="#374151" strokeWidth="1.5" />
            <text x={margin.left - 10} y={scaleY(tick) + 4} fontSize="10" textAnchor="end" fill="#64748B">
              {tick.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Labels */}
        <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
          n (对数刻度)
        </text>
        <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
          部分和 Sₙ
        </text>
      </svg>
    );
  };

  const currentSeq = sequences.find(s => s.id === selectedSeq)!;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">数列收敛演示</h3>
        <p className="text-slate-600">
          观察不同数列的部分和如何收敛到极限值
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot()}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">当前数列</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-lg mb-1" style={{ color: currentSeq.color }}>
                {currentSeq.name}
              </div>
              <div className="font-mono text-sm text-slate-700 mb-2">
                {currentSeq.formula}
              </div>
              <div className="text-xs text-slate-600">
                极限值: <strong>{currentSeq.limit}</strong>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择数列</h4>
            <div className="space-y-2">
              {sequences.map((seq) => (
                <button
                  key={seq.id}
                  onClick={() => setSelectedSeq(seq.id)}
                  className={`w-full px-3 py-2 rounded text-sm text-left transition-all ${
                    selectedSeq === seq.id
                      ? 'bg-purple-100 border-2 border-purple-500 font-semibold'
                      : 'bg-slate-50 border-2 border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-semibold" style={{ color: seq.color }}>
                    {seq.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    极限: {seq.limit}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">收敛说明</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <p><strong>部分和:</strong> Sₙ = ∑ₖ₌₀ⁿ aₖ</p>
              <p><strong>收敛:</strong> lim(n→∞) Sₙ = L</p>
              <p><strong>红色虚线:</strong> 表示极限值</p>
              <p><strong>x轴对数刻度:</strong> 便于观察大n下的趋势</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">🎯 收敛速度对比</h4>
        <div className="grid md:grid-cols-3 gap-3 text-sm text-blue-800">
          <div>
            <p className="font-semibold mb-1">几何级数</p>
            <p className="text-xs">指数快速收敛</p>
          </div>
          <div>
            <p className="font-semibold mb-1">调和级数变形</p>
            <p className="text-xs">较快收敛</p>
          </div>
          <div>
            <p className="font-semibold mb-1">阶乘倒数</p>
            <p className="text-xs">极快收敛到e</p>
          </div>
        </div>
      </div>
    </div>
  );
}
