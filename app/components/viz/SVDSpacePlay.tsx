'use client';
import { useState } from 'react';

export default function SVDSpacePlay() {
  const [showU, setShowU] = useState(true);
  const [showV, setShowV] = useState(true);

  // SVD: A = UΣVᵀ
  // U columns: left singular vectors (basis for Col(A) and Null(Aᵀ))
  // V columns: right singular vectors (basis for Row(A) and Null(A))
  
  const singularValues = [3, 1]; // σ₁, σ₂
  const r = 2; // rank

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 与空间分解</h3>
        <p className="text-sm text-slate-500">A = UΣVᵀ — U 和 V 给出四个空间的正交基</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">显示选项</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showU} onChange={(e) => setShowU(e.target.checked)}
                  className="accent-violet-500" />
                <span className="text-sm">显示 U (左奇异向量)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showV} onChange={(e) => setShowV(e.target.checked)}
                  className="accent-violet-500" />
                <span className="text-sm">显示 V (右奇异向量)</span>
              </label>
            </div>
          </div>

          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-center font-mono text-lg text-violet-700">
              A = UΣVᵀ
            </div>
            <div className="flex justify-center items-center gap-2 mt-2 text-xs">
              <div className="px-2 py-1 bg-blue-100 rounded">m×n</div>
              <span>=</span>
              <div className="px-2 py-1 bg-emerald-100 rounded">m×m</div>
              <div className="px-2 py-1 bg-amber-100 rounded">m×n</div>
              <div className="px-2 py-1 bg-rose-100 rounded">n×n</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">奇异值 Σ</div>
            <div className="flex justify-center gap-4">
              {singularValues.map((s, i) => (
                <div key={i} className="bg-amber-50 rounded px-4 py-2 text-center">
                  <div className="text-xs text-amber-600">σ{i + 1}</div>
                  <div className="text-xl font-bold text-amber-700">{s}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              秩 r = 非零奇异值个数 = {r}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-sm font-medium text-emerald-700">U 矩阵</div>
              <div className="text-xs text-slate-600 mt-1">
                <div>• 前 r 列: Col(A) 的基</div>
                <div>• 后 m-r 列: Null(Aᵀ) 的基</div>
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-3">
              <div className="text-sm font-medium text-rose-700">V 矩阵</div>
              <div className="text-xs text-slate-600 mt-1">
                <div>• 前 r 列: Row(A) 的基</div>
                <div>• 后 n-r 列: Null(A) 的基</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">SVD 的几何意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>1. Vᵀ: 输入空间旋转到标准基</div>
              <div>2. Σ: 沿坐标轴缩放</div>
              <div>3. U: 输出空间旋转到目标基</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">SVD 空间映射</div>
          <svg viewBox="0 0 300 320" className="w-full">
            <defs>
              <pattern id="gridSVD" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowSVD" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#8b5cf6" />
              </marker>
            </defs>
            <rect width="300" height="320" fill="url(#gridSVD)" />

            {/* Input space */}
            <g transform="translate(30, 40)">
              <text x="50" y="-10" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">输入 ℝⁿ</text>
              <circle cx="50" cy="60" r="50" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
              
              {showV && (
                <>
                  <line x1="50" y1="60" x2="100" y2="60" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowV1)" />
                  <line x1="50" y1="60" x2="50" y2="10" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowV2)" />
                  <text x="90" y="75" fontSize="9" fill="#10b981">v₁</text>
                  <text x="55" y="20" fontSize="9" fill="#10b981">v₂</text>
                </>
              )}
              <circle cx="50" cy="60" r="3" fill="#374151" />
            </g>

            <defs>
              <marker id="arrowV1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowV2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>

            {/* Arrow: A mapping */}
            <path d="M 130 100 Q 150 50 170 100" fill="none" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowSVD)" />
            <text x="150" y="40" fontSize="11" fill="#8b5cf6" textAnchor="middle" fontWeight="600">A</text>

            {/* Output space */}
            <g transform="translate(170, 40)">
              <text x="50" y="-10" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="600">输出 ℝᵐ</text>
              <ellipse cx="50" cy="60" rx="50" ry="30" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
              
              {showU && (
                <>
                  <line x1="50" y1="60" x2="100" y2="60" stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowU1)" />
                  <line x1="50" y1="60" x2="50" y2="30" stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowU2)" />
                  <text x="90" y="75" fontSize="9" fill="#3b82f6">u₁</text>
                  <text x="55" y="40" fontSize="9" fill="#3b82f6">u₂</text>
                </>
              )}
              <circle cx="50" cy="60" r="3" fill="#374151" />
            </g>

            <defs>
              <marker id="arrowU1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowU2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Decomposition formula */}
            <g transform="translate(30, 180)">
              <rect x="0" y="0" width="240" height="120" fill="#faf5ff" stroke="#8b5cf6" strokeWidth="1" rx="8" />
              <text x="120" y="25" fontSize="12" fill="#8b5cf6" textAnchor="middle" fontWeight="600">分解步骤</text>
              
              <text x="20" y="50" fontSize="10" fill="#64748b">1. x ∈ ℝⁿ</text>
              <text x="100" y="50" fontSize="10" fill="#10b981">→ Vᵀx</text>
              <text x="160" y="50" fontSize="9" fill="#64748b">(旋转到V基)</text>
              
              <text x="20" y="70" fontSize="10" fill="#64748b">2. Vᵀx</text>
              <text x="100" y="70" fontSize="10" fill="#f59e0b">→ Σ(Vᵀx)</text>
              <text x="170" y="70" fontSize="9" fill="#64748b">(缩放)</text>
              
              <text x="20" y="90" fontSize="10" fill="#64748b">3. Σ(Vᵀx)</text>
              <text x="100" y="90" fontSize="10" fill="#3b82f6">→ UΣ(Vᵀx)</text>
              <text x="175" y="90" fontSize="9" fill="#64748b">(旋转)</text>
              
              <text x="120" y="110" fontSize="11" fill="#8b5cf6" textAnchor="middle" fontWeight="600">= Ax</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>SVD 核心价值</strong>：提供四个子空间的标准正交基，奇异值表示各方向的"重要性"。
      </div>
    </div>
  );
}
