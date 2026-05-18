'use client';

import React, { useState, useMemo } from 'react';

export default function FibonacciSpiral() {
  const [numTerms, setNumTerms] = useState(9);
  const [showSpiral, setShowSpiral] = useState(false);
  const [showLabels, setShowLabels] = useState(true);

  const fibonacci = (n: number): number => {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  };

  const { fibSequence, squares, arcs } = useMemo(() => {
    const fibArray = Array.from({ length: numTerms }, (_, i) => fibonacci(i + 1));
    
    const xArray: number[] = [0];
    const yArray: number[] = [0];
    
    for (let i = 0; i < numTerms; i++) {
      const xDelta = fibArray[i] * Math.pow(-1, Math.floor(i / 2) + 2);
      const yDelta = fibArray[i] * Math.pow(-1, Math.floor((i + 1) / 2) + 1);
      xArray.push(xArray[xArray.length - 1] + xDelta);
      yArray.push(yArray[yArray.length - 1] + yDelta);
    }

    const squaresData = fibArray.map((size, i) => ({
      x: xArray[i],
      y: yArray[i],
      size: size,
      rotation: (i - 1) * 90,
      color: `hsl(${(i / numTerms) * 240}, 70%, ${60 + (i / numTerms) * 20}%)`
    }));

    const arcsData = fibArray.map((size, i) => {
      let arcCenterX = 0, arcCenterY = 0;
      
      for (let j = 0; j <= i; j++) {
        const triangleWave = 4 * Math.abs((j - 1) / 4 - Math.floor((j - 1) / 4 + 0.5)) - 1;
        arcCenterX += fibonacci(j) * triangleWave;
      }
      arcCenterX += 1;
      
      for (let j = 0; j <= i; j++) {
        const triangleWave = 4 * Math.abs((j - 1) / 4 - Math.floor((j - 1) / 4 + 0.5)) - 1;
        arcCenterY += fibonacci(j) * triangleWave;
      }
      
      return {
        cx: arcCenterX,
        cy: arcCenterY,
        r: size,
        startAngle: 180 + i * 90,
        color: `hsl(${(i / numTerms) * 280}, 75%, 55%)`
      };
    });

    return {
      fibSequence: fibArray,
      squares: squaresData,
      arcs: arcsData
    };
  }, [numTerms]);

  const viewBox = useMemo(() => {
    const allX = squares.map(s => [s.x, s.x + s.size]).flat();
    const allY = squares.map(s => [s.y, s.y + s.size]).flat();
    const minX = Math.min(...allX) - 10;
    const maxX = Math.max(...allX) + 10;
    const minY = Math.min(...allY) - 10;
    const maxY = Math.max(...allY) + 10;
    const width = maxX - minX;
    const height = maxY - minY;
    const size = Math.max(width, height);
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    return `${centerX - size/2} ${centerY - size/2} ${size} ${size}`;
  }, [squares]);

  const createArcPath = (cx: number, cy: number, r: number, startAngle: number) => {
    const start = (startAngle * Math.PI) / 180;
    const end = start + Math.PI / 2;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌀 斐波那契螺旋可视化器</h3>
        <p className="text-slate-600 text-sm mb-4">
          斐波那契数列：F(n) = F(n-1) + F(n-2)，通过正方形螺旋展现黄金分割之美。
          每个正方形边长对应一个斐波那契数，逆时针旋转排列形成螺旋。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            斐波那契项数: {numTerms}
          </label>
          <input
            type="range"
            min="5"
            max="12"
            step="1"
            value={numTerms}
            onChange={(e) => setNumTerms(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-slate-500 mt-1">
            数列: {fibSequence.join(', ')}
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showSpiral}
              onChange={(e) => setShowSpiral(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <span className="text-sm text-slate-700">显示螺旋曲线</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <span className="text-sm text-slate-700">显示数值标签</span>
          </label>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-6 mb-6">
        <div className="flex justify-center">
          <svg
            width="600"
            height="600"
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="max-w-full"
          >
          {squares.map((square, i) => (
            <g key={i}>
              <rect
                x={square.x}
                y={square.y}
                width={square.size}
                height={square.size}
                fill={square.color}
                stroke="#1e293b"
                strokeWidth="0.5"
                transform={`rotate(${square.rotation} ${square.x} ${square.y})`}
                opacity="0.8"
              />
              {showLabels && (
                <text
                  x={square.x + square.size / 2}
                  y={square.y + square.size / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#1e293b"
                  fontSize={Math.max(square.size / 3, 2)}
                  fontWeight="bold"
                  transform={`rotate(${square.rotation} ${square.x} ${square.y})`}
                >
                  {fibSequence[i]}
                </text>
              )}
            </g>
          ))}
          
          {showSpiral && arcs.map((arc, i) => (
            <path
              key={`arc-${i}`}
              d={createArcPath(arc.cx, arc.cy, arc.r, arc.startAngle)}
              stroke={arc.color}
              strokeWidth="2"
              fill="none"
              opacity="0.9"
            />
          ))}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">📐 黄金分割</h4>
          <p className="text-sm text-purple-800">
            相邻两项比值 F(n+1)/F(n) 趋向黄金比例 φ ≈ 1.618，
            这是自然界最和谐的比例。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 mb-2">🌻 自然应用</h4>
          <p className="text-sm text-pink-800">
            向日葵种子、松果鳞片、鹦鹉螺贝壳等自然界螺旋，
            都遵循斐波那契数列规律。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-rose-50 to-orange-50 rounded-lg">
          <h4 className="font-semibold text-rose-900 mb-2">🎨 艺术美学</h4>
          <p className="text-sm text-rose-800">
            达芬奇的画作、帕特农神庙比例，
            都巧妙运用了黄金分割原理。
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-sm text-amber-900">
          <strong>💡 探索建议</strong>：
          调整项数观察螺旋扩展规律。开启螺旋曲线模式，看90度圆弧如何连接成对数螺旋。
          注意每个正方形逆时针旋转90度，形成经典的斐波那契螺旋图案。
          这个螺旋与黄金螺旋非常接近，体现了数学与自然的统一。
        </p>
      </div>
    </div>
  );
}
