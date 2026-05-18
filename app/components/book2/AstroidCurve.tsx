'use client';

import React, { useState, useMemo } from 'react';

type VisualizationType = 'single' | 'grid';

export default function AstroidCurve() {
  const [visualizationType, setVisualizationType] = useState<VisualizationType>('single');
  const [numCurves, setNumCurves] = useState(31);
  const [showConstruction, setShowConstruction] = useState(true);

  const { ellipses, astroid } = useMemo(() => {
    const centerX = 200;
    const centerY = 200;
    const scale = 80;

    const cValues: number[] = [];
    for (let i = 0; i < numCurves; i++) {
      cValues.push(i / (numCurves - 1));
    }

    const ellipsePaths: { path: string; color: string }[] = [];
    
    cValues.forEach((c, idx) => {
      if (c === 0 || c === 1) return;

      const points: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const theta = (i / 100) * 2 * Math.PI;
        const x = centerX + scale * c * Math.cos(theta);
        const y = centerY + scale * (1 - c) * Math.sin(theta);
        points.push(`${x},${y}`);
      }

      const hue = (idx / cValues.length) * 360;
      ellipsePaths.push({
        path: points.join(' '),
        color: `hsl(${hue}, 70%, 50%)`
      });
    });

    const astroidPoints: string[] = [];
    for (let i = 0; i <= 1000; i++) {
      const t = (i / 1000) * 2 * Math.PI;
      const x = centerX + scale * Math.pow(Math.cos(t), 3);
      const y = centerY + scale * Math.pow(Math.sin(t), 3);
      astroidPoints.push(`${x},${y}`);
    }

    return {
      ellipses: ellipsePaths,
      astroid: astroidPoints.join(' ')
    };
  }, [numCurves]);

  const gridPattern = useMemo(() => {
    if (visualizationType !== 'grid') return [];

    const patterns: { ellipses: { path: string }[]; offsetX: number; offsetY: number }[] = [];
    const gridSize = 5;
    const spacing = 80;

    for (let row = -2; row <= 2; row++) {
      for (let col = -2; col <= 2; col++) {
        const offsetX = col * spacing;
        const offsetY = row * spacing;

        const cValues: number[] = [];
        for (let i = 0; i < numCurves; i++) {
          cValues.push(i / (numCurves - 1));
        }

        const ellipsePaths: { path: string }[] = [];
        
        cValues.forEach(c => {
          if (c === 0 || c === 1) return;

          const points: string[] = [];
          for (let i = 0; i <= 50; i++) {
            const theta = (i / 50) * 2 * Math.PI;
            const x = 200 + offsetX + 30 * c * Math.cos(theta);
            const y = 200 + offsetY + 30 * (1 - c) * Math.sin(theta);
            points.push(`${x},${y}`);
          }

          ellipsePaths.push({ path: points.join(' ') });
        });

        patterns.push({ ellipses: ellipsePaths, offsetX, offsetY });
      }
    }

    return patterns;
  }, [visualizationType, numCurves]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">⭐ 星形曲线 Astroid</h3>
        <p className="text-slate-600 text-sm">
          一组椭圆(x/c)² + (y/(1-c))² = 1的包络线形成四角星形
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">可视化模式</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setVisualizationType('single')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'single'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                单个星形
              </button>
              <button
                onClick={() => setVisualizationType('grid')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  visualizationType === 'grid'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                平铺图案
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              椭圆数量: {numCurves}
            </label>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={numCurves}
              onChange={(e) => setNumCurves(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {visualizationType === 'single' && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showConstruction}
                onChange={(e) => setShowConstruction(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span className="text-sm text-slate-700">显示构造椭圆</span>
            </label>
          )}
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">星形曲线方程</h4>
          <div className="text-xs text-indigo-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">参数方程:</p>
              <p className="font-mono text-xs">x = cos³(t)</p>
              <p className="font-mono text-xs">y = sin³(t)</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold mb-1">笛卡尔方程:</p>
              <p className="font-mono text-xs">x^(2/3) + y^(2/3) = 1</p>
            </div>
            <p className="mt-2">
              <strong>包络线</strong>：椭圆族(x/c)² + (y/(1-c))² = 1
              当c从0变到1时的包络线
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {visualizationType === 'single' ? (
            <>
              <line x1="200" y1="0" x2="200" y2="400" stroke="#eee" strokeWidth="1" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="#eee" strokeWidth="1" />
              
              {showConstruction && ellipses.map((item, idx) => (
                <polyline
                  key={`ellipse-${idx}`}
                  points={item.path}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="0.5"
                  opacity="0.4"
                />
              ))}
              
              <polyline
                points={astroid}
                fill="none"
                stroke="#000"
                strokeWidth="3"
              />
            </>
          ) : (
            <>
              {gridPattern.map((pattern, patternIdx) => (
                <g key={`pattern-${patternIdx}`}>
                  {pattern.ellipses.map((ellipse, idx) => (
                    <polyline
                      key={`grid-ellipse-${patternIdx}-${idx}`}
                      points={ellipse.path}
                      fill="none"
                      stroke="#999"
                      strokeWidth="0.25"
                      opacity="0.5"
                    />
                  ))}
                </g>
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg">
          <h4 className="font-semibold text-indigo-900 mb-2">🔷 几何性质</h4>
          <p className="text-sm text-indigo-800">
            4重旋转对称性<br/>
            4个尖点（cusp）<br/>
            周长 = 6<br/>
            面积 = 3π/8
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎡 物理意义</h4>
          <p className="text-sm text-blue-800">
            小圆在大圆内滚动，小圆上一点的轨迹（内摆线特例，k=4）。
            小圆半径 = 大圆半径/4。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">🎨 艺术应用</h4>
          <p className="text-sm text-cyan-800">
            平铺模式创造规则图案。
            在建筑装饰、纺织品设计中常见。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
        <p className="text-sm text-purple-900">
          <strong>💡 包络线理论</strong>：
          一族曲线的包络线是与该族中每条曲线都相切的曲线。
          星形曲线是椭圆族的包络线，这种构造方法叫做"包络法"。
          通过改变参数c，椭圆从竖直（c≈0）逐渐变为水平（c≈1），
          所有这些椭圆的切线包络就形成了星形曲线。
          参考：<a href="https://mathworld.wolfram.com/Astroid.html" className="text-purple-600 hover:underline" target="_blank" rel="noopener noreferrer">MathWorld: Astroid</a>
        </p>
      </div>
    </div>
  );
}
