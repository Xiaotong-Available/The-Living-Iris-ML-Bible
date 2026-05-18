'use client';

import React, { useState } from 'react';

export default function GeometricSequenceExplorer() {
  const [firstTerm] = useState(1);
  const [numTerms] = useState(50);
  const [selectedRatio, setSelectedRatio] = useState<number>(1.1);

  const ratios = [1.1, 1, 0.9, -0.9, -1, -1.1];

  const generateSequence = (q: number) => {
    const sequence: number[] = [];
    for (let k = 0; k < numTerms; k++) {
      sequence.push(firstTerm * Math.pow(q, k));
    }
    return sequence;
  };

  const renderPlot = (q: number, isLarge: boolean = false) => {
    const width = isLarge ? 700 : 250;
    const height = isLarge ? 400 : 200;
    const margin = { left: isLarge ? 60 : 40, right: isLarge ? 40 : 20, top: 20, bottom: isLarge ? 60 : 40 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const sequence = generateSequence(q);
    const maxY = Math.max(...sequence.map(Math.abs)) * 1.1;
    const minY = Math.min(0, Math.min(...sequence) * 1.1);

    const scaleX = (k: number) => margin.left + (k / (numTerms - 1)) * plotWidth;
    const scaleY = (val: number) => {
      if (maxY === minY) return margin.top + plotHeight / 2;
      return margin.top + plotHeight - ((val - minY) / (maxY - minY)) * plotHeight;
    };

    const points: string[] = [];
    const linePoints: string[] = [];
    
    sequence.forEach((val, idx) => {
      const x = scaleX(idx);
      const y = scaleY(val);
      if (isFinite(y) && Math.abs(val) < 1e10) {
        points.push(`${x},${y}`);
        linePoints.push(`${x},${y}`);
      }
    });

    const color = q > 1 ? '#EF4444' : q === 1 ? '#64748B' : q > 0 ? '#3B82F6' : q === -1 ? '#8B5CF6' : '#10B981';

    return (
      <svg width={width} height={height} className="mx-auto bg-white">
        {/* Grid */}
        {isLarge && (
          <>
            <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#E5E7EB" strokeWidth="0.5" />
          </>
        )}

        {/* Line connecting points */}
        {linePoints.length > 1 && (
          <polyline
            points={linePoints.join(' ')}
            stroke={color}
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          />
        )}

        {/* Points */}
        {points.map((point, idx) => {
          const [x, y] = point.split(',').map(Number);
          return (
            <circle
              key={`point-${idx}`}
              cx={x}
              cy={y}
              r={isLarge ? 4 : 3}
              fill={color}
            />
          );
        })}

        {/* Axes */}
        <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#374151" strokeWidth={isLarge ? 2 : 1} />
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="#374151" strokeWidth={isLarge ? 2 : 1} />

        {/* Labels */}
        {isLarge && (
          <>
            <text x={width / 2} y={height - 10} fontSize="12" textAnchor="middle" fontWeight="bold">
              Index, k
            </text>
            <text x={20} y={height / 2} fontSize="12" textAnchor="middle" fontWeight="bold" transform={`rotate(-90, 20, ${height / 2})`}>
              Term, aₖ
            </text>
          </>
        )}

        {/* Ratio label */}
        <text x={width / 2} y={margin.top + 10} fontSize={isLarge ? 14 : 12} textAnchor="middle" fontWeight="bold" fill={color}>
          q = {q}
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">等比数列探索器</h3>
        <p className="text-slate-600">
          探索不同公比下的等比数列行为
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
            {renderPlot(selectedRatio, true)}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">数列公式</h4>
            <div className="bg-white p-3 rounded space-y-2 text-sm">
              <div className="font-mono text-green-700">
                aₖ = a · qᵏ⁻¹
              </div>
              <div className="text-xs text-slate-600">
                通项公式
              </div>
              <div className="text-xs text-slate-600 mt-3">
                a = {firstTerm} (首项)
              </div>
              <div className="text-xs text-slate-600">
                n = {numTerms} (项数)
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">选择公比 q</h4>
            <div className="space-y-2">
              {ratios.map((q) => (
                <button
                  key={q}
                  onClick={() => setSelectedRatio(q)}
                  className={`w-full px-3 py-2 rounded text-sm transition-all ${
                    selectedRatio === q
                      ? 'bg-green-500 text-white font-semibold'
                      : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  q = {q} {q > 1 ? '(增长)' : q === 1 ? '(常数)' : q > 0 ? '(衰减)' : '(振荡)'}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-lg p-4">
            <h4 className="font-semibold text-slate-800 mb-3">行为分类</h4>
            <div className="text-xs space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 mt-0.5"></div>
                <div>
                  <strong>q {'>'} 1:</strong> 指数增长
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-500 mt-0.5"></div>
                <div>
                  <strong>q = 1:</strong> 常数数列
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-0.5"></div>
                <div>
                  <strong>0 {'<'} q {'<'} 1:</strong> 指数衰减
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-0.5"></div>
                <div>
                  <strong>q {'<'} 0:</strong> 振荡数列
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-lg font-semibold text-slate-800 mb-4">所有公比对比</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ratios.map((q) => (
            <div
              key={q}
              className={`bg-white rounded-lg p-3 cursor-pointer transition-all ${
                selectedRatio === q
                  ? 'ring-2 ring-green-500 shadow-lg'
                  : 'hover:shadow-md border border-slate-200'
              }`}
              onClick={() => setSelectedRatio(q)}
            >
              {renderPlot(q, false)}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
        <h4 className="font-semibold text-orange-900 mb-2">📊 等比数列特征</h4>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-orange-800">
          <div>
            <p><strong>指数增长 (q {'>'}1):</strong> 快速增大</p>
          </div>
          <div>
            <p><strong>指数衰减 (0{'<'}q{'<'}1):</strong> 逐渐趋近0</p>
          </div>
          <div>
            <p><strong>常数列 (q=1):</strong> 所有项相等</p>
          </div>
          <div>
            <p><strong>振荡 (q{'<'}0):</strong> 正负交替</p>
          </div>
        </div>
      </div>
    </div>
  );
}
