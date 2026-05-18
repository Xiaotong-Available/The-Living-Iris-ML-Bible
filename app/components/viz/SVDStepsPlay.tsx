'use client';
import { useState } from 'react';

export default function SVDStepsPlay() {
  const [step, setStep] = useState(0);

  // Example: A = U Σ V^T
  const A = [[3, 1], [1, 3]];
  const sigma1 = 4, sigma2 = 2;
  const V = [[0.707, -0.707], [0.707, 0.707]];
  const U = [[0.707, -0.707], [0.707, 0.707]];
  const Sigma = [[sigma1, 0], [0, sigma2]];

  const scale = 50;
  const cx = 120, cy = 120;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  // Unit circle
  const circlePoints: [number, number][] = [];
  for (let t = 0; t <= 2 * Math.PI; t += 0.2) {
    circlePoints.push([Math.cos(t), Math.sin(t)]);
  }

  // Transformations at each step
  const getTransformed = (pts: [number, number][], stepNum: number) => {
    return pts.map(([x, y]) => {
      let tx = x, ty = y;
      
      if (stepNum >= 1) {
        // V^T rotation
        tx = V[0][0] * x + V[1][0] * y;
        ty = V[0][1] * x + V[1][1] * y;
      }
      if (stepNum >= 2) {
        // Σ scaling
        const nx = sigma1 * tx;
        const ny = sigma2 * ty;
        tx = nx; ty = ny;
      }
      if (stepNum >= 3) {
        // U rotation
        const nx = U[0][0] * tx + U[0][1] * ty;
        const ny = U[1][0] * tx + U[1][1] * ty;
        tx = nx; ty = ny;
      }
      return [tx, ty] as [number, number];
    });
  };

  const currentPoints = getTransformed(circlePoints, step);

  const steps = [
    { title: '原始单位圆', desc: '变换前', color: '#94a3b8' },
    { title: 'V^T 旋转', desc: '对齐到主轴', color: '#3b82f6' },
    { title: 'Σ 缩放', desc: '沿主轴缩放', color: '#f59e0b' },
    { title: 'U 旋转', desc: '旋转到输出方向', color: '#a855f7' }
  ];

  const cellSize = 40;

  const renderMatrix = (m: number[][], label: string, color: string) => (
    <div className="text-center">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="inline-block border-l-2 border-r-2 border-slate-600 px-0.5">
        {m.map((row, i) => (
          <div key={i} className="flex">
            {row.map((val, j) => (
              <div key={j} className="flex items-center justify-center text-xs font-semibold m-0.5 rounded"
                style={{ width: cellSize - 4, height: cellSize - 8, backgroundColor: color }}>
                {val.toFixed(2)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 SVD 分步变换</h3>
        <p className="text-sm text-slate-500">A = U · Σ · V^T 的三步几何过程</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={i} onClick={() => setStep(i)}
                  className={`flex-1 py-2 rounded text-xs font-medium transition`}
                  style={{ 
                    backgroundColor: step === i ? s.color : '#f1f5f9',
                    color: step === i ? 'white' : '#64748b'
                  }}>
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded p-2" style={{ backgroundColor: steps[step].color + '20' }}>
              <div className="text-sm font-medium" style={{ color: steps[step].color }}>{steps[step].title}</div>
              <div className="text-xs" style={{ color: steps[step].color }}>{steps[step].desc}</div>
            </div>
          </div>

          {/* Matrix decomposition */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap justify-center items-center gap-1">
              {renderMatrix(A, 'A', '#e0e7ff')}
              <span className="text-sm text-slate-400">=</span>
              <div style={{ opacity: step >= 3 ? 1 : 0.3 }}>
                {renderMatrix(U, 'U', '#a855f720')}
              </div>
              <div style={{ opacity: step >= 2 ? 1 : 0.3 }}>
                {renderMatrix(Sigma, 'Σ', '#f59e0b20')}
              </div>
              <div style={{ opacity: step >= 1 ? 1 : 0.3 }}>
                {renderMatrix([[V[0][0], V[1][0]], [V[0][1], V[1][1]]], 'V^T', '#3b82f620')}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">SVD 三步理解</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div className={step >= 1 ? 'text-blue-600' : ''}>1. V^T：旋转到输入主轴坐标系</div>
              <div className={step >= 2 ? 'text-amber-600' : ''}>2. Σ：沿各主轴独立缩放</div>
              <div className={step >= 3 ? 'text-purple-600' : ''}>3. U：旋转到输出方向</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 240 240" className="w-full">
            <defs>
              <pattern id="gridSS" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="240" height="240" fill="url(#gridSS)" />

            <line x1="20" y1={cy} x2="220" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="#94a3b8" strokeWidth="1" />

            {/* Original unit circle (faded) */}
            {step > 0 && (
              <ellipse cx={cx} cy={cy} rx={scale} ry={scale}
                fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
            )}

            {/* Current shape */}
            <path
              d={`M ${currentPoints.map(([x, y]) => `${toScreen(x, y).x} ${toScreen(x, y).y}`).join(' L ')} Z`}
              fill={steps[step].color + '30'}
              stroke={steps[step].color}
              strokeWidth="2"
            />

            <circle cx={cx} cy={cy} r="3" fill="#374151" />

            <text x="120" y="230" fontSize="11" fill="#64748b" textAnchor="middle">
              {steps[step].title}
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>核心理解</strong>：SVD 将任意线性变换分解为"旋转→缩放→旋转"三步。
        这解释了为什么单位圆总是变成椭圆（缩放）且可能旋转（两个正交矩阵）。
      </div>
    </div>
  );
}
