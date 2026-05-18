'use client';
import { useState } from 'react';

export default function ConvexityPlay() {
  const [t, setT] = useState(0.5);
  const [funcType, setFuncType] = useState<'convex' | 'concave' | 'neither'>('convex');

  // Convex: f(tx + (1-t)y) ≤ t·f(x) + (1-t)·f(y)
  // For demonstration, use specific functions
  
  const x1 = -1.5, x2 = 1.5;
  
  const getY = (x: number) => {
    if (funcType === 'convex') return x * x; // f(x) = x²
    if (funcType === 'concave') return -x * x + 3; // f(x) = -x² + 3
    return Math.sin(x * 2) + 1.5; // non-convex
  };

  const y1 = getY(x1);
  const y2 = getY(x2);
  
  // Interpolated point
  const xMid = t * x1 + (1 - t) * x2;
  const yMidCurve = getY(xMid); // Point on curve
  const yMidLine = t * y1 + (1 - t) * y2; // Point on secant line

  // Check Jensen's inequality
  const isConvexPoint = yMidCurve <= yMidLine + 0.05;
  const isConcavePoint = yMidCurve >= yMidLine - 0.05;

  const scale = 40;
  const cx = 150, cy = 180;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Generate curve points
  const generateCurve = () => {
    const points: string[] = [];
    for (let x = -2.5; x <= 2.5; x += 0.1) {
      const y = getY(x);
      const p = toScreen(x, y);
      points.push(`${p.x},${p.y}`);
    }
    return points.join(' ');
  };

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 凸性与 Jensen 不等式</h3>
        <p className="text-sm text-slate-500">f(tx + (1-t)y) ≤ t·f(x) + (1-t)·f(y)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">函数类型</div>
            <div className="flex gap-2">
              <button onClick={() => setFuncType('convex')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  funcType === 'convex' ? 'bg-teal-500 text-white' : 'bg-slate-100'
                }`}>凸函数 x²</button>
              <button onClick={() => setFuncType('concave')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  funcType === 'concave' ? 'bg-teal-500 text-white' : 'bg-slate-100'
                }`}>凹函数 -x²</button>
              <button onClick={() => setFuncType('neither')}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  funcType === 'neither' ? 'bg-teal-500 text-white' : 'bg-slate-100'
                }`}>非凸非凹</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">插值参数 t = {t.toFixed(2)}</div>
            <input type="range" min="0" max="1" step="0.01" value={t}
              onChange={(e) => setT(parseFloat(e.target.value))}
              className="w-full accent-teal-500" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>x₁ = {x1}</span>
              <span>x₂ = {x2}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">曲线上的值</div>
              <div className="text-lg font-bold text-teal-600">f(x_t) = {yMidCurve.toFixed(2)}</div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-xs text-slate-500">弦上的值</div>
              <div className="text-lg font-bold text-orange-600">线性插值 = {yMidLine.toFixed(2)}</div>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${
            funcType === 'convex' ? 'bg-teal-100' : 
            funcType === 'concave' ? 'bg-rose-100' : 'bg-amber-100'
          }`}>
            <div className={`text-sm font-bold ${
              funcType === 'convex' ? 'text-teal-700' : 
              funcType === 'concave' ? 'text-rose-700' : 'text-amber-700'
            }`}>
              {funcType === 'convex' && '✓ 凸函数：曲线在弦下方'}
              {funcType === 'concave' && '✓ 凹函数：曲线在弦上方'}
              {funcType === 'neither' && '✗ 非凸非凹：曲线穿过弦'}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              差值: {(yMidCurve - yMidLine).toFixed(3)}
              {funcType === 'convex' && ' ≤ 0'}
              {funcType === 'concave' && ' ≥ 0'}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">凸性与正定性</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 二次函数 f(x) = xᵀAx 凸 ⟺ A 半正定</div>
              <div>• 二次函数 f(x) = xᵀAx 严格凸 ⟺ A 正定</div>
              <div>• 凸函数的局部极小 = 全局极小</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 280" className="w-full">
            <defs>
              <pattern id="gridCV" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="280" fill="url(#gridCV)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="260" stroke="#94a3b8" strokeWidth="1" />

            {/* Function curve */}
            <polyline points={generateCurve()}
              fill="none" stroke="#0d9488" strokeWidth="3" />

            {/* Secant line */}
            <line x1={toScreen(x1, y1).x} y1={toScreen(x1, y1).y}
              x2={toScreen(x2, y2).x} y2={toScreen(x2, y2).y}
              stroke="#f97316" strokeWidth="2" strokeDasharray="5 3" />

            {/* Endpoint markers */}
            <circle cx={toScreen(x1, y1).x} cy={toScreen(x1, y1).y}
              r="6" fill="#0d9488" stroke="white" strokeWidth="2" />
            <circle cx={toScreen(x2, y2).x} cy={toScreen(x2, y2).y}
              r="6" fill="#0d9488" stroke="white" strokeWidth="2" />

            {/* Interpolated point on curve */}
            <circle cx={toScreen(xMid, yMidCurve).x} cy={toScreen(xMid, yMidCurve).y}
              r="7" fill="#0d9488" stroke="white" strokeWidth="2" />

            {/* Interpolated point on line */}
            <circle cx={toScreen(xMid, yMidLine).x} cy={toScreen(xMid, yMidLine).y}
              r="7" fill="#f97316" stroke="white" strokeWidth="2" />

            {/* Vertical line connecting the two points */}
            <line x1={toScreen(xMid, yMidCurve).x} y1={toScreen(xMid, yMidCurve).y}
              x2={toScreen(xMid, yMidLine).x} y2={toScreen(xMid, yMidLine).y}
              stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />

            {/* Labels */}
            <text x={toScreen(x1, y1).x - 15} y={toScreen(x1, y1).y - 10}
              fontSize="10" fill="#0d9488">x₁</text>
            <text x={toScreen(x2, y2).x + 5} y={toScreen(x2, y2).y - 10}
              fontSize="10" fill="#0d9488">x₂</text>
            <text x={toScreen(xMid, yMidCurve).x + 10} y={toScreen(xMid, yMidCurve).y}
              fontSize="9" fill="#0d9488">f(x_t)</text>
            <text x={toScreen(xMid, yMidLine).x + 10} y={toScreen(xMid, yMidLine).y}
              fontSize="9" fill="#f97316">线性</text>
          </svg>
          <div className="flex justify-center gap-4 mt-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-teal-500 rounded"></div>
              <span className="text-slate-500">函数曲线</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-orange-500 rounded" style={{ borderStyle: 'dashed' }}></div>
              <span className="text-slate-500">弦（线性插值）</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心性质</strong>：凸函数的弦总在曲线上方，这保证了梯度下降找到全局最优。
      </div>
    </div>
  );
}
