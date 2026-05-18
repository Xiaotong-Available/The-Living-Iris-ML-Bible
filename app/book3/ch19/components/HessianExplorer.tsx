'use client';

import { useState } from 'react';

export default function HessianExplorer() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0);
  const [c, setC] = useState(2);
  const [x0, setX0] = useState(2);
  const [y0, setY0] = useState(3);

  const delta = a * c - b * b;
  
  const getPointType = () => {
    if (delta > 0 && a > 0) return { type: '局部最小值', color: 'green', emoji: '✅' };
    if (delta > 0 && a < 0) return { type: '局部最大值', color: 'red', emoji: '🔺' };
    if (delta < 0) return { type: '鞍点', color: 'yellow', emoji: '⚠️' };
    return { type: '无法判定', color: 'slate', emoji: '❓' };
  };

  const pointInfo = getPointType();

  const generateContours = () => {
    const contours: React.ReactElement[] = [];
    const centerX = 400;
    const centerY = 300;
    
    for (let i = 0; i < 8; i++) {
      const scale = 20 + i * 15;
      const rx = scale * Math.sqrt(Math.abs(c));
      const ry = scale * Math.sqrt(Math.abs(a));
      
      const color = pointInfo.color === 'green' ? '#10b981' : 
                    pointInfo.color === 'red' ? '#ef4444' : 
                    pointInfo.color === 'yellow' ? '#f59e0b' : '#94a3b8';
      
      contours.push(
        <ellipse
          key={i}
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={color}
          strokeWidth={i % 2 === 0 ? 2 : 1}
          opacity={0.6 - i * 0.05}
        />
      );
    }
    return contours;
  };

  const presetExamples = [
    { name: '最小值点', a: 2, b: 0, c: 2, x0: 0, y0: 0 },
    { name: '最大值点', a: -2, b: 0, c: -2, x0: 0, y0: 0 },
    { name: '鞍点', a: 1, b: 0, c: -1, x0: 0, y0: 0 },
    { name: '复杂鞍点', a: 2, b: 3, c: 1, x0: 0, y0: 0 },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Hessian矩阵判别器</h3>
        <p className="text-sm text-slate-600">调整二阶偏导数值，实时观察驻点类型变化</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-slate-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-3">二阶偏导数</h4>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  A = ∂²f/∂x²: <span className="text-blue-600">{a.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  B = ∂²f/∂x∂y: <span className="text-purple-600">{b.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  C = ∂²f/∂y²: <span className="text-green-600">{c.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.5"
                  value={c}
                  onChange={(e) => setC(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-violet-50 p-4 rounded-lg border-l-4 border-violet-500">
            <h4 className="font-semibold text-violet-900 mb-2">Hessian矩阵</h4>
            <div className="font-mono text-center">
              <div className="inline-block border-l-2 border-r-2 border-slate-400 px-4 py-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-blue-600 font-bold">{a.toFixed(1)}</div>
                  <div className="text-purple-600 font-bold">{b.toFixed(1)}</div>
                  <div className="text-purple-600 font-bold">{b.toFixed(1)}</div>
                  <div className="text-green-600 font-bold">{c.toFixed(1)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">计算结果</h4>
            <div className="space-y-2 text-sm">
              <div className="font-mono">
                Δ = AC - B² = ({a.toFixed(1)})({c.toFixed(1)}) - ({b.toFixed(1)})² = <span className="font-bold text-blue-600">{delta.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-blue-200">
                <span className="text-slate-700">判别式 Δ {delta > 0 ? '> 0' : delta < 0 ? '< 0' : '= 0'}</span>
                {delta > 0 && (
                  <span className="ml-2 text-slate-700">且 A {a > 0 ? '> 0' : '< 0'}</span>
                )}
              </div>
            </div>
          </div>

          <div className={`bg-${pointInfo.color}-50 p-4 rounded-lg border-l-4 border-${pointInfo.color}-500`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{pointInfo.emoji}</span>
              <h4 className={`font-bold text-${pointInfo.color}-900 text-lg`}>
                驻点类型：{pointInfo.type}
              </h4>
            </div>
            <p className="text-sm text-slate-700">
              {pointInfo.type === '局部最小值' && '函数在此点达到局部最小值，Hessian矩阵正定'}
              {pointInfo.type === '局部最大值' && '函数在此点达到局部最大值，Hessian矩阵负定'}
              {pointInfo.type === '鞍点' && '不是极值点，某些方向上升、某些方向下降'}
              {pointInfo.type === '无法判定' && '需要更高阶导数或其他方法判断'}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-2">预设示例</h4>
            <div className="grid grid-cols-2 gap-2">
              {presetExamples.map((example, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setA(example.a);
                    setB(example.b);
                    setC(example.c);
                    setX0(example.x0);
                    setY0(example.y0);
                  }}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-semibold text-slate-700 transition-colors"
                >
                  {example.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-slate-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold text-slate-800 mb-2">等高线可视化</h4>
            <svg viewBox="0 0 800 600" className="w-full h-auto border border-slate-200 rounded bg-white">
              <line x1="50" y1="300" x2="750" y2="300" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="400" y1="50" x2="400" y2="550" stroke="#cbd5e1" strokeWidth="1" />
              
              <text x="750" y="320" className="text-xs fill-slate-600">x</text>
              <text x="410" y="50" className="text-xs fill-slate-600">y</text>

              {delta !== 0 && generateContours()}

              {pointInfo.type === '鞍点' && (
                <>
                  <path
                    d="M 300,200 Q 400,250 500,200 M 300,400 Q 400,350 500,400"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <line x1="350" y1="250" x2="450" y2="350" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="350" y1="350" x2="450" y2="250" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
                </>
              )}

              <circle 
                cx="400" 
                cy="300" 
                r="10" 
                fill={pointInfo.color === 'green' ? '#10b981' : 
                      pointInfo.color === 'red' ? '#ef4444' : 
                      pointInfo.color === 'yellow' ? '#f59e0b' : '#94a3b8'}
                stroke="#fff"
                strokeWidth="2"
              >
                <animate
                  attributeName="r"
                  values="10;13;10"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              <text x="400" y="270" className={`text-sm fill-${pointInfo.color}-600 font-bold`} textAnchor="middle">
                ({x0}, {y0})
              </text>
              <text x="400" y="340" className={`text-xs fill-${pointInfo.color}-600`} textAnchor="middle">
                {pointInfo.type}
              </text>

              {delta > 0 && a > 0 && (
                <g>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 400 + Math.cos(rad) * 80;
                    const y1 = 300 + Math.sin(rad) * 80;
                    const x2 = 400 + Math.cos(rad) * 120;
                    const y2 = 300 + Math.sin(rad) * 120;
                    return (
                      <line
                        key={angle}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#10b981"
                        strokeWidth="2"
                        markerEnd="url(#arrowIn)"
                        opacity="0.5"
                      />
                    );
                  })}
                  <defs>
                    <marker id="arrowIn" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                    </marker>
                  </defs>
                  <text x="400" y="470" className="text-xs fill-green-600 text-center" textAnchor="middle">
                    梯度指向中心（下降）
                  </text>
                </g>
              )}

              {delta > 0 && a < 0 && (
                <g>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 400 + Math.cos(rad) * 80;
                    const y1 = 300 + Math.sin(rad) * 80;
                    const x2 = 400 + Math.cos(rad) * 40;
                    const y2 = 300 + Math.sin(rad) * 40;
                    return (
                      <line
                        key={angle}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#ef4444"
                        strokeWidth="2"
                        markerEnd="url(#arrowOut)"
                        opacity="0.5"
                      />
                    );
                  })}
                  <defs>
                    <marker id="arrowOut" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                    </marker>
                  </defs>
                  <text x="400" y="470" className="text-xs fill-red-600 text-center" textAnchor="middle">
                    梯度背离中心（上升）
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-3">
            <p className="text-sm text-indigo-900">
              <strong>💡 探索建议：</strong>
              尝试调整 A、B、C 的值，观察判别式 Δ 和驻点类型的变化。注意鞍点的等高线呈马鞍形状。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
