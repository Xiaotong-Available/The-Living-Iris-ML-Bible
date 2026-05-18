'use client';
import { useState } from 'react';

export default function ConicRotationPlay() {
  const [A, setA] = useState(1);
  const [B, setB] = useState(2);
  const [C, setC] = useState(1);

  // General conic: Ax² + Bxy + Cy² = 1
  // Rotation angle to eliminate xy term: tan(2θ) = B / (A - C)
  const rotationAngle = A !== C ? Math.atan2(B, A - C) / 2 : Math.PI / 4;
  const angleDeg = rotationAngle * 180 / Math.PI;

  // After rotation, new coefficients A' and C' (no B')
  const cos2t = Math.cos(2 * rotationAngle);
  const sin2t = Math.sin(2 * rotationAngle);
  const APrime = (A + C) / 2 + (A - C) / 2 * cos2t + B / 2 * sin2t;
  const CPrime = (A + C) / 2 - (A - C) / 2 * cos2t - B / 2 * sin2t;

  // Discriminant
  const discriminant = B * B - 4 * A * C;
  let conicType = '';
  if (discriminant < -0.01) conicType = '椭圆';
  else if (discriminant > 0.01) conicType = '双曲线';
  else conicType = '抛物线';

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate conic curve points
  const generateConicPoints = (rotated: boolean) => {
    const points: string[] = [];
    const steps = 100;
    
    if (discriminant < 0) {
      // Ellipse
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 2 * Math.PI;
        let x, y;
        if (rotated) {
          const rx = 1 / Math.sqrt(Math.abs(APrime));
          const ry = 1 / Math.sqrt(Math.abs(CPrime));
          x = rx * Math.cos(t);
          y = ry * Math.sin(t);
        } else {
          const rx = 1 / Math.sqrt(Math.abs(APrime));
          const ry = 1 / Math.sqrt(Math.abs(CPrime));
          const xr = rx * Math.cos(t);
          const yr = ry * Math.sin(t);
          x = xr * Math.cos(rotationAngle) - yr * Math.sin(rotationAngle);
          y = xr * Math.sin(rotationAngle) + yr * Math.cos(rotationAngle);
        }
        const p = toScreen(x, y);
        points.push(`${p.x},${p.y}`);
      }
    }
    return points.join(' ');
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 坐标旋转消去交叉项</h3>
        <p className="text-sm text-slate-500">旋转坐标轴使 xy 项系数变为 0</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">原始方程参数</div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">A = {A}</span>
                <input type="range" min="-2" max="3" step="0.1" value={A}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">B = {B}</span>
                <input type="range" min="-3" max="3" step="0.1" value={B}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10">C = {C}</span>
                <input type="range" min="-2" max="3" step="0.1" value={C}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="flex-1 accent-violet-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">原方程</div>
              <div className="font-mono text-xs mt-1">
                {A}x² + {B}xy + {C}y² = 1
              </div>
            </div>
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-xs text-violet-600">标准形式</div>
              <div className="font-mono text-xs mt-1">
                {APrime.toFixed(2)}x'² + {CPrime.toFixed(2)}y'² = 1
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-violet-400 to-purple-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">旋转角度 θ</div>
            <div className="text-2xl font-bold">{angleDeg.toFixed(1)}°</div>
            <div className="text-xs opacity-80 mt-1">
              tan(2θ) = B/(A-C) = {B}/{(A-C).toFixed(1)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">判别式 Δ</div>
              <div className="text-lg font-bold text-slate-700">{discriminant.toFixed(2)}</div>
              <div className="text-xs text-slate-400">B² - 4AC</div>
            </div>
            <div className={`rounded-lg p-3 ${
              conicType === '椭圆' ? 'bg-emerald-50' : conicType === '双曲线' ? 'bg-rose-50' : 'bg-amber-50'
            }`}>
              <div className="text-xs text-slate-500">曲线类型</div>
              <div className={`text-lg font-bold ${
                conicType === '椭圆' ? 'text-emerald-600' : conicType === '双曲线' ? 'text-rose-600' : 'text-amber-600'
              }`}>{conicType}</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">旋转变换</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2">
              x = x'cos θ - y'sin θ<br/>
              y = x'sin θ + y'cos θ
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCR" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCR)" />

            {/* Original axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Rotated axes */}
            <line x1={cx - 130 * Math.cos(rotationAngle)} y1={cy + 130 * Math.sin(rotationAngle)}
              x2={cx + 130 * Math.cos(rotationAngle)} y2={cy - 130 * Math.sin(rotationAngle)}
              stroke="#8b5cf6" strokeWidth="2" strokeDasharray="5 3" />
            <line x1={cx - 130 * Math.cos(rotationAngle + Math.PI/2)} y1={cy + 130 * Math.sin(rotationAngle + Math.PI/2)}
              x2={cx + 130 * Math.cos(rotationAngle + Math.PI/2)} y2={cy - 130 * Math.sin(rotationAngle + Math.PI/2)}
              stroke="#8b5cf6" strokeWidth="2" strokeDasharray="5 3" />

            {/* Conic curve */}
            {discriminant < 0 && APrime > 0 && CPrime > 0 && (
              <ellipse cx={cx} cy={cy}
                rx={scale / Math.sqrt(APrime)} ry={scale / Math.sqrt(CPrime)}
                fill="none" stroke="#8b5cf6" strokeWidth="3"
                transform={`rotate(${-angleDeg} ${cx} ${cy})`} />
            )}

            {/* Rotation arc */}
            {Math.abs(angleDeg) > 1 && (
              <path d={`M ${cx + 40} ${cy} A 40 40 0 ${Math.abs(angleDeg) > 90 ? 1 : 0} ${angleDeg > 0 ? 0 : 1} ${cx + 40 * Math.cos(rotationAngle)} ${cy - 40 * Math.sin(rotationAngle)}`}
                fill="none" stroke="#f59e0b" strokeWidth="2" />
            )}

            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Axis labels */}
            <text x="275" y={cy - 5} fontSize="12" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="12" fill="#64748b">y</text>
            <text x={cx + 120 * Math.cos(rotationAngle)} y={cy - 120 * Math.sin(rotationAngle) - 5}
              fontSize="12" fill="#8b5cf6">x'</text>
            <text x={cx + 120 * Math.cos(rotationAngle + Math.PI/2) + 5} y={cy - 120 * Math.sin(rotationAngle + Math.PI/2)}
              fontSize="12" fill="#8b5cf6">y'</text>
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            紫色虚线 = 旋转后的新坐标轴
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心思想</strong>：通过正交变换（旋转），将二次型化为标准形式，消去交叉项 xy。
      </div>
    </div>
  );
}
