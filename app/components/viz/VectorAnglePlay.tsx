'use client';
import { useState } from 'react';

export default function VectorAnglePlay() {
  const [angle, setAngle] = useState(45);

  // Vector a is fixed
  const a = { x: 3, y: 0 };
  
  // Vector b rotates
  const rad = (angle * Math.PI) / 180;
  const b = { x: 2 * Math.cos(rad), y: 2 * Math.sin(rad) };

  // Calculate dot product and magnitudes
  const dotProduct = a.x * b.x + a.y * b.y;
  const magA = Math.sqrt(a.x ** 2 + a.y ** 2);
  const magB = Math.sqrt(b.x ** 2 + b.y ** 2);
  const cosTheta = dotProduct / (magA * magB);

  // Relationship interpretation
  let relationship = '';
  let relColor = '';
  if (Math.abs(angle) < 5 || Math.abs(angle - 360) < 5) {
    relationship = '同向（平行）';
    relColor = '#10b981';
  } else if (Math.abs(angle - 90) < 5 || Math.abs(angle - 270) < 5) {
    relationship = '正交（垂直）';
    relColor = '#8b5cf6';
  } else if (Math.abs(angle - 180) < 5) {
    relationship = '反向（平行）';
    relColor = '#ef4444';
  } else if (angle < 90) {
    relationship = '锐角';
    relColor = '#3b82f6';
  } else if (angle < 180) {
    relationship = '钝角';
    relColor = '#f59e0b';
  } else if (angle < 270) {
    relationship = '钝角';
    relColor = '#f59e0b';
  } else {
    relationship = '锐角';
    relColor = '#3b82f6';
  }

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 向量夹角</h3>
        <p className="text-sm text-slate-500">cos θ = (a·b) / (‖a‖·‖b‖)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              夹角 θ = {angle}°
            </div>
            <input type="range" min="0" max="360" step="5" value={angle}
              onChange={(e) => setAngle(parseInt(e.target.value))}
              className="w-full accent-indigo-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0°</span>
              <span>90°</span>
              <span>180°</span>
              <span>270°</span>
              <span>360°</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-xs text-indigo-600">内积 a·b</div>
              <div className="text-2xl font-bold text-indigo-700">{dotProduct.toFixed(2)}</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-xs text-blue-600">cos θ</div>
              <div className="text-2xl font-bold text-blue-700">{cosTheta.toFixed(3)}</div>
            </div>
          </div>

          <div className="rounded-lg p-4" style={{ backgroundColor: relColor + '20', borderLeft: `4px solid ${relColor}` }}>
            <div className="text-lg font-bold" style={{ color: relColor }}>{relationship}</div>
            <div className="text-xs text-slate-600 mt-1">
              {Math.abs(angle - 90) < 5 || Math.abs(angle - 270) < 5 
                ? 'a · b = 0（正交的标志！）' 
                : `a · b = ${dotProduct.toFixed(2)}`}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">特殊角度</div>
            <div className="grid grid-cols-4 gap-1 text-xs">
              <button onClick={() => setAngle(0)}
                className={`p-2 rounded ${angle === 0 ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-slate-50'}`}>
                0°
              </button>
              <button onClick={() => setAngle(90)}
                className={`p-2 rounded ${angle === 90 ? 'bg-violet-100 ring-2 ring-violet-400' : 'bg-slate-50'}`}>
                90°
              </button>
              <button onClick={() => setAngle(180)}
                className={`p-2 rounded ${angle === 180 ? 'bg-rose-100 ring-2 ring-rose-400' : 'bg-slate-50'}`}>
                180°
              </button>
              <button onClick={() => setAngle(270)}
                className={`p-2 rounded ${angle === 270 ? 'bg-violet-100 ring-2 ring-violet-400' : 'bg-slate-50'}`}>
                270°
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">计算过程</div>
            <div className="font-mono text-xs bg-slate-50 rounded p-2 space-y-1">
              <div>a = [{a.x}, {a.y}], b = [{b.x.toFixed(2)}, {b.y.toFixed(2)}]</div>
              <div>a·b = {a.x}×{b.x.toFixed(2)} + {a.y}×{b.y.toFixed(2)} = {dotProduct.toFixed(2)}</div>
              <div>‖a‖ = {magA.toFixed(2)}, ‖b‖ = {magB.toFixed(2)}</div>
              <div className="text-indigo-600">cos θ = {dotProduct.toFixed(2)} / ({magA.toFixed(2)}×{magB.toFixed(2)}) = {cosTheta.toFixed(3)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridVA" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
              <marker id="arrowVA1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowVA2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridVA)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Angle arc */}
            {angle > 0 && angle < 360 && (
              <path d={`M ${cx + 30} ${cy} A 30 30 0 ${angle > 180 ? 1 : 0} ${angle > 0 ? 0 : 1} ${cx + 30 * Math.cos(rad)} ${cy - 30 * Math.sin(rad)}`}
                fill="none" stroke="#8b5cf6" strokeWidth="2" />
            )}
            <text x={cx + 40 * Math.cos(rad / 2)} y={cy - 40 * Math.sin(rad / 2)}
              fontSize="12" fill="#8b5cf6" fontWeight="bold">{angle}°</text>

            {/* Vector a (fixed) */}
            <line x1={cx} y1={cy}
              x2={toScreen(a.x, a.y).x} y2={toScreen(a.x, a.y).y}
              stroke="#3b82f6" strokeWidth="4" markerEnd="url(#arrowVA1)" />
            <text x={toScreen(a.x, a.y).x + 10} y={toScreen(a.x, a.y).y + 5}
              fontSize="14" fill="#3b82f6" fontWeight="bold">a</text>

            {/* Vector b (rotating) */}
            <line x1={cx} y1={cy}
              x2={toScreen(b.x, b.y).x} y2={toScreen(b.x, b.y).y}
              stroke="#10b981" strokeWidth="4" markerEnd="url(#arrowVA2)" />
            <text x={toScreen(b.x, b.y).x + 10} y={toScreen(b.x, b.y).y - 5}
              fontSize="14" fill="#10b981" fontWeight="bold">b</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Dot product indicator bar */}
            <g transform="translate(20, 270)">
              <rect x="0" y="0" width="260" height="15" fill="#e2e8f0" rx="7" />
              <rect x="130" y="0" width={Math.max(0, dotProduct / 6 * 130)} height="15"
                fill={dotProduct >= 0 ? '#10b981' : 'transparent'} rx="7" />
              <rect x={130 + Math.min(0, dotProduct / 6 * 130)} y="0" 
                width={Math.max(0, -dotProduct / 6 * 130)} height="15"
                fill={dotProduct < 0 ? '#ef4444' : 'transparent'} rx="7" />
              <line x1="130" y1="0" x2="130" y2="15" stroke="#374151" strokeWidth="2" />
            </g>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            底部条：绿色=正内积，红色=负内积
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心洞察</strong>：内积 = 0 是判断两向量正交的关键条件，这在机器学习中极为重要！
      </div>
    </div>
  );
}
