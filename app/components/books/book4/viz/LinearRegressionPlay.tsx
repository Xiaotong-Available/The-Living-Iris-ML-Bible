'use client';
import { useState, useMemo } from 'react';

export default function LinearRegressionPlay() {
  const [showResiduals, setShowResiduals] = useState(true);
  const [showProjection, setShowProjection] = useState(false);

  // Sample data
  const data = [
    { x: 1, y: 2.1 }, { x: 1.5, y: 2.8 }, { x: 2, y: 3.2 },
    { x: 2.5, y: 3.9 }, { x: 3, y: 4.1 }, { x: 3.5, y: 4.8 },
    { x: 4, y: 5.2 }, { x: 4.5, y: 5.5 },
  ];

  const n = data.length;

  // Calculate regression coefficients
  const stats = useMemo(() => {
    const sumX = data.reduce((s, p) => s + p.x, 0);
    const sumY = data.reduce((s, p) => s + p.y, 0);
    const meanX = sumX / n;
    const meanY = sumY / n;

    const covXY = data.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
    const varX = data.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;

    const a = covXY / varX;
    const b = meanY - a * meanX;

    const predictions = data.map(p => a * p.x + b);
    const residuals = data.map((p, i) => p.y - predictions[i]);
    const sse = residuals.reduce((s, r) => s + r ** 2, 0);
    const sst = data.reduce((s, p) => s + (p.y - meanY) ** 2, 0);
    const r2 = 1 - sse / sst;

    return { a, b, meanX, meanY, covXY, varX, predictions, residuals, sse, r2 };
  }, [data]);

  const scale = 45;
  const toScreen = (x: number, y: number) => ({
    x: 50 + x * scale,
    y: 260 - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 简单线性回归</h3>
        <p className="text-sm text-slate-500">y = ax + b — 最小二乘拟合</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示选项</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showResiduals} 
                  onChange={(e) => setShowResiduals(e.target.checked)}
                  className="accent-orange-500" />
                <span className="text-sm">显示残差</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showProjection}
                  onChange={(e) => setShowProjection(e.target.checked)}
                  className="accent-orange-500" />
                <span className="text-sm">显示投影视角</span>
              </label>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm text-orange-600">回归方程</div>
              <div className="font-mono text-xl font-bold text-orange-700">
                ŷ = {stats.a.toFixed(3)}x + {stats.b.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">斜率 a</div>
              <div className="text-xl font-bold text-orange-600">{stats.a.toFixed(3)}</div>
              <div className="text-xs text-slate-400">= Cov(x,y)/Var(x)</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">截距 b</div>
              <div className="text-xl font-bold text-orange-600">{stats.b.toFixed(3)}</div>
              <div className="text-xs text-slate-400">= ȳ - a·x̄</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">拟合统计</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-emerald-50 rounded p-2">
                <div className="text-emerald-600">R² 决定系数</div>
                <div className="text-lg font-bold text-emerald-700">{stats.r2.toFixed(4)}</div>
              </div>
              <div className="bg-rose-50 rounded p-2">
                <div className="text-rose-600">SSE 残差平方和</div>
                <div className="text-lg font-bold text-rose-700">{stats.sse.toFixed(4)}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-1">
              <div>x̄ = {stats.meanX.toFixed(2)}, ȳ = {stats.meanY.toFixed(2)}</div>
              <div>Cov(x,y) = {stats.covXY.toFixed(4)}</div>
              <div>Var(x) = {stats.varX.toFixed(4)}</div>
              <div className="text-orange-600 font-bold">a = {stats.covXY.toFixed(4)} / {stats.varX.toFixed(4)} = {stats.a.toFixed(3)}</div>
            </div>
          </div>

          {showProjection && (
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700">空间视角</div>
              <div className="text-xs text-blue-600 mt-1">
                回归 = 将 y 投影到 x 张成的空间上，残差 ⊥ x
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 280 280" className="w-full">
            <defs>
              <pattern id="gridLR" width="22.5" height="22.5" patternUnits="userSpaceOnUse">
                <path d="M 22.5 0 L 0 0 0 22.5" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="url(#gridLR)" />

            <line x1="50" y1="260" x2="270" y2="260" stroke="#94a3b8" strokeWidth="1" />
            <line x1="50" y1="260" x2="50" y2="20" stroke="#94a3b8" strokeWidth="1" />

            {/* Regression line */}
            <line x1={toScreen(0.5, stats.a * 0.5 + stats.b).x}
              y1={toScreen(0.5, stats.a * 0.5 + stats.b).y}
              x2={toScreen(5, stats.a * 5 + stats.b).x}
              y2={toScreen(5, stats.a * 5 + stats.b).y}
              stroke="#f97316" strokeWidth="3" />

            {/* Residuals */}
            {showResiduals && data.map((p, i) => (
              <line key={`res-${i}`}
                x1={toScreen(p.x, p.y).x}
                y1={toScreen(p.x, p.y).y}
                x2={toScreen(p.x, stats.predictions[i]).x}
                y2={toScreen(p.x, stats.predictions[i]).y}
                stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
            ))}

            {/* Data points */}
            {data.map((p, i) => (
              <circle key={i} cx={toScreen(p.x, p.y).x} cy={toScreen(p.x, p.y).y}
                r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
            ))}

            {/* Predicted points on line */}
            {showResiduals && data.map((p, i) => (
              <circle key={`pred-${i}`}
                cx={toScreen(p.x, stats.predictions[i]).x}
                cy={toScreen(p.x, stats.predictions[i]).y}
                r="4" fill="#f97316" stroke="white" strokeWidth="1" />
            ))}

            {/* Mean point */}
            <circle cx={toScreen(stats.meanX, stats.meanY).x}
              cy={toScreen(stats.meanX, stats.meanY).y}
              r="5" fill="#10b981" stroke="white" strokeWidth="2" />
            <text x={toScreen(stats.meanX, stats.meanY).x + 8}
              y={toScreen(stats.meanX, stats.meanY).y - 5}
              fontSize="10" fill="#10b981">(x̄,ȳ)</text>

            <text x="260" y="275" fontSize="10" fill="#64748b">x</text>
            <text x="35" y="30" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {showResiduals ? '红色虚线 = 残差 (实际-预测)' : '最小化残差平方和'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何本质</strong>：回归线必过均值点 (x̄, ȳ)，斜率由协方差和方差的比值决定。
      </div>
    </div>
  );
}
