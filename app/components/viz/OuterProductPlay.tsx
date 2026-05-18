'use client';
import { useState } from 'react';

export default function OuterProductPlay() {
  const [a1, setA1] = useState(1);
  const [a2, setA2] = useState(2);
  const [b1, setB1] = useState(3);
  const [b2, setB2] = useState(4);

  // Outer product: a ⊗ b = a * bᵀ (n×1) * (1×m) = n×m matrix
  const result = [
    [a1 * b1, a1 * b2],
    [a2 * b1, a2 * b2]
  ];

  // Matrix properties
  const rank = (a1 === 0 && a2 === 0) || (b1 === 0 && b2 === 0) ? 0 : 1;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 张量积（外积）</h3>
        <p className="text-sm text-slate-500">a ⊗ b = a · bᵀ — 向量展开成矩阵</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-blue-600 mb-2">向量 a (2×1)</div>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-slate-500">a₁ = {a1}</span>
                  <input type="range" min="-3" max="3" step="1" value={a1}
                    onChange={(e) => setA1(parseInt(e.target.value))}
                    className="w-full accent-blue-500" />
                </div>
                <div>
                  <span className="text-xs text-slate-500">a₂ = {a2}</span>
                  <input type="range" min="-3" max="3" step="1" value={a2}
                    onChange={(e) => setA2(parseInt(e.target.value))}
                    className="w-full accent-blue-500" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-emerald-600 mb-2">向量 b (2×1)</div>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-slate-500">b₁ = {b1}</span>
                  <input type="range" min="-3" max="3" step="1" value={b1}
                    onChange={(e) => setB1(parseInt(e.target.value))}
                    className="w-full accent-emerald-500" />
                </div>
                <div>
                  <span className="text-xs text-slate-500">b₂ = {b2}</span>
                  <input type="range" min="-3" max="3" step="1" value={b2}
                    onChange={(e) => setB2(parseInt(e.target.value))}
                    className="w-full accent-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-700">张量积结果 (2×2 矩阵)</div>
            <div className="flex justify-center mt-2">
              <div className="border-l-2 border-r-2 border-purple-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono text-lg">
                  {result.flat().map((v, i) => (
                    <div key={i} className="w-12 h-10 flex items-center justify-center bg-white rounded font-bold text-purple-700">
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2">
              <div className="flex items-center gap-2">
                <span>[{a1}, {a2}]ᵀ</span>
                <span>×</span>
                <span>[{b1}, {b2}]</span>
                <span>=</span>
              </div>
              <div className="mt-1 text-purple-600">
                [[{a1}×{b1}, {a1}×{b2}], [{a2}×{b1}, {a2}×{b2}]]
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500">矩阵秩</div>
              <div className="text-xl font-bold text-slate-700">{rank}</div>
              <div className="text-xs text-slate-400">外积矩阵秩 ≤ 1</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-xs text-slate-500">维度</div>
              <div className="text-xl font-bold text-slate-700">2 × 2</div>
              <div className="text-xs text-slate-400">(n×1)(1×m) = n×m</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">应用场景</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• <strong>SVD</strong>：A = Σ σᵢuᵢvᵢᵀ（秩-1矩阵之和）</div>
              <div>• <strong>协方差矩阵</strong>：Σ = E[xxᵀ]</div>
              <div>• <strong>注意力机制</strong>：QKᵀ</div>
              <div>• <strong>神经网络</strong>：权重更新</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">几何可视化</div>
          <svg viewBox="0 0 280 300" className="w-full">
            <defs>
              <pattern id="gridOP" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="280" height="300" fill="url(#gridOP)" />

            {/* Column vector a */}
            <g transform="translate(30, 40)">
              <text x="20" y="-10" fontSize="11" fill="#3b82f6" fontWeight="600">a</text>
              <rect x="0" y="0" width="40" height="80" fill="#3b82f620" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="20" y="35" fontSize="14" fill="#3b82f6" textAnchor="middle" fontWeight="bold">{a1}</text>
              <text x="20" y="65" fontSize="14" fill="#3b82f6" textAnchor="middle" fontWeight="bold">{a2}</text>
            </g>

            {/* Multiplication symbol */}
            <text x="90" y="85" fontSize="24" fill="#8b5cf6">×</text>

            {/* Row vector bᵀ */}
            <g transform="translate(110, 55)">
              <text x="40" y="-15" fontSize="11" fill="#10b981" fontWeight="600">bᵀ</text>
              <rect x="0" y="0" width="80" height="40" fill="#10b98120" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="20" y="27" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">{b1}</text>
              <text x="60" y="27" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">{b2}</text>
            </g>

            {/* Equals */}
            <text x="210" y="85" fontSize="24" fill="#64748b">=</text>

            {/* Result matrix */}
            <g transform="translate(90, 140)">
              <text x="50" y="-15" fontSize="11" fill="#8b5cf6" fontWeight="600">a ⊗ b</text>
              <rect x="0" y="0" width="100" height="100" fill="#8b5cf620" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              {result.map((row, i) => 
                row.map((v, j) => (
                  <text key={`${i}-${j}`}
                    x={25 + j * 50} y={35 + i * 50}
                    fontSize="16" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
                    {v}
                  </text>
                ))
              )}
              
              {/* Show structure: each element is aᵢbⱼ */}
              <text x="50" y="120" fontSize="9" fill="#64748b" textAnchor="middle">
                每个元素 = aᵢ × bⱼ
              </text>
            </g>

            {/* Row/column highlighting */}
            <g transform="translate(90, 140)">
              {/* First row comes from a1 */}
              <line x1="-60" y1="25" x2="0" y2="25" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 2" />
              {/* Second row comes from a2 */}
              <line x1="-60" y1="75" x2="0" y2="75" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 2" />
              {/* First col comes from b1 */}
              <line x1="25" y1="-60" x2="25" y2="0" stroke="#10b981" strokeWidth="1" strokeDasharray="3 2" />
              {/* Second col comes from b2 */}
              <line x1="75" y1="-60" x2="75" y2="0" stroke="#10b981" strokeWidth="1" strokeDasharray="3 2" />
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心性质</strong>：外积生成秩-1矩阵，任何矩阵都可分解为秩-1矩阵的和（SVD）。
      </div>
    </div>
  );
}
