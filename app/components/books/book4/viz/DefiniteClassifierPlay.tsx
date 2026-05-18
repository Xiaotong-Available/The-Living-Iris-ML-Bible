'use client';
import { useState } from 'react';

export default function DefiniteClassifierPlay() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0.5);
  const [c, setC] = useState(1);

  // Matrix A = [[a, b], [b, c]]
  // Eigenvalues: λ = (a+c ± sqrt((a-c)² + 4b²)) / 2
  const trace = a + c;
  const det = a * c - b * b;
  const disc = Math.sqrt(Math.max(0, (a - c) ** 2 + 4 * b * b));
  const lambda1 = (trace + disc) / 2;
  const lambda2 = (trace - disc) / 2;

  // Classification
  let classification = '';
  let classColor = '';
  let surfaceShape = '';
  
  if (lambda1 > 0.01 && lambda2 > 0.01) {
    classification = '正定 (Positive Definite)';
    classColor = '#10b981';
    surfaceShape = '碗形（开口向上）';
  } else if (lambda1 < -0.01 && lambda2 < -0.01) {
    classification = '负定 (Negative Definite)';
    classColor = '#ef4444';
    surfaceShape = '倒碗形（开口向下）';
  } else if (lambda1 >= -0.01 && lambda1 <= 0.01 || lambda2 >= -0.01 && lambda2 <= 0.01) {
    if (lambda1 >= 0 && lambda2 >= 0) {
      classification = '半正定 (Positive Semi-definite)';
      classColor = '#3b82f6';
      surfaceShape = '槽形（有平坦方向）';
    } else if (lambda1 <= 0 && lambda2 <= 0) {
      classification = '半负定 (Negative Semi-definite)';
      classColor = '#8b5cf6';
      surfaceShape = '倒槽形';
    } else {
      classification = '不定 (Indefinite)';
      classColor = '#f59e0b';
      surfaceShape = '鞍形';
    }
  } else {
    classification = '不定 (Indefinite)';
    classColor = '#f59e0b';
    surfaceShape = '鞍形';
  }

  // Sylvester's criterion
  const sylvester1 = a; // First leading principal minor
  const sylvester2 = det; // Second leading principal minor

  const scale = 60;
  const cx = 150, cy = 150;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 正定性判别器</h3>
        <p className="text-sm text-slate-500">xᵀAx 的符号由特征值决定</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵参数</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">a = {a.toFixed(1)}</span>
                <input type="range" min="-3" max="3" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">b = {b.toFixed(1)}</span>
                <input type="range" min="-2" max="2" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">c = {c.toFixed(1)}</span>
                <input type="range" min="-3" max="3" step="0.1" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">对称矩阵 A</div>
            <div className="flex justify-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  <div className="w-12 h-10 flex items-center justify-center bg-emerald-100 rounded">{a.toFixed(1)}</div>
                  <div className="w-12 h-10 flex items-center justify-center bg-emerald-50 rounded">{b.toFixed(1)}</div>
                  <div className="w-12 h-10 flex items-center justify-center bg-emerald-50 rounded">{b.toFixed(1)}</div>
                  <div className="w-12 h-10 flex items-center justify-center bg-emerald-100 rounded">{c.toFixed(1)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`rounded-lg p-3 ${lambda1 > 0.01 ? 'bg-emerald-50' : lambda1 < -0.01 ? 'bg-rose-50' : 'bg-slate-100'}`}>
              <div className="text-xs text-slate-500">λ₁</div>
              <div className={`text-xl font-bold ${lambda1 > 0.01 ? 'text-emerald-600' : lambda1 < -0.01 ? 'text-rose-600' : 'text-slate-500'}`}>
                {lambda1.toFixed(3)}
              </div>
            </div>
            <div className={`rounded-lg p-3 ${lambda2 > 0.01 ? 'bg-emerald-50' : lambda2 < -0.01 ? 'bg-rose-50' : 'bg-slate-100'}`}>
              <div className="text-xs text-slate-500">λ₂</div>
              <div className={`text-xl font-bold ${lambda2 > 0.01 ? 'text-emerald-600' : lambda2 < -0.01 ? 'text-rose-600' : 'text-slate-500'}`}>
                {lambda2.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: classColor + '20', borderLeft: `4px solid ${classColor}` }}>
            <div className="text-lg font-bold" style={{ color: classColor }}>{classification}</div>
            <div className="text-sm text-slate-600 mt-1">曲面形状: {surfaceShape}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Sylvester 判据</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-2 rounded ${sylvester1 > 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                <span className="text-slate-500">Δ₁ = a = </span>
                <span className={sylvester1 > 0 ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>{sylvester1.toFixed(2)}</span>
              </div>
              <div className={`p-2 rounded ${sylvester2 > 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                <span className="text-slate-500">Δ₂ = det = </span>
                <span className={sylvester2 > 0 ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>{sylvester2.toFixed(2)}</span>
              </div>
            </div>
            <div className="text-xs text-slate-500 mt-2">
              正定: Δ₁ {'>'} 0 且 Δ₂ {'>'} 0
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridDC" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridDC)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves based on definiteness */}
            {lambda1 * lambda2 > 0.01 && (
              // Elliptic contours (positive or negative definite)
              [0.5, 1, 2, 3].map((level, i) => {
                const angle = b !== 0 ? Math.atan2(lambda1 - a, b) : 0;
                const rx = Math.sqrt(level / Math.abs(lambda1)) * scale;
                const ry = Math.sqrt(level / Math.abs(lambda2)) * scale;
                return (
                  <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry}
                    fill="none" stroke={classColor} strokeWidth="1.5" opacity={0.3 + i * 0.15}
                    transform={`rotate(${-angle * 180 / Math.PI} ${cx} ${cy})`} />
                );
              })
            )}

            {lambda1 * lambda2 < -0.01 && (
              // Hyperbolic contours (indefinite - saddle)
              <>
                <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
                  stroke={classColor} strokeWidth="1" strokeDasharray="4 2" />
                <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
                  stroke={classColor} strokeWidth="1" strokeDasharray="4 2" />
                <path d={`M ${cx + 30} ${cy - 80} Q ${cx + 20} ${cy} ${cx + 30} ${cy + 80}`}
                  fill="none" stroke={classColor} strokeWidth="2" />
                <path d={`M ${cx - 30} ${cy - 80} Q ${cx - 20} ${cy} ${cx - 30} ${cy + 80}`}
                  fill="none" stroke={classColor} strokeWidth="2" />
              </>
            )}

            {/* Eigenvector directions */}
            {Math.abs(b) > 0.01 && (
              <>
                {/* First eigenvector */}
                <line x1={cx - 100 * Math.cos(Math.atan2(lambda1 - a, b))}
                  y1={cy + 100 * Math.sin(Math.atan2(lambda1 - a, b))}
                  x2={cx + 100 * Math.cos(Math.atan2(lambda1 - a, b))}
                  y2={cy - 100 * Math.sin(Math.atan2(lambda1 - a, b))}
                  stroke="#ef4444" strokeWidth="2" opacity="0.6" />
              </>
            )}

            <circle cx={cx} cy={cy} r="5" fill={classColor} stroke="white" strokeWidth="2" />

            {/* Labels */}
            <text x={cx + 5} y={cy - 10} fontSize="10" fill={classColor}>
              {classification.includes('正定') ? '极小点' : classification.includes('负定') ? '极大点' : '鞍点'}
            </text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            等高线形状反映正定性
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>判定规则</strong>：λ全正=正定，λ全负=负定，λ异号=不定，含λ=0=半定。
      </div>
    </div>
  );
}
