'use client';

import React, { useState, useMemo } from 'react';

type Point = { x: number; y: number };

export default function BezierCurveExplorer() {
  const [order, setOrder] = useState(2);
  const [draggedPoint, setDraggedPoint] = useState<number | null>(null);
  
  // 初始控制点
  const [points, setPoints] = useState<Point[]>([
    { x: 50, y: 350 },
    { x: 150, y: 50 },
    { x: 250, y: 50 },
    { x: 350, y: 350 }
  ]);

  // 调整控制点数量以匹配阶数
  const controlPoints = useMemo(() => {
    const needed = order + 1;
    if (points.length === needed) return points;
    
    if (points.length < needed) {
      // 需要添加点
      const newPoints = [...points];
      while (newPoints.length < needed) {
        const lastPoint = newPoints[newPoints.length - 1];
        newPoints.push({ 
          x: lastPoint.x + 50, 
          y: 200 + Math.random() * 100 
        });
      }
      return newPoints;
    } else {
      // 需要移除点
      return points.slice(0, needed);
    }
  }, [order, points]);

  // 计算阶乘（必须在使用前定义）
  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  // 计算贝塞尔曲线点
  const bezierCurve = useMemo(() => {
    const n = controlPoints.length - 1;
    const curve: Point[] = [];
    
    for (let t = 0; t <= 1; t += 0.01) {
      let x = 0, y = 0;
      
      // Bernstein多项式
      for (let i = 0; i <= n; i++) {
        const binomial = factorial(n) / (factorial(i) * factorial(n - i));
        const bernstein = binomial * Math.pow(t, i) * Math.pow(1 - t, n - i);
        x += bernstein * controlPoints[i].x;
        y += bernstein * controlPoints[i].y;
      }
      
      curve.push({ x, y });
    }
    
    return curve;
  }, [controlPoints]);

  // 处理鼠标拖动
  const handleMouseDown = (index: number) => {
    setDraggedPoint(index);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggedPoint === null) return;
    
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newPoints = [...points];
    newPoints[draggedPoint] = { 
      x: Math.max(0, Math.min(400, x)), 
      y: Math.max(0, Math.min(400, y)) 
    };
    setPoints(newPoints);
  };

  const handleMouseUp = () => {
    setDraggedPoint(null);
  };

  // 重置控制点
  const resetPoints = () => {
    setPoints([
      { x: 50, y: 350 },
      { x: 150, y: 50 },
      { x: 250, y: 50 },
      { x: 350, y: 350 }
    ]);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📐 贝塞尔曲线探索器</h3>
        <p className="text-slate-600 text-sm">
          拖动控制点，观察贝塞尔曲线如何实时变化。调整阶数体验不同复杂度的曲线。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              曲线阶数：{order}阶（{order + 1}个控制点）
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(n => (
                <button
                  key={n}
                  onClick={() => setOrder(n)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    order === n 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {n}阶
                </button>
              ))}
            </div>
          </div>

          <div>
            <button
              onClick={resetPoints}
              className="w-full px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              🔄 重置控制点
            </button>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">贝塞尔曲线公式</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p className="font-mono">B(t) = Σ C(n,i)·t^i·(1-t)^(n-i)·P_i</p>
            <p><strong>n:</strong> 阶数 = {order}</p>
            <p><strong>t:</strong> 参数 ∈ [0, 1]</p>
            <p><strong>C(n,i):</strong> 组合数（二项式系数）</p>
            <p><strong>P_i:</strong> 控制点坐标</p>
            <p className="mt-2 text-blue-600">
              💡 拖动红色控制点改变曲线形状
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg 
          width="400" 
          height="400" 
          viewBox="0 0 400 400" 
          className="border-2 border-slate-300 rounded-lg bg-slate-50 cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* 网格 */}
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <line 
                x1={(i + 1) * 40} y1="0" 
                x2={(i + 1) * 40} y2="400" 
                stroke="#e0e0e0" 
                strokeWidth="1" 
              />
              <line 
                x1="0" y1={(i + 1) * 40} 
                x2="400" y2={(i + 1) * 40} 
                stroke="#e0e0e0" 
                strokeWidth="1" 
              />
            </g>
          ))}

          {/* 控制多边形 */}
          <polyline
            points={controlPoints.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#999"
            strokeWidth="1"
            strokeDasharray="4 2"
          />

          {/* 贝塞尔曲线 */}
          <polyline
            points={bezierCurve.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
          />

          {/* 控制点 */}
          {controlPoints.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r="8"
                fill={index === 0 || index === controlPoints.length - 1 ? '#dc2626' : '#ef4444'}
                stroke="#fff"
                strokeWidth="2"
                style={{ cursor: 'move' }}
                onMouseDown={() => handleMouseDown(index)}
              />
              <text
                x={point.x}
                y={point.y - 15}
                textAnchor="middle"
                fontSize="12"
                fill="#1e293b"
                fontWeight="bold"
              >
                P{index}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">🎯 端点插值</h4>
          <p className="text-sm text-red-800">
            曲线必定通过首尾控制点P₀和P_n，中间控制点影响形状。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📦 凸包性质</h4>
          <p className="text-sm text-blue-800">
            曲线完全位于控制点构成的凸包内，不会超出范围。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔄 平滑性</h4>
          <p className="text-sm text-purple-800">
            贝塞尔曲线天然平滑，广泛应用于字体设计和图形学。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">⚙️ 阶数影响</h4>
          <p className="text-sm text-green-800">
            阶数越高，曲线越灵活，但计算成本增加。3阶最常用。
          </p>
        </div>
      </div>
    </div>
  );
}
