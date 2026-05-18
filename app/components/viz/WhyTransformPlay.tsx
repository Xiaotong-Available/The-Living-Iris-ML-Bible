'use client';
import { useState, useEffect } from 'react';

type TransformType = 'identity' | 'rotate' | 'scale' | 'shear' | 'reflect' | 'custom';

export default function WhyTransformPlay() {
  const [transformType, setTransformType] = useState<TransformType>('identity');
  const [angle, setAngle] = useState(0);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const [shearK, setShearK] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [animProgress, setAnimProgress] = useState(0);

  // Animation
  useEffect(() => {
    if (!animating) return;
    const interval = setInterval(() => {
      setAnimProgress(p => {
        if (p >= 1) {
          setAnimating(false);
          return 1;
        }
        return p + 0.02;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [animating]);

  const startAnimation = () => {
    setAnimProgress(0);
    setAnimating(true);
  };

  // Get transformation matrix based on type
  const getMatrix = (t: number = 1): number[][] => {
    const rad = (angle * Math.PI / 180) * t;
    const sx = 1 + (scaleX - 1) * t;
    const sy = 1 + (scaleY - 1) * t;
    const k = shearK * t;
    
    switch (transformType) {
      case 'rotate':
        return [[Math.cos(rad), -Math.sin(rad)], [Math.sin(rad), Math.cos(rad)]];
      case 'scale':
        return [[sx, 0], [0, sy]];
      case 'shear':
        return [[1, k], [0, 1]];
      case 'reflect':
        return [[-1 * t + (1 - t), 0], [0, 1]]; // Reflect over y-axis
      case 'custom':
        const cRad = (angle * Math.PI / 180) * t;
        return [
          [sx * Math.cos(cRad), -sy * Math.sin(cRad)], 
          [sx * Math.sin(cRad), sy * Math.cos(cRad)]
        ];
      default:
        return [[1, 0], [0, 1]];
    }
  };

  const transform = (x: number, y: number, matrix: number[][]): [number, number] => {
    return [
      matrix[0][0] * x + matrix[0][1] * y,
      matrix[1][0] * x + matrix[1][1] * y
    ];
  };

  const scale = 40;
  const cx = 200, cy = 200;
  const matrix = getMatrix(animating ? animProgress : 1);
  const det = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];

  // House shape points
  const housePoints = [
    [0, 0], [1.5, 0], [1.5, 1], [0.75, 1.8], [0, 1], [0, 0],
    [0.5, 0], [0.5, 0.6], [1, 0.6], [1, 0], // door
  ];

  // Grid points for showing transformation
  const gridSize = 3;
  const gridPoints: [number, number][] = [];
  for (let i = -gridSize; i <= gridSize; i++) {
    for (let j = -gridSize; j <= gridSize; j++) {
      gridPoints.push([i, j]);
    }
  }

  // Basis vectors
  const e1 = transform(1, 0, matrix);
  const e2 = transform(0, 1, matrix);

  const transforms: { type: TransformType; icon: string; name: string; desc: string }[] = [
    { type: 'identity', icon: '⬜', name: '恒等', desc: '什么都不做' },
    { type: 'rotate', icon: '🔄', name: '旋转', desc: '绕原点转动' },
    { type: 'scale', icon: '📐', name: '缩放', desc: '放大或缩小' },
    { type: 'shear', icon: '📊', name: '剪切', desc: '斜着拉伸' },
    { type: 'reflect', icon: '🪞', name: '反射', desc: '镜像翻转' },
    { type: 'custom', icon: '🎨', name: '组合', desc: '旋转+缩放' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm mb-2">
          🎮 矩阵 = 变换
        </div>
        <h3 className="text-xl font-bold">每个矩阵都是一个「动作」</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg viewBox="0 0 400 400" className="w-full">
            {/* Background grid (original) */}
            {[-3,-2,-1,0,1,2,3].map(i => (
              <g key={`grid-${i}`}>
                <line x1={cx + i * scale} y1={cy - 3 * scale} x2={cx + i * scale} y2={cy + 3 * scale}
                  stroke="#334155" strokeWidth="0.5" />
                <line x1={cx - 3 * scale} y1={cy - i * scale} x2={cx + 3 * scale} y2={cy - i * scale}
                  stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Transformed grid */}
            {[-3,-2,-1,0,1,2,3].map(i => {
              const start1 = transform(i, -3, matrix);
              const end1 = transform(i, 3, matrix);
              const start2 = transform(-3, i, matrix);
              const end2 = transform(3, i, matrix);
              return (
                <g key={`tgrid-${i}`}>
                  <line 
                    x1={cx + start1[0] * scale} y1={cy - start1[1] * scale}
                    x2={cx + end1[0] * scale} y2={cy - end1[1] * scale}
                    stroke="#3b82f640" strokeWidth="1" />
                  <line 
                    x1={cx + start2[0] * scale} y1={cy - start2[1] * scale}
                    x2={cx + end2[0] * scale} y2={cy - end2[1] * scale}
                    stroke="#10b98140" strokeWidth="1" />
                </g>
              );
            })}

            {/* Axes */}
            <line x1={cx - 150} y1={cy} x2={cx + 150} y2={cy} stroke="#64748b" strokeWidth="1" />
            <line x1={cx} y1={cy - 150} x2={cx} y2={cy + 150} stroke="#64748b" strokeWidth="1" />

            {/* Unit square (original) - faint */}
            <rect x={cx} y={cy - scale} width={scale} height={scale}
              fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4" opacity="0.5" />

            {/* Transformed unit square */}
            <polygon
              points={`${cx},${cy} ${cx + e1[0] * scale},${cy - e1[1] * scale} ${cx + (e1[0] + e2[0]) * scale},${cy - (e1[1] + e2[1]) * scale} ${cx + e2[0] * scale},${cy - e2[1] * scale}`}
              fill={det > 0 ? '#3b82f620' : '#ef444420'}
              stroke={det > 0 ? '#3b82f6' : '#ef4444'}
              strokeWidth="2"
            />

            {/* Basis vectors */}
            <line x1={cx} y1={cy} x2={cx + e1[0] * scale} y2={cy - e1[1] * scale}
              stroke="#3b82f6" strokeWidth="3" markerEnd="url(#arrowT1)" />
            <line x1={cx} y1={cy} x2={cx + e2[0] * scale} y2={cy - e2[1] * scale}
              stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowT2)" />

            {/* Labels */}
            <text x={cx + e1[0] * scale + 10} y={cy - e1[1] * scale + 5} fontSize="14" fill="#3b82f6" fontWeight="bold">
              Ae₁
            </text>
            <text x={cx + e2[0] * scale + 5} y={cy - e2[1] * scale - 5} fontSize="14" fill="#10b981" fontWeight="bold">
              Ae₂
            </text>

            <defs>
              <marker id="arrowT1" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#3b82f6" />
              </marker>
              <marker id="arrowT2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
              </marker>
            </defs>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="white" />

            {/* Det indicator */}
            <text x="20" y="30" fontSize="12" fill="#94a3b8">
              det(A) = {det.toFixed(2)}
            </text>
            <text x="20" y="50" fontSize="10" fill={det > 0 ? '#10b981' : det < 0 ? '#ef4444' : '#f59e0b'}>
              {det > 0 ? '✓ 保持方向' : det < 0 ? '✗ 翻转方向' : '⚠ 降维（压扁）'}
            </text>
          </svg>
        </div>

        {/* Right: Controls */}
        <div className="space-y-4">
          {/* Transform type selector */}
          <div className="grid grid-cols-3 gap-2">
            {transforms.map(t => (
              <button key={t.type} onClick={() => { setTransformType(t.type); startAnimation(); }}
                className={`p-2 rounded-lg text-center transition ${transformType === t.type ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}>
                <div className="text-xl">{t.icon}</div>
                <div className="text-xs font-medium">{t.name}</div>
              </button>
            ))}
          </div>

          {/* Parameter controls */}
          <div className="bg-slate-700/50 rounded-xl p-4 space-y-3">
            {(transformType === 'rotate' || transformType === 'custom') && (
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>旋转角度 θ</span>
                  <span className="font-mono">{angle}°</span>
                </div>
                <input type="range" min="-180" max="180" value={angle}
                  onChange={e => setAngle(Number(e.target.value))}
                  className="w-full accent-cyan-500" />
              </div>
            )}
            
            {(transformType === 'scale' || transformType === 'custom') && (
              <>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>x 方向缩放</span>
                    <span className="font-mono">{scaleX.toFixed(1)}</span>
                  </div>
                  <input type="range" min="0.1" max="2" step="0.1" value={scaleX}
                    onChange={e => setScaleX(Number(e.target.value))}
                    className="w-full accent-blue-500" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>y 方向缩放</span>
                    <span className="font-mono">{scaleY.toFixed(1)}</span>
                  </div>
                  <input type="range" min="0.1" max="2" step="0.1" value={scaleY}
                    onChange={e => setScaleY(Number(e.target.value))}
                    className="w-full accent-emerald-500" />
                </div>
              </>
            )}

            {transformType === 'shear' && (
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>剪切系数 k</span>
                  <span className="font-mono">{shearK.toFixed(1)}</span>
                </div>
                <input type="range" min="-2" max="2" step="0.1" value={shearK}
                  onChange={e => setShearK(Number(e.target.value))}
                  className="w-full accent-amber-500" />
              </div>
            )}

            {/* Matrix display */}
            <div className="mt-4 p-3 bg-slate-800 rounded-lg">
              <div className="text-xs text-slate-400 mb-2">变换矩阵 A =</div>
              <div className="font-mono text-center">
                <span className="text-slate-400">[</span>
                <span className="text-blue-400">{matrix[0][0].toFixed(2)}</span>
                <span className="text-slate-500">, </span>
                <span className="text-emerald-400">{matrix[0][1].toFixed(2)}</span>
                <span className="text-slate-400">]</span>
                <br/>
                <span className="text-slate-400">[</span>
                <span className="text-blue-400">{matrix[1][0].toFixed(2)}</span>
                <span className="text-slate-500">, </span>
                <span className="text-emerald-400">{matrix[1][1].toFixed(2)}</span>
                <span className="text-slate-400">]</span>
              </div>
            </div>
          </div>

          {/* Insight box */}
          <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-xl p-4">
            <div className="font-bold text-cyan-300 mb-2">💡 关键洞察</div>
            <p className="text-sm text-slate-300">
              矩阵的<strong>两列</strong>就是基向量 e₁、e₂ 变换后的位置！<br/>
              <span className="text-blue-400">第一列</span> = [1,0] 去哪了<br/>
              <span className="text-emerald-400">第二列</span> = [0,1] 去哪了
            </p>
          </div>
        </div>
      </div>

      {/* Bottom insight */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔄</div>
          <div className="font-bold text-blue-300">旋转</div>
          <div className="text-xs text-slate-400">det = 1，保面积</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📐</div>
          <div className="font-bold text-emerald-300">缩放</div>
          <div className="text-xs text-slate-400">det = sₓ × sᵧ</div>
        </div>
        <div className="bg-rose-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🪞</div>
          <div className="font-bold text-rose-300">反射</div>
          <div className="text-xs text-slate-400">det = -1，翻转</div>
        </div>
      </div>
    </div>
  );
}
