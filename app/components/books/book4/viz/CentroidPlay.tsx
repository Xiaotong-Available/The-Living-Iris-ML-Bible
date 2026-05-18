'use client';
import { useState } from 'react';

export default function CentroidPlay() {
  const [showCentroid, setShowCentroid] = useState(true);
  const [showDemeaned, setShowDemeaned] = useState(false);

  // Sample data points
  const originalData = [
    { x: 2, y: 3 }, { x: 3, y: 4.5 }, { x: 4, y: 3.8 },
    { x: 2.5, y: 2.5 }, { x: 3.5, y: 3.2 }, { x: 4.2, y: 4 },
    { x: 1.8, y: 3.5 }, { x: 3.8, y: 2.8 },
  ];

  const n = originalData.length;
  const centroid = {
    x: originalData.reduce((s, p) => s + p.x, 0) / n,
    y: originalData.reduce((s, p) => s + p.y, 0) / n
  };

  // Demeaned data
  const demeanedData = originalData.map(p => ({
    x: p.x - centroid.x,
    y: p.y - centroid.y
  }));

  const data = showDemeaned ? demeanedData : originalData;
  const currentCentroid = showDemeaned ? { x: 0, y: 0 } : centroid;

  const scale = 45;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => {
    if (showDemeaned) {
      return { x: cx + x * scale, y: cy - y * scale };
    }
    return { x: 30 + x * 50, y: 280 - y * 50 };
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 质心与去均值</h3>
        <p className="text-sm text-slate-500">μ = (1/n)Σxᵢ — 数据的重心</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示选项</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showCentroid}
                  onChange={(e) => setShowCentroid(e.target.checked)}
                  className="accent-violet-500" />
                <span className="text-sm">显示质心</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showDemeaned}
                  onChange={(e) => setShowDemeaned(e.target.checked)}
                  className="accent-violet-500" />
                <span className="text-sm">去均值化（质心移到原点）</span>
              </label>
            </div>
          </div>

          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm text-violet-600">质心坐标</div>
            <div className="font-mono text-xl font-bold text-violet-700">
              μ = [{centroid.x.toFixed(2)}, {centroid.y.toFixed(2)}]ᵀ
            </div>
            <div className="text-xs text-violet-500 mt-1">
              = 所有点坐标的平均值
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">去均值公式</div>
            <div className="font-mono text-sm bg-slate-50 rounded p-2">
              <div>x̃ᵢ = xᵢ - μ</div>
              <div className="text-xs text-slate-500 mt-1">
                {showDemeaned ? '✓ 已去均值，质心在原点' : '原始数据，质心偏离原点'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">去均值的作用</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 消除位置偏移，保留形状</div>
              <div>• 简化协方差计算</div>
              <div>• PCA、SVD 的前提步骤</div>
              <div>• 使数据关于原点对称</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">质心的物理意义</div>
            <div className="text-xs text-slate-600">
              若每个数据点有相同质量，质心就是整个"数据云"的<strong>重心</strong>。
              在质心处支撑，数据云会平衡。
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCE" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCE)" />

            {/* Axes */}
            {showDemeaned ? (
              <>
                <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
                <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />
              </>
            ) : (
              <>
                <line x1="30" y1="280" x2="280" y2="280" stroke="#94a3b8" strokeWidth="1" />
                <line x1="30" y1="280" x2="30" y2="30" stroke="#94a3b8" strokeWidth="1" />
              </>
            )}

            {/* Lines from points to centroid */}
            {showCentroid && data.map((p, i) => (
              <line key={`line-${i}`}
                x1={toScreen(p.x, p.y).x}
                y1={toScreen(p.x, p.y).y}
                x2={toScreen(currentCentroid.x, currentCentroid.y).x}
                y2={toScreen(currentCentroid.x, currentCentroid.y).y}
                stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
            ))}

            {/* Data points */}
            {data.map((p, i) => (
              <circle key={i}
                cx={toScreen(p.x, p.y).x}
                cy={toScreen(p.x, p.y).y}
                r="7"
                fill="#3b82f6" stroke="white" strokeWidth="2" />
            ))}

            {/* Centroid */}
            {showCentroid && (
              <g>
                <circle cx={toScreen(currentCentroid.x, currentCentroid.y).x}
                  cy={toScreen(currentCentroid.x, currentCentroid.y).y}
                  r="10" fill="#8b5cf6" stroke="white" strokeWidth="3" />
                <text x={toScreen(currentCentroid.x, currentCentroid.y).x + 15}
                  y={toScreen(currentCentroid.x, currentCentroid.y).y - 5}
                  fontSize="12" fill="#8b5cf6" fontWeight="bold">μ</text>
              </g>
            )}

            {/* Labels */}
            {!showDemeaned && (
              <>
                <text x="270" y="295" fontSize="10" fill="#64748b">x₁</text>
                <text x="15" y="40" fontSize="10" fill="#64748b">x₂</text>
              </>
            )}
            {showDemeaned && (
              <text x={cx + 5} y={cy - 5} fontSize="10" fill="#64748b">O</text>
            )}
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {showDemeaned ? '去均值后，质心在原点' : '原始数据，质心偏离原点'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>统计视角</strong>：质心是数据的"最佳代表点"，到所有点的距离平方和最小。
      </div>
    </div>
  );
}
