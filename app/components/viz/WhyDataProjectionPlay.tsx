'use client';
import { useState, useMemo } from 'react';

export default function WhyDataProjectionPlay() {
  const [projAngle, setProjAngle] = useState(45);
  const [showOriginal, setShowOriginal] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  // Generate correlated 2D data (simulating high-variance direction)
  const data = useMemo(() => {
    const points: { x: number; y: number; label: 'A' | 'B' }[] = [];
    // Class A - cluster 1
    for (let i = 0; i < 15; i++) {
      const t = Math.random() * 2 - 1;
      points.push({
        x: 60 + t * 40 + (Math.random() - 0.5) * 20,
        y: 140 - t * 30 + (Math.random() - 0.5) * 20,
        label: 'A'
      });
    }
    // Class B - cluster 2
    for (let i = 0; i < 15; i++) {
      const t = Math.random() * 2 - 1;
      points.push({
        x: 180 + t * 40 + (Math.random() - 0.5) * 20,
        y: 80 - t * 30 + (Math.random() - 0.5) * 20,
        label: 'B'
      });
    }
    return points;
  }, []);

  // Projection direction
  const rad = (projAngle * Math.PI) / 180;
  const projDir = { x: Math.cos(rad), y: -Math.sin(rad) };

  // Project a point onto the direction
  const projectPoint = (p: { x: number; y: number }) => {
    const cx = 150, cy = 110;
    const dx = p.x - cx, dy = p.y - cy;
    const scalar = dx * projDir.x + dy * projDir.y;
    return {
      x: cx + scalar * projDir.x,
      y: cy + scalar * projDir.y,
      scalar
    };
  };

  // Calculate variance along projection direction
  const projectedScalars = data.map(p => projectPoint(p).scalar);
  const mean = projectedScalars.reduce((a, b) => a + b, 0) / projectedScalars.length;
  const variance = projectedScalars.reduce((a, b) => a + (b - mean) ** 2, 0) / projectedScalars.length;

  // Class separation
  const classAScalars = data.filter(p => p.label === 'A').map(p => projectPoint(p).scalar);
  const classBScalars = data.filter(p => p.label === 'B').map(p => projectPoint(p).scalar);
  const meanA = classAScalars.reduce((a, b) => a + b, 0) / classAScalars.length;
  const meanB = classBScalars.reduce((a, b) => a + b, 0) / classBScalars.length;
  const separation = Math.abs(meanA - meanB);

  // Best angle for separation (approximate)
  const bestAngle = 30; // The angle that maximizes class separation

  const cx = 150, cy = 110;
  const lineLen = 130;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-indigo-500/20 rounded-full text-indigo-300 text-sm mb-2">
          🎮 数据投影：选择正确的视角
        </div>
        <h3 className="text-xl font-bold">哪个方向看数据最清楚？</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: 2D Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 220" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="220" fill="#1e293b" rx="8" />

            {/* Projection line */}
            <line
              x1={cx - lineLen * projDir.x} y1={cy - lineLen * projDir.y}
              x2={cx + lineLen * projDir.x} y2={cy + lineLen * projDir.y}
              stroke="#8b5cf6" strokeWidth="3" opacity="0.8"
            />

            {/* Projection direction arrow */}
            <line x1={cx} y1={cy} x2={cx + 50 * projDir.x} y2={cy + 50 * projDir.y}
              stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowDP)" />
            <defs>
              <marker id="arrowDP" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Data points and projections */}
            {data.map((p, i) => {
              const proj = projectPoint(p);
              const isSelected = selectedPoint === i;
              return (
                <g key={i}>
                  {/* Projection line */}
                  {showOriginal && (
                    <line x1={p.x} y1={p.y} x2={proj.x} y2={proj.y}
                      stroke={p.label === 'A' ? '#3b82f6' : '#10b981'}
                      strokeWidth="1" strokeDasharray="2" opacity="0.4" />
                  )}
                  
                  {/* Original point */}
                  {showOriginal && (
                    <circle cx={p.x} cy={p.y} r={isSelected ? 6 : 4}
                      fill={p.label === 'A' ? '#3b82f6' : '#10b981'}
                      stroke={isSelected ? 'white' : 'none'} strokeWidth="2"
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setSelectedPoint(i)}
                      onMouseLeave={() => setSelectedPoint(null)} />
                  )}
                  
                  {/* Projected point */}
                  <circle cx={proj.x} cy={proj.y} r="3"
                    fill={p.label === 'A' ? '#93c5fd' : '#6ee7b7'} />
                </g>
              );
            })}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="white" />

            {/* Labels */}
            <text x="20" y="20" fontSize="10" fill="#94a3b8">2D 数据空间</text>
            <text x="20" y="35" fontSize="9" fill="#3b82f6">● 类别 A</text>
            <text x="70" y="35" fontSize="9" fill="#10b981">● 类别 B</text>

            {/* Variance indicator */}
            <text x="20" y="200" fontSize="9" fill="#8b5cf6">
              投影方差: {variance.toFixed(0)}
            </text>
            <text x="20" y="212" fontSize="9" fill="#f59e0b">
              类别分离度: {separation.toFixed(0)}
            </text>
          </svg>
        </div>

        {/* Right: 1D Projection Result */}
        <div className="space-y-4">
          {/* 1D strip visualization */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">📊 投影后的一维分布</div>
            <div className="relative h-16 bg-slate-800 rounded-lg overflow-hidden">
              {/* Scale */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-slate-600" />
              
              {/* Projected points */}
              {data.map((p, i) => {
                const proj = projectPoint(p);
                const xPos = 150 + proj.scalar * 0.8; // Scale to fit
                return (
                  <div key={i}
                    className={`absolute w-2 h-2 rounded-full transform -translate-x-1 -translate-y-1 ${p.label === 'A' ? 'bg-blue-400' : 'bg-emerald-400'}`}
                    style={{
                      left: `${Math.max(5, Math.min(95, xPos / 3))}%`,
                      top: p.label === 'A' ? '35%' : '65%'
                    }}
                  />
                );
              })}
              
              {/* Class means */}
              <div className="absolute w-1 h-full bg-blue-500 opacity-50"
                style={{ left: `${Math.max(5, Math.min(95, (150 + meanA * 0.8) / 3))}%` }} />
              <div className="absolute w-1 h-full bg-emerald-500 opacity-50"
                style={{ left: `${Math.max(5, Math.min(95, (150 + meanB * 0.8) / 3))}%` }} />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>← 负方向</span>
              <span>正方向 →</span>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>投影方向角度</span>
                <span className="font-mono">{projAngle}°</span>
              </div>
              <input type="range" min="0" max="180" value={projAngle}
                onChange={e => setProjAngle(Number(e.target.value))}
                className="w-full accent-indigo-500" />
            </div>

            <div className="flex gap-2">
              <button onClick={() => setShowOriginal(!showOriginal)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${showOriginal ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                {showOriginal ? '👁️ 显示原始点' : '👁️‍🗨️ 隐藏原始点'}
              </button>
              <button onClick={() => setProjAngle(bestAngle)}
                className="flex-1 py-2 bg-amber-500 hover:bg-amber-400 rounded-lg text-sm font-bold transition">
                🎯 最佳方向
              </button>
            </div>
          </div>

          {/* Insight */}
          <div className={`rounded-xl p-4 transition ${Math.abs(projAngle - bestAngle) < 15 ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-indigo-500/20 border border-indigo-500/30'}`}>
            <div className="font-bold mb-2">
              {Math.abs(projAngle - bestAngle) < 15 ? '🎉 找到好方向！' : '💡 试试调整角度'}
            </div>
            <p className="text-sm text-slate-300">
              {Math.abs(projAngle - bestAngle) < 15 
                ? '这个方向让两类数据分得最开！这就是 LDA（线性判别分析）的思想。'
                : '旋转投影方向，观察一维分布变化。好的方向应该让两类分开！'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom insight */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📉</div>
          <div className="font-bold text-purple-300">降维</div>
          <div className="text-xs text-slate-400">2D → 1D，保留关键信息</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎯</div>
          <div className="font-bold text-amber-300">选方向</div>
          <div className="text-xs text-slate-400">方差大 or 分类好？</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔬</div>
          <div className="font-bold text-emerald-300">PCA vs LDA</div>
          <div className="text-xs text-slate-400">不同目标，不同方向</div>
        </div>
      </div>
    </div>
  );
}
