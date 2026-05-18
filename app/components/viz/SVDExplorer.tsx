'use client';
import { useState } from 'react';

export default function SVDExplorer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [c, setC] = useState(0);
  const [d, setD] = useState(2);

  const A = [[a, b], [c, d]];

  // Compute SVD for 2x2 matrix
  // A^T A eigenvalues give σ²
  const ATA = [
    [a*a + c*c, a*b + c*d],
    [a*b + c*d, b*b + d*d]
  ];
  
  const trace = ATA[0][0] + ATA[1][1];
  const det = ATA[0][0] * ATA[1][1] - ATA[0][1] * ATA[1][0];
  const disc = Math.sqrt(Math.max(0, trace * trace - 4 * det));
  
  const sigma1Sq = (trace + disc) / 2;
  const sigma2Sq = (trace - disc) / 2;
  const sigma1 = Math.sqrt(Math.max(0, sigma1Sq));
  const sigma2 = Math.sqrt(Math.max(0, sigma2Sq));

  // V eigenvectors of A^T A
  const getV = () => {
    if (Math.abs(ATA[0][1]) < 0.001 && Math.abs(ATA[0][0] - sigma1Sq) < 0.001) {
      return { v1: { x: 1, y: 0 }, v2: { x: 0, y: 1 } };
    }
    const v1x = ATA[0][1];
    const v1y = sigma1Sq - ATA[0][0];
    const len1 = Math.sqrt(v1x * v1x + v1y * v1y);
    const v1 = len1 > 0 ? { x: v1x / len1, y: v1y / len1 } : { x: 1, y: 0 };
    
    const v2 = { x: -v1.y, y: v1.x }; // Orthogonal
    return { v1, v2 };
  };

  const { v1, v2 } = getV();

  // U = AV / σ
  const u1 = sigma1 > 0.01 ? {
    x: (a * v1.x + b * v1.y) / sigma1,
    y: (c * v1.x + d * v1.y) / sigma1
  } : { x: 1, y: 0 };
  
  const u2 = sigma2 > 0.01 ? {
    x: (a * v2.x + b * v2.y) / sigma2,
    y: (c * v2.x + d * v2.y) / sigma2
  } : { x: -u1.y, y: u1.x };

  // Transform unit circle
  const circlePoints: { x: number; y: number }[] = [];
  const transformedPoints: { x: number; y: number }[] = [];
  for (let t = 0; t <= 2 * Math.PI + 0.1; t += 0.1) {
    const x = Math.cos(t), y = Math.sin(t);
    circlePoints.push({ x, y });
    transformedPoints.push({
      x: a * x + b * y,
      y: c * x + d * y
    });
  }

  const scale = 35;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const presets = [
    { name: '对称', m: [3, 1, 1, 2] },
    { name: '非对称', m: [3, 1, 0, 2] },
    { name: '旋转', m: [0.7, -0.7, 0.7, 0.7] },
    { name: '秩1', m: [2, 1, 4, 2] }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 几何探索器</h3>
        <p className="text-sm text-slate-500">A = U Σ V^T，输入方向 → 缩放 → 输出方向</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵 A（可编辑）</div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" step="0.5" value={a} onChange={(e) => setA(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-purple-200 rounded-lg" />
              <input type="number" step="0.5" value={b} onChange={(e) => setB(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-purple-200 rounded-lg" />
              <input type="number" step="0.5" value={c} onChange={(e) => setC(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-purple-200 rounded-lg" />
              <input type="number" step="0.5" value={d} onChange={(e) => setD(parseFloat(e.target.value) || 0)}
                className="h-12 text-center font-mono border-2 border-purple-200 rounded-lg" />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {presets.map((p, i) => (
                <button key={i} onClick={() => { setA(p.m[0]); setB(p.m[1]); setC(p.m[2]); setD(p.m[3]); }}
                  className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Singular values */}
          <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90 mb-2">奇异值</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/20 rounded p-2 text-center">
                <div className="text-xs opacity-80">σ1</div>
                <div className="text-2xl font-bold">{sigma1.toFixed(2)}</div>
              </div>
              <div className="bg-white/20 rounded p-2 text-center">
                <div className="text-xs opacity-80">σ2</div>
                <div className="text-2xl font-bold">{sigma2.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">秩 rank(A) = </span>
                <span className="font-bold">{(sigma1 > 0.01 ? 1 : 0) + (sigma2 > 0.01 ? 1 : 0)}</span>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">Frobenius = </span>
                <span className="font-bold">{Math.sqrt(sigma1*sigma1 + sigma2*sigma2).toFixed(2)}</span>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">条件数 = </span>
                <span className="font-bold">{sigma2 > 0.01 ? (sigma1/sigma2).toFixed(1) : '∞'}</span>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <span className="text-slate-500">能量比 = </span>
                <span className="font-bold">{((sigma1*sigma1)/(sigma1*sigma1+sigma2*sigma2)*100).toFixed(0)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridSVD" width="35" height="35" patternUnits="userSpaceOnUse">
                <path d="M 35 0 L 0 0 0 35" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridSVD)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Unit circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Transformed ellipse */}
            <path
              d={`M ${transformedPoints.map(p => `${toScreen(p.x, p.y).x} ${toScreen(p.x, p.y).y}`).join(' L ')}`}
              fill="#a855f720"
              stroke="#a855f7"
              strokeWidth="2"
            />

            {/* V vectors (input directions) */}
            <line x1={toScreen(-v1.x * 1.5, -v1.y * 1.5).x} y1={toScreen(-v1.x * 1.5, -v1.y * 1.5).y}
              x2={toScreen(v1.x * 1.5, v1.y * 1.5).x} y2={toScreen(v1.x * 1.5, v1.y * 1.5).y}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" opacity="0.5" />
            <line x1={cx} y1={cy} x2={toScreen(v1.x, v1.y).x} y2={toScreen(v1.x, v1.y).y}
              stroke="#3b82f6" strokeWidth="2" />
            <text x={toScreen(v1.x * 1.2, v1.y * 1.2).x} y={toScreen(v1.x * 1.2, v1.y * 1.2).y}
              fontSize="10" fill="#3b82f6">v1</text>

            {/* U vectors (output directions) - scaled by sigma */}
            <line x1={cx} y1={cy} x2={toScreen(u1.x * sigma1, u1.y * sigma1).x} y2={toScreen(u1.x * sigma1, u1.y * sigma1).y}
              stroke="#ef4444" strokeWidth="3" />
            <circle cx={toScreen(u1.x * sigma1, u1.y * sigma1).x} cy={toScreen(u1.x * sigma1, u1.y * sigma1).y} r="4" fill="#ef4444" />
            <text x={toScreen(u1.x * sigma1 * 1.1, u1.y * sigma1 * 1.1).x + 5} y={toScreen(u1.x * sigma1 * 1.1, u1.y * sigma1 * 1.1).y}
              fontSize="10" fill="#ef4444">σ1·u1</text>

            {sigma2 > 0.1 && (
              <>
                <line x1={cx} y1={cy} x2={toScreen(u2.x * sigma2, u2.y * sigma2).x} y2={toScreen(u2.x * sigma2, u2.y * sigma2).y}
                  stroke="#10b981" strokeWidth="3" />
                <circle cx={toScreen(u2.x * sigma2, u2.y * sigma2).x} cy={toScreen(u2.x * sigma2, u2.y * sigma2).y} r="4" fill="#10b981" />
                <text x={toScreen(u2.x * sigma2 * 1.1, u2.y * sigma2 * 1.1).x + 5} y={toScreen(u2.x * sigma2 * 1.1, u2.y * sigma2 * 1.1).y}
                  fontSize="10" fill="#10b981">σ2·u2</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            蓝色=输入方向V，红/绿=输出方向U（长度=奇异值）
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>SVD 几何</strong>：单位圆上的点经过 A 变换后成为椭圆。
        椭圆的主轴方向是 U，主轴长度是奇异值 σ，原单位圆上对应的方向是 V。
      </div>
    </div>
  );
}
