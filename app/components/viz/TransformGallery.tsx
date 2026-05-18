'use client';
import { useState } from 'react';

export default function TransformGallery() {
  const [selected, setSelected] = useState<string>('identity');
  const [param, setParam] = useState(1);

  const transforms: Record<string, {
    name: string;
    matrix: (p: number) => number[][];
    paramName: string;
    paramRange: [number, number, number];
    color: string;
    icon: string;
  }> = {
    identity: {
      name: '恒等变换',
      matrix: () => [[1, 0], [0, 1]],
      paramName: '',
      paramRange: [1, 1, 1],
      color: '#6b7280',
      icon: '⬜'
    },
    scaleUniform: {
      name: '均匀缩放',
      matrix: (s) => [[s, 0], [0, s]],
      paramName: 's',
      paramRange: [0.2, 2, 0.1],
      color: '#f59e0b',
      icon: '🔍'
    },
    scaleX: {
      name: 'X轴缩放',
      matrix: (s) => [[s, 0], [0, 1]],
      paramName: 'sₓ',
      paramRange: [0.2, 2, 0.1],
      color: '#ef4444',
      icon: '↔️'
    },
    scaleY: {
      name: 'Y轴缩放',
      matrix: (s) => [[1, 0], [0, s]],
      paramName: 'sᵧ',
      paramRange: [0.2, 2, 0.1],
      color: '#10b981',
      icon: '↕️'
    },
    rotate: {
      name: '旋转',
      matrix: (deg) => {
        const r = deg * Math.PI / 180;
        return [[Math.cos(r), -Math.sin(r)], [Math.sin(r), Math.cos(r)]];
      },
      paramName: 'θ°',
      paramRange: [-180, 180, 5],
      color: '#8b5cf6',
      icon: '🔄'
    },
    shearX: {
      name: '水平剪切',
      matrix: (k) => [[1, k], [0, 1]],
      paramName: 'k',
      paramRange: [-1.5, 1.5, 0.1],
      color: '#06b6d4',
      icon: '⬱'
    },
    shearY: {
      name: '垂直剪切',
      matrix: (k) => [[1, 0], [k, 1]],
      paramName: 'k',
      paramRange: [-1.5, 1.5, 0.1],
      color: '#ec4899',
      icon: '⬲'
    },
    reflectX: {
      name: '关于X轴反射',
      matrix: () => [[1, 0], [0, -1]],
      paramName: '',
      paramRange: [1, 1, 1],
      color: '#f97316',
      icon: '🪞'
    },
    reflectY: {
      name: '关于Y轴反射',
      matrix: () => [[-1, 0], [0, 1]],
      paramName: '',
      paramRange: [1, 1, 1],
      color: '#14b8a6',
      icon: '🪞'
    },
    reflectDiag: {
      name: '关于y=x反射',
      matrix: () => [[0, 1], [1, 0]],
      paramName: '',
      paramRange: [1, 1, 1],
      color: '#a855f7',
      icon: '↗️'
    }
  };

  const t = transforms[selected];
  const M = t.matrix(param);
  const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];

  // Original shape (house)
  const originalPoints = [
    [-0.5, -0.5], [0.5, -0.5], [0.5, 0.3], [0, 0.7], [-0.5, 0.3]
  ];

  // Apply transform
  const transformedPoints = originalPoints.map(([x, y]) => [
    M[0][0] * x + M[0][1] * y,
    M[1][0] * x + M[1][1] * y
  ]);

  const scale = 80;
  const cx = 150, cy = 150;

  const toPath = (points: number[][]) =>
    `M ${points.map(([x, y]) => `${cx + x * scale} ${cy - y * scale}`).join(' L ')} Z`;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 变换类型画廊</h3>
        <p className="text-sm text-slate-500">点击选择变换类型，调节参数观察效果</p>
      </div>

      {/* Transform selector grid */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {Object.entries(transforms).map(([key, { name, icon, color }]) => (
          <button key={key}
            onClick={() => { setSelected(key); setParam(transforms[key].paramRange[0] === transforms[key].paramRange[1] ? 1 : (transforms[key].paramRange[0] + transforms[key].paramRange[1]) / 2); }}
            className={`p-2 rounded-lg text-center transition ${
              selected === key ? 'ring-2 ring-offset-2' : 'bg-white hover:bg-slate-50'
            }`}
            style={{ 
              backgroundColor: selected === key ? color + '20' : undefined,
              borderColor: selected === key ? color : undefined
            }}>
            <div className="text-xl mb-1">{icon}</div>
            <div className="text-xs text-slate-600 truncate">{name}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Parameter slider */}
          {t.paramName && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-slate-700">{t.paramName} = {param.toFixed(1)}</span>
              </div>
              <input type="range" 
                min={t.paramRange[0]} max={t.paramRange[1]} step={t.paramRange[2]}
                value={param}
                onChange={(e) => setParam(parseFloat(e.target.value))}
                className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                style={{ accentColor: t.color }}
              />
            </div>
          )}

          {/* Matrix display */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换矩阵</div>
            <div className="flex justify-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-600 px-2 py-1">
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="w-14 h-10 flex items-center justify-center bg-rose-50 rounded font-mono font-semibold text-rose-700">
                      {M[0][0].toFixed(2)}
                    </div>
                    <div className="w-14 h-10 flex items-center justify-center bg-rose-50 rounded font-mono font-semibold text-rose-700 mt-1">
                      {M[1][0].toFixed(2)}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-14 h-10 flex items-center justify-center bg-blue-50 rounded font-mono font-semibold text-blue-700">
                      {M[0][1].toFixed(2)}
                    </div>
                    <div className="w-14 h-10 flex items-center justify-center bg-blue-50 rounded font-mono font-semibold text-blue-700 mt-1">
                      {M[1][1].toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 text-center mt-2">
              第1列 = e₁ 的像，第2列 = e₂ 的像
            </div>
          </div>

          {/* Determinant & properties */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-lg p-3 text-center ${det >= 0 ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                <div className="text-xs text-slate-500 mb-1">行列式</div>
                <div className={`text-xl font-bold ${det >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {det.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg p-3 text-center bg-slate-50">
                <div className="text-xs text-slate-500 mb-1">面积变化</div>
                <div className="text-xl font-bold text-slate-700">
                  {Math.abs(det).toFixed(2)}×
                </div>
              </div>
            </div>
            <div className="mt-3 text-xs text-center">
              {det > 0 ? '✅ 保持方向' : det < 0 ? '🔄 翻转方向' : '⚠️ 降维（面积为0）'}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridTG" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridTG)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Original shape (faded) */}
            <path d={toPath(originalPoints)} fill="#94a3b820" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />

            {/* Transformed shape */}
            <path d={toPath(transformedPoints)} fill={t.color + '30'} stroke={t.color} strokeWidth="2" />

            {/* Basis vectors - original */}
            <line x1={cx} y1={cy} x2={cx + scale} y2={cy} stroke="#fca5a5" strokeWidth="2" strokeDasharray="3 2" />
            <line x1={cx} y1={cy} x2={cx} y2={cy - scale} stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 2" />

            {/* Basis vectors - transformed */}
            <line x1={cx} y1={cy} x2={cx + M[0][0] * scale} y2={cy - M[1][0] * scale} stroke="#ef4444" strokeWidth="3" />
            <line x1={cx} y1={cy} x2={cx + M[0][1] * scale} y2={cy - M[1][1] * scale} stroke="#3b82f6" strokeWidth="3" />

            {/* Labels */}
            <text x={cx + M[0][0] * scale + 5} y={cy - M[1][0] * scale - 5} fontSize="12" fill="#ef4444" fontWeight="600">Ae₁</text>
            <text x={cx + M[0][1] * scale + 5} y={cy - M[1][1] * scale - 5} fontSize="12" fill="#3b82f6" fontWeight="600">Ae₂</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />
          </svg>
        </div>
      </div>
    </div>
  );
}
