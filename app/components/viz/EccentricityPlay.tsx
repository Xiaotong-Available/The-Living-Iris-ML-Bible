'use client';
import { useState } from 'react';

export default function EccentricityPlay() {
  const [eccentricity, setEccentricity] = useState(0.6);

  // e = c/a for ellipse and hyperbola
  // e < 1: ellipse, e = 1: parabola, e > 1: hyperbola
  const a = 2;
  let conicType = '';
  let c = 0;
  let b = 0;

  if (eccentricity < 0.99) {
    conicType = '椭圆';
    c = eccentricity * a;
    b = Math.sqrt(a * a - c * c);
  } else if (eccentricity <= 1.01) {
    conicType = '抛物线';
    c = a;
    b = 0;
  } else {
    conicType = '双曲线';
    c = eccentricity * a;
    b = Math.sqrt(c * c - a * a);
  }

  // Shape description
  let shapeDesc = '';
  if (eccentricity < 0.1) shapeDesc = '接近圆形';
  else if (eccentricity < 0.5) shapeDesc = '较圆的椭圆';
  else if (eccentricity < 0.9) shapeDesc = '较扁的椭圆';
  else if (eccentricity < 0.99) shapeDesc = '非常扁的椭圆';
  else if (eccentricity <= 1.01) shapeDesc = '开口曲线';
  else if (eccentricity < 1.5) shapeDesc = '开口较大的双曲线';
  else shapeDesc = '接近渐近线的双曲线';

  const scale = 35;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Comparison conics for different e values
  const samples = [
    { e: 0, name: '圆', color: '#3b82f6' },
    { e: 0.5, name: 'e=0.5', color: '#10b981' },
    { e: 0.8, name: 'e=0.8', color: '#f59e0b' },
    { e: 1, name: 'e=1', color: '#8b5cf6' },
    { e: 1.5, name: 'e=1.5', color: '#ef4444' },
  ];

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 离心率与曲线形状</h3>
        <p className="text-sm text-slate-500">e = c/a 决定曲线的"扁"或"开"</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              离心率 e = {eccentricity.toFixed(2)}
            </div>
            <input type="range" min="0" max="2" step="0.01" value={eccentricity}
              onChange={(e) => setEccentricity(parseFloat(e.target.value))}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-fuchsia-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0 (圆)</span>
              <span>1 (抛物线)</span>
              <span>2</span>
            </div>
            {/* Visual scale */}
            <div className="mt-2 h-2 rounded-full bg-gradient-to-r from-blue-400 via-amber-400 to-red-400 relative">
              <div className="absolute w-3 h-3 bg-white border-2 border-fuchsia-500 rounded-full -top-0.5"
                style={{ left: `${Math.min(eccentricity / 2 * 100, 100)}%`, transform: 'translateX(-50%)' }} />
            </div>
          </div>

          <div className="bg-gradient-to-r from-fuchsia-400 to-pink-400 rounded-lg p-4 text-white">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm opacity-90">曲线类型</div>
                <div className="text-2xl font-bold">{conicType}</div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">形状</div>
                <div className="text-sm font-medium">{shapeDesc}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className={`rounded-lg p-2 text-center ${eccentricity < 0.99 ? 'bg-blue-100 ring-2 ring-blue-400' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">e {'<'} 1</div>
              <div className={`font-bold ${eccentricity < 0.99 ? 'text-blue-600' : 'text-slate-400'}`}>椭圆</div>
            </div>
            <div className={`rounded-lg p-2 text-center ${Math.abs(eccentricity - 1) < 0.02 ? 'bg-purple-100 ring-2 ring-purple-400' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">e = 1</div>
              <div className={`font-bold ${Math.abs(eccentricity - 1) < 0.02 ? 'text-purple-600' : 'text-slate-400'}`}>抛物线</div>
            </div>
            <div className={`rounded-lg p-2 text-center ${eccentricity > 1.01 ? 'bg-red-100 ring-2 ring-red-400' : 'bg-slate-50'}`}>
              <div className="text-xs text-slate-500">e {'>'} 1</div>
              <div className={`font-bold ${eccentricity > 1.01 ? 'text-red-600' : 'text-slate-400'}`}>双曲线</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">离心率对照表</div>
            <div className="grid grid-cols-5 gap-1 text-xs">
              {samples.map(s => (
                <div key={s.e} className="text-center p-1 rounded" style={{ backgroundColor: s.color + '20' }}>
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: s.color }} />
                  <div style={{ color: s.color }}>{s.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">天体轨道</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 地球: e ≈ 0.017（近圆）</div>
              <div>• 火星: e ≈ 0.093</div>
              <div>• 彗星: e 接近 1（抛物线逃逸）</div>
              <div>• 系外物体: e {'>'} 1（双曲线轨道）</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridEP" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridEP)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Reference conics with different e */}
            {samples.filter(s => s.e < 1 && s.e > 0).map(s => {
              const sC = s.e * a;
              const sB = Math.sqrt(a * a - sC * sC);
              return (
                <ellipse key={s.e} cx={cx} cy={cy}
                  rx={a * scale} ry={sB * scale}
                  fill="none" stroke={s.color} strokeWidth="1" opacity="0.4" />
              );
            })}

            {/* Current conic */}
            {eccentricity < 0.99 && (
              <ellipse cx={cx} cy={cy}
                rx={a * scale} ry={b * scale}
                fill="#d946ef30" stroke="#d946ef" strokeWidth="3" />
            )}

            {Math.abs(eccentricity - 1) < 0.02 && (
              <path d={`M ${toScreen(-2, -2.5).x} ${toScreen(-2, -2.5).y} 
                Q ${toScreen(2, 0).x} ${toScreen(2, 0).y} 
                ${toScreen(-2, 2.5).x} ${toScreen(-2, 2.5).y}`}
                fill="none" stroke="#8b5cf6" strokeWidth="3" />
            )}

            {eccentricity > 1.01 && (
              <>
                <path d={`M ${toScreen(a * 0.9, -2.5).x} ${toScreen(a * 0.9, -2.5).y} 
                  Q ${toScreen(a * 0.7, 0).x} ${toScreen(a * 0.7, 0).y} 
                  ${toScreen(a * 0.9, 2.5).x} ${toScreen(a * 0.9, 2.5).y}`}
                  fill="none" stroke="#ef4444" strokeWidth="3" />
                <path d={`M ${toScreen(-a * 0.9, -2.5).x} ${toScreen(-a * 0.9, -2.5).y} 
                  Q ${toScreen(-a * 0.7, 0).x} ${toScreen(-a * 0.7, 0).y} 
                  ${toScreen(-a * 0.9, 2.5).x} ${toScreen(-a * 0.9, 2.5).y}`}
                  fill="none" stroke="#ef4444" strokeWidth="3" />
              </>
            )}

            {/* Focus */}
            <circle cx={toScreen(c, 0).x} cy={toScreen(c, 0).y} r="5" fill="#ef4444" stroke="white" strokeWidth="2" />
            <text x={toScreen(c, 0).x + 8} y={toScreen(c, 0).y - 5} fontSize="10" fill="#ef4444">F</text>

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            {/* e value label */}
            <text x="240" y="30" fontSize="14" fill="#d946ef" fontWeight="600">e = {eccentricity.toFixed(2)}</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            e 越大，曲线越"开"
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>物理意义</strong>：离心率决定轨道形状——e=0 是圆，0{'<'}e{'<'}1 是椭圆（束缚轨道），e≥1 是逃逸轨道。
      </div>
    </div>
  );
}
