'use client';
import { useState } from 'react';

export default function MultipleRegressionPlay() {
  const [showNormal, setShowNormal] = useState(true);

  // Multiple regression: y = Xβ + ε
  // Normal equation: β = (XᵀX)⁻¹Xᵀy

  const X = [
    [1, 2, 3],
    [1, 3, 4],
    [1, 4, 5],
    [1, 5, 6],
  ];
  const y = [5, 7, 9, 11];

  // Simulated solution
  const beta = [1.0, 0.5, 1.5];
  const yHat = X.map(row => row.reduce((s, x, j) => s + x * beta[j], 0));
  const residuals = y.map((yi, i) => yi - yHat[i]);
  const sse = residuals.reduce((s, r) => s + r * r, 0);

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 多元线性回归</h3>
        <p className="text-sm text-slate-500">y = Xβ — 矩阵形式的最小二乘</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showNormal}
                onChange={(e) => setShowNormal(e.target.checked)}
                className="accent-teal-500" />
              <span className="text-sm">显示正规方程推导</span>
            </label>
          </div>

          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-center">
              <div className="text-sm text-teal-600">回归模型</div>
              <div className="font-mono text-lg font-bold text-teal-700">
                y = Xβ + ε
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">设计矩阵 X</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-3 gap-1 text-center font-mono text-xs">
                  <div className="text-slate-400">1</div>
                  <div className="text-slate-400">x₁</div>
                  <div className="text-slate-400">x₂</div>
                  {X.flat().map((val, i) => (
                    <div key={i} className="w-8 h-6 flex items-center justify-center bg-teal-50 rounded">
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              n×(p+1) 矩阵，第一列为1（截距）
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">响应向量 y</div>
              <div className="font-mono text-sm">[{y.join(', ')}]ᵀ</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">系数 β</div>
              <div className="font-mono text-sm text-teal-600">[{beta.join(', ')}]ᵀ</div>
            </div>
          </div>

          {showNormal && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2">正规方程</div>
              <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-2">
                <div>目标: min ‖y - Xβ‖²</div>
                <div className="text-teal-600">∇ᵦ = -2Xᵀ(y - Xβ) = 0</div>
                <div className="text-teal-600">XᵀXβ = Xᵀy</div>
                <div className="text-teal-700 font-bold">β = (XᵀX)⁻¹Xᵀy</div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">拟合结果</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-emerald-50 rounded p-2">
                <div className="text-emerald-600">预测值 ŷ</div>
                <div className="font-mono">[{yHat.map(v => v.toFixed(1)).join(', ')}]</div>
              </div>
              <div className="bg-rose-50 rounded p-2">
                <div className="text-rose-600">残差 e</div>
                <div className="font-mono">[{residuals.map(v => v.toFixed(1)).join(', ')}]</div>
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-500">
              SSE = {sse.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">几何解释</div>
          <svg viewBox="0 0 280 280" className="w-full">
            <defs>
              <pattern id="gridMR" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="280" fill="url(#gridMR)" />

            {/* Column space plane */}
            <polygon points="40,200 240,180 220,80 60,100"
              fill="#14b8a620" stroke="#14b8a6" strokeWidth="2" />
            <text x="130" y="150" fontSize="11" fill="#14b8a6" fontWeight="500">Col(X)</text>

            {/* y vector */}
            <line x1="140" y1="140" x2="160" y2="50" stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowMR1)" />
            <text x="165" y="45" fontSize="11" fill="#3b82f6" fontWeight="600">y</text>

            {/* y-hat (projection) */}
            <line x1="140" y1="140" x2="170" y2="110" stroke="#14b8a6" strokeWidth="3" markerEnd="url(#arrowMR2)" />
            <text x="178" y="108" fontSize="11" fill="#14b8a6" fontWeight="600">ŷ = Xβ</text>

            {/* Residual (perpendicular) */}
            <line x1="170" y1="110" x2="160" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
            <text x="175" y="75" fontSize="10" fill="#ef4444">e = y - ŷ</text>

            {/* Right angle marker */}
            <rect x="165" y="103" width="8" height="8" fill="none" stroke="#64748b" strokeWidth="1"
              transform="rotate(-20 165 103)" />

            {/* Origin */}
            <circle cx="140" cy="140" r="4" fill="#374151" />

            <defs>
              <marker id="arrowMR1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowMR2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#14b8a6" />
              </marker>
            </defs>

            {/* Explanation box */}
            <g transform="translate(30, 210)">
              <rect x="0" y="0" width="220" height="50" fill="#f8fafc" stroke="#e2e8f0" rx="4" />
              <text x="10" y="18" fontSize="10" fill="#64748b">• ŷ 是 y 在 Col(X) 上的投影</text>
              <text x="10" y="32" fontSize="10" fill="#64748b">• e ⊥ Col(X)（残差正交于列空间）</text>
              <text x="10" y="46" fontSize="10" fill="#64748b">• β 使 ‖e‖² 最小</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心洞察</strong>：多元回归 = 将 y 投影到 X 列空间。正规方程来自投影的正交条件 Xᵀe = 0。
      </div>
    </div>
  );
}
