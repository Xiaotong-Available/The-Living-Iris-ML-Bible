'use client';
import { useState } from 'react';

export default function NullSpacePlay() {
  const [t, setT] = useState(1);

  // Matrix A = [[1, 2], [2, 4]] has rank 1
  // Null space: x₂ = -0.5x₁, so null vector is [2, -1]ᵀ (or any scalar multiple)
  
  const A = [[1, 2], [2, 4]];
  
  // Null space basis
  const nullBasis = { x: 2, y: -1 };
  
  // Parameterized null space vector
  const nullVec = { x: t * nullBasis.x, y: t * nullBasis.y };
  
  // Verify Ax = 0
  const Ax = [
    A[0][0] * nullVec.x + A[0][1] * nullVec.y,
    A[1][0] * nullVec.x + A[1][1] * nullVec.y
  ];

  // Row space (orthogonal to null space)
  const rowBasis = { x: 1, y: 2 };

  const scale = 30;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 零空间探索</h3>
        <p className="text-sm text-slate-500">Null(A) = {'{'}x : Ax = 0{'}'} — 被矩阵"消灭"的向量</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              参数 t = {t.toFixed(1)}
            </div>
            <input type="range" min="-2" max="2" step="0.1" value={t}
              onChange={(e) => setT(parseFloat(e.target.value))}
              className="w-full accent-amber-500" />
            <div className="text-xs text-slate-500 mt-1">
              零空间中的向量: t × [2, -1]ᵀ
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">矩阵 A</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  {A.flat().map((val, i) => (
                    <div key={i} className="w-10 h-8 flex items-center justify-center bg-slate-100 rounded">
                      {val}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              秩 = 1（第二行 = 2 × 第一行）
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-600">零空间向量 x</div>
              <div className="font-mono text-lg font-bold text-amber-700">
                [{nullVec.x.toFixed(1)}, {nullVec.y.toFixed(1)}]ᵀ
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">Ax 结果</div>
              <div className="font-mono text-lg font-bold text-emerald-700">
                [{Ax[0].toFixed(1)}, {Ax[1].toFixed(1)}]ᵀ
              </div>
              <div className="text-xs text-emerald-500">= 0 ✓</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">验证计算</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-1">
              <div>A × x = [{A[0][0]}×{nullVec.x.toFixed(1)} + {A[0][1]}×{nullVec.y.toFixed(1)}, ...]</div>
              <div>     = [{(A[0][0] * nullVec.x).toFixed(1)} + {(A[0][1] * nullVec.y).toFixed(1)}, ...]</div>
              <div className="text-emerald-600 font-bold">     = [0, 0]ᵀ ✓</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正交关系</div>
            <div className="text-xs text-slate-600">
              <div>行空间基: [1, 2]</div>
              <div>零空间基: [2, -1]</div>
              <div className="mt-1 text-amber-600 font-bold">
                内积: 1×2 + 2×(-1) = 0 ⊥
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridNS" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridNS)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Null space line (through origin) */}
            <line x1={toScreen(-4, 2).x} y1={toScreen(-4, 2).y}
              x2={toScreen(4, -2).x} y2={toScreen(4, -2).y}
              stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />
            <text x={toScreen(3.5, -1.5).x + 5} y={toScreen(3.5, -1.5).y}
              fontSize="10" fill="#f59e0b">Null(A)</text>

            {/* Row space line (orthogonal) */}
            <line x1={toScreen(-2, -4).x} y1={toScreen(-2, -4).y}
              x2={toScreen(2, 4).x} y2={toScreen(2, 4).y}
              stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" />
            <text x={toScreen(1.5, 3.5).x + 5} y={toScreen(1.5, 3.5).y}
              fontSize="10" fill="#10b981">Row(A)</text>

            {/* Row space basis vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(rowBasis.x, rowBasis.y).x}
              y2={toScreen(rowBasis.x, rowBasis.y).y}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowNS1)" />

            {/* Current null space vector */}
            <line x1={cx} y1={cy}
              x2={toScreen(nullVec.x, nullVec.y).x}
              y2={toScreen(nullVec.x, nullVec.y).y}
              stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowNS2)" />
            <circle cx={toScreen(nullVec.x, nullVec.y).x} cy={toScreen(nullVec.x, nullVec.y).y}
              r="6" fill="#f59e0b" stroke="white" strokeWidth="2" />

            <defs>
              <marker id="arrowNS1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowNS2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Orthogonal symbol */}
            <rect x={cx + 5} y={cy - 15} width="10" height="10"
              fill="none" stroke="#64748b" strokeWidth="1" />

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* Labels */}
            <text x="270" y={cy - 5} fontSize="10" fill="#64748b">x₁</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">x₂</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            零空间与行空间正交
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何意义</strong>：零空间是被矩阵"压扁"的方向，这些向量被 A 映射到原点。
      </div>
    </div>
  );
}
