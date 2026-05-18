'use client';
import { useState, useEffect } from 'react';

export default function GradientFlowPlay() {
  const [particles, setParticles] = useState<{x: number, y: number, id: number}[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [surfaceType, setSurfaceType] = useState<'bowl' | 'saddle'>('bowl');

  // Gradient flow: dx/dt = -∇f
  // Bowl: f = x² + y², grad = [2x, 2y]
  // Saddle: f = x² - y², grad = [2x, -2y]

  const getGradient = (x: number, y: number) => {
    if (surfaceType === 'bowl') {
      return { gx: 2 * x, gy: 2 * y };
    } else {
      return { gx: 2 * x, gy: -2 * y };
    }
  };

  // Initialize particles
  const initParticles = () => {
    const newParticles = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * 2 * Math.PI;
      const r = 1.8 + Math.random() * 0.3;
      newParticles.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        id: i
      });
    }
    setParticles(newParticles);
  };

  useEffect(() => {
    initParticles();
  }, [surfaceType]);

  useEffect(() => {
    if (!isRunning) return;
    
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => {
        const { gx, gy } = getGradient(p.x, p.y);
        const stepSize = 0.05;
        return {
          ...p,
          x: p.x - gx * stepSize,
          y: p.y - gy * stepSize
        };
      }));
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning, surfaceType]);

  const scale = 60;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 梯度流场</h3>
        <p className="text-sm text-slate-500">dx/dt = -∇f，粒子沿负梯度流动</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">曲面类型</div>
            <div className="flex gap-2">
              <button onClick={() => { setSurfaceType('bowl'); setIsRunning(false); }}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  surfaceType === 'bowl' ? 'bg-sky-500 text-white' : 'bg-slate-100'
                }`}>碗形（正定）</button>
              <button onClick={() => { setSurfaceType('saddle'); setIsRunning(false); }}
                className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                  surfaceType === 'saddle' ? 'bg-sky-500 text-white' : 'bg-slate-100'
                }`}>鞍形（不定）</button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 py-2 rounded-lg font-medium ${
                  isRunning ? 'bg-red-500 text-white' : 'bg-sky-500 text-white'
                }`}>
                {isRunning ? '⏸ 暂停' : '▶ 开始流动'}
              </button>
              <button onClick={initParticles}
                className="flex-1 py-2 rounded-lg bg-slate-100 font-medium">
                🔄 重置
              </button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${surfaceType === 'bowl' ? 'bg-emerald-100' : 'bg-amber-100'}`}>
            <div className={`text-sm font-bold ${surfaceType === 'bowl' ? 'text-emerald-700' : 'text-amber-700'}`}>
              {surfaceType === 'bowl' ? '✓ 所有粒子收敛到原点' : '⚠ 粒子沿一个方向逃逸'}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {surfaceType === 'bowl' 
                ? '正定：梯度流的全局吸引子是极小点'
                : '不定：鞍点只在某些方向稳定'
              }
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">梯度流方程</div>
            <div className="font-mono text-sm bg-slate-50 rounded p-2 text-center">
              {surfaceType === 'bowl' 
                ? 'dx/dt = -2x, dy/dt = -2y'
                : 'dx/dt = -2x, dy/dt = +2y'
              }
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">物理意义</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 梯度流 = 能量最快下降路径</div>
              <div>• 正定：全局收敛到唯一极小</div>
              <div>• 不定：鞍点不稳定，会逃逸</div>
              <div>• 梯度下降是离散版梯度流</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridGF" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridGF)" />

            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Level curves */}
            {surfaceType === 'bowl' && (
              [0.5, 1, 1.5, 2].map((r, i) => (
                <circle key={i} cx={cx} cy={cy} r={r * scale}
                  fill="none" stroke="#0ea5e9" strokeWidth="1" opacity={0.3} />
              ))
            )}

            {surfaceType === 'saddle' && (
              <>
                <line x1={cx - 120} y1={cy - 120} x2={cx + 120} y2={cy + 120}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
                <line x1={cx - 120} y1={cy + 120} x2={cx + 120} y2={cy - 120}
                  stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
              </>
            )}

            {/* Vector field arrows */}
            {[-1.5, -0.75, 0, 0.75, 1.5].map(x =>
              [-1.5, -0.75, 0, 0.75, 1.5].map(y => {
                if (Math.abs(x) < 0.1 && Math.abs(y) < 0.1) return null;
                const { gx, gy } = getGradient(x, y);
                const mag = Math.sqrt(gx * gx + gy * gy);
                const nx = -gx / mag * 0.3;
                const ny = -gy / mag * 0.3;
                const p = toScreen(x, y);
                const pe = toScreen(x + nx, y + ny);
                return (
                  <line key={`${x}-${y}`}
                    x1={p.x} y1={p.y} x2={pe.x} y2={pe.y}
                    stroke="#94a3b8" strokeWidth="1" opacity="0.5"
                    markerEnd="url(#arrowGF)" />
                );
              })
            )}

            <defs>
              <marker id="arrowGF" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#94a3b8" />
              </marker>
            </defs>

            {/* Particles */}
            {particles.map(p => (
              <circle key={p.id}
                cx={toScreen(p.x, p.y).x}
                cy={toScreen(p.x, p.y).y}
                r="6"
                fill={surfaceType === 'bowl' ? '#0ea5e9' : '#f59e0b'}
                stroke="white" strokeWidth="2" />
            ))}

            {/* Critical point */}
            <circle cx={cx} cy={cy} r="5" fill="#374151" stroke="white" strokeWidth="2" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            箭头=负梯度方向，粒子沿此方向流动
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>深度学习视角</strong>：梯度下降训练神经网络，正定 Hessian 区域收敛快，鞍点区域需要动量逃逸。
      </div>
    </div>
  );
}
