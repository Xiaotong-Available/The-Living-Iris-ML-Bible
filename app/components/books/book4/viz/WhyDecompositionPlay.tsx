'use client';
import { useState, useMemo } from 'react';

export default function WhyDecompositionPlay() {
  const [method, setMethod] = useState<'pca' | 'nmf'>('pca');
  const [numComponents, setNumComponents] = useState(2);

  // Sample 2D data (elongated cloud)
  const rawData = useMemo(() => [
    { x: 1, y: 0.5 }, { x: 2, y: 1.2 }, { x: 3, y: 1.8 },
    { x: 4, y: 2.5 }, { x: 5, y: 2.8 }, { x: 2.5, y: 1.0 },
    { x: 3.5, y: 2.0 }, { x: 4.5, y: 2.3 }, { x: 1.5, y: 0.8 }
  ], []);

  // Center the data for PCA
  const meanX = rawData.reduce((s, p) => s + p.x, 0) / rawData.length;
  const meanY = rawData.reduce((s, p) => s + p.y, 0) / rawData.length;
  
  const centeredData = rawData.map(p => ({
    x: p.x - meanX,
    y: p.y - meanY
  }));

  // Simple PCA direction (first principal component approximation)
  const covXX = centeredData.reduce((s, p) => s + p.x * p.x, 0);
  const covYY = centeredData.reduce((s, p) => s + p.y * p.y, 0);
  const covXY = centeredData.reduce((s, p) => s + p.x * p.y, 0);
  
  // Principal direction
  const theta = 0.5 * Math.atan2(2 * covXY, covXX - covYY);
  const pc1 = { x: Math.cos(theta), y: Math.sin(theta) };
  const pc2 = { x: -Math.sin(theta), y: Math.cos(theta) };

  // Variance explained (simplified)
  const totalVar = covXX + covYY;
  const var1 = covXX * pc1.x * pc1.x + 2 * covXY * pc1.x * pc1.y + covYY * pc1.y * pc1.y;
  const varExplained1 = (var1 / totalVar * 100).toFixed(1);

  // NMF-like basis (positive directions)
  const nmfBasis1 = { x: 1, y: 0.3 };
  const nmfBasis2 = { x: 0.3, y: 1 };

  const scale = 30;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-rose-500/20 rounded-full text-rose-300 text-sm mb-2">
          🎮 数据分解：找到隐藏的结构
        </div>
        <h3 className="text-xl font-bold">PCA vs NMF：不同的分解哲学</h3>
      </div>

      {/* Method toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMethod('pca')}
          className={`px-4 py-2 rounded-lg font-medium transition ${method === 'pca' ? 'bg-blue-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🎯 PCA 主成分
        </button>
        <button onClick={() => setMethod('nmf')}
          className={`px-4 py-2 rounded-lg font-medium transition ${method === 'nmf' ? 'bg-emerald-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🧩 NMF 非负分解
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Grid */}
            {[-4,-2,0,2,4].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="30" x2={cx + i * scale} y2="270" 
                  stroke="#334155" strokeWidth="0.5" />
                <line x1="30" y1={cy - i * scale} x2="270" y2={cy - i * scale} 
                  stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {method === 'pca' ? (
              <>
                {/* PC1 direction */}
                <line x1={cx - pc1.x * 100} y1={cy + pc1.y * 100}
                  x2={cx + pc1.x * 100} y2={cy - pc1.y * 100}
                  stroke="#3b82f6" strokeWidth="3" />
                <text x={cx + pc1.x * 105} y={cy - pc1.y * 105}
                  fontSize="10" fill="#3b82f6">PC1 ({varExplained1}%)</text>

                {/* PC2 direction */}
                {numComponents >= 2 && (
                  <>
                    <line x1={cx - pc2.x * 60} y1={cy + pc2.y * 60}
                      x2={cx + pc2.x * 60} y2={cy - pc2.y * 60}
                      stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4" />
                    <text x={cx + pc2.x * 65} y={cy - pc2.y * 65}
                      fontSize="10" fill="#8b5cf6">PC2</text>
                  </>
                )}

                {/* Centered data points */}
                {centeredData.map((p, i) => (
                  <circle key={i} cx={cx + p.x * scale} cy={cy - p.y * scale}
                    r="6" fill="#f59e0b" stroke="white" strokeWidth="1" />
                ))}

                {/* Mean point */}
                <circle cx={cx} cy={cy} r="4" fill="white" />
              </>
            ) : (
              <>
                {/* NMF basis vectors (positive only) */}
                <line x1={cx} y1={cy}
                  x2={cx + nmfBasis1.x * 80} y2={cy - nmfBasis1.y * 80}
                  stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowNMF1)" />
                <text x={cx + nmfBasis1.x * 85} y={cy - nmfBasis1.y * 85}
                  fontSize="10" fill="#10b981">W₁</text>

                <line x1={cx} y1={cy}
                  x2={cx + nmfBasis2.x * 80} y2={cy - nmfBasis2.y * 80}
                  stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowNMF2)" />
                <text x={cx + nmfBasis2.x * 85} y={cy - nmfBasis2.y * 85}
                  fontSize="10" fill="#f59e0b">W₂</text>

                {/* Positive quadrant highlight */}
                <rect x={cx} y="30" width="120" height={cy - 30}
                  fill="#10b98110" />

                {/* Raw data points (positive) */}
                {rawData.map((p, i) => (
                  <circle key={i} cx={cx + (p.x - meanX) * scale} cy={cy - (p.y - meanY) * scale}
                    r="6" fill="#3b82f6" stroke="white" strokeWidth="1" />
                ))}
              </>
            )}

            <defs>
              <marker id="arrowNMF1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowNMF2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Title */}
            <text x="150" y="25" fontSize="11" textAnchor="middle"
              fill={method === 'pca' ? '#3b82f6' : '#10b981'}>
              {method === 'pca' ? 'PCA: 找最大方差方向' : 'NMF: 非负基的加法组合'}
            </text>
          </svg>
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🎛️ 分解参数</div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>保留成分数</span>
                <span className="font-mono">{numComponents}</span>
              </div>
              <input type="range" min="1" max="2" value={numComponents}
                onChange={e => setNumComponents(Number(e.target.value))}
                className="w-full accent-rose-500" />
            </div>
          </div>

          {/* Method comparison */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-xl p-3 ${method === 'pca' ? 'bg-blue-500/20 ring-2 ring-blue-500' : 'bg-slate-700/50'}`}>
              <div className="font-bold text-blue-400 text-sm mb-1">PCA</div>
              <div className="text-xs text-slate-300">
                • 正交基<br/>
                • 最大方差<br/>
                • 可负值<br/>
                • 全局最优
              </div>
            </div>
            <div className={`rounded-xl p-3 ${method === 'nmf' ? 'bg-emerald-500/20 ring-2 ring-emerald-500' : 'bg-slate-700/50'}`}>
              <div className="font-bold text-emerald-400 text-sm mb-1">NMF</div>
              <div className="text-xs text-slate-300">
                • 非负基<br/>
                • 部件分解<br/>
                • 可解释性<br/>
                • 局部最优
              </div>
            </div>
          </div>

          {/* Insight */}
          <div className="bg-rose-500/20 border border-rose-500/30 rounded-xl p-4">
            <div className="font-bold text-rose-300 mb-2">💡 
              {method === 'pca' ? '方差最大化' : '部件加法组合'}
            </div>
            <p className="text-sm text-slate-300">
              {method === 'pca' 
                ? 'PCA 找到数据变化最大的方向（主成分）。第一主成分解释最多方差，各成分正交。适合降维和去相关。'
                : 'NMF 将数据分解为非负基的非负组合：X ≈ WH（W,H ≥ 0）。适合图像特征提取、主题建模。'}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎯</div>
          <div className="font-bold text-blue-300">PCA</div>
          <div className="text-xs text-slate-400">X = UΣVᵀ（正交分解）</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🧩</div>
          <div className="font-bold text-emerald-300">NMF</div>
          <div className="text-xs text-slate-400">X ≈ WH（非负分解）</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📉</div>
          <div className="font-bold text-purple-300">降维</div>
          <div className="text-xs text-slate-400">k {'<'} d 成分近似</div>
        </div>
      </div>
    </div>
  );
}
