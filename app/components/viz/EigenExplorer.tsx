'use client';
import { useState } from 'react';

export default function EigenExplorer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [c, setC] = useState(1);
  const [d, setD] = useState(2);

  const A = [[a, b], [c, d]];

  // Eigenvalues: λ = (trace ± sqrt(trace² - 4*det)) / 2
  const trace = a + d;
  const det = a * d - b * c;
  const discriminant = trace * trace - 4 * det;

  let lambda1: number, lambda2: number;
  let isReal = discriminant >= 0;

  if (isReal) {
    lambda1 = (trace + Math.sqrt(discriminant)) / 2;
    lambda2 = (trace - Math.sqrt(discriminant)) / 2;
  } else {
    lambda1 = trace / 2;
    lambda2 = trace / 2;
  }

  // Eigenvectors for 2x2
  const getEigenvector = (lambda: number) => {
    if (Math.abs(a - lambda) > 0.001 || Math.abs(b) > 0.001) {
      const v = { x: b, y: lambda - a };
      const len = Math.sqrt(v.x * v.x + v.y * v.y);
      return len > 0 ? { x: v.x / len, y: v.y / len } : { x: 1, y: 0 };
    } else {
      const v = { x: lambda - d, y: c };
      const len = Math.sqrt(v.x * v.x + v.y * v.y);
      return len > 0 ? { x: v.x / len, y: v.y / len } : { x: 0, y: 1 };
    }
  };

  const v1 = isReal ? getEigenvector(lambda1) : { x: 1, y: 0 };
  const v2 = isReal ? getEigenvector(lambda2) : { x: 0, y: 1 };

  // Transform unit circle to ellipse
  const ellipsePoints: { x: number; y: number }[] = [];
  for (let t = 0; t <= 2 * Math.PI + 0.1; t += 0.1) {
    const x = Math.cos(t);
    const y = Math.sin(t);
    ellipsePoints.push({
      x: a * x + b * y,
      y: c * x + d * y
    });
  }

  const scale = 30;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const presets = [
    { name: '对称', m: [3, 1, 1, 2] },
    { name: '旋转', m: [0, -1, 1, 0] },
    { name: '缩放', m: [2, 0, 0, 3] },
    { name: '剪切', m: [1, 1, 0, 1] }
  ];

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 特征值特征向量探索器</h3>
        <p className="text-sm text-slate-500">Av = λv，特征向量方向不变，只被缩放</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵 A</div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" step="0.5" value={a}
                onChange={(e) => setA(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
              <input type="number" step="0.5" value={b}
                onChange={(e) => setB(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
              <input type="number" step="0.5" value={c}
                onChange={(e) => setC(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
              <input type="number" step="0.5" value={d}
                onChange={(e) => setD(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-violet-200 rounded-lg" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">预设矩阵</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i} onClick={() => { setA(p.m[0]); setB(p.m[1]); setC(p.m[2]); setD(p.m[3]); }}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 rounded-full transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Eigenvalues */}
          <div className={`rounded-lg p-4 ${isReal ? 'bg-violet-100' : 'bg-amber-100'}`}>
            <div className={`text-sm font-medium mb-2 ${isReal ? 'text-violet-700' : 'text-amber-700'}`}>
              特征值 {isReal ? '(实数)' : '(复数)'}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/50 rounded p-2 text-center">
                <div className="text-xs text-slate-500">λ1</div>
                <div className="text-lg font-bold text-rose-600">{lambda1.toFixed(2)}</div>
              </div>
              <div className="bg-white/50 rounded p-2 text-center">
                <div className="text-xs text-slate-500">λ2</div>
                <div className="text-lg font-bold text-blue-600">{lambda2.toFixed(2)}</div>
              </div>
            </div>
            {!isReal && (
              <div className="text-xs text-amber-600 mt-2">
                复数特征值：{(trace/2).toFixed(2)} ± {Math.sqrt(-discriminant/4).toFixed(2)}i
              </div>
            )}
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">tr(A) = </span>
                <span className="font-bold">{trace.toFixed(2)}</span>
                <span className="text-slate-400"> = λ1+λ2</span>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">det(A) = </span>
                <span className="font-bold">{det.toFixed(2)}</span>
                <span className="text-slate-400"> = λ1·λ2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridEE" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridEE)" />

            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Transformed ellipse */}
            <path
              d={`M ${ellipsePoints.map(p => `${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`).join(' L ')}`}
              fill="#8b5cf620"
              stroke="#8b5cf6"
              strokeWidth="2"
            />

            {/* Eigenvectors */}
            {isReal && (
              <>
                <line x1={toScreen(-v1.x * 3, -v1.y * 3).x} y1={toScreen(-v1.x * 3, -v1.y * 3).y}
                  x2={toScreen(v1.x * 3, v1.y * 3).x} y2={toScreen(v1.x * 3, v1.y * 3).y}
                  stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
                <line x1={cx} y1={cy} x2={toScreen(v1.x * 2, v1.y * 2).x} y2={toScreen(v1.x * 2, v1.y * 2).y}
                  stroke="#ef4444" strokeWidth="3" />
                <circle cx={toScreen(v1.x * 2, v1.y * 2).x} cy={toScreen(v1.x * 2, v1.y * 2).y} r="5" fill="#ef4444" />
                <text x={toScreen(v1.x * 2.3, v1.y * 2.3).x} y={toScreen(v1.x * 2.3, v1.y * 2.3).y}
                  fontSize="12" fill="#ef4444" fontWeight="600">v1</text>

                <line x1={toScreen(-v2.x * 3, -v2.y * 3).x} y1={toScreen(-v2.x * 3, -v2.y * 3).y}
                  x2={toScreen(v2.x * 3, v2.y * 3).x} y2={toScreen(v2.x * 3, v2.y * 3).y}
                  stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" />
                <line x1={cx} y1={cy} x2={toScreen(v2.x * 2, v2.y * 2).x} y2={toScreen(v2.x * 2, v2.y * 2).y}
                  stroke="#3b82f6" strokeWidth="3" />
                <circle cx={toScreen(v2.x * 2, v2.y * 2).x} cy={toScreen(v2.x * 2, v2.y * 2).y} r="5" fill="#3b82f6" />
                <text x={toScreen(v2.x * 2.3, v2.y * 2.3).x} y={toScreen(v2.x * 2.3, v2.y * 2.3).y}
                  fontSize="12" fill="#3b82f6" fontWeight="600">v2</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            <g transform="translate(260, 20)">
              <rect width="90" height="55" fill="white" fillOpacity="0.95" rx="5" stroke="#e2e8f0" />
              <circle cx="12" cy="15" r="4" fill="#ef4444" />
              <text x="22" y="18" fontSize="10" fill="#64748b">v1 (λ={lambda1.toFixed(1)})</text>
              <circle cx="12" cy="35" r="4" fill="#3b82f6" />
              <text x="22" y="38" fontSize="10" fill="#64748b">v2 (λ={lambda2.toFixed(1)})</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何理解</strong>：特征向量是矩阵变换的"主轴方向"，沿这些方向只有缩放没有旋转。
        单位圆变换后成为椭圆，椭圆的主轴就是特征向量方向。
      </div>
    </div>
  );
}
