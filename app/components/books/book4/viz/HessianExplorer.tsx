'use client';
import { useState } from 'react';

export default function HessianExplorer() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0);
  const [c, setC] = useState(2);

  // Hessian H = [[a, b], [b, c]] (symmetric)
  const H = [[a, b], [b, c]];

  // Eigenvalues for classification
  const trace = a + c;
  const det = a * c - b * b;
  const disc = Math.sqrt(Math.max(0, trace * trace - 4 * det));
  const lambda1 = (trace + disc) / 2;
  const lambda2 = (trace - disc) / 2;

  // Classification
  let classification = '';
  let classColor = '';
  if (lambda1 > 0 && lambda2 > 0) {
    classification = '正定 → 极小值点';
    classColor = 'emerald';
  } else if (lambda1 < 0 && lambda2 < 0) {
    classification = '负定 → 极大值点';
    classColor = 'blue';
  } else if (lambda1 * lambda2 < 0) {
    classification = '不定 → 鞍点';
    classColor = 'amber';
  } else {
    classification = '半定 → 需进一步判断';
    classColor = 'slate';
  }

  // Generate quadratic form contours: x^T H x = c
  const generateContour = (level: number) => {
    const points: string[] = [];
    for (let t = 0; t <= 2 * Math.PI + 0.1; t += 0.1) {
      const x = Math.cos(t);
      const y = Math.sin(t);
      const val = a * x * x + 2 * b * x * y + c * y * y;
      if (val > 0) {
        const scale = Math.sqrt(level / val) * 50;
        points.push(`${150 + x * scale},${150 - y * scale}`);
      }
    }
    return points.length > 2 ? `M ${points.join(' L ')} Z` : '';
  };

  const cellSize = 50;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Hessian 矩阵探索器</h3>
        <p className="text-sm text-slate-500">二阶导数矩阵决定极值点类型</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Hessian input */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">Hessian 矩阵 H（对称）</div>
            <div className="flex justify-center gap-2">
              <div className="space-y-2">
                <input type="number" step="0.5" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value) || 0)}
                  className="w-16 h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
                <input type="number" step="0.5" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value) || 0)}
                  className="w-16 h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
              </div>
              <div className="space-y-2">
                <input type="number" step="0.5" value={b} disabled
                  className="w-16 h-12 text-center font-mono border-2 border-slate-100 rounded-lg bg-slate-50" />
                <input type="number" step="0.5" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value) || 0)}
                  className="w-16 h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
              </div>
            </div>
          </div>

          {/* Eigenvalues */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特征值</div>
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-lg p-2 text-center ${lambda1 > 0 ? 'bg-emerald-50' : lambda1 < 0 ? 'bg-rose-50' : 'bg-slate-50'}`}>
                <div className="text-xs text-slate-500">λ1</div>
                <div className={`text-lg font-bold ${lambda1 > 0 ? 'text-emerald-600' : lambda1 < 0 ? 'text-rose-600' : 'text-slate-600'}`}>
                  {lambda1.toFixed(2)}
                </div>
              </div>
              <div className={`rounded-lg p-2 text-center ${lambda2 > 0 ? 'bg-emerald-50' : lambda2 < 0 ? 'bg-rose-50' : 'bg-slate-50'}`}>
                <div className="text-xs text-slate-500">λ2</div>
                <div className={`text-lg font-bold ${lambda2 > 0 ? 'text-emerald-600' : lambda2 < 0 ? 'text-rose-600' : 'text-slate-600'}`}>
                  {lambda2.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Classification */}
          <div className={`rounded-lg p-4 bg-${classColor}-100`}>
            <div className={`text-lg font-bold text-${classColor}-700`}>{classification}</div>
            <div className={`text-xs text-${classColor}-600 mt-1`}>
              {lambda1 > 0 && lambda2 > 0 && '所有方向曲率为正，碗形向上'}
              {lambda1 < 0 && lambda2 < 0 && '所有方向曲率为负，碗形向下'}
              {lambda1 * lambda2 < 0 && '不同方向曲率异号，马鞍形'}
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">预设</div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => { setA(2); setB(0); setC(2); }}
                className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 rounded-full">极小值</button>
              <button onClick={() => { setA(-2); setB(0); setC(-2); }}
                className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">极大值</button>
              <button onClick={() => { setA(2); setB(0); setC(-2); }}
                className="px-3 py-1 text-xs bg-amber-100 text-amber-700 rounded-full">鞍点</button>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">二次型等值线 xᵀHx = c</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridHE" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridHE)" />

            <line x1="20" y1="150" x2="280" y2="150" stroke="#94a3b8" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Contours */}
            {[0.5, 1, 2, 4].map((level, i) => {
              const path = generateContour(level);
              if (!path) return null;
              return (
                <path key={i} d={path}
                  fill="none" stroke="#8b5cf6" strokeWidth="1.5"
                  opacity={0.3 + i * 0.2} />
              );
            })}

            {/* Origin */}
            <circle cx="150" cy="150" r="6" fill={
              lambda1 > 0 && lambda2 > 0 ? '#10b981' :
              lambda1 < 0 && lambda2 < 0 ? '#3b82f6' :
              '#f59e0b'
            } stroke="white" strokeWidth="2" />

            {/* Label */}
            <text x="150" y="280" fontSize="10" fill="#64748b" textAnchor="middle">
              {classification}
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>二阶条件</strong>：梯度为零时，Hessian 正定→极小，负定→极大，不定→鞍点。
        这是优化中判断临界点类型的关键。
      </div>
    </div>
  );
}
