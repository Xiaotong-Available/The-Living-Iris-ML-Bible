'use client';
import { useState } from 'react';

export default function PCAvsRegressionPlay() {
  const [method, setMethod] = useState<'regression' | 'pca'>('regression');

  // Sample data with correlation
  const data = [
    { x: 1, y: 1.5 }, { x: 1.5, y: 2.2 }, { x: 2, y: 2.8 },
    { x: 2.5, y: 3.5 }, { x: 3, y: 3.8 }, { x: 3.5, y: 4.5 },
    { x: 4, y: 5.0 }, { x: 4.5, y: 5.3 },
  ];

  const n = data.length;
  const meanX = data.reduce((s, p) => s + p.x, 0) / n;
  const meanY = data.reduce((s, p) => s + p.y, 0) / n;

  // Regression: minimize vertical distance
  const covXY = data.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
  const varX = data.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;
  const regSlope = covXY / varX;
  const regIntercept = meanY - regSlope * meanX;

  // PCA: minimize orthogonal distance (first principal component)
  const varY = data.reduce((s, p) => s + (p.y - meanY) ** 2, 0) / n;
  const pcaAngle = 0.5 * Math.atan2(2 * covXY, varX - varY);
  const pcaSlope = Math.tan(pcaAngle);

  const scale = 40;
  const cx = 140, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + (x - meanX) * scale,
    y: cy - (y - meanY) * scale
  });

  // Calculate distances
  const getVerticalDist = (p: { x: number; y: number }) => {
    const predicted = regSlope * p.x + regIntercept;
    return Math.abs(p.y - predicted);
  };

  const getOrthogonalDist = (p: { x: number; y: number }) => {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    const projLen = (dx * Math.cos(pcaAngle) + dy * Math.sin(pcaAngle));
    const projX = meanX + projLen * Math.cos(pcaAngle);
    const projY = meanY + projLen * Math.sin(pcaAngle);
    return Math.sqrt((p.x - projX) ** 2 + (p.y - projY) ** 2);
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 回归 vs PCA</h3>
        <p className="text-sm text-slate-500">两种不同的"最佳直线"</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">选择方法</div>
            <div className="flex gap-2">
              <button onClick={() => setMethod('regression')}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  method === 'regression' ? 'bg-orange-500 text-white' : 'bg-slate-100'
                }`}>线性回归</button>
              <button onClick={() => setMethod('pca')}
                className={`flex-1 py-2 text-sm rounded-lg font-medium transition ${
                  method === 'pca' ? 'bg-violet-500 text-white' : 'bg-slate-100'
                }`}>PCA</button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${method === 'regression' ? 'bg-orange-100' : 'bg-violet-100'}`}>
            <div className={`text-lg font-bold ${method === 'regression' ? 'text-orange-700' : 'text-violet-700'}`}>
              {method === 'regression' ? '线性回归' : 'PCA 主成分'}
            </div>
            <div className="text-sm text-slate-600 mt-1">
              {method === 'regression' 
                ? '最小化 y 方向（垂直）误差' 
                : '最小化正交距离（垂直于直线）'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">直线参数</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              {method === 'regression' ? (
                <>
                  <div>斜率 a = {regSlope.toFixed(3)}</div>
                  <div>截距 b = {regIntercept.toFixed(3)}</div>
                  <div className="text-orange-600 mt-1">y = {regSlope.toFixed(2)}x + {regIntercept.toFixed(2)}</div>
                </>
              ) : (
                <>
                  <div>主方向角度 θ = {(pcaAngle * 180 / Math.PI).toFixed(1)}°</div>
                  <div>斜率 = {pcaSlope.toFixed(3)}</div>
                  <div className="text-violet-600 mt-1">过均值点 ({meanX.toFixed(1)}, {meanY.toFixed(1)})</div>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${method === 'regression' ? 'bg-orange-50 ring-2 ring-orange-300' : 'bg-slate-50'}`}>
              <div className="text-xs text-orange-600 font-medium">回归目标</div>
              <div className="text-sm mt-1">min Σ(yᵢ - ŷᵢ)²</div>
              <div className="text-xs text-slate-500">垂直距离²</div>
            </div>
            <div className={`rounded-lg p-3 ${method === 'pca' ? 'bg-violet-50 ring-2 ring-violet-300' : 'bg-slate-50'}`}>
              <div className="text-xs text-violet-600 font-medium">PCA 目标</div>
              <div className="text-sm mt-1">max 投影方差</div>
              <div className="text-xs text-slate-500">= min 正交距离²</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">关键区别</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>回归</strong>：x 预测 y，有因果方向</div>
              <div>• <strong>PCA</strong>：x 和 y 对称，找主变化方向</div>
              <div>• 回归线斜率 ≤ PCA 斜率（通常）</div>
              <div>• 相关性弱时差异更明显</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 280 280" className="w-full">
            <defs>
              <pattern id="gridPR" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="url(#gridPR)" />

            <line x1="20" y1={cy} x2="260" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="260" stroke="#94a3b8" strokeWidth="1" />

            {/* Regression line */}
            {method === 'regression' && (
              <line x1={toScreen(0, regSlope * 0 + regIntercept).x}
                y1={toScreen(0, regSlope * 0 + regIntercept).y}
                x2={toScreen(6, regSlope * 6 + regIntercept).x}
                y2={toScreen(6, regSlope * 6 + regIntercept).y}
                stroke="#f97316" strokeWidth="3" />
            )}

            {/* PCA line */}
            {method === 'pca' && (
              <line x1={cx - 100 * Math.cos(pcaAngle)}
                y1={cy + 100 * Math.sin(pcaAngle)}
                x2={cx + 100 * Math.cos(pcaAngle)}
                y2={cy - 100 * Math.sin(pcaAngle)}
                stroke="#8b5cf6" strokeWidth="3" />
            )}

            {/* Distance lines */}
            {data.map((p, i) => {
              if (method === 'regression') {
                const predicted = regSlope * p.x + regIntercept;
                return (
                  <line key={`dist-${i}`}
                    x1={toScreen(p.x, p.y).x}
                    y1={toScreen(p.x, p.y).y}
                    x2={toScreen(p.x, predicted).x}
                    y2={toScreen(p.x, predicted).y}
                    stroke="#f97316" strokeWidth="1" strokeDasharray="3 2" />
                );
              } else {
                const dx = p.x - meanX;
                const dy = p.y - meanY;
                const projLen = dx * Math.cos(pcaAngle) + dy * Math.sin(pcaAngle);
                const projX = meanX + projLen * Math.cos(pcaAngle);
                const projY = meanY + projLen * Math.sin(pcaAngle);
                return (
                  <line key={`dist-${i}`}
                    x1={toScreen(p.x, p.y).x}
                    y1={toScreen(p.x, p.y).y}
                    x2={toScreen(projX, projY).x}
                    y2={toScreen(projX, projY).y}
                    stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 2" />
                );
              }
            })}

            {/* Data points */}
            {data.map((p, i) => (
              <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
            ))}

            {/* Mean point */}
            <circle cx={cx} cy={cy} r="5" fill="#10b981" stroke="white" strokeWidth="2" />

            <text x="250" y={cy + 15} fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="30" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {method === 'regression' ? '垂直距离（橙色虚线）' : '正交距离（紫色虚线）'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>应用场景</strong>：回归用于预测（y 依赖 x），PCA 用于降维和探索（无方向性）。
      </div>
    </div>
  );
}
