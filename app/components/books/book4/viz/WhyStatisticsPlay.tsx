'use client';
import { useState, useMemo } from 'react';

export default function WhyStatisticsPlay() {
  const [mode, setMode] = useState<'mean' | 'variance' | 'correlation'>('mean');
  const [dataSet, setDataSet] = useState<'A' | 'B' | 'C'>('A');

  // Different datasets with same mean but different variance
  const datasets = {
    A: [
      { x: 2, y: 3 }, { x: 3, y: 4 }, { x: 4, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 7 }
    ],
    B: [
      { x: 1, y: 1 }, { x: 2, y: 8 }, { x: 4, y: 5 }, { x: 6, y: 2 }, { x: 7, y: 9 }
    ],
    C: [
      { x: 2, y: 7 }, { x: 3, y: 2 }, { x: 4, y: 8 }, { x: 5, y: 3 }, { x: 6, y: 5 }
    ]
  };

  const data = datasets[dataSet];

  // Calculate statistics
  const stats = useMemo(() => {
    const n = data.length;
    const meanX = data.reduce((s, p) => s + p.x, 0) / n;
    const meanY = data.reduce((s, p) => s + p.y, 0) / n;
    
    const varX = data.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;
    const varY = data.reduce((s, p) => s + (p.y - meanY) ** 2, 0) / n;
    const stdX = Math.sqrt(varX);
    const stdY = Math.sqrt(varY);
    
    const covXY = data.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
    const corrXY = stdX > 0 && stdY > 0 ? covXY / (stdX * stdY) : 0;
    
    return { meanX, meanY, varX, varY, stdX, stdY, covXY, corrXY };
  }, [data]);

  const scale = 25;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm mb-2">
          🎮 统计量：数据的"指纹"
        </div>
        <h3 className="text-xl font-bold">均值、方差、相关性揭示数据本质</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('mean')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'mean' ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📍 均值
        </button>
        <button onClick={() => setMode('variance')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'variance' ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📊 方差
        </button>
        <button onClick={() => setMode('correlation')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'correlation' ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔗 相关性
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Scatter plot */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Grid */}
            {[0, 2, 4, 6, 8].map(i => (
              <g key={i}>
                <line x1={cx + (i - 4) * scale} y1="30" x2={cx + (i - 4) * scale} y2="270" 
                  stroke="#334155" strokeWidth="0.5" />
                <line x1="30" y1={cy - (i - 4) * scale} x2="270" y2={cy - (i - 4) * scale} 
                  stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {/* Variance ellipse */}
            {mode === 'variance' && (
              <ellipse 
                cx={cx + (stats.meanX - 4) * scale} 
                cy={cy - (stats.meanY - 4) * scale}
                rx={stats.stdX * scale * 2} 
                ry={stats.stdY * scale * 2}
                fill="#06b6d420" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4"
              />
            )}

            {/* Correlation line */}
            {mode === 'correlation' && Math.abs(stats.corrXY) > 0.1 && (
              <line 
                x1={30} 
                y1={cy - (stats.meanY - 4 + stats.corrXY * stats.stdY / stats.stdX * (0 - stats.meanX)) * scale}
                x2={270} 
                y2={cy - (stats.meanY - 4 + stats.corrXY * stats.stdY / stats.stdX * (8 - stats.meanX)) * scale}
                stroke={stats.corrXY > 0 ? '#10b981' : '#ef4444'} strokeWidth="2" strokeDasharray="4"
              />
            )}

            {/* Data points */}
            {data.map((p, i) => (
              <g key={i}>
                <circle 
                  cx={cx + (p.x - 4) * scale} 
                  cy={cy - (p.y - 4) * scale}
                  r="8" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
                
                {/* Deviation lines for variance mode */}
                {mode === 'variance' && (
                  <>
                    <line 
                      x1={cx + (p.x - 4) * scale} y1={cy - (p.y - 4) * scale}
                      x2={cx + (stats.meanX - 4) * scale} y2={cy - (p.y - 4) * scale}
                      stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
                    <line 
                      x1={cx + (p.x - 4) * scale} y1={cy - (p.y - 4) * scale}
                      x2={cx + (p.x - 4) * scale} y2={cy - (stats.meanY - 4) * scale}
                      stroke="#8b5cf6" strokeWidth="1" opacity="0.5" />
                  </>
                )}
              </g>
            ))}

            {/* Mean point */}
            <circle 
              cx={cx + (stats.meanX - 4) * scale} 
              cy={cy - (stats.meanY - 4) * scale}
              r="10" fill="#f59e0b" stroke="white" strokeWidth="2" />
            <text 
              x={cx + (stats.meanX - 4) * scale + 12} 
              y={cy - (stats.meanY - 4) * scale}
              fontSize="10" fill="#f59e0b">μ</text>

            {/* Labels */}
            <text x="150" y="25" fontSize="12" fill="#94a3b8" textAnchor="middle">
              数据集 {dataSet}
            </text>
          </svg>
        </div>

        {/* Right: Controls & Stats */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🎛️ 选择数据集</div>
            <div className="flex gap-2">
              {(['A', 'B', 'C'] as const).map(d => (
                <button key={d} onClick={() => setDataSet(d)}
                  className={`flex-1 py-2 rounded-lg font-medium transition ${dataSet === d ? 'bg-cyan-500' : 'bg-slate-600 hover:bg-slate-500'}`}>
                  数据集 {d}
                </button>
              ))}
            </div>
          </div>

          {/* Statistics display */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className={`text-center p-2 rounded-lg ${mode === 'mean' ? 'bg-amber-500/20 ring-2 ring-amber-500' : 'bg-slate-800'}`}>
                <div className="text-xs text-slate-400">均值 μ</div>
                <div className="font-mono text-amber-400">
                  ({stats.meanX.toFixed(1)}, {stats.meanY.toFixed(1)})
                </div>
              </div>
              <div className={`text-center p-2 rounded-lg ${mode === 'variance' ? 'bg-cyan-500/20 ring-2 ring-cyan-500' : 'bg-slate-800'}`}>
                <div className="text-xs text-slate-400">标准差 σ</div>
                <div className="font-mono text-cyan-400">
                  ({stats.stdX.toFixed(2)}, {stats.stdY.toFixed(2)})
                </div>
              </div>
              <div className={`text-center p-2 rounded-lg ${mode === 'correlation' ? 'bg-emerald-500/20 ring-2 ring-emerald-500' : 'bg-slate-800'}`}>
                <div className="text-xs text-slate-400">协方差 Cov</div>
                <div className="font-mono text-purple-400">{stats.covXY.toFixed(2)}</div>
              </div>
              <div className={`text-center p-2 rounded-lg ${mode === 'correlation' ? 'bg-emerald-500/20 ring-2 ring-emerald-500' : 'bg-slate-800'}`}>
                <div className="text-xs text-slate-400">相关系数 r</div>
                <div className={`font-mono text-lg font-bold ${stats.corrXY > 0.5 ? 'text-emerald-400' : stats.corrXY < -0.5 ? 'text-red-400' : 'text-slate-400'}`}>
                  {stats.corrXY.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-xl p-4">
            <div className="font-bold text-cyan-300 mb-2">💡 
              {mode === 'mean' && '均值 = 数据中心'}
              {mode === 'variance' && '方差 = 数据离散程度'}
              {mode === 'correlation' && '相关性 = 变量关联强度'}
            </div>
            <p className="text-sm text-slate-300">
              {mode === 'mean' && '黄色点是均值 μ，所有数据点的"质心"。改变数据集观察均值变化。'}
              {mode === 'variance' && '椭圆大小反映方差。方差大 = 数据分散；方差小 = 数据集中。'}
              {mode === 'correlation' && 'r > 0 正相关（同增同减），r < 0 负相关，r ≈ 0 无关。'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📍</div>
          <div className="font-bold text-amber-300">均值 μ</div>
          <div className="text-xs text-slate-400">E[X] = Σxᵢ/n</div>
        </div>
        <div className="bg-cyan-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📊</div>
          <div className="font-bold text-cyan-300">方差 σ²</div>
          <div className="text-xs text-slate-400">E[(X-μ)²]</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔗</div>
          <div className="font-bold text-emerald-300">相关系数 r</div>
          <div className="text-xs text-slate-400">Cov(X,Y)/(σₓσᵧ)</div>
        </div>
      </div>
    </div>
  );
}
