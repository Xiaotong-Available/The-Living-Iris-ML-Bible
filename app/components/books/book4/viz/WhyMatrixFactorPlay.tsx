'use client';
import { useState, useEffect } from 'react';

export default function WhyMatrixFactorPlay() {
  const [mode, setMode] = useState<'problem' | 'solution'>('problem');
  const [numSolves, setNumSolves] = useState(1);
  const [showLU, setShowLU] = useState(false);
  const [animStep, setAnimStep] = useState(0);

  // Example 3x3 matrix
  const A = [[2, 1, 1], [4, 3, 3], [8, 7, 9]];
  const L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]];
  const U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]];

  // Cost calculations
  const n = 3;
  const directCost = (2/3) * n * n * n; // O(n³) per solve
  const luDecompCost = (2/3) * n * n * n; // One-time LU
  const forwardBackCost = n * n; // O(n²) per solve
  
  const directTotal = directCost * numSolves;
  const luTotal = luDecompCost + forwardBackCost * numSolves;
  const savings = Math.max(0, ((directTotal - luTotal) / directTotal) * 100);

  useEffect(() => {
    if (mode === 'solution' && animStep < 3) {
      const timer = setTimeout(() => setAnimStep(s => s + 1), 800);
      return () => clearTimeout(timer);
    }
  }, [mode, animStep]);

  const resetDemo = () => {
    setAnimStep(0);
    setShowLU(false);
  };

  const MatrixDisplay = ({ m, highlight, label }: { m: number[][], highlight?: string, label: string }) => (
    <div className="text-center">
      <div className="text-xs text-slate-400 mb-1">{label}</div>
      <div className={`inline-block p-2 rounded-lg ${highlight || 'bg-slate-700'}`}>
        <div className="font-mono text-sm">
          {m.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.map((val, j) => (
                <span key={j} className="w-6 text-center">{val}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-rose-500/20 rounded-full text-rose-300 text-sm mb-2">
          🎮 为什么要分解矩阵？
        </div>
        <h3 className="text-xl font-bold">复杂问题 = 简单问题的组合</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => { setMode('problem'); resetDemo(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'problem' ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ❓ 问题
        </button>
        <button onClick={() => { setMode('solution'); resetDemo(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'solution' ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          💡 分解方案
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-4">
          {mode === 'problem' ? (
            <div className="space-y-4">
              <div className="text-amber-300 font-bold text-center">📝 场景：求解方程组</div>
              
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-center mb-3">需要求解 Ax = b</div>
                <div className="flex items-center justify-center gap-2">
                  <MatrixDisplay m={A} label="A" highlight="bg-blue-500/20" />
                  <span className="text-xl">×</span>
                  <div className="text-center">
                    <div className="text-xs text-slate-400 mb-1">x</div>
                    <div className="bg-amber-500/20 p-2 rounded-lg font-mono text-sm">
                      <div>x₁</div>
                      <div>x₂</div>
                      <div>x₃</div>
                    </div>
                  </div>
                  <span className="text-xl">=</span>
                  <div className="text-center">
                    <div className="text-xs text-slate-400 mb-1">b</div>
                    <div className="bg-emerald-500/20 p-2 rounded-lg font-mono text-sm">
                      <div>b₁</div>
                      <div>b₂</div>
                      <div>b₃</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-slate-300 mb-2">如果需要求解 <strong className="text-amber-400">{numSolves}</strong> 个不同的 b：</div>
                <input type="range" min="1" max="100" value={numSolves}
                  onChange={e => setNumSolves(Number(e.target.value))}
                  className="w-full accent-amber-500" />
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-red-500/20 rounded-lg p-3 text-center">
                  <div className="text-red-300 text-xs mb-1">直接求解成本</div>
                  <div className="text-2xl font-bold text-red-400">{directTotal.toFixed(0)}</div>
                  <div className="text-xs text-slate-400">O(n³) × {numSolves}</div>
                </div>
                <div className="bg-emerald-500/20 rounded-lg p-3 text-center">
                  <div className="text-emerald-300 text-xs mb-1">LU 分解成本</div>
                  <div className="text-2xl font-bold text-emerald-400">{luTotal.toFixed(0)}</div>
                  <div className="text-xs text-slate-400">O(n³) + O(n²)×{numSolves}</div>
                </div>
              </div>

              {numSolves > 1 && (
                <div className="text-center text-amber-300 font-bold">
                  节省 {savings.toFixed(0)}% 计算量！
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-amber-300 font-bold text-center">🔧 LU 分解：A = L × U</div>
              
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <MatrixDisplay m={A} label="A" highlight={animStep >= 1 ? 'bg-blue-500/20' : 'bg-slate-700'} />
                <span className="text-xl">=</span>
                <MatrixDisplay m={L} label="L (下三角)" highlight={animStep >= 2 ? 'bg-rose-500/20' : 'bg-slate-700'} />
                <span className="text-xl">×</span>
                <MatrixDisplay m={U} label="U (上三角)" highlight={animStep >= 3 ? 'bg-emerald-500/20' : 'bg-slate-700'} />
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 mt-4">
                <div className="text-sm text-slate-300 space-y-2">
                  <div className={`flex items-center gap-2 transition ${animStep >= 1 ? 'opacity-100' : 'opacity-30'}`}>
                    <span className="text-blue-400">1️⃣</span> 复杂矩阵 A
                  </div>
                  <div className={`flex items-center gap-2 transition ${animStep >= 2 ? 'opacity-100' : 'opacity-30'}`}>
                    <span className="text-rose-400">2️⃣</span> 分解为下三角 L（存储消元乘数）
                  </div>
                  <div className={`flex items-center gap-2 transition ${animStep >= 3 ? 'opacity-100' : 'opacity-30'}`}>
                    <span className="text-emerald-400">3️⃣</span> 和上三角 U（消元结果）
                  </div>
                </div>
              </div>

              {animStep >= 3 && (
                <div className="bg-amber-500/20 border border-amber-500/30 rounded-lg p-3 text-center">
                  <div className="font-bold text-amber-300 mb-1">求解变简单了！</div>
                  <div className="text-sm text-slate-300">
                    Ax = b → Ly = b（前代）→ Ux = y（回代）
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Explanation */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🤔 为什么要分解？</div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-2">
                <span className="text-rose-400">●</span>
                <span><strong>复用</strong>：分解一次，求解多次（不同的 b）</span>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-400">●</span>
                <span><strong>简化</strong>：三角矩阵求解超快（前代/回代）</span>
              </div>
              <div className="flex gap-2">
                <span className="text-blue-400">●</span>
                <span><strong>理解</strong>：揭示矩阵的内在结构</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">📊 分解方法对比</div>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-rose-500/10 rounded">
                <span className="text-sm">LU</span>
                <span className="text-xs text-slate-400">任意方阵</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-emerald-500/10 rounded">
                <span className="text-sm">Cholesky</span>
                <span className="text-xs text-slate-400">对称正定（更快）</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-blue-500/10 rounded">
                <span className="text-sm">QR</span>
                <span className="text-xs text-slate-400">数值稳定</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-purple-500/10 rounded">
                <span className="text-sm">SVD</span>
                <span className="text-xs text-slate-400">任意矩阵</span>
              </div>
            </div>
          </div>

          <div className="bg-rose-500/20 border border-rose-500/30 rounded-xl p-4">
            <div className="font-bold text-rose-300 mb-2">💡 核心思想</div>
            <p className="text-sm text-slate-300">
              矩阵分解 = 把复杂问题<strong>拆成简单的积木</strong><br/>
              就像 12 = 2 × 2 × 3，矩阵也能分解成简单因子！
            </p>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-rose-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔢</div>
          <div className="font-bold text-rose-300">LU 分解</div>
          <div className="text-xs text-slate-400">A = LU，高斯消元</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="font-bold text-emerald-300">复用效率</div>
          <div className="text-xs text-slate-400">分解一次，求解多次</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🧩</div>
          <div className="font-bold text-purple-300">结构揭示</div>
          <div className="text-xs text-slate-400">简单因子的乘积</div>
        </div>
      </div>
    </div>
  );
}
