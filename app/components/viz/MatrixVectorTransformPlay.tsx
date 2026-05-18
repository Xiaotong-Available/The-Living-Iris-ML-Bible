'use client';
import { useState } from 'react';

export default function MatrixVectorTransformPlay() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0.5);
  const [c, setC] = useState(-0.5);
  const [d, setD] = useState(1);
  const [vx, setVx] = useState(2);
  const [vy, setVy] = useState(1);

  // y = Ax
  const outX = a * vx + c * vy;
  const outY = b * vx + d * vy;

  const scale = 40;
  const cx = 200, cy = 150;

  // Where basis vectors go
  const e1x = a, e1y = b;
  const e2x = c, e2y = d;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 矩阵-向量乘法变换器</h3>
        <p className="text-sm text-slate-500">调整矩阵 A 和输入向量 x，观察输出 y = Ax 的变化</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Matrix A */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换矩阵 A</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500">a = {a.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">c = {c.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">b = {b.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">d = {d.toFixed(1)}</label>
                <input type="range" min="-2" max="2" step="0.1" value={d}
                  onChange={(e) => setD(parseFloat(e.target.value))}
                  className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500" />
              </div>
            </div>
            <div className="mt-3 flex justify-center">
              <div className="bg-slate-50 rounded px-4 py-2 font-mono text-sm">
                A = [{a.toFixed(1)}, {c.toFixed(1)}; {b.toFixed(1)}, {d.toFixed(1)}]
              </div>
            </div>
          </div>

          {/* Input vector */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-amber-400"></div>
              <span className="text-sm font-medium text-slate-700">输入向量 x</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500">x₁ = {vx.toFixed(1)}</label>
                <input type="range" min="-3" max="3" step="0.1" value={vx}
                  onChange={(e) => setVx(parseFloat(e.target.value))}
                  className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              </div>
              <div>
                <label className="text-xs text-slate-500">x₂ = {vy.toFixed(1)}</label>
                <input type="range" min="-3" max="3" step="0.1" value={vy}
                  onChange={(e) => setVy(parseFloat(e.target.value))}
                  className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-emerald-400"></div>
              <span className="text-sm font-medium text-slate-700">输出向量 y = Ax</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-emerald-50 rounded-lg p-2">
                <div className="text-xs text-emerald-600">y₁</div>
                <div className="text-xl font-bold text-emerald-700">{outX.toFixed(2)}</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-2">
                <div className="text-xs text-emerald-600">y₂</div>
                <div className="text-xl font-bold text-emerald-700">{outY.toFixed(2)}</div>
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-500 text-center">
              y = {vx.toFixed(1)}·[{a.toFixed(1)}, {b.toFixed(1)}]ᵀ + {vy.toFixed(1)}·[{c.toFixed(1)}, {d.toFixed(1)}]ᵀ
            </div>
          </div>

          {/* Preset buttons */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { setA(1); setB(0); setC(0); setD(1); }}
              className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
              恒等
            </button>
            <button onClick={() => { setA(2); setB(0); setC(0); setD(2); }}
              className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
              缩放 2×
            </button>
            <button onClick={() => { setA(0); setB(1); setC(-1); setD(0); }}
              className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
              旋转 90°
            </button>
            <button onClick={() => { setA(1); setB(0.5); setC(0); setD(1); }}
              className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
              剪切
            </button>
            <button onClick={() => { setA(1); setB(0); setC(0); setD(-1); }}
              className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
              反射(x轴)
            </button>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 400 300" className="w-full">
            {/* Grid */}
            <defs>
              <pattern id="gridMV" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
              <marker id="arrowIn" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
              <marker id="arrowOut" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowE1" markerWidth="6" markerHeight="6" refX="5" refY="2" orient="auto">
                <path d="M0,0 L0,4 L6,2 z" fill="#94a3b8" />
              </marker>
              <marker id="arrowE1t" markerWidth="6" markerHeight="6" refX="5" refY="2" orient="auto">
                <path d="M0,0 L0,4 L6,2 z" fill="#ef4444" />
              </marker>
              <marker id="arrowE2t" markerWidth="6" markerHeight="6" refX="5" refY="2" orient="auto">
                <path d="M0,0 L0,4 L6,2 z" fill="#3b82f6" />
              </marker>
            </defs>
            <rect width="400" height="300" fill="url(#gridMV)" />
            
            {/* Axes */}
            <line x1="40" y1={cy} x2="360" y2={cy} stroke="#cbd5e1" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#cbd5e1" strokeWidth="1" />
            
            {/* Original basis vectors (faded) */}
            <line x1={cx} y1={cy} x2={cx + scale} y2={cy} stroke="#d1d5db" strokeWidth="2" markerEnd="url(#arrowE1)" />
            <line x1={cx} y1={cy} x2={cx} y2={cy - scale} stroke="#d1d5db" strokeWidth="2" markerEnd="url(#arrowE1)" />
            <text x={cx + scale + 5} y={cy + 15} fontSize="10" fill="#9ca3af">e₁</text>
            <text x={cx + 5} y={cy - scale - 5} fontSize="10" fill="#9ca3af">e₂</text>
            
            {/* Transformed basis vectors */}
            <line x1={cx} y1={cy} x2={cx + e1x * scale} y2={cy - e1y * scale}
              stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrowE1t)" />
            <line x1={cx} y1={cy} x2={cx + e2x * scale} y2={cy - e2y * scale}
              stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrowE2t)" />
            <text x={cx + e1x * scale + 5} y={cy - e1y * scale} fontSize="10" fill="#ef4444">Ae₁</text>
            <text x={cx + e2x * scale + 5} y={cy - e2y * scale} fontSize="10" fill="#3b82f6">Ae₂</text>
            
            {/* Input vector x */}
            <line x1={cx} y1={cy} x2={cx + vx * scale} y2={cy - vy * scale}
              stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowIn)" />
            <text x={cx + vx * scale + 8} y={cy - vy * scale} fontSize="13" fill="#b45309" fontWeight="600">x</text>
            
            {/* Output vector y = Ax */}
            <line x1={cx} y1={cy} x2={cx + outX * scale} y2={cy - outY * scale}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowOut)" />
            <text x={cx + outX * scale + 8} y={cy - outY * scale} fontSize="13" fill="#059669" fontWeight="600">y=Ax</text>
            
            {/* Legend */}
            <g transform="translate(280, 20)">
              <rect x="0" y="0" width="110" height="70" fill="white" fillOpacity="0.9" rx="5" />
              <line x1="10" y1="15" x2="30" y2="15" stroke="#f59e0b" strokeWidth="2" />
              <text x="35" y="18" fontSize="10" fill="#78716c">输入 x</text>
              <line x1="10" y1="30" x2="30" y2="30" stroke="#10b981" strokeWidth="2" />
              <text x="35" y="33" fontSize="10" fill="#78716c">输出 y=Ax</text>
              <line x1="10" y1="45" x2="30" y2="45" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
              <text x="35" y="48" fontSize="10" fill="#78716c">Ae₁ (第1列)</text>
              <line x1="10" y1="60" x2="30" y2="60" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 2" />
              <text x="35" y="63" fontSize="10" fill="#78716c">Ae₂ (第2列)</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 理解</strong>：矩阵的两列 Ae₁ 和 Ae₂ 告诉我们基向量被映射到哪里。
        输出 y = x₁·(Ae₁) + x₂·(Ae₂)，即输入向量的系数不变，但基向量改变了。
      </div>
    </div>
  );
}
