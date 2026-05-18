'use client';
import { useState } from 'react';

export default function ConicFocalPlay() {
  const [conicType, setConicType] = useState<'ellipse' | 'hyperbola' | 'parabola'>('ellipse');
  const [a, setA] = useState(2);
  const [b, setB] = useState(1.5);

  // Focal properties
  // Ellipse: c² = a² - b² (a > b), foci at (±c, 0)
  // Hyperbola: c² = a² + b², foci at (±c, 0)
  // Parabola: focus at (p, 0), directrix at x = -p

  let c = 0;
  let eccentricity = 0;
  let focalProperty = '';

  if (conicType === 'ellipse') {
    const aVal = Math.max(a, b);
    const bVal = Math.min(a, b);
    c = Math.sqrt(aVal * aVal - bVal * bVal);
    eccentricity = c / aVal;
    focalProperty = 'PF₁ + PF₂ = 2a（常数）';
  } else if (conicType === 'hyperbola') {
    c = Math.sqrt(a * a + b * b);
    eccentricity = c / a;
    focalProperty = '|PF₁ - PF₂| = 2a（常数）';
  } else {
    c = a / 2; // p = a/2 for parabola y² = 2px
    eccentricity = 1;
    focalProperty = 'PF = 到准线距离';
  }

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Sample point on curve
  const sampleAngle = Math.PI / 3;
  let samplePoint = { x: 0, y: 0 };
  if (conicType === 'ellipse') {
    samplePoint = { x: a * Math.cos(sampleAngle), y: b * Math.sin(sampleAngle) };
  } else if (conicType === 'hyperbola') {
    samplePoint = { x: a / Math.cos(sampleAngle) * 0.8, y: b * Math.tan(sampleAngle) * 0.5 };
  } else {
    samplePoint = { x: 1.5, y: Math.sqrt(2 * a * 1.5) };
  }

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 焦点与准线</h3>
        <p className="text-sm text-slate-500">圆锥曲线的焦点性质</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">曲线类型</div>
            <div className="flex gap-2">
              {(['ellipse', 'hyperbola', 'parabola'] as const).map(t => (
                <button key={t} onClick={() => setConicType(t)}
                  className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                    conicType === t ? 'bg-emerald-500 text-white' : 'bg-slate-100'
                  }`}>
                  {t === 'ellipse' ? '椭圆' : t === 'hyperbola' ? '双曲线' : '抛物线'}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">参数调节</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">a = {a.toFixed(1)}</span>
                <input type="range" min="1" max="3" step="0.1" value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500" />
              </div>
              {conicType !== 'parabola' && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-10">b = {b.toFixed(1)}</span>
                  <input type="range" min="0.5" max="2.5" step="0.1" value={b}
                    onChange={(e) => setB(parseFloat(e.target.value))}
                    className="flex-1 accent-emerald-500" />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-xs text-emerald-600">焦距 c</div>
              <div className="text-xl font-bold text-emerald-700">{c.toFixed(2)}</div>
              <div className="text-xs text-emerald-500">
                {conicType === 'ellipse' && '√(a²-b²)'}
                {conicType === 'hyperbola' && '√(a²+b²)'}
                {conicType === 'parabola' && 'p/2'}
              </div>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-xs text-teal-600">离心率 e</div>
              <div className="text-xl font-bold text-teal-700">{eccentricity.toFixed(3)}</div>
              <div className="text-xs text-teal-500">
                {conicType === 'ellipse' && '0 < e < 1'}
                {conicType === 'hyperbola' && 'e > 1'}
                {conicType === 'parabola' && 'e = 1'}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">焦点性质</div>
            <div className="text-lg font-bold mt-1">{focalProperty}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">几何定义</div>
            <div className="text-xs text-slate-600 space-y-1">
              {conicType === 'ellipse' && <div>椭圆：到两焦点距离之<strong>和</strong>为常数</div>}
              {conicType === 'hyperbola' && <div>双曲线：到两焦点距离之<strong>差</strong>为常数</div>}
              {conicType === 'parabola' && <div>抛物线：到焦点和准线距离<strong>相等</strong></div>}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCF" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCF)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Draw conic */}
            {conicType === 'ellipse' && (
              <ellipse cx={cx} cy={cy} rx={a * scale} ry={b * scale}
                fill="#10b98120" stroke="#10b981" strokeWidth="2" />
            )}

            {conicType === 'hyperbola' && (
              <>
                <path d={`M ${toScreen(a, -2).x} ${toScreen(a, -2).y} 
                  Q ${toScreen(a * 0.8, 0).x} ${toScreen(a * 0.8, 0).y} 
                  ${toScreen(a, 2).x} ${toScreen(a, 2).y}`}
                  fill="none" stroke="#10b981" strokeWidth="2" />
                <path d={`M ${toScreen(-a, -2).x} ${toScreen(-a, -2).y} 
                  Q ${toScreen(-a * 0.8, 0).x} ${toScreen(-a * 0.8, 0).y} 
                  ${toScreen(-a, 2).x} ${toScreen(-a, 2).y}`}
                  fill="none" stroke="#10b981" strokeWidth="2" />
              </>
            )}

            {conicType === 'parabola' && (
              <path d={`M ${toScreen(0, -2.5).x} ${toScreen(0, -2.5).y} 
                Q ${toScreen(3, 0).x} ${toScreen(3, 0).y} 
                ${toScreen(0, 2.5).x} ${toScreen(0, 2.5).y}`}
                fill="none" stroke="#10b981" strokeWidth="2" />
            )}

            {/* Foci */}
            {conicType !== 'parabola' && (
              <>
                <circle cx={toScreen(c, 0).x} cy={toScreen(c, 0).y} r="5" fill="#ef4444" stroke="white" strokeWidth="2" />
                <circle cx={toScreen(-c, 0).x} cy={toScreen(-c, 0).y} r="5" fill="#ef4444" stroke="white" strokeWidth="2" />
                <text x={toScreen(c, 0).x} y={toScreen(c, 0).y - 10} fontSize="10" fill="#ef4444" textAnchor="middle">F₁</text>
                <text x={toScreen(-c, 0).x} y={toScreen(-c, 0).y - 10} fontSize="10" fill="#ef4444" textAnchor="middle">F₂</text>
              </>
            )}

            {conicType === 'parabola' && (
              <>
                <circle cx={toScreen(c, 0).x} cy={toScreen(c, 0).y} r="5" fill="#ef4444" stroke="white" strokeWidth="2" />
                <text x={toScreen(c, 0).x + 10} y={toScreen(c, 0).y} fontSize="10" fill="#ef4444">F</text>
                {/* Directrix */}
                <line x1={toScreen(-c, -3).x} y1={toScreen(-c, -3).y}
                  x2={toScreen(-c, 3).x} y2={toScreen(-c, 3).y}
                  stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 3" />
                <text x={toScreen(-c, 2.5).x - 15} y={toScreen(-c, 2.5).y} fontSize="10" fill="#3b82f6">准线</text>
              </>
            )}

            {/* Sample point and distances */}
            {conicType === 'ellipse' && (
              <>
                <circle cx={toScreen(samplePoint.x, samplePoint.y).x} cy={toScreen(samplePoint.x, samplePoint.y).y}
                  r="6" fill="#f59e0b" stroke="white" strokeWidth="2" />
                <line x1={toScreen(samplePoint.x, samplePoint.y).x} y1={toScreen(samplePoint.x, samplePoint.y).y}
                  x2={toScreen(c, 0).x} y2={toScreen(c, 0).y}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
                <line x1={toScreen(samplePoint.x, samplePoint.y).x} y1={toScreen(samplePoint.x, samplePoint.y).y}
                  x2={toScreen(-c, 0).x} y2={toScreen(-c, 0).y}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
                <text x={toScreen(samplePoint.x, samplePoint.y).x + 10} y={toScreen(samplePoint.x, samplePoint.y).y - 5}
                  fontSize="10" fill="#f59e0b">P</text>
              </>
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            红点=焦点，蓝线=准线，橙点=曲线上的点
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>统一定义</strong>：圆锥曲线是到焦点距离与到准线距离之比（离心率）为常数的点的轨迹。
      </div>
    </div>
  );
}
