'use client';

import React, { useState, useMemo } from 'react';

type CardioidType = '1-cos' | '1+cos' | '1+sin' | '1-sin';

export default function CardioidExplorer() {
  const [cardioidType, setCardioidType] = useState<CardioidType>('1-cos');
  const [parameter, setParameter] = useState(1.0);
  const [showGrid, setShowGrid] = useState(true);
  const [animate, setAnimate] = useState(false);

  const { path, formula } = useMemo(() => {
    const a = parameter;
    const numPoints = 181;
    const points: string[] = [];

    for (let i = 0; i <= numPoints; i++) {
      const phi = (i / numPoints) * 2 * Math.PI;
      let x: number, y: number;

      switch (cardioidType) {
        case '1-cos':
          x = 2 * a * (1 - Math.cos(phi)) * Math.cos(phi);
          y = 2 * a * (1 - Math.cos(phi)) * Math.sin(phi);
          break;
        case '1+cos':
          x = 2 * a * (1 + Math.cos(phi)) * Math.cos(phi);
          y = 2 * a * (1 + Math.cos(phi)) * Math.sin(phi);
          break;
        case '1+sin':
          x = 2 * a * (1 + Math.sin(phi)) * Math.cos(phi);
          y = 2 * a * (1 + Math.sin(phi)) * Math.sin(phi);
          break;
        case '1-sin':
          x = 2 * a * (1 - Math.sin(phi)) * Math.cos(phi);
          y = 2 * a * (1 - Math.sin(phi)) * Math.sin(phi);
          break;
      }

      const scale = 40;
      const centerX = 200;
      const centerY = 200;
      points.push(`${centerX + x * scale},${centerY - y * scale}`);
    }

    let formulaText = '';
    switch (cardioidType) {
      case '1-cos':
        formulaText = 'x = 2a(1-cos φ)cos φ, y = 2a(1-cos φ)sin φ';
        break;
      case '1+cos':
        formulaText = 'x = 2a(1+cos φ)cos φ, y = 2a(1+cos φ)sin φ';
        break;
      case '1+sin':
        formulaText = 'x = 2a(1+sin φ)cos φ, y = 2a(1+sin φ)sin φ';
        break;
      case '1-sin':
        formulaText = 'x = 2a(1-sin φ)cos φ, y = 2a(1-sin φ)sin φ';
        break;
    }

    return { path: points.join(' '), formula: formulaText };
  }, [cardioidType, parameter]);

  React.useEffect(() => {
    if (animate) {
      const interval = setInterval(() => {
        setParameter((prev) => {
          const next = prev + 0.05;
          return next > 2 ? 0.5 : next;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [animate]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">❤️ 心形线探索器</h3>
        <p className="text-slate-600 text-sm">
          心形线（Cardioid）是外摆线的特殊情况，形如心形。
          不同的参数组合产生不同方向的心形线。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">心形线类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setCardioidType('1-cos')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  cardioidType === '1-cos'
                    ? 'bg-red-500 text-white shadow-md'
                    : 'bg-red-100 text-red-700 hover:bg-red-200'
                }`}
              >
                1 - cos φ
              </button>
              <button
                onClick={() => setCardioidType('1+cos')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  cardioidType === '1+cos'
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                }`}
              >
                1 + cos φ
              </button>
              <button
                onClick={() => setCardioidType('1+sin')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  cardioidType === '1+sin'
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                1 + sin φ
              </button>
              <button
                onClick={() => setCardioidType('1-sin')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  cardioidType === '1-sin'
                    ? 'bg-fuchsia-500 text-white shadow-md'
                    : 'bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200'
                }`}
              >
                1 - sin φ
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              参数 a: {parameter.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.05"
              value={parameter}
              onChange={(e) => setParameter(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded"
              />
              <span className="text-sm text-slate-700">显示网格</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={animate}
                onChange={(e) => setAnimate(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded"
              />
              <span className="text-sm text-slate-700">动画演示</span>
            </label>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
          <h4 className="text-sm font-semibold text-red-900 mb-2">参数方程</h4>
          <div className="text-xs font-mono text-red-800 space-y-1">
            <p>{formula}</p>
            <p className="mt-2">0 ≤ φ &lt; 2π</p>
          </div>
          <div className="mt-3 p-2 bg-white rounded text-xs text-red-700">
            <p><strong>极坐标形式</strong>:</p>
            <p>r = a(1 ± cos θ) 或 r = a(1 ± sin θ)</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {showGrid && (
            <g opacity="0.2">
              {Array.from({ length: 9 }, (_, i) => {
                const r = (i + 1) * 20;
                return (
                  <circle
                    key={`circle-${i}`}
                    cx="200"
                    cy="200"
                    r={r}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="0.5"
                  />
                );
              })}
              {Array.from({ length: 12 }, (_, i) => {
                const angle = (i * Math.PI) / 6;
                return (
                  <line
                    key={`line-${i}`}
                    x1="200"
                    y1="200"
                    x2={200 + 180 * Math.cos(angle)}
                    y2={200 - 180 * Math.sin(angle)}
                    stroke="#94a3b8"
                    strokeWidth="0.5"
                  />
                );
              })}
            </g>
          )}

          <line x1="20" y1="200" x2="380" y2="200" stroke="#ccc" strokeWidth="1.5" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="#ccc" strokeWidth="1.5" />
          
          <polyline
            points={path}
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">❤️ 几何性质</h4>
          <ul className="text-sm text-red-800 space-y-1">
            <li>• 外摆线的特殊情况（k=1）</li>
            <li>• 一个圆在另一个同半径圆外滚动</li>
            <li>• 周长 = 16a</li>
            <li>• 面积 = 6πa²</li>
          </ul>
        </div>
        <div className="p-4 bg-gradient-to-r from-pink-50 to-fuchsia-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 mb-2">🔄 方向变化</h4>
          <p className="text-sm text-pink-800">
            通过改变参数中的sin/cos和±符号，
            可以生成指向上下左右四个方向的心形线。
            这展示了参数曲线的对称性和灵活性。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <p className="text-sm text-blue-900">
          <strong>💡 物理应用</strong>：
          心形线出现在许多物理现象中，如麦克风的指向性图案（心形指向性）、
          天线辐射模式等。在声学中，心形话筒能有效抑制来自背面的声音。
          参考：<a href="https://mathworld.wolfram.com/Cardioid.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">MathWorld: Cardioid</a>
        </p>
      </div>
    </div>
  );
}
