'use client';
import { useState, useRef } from 'react';

export default function WhyGradientPlay() {
  const [mode, setMode] = useState<'explore' | 'descent'>('explore');
  const [position, setPosition] = useState({ x: 0.5, y: 0.8 });
  const [path, setPath] = useState<{ x: number; y: number }[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Function: f(x,y) = x² + y² (simple bowl)
  const f = (x: number, y: number) => x * x + y * y;
  
  // Gradient: ∇f = [2x, 2y]
  const gradient = (x: number, y: number) => ({ x: 2 * x, y: 2 * y });
  
  const currentGrad = gradient(position.x, position.y);
  const gradMag = Math.sqrt(currentGrad.x ** 2 + currentGrad.y ** 2);
  const fValue = f(position.x, position.y);

  // Grid parameters
  const gridSize = 200;
  const cx = 150, cy = 150;
  const scale = 80;

  // Generate contour data
  const contours = [0.1, 0.3, 0.6, 1, 1.5, 2];

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || mode !== 'explore') return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 300 - cx) / scale;
    const y = -(((e.clientY - rect.top) / rect.height * 300 - cy) / scale);
    setPosition({ x: Math.max(-1.5, Math.min(1.5, x)), y: Math.max(-1.5, Math.min(1.5, y)) });
  };

  const runGradientDescent = () => {
    if (isRunning) return;
    setIsRunning(true);
    setPath([position]);
    
    let pos = { ...position };
    const lr = 0.1;
    const newPath = [pos];
    
    for (let i = 0; i < 20; i++) {
      const grad = gradient(pos.x, pos.y);
      pos = {
        x: pos.x - lr * grad.x,
        y: pos.y - lr * grad.y
      };
      newPath.push({ ...pos });
      if (Math.abs(pos.x) < 0.01 && Math.abs(pos.y) < 0.01) break;
    }
    
    // Animate path
    let step = 0;
    const interval = setInterval(() => {
      if (step < newPath.length) {
        setPath(newPath.slice(0, step + 1));
        setPosition(newPath[step]);
        step++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 200);
  };

  const reset = () => {
    setPosition({ x: 0.5, y: 0.8 });
    setPath([]);
    setIsRunning(false);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-orange-500/20 rounded-full text-orange-300 text-sm mb-2">
          🎮 梯度：函数增长最快的方向
        </div>
        <h3 className="text-xl font-bold">沿负梯度走，找到最低点！</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => { setMode('explore'); reset(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'explore' ? 'bg-orange-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔍 探索梯度
        </button>
        <button onClick={() => { setMode('descent'); reset(); }}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'descent' ? 'bg-orange-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ⬇️ 梯度下降
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Contour plot */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg ref={svgRef} viewBox="0 0 300 300" className="w-full cursor-crosshair" onClick={handleSvgClick}>
            {/* Background */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Contour lines */}
            {contours.map((c, i) => {
              const r = Math.sqrt(c) * scale;
              return (
                <circle key={i} cx={cx} cy={cy} r={r}
                  fill="none" stroke={`hsl(${200 + i * 20}, 70%, ${50 - i * 5}%)`} 
                  strokeWidth="1.5" opacity="0.7" />
              );
            })}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {/* Gradient descent path */}
            {path.length > 1 && (
              <polyline
                points={path.map(p => `${cx + p.x * scale},${cy - p.y * scale}`).join(' ')}
                fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4"
              />
            )}
            {path.map((p, i) => (
              <circle key={i} cx={cx + p.x * scale} cy={cy - p.y * scale}
                r="3" fill="#10b981" opacity={0.5 + i / path.length * 0.5} />
            ))}

            {/* Current position */}
            <circle cx={cx + position.x * scale} cy={cy - position.y * scale}
              r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />

            {/* Gradient arrow */}
            {gradMag > 0.1 && (
              <line 
                x1={cx + position.x * scale} y1={cy - position.y * scale}
                x2={cx + position.x * scale + currentGrad.x * 20} 
                y2={cy - position.y * scale - currentGrad.y * 20}
                stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrowGrad)" />
            )}

            {/* Negative gradient (descent direction) */}
            {gradMag > 0.1 && mode === 'descent' && (
              <line 
                x1={cx + position.x * scale} y1={cy - position.y * scale}
                x2={cx + position.x * scale - currentGrad.x * 20} 
                y2={cy - position.y * scale + currentGrad.y * 20}
                stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowDesc)" />
            )}

            {/* Minimum point */}
            <circle cx={cx} cy={cy} r="4" fill="#8b5cf6" />
            <text x={cx + 8} y={cy + 4} fontSize="10" fill="#8b5cf6">min</text>

            <defs>
              <marker id="arrowGrad" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#ef4444" />
              </marker>
              <marker id="arrowDesc" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>

            {/* Labels */}
            <text x="20" y="25" fontSize="10" fill="#94a3b8">f(x,y) = x² + y²</text>
            <text x="20" y="40" fontSize="9" fill="#ef4444">→ 梯度 ∇f（上坡方向）</text>
            {mode === 'descent' && (
              <text x="20" y="55" fontSize="9" fill="#10b981">→ -∇f（下降方向）</text>
            )}
          </svg>
        </div>

        {/* Right: Controls & Info */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">
              {mode === 'explore' ? '🔍 点击等高线图探索' : '⬇️ 梯度下降演示'}
            </div>
            
            {mode === 'explore' ? (
              <p className="text-sm text-slate-300 mb-4">
                点击图中任意位置，观察该点的<strong>梯度方向</strong>。<br/>
                梯度总是指向函数值增长最快的方向！
              </p>
            ) : (
              <div className="space-y-2">
                <button onClick={runGradientDescent} disabled={isRunning}
                  className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-600 rounded-lg font-medium transition">
                  {isRunning ? '下降中...' : '🚀 开始梯度下降'}
                </button>
                <button onClick={reset}
                  className="w-full py-2 bg-slate-600 hover:bg-slate-500 rounded-lg transition">
                  重置位置
                </button>
              </div>
            )}
          </div>

          {/* Current state */}
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400 mb-1">当前位置</div>
                <div className="font-mono text-amber-400">
                  ({position.x.toFixed(2)}, {position.y.toFixed(2)})
                </div>
              </div>
              <div className="text-center p-3 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400 mb-1">函数值 f</div>
                <div className="font-mono text-cyan-400">{fValue.toFixed(3)}</div>
              </div>
              <div className="text-center p-3 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400 mb-1">梯度 ∇f</div>
                <div className="font-mono text-red-400 text-sm">
                  [{currentGrad.x.toFixed(2)}, {currentGrad.y.toFixed(2)}]
                </div>
              </div>
              <div className="text-center p-3 bg-slate-800 rounded-lg">
                <div className="text-xs text-slate-400 mb-1">梯度模长</div>
                <div className="font-mono text-purple-400">{gradMag.toFixed(3)}</div>
              </div>
            </div>
          </div>

          {/* Insight */}
          <div className="bg-orange-500/20 border border-orange-500/30 rounded-xl p-4">
            <div className="font-bold text-orange-300 mb-2">💡 核心洞察</div>
            <p className="text-sm text-slate-300">
              <strong>梯度 ∇f</strong> = 各方向偏导数组成的向量<br/>
              <strong>方向</strong>：函数增长最快<br/>
              <strong>模长</strong>：最大变化率<br/>
              <strong>垂直于等高线</strong>！
            </p>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔺</div>
          <div className="font-bold text-red-300">∇f</div>
          <div className="text-xs text-slate-400">指向上坡最陡方向</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔻</div>
          <div className="font-bold text-emerald-300">-∇f</div>
          <div className="text-xs text-slate-400">梯度下降方向</div>
        </div>
        <div className="bg-purple-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">⭕</div>
          <div className="font-bold text-purple-300">‖∇f‖=0</div>
          <div className="text-xs text-slate-400">临界点（极值/鞍点）</div>
        </div>
      </div>
    </div>
  );
}
