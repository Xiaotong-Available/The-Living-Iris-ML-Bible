'use client';
import { useState } from 'react';

export default function DoubleProjectionPlay() {
  const [point, setPoint] = useState({ x: 3, y: 4 });
  const [angle, setAngle] = useState(30);
  const [step, setStep] = useState(2);

  const rad = angle * Math.PI / 180;
  const v = { x: Math.cos(rad), y: Math.sin(rad) };

  const scalar = point.x * v.x + point.y * v.y;
  const projected = { x: scalar * v.x, y: scalar * v.y };
  const error = { x: point.x - projected.x, y: point.y - projected.y };

  const scale = 40;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const steps = [
    { title: '原始向量', desc: 'x 在 D 维空间' },
    { title: '一次投影', desc: 'z = x . v (标量，降维)' },
    { title: '二次投影', desc: 'x_proj = z . v (向量，升维)' }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 二次投影演示</h3>
        <p className="text-sm text-slate-500">标量投影 + 向量投影 = 正交投影</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">原向量 x = ({point.x.toFixed(1)}, {point.y.toFixed(1)})</div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="0" max="5" step="0.1" value={point.x}
                  onChange={(e) => setPoint({ ...point, x: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="0" max="5" step="0.1" value={point.y}
                  onChange={(e) => setPoint({ ...point, y: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影方向 v (角度 {angle} 度)</div>
            <input type="range" min="0" max="90" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full accent-purple-500" />
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">演示步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i}
                  onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 bg-purple-50 rounded p-2">
              <div className="text-sm font-medium text-purple-700">{steps[step].title}</div>
              <div className="text-xs text-purple-600">{steps[step].desc}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">标量投影 z</div>
              <div className="text-xl font-bold text-blue-700">{scalar.toFixed(2)}</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">向量投影</div>
              <div className="text-sm font-bold text-emerald-700">({projected.x.toFixed(2)}, {projected.y.toFixed(2)})</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-100 to-fuchsia-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-700 mb-2">二次投影公式</div>
            <div className="text-xs text-purple-600 space-y-1 font-mono">
              <div>1. z = x . v = {scalar.toFixed(2)}</div>
              <div>2. x_proj = z . v = ({projected.x.toFixed(2)}, {projected.y.toFixed(2)})</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridDPP" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridDPP)" />

            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            <line
              x1={toScreen(-2 * v.x, -2 * v.y).x} y1={toScreen(-2 * v.x, -2 * v.y).y}
              x2={toScreen(7 * v.x, 7 * v.y).x} y2={toScreen(7 * v.x, 7 * v.y).y}
              stroke="#8b5cf6" strokeWidth="3" opacity="0.3" />

            {step >= 0 && (
              <g>
                <line x1={cx} y1={cy} x2={toScreen(point.x, point.y).x} y2={toScreen(point.x, point.y).y}
                  stroke="#f59e0b" strokeWidth="3" />
                <circle cx={toScreen(point.x, point.y).x} cy={toScreen(point.x, point.y).y} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                <text x={toScreen(point.x, point.y).x + 12} y={toScreen(point.x, point.y).y - 5}
                  fontSize="14" fill="#f59e0b" fontWeight="600">x</text>
              </g>
            )}

            {step >= 1 && (
              <g>
                <line x1={toScreen(point.x, point.y).x} y1={toScreen(point.x, point.y).y}
                  x2={toScreen(projected.x, projected.y).x} y2={toScreen(projected.x, projected.y).y}
                  stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                <circle cx={toScreen(scalar * v.x / 5, scalar * v.y / 5).x} cy={toScreen(scalar * v.x / 5, scalar * v.y / 5).y}
                  r="4" fill="#3b82f6" />
                <text x={toScreen(scalar * v.x / 3, scalar * v.y / 3).x + 10} y={toScreen(scalar * v.x / 3, scalar * v.y / 3).y}
                  fontSize="12" fill="#3b82f6" fontWeight="600">z={scalar.toFixed(1)}</text>
              </g>
            )}

            {step >= 2 && (
              <g>
                <line x1={cx} y1={cy} x2={toScreen(projected.x, projected.y).x} y2={toScreen(projected.x, projected.y).y}
                  stroke="#10b981" strokeWidth="3" />
                <circle cx={toScreen(projected.x, projected.y).x} cy={toScreen(projected.x, projected.y).y}
                  r="6" fill="#10b981" stroke="white" strokeWidth="2" />
                <text x={toScreen(projected.x, projected.y).x + 10} y={toScreen(projected.x, projected.y).y + 15}
                  fontSize="12" fill="#10b981" fontWeight="600">x_proj</text>
              </g>
            )}

            <line x1={cx} y1={cy} x2={toScreen(v.x * 1.5, v.y * 1.5).x} y2={toScreen(v.x * 1.5, v.y * 1.5).y}
              stroke="#8b5cf6" strokeWidth="3" />
            <text x={toScreen(v.x * 1.5, v.y * 1.5).x + 8} y={toScreen(v.x * 1.5, v.y * 1.5).y - 5}
              fontSize="12" fill="#8b5cf6" fontWeight="600">v</text>

            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>关键理解</strong>：一次投影降维（D 到 1），二次投影升维（1 到 D），但结果仍在 span(v) 上。
      </div>
    </div>
  );
}
