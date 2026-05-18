'use client';
import { useState } from 'react';

export default function CenteringPlay() {
  const [showCentered, setShowCentered] = useState(false);

  // Original data
  const originalData = [
    { x: 2, y: 4 },
    { x: 3, y: 5 },
    { x: 4, y: 4.5 },
    { x: 2.5, y: 3.5 },
    { x: 3.5, y: 4 },
  ];

  const n = originalData.length;

  // Calculate mean
  const meanX = originalData.reduce((s, p) => s + p.x, 0) / n;
  const meanY = originalData.reduce((s, p) => s + p.y, 0) / n;

  // Centered data
  const centeredData = originalData.map(p => ({
    x: p.x - meanX,
    y: p.y - meanY
  }));

  // New mean after centering (should be 0)
  const newMeanX = centeredData.reduce((s, p) => s + p.x, 0) / n;
  const newMeanY = centeredData.reduce((s, p) => s + p.y, 0) / n;

  const data = showCentered ? centeredData : originalData;
  const currentMean = showCentered ? { x: newMeanX, y: newMeanY } : { x: meanX, y: meanY };

  const scale = 50;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => {
    if (showCentered) {
      return { x: cx + x * scale, y: cy - y * scale };
    }
    return { x: 50 + x * 50, y: 280 - y * 50 };
  };

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 数据中心化</h3>
        <p className="text-sm text-slate-500">X̃ = X - 1ₙμᵀ — 去均值操作</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button onClick={() => setShowCentered(false)}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  !showCentered ? 'bg-teal-500 text-white' : 'bg-slate-100'
                }`}>原始数据</button>
              <button onClick={() => setShowCentered(true)}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  showCentered ? 'bg-teal-500 text-white' : 'bg-slate-100'
                }`}>中心化数据</button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${showCentered ? 'bg-teal-100' : 'bg-amber-100'}`}>
            <div className={`text-sm font-bold ${showCentered ? 'text-teal-700' : 'text-amber-700'}`}>
              {showCentered ? '中心化后' : '原始数据'}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              均值 = ({currentMean.x.toFixed(4)}, {currentMean.y.toFixed(4)})
              {showCentered && <span className="text-teal-600 ml-2">≈ (0, 0) ✓</span>}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换公式</div>
            <div className="font-mono text-sm text-center bg-slate-50 rounded p-2">
              x̃⁽ⁱ⁾ = x⁽ⁱ⁾ - μ
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              μ = ({meanX.toFixed(2)}, {meanY.toFixed(2)})
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">数据对比</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-amber-50 rounded p-2">
                <div className="font-medium text-amber-700">原始</div>
                {originalData.map((p, i) => (
                  <div key={i} className="font-mono">({p.x}, {p.y})</div>
                ))}
              </div>
              <div className="bg-teal-50 rounded p-2">
                <div className="font-medium text-teal-700">中心化</div>
                {centeredData.map((p, i) => (
                  <div key={i} className="font-mono">({p.x.toFixed(1)}, {p.y.toFixed(1)})</div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">中心化的作用</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 使数据以原点为中心</div>
              <div>• 简化协方差计算: Σ = (1/n)X̃ᵀX̃</div>
              <div>• PCA、SVD 等算法的前提</div>
              <div>• 消除位置偏移，保留形状信息</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCT" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCT)" />

            {/* Axes */}
            {showCentered ? (
              <>
                <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
                <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />
              </>
            ) : (
              <>
                <line x1="50" y1="280" x2="280" y2="280" stroke="#94a3b8" strokeWidth="1" />
                <line x1="50" y1="280" x2="50" y2="30" stroke="#94a3b8" strokeWidth="1" />
              </>
            )}

            {/* Translation arrow */}
            {!showCentered && (
              <g>
                <line x1={toScreen(meanX, meanY).x} y1={toScreen(meanX, meanY).y}
                  x2={150} y2={150}
                  stroke="#14b8a6" strokeWidth="2" strokeDasharray="5 3"
                  markerEnd="url(#arrowCT)" />
                <text x={120} y={190} fontSize="10" fill="#14b8a6">-μ</text>
              </g>
            )}

            <defs>
              <marker id="arrowCT" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#14b8a6" />
              </marker>
            </defs>

            {/* Data points */}
            {data.map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y).x}
                cy={toScreen(p.x, p.y).y}
                r="7"
                fill={showCentered ? '#14b8a6' : '#f59e0b'}
                stroke="white" strokeWidth="2" />
            ))}

            {/* Mean/Origin marker */}
            <circle cx={toScreen(currentMean.x, currentMean.y).x}
              cy={toScreen(currentMean.x, currentMean.y).y}
              r="5" fill="#ef4444" stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x={toScreen(currentMean.x, currentMean.y).x + 10}
              y={toScreen(currentMean.x, currentMean.y).y - 5}
              fontSize="10" fill="#ef4444">
              {showCentered ? '原点' : 'μ'}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {showCentered ? '数据以原点为中心' : '原始数据偏离原点'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何理解</strong>：中心化 = 将坐标系原点移到数据质心，不改变数据间的相对位置。
      </div>
    </div>
  );
}
