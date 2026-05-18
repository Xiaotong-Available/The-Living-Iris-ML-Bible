'use client';

import React, { useState, useMemo } from 'react';

type SubdivLevel = 1 | 2 | 3 | 4 | 5 | 6;

export default function BarycentricRGBDemo() {
  const [subdivLevel, setSubdivLevel] = useState<SubdivLevel>(4);
  const [showSmooth, setShowSmooth] = useState(true);

  // 生成三角形细分网格点
  const generateTrianglePoints = (subdiv: number) => {
    const points: Array<{
      theta1: number;
      theta2: number;
      theta3: number;
      x: number;
      y: number;
    }> = [];

    // 等边三角形顶点
    const r1 = [0, 0];
    const r2 = [1, 0];
    const r3 = [0.5, Math.sqrt(3) / 2];

    const n = Math.pow(2, subdiv);
    
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= n - i; j++) {
        const theta1 = i / n;
        const theta2 = j / n;
        const theta3 = 1 - theta1 - theta2;

        // 重心坐标转直角坐标
        const x = theta1 * r1[0] + theta2 * r2[0] + theta3 * r3[0];
        const y = theta1 * r1[1] + theta2 * r2[1] + theta3 * r3[1];

        points.push({ theta1, theta2, theta3, x, y });
      }
    }

    return points;
  };

  const points = useMemo(() => generateTrianglePoints(subdivLevel), [subdivLevel]);

  // 重心坐标转RGB颜色
  const toRGB = (theta1: number, theta2: number, theta3: number): string => {
    const r = Math.round(theta1 * 255);
    const g = Math.round(theta2 * 255);
    const b = Math.round(theta3 * 255);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const height = 300;
  const width = 346;

  return (
    <div className="w-full bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-rose-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-rose-800 mb-2">
          🎨 重心坐标系RGB颜色混合
        </h3>
        <p className="text-sm text-rose-600">
          将重心坐标(θ₁, θ₂, θ₃)直接映射为RGB颜色值
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              细分级别 = {subdivLevel} （{Math.pow(2, subdivLevel) + 1}层）
            </label>
            <input
              type="range"
              min="1"
              max="6"
              value={subdivLevel}
              onChange={(e) => setSubdivLevel(Number(e.target.value) as SubdivLevel)}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>稀疏</span>
              <span>密集</span>
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSmooth}
                onChange={(e) => setShowSmooth(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示平滑渐变对比</span>
            </label>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-rose-900 mb-2">🎯 顶点颜色</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(255,0,0)' }}></div>
                <span>θ₁顶点 (1,0,0) → <strong className="text-red-600">红色</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(0,255,0)' }}></div>
                <span>θ₂顶点 (0,1,0) → <strong className="text-green-600">绿色</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(0,0,255)' }}></div>
                <span>θ₃顶点 (0,0,1) → <strong className="text-blue-600">蓝色</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded" style={{ backgroundColor: 'rgb(85,85,85)' }}></div>
                <span>中心 (⅓,⅓,⅓) → <strong className="text-gray-600">灰色</strong></span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* 散点图 */}
          <div className="bg-white rounded-lg p-3">
            <div className="text-center text-xs text-slate-600 mb-2">散点图（subdiv={subdivLevel}）</div>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
              {points.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x * width}
                  cy={height - p.y * width}
                  r={subdivLevel <= 3 ? 8 : subdivLevel <= 4 ? 5 : 3}
                  fill={toRGB(p.theta1, p.theta2, p.theta3)}
                />
              ))}
              {/* 顶点标签 */}
              <text x={5} y={height - 5} fontSize="12" fontWeight="bold" fill="#dc2626">Red (1,0,0)</text>
              <text x={width - 5} y={height - 5} textAnchor="end" fontSize="12" fontWeight="bold" fill="#16a34a">Green (0,1,0)</text>
              <text x={width/2} y={15} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#2563eb">Blue (0,0,1)</text>
            </svg>
          </div>

          {/* 平滑渐变 */}
          {showSmooth && (
            <div className="bg-white rounded-lg p-3">
              <div className="text-center text-xs text-slate-600 mb-2">平滑渐变效果</div>
              <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                <defs>
                  <linearGradient id="rgbGradient" x1="0%" y1="100%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(255,0,0)" />
                    <stop offset="50%" stopColor="rgb(128,128,0)" />
                    <stop offset="100%" stopColor="rgb(0,255,0)" />
                  </linearGradient>
                </defs>
                {/* 用多个小三角形模拟渐变 */}
                {Array.from({ length: 50 }).map((_, i) =>
                  Array.from({ length: 50 - i }).map((_, j) => {
                    const theta1 = i / 50;
                    const theta2 = j / 50;
                    const theta3 = 1 - theta1 - theta2;
                    const x = theta1 * 0 + theta2 * width + theta3 * (width / 2);
                    const y = height - (theta1 * 0 + theta2 * 0 + theta3 * height);
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={x - 4}
                        y={y - 4}
                        width={8}
                        height={8}
                        fill={toRGB(theta1, theta2, theta3)}
                      />
                    );
                  })
                )}
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">📐 线性插值</h4>
          <p className="text-xs text-rose-700">
            RGB = (θ₁×255, θ₂×255, θ₃×255)<br/>
            任意点颜色是三个顶点的加权平均
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">🔺 几何意义</h4>
          <p className="text-xs text-rose-700">
            重心坐标表示点P相对三顶点的"亲近程度"<br/>
            θᵢ越大，颜色越接近顶点i的颜色
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">🎨 颜色混合</h4>
          <p className="text-xs text-rose-700">
            边中点：黄(RG)、青(GB)、品红(RB)<br/>
            中心：灰色（等量RGB混合）
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-rose-100 rounded-lg">
        <p className="text-sm text-rose-900">
          <strong>💡 教学意义：</strong>
          这个可视化揭示了重心坐标的本质——线性插值。
          任意点的属性（颜色）是三个顶点属性的加权平均，权重就是重心坐标。
          这个原理在计算机图形学、有限元分析等领域广泛应用。
        </p>
      </div>
    </div>
  );
}
