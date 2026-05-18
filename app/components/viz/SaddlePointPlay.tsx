'use client';
import { useState } from 'react';

export default function SaddlePointPlay() {
  const [viewAngle, setViewAngle] = useState(45);

  // z = x² - y² (canonical saddle)
  // Gradient = 0 at origin, but it's neither max nor min
  
  const scale = 40;
  const cx = 150, cy = 150;

  // Generate saddle contours
  const generateHyperbola = (level: number, branch: 'right' | 'left') => {
    const points: string[] = [];
    const sign = branch === 'right' ? 1 : -1;
    
    for (let y = -2.5; y <= 2.5; y += 0.1) {
      const x2 = level + y * y;
      if (x2 >= 0) {
        const x = sign * Math.sqrt(x2);
        const px = cx + x * scale;
        const py = cy - y * scale;
        points.push(`${px},${py}`);
      }
    }
    return points.join(' ');
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 鞍点详解</h3>
        <p className="text-sm text-slate-500">z = x² - y²，沿不同方向凹凸性相反</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">鞍点特征</div>
            <div className="text-lg font-bold mt-1">∇f = 0，但既非极大也非极小</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">方向分析</div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 bg-emerald-50 rounded">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-emerald-700">沿 x 方向</div>
                  <div className="text-xs text-emerald-600">z = x²，开口向上（极小）</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 bg-rose-50 rounded">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-rose-700">沿 y 方向</div>
                  <div className="text-xs text-rose-600">z = -y²，开口向下（极大）</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">Hessian 矩阵</div>
            <div className="flex justify-center gap-4 items-center">
              <div className="border-l-2 border-r-2 border-slate-600 px-2">
                <div className="grid grid-cols-2 gap-1 text-center font-mono text-sm">
                  <div className="w-10 h-8 flex items-center justify-center bg-emerald-100 rounded">2</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 rounded">0</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-slate-100 rounded">0</div>
                  <div className="w-10 h-8 flex items-center justify-center bg-rose-100 rounded">-2</div>
                </div>
              </div>
              <div className="text-sm text-slate-600">
                <div>λ₁ = 2 {'>'} 0</div>
                <div>λ₂ = -2 {'<'} 0</div>
              </div>
            </div>
            <div className="text-xs text-amber-600 text-center mt-2">
              特征值异号 → 不定 → 鞍点
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">深度学习中的鞍点</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 高维空间中鞍点比局部极小更常见</div>
              <div>• 梯度下降可能在鞍点附近减速</div>
              <div>• 动量、Adam 等方法帮助逃逸鞍点</div>
              <div>• 鞍点不是真正的障碍（除平坦区域）</div>
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-3">
            <div className="text-sm font-medium text-amber-700">判断条件</div>
            <div className="text-xs text-amber-600 mt-1">
              ∇f(x*) = 0 且 Hessian 不定 ⟺ 鞍点
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-2">等高线图</div>
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridSP" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridSP)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Asymptotes (z=0 curves: x² = y² → y = ±x) */}
            <line x1={cx - 100} y1={cy + 100} x2={cx + 100} y2={cy - 100}
              stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
            <line x1={cx - 100} y1={cy - 100} x2={cx + 100} y2={cy + 100}
              stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

            {/* Positive level curves (z > 0, hyperbola opening left-right) */}
            {[0.5, 1.5, 3].map((level, i) => (
              <g key={`pos-${i}`}>
                <polyline points={generateHyperbola(level, 'right')}
                  fill="none" stroke="#10b981" strokeWidth="2" opacity={0.4 + i * 0.2} />
                <polyline points={generateHyperbola(level, 'left')}
                  fill="none" stroke="#10b981" strokeWidth="2" opacity={0.4 + i * 0.2} />
              </g>
            ))}

            {/* Negative level curves (z < 0, hyperbola opening up-down) */}
            {[0.5, 1.5, 3].map((level, i) => {
              const points1: string[] = [];
              const points2: string[] = [];
              for (let x = -2.5; x <= 2.5; x += 0.1) {
                const y2 = x * x + level;
                if (y2 >= 0) {
                  const y = Math.sqrt(y2);
                  points1.push(`${cx + x * scale},${cy - y * scale}`);
                  points2.push(`${cx + x * scale},${cy + y * scale}`);
                }
              }
              return (
                <g key={`neg-${i}`}>
                  <polyline points={points1.join(' ')}
                    fill="none" stroke="#ef4444" strokeWidth="2" opacity={0.4 + i * 0.2} />
                  <polyline points={points2.join(' ')}
                    fill="none" stroke="#ef4444" strokeWidth="2" opacity={0.4 + i * 0.2} />
                </g>
              );
            })}

            {/* Saddle point */}
            <circle cx={cx} cy={cy} r="8" fill="#f59e0b" stroke="white" strokeWidth="3" />

            {/* Direction arrows */}
            <line x1={cx} y1={cy} x2={cx + 50} y2={cy} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowG)" />
            <line x1={cx} y1={cy} x2={cx} y2={cy - 50} stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowR)" />
            
            <defs>
              <marker id="arrowG" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
              </marker>
              <marker id="arrowR" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
              </marker>
            </defs>

            {/* Labels */}
            <text x={cx + 55} y={cy + 5} fontSize="10" fill="#10b981">上升</text>
            <text x={cx + 5} y={cy - 55} fontSize="10" fill="#ef4444">下降</text>
            <text x="260" y="280" fontSize="10" fill="#64748b">x</text>
            <text x={cx + 5} y="25" fontSize="10" fill="#64748b">y</text>
          </svg>
          <div className="flex justify-center gap-6 mt-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-emerald-500 rounded"></div>
              <span className="text-slate-500">z {'>'} 0</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-1 bg-rose-500 rounded"></div>
              <span className="text-slate-500">z {'<'} 0</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>几何直观</strong>：鞍点像马鞍，沿一个方向是山谷，沿垂直方向是山脊。
      </div>
    </div>
  );
}
