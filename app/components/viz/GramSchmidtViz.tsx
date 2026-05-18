'use client';
import { useState, useEffect } from 'react';

export default function GramSchmidtViz() {
  const [v1, setV1] = useState({ x: 2, y: 1 });
  const [v2, setV2] = useState({ x: 1, y: 2 });
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Gram-Schmidt process
  // u1 = v1
  const u1 = v1;
  const u1Len = Math.sqrt(u1.x ** 2 + u1.y ** 2);
  const e1 = u1Len > 0 ? { x: u1.x / u1Len, y: u1.y / u1Len } : { x: 1, y: 0 };

  // u2 = v2 - proj_{u1}(v2)
  const proj = u1Len > 0 
    ? { 
        x: ((v2.x * u1.x + v2.y * u1.y) / (u1Len ** 2)) * u1.x,
        y: ((v2.x * u1.x + v2.y * u1.y) / (u1Len ** 2)) * u1.y
      }
    : { x: 0, y: 0 };
  
  const u2 = { x: v2.x - proj.x, y: v2.y - proj.y };
  const u2Len = Math.sqrt(u2.x ** 2 + u2.y ** 2);
  const e2 = u2Len > 0 ? { x: u2.x / u2Len, y: u2.y / u2Len } : { x: 0, y: 1 };

  // Check orthogonality
  const dotProduct = e1.x * e2.x + e1.y * e2.y;

  useEffect(() => {
    if (isPlaying && step < 3) {
      const timer = setTimeout(() => setStep(s => s + 1), 1500);
      return () => clearTimeout(timer);
    }
    if (step >= 3) setIsPlaying(false);
  }, [isPlaying, step]);

  const scale = 50;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const drawArrow = (from: {x: number, y: number}, to: { x: number; y: number }, color: string, width: number = 3, dashed: boolean = false) => {
    const p1 = toScreen(from.x, from.y);
    const p2 = toScreen(to.x, to.y);
    const dx = to.x - from.x, dy = to.y - from.y;
    const angle = Math.atan2(-dy, dx);
    const headLen = 8;
    
    return (
      <g>
        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} 
          stroke={color} strokeWidth={width} 
          strokeDasharray={dashed ? "4 2" : "none"} />
        <polygon
          points={`${p2.x},${p2.y} ${p2.x - headLen * Math.cos(angle - 0.4)},${p2.y + headLen * Math.sin(angle - 0.4)} ${p2.x - headLen * Math.cos(angle + 0.4)},${p2.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
      </g>
    );
  };

  const steps = [
    { title: '原始向量', desc: '给定非正交的 v₁, v₂' },
    { title: '第一步', desc: 'u₁ = v₁（保持第一个向量）' },
    { title: '第二步', desc: 'u₂ = v₂ - proj_{u₁}(v₂)（减去投影）' },
    { title: '归一化', desc: 'e₁ = u₁/‖u₁‖, e₂ = u₂/‖u₂‖' }
  ];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 Gram-Schmidt 正交化</h3>
        <p className="text-sm text-slate-500">将一组向量正交化为标准正交基</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-amber-500"></div>
              <span className="font-medium text-slate-700">v₁ = ({v1.x.toFixed(1)}, {v1.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="3" step="0.1" value={v1.x}
                  onChange={(e) => setV1({ ...v1, x: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="3" step="0.1" value={v1.y}
                  onChange={(e) => setV1({ ...v1, y: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500" />
              </label>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded bg-rose-500"></div>
              <span className="font-medium text-slate-700">v₂ = ({v2.x.toFixed(1)}, {v2.y.toFixed(1)})</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-500">
                x: <input type="range" min="-2" max="3" step="0.1" value={v2.x}
                  onChange={(e) => setV2({ ...v2, x: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
              <label className="text-xs text-slate-500">
                y: <input type="range" min="-2" max="3" step="0.1" value={v2.y}
                  onChange={(e) => setV2({ ...v2, y: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500" />
              </label>
            </div>
          </div>

          {/* Step control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-700">演示步骤</span>
              <button
                onClick={() => { setStep(0); setIsPlaying(true); }}
                className="px-3 py-1 text-xs bg-cyan-500 text-white rounded-full hover:bg-cyan-600 transition">
                ▶ 播放
              </button>
            </div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i}
                  onClick={() => { setStep(i); setIsPlaying(false); }}
                  className={`flex-1 py-2 rounded text-xs font-medium transition ${
                    step === i ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 bg-cyan-50 rounded p-2">
              <div className="text-sm font-medium text-cyan-700">{steps[step].title}</div>
              <div className="text-xs text-cyan-600">{steps[step].desc}</div>
            </div>
          </div>

          {/* Result */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">正交化结果</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-blue-50 rounded p-2">
                <div className="text-blue-600">e₁</div>
                <div className="font-mono font-semibold text-blue-700">
                  ({e1.x.toFixed(3)}, {e1.y.toFixed(3)})
                </div>
              </div>
              <div className="bg-emerald-50 rounded p-2">
                <div className="text-emerald-600">e₂</div>
                <div className="font-mono font-semibold text-emerald-700">
                  ({e2.x.toFixed(3)}, {e2.y.toFixed(3)})
                </div>
              </div>
            </div>
            <div className={`mt-2 text-xs text-center rounded p-1 ${
              Math.abs(dotProduct) < 0.001 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>
              e₁ · e₂ = {dotProduct.toFixed(4)} {Math.abs(dotProduct) < 0.001 ? '≈ 0 ✓ 正交！' : ''}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridGS" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridGS)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {/* Step 0: Original vectors */}
            {step >= 0 && (
              <>
                {drawArrow({x:0,y:0}, v1, '#f59e0b', 2, true)}
                {drawArrow({x:0,y:0}, v2, '#ef4444', 2, true)}
                <text x={toScreen(v1.x, v1.y).x + 8} y={toScreen(v1.x, v1.y).y - 5} fontSize="12" fill="#f59e0b">v₁</text>
                <text x={toScreen(v2.x, v2.y).x + 8} y={toScreen(v2.x, v2.y).y - 5} fontSize="12" fill="#ef4444">v₂</text>
              </>
            )}

            {/* Step 1: u1 = v1 */}
            {step >= 1 && (
              <>
                {drawArrow({x:0,y:0}, u1, '#3b82f6', 3)}
                <text x={toScreen(u1.x, u1.y).x + 8} y={toScreen(u1.x, u1.y).y + 15} fontSize="12" fill="#3b82f6" fontWeight="600">u₁</text>
              </>
            )}

            {/* Step 2: Show projection and u2 */}
            {step >= 2 && (
              <>
                {/* Projection */}
                {drawArrow({x:0,y:0}, proj, '#94a3b8', 2, true)}
                <text x={toScreen(proj.x, proj.y).x + 5} y={toScreen(proj.x, proj.y).y + 15} fontSize="10" fill="#94a3b8">proj</text>
                
                {/* u2 vector */}
                {drawArrow({x:0,y:0}, u2, '#10b981', 3)}
                <text x={toScreen(u2.x, u2.y).x + 8} y={toScreen(u2.x, u2.y).y - 5} fontSize="12" fill="#10b981" fontWeight="600">u₂</text>
                
                {/* Right angle */}
                <rect x={cx - 8} y={cy - 8} width="8" height="8" fill="none" stroke="#10b981" strokeWidth="1.5" />
              </>
            )}

            {/* Step 3: Normalized vectors */}
            {step >= 3 && (
              <>
                {drawArrow({x:0,y:0}, e1, '#3b82f6', 4)}
                {drawArrow({x:0,y:0}, e2, '#10b981', 4)}
                <circle cx={toScreen(e1.x, e1.y).x} cy={toScreen(e1.x, e1.y).y} r="5" fill="#3b82f6" />
                <circle cx={toScreen(e2.x, e2.y).x} cy={toScreen(e2.x, e2.y).y} r="5" fill="#10b981" />
                <text x={toScreen(e1.x, e1.y).x + 10} y={toScreen(e1.x, e1.y).y} fontSize="12" fill="#3b82f6" fontWeight="bold">e₁</text>
                <text x={toScreen(e2.x, e2.y).x + 10} y={toScreen(e2.x, e2.y).y} fontSize="12" fill="#10b981" fontWeight="bold">e₂</text>
              </>
            )}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 Gram-Schmidt 核心</strong>：逐个处理向量，每次减去在已有正交向量上的投影。
        这保证新向量与所有之前的向量正交。QR 分解就是基于这个过程。
      </div>
    </div>
  );
}
