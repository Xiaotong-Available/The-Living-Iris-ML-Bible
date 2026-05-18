'use client';

import React, { useState, useMemo } from 'react';

export default function CircleToEllipseTransform() {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [showTrajectory, setShowTrajectory] = useState(true);

  const { circlePoints, transformedPoints, squares } = useMemo(() => {
    const numPoints = 37;
    const circle: { x: number; y: number; color: string }[] = [];
    
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * 2 * Math.PI;
      const hue = (i / numPoints) * 360;
      circle.push({
        x: Math.cos(angle),
        y: Math.sin(angle),
        color: `hsl(${hue}, 70%, 50%)`
      });
    }

    // 变换矩阵 (Cholesky分解示例)
    const A = [[1.25, -0.75], [-0.75, 1.25]];
    const SIGMA = [
      [A[0][0] * A[0][0] + A[1][0] * A[1][0], A[0][0] * A[0][1] + A[1][0] * A[1][1]],
      [A[0][1] * A[0][0] + A[1][1] * A[1][0], A[0][1] * A[0][1] + A[1][1] * A[1][1]]
    ];
    const R = [[1.25, -0.75], [0, Math.sqrt(1.25 * 1.25 - 0.75 * 0.75)]];

    const theta = (rotationAngle * Math.PI) / 180;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const U = [[cos, -sin], [sin, cos]];

    const transformed = circle.map(p => {
      // 先旋转
      const x1 = p.x * U[0][0] + p.y * U[0][1];
      const y1 = p.x * U[1][0] + p.y * U[1][1];
      // 再应用变换矩阵
      const x2 = x1 * R[0][0] + y1 * R[0][1];
      const y2 = x1 * R[1][0] + y1 * R[1][1];
      return { x: x2, y: y2, color: p.color };
    });

    // 正方形
    const smallSquare = [
      { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }, { x: 0, y: 0 }
    ];
    const bigSquare = [
      { x: -1, y: -1 }, { x: 1, y: -1 }, { x: 1, y: 1 }, { x: -1, y: 1 }, { x: -1, y: -1 }
    ];

    const transformSquare = (sq: {x: number; y: number}[]) => {
      return sq.map(p => {
        const x1 = p.x * U[0][0] + p.y * U[0][1];
        const y1 = p.x * U[1][0] + p.y * U[1][1];
        const x2 = x1 * R[0][0] + y1 * R[0][1];
        const y2 = x1 * R[1][0] + y1 * R[1][1];
        return { x: x2, y: y2 };
      });
    };

    return {
      circlePoints: circle,
      transformedPoints: transformed,
      squares: {
        small: transformSquare(smallSquare),
        big: transformSquare(bigSquare)
      }
    };
  }, [rotationAngle]);

  const scale = 70;
  const centerX = 200;
  const centerY = 200;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">⭕ 圆到椭圆的仿射变换</h3>
        <p className="text-slate-600 text-sm">
          通过旋转和Cholesky分解变换，将单位圆变为椭圆
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">
              旋转角度: {rotationAngle}°
            </label>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={rotationAngle}
              onChange={(e) => setRotationAngle(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showTrajectory}
              onChange={(e) => setShowTrajectory(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示运动轨迹</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-900 mb-2">变换步骤</h4>
          <div className="text-xs text-purple-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">1. 旋转矩阵U</p>
              <p className="font-mono text-xs">U(θ) = [[cosθ, -sinθ], [sinθ, cosθ]]</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">2. Cholesky分解R</p>
              <p className="font-mono text-xs">ΣIGMA = R^T R</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">3. 组合变换</p>
              <p>x' = U · R · x</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="200" x2="400" y2="200" stroke="#333" strokeWidth="0.5" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="#333" strokeWidth="0.5" />

          {/* 原始单位圆 */}
          <circle cx="200" cy="200" r={scale} fill="none" stroke="#ccc" strokeWidth="0.5" />

          {/* 原始正方形 */}
          <polyline
            points={[{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:0,y:1},{x:0,y:0}].map(p => 
              `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
            fill="none"
            stroke="#ddd"
            strokeWidth="1"
          />
          <polyline
            points={[{x:-1,y:-1},{x:1,y:-1},{x:1,y:1},{x:-1,y:1},{x:-1,y:-1}].map(p => 
              `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
            fill="none"
            stroke="#ddd"
            strokeWidth="0.5"
          />

          {/* 变换后的正方形 */}
          <polyline
            points={squares.small.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
            fill="none"
            stroke="#000"
            strokeWidth="1"
          />
          <polyline
            points={squares.big.map(p => `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
            fill="none"
            stroke="#000"
            strokeWidth="0.5"
          />

          {/* 变换后的椭圆（通过连线近似） */}
          <polyline
            points={[...transformedPoints, transformedPoints[0]].map(p => 
              `${centerX + p.x * scale},${centerY - p.y * scale}`).join(' ')}
            fill="none"
            stroke="#999"
            strokeWidth="0.5"
          />

          {/* 运动轨迹 */}
          {showTrajectory && circlePoints.map((orig, idx) => {
            const trans = transformedPoints[idx];
            return (
              <line
                key={`traj-${idx}`}
                x1={centerX + orig.x * scale}
                y1={centerY - orig.y * scale}
                x2={centerX + trans.x * scale}
                y2={centerY - trans.y * scale}
                stroke="#ddd"
                strokeWidth="0.3"
              />
            );
          })}

          {/* 原始圆上的彩色点 */}
          {circlePoints.map((p, idx) => (
            <circle
              key={`orig-${idx}`}
              cx={centerX + p.x * scale}
              cy={centerY - p.y * scale}
              r="3"
              fill={p.color}
            />
          ))}

          {/* 变换后椭圆上的彩色点 */}
          {transformedPoints.map((p, idx) => (
            <circle
              key={`trans-${idx}`}
              cx={centerX + p.x * scale}
              cy={centerY - p.y * scale}
              r="3"
              fill={p.color}
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎨 颜色编码</h4>
          <p className="text-sm text-blue-800">
            圆上的点用彩虹色编码，
            相同颜色的点显示变换前后的对应关系。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">📐 协方差与椭圆</h4>
          <p className="text-sm text-cyan-800">
            Cholesky分解将协方差矩阵分解为L·L^T，
            对应椭圆的形状和方向。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🔄 旋转效果</h4>
          <p className="text-sm text-teal-800">
            调整旋转角度观察椭圆主轴方向变化，
            轨迹线展示点的运动路径。
          </p>
        </div>
      </div>
    </div>
  );
}
