'use client';

import React, { useState, useMemo } from 'react';

export default function IrisCurveDemo() {
  const [numCurves, setNumCurves] = useState(200);
  const [seed, setSeed] = useState(42);

  // 伪随机数生成器
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };

  // 计算三阶贝塞尔曲线
  const computeCubicBezier = (p0: number[], p1: number[], p2: number[], p3: number[], steps: number = 50) => {
    const points: Array<{ x: number; y: number }> = [];
    
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const mt = 1 - t;
      const mt2 = mt * mt;
      const mt3 = mt2 * mt;
      
      const x = mt3 * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t3 * p3[0];
      const y = mt3 * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t3 * p3[1];
      
      points.push({ x, y });
    }
    
    return points;
  };

  // 生成鸢尾花曲线数据
  const irisData = useMemo(() => {
    const curves: Array<{
      points: Array<{ x: number; y: number }>;
      color: string;
    }> = [];

    // 随机椭圆参数
    const A1 = 0.3 + seededRandom(seed) * 0.4;
    const B1 = 0.3 + seededRandom(seed + 1) * 0.4;
    const A2 = 0.3 + seededRandom(seed + 2) * 0.4;
    const B2 = 0.3 + seededRandom(seed + 3) * 0.4;

    // 3组连续变化的角度
    const theta1Start = seededRandom(seed + 4) * Math.PI * 2;
    const theta1End = theta1Start + (1 + seededRandom(seed + 5)) * Math.PI * 2;
    const theta2Start = seededRandom(seed + 6) * Math.PI * 2;
    const theta2End = theta2Start + (1 + seededRandom(seed + 7)) * Math.PI * 2;
    const theta3Start = seededRandom(seed + 8) * Math.PI * 2;
    const theta3End = theta3Start + (1 + seededRandom(seed + 9)) * Math.PI * 2;

    // 颜色定义（从深蓝到浅蓝）
    const colors = [
      [4, 99, 128],
      [32, 125, 168],
      [64, 150, 190],
      [96, 175, 212],
      [128, 195, 230],
      [173, 213, 247]
    ];

    for (let i = 0; i < numCurves; i++) {
      const t = i / numCurves;
      
      // 插值角度
      const theta1 = theta1Start + t * (theta1End - theta1Start);
      const theta2 = theta2Start + t * (theta2End - theta2Start);
      const theta3 = theta3Start + t * (theta3End - theta3Start);

      // 4个控制点（椭圆参数化）
      const p0 = [0, 0];
      const p1 = [A1 * Math.cos(theta1), B1 * Math.sin(theta1)];
      const p2 = [A2 * Math.cos(theta2), B2 * Math.sin(theta2)];
      const p3 = [Math.cos(theta3), Math.sin(theta3)];

      // 映射到画布坐标
      const scale = 150;
      const cx = 200, cy = 200;
      
      const points = computeCubicBezier(p0, p1, p2, p3, 30).map(pt => ({
        x: cx + pt.x * scale,
        y: cy + pt.y * scale
      }));

      // 插值颜色
      const colorIdx = t * (colors.length - 1);
      const colorLow = Math.floor(colorIdx);
      const colorHigh = Math.min(colorLow + 1, colors.length - 1);
      const colorT = colorIdx - colorLow;
      
      const r = Math.round(colors[colorLow][0] + colorT * (colors[colorHigh][0] - colors[colorLow][0]));
      const g = Math.round(colors[colorLow][1] + colorT * (colors[colorHigh][1] - colors[colorLow][1]));
      const b = Math.round(colors[colorLow][2] + colorT * (colors[colorHigh][2] - colors[colorLow][2]));

      curves.push({
        points,
        color: `rgba(${r}, ${g}, ${b}, 0.3)`
      });
    }

    return curves;
  }, [numCurves, seed]);

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-purple-800 mb-2">
          🌸 鸢尾花曲线
        </h3>
        <p className="text-sm text-purple-600">
          叠加数百条三阶贝塞尔曲线，通过连续变化的角度参数创造优雅的花瓣图案
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              曲线数量：{numCurves}
            </label>
            <input
              type="range"
              min="50"
              max="500"
              step="50"
              value={numCurves}
              onChange={(e) => setNumCurves(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>50</span>
              <span>250</span>
              <span>500</span>
            </div>
          </div>

          <button
            onClick={() => setSeed(seed + 1)}
            className="w-full px-4 py-2 rounded-lg font-semibold bg-purple-500 text-white hover:bg-purple-600"
          >
            🎲 生成新图案（随机种子）
          </button>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">🔧 参数说明</h4>
            <ul className="text-xs text-purple-700 space-y-1">
              <li>• <strong>曲线阶数</strong>：3阶（4个控制点）</li>
              <li>• <strong>起点</strong>：固定在圆心(0,0)</li>
              <li>• <strong>控制点</strong>：椭圆参数化 (A·cos(θ), B·sin(θ))</li>
              <li>• <strong>角度</strong>：3组连续变化的θ₁, θ₂, θ₃</li>
              <li>• <strong>颜色</strong>：深蓝到浅蓝渐变</li>
              <li>• <strong>透明度</strong>：0.3，增强层次感</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <svg width="400" height="400" viewBox="0 0 400 400" className="rounded-full overflow-hidden">
              {/* 圆形裁剪区域 */}
              <defs>
                <clipPath id="circleClip">
                  <circle cx="200" cy="200" r="195" />
                </clipPath>
              </defs>
              
              <g clipPath="url(#circleClip)">
                {/* 背景 */}
                <circle cx="200" cy="200" r="195" fill="white" />
                
                {/* 鸢尾花曲线 */}
                {irisData.map((curve, idx) => (
                  <polyline
                    key={idx}
                    points={curve.points.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke={curve.color}
                    strokeWidth="0.8"
                  />
                ))}
              </g>
              
              {/* 边框 */}
              <circle cx="200" cy="200" r="195" fill="none" stroke="#e2e8f0" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🎨 算法艺术</h4>
          <p className="text-xs text-purple-700">
            简单数学规则 + 连续参数变化 = 复杂美丽图案<br/>
            体现了"简单规则产生复杂行为"的哲学
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">📐 椭圆参数化</h4>
          <p className="text-xs text-purple-700">
            控制点位置由椭圆方程确定<br/>
            A、B参数控制椭圆的扁平程度
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🌀 连续性</h4>
          <p className="text-xs text-purple-700">
            角度θ连续变化产生平滑过渡<br/>
            相邻曲线之间形成自然的层次
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-purple-100 rounded-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 创作灵感：</strong>
          基于Oliver Brotherhood的开源设计。通过调整随机种子可以生成无限多种独特的鸢尾花图案。
          每个图案都是由数学公式精确计算的，却展现出有机的自然美感——这正是算法艺术的魅力所在。
        </p>
      </div>
    </div>
  );
}
