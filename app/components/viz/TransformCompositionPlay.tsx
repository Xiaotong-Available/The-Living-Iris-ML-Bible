'use client';
import { useState, useEffect } from 'react';

export default function TransformCompositionPlay() {
  const [transformA, setTransformA] = useState('rotate');
  const [transformB, setTransformB] = useState('scale');
  const [animStep, setAnimStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const transforms: Record<string, { name: string; matrix: number[][]; color: string }> = {
    rotate: { name: '旋转45°', matrix: [[0.707, -0.707], [0.707, 0.707]], color: '#8b5cf6' },
    scale: { name: '缩放1.5×', matrix: [[1.5, 0], [0, 1.5]], color: '#f59e0b' },
    shearX: { name: '水平剪切', matrix: [[1, 0.5], [0, 1]], color: '#10b981' },
    reflectY: { name: '关于x轴反射', matrix: [[1, 0], [0, -1]], color: '#ef4444' },
  };

  const A = transforms[transformA].matrix;
  const B = transforms[transformB].matrix;
  
  // AB = A @ B
  const AB = [
    [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
    [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
  ];

  // Original square vertices
  const square = [[0, 0], [1, 0], [1, 1], [0, 1]];
  
  // Apply transform to vertices
  const applyTransform = (vertices: number[][], M: number[][]) => 
    vertices.map(([x, y]) => [M[0][0]*x + M[0][1]*y, M[1][0]*x + M[1][1]*y]);

  const original = square;
  const afterB = applyTransform(square, B);
  const afterAB = applyTransform(afterB, A);

  const scale = 60;
  const cx = 150, cy = 150;

  useEffect(() => {
    if (isPlaying) {
      const timer = setInterval(() => {
        setAnimStep(s => (s + 1) % 4);
      }, 1200);
      return () => clearInterval(timer);
    }
  }, [isPlaying]);

  const toPath = (verts: number[][]) => {
    return `M ${verts.map(([x, y]) => `${cx + x * scale} ${cy - y * scale}`).join(' L ')} Z`;
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 变换复合演示器</h3>
        <p className="text-sm text-slate-500">观察 AB 如何表示"先 B 后 A"的变换顺序</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: transforms[transformB].color }}></div>
              <span className="font-medium text-slate-700">变换 B（先执行）</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(transforms).map(([key, { name, color }]) => (
                <button key={`b-${key}`} onClick={() => setTransformB(key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    transformB === key ? 'ring-2 ring-offset-1' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                  style={{ 
                    backgroundColor: transformB === key ? color + '20' : undefined,
                    borderColor: transformB === key ? color : undefined,
                    color: transformB === key ? color : '#475569'
                  }}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: transforms[transformA].color }}></div>
              <span className="font-medium text-slate-700">变换 A（后执行）</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(transforms).map(([key, { name, color }]) => (
                <button key={`a-${key}`} onClick={() => setTransformA(key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                    transformA === key ? 'ring-2 ring-offset-1' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                  style={{ 
                    backgroundColor: transformA === key ? color + '20' : undefined,
                    color: transformA === key ? color : '#475569'
                  }}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Animation control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-slate-700">动画步骤</span>
              <button onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-1 rounded-full text-sm font-medium ${
                  isPlaying ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                {isPlaying ? '⏸ 暂停' : '▶ 播放'}
              </button>
            </div>
            <div className="flex gap-2">
              {['原始', '变换B', '变换A', '= AB'].map((label, i) => (
                <button key={i} onClick={() => { setAnimStep(i); setIsPlaying(false); }}
                  className={`flex-1 px-2 py-2 rounded-lg text-xs font-medium transition ${
                    animStep === i ? 'bg-violet-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-white rounded-lg p-4 shadow-sm text-sm">
            <div className="font-medium text-slate-700 mb-2">📐 变换顺序</div>
            <div className="space-y-1 text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-slate-200 flex items-center justify-center text-xs">1</span>
                <span>原始正方形</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded flex items-center justify-center text-xs text-white"
                  style={{ backgroundColor: transforms[transformB].color }}>2</span>
                <span>先做 B: {transforms[transformB].name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded flex items-center justify-center text-xs text-white"
                  style={{ backgroundColor: transforms[transformA].color }}>3</span>
                <span>再做 A: {transforms[transformA].name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-fuchsia-500 flex items-center justify-center text-xs text-white">!</span>
                <span>结果 = AB（矩阵乘法）</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            {/* Grid */}
            <defs>
              <pattern id="gridTC" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridTC)" />
            
            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#94a3b8" strokeWidth="1" />
            <text x="265" y={cy - 5} fontSize="10" fill="#94a3b8">x</text>
            <text x={cx + 5} y="35" fontSize="10" fill="#94a3b8">y</text>

            {/* Original square (always shown faded) */}
            <path d={toPath(original)} fill="#94a3b820" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
            
            {/* Step-based display */}
            {animStep >= 1 && (
              <path d={toPath(afterB)} 
                fill={transforms[transformB].color + '30'} 
                stroke={transforms[transformB].color} strokeWidth="2" 
                strokeDasharray={animStep === 1 ? "none" : "4 2"} />
            )}
            
            {animStep >= 2 && (
              <path d={toPath(afterAB)} 
                fill={animStep === 3 ? '#d946ef30' : transforms[transformA].color + '30'} 
                stroke={animStep === 3 ? '#d946ef' : transforms[transformA].color} 
                strokeWidth="2" />
            )}

            {/* Labels */}
            <g transform="translate(10, 20)">
              <rect width="80" height="22" fill="white" fillOpacity="0.9" rx="4" />
              <text x="5" y="15" fontSize="11" fill="#64748b" fontWeight="500">
                {animStep === 0 ? '原始' : animStep === 1 ? `B: ${transforms[transformB].name}` :
                 animStep === 2 ? `A: ${transforms[transformA].name}` : 'AB 复合'}
              </text>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>💡 关键理解</strong>：矩阵乘法 AB 表示<span className="text-violet-600 font-medium">先做 B，再做 A</span>（从右往左读）。
        这是因为 (AB)x = A(Bx)，向量 x 先被 B 变换，结果再被 A 变换。
      </div>
    </div>
  );
}
