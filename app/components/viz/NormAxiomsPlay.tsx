'use client';
import { useState } from 'react';

export default function NormAxiomsPlay() {
  const [axiom, setAxiom] = useState<'positive' | 'homogeneous' | 'triangle'>('positive');
  const [alpha, setAlpha] = useState(2);
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(4);

  const norm = Math.sqrt(vx ** 2 + vy ** 2);
  const scaledNorm = Math.sqrt((alpha * vx) ** 2 + (alpha * vy) ** 2);

  // For triangle inequality
  const [ux, setUx] = useState(2);
  const [uy, setUy] = useState(1);
  const normU = Math.sqrt(ux ** 2 + uy ** 2);
  const normV = Math.sqrt(vx ** 2 + vy ** 2);
  const sumX = ux + vx;
  const sumY = uy + vy;
  const normSum = Math.sqrt(sumX ** 2 + sumY ** 2);

  const scale = 30;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 范数三公理</h3>
        <p className="text-sm text-slate-500">非负性 · 齐次性 · 三角不等式</p>
      </div>

      <div className="flex justify-center gap-2 mb-4">
        {[
          { key: 'positive', label: '非负性' },
          { key: 'homogeneous', label: '齐次性' },
          { key: 'triangle', label: '三角不等式' },
        ].map((item) => (
          <button key={item.key}
            onClick={() => setAxiom(item.key as typeof axiom)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              axiom === item.key
                ? 'bg-rose-500 text-white'
                : 'bg-white text-slate-600 hover:bg-rose-100'
            }`}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {axiom === 'positive' && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-rose-700 mb-2">公理 1：非负性</div>
                <div className="font-mono text-sm bg-rose-50 rounded p-2">
                  ‖x‖ ≥ 0，且 ‖x‖ = 0 ⇔ x = 0
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-3">调节向量</div>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-slate-500">x = {vx}</span>
                    <input type="range" min="-4" max="4" step="0.5" value={vx}
                      onChange={(e) => setVx(parseFloat(e.target.value))}
                      className="w-full accent-rose-500" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500">y = {vy}</span>
                    <input type="range" min="-4" max="4" step="0.5" value={vy}
                      onChange={(e) => setVy(parseFloat(e.target.value))}
                      className="w-full accent-rose-500" />
                  </div>
                </div>
              </div>
              <div className="bg-rose-100 rounded-lg p-4 text-center">
                <div className="text-sm text-rose-600">‖v‖ =</div>
                <div className="text-3xl font-bold text-rose-700">{norm.toFixed(3)}</div>
                <div className={`text-sm mt-1 ${norm === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {norm === 0 ? '✓ 零向量，范数为 0' : `✓ 范数 ≥ 0`}
                </div>
              </div>
            </>
          )}

          {axiom === 'homogeneous' && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-rose-700 mb-2">公理 2：齐次性</div>
                <div className="font-mono text-sm bg-rose-50 rounded p-2">
                  ‖αx‖ = |α| · ‖x‖
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-3">标量 α = {alpha}</div>
                <input type="range" min="-3" max="3" step="0.5" value={alpha}
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  className="w-full accent-rose-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-blue-600">‖v‖</div>
                  <div className="text-xl font-bold text-blue-700">{norm.toFixed(2)}</div>
                </div>
                <div className="bg-rose-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-rose-600">|α| · ‖v‖</div>
                  <div className="text-xl font-bold text-rose-700">{(Math.abs(alpha) * norm).toFixed(2)}</div>
                </div>
              </div>
              <div className="bg-rose-100 rounded-lg p-4 text-center">
                <div className="text-sm text-rose-600">‖αv‖ =</div>
                <div className="text-3xl font-bold text-rose-700">{scaledNorm.toFixed(2)}</div>
                <div className="text-sm text-emerald-600 mt-1">
                  ✓ 等于 |{alpha}| × {norm.toFixed(2)} = {(Math.abs(alpha) * norm).toFixed(2)}
                </div>
              </div>
            </>
          )}

          {axiom === 'triangle' && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-rose-700 mb-2">公理 3：三角不等式</div>
                <div className="font-mono text-sm bg-rose-50 rounded p-2">
                  ‖u + v‖ ≤ ‖u‖ + ‖v‖
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-2">向量 u</div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="range" min="-3" max="3" step="0.5" value={ux}
                    onChange={(e) => setUx(parseFloat(e.target.value))}
                    className="w-full accent-blue-500" />
                  <input type="range" min="-3" max="3" step="0.5" value={uy}
                    onChange={(e) => setUy(parseFloat(e.target.value))}
                    className="w-full accent-blue-500" />
                </div>
                <div className="text-xs text-slate-500 mt-1">u = [{ux}, {uy}]ᵀ</div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-blue-50 rounded-lg p-2 text-center">
                  <div className="text-xs text-blue-600">‖u‖</div>
                  <div className="font-bold text-blue-700">{normU.toFixed(2)}</div>
                </div>
                <div className="bg-emerald-50 rounded-lg p-2 text-center">
                  <div className="text-xs text-emerald-600">‖v‖</div>
                  <div className="font-bold text-emerald-700">{normV.toFixed(2)}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-2 text-center">
                  <div className="text-xs text-slate-600">‖u‖+‖v‖</div>
                  <div className="font-bold text-slate-700">{(normU + normV).toFixed(2)}</div>
                </div>
              </div>
              <div className="bg-rose-100 rounded-lg p-4 text-center">
                <div className="text-sm text-rose-600">‖u + v‖ =</div>
                <div className="text-3xl font-bold text-rose-700">{normSum.toFixed(2)}</div>
                <div className="text-sm text-emerald-600 mt-1">
                  ✓ {normSum.toFixed(2)} ≤ {(normU + normV).toFixed(2)}（两边之和 ≥ 第三边）
                </div>
              </div>
            </>
          )}
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridNA" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowNA" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowNA2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowNA3" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f43f5e" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridNA)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {axiom === 'positive' && (
              <>
                {/* Vector v */}
                <line x1={cx} y1={cy}
                  x2={toScreen(vx, vy).x} y2={toScreen(vx, vy).y}
                  stroke="#3b82f6" strokeWidth="4" markerEnd="url(#arrowNA)" />
                <circle cx={toScreen(vx, vy).x} cy={toScreen(vx, vy).y}
                  r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                
                {/* Norm circle */}
                {norm > 0 && (
                  <circle cx={cx} cy={cy} r={norm * scale}
                    fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
                )}
                
                <text x={toScreen(vx, vy).x + 10} y={toScreen(vx, vy).y - 5}
                  fontSize="12" fill="#3b82f6" fontWeight="bold">v</text>
              </>
            )}

            {axiom === 'homogeneous' && (
              <>
                {/* Original vector */}
                <line x1={cx} y1={cy}
                  x2={toScreen(vx, vy).x} y2={toScreen(vx, vy).y}
                  stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowNA)" opacity="0.5" />
                <text x={toScreen(vx, vy).x + 10} y={toScreen(vx, vy).y}
                  fontSize="11" fill="#3b82f6">v</text>
                
                {/* Scaled vector */}
                <line x1={cx} y1={cy}
                  x2={toScreen(alpha * vx, alpha * vy).x}
                  y2={toScreen(alpha * vx, alpha * vy).y}
                  stroke="#f43f5e" strokeWidth="4" markerEnd="url(#arrowNA3)" />
                <text x={toScreen(alpha * vx, alpha * vy).x + 10}
                  y={toScreen(alpha * vx, alpha * vy).y - 5}
                  fontSize="12" fill="#f43f5e" fontWeight="bold">αv</text>
              </>
            )}

            {axiom === 'triangle' && (
              <>
                {/* Vector u */}
                <line x1={cx} y1={cy}
                  x2={toScreen(ux, uy).x} y2={toScreen(ux, uy).y}
                  stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowNA)" />
                <text x={toScreen(ux / 2, uy / 2).x - 10}
                  y={toScreen(ux / 2, uy / 2).y - 5}
                  fontSize="11" fill="#3b82f6" fontWeight="bold">u</text>
                
                {/* Vector v (from tip of u) */}
                <line x1={toScreen(ux, uy).x} y1={toScreen(ux, uy).y}
                  x2={toScreen(sumX, sumY).x} y2={toScreen(sumX, sumY).y}
                  stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowNA2)" />
                <text x={(toScreen(ux, uy).x + toScreen(sumX, sumY).x) / 2 + 10}
                  y={(toScreen(ux, uy).y + toScreen(sumX, sumY).y) / 2}
                  fontSize="11" fill="#10b981" fontWeight="bold">v</text>
                
                {/* Sum vector u+v */}
                <line x1={cx} y1={cy}
                  x2={toScreen(sumX, sumY).x} y2={toScreen(sumX, sumY).y}
                  stroke="#f43f5e" strokeWidth="4" markerEnd="url(#arrowNA3)" />
                <text x={toScreen(sumX, sumY).x + 10}
                  y={toScreen(sumX, sumY).y - 5}
                  fontSize="12" fill="#f43f5e" fontWeight="bold">u+v</text>
                
                {/* Triangle fill */}
                <path d={`M ${cx} ${cy} L ${toScreen(ux, uy).x} ${toScreen(ux, uy).y} L ${toScreen(sumX, sumY).x} ${toScreen(sumX, sumY).y} Z`}
                  fill="#f43f5e10" />
              </>
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {axiom === 'positive' && '范数 = 向量到原点的距离'}
            {axiom === 'homogeneous' && '缩放向量，范数按比例变化'}
            {axiom === 'triangle' && '走直线（红）比走折线（蓝+绿）短'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心意义</strong>：这三条公理保证了范数是"长度"的合理推广，满足我们对"大小"的直觉。
      </div>
    </div>
  );
}
