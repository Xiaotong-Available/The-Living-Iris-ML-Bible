'use client';
import { useState } from 'react';

export default function GridTransformPlay() {
  const [a, setA] = useState(1.5);
  const [b, setB] = useState(0.5);
  const [c, setC] = useState(0.3);
  const [d, setD] = useState(1.2);

  // Matrix A = [[a, b], [c, d]]
  const det = a * d - b * c;

  const scale = 35;
  const cx = 150, cy = 150;

  const transform = (x: number, y: number) => ({
    x: a * x + b * y,
    y: c * x + d * y
  });

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate grid lines
  const gridLines = [];
  for (let i = -2; i <= 2; i++) {
    // Vertical lines
    gridLines.push({ x1: i, y1: -2, x2: i, y2: 2, type: 'v' });
    // Horizontal lines
    gridLines.push({ x1: -2, y1: i, x2: 2, y2: i, type: 'h' });
  }

  const presets = [
    { name: '单位', a: 1, b: 0, c: 0, d: 1 },
    { name: '缩放', a: 1.5, b: 0, c: 0, d: 1.5 },
    { name: '旋转', a: 0.7, b: -0.7, c: 0.7, d: 0.7 },
    { name: '剪切', a: 1, b: 0.5, c: 0, d: 1 },
    { name: '反射', a: -1, b: 0, c: 0, d: 1 },
  ];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵变换网格</h3>
        <p className="text-sm text-slate-500">矩阵 A 把方格变成平行四边形</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">预设变换</div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p, i) => (
                <button key={i}
                  onClick={() => { setA(p.a); setB(p.b); setC(p.c); setD(p.d); }}
                  className="px-3 py-1 text-xs rounded-lg bg-cyan-100 text-cyan-700 hover:bg-cyan-200 transition">
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">矩阵元素</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-slate-500 mb-1">a = {a.toFixed(1)}</div>
                <input type="range" min="-2" max="2" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">b = {b.toFixed(1)}</div>
                <input type="range" min="-2" max="2" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">c = {c.toFixed(1)}</div>
                <input type="range" min="-2" max="2" step="0.1" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">d = {d.toFixed(1)}</div>
                <input type="range" min="-2" max="2" step="0.1" value={d}
                  onChange={(e) => setD(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="flex justify-center gap-4 items-center">
              <div className="text-center">
                <div className="text-xs text-cyan-600">矩阵 A</div>
                <div className="font-mono text-sm bg-white rounded px-2 py-1 mt-1">
                  [{a.toFixed(1)}, {b.toFixed(1)}]<br/>
                  [{c.toFixed(1)}, {d.toFixed(1)}]
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-cyan-600">行列式</div>
                <div className={`text-xl font-bold ${det >= 0 ? 'text-cyan-700' : 'text-rose-600'}`}>
                  {det.toFixed(2)}
                </div>
                <div className="text-xs text-slate-500">
                  {det > 0 ? '保持方向' : det < 0 ? '反转方向' : '退化'}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何解释</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 网格线仍然平行（保持线性）</div>
              <div>• 原点不动（线性变换特性）</div>
              <div>• |det| = 面积缩放因子</div>
              <div>• det {'<'} 0: 镜像反转</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridGT" width="35" height="35" patternUnits="userSpaceOnUse">
                <path d="M 35 0 L 0 0 0 35" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridGT)" />

            {/* Original grid (faint) */}
            {gridLines.map((line, i) => (
              <line key={`orig-${i}`}
                x1={toScreen(line.x1, line.y1).x}
                y1={toScreen(line.x1, line.y1).y}
                x2={toScreen(line.x2, line.y2).x}
                y2={toScreen(line.x2, line.y2).y}
                stroke="#e2e8f0" strokeWidth="1" />
            ))}

            {/* Transformed grid */}
            {gridLines.map((line, i) => {
              const p1 = transform(line.x1, line.y1);
              const p2 = transform(line.x2, line.y2);
              return (
                <line key={`trans-${i}`}
                  x1={toScreen(p1.x, p1.y).x}
                  y1={toScreen(p1.x, p1.y).y}
                  x2={toScreen(p2.x, p2.y).x}
                  y2={toScreen(p2.x, p2.y).y}
                  stroke={line.type === 'v' ? '#06b6d4' : '#0ea5e9'}
                  strokeWidth="2" />
              );
            })}

            {/* Basis vectors after transform */}
            <line x1={cx} y1={cy}
              x2={toScreen(a, c).x} y2={toScreen(a, c).y}
              stroke="#ef4444" strokeWidth="4" markerEnd="url(#arrowGT1)" />
            <line x1={cx} y1={cy}
              x2={toScreen(b, d).x} y2={toScreen(b, d).y}
              stroke="#22c55e" strokeWidth="4" markerEnd="url(#arrowGT2)" />

            <defs>
              <marker id="arrowGT1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
              </marker>
              <marker id="arrowGT2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#22c55e" />
              </marker>
            </defs>

            {/* Labels */}
            <text x={toScreen(a, c).x + 8} y={toScreen(a, c).y}
              fontSize="12" fill="#ef4444" fontWeight="bold">Ae₁</text>
            <text x={toScreen(b, d).x + 8} y={toScreen(b, d).y}
              fontSize="12" fill="#22c55e" fontWeight="bold">Ae₂</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="5" fill="#374151" stroke="white" strokeWidth="2" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            红/绿箭头 = 标准基 e₁, e₂ 变换后的位置
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心洞察</strong>：矩阵 A 的列就是变换后的基向量，这决定了整个变换的几何效果。
      </div>
    </div>
  );
}
