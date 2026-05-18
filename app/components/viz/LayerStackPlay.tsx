'use client';
import { useState } from 'react';

export default function LayerStackPlay() {
  const [showLayers, setShowLayers] = useState([true, true]);
  const [animating, setAnimating] = useState(false);

  // Sample data points
  const data = [
    { x: 4, y: 2 }, { x: 3, y: 4 }, { x: 5, y: 3 },
    { x: 2, y: 3 }, { x: 4, y: 5 }, { x: 3, y: 2 }
  ];

  // Standard basis
  const e1 = { x: 1, y: 0 };
  const e2 = { x: 0, y: 1 };

  // Projections: X_j = X * (e_j ⊗ e_j)
  // X_1: project to e1 direction (keep x, zero y)
  // X_2: project to e2 direction (zero x, keep y)
  const layer1 = data.map(p => ({ x: p.x, y: 0 }));
  const layer2 = data.map(p => ({ x: 0, y: p.y }));

  // Reconstructed = layer1 + layer2
  const reconstructed = data.map((p, i) => ({
    x: (showLayers[0] ? layer1[i].x : 0) + (showLayers[1] ? layer2[i].x : 0),
    y: (showLayers[0] ? layer1[i].y : 0) + (showLayers[1] ? layer2[i].y : 0)
  }));

  const scale = 40;
  const cx = 180, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  const toggleLayer = (idx: number) => {
    const newLayers = [...showLayers];
    newLayers[idx] = !newLayers[idx];
    setShowLayers(newLayers);
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 层层叠加演示</h3>
        <p className="text-sm text-slate-500">X = X1 + X2 = X(e1 e1T) + X(e2 e2T)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">投影分量开关</div>
            <div className="space-y-2">
              <button
                onClick={() => toggleLayer(0)}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  showLayers[0] ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                <span className="w-4 h-4 rounded" style={{ backgroundColor: showLayers[0] ? 'white' : '#f43f5e' }}></span>
                X1 = X(e1 e1T) — 水平方向投影
              </button>
              <button
                onClick={() => toggleLayer(1)}
                className={`w-full py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
                  showLayers[1] ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                <span className="w-4 h-4 rounded" style={{ backgroundColor: showLayers[1] ? 'white' : '#3b82f6' }}></span>
                X2 = X(e2 e2T) — 垂直方向投影
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">投影矩阵</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-rose-50 rounded p-3 text-center">
                <div className="text-xs text-rose-600 mb-1">e1 e1T</div>
                <div className="font-mono text-sm text-rose-700">[1,0; 0,0]</div>
              </div>
              <div className="bg-blue-50 rounded p-3 text-center">
                <div className="text-xs text-blue-600 mb-1">e2 e2T</div>
                <div className="font-mono text-sm text-blue-700">[0,0; 0,1]</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-700 mb-2">叠加公式</div>
            <div className="font-mono text-xs text-amber-600 bg-white/50 rounded p-2">
              X = X1 + X2<br/>
              = X(e1 e1T) + X(e2 e2T)<br/>
              = X(e1 e1T + e2 e2T)<br/>
              = X . I = X
            </div>
          </div>

          <div className={`rounded-lg p-4 ${showLayers[0] && showLayers[1] ? 'bg-emerald-100' : 'bg-slate-100'}`}>
            <div className="text-sm font-medium mb-1" style={{ color: showLayers[0] && showLayers[1] ? '#059669' : '#64748b' }}>
              {showLayers[0] && showLayers[1] ? '完美还原原始数据' : '部分投影（信息丢失）'}
            </div>
            <div className="text-xs" style={{ color: showLayers[0] && showLayers[1] ? '#10b981' : '#94a3b8' }}>
              当前显示: {showLayers[0] ? 'X1' : ''}{showLayers[0] && showLayers[1] ? ' + ' : ''}{showLayers[1] ? 'X2' : ''}
              {!showLayers[0] && !showLayers[1] ? '无' : ''}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 360 360" className="w-full">
            <defs>
              <pattern id="gridLS2" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="360" height="360" fill="url(#gridLS2)" />

            <line x1="20" y1={cy} x2="340" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="340" stroke="#94a3b8" strokeWidth="1" />

            {showLayers[0] && layer1.map((p, i) => {
              const s = toScreen(p.x, p.y);
              return <circle key={`l1-${i}`} cx={s.x} cy={s.y} r="5" fill="#f43f5e" opacity="0.6" />;
            })}

            {showLayers[1] && layer2.map((p, i) => {
              const s = toScreen(p.x, p.y);
              return <circle key={`l2-${i}`} cx={s.x} cy={s.y} r="5" fill="#3b82f6" opacity="0.6" />;
            })}

            {data.map((p, i) => {
              const orig = toScreen(p.x, p.y);
              const recon = toScreen(reconstructed[i].x, reconstructed[i].y);
              return (
                <g key={i}>
                  <circle cx={orig.x} cy={orig.y} r="8" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
                  <circle cx={recon.x} cy={recon.y} r="6" fill="#10b981" stroke="white" strokeWidth="1.5" />
                  {(showLayers[0] !== showLayers[1] || (!showLayers[0] && !showLayers[1])) && (
                    <line x1={orig.x} y1={orig.y} x2={recon.x} y2={recon.y}
                      stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                  )}
                </g>
              );
            })}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            <g transform="translate(250, 20)">
              <rect width="100" height="70" fill="white" fillOpacity="0.95" rx="5" stroke="#e2e8f0" />
              <circle cx="15" cy="15" r="4" fill="none" stroke="#f59e0b" strokeWidth="2" />
              <text x="25" y="18" fontSize="10" fill="#64748b">原始 X</text>
              <circle cx="15" cy="35" r="4" fill="#10b981" />
              <text x="25" y="38" fontSize="10" fill="#64748b">重建</text>
              <circle cx="15" cy="55" r="3" fill="#f43f5e" opacity="0.6" />
              <circle cx="25" cy="55" r="3" fill="#3b82f6" opacity="0.6" />
              <text x="35" y="58" fontSize="10" fill="#64748b">分量</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心理解</strong>：数据矩阵可分解为多个秩-1矩阵的和。每个分量 Xj 是数据在 vj 方向上的投影。
        所有分量叠加完美还原原始数据。
      </div>
    </div>
  );
}
