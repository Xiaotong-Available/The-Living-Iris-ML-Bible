'use client';
import { useState } from 'react';

export default function LinearIndependenceTest() {
  const [vectors, setVectors] = useState([
    { x: 1, y: 0, z: 0 },
    { x: 0, y: 1, z: 0 },
    { x: 1, y: 1, z: 0 }
  ]);
  const [showTest, setShowTest] = useState(false);

  // For 2D visualization, we'll project to xy plane
  const v1 = vectors[0];
  const v2 = vectors[1];
  const v3 = vectors[2];

  // Check linear dependence by computing determinant of 3x3 matrix
  const det3 = 
    v1.x * (v2.y * v3.z - v2.z * v3.y) -
    v1.y * (v2.x * v3.z - v2.z * v3.x) +
    v1.z * (v2.x * v3.y - v2.y * v3.x);

  const isDependent = Math.abs(det3) < 0.01;

  // Find linear combination if dependent (simplified for visualization)
  const det2_12 = v1.x * v2.y - v1.y * v2.x;
  const det2_13 = v1.x * v3.y - v1.y * v3.x;
  const det2_23 = v2.x * v3.y - v2.y * v3.x;

  let dependenceMsg = '';
  if (isDependent) {
    if (Math.abs(det2_12) < 0.01 && Math.abs(det2_13) < 0.01) {
      dependenceMsg = '所有向量共线';
    } else {
      dependenceMsg = '三向量共面（在 z=0 平面内）';
    }
  }

  const scale = 50;
  const cx = 180, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const drawArrow = (to: { x: number; y: number }, color: string, label: string) => {
    const p = toScreen(to.x, to.y);
    const angle = Math.atan2(-to.y, to.x);
    const headLen = 8;
    const origin = toScreen(0, 0);
    
    return (
      <g>
        <line x1={origin.x} y1={origin.y} x2={p.x} y2={p.y} stroke={color} strokeWidth={3} />
        <polygon
          points={`${p.x},${p.y} ${p.x - headLen * Math.cos(angle - 0.4)},${p.y + headLen * Math.sin(angle - 0.4)} ${p.x - headLen * Math.cos(angle + 0.4)},${p.y + headLen * Math.sin(angle + 0.4)}`}
          fill={color}
        />
        <text x={p.x + 8} y={p.y - 5} fontSize="12" fill={color} fontWeight="600">{label}</text>
      </g>
    );
  };

  const updateVector = (idx: number, key: 'x' | 'y' | 'z', value: number) => {
    const newVectors = [...vectors];
    newVectors[idx] = { ...newVectors[idx], [key]: value };
    setVectors(newVectors);
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 线性相关性测试器</h3>
        <p className="text-sm text-slate-500">调整三个向量，判断它们是否线性相关</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-3">
          {[
            { color: 'rose', label: 'v₁' },
            { color: 'blue', label: 'v₂' },
            { color: 'emerald', label: 'v₃' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded bg-${item.color}-500`} 
                  style={{ backgroundColor: item.color === 'rose' ? '#f43f5e' : item.color === 'blue' ? '#3b82f6' : '#10b981' }}></div>
                <span className="text-sm font-medium text-slate-700">
                  {item.label} = ({vectors[idx].x.toFixed(1)}, {vectors[idx].y.toFixed(1)}, {vectors[idx].z.toFixed(1)})
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['x', 'y', 'z'] as const).map(key => (
                  <label key={key} className="text-xs text-slate-500">
                    {key}:
                    <input type="range" min="-2" max="2" step="0.1" value={vectors[idx][key]}
                      onChange={(e) => updateVector(idx, key, parseFloat(e.target.value))}
                      className="w-full" />
                  </label>
                ))}
              </div>
            </div>
          ))}

          {/* Result */}
          <div className={`rounded-lg p-4 ${isDependent ? 'bg-amber-100' : 'bg-emerald-100'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-lg font-bold ${isDependent ? 'text-amber-700' : 'text-emerald-700'}`}>
                {isDependent ? '⚠️ 线性相关' : '✅ 线性无关'}
              </span>
              <span className={`text-xs px-2 py-1 rounded ${isDependent ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'}`}>
                det = {det3.toFixed(2)}
              </span>
            </div>
            {isDependent && (
              <div className="text-sm text-amber-600">{dependenceMsg}</div>
            )}
            {!isDependent && (
              <div className="text-sm text-emerald-600">三个向量可以张成 ℝ³</div>
            )}
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setVectors([{ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              标准基 (无关)
            </button>
            <button onClick={() => setVectors([{ x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              两向量共线
            </button>
            <button onClick={() => setVectors([{ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 1, y: 1, z: 0 }])}
              className="px-3 py-1.5 text-xs bg-white hover:bg-slate-50 rounded-full shadow-sm transition">
              三向量共面
            </button>
          </div>
        </div>

        {/* Visualization (xy projection) */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <div className="text-xs text-center text-slate-400 mb-1">xy 平面投影</div>
          <svg viewBox="0 0 360 300" className="w-full">
            <defs>
              <pattern id="gridLI" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="300" fill="url(#gridLI)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Vectors */}
            {drawArrow(v1, '#f43f5e', 'v₁')}
            {drawArrow(v2, '#3b82f6', 'v₂')}
            {drawArrow(v3, '#10b981', 'v₃')}

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Status indicator */}
            <rect x="260" y="10" width="90" height="30" rx="5" 
              fill={isDependent ? '#fef3c7' : '#dcfce7'} stroke={isDependent ? '#f59e0b' : '#22c55e'} />
            <text x="305" y="30" fontSize="11" fill={isDependent ? '#b45309' : '#15803d'} textAnchor="middle" fontWeight="600">
              {isDependent ? '相关' : '无关'}
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 判断方法</strong>：将向量组成矩阵，计算行列式。det ≠ 0 → 线性无关；det = 0 → 线性相关。
        几何上，线性相关意味着向量共线或共面。
      </div>
    </div>
  );
}
