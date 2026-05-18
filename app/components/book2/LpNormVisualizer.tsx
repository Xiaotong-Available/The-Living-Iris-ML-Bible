'use client';

import React, { useState, useMemo } from 'react';

export default function LpNormVisualizer() {
  const [pValue, setPValue] = useState(2);
  
  const contours = useMemo(() => {
    const resolution = 100;
    const range = 2.5;
    const contourLevels = [0.5, 1, 1.5, 2];
    
    const paths: { level: number; path: string }[] = [];
    
    contourLevels.forEach(level => {
      const points: string[] = [];
      
      for (let i = 0; i <= 100; i++) {
        const angle = (i / 100) * 2 * Math.PI;
        let r: number;
        
        if (pValue === Infinity) {
          r = level;
        } else {
          const absCosFactor = Math.abs(Math.cos(angle)) ** pValue;
          const absSinFactor = Math.abs(Math.sin(angle)) ** pValue;
          r = level / (absCosFactor + absSinFactor) ** (1 / pValue);
        }
        
        const x = 200 + r * 60 * Math.cos(angle);
        const y = 200 - r * 60 * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      
      paths.push({ level, path: points.join(' ') });
    });
    
    return paths;
  }, [pValue]);

  const getShapeDescription = () => {
    if (pValue === 1) return '菱形（曼哈顿距离）';
    if (pValue === 2) return '圆形（欧氏距离）';
    if (pValue === Infinity) return '正方形（切比雪夫距离）';
    if (pValue < 2) return '向内凹的超椭圆';
    return '向外凸的超椭圆';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📐 Lp范数等高线</h3>
        <p className="text-slate-600 text-sm">
          Lp范数定义：||x||_p = (|x₁|^p + |x₂|^p)^(1/p)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">
              p 值: {pValue === Infinity ? '∞' : pValue.toFixed(1)}
            </label>
            <div className="flex gap-2 mt-2">
              {[1, 1.5, 2, 4, 8].map(p => (
                <button
                  key={p}
                  onClick={() => setPValue(p)}
                  className={`px-3 py-1 rounded text-xs ${
                    pValue === p ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPValue(Infinity)}
                className={`px-3 py-1 rounded text-xs ${
                  pValue === Infinity ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'
                }`}
              >
                ∞
              </button>
            </div>
            {pValue !== 1 && pValue !== 2 && pValue !== Infinity && (
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.1"
                value={pValue === Infinity ? 10 : pValue}
                onChange={(e) => setPValue(Number(e.target.value))}
                className="w-full mt-2"
              />
            )}
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-sm text-blue-800 font-medium">{getShapeDescription()}</p>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-900 mb-2">特殊p值</h4>
          <div className="text-xs text-purple-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">p = 1 (L1)</p>
              <p>曼哈顿距离，出租车几何</p>
              <p className="font-mono text-xs">||x|| = |x₁| + |x₂|</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">p = 2 (L2)</p>
              <p>欧氏距离，日常几何</p>
              <p className="font-mono text-xs">||x|| = √(x₁² + x₂²)</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">p = ∞ (L∞)</p>
              <p>切比雪夫距离，棋盘距离</p>
              <p className="font-mono text-xs">||x|| = max(|x₁|, |x₂|)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="200" y1="0" x2="200" y2="400" stroke="#333" strokeWidth="1" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="#333" strokeWidth="1" />
          
          {/* 网格 */}
          <g opacity="0.1">
            {Array.from({ length: 9 }, (_, i) => {
              const pos = i * 50;
              return (
                <g key={`grid-${i}`}>
                  <line x1={pos} y1="0" x2={pos} y2="400" stroke="#666" strokeWidth="0.5" />
                  <line x1="0" y1={pos} x2="400" y2={pos} stroke="#666" strokeWidth="0.5" />
                </g>
              );
            })}
          </g>
          
          {/* 等高线 */}
          {contours.map((contour, idx) => (
            <polyline
              key={`contour-${idx}`}
              points={contour.path}
              fill="none"
              stroke={contour.level === 1 ? '#dc2626' : '#3b82f6'}
              strokeWidth={contour.level === 1 ? '2' : '1'}
              opacity={contour.level === 1 ? '1' : '0.5'}
            />
          ))}
          
          {/* 单位圆标注 */}
          <text x="205" y="140" fontSize="12" fill="#dc2626" fontWeight="bold">
            ||x|| = 1
          </text>
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📏 0 &lt; p &lt; 1</h4>
          <p className="text-sm text-blue-800">
            技术上不是范数（不满足三角不等式）。
            "单位球"向内凹，是凹函数。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">🔵 1 ≤ p ≤ 2</h4>
          <p className="text-sm text-cyan-800">
            从菱形(p=1)平滑过渡到圆形(p=2)。
            p=1.5常用于稀疏优化。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🔷 p &gt; 2</h4>
          <p className="text-sm text-teal-800">
            从圆形(p=2)过渡到正方形(p=∞)。
            "单位球"逐渐逼近正方形。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 应用场景</strong>：
          L1范数用于稀疏性（LASSO回归）、抗噪声；
          L2范数用于最小二乘、能量最小化；
          L∞范数用于最坏情况优化、鲁棒控制。
          不同的p值适合不同的应用场景，没有绝对的"最好"。
        </p>
      </div>
    </div>
  );
}
