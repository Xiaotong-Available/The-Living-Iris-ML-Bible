'use client';

import React, { useState, useMemo } from 'react';

type Point = { x: number; y: number };
type Order = 2 | 3 | 4;

export default function BezierGallery() {
  const [order, setOrder] = useState<Order>(2);
  const [seed, setSeed] = useState(42);

  // 伪随机数生成器
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };

  // 生成随机控制点
  const generateRandomPoints = (n: number, index: number, seed: number): Point[] => {
    const points: Point[] = [];
    // 固定起点和终点
    points.push({ x: 10, y: 90 }); // 左下
    
    for (let i = 1; i < n - 1; i++) {
      const r = seededRandom(seed + index * 100 + i * 10);
      const r2 = seededRandom(seed + index * 100 + i * 10 + 1);
      points.push({
        x: 10 + r * 80,
        y: 10 + r2 * 80
      });
    }
    
    points.push({ x: 90, y: 10 }); // 右上
    return points;
  };

  // 计算贝塞尔曲线
  const computeBezier = (points: Point[]): Point[] => {
    const n = points.length - 1;
    const curve: Point[] = [];
    
    const factorial = (num: number): number => {
      if (num <= 1) return 1;
      return num * factorial(num - 1);
    };
    
    for (let t = 0; t <= 1; t += 0.02) {
      let x = 0, y = 0;
      for (let i = 0; i <= n; i++) {
        const binomial = factorial(n) / (factorial(i) * factorial(n - i));
        const bernstein = binomial * Math.pow(t, i) * Math.pow(1 - t, n - i);
        x += bernstein * points[i].x;
        y += bernstein * points[i].y;
      }
      curve.push({ x, y });
    }
    return curve;
  };

  // 生成画廊数据
  const galleryData = useMemo(() => {
    const numPoints = order + 1;
    return Array.from({ length: 18 }, (_, i) => {
      const points = generateRandomPoints(numPoints, i, seed);
      const curve = computeBezier(points);
      return { points, curve };
    });
  }, [order, seed]);

  // 颜色渐变
  const getGradientColor = (t: number): string => {
    // 从深红到深蓝的渐变
    const r = Math.round(180 - t * 100);
    const g = Math.round(80 + t * 100);
    const b = Math.round(100 + t * 100);
    return `rgb(${r}, ${g}, ${b})`;
  };

  // 渲染单个曲线
  const renderCurve = (data: { points: Point[]; curve: Point[] }, index: number) => {
    return (
      <svg width="100" height="100" viewBox="0 0 100 100" className="bg-white border border-slate-200 rounded">
        {/* 控制多边形 */}
        <polyline
          points={data.points.map(p => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="#999"
          strokeWidth="0.5"
          strokeDasharray="2 1"
        />
        
        {/* 贝塞尔曲线（彩虹渐变） */}
        {data.curve.slice(0, -1).map((p, i) => {
          const next = data.curve[i + 1];
          const t = i / data.curve.length;
          return (
            <line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={next.x}
              y2={next.y}
              stroke={getGradientColor(t)}
              strokeWidth="2"
              strokeLinecap="round"
            />
          );
        })}
        
        {/* 控制点 */}
        {data.points.map((p, i) => (
          <g key={i}>
            <line
              x1={p.x - 3}
              y1={p.y - 3}
              x2={p.x + 3}
              y2={p.y + 3}
              stroke="#333"
              strokeWidth="1"
            />
            <line
              x1={p.x - 3}
              y1={p.y + 3}
              x2={p.x + 3}
              y2={p.y - 3}
              stroke="#333"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-cyan-800 mb-2">
          🎨 贝塞尔曲线画廊
        </h3>
        <p className="text-sm text-cyan-600">
          随机生成的控制点产生多样化的曲线形态，固定端点从左下到右上
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <div className="flex gap-2">
          {([2, 3, 4] as Order[]).map(n => (
            <button
              key={n}
              onClick={() => setOrder(n)}
              className={`px-4 py-2 rounded-lg font-semibold ${
                order === n
                  ? 'bg-cyan-500 text-white shadow-lg'
                  : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
              }`}
            >
              {n}阶（{n + 1}点）
            </button>
          ))}
        </div>
        <button
          onClick={() => setSeed(seed + 1)}
          className="px-4 py-2 rounded-lg font-semibold bg-purple-100 text-purple-700 hover:bg-purple-200"
        >
          🎲 重新生成
        </button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-6">
        {galleryData.map((data, idx) => (
          <div key={idx} className="flex justify-center">
            {renderCurve(data, idx)}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-cyan-900 text-sm mb-1">📊 二阶曲线</h4>
          <p className="text-xs text-cyan-700">
            3个控制点，1个中间点控制弯曲方向<br/>
            所有曲线都是抛物线段
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-cyan-900 text-sm mb-1">📈 三阶曲线</h4>
          <p className="text-xs text-cyan-700">
            4个控制点，可产生S形曲线<br/>
            SVG、字体设计最常用
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-cyan-900 text-sm mb-1">🔄 四阶曲线</h4>
          <p className="text-xs text-cyan-700">
            5个控制点，更复杂的弯曲行为<br/>
            可能出现自交叉
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-cyan-100 rounded-lg">
        <p className="text-sm text-cyan-900">
          <strong>💡 观察规律：</strong>
          相同阶数但不同控制点位置产生差异巨大的曲线。
          中间控制点的位置决定曲线的"拉伸"方向和程度。
          曲线颜色从深色（t=0）渐变到浅色（t=1），揭示参数t的行进方向。
        </p>
      </div>
    </div>
  );
}
