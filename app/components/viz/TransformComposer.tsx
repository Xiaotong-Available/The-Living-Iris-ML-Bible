'use client';
import { useState, useEffect } from 'react';

export default function TransformComposer() {
  const [transforms, setTransforms] = useState<{ type: string; param: number }[]>([
    { type: 'rotate', param: 30 },
    { type: 'scale', param: 1.5 }
  ]);
  const [animStep, setAnimStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const transformTypes: Record<string, { 
    name: string; 
    matrix: (p: number) => number[][]; 
    paramName: string;
    default: number;
    color: string;
  }> = {
    rotate: { 
      name: '旋转', 
      matrix: (deg) => {
        const r = deg * Math.PI / 180;
        return [[Math.cos(r), -Math.sin(r)], [Math.sin(r), Math.cos(r)]];
      },
      paramName: '°',
      default: 45,
      color: '#8b5cf6'
    },
    scale: { 
      name: '缩放', 
      matrix: (s) => [[s, 0], [0, s]],
      paramName: '×',
      default: 1.5,
      color: '#f59e0b'
    },
    shearX: { 
      name: '水平剪切', 
      matrix: (k) => [[1, k], [0, 1]],
      paramName: '',
      default: 0.5,
      color: '#06b6d4'
    },
    shearY: { 
      name: '垂直剪切', 
      matrix: (k) => [[1, 0], [k, 1]],
      paramName: '',
      default: 0.5,
      color: '#ec4899'
    },
    reflectX: { 
      name: 'X轴反射', 
      matrix: () => [[1, 0], [0, -1]],
      paramName: '',
      default: 1,
      color: '#ef4444'
    },
    reflectY: { 
      name: 'Y轴反射', 
      matrix: () => [[-1, 0], [0, 1]],
      paramName: '',
      default: 1,
      color: '#10b981'
    }
  };

  // Multiply matrices
  const matMul = (A: number[][], B: number[][]) => [
    [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
    [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
  ];

  // Compute combined matrix (right to left)
  const getMatrixUpTo = (step: number) => {
    let result: number[][] = [[1, 0], [0, 1]];
    const end = step < 0 ? transforms.length : step + 1;
    for (let i = end - 1; i >= 0; i--) {
      const t = transforms[i];
      const M = transformTypes[t.type].matrix(t.param);
      result = matMul(M, result);
    }
    return result;
  };

  const currentMatrix = getMatrixUpTo(animStep);
  const fullMatrix = getMatrixUpTo(-1);

  // Shape
  const shape = [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]];
  const transformShape = (M: number[][]) => shape.map(([x, y]) => [
    M[0][0] * x + M[0][1] * y,
    M[1][0] * x + M[1][1] * y
  ]);

  const scale = 60;
  const cx = 150, cy = 150;

  const toPath = (points: number[][]) =>
    `M ${points.map(([x, y]) => `${cx + x * scale} ${cy - y * scale}`).join(' L ')} Z`;

  useEffect(() => {
    if (isPlaying) {
      const timer = setInterval(() => {
        setAnimStep(s => {
          if (s >= transforms.length - 1) {
            setIsPlaying(false);
            return -1;
          }
          return s + 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isPlaying, transforms.length]);

  const addTransform = (type: string) => {
    setTransforms([...transforms, { type, param: transformTypes[type].default }]);
  };

  const removeTransform = (idx: number) => {
    setTransforms(transforms.filter((_, i) => i !== idx));
  };

  const updateParam = (idx: number, param: number) => {
    const newTransforms = [...transforms];
    newTransforms[idx] = { ...newTransforms[idx], param };
    setTransforms(newTransforms);
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 变换组合器</h3>
        <p className="text-sm text-slate-500">添加变换，观察它们如何从右往左依次作用</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transform list */}
        <div className="space-y-4">
          {/* Add transform buttons */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">添加变换</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(transformTypes).map(([key, { name, color }]) => (
                <button key={key}
                  onClick={() => addTransform(key)}
                  className="px-3 py-1.5 text-xs rounded-full text-white transition hover:opacity-80"
                  style={{ backgroundColor: color }}>
                  + {name}
                </button>
              ))}
            </div>
          </div>

          {/* Transform sequence */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">
              变换序列 <span className="text-xs text-slate-400">（从右往左执行）</span>
            </div>
            
            {transforms.length === 0 ? (
              <div className="text-center text-slate-400 py-4">点击上方按钮添加变换</div>
            ) : (
              <div className="space-y-2">
                {transforms.map((t, idx) => {
                  const tType = transformTypes[t.type];
                  return (
                    <div key={idx} 
                      className={`flex items-center gap-2 p-2 rounded-lg transition ${
                        animStep === idx ? 'ring-2 ring-offset-2' : ''
                      }`}
                      style={{ 
                        backgroundColor: tType.color + '15',
                        borderColor: animStep === idx ? tType.color : undefined
                      }}>
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: tType.color }}>
                        {idx + 1}
                      </div>
                      <span className="font-medium text-slate-700">{tType.name}</span>
                      {tType.paramName && (
                        <input type="number" step="0.1" value={t.param}
                          onChange={(e) => updateParam(idx, parseFloat(e.target.value) || 0)}
                          className="w-16 px-2 py-1 text-sm border rounded text-center"
                        />
                      )}
                      <span className="text-xs text-slate-500">{tType.paramName}</span>
                      <button onClick={() => removeTransform(idx)}
                        className="ml-auto text-slate-400 hover:text-red-500">✕</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Animation control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-2">
              <button
                onClick={() => { setAnimStep(-1); setIsPlaying(true); }}
                className="flex-1 py-2 rounded-lg font-medium bg-purple-500 text-white hover:bg-purple-600 transition">
                ▶ 播放动画
              </button>
              <button
                onClick={() => { setIsPlaying(false); setAnimStep(-1); }}
                className="px-4 py-2 rounded-lg font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition">
                重置
              </button>
            </div>
          </div>

          {/* Result matrix */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">组合矩阵</div>
            <div className="flex justify-center">
              <div className="font-mono text-sm bg-slate-50 px-4 py-2 rounded">
                [{fullMatrix[0][0].toFixed(2)}, {fullMatrix[0][1].toFixed(2)}; {fullMatrix[1][0].toFixed(2)}, {fullMatrix[1][1].toFixed(2)}]
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridTC2" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridTC2)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Original shape */}
            <path d={toPath(shape)} fill="#94a3b820" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 2" />

            {/* Current transform shape */}
            <path d={toPath(transformShape(currentMatrix))} 
              fill={animStep >= 0 ? transformTypes[transforms[animStep]?.type]?.color + '30' : '#a855f730'} 
              stroke={animStep >= 0 ? transformTypes[transforms[animStep]?.type]?.color : '#a855f7'} 
              strokeWidth="2" />

            {/* Origin */}
            <circle cx={cx} cy={cy} r="4" fill="#374151" />

            {/* Step indicator */}
            <text x="150" y="25" fontSize="12" fill="#64748b" textAnchor="middle">
              {animStep < 0 ? '完整变换' : `步骤 ${animStep + 1}: ${transformTypes[transforms[animStep]?.type]?.name}`}
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>💡 关键理解</strong>：变换从右往左执行！序列 [T₁, T₂, T₃] 表示先 T₃，再 T₂，最后 T₁。
        组合矩阵 = T₁ · T₂ · T₃（矩阵乘法顺序与执行顺序相反）。
      </div>
    </div>
  );
}
