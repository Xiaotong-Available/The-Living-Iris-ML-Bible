'use client';
import { useState } from 'react';

export default function SylvesterCriterionPlay() {
  const [a11, setA11] = useState(3);
  const [a12, setA12] = useState(1);
  const [a22, setA22] = useState(2);

  // 2x2 symmetric matrix
  // Leading principal minors: Δ₁ = a11, Δ₂ = a11*a22 - a12²
  const delta1 = a11;
  const delta2 = a11 * a22 - a12 * a12;

  // Classification based on Sylvester's criterion
  let classification = '';
  let classColor = '';
  
  if (delta1 > 0.01 && delta2 > 0.01) {
    classification = '正定';
    classColor = '#10b981';
  } else if (delta1 < -0.01 && delta2 > 0.01) {
    classification = '负定';
    classColor = '#ef4444';
  } else if (Math.abs(delta1) < 0.01 || Math.abs(delta2) < 0.01) {
    classification = '半定（需进一步分析）';
    classColor = '#6366f1';
  } else {
    classification = '不定';
    classColor = '#f59e0b';
  }

  // For 3x3 demonstration
  const [show3x3, setShow3x3] = useState(false);

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Sylvester 判据</h3>
        <p className="text-sm text-slate-500">用顺序主子式判断正定性</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵元素</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">a₁₁ = {a11.toFixed(1)}</span>
                <input type="range" min="-3" max="5" step="0.1" value={a11}
                  onChange={(e) => setA11(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">a₁₂ = {a12.toFixed(1)}</span>
                <input type="range" min="-3" max="3" step="0.1" value={a12}
                  onChange={(e) => setA12(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-12">a₂₂ = {a22.toFixed(1)}</span>
                <input type="range" min="-3" max="5" step="0.1" value={a22}
                  onChange={(e) => setA22(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">对称矩阵 A</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono text-sm">
                  <div className="w-14 h-10 flex items-center justify-center bg-violet-100 rounded border-2 border-violet-300">{a11.toFixed(1)}</div>
                  <div className="w-14 h-10 flex items-center justify-center bg-violet-50 rounded">{a12.toFixed(1)}</div>
                  <div className="w-14 h-10 flex items-center justify-center bg-violet-50 rounded">{a12.toFixed(1)}</div>
                  <div className="w-14 h-10 flex items-center justify-center bg-violet-100 rounded">{a22.toFixed(1)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">顺序主子式</div>
            <div className="space-y-3">
              <div className={`p-3 rounded-lg flex items-center justify-between ${delta1 > 0.01 ? 'bg-emerald-50' : delta1 < -0.01 ? 'bg-rose-50' : 'bg-slate-100'}`}>
                <div>
                  <div className="text-xs text-slate-500">Δ₁ = a₁₁</div>
                  <div className="text-xs text-slate-400">1×1 左上角</div>
                </div>
                <div className={`text-2xl font-bold ${delta1 > 0.01 ? 'text-emerald-600' : delta1 < -0.01 ? 'text-rose-600' : 'text-slate-500'}`}>
                  {delta1.toFixed(2)}
                </div>
                <div className={`text-lg ${delta1 > 0.01 ? 'text-emerald-600' : delta1 < -0.01 ? 'text-rose-600' : 'text-slate-400'}`}>
                  {delta1 > 0.01 ? '✓' : delta1 < -0.01 ? '✗' : '○'}
                </div>
              </div>
              
              <div className={`p-3 rounded-lg flex items-center justify-between ${delta2 > 0.01 ? 'bg-emerald-50' : delta2 < -0.01 ? 'bg-rose-50' : 'bg-slate-100'}`}>
                <div>
                  <div className="text-xs text-slate-500">Δ₂ = det(A)</div>
                  <div className="text-xs text-slate-400">2×2 完整矩阵</div>
                </div>
                <div className={`text-2xl font-bold ${delta2 > 0.01 ? 'text-emerald-600' : delta2 < -0.01 ? 'text-rose-600' : 'text-slate-500'}`}>
                  {delta2.toFixed(2)}
                </div>
                <div className={`text-lg ${delta2 > 0.01 ? 'text-emerald-600' : delta2 < -0.01 ? 'text-rose-600' : 'text-slate-400'}`}>
                  {delta2 > 0.01 ? '✓' : delta2 < -0.01 ? '✗' : '○'}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: classColor + '20', borderLeft: `4px solid ${classColor}` }}>
            <div className="text-lg font-bold" style={{ color: classColor }}>{classification}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">Sylvester 判据规则</div>
            <div className="space-y-2 text-xs">
              <div className={`p-2 rounded flex items-center gap-2 ${classification === '正定' ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-slate-50'}`}>
                <span className="text-emerald-600 font-bold">正定</span>
                <span className="text-slate-600">⟺ 所有 Δₖ {'>'} 0</span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${classification === '负定' ? 'bg-rose-100 ring-2 ring-rose-400' : 'bg-slate-50'}`}>
                <span className="text-rose-600 font-bold">负定</span>
                <span className="text-slate-600">⟺ Δₖ 交替变号，Δ₁ {'<'} 0</span>
              </div>
              <div className={`p-2 rounded flex items-center gap-2 ${classification === '不定' ? 'bg-amber-100 ring-2 ring-amber-400' : 'bg-slate-50'}`}>
                <span className="text-amber-600 font-bold">不定</span>
                <span className="text-slate-600">⟺ 以上都不满足</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-3 space-y-1">
              <div>Δ₁ = {a11.toFixed(1)}</div>
              <div>Δ₂ = {a11.toFixed(1)} × {a22.toFixed(1)} - {a12.toFixed(1)}²</div>
              <div>   = {(a11 * a22).toFixed(2)} - {(a12 * a12).toFixed(2)}</div>
              <div className="text-violet-600 font-bold">   = {delta2.toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">n×n 矩阵的推广</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• Δ₁ = a₁₁</div>
              <div>• Δ₂ = det(A[1:2, 1:2])</div>
              <div>• Δ₃ = det(A[1:3, 1:3])</div>
              <div>• ⋮</div>
              <div>• Δₙ = det(A)</div>
            </div>
          </div>

          <div className="bg-violet-50 rounded-lg p-3">
            <div className="text-sm font-medium text-violet-700">优势</div>
            <div className="text-xs text-violet-600 mt-1">
              无需计算特征值，只需计算 n 个行列式
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>Sylvester 定理</strong>：对称矩阵正定 ⟺ 所有顺序主子式为正。这是判断正定性的高效方法。
      </div>
    </div>
  );
}
