'use client';

import React, { useState, useMemo } from 'react';

export default function ProjectionExplorer() {
  const [projectionAngle, setProjectionAngle] = useState(45);

  const { dataPoints, projectedPoints, projectionLine } = useMemo(() => {
    // 模拟鸢尾花数据分布
    const points: { x: number; y: number }[] = [];
    const cov = [[1, 0.86], [0.86, 1]];
    
    for (let i = 0; i < 100; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
      
      const x = 5 + z0 * Math.sqrt(cov[0][0]) + z1 * cov[0][1] / Math.sqrt(cov[0][0]);
      const y = 3 + z1 * Math.sqrt(cov[1][1] - cov[0][1] * cov[0][1] / cov[0][0]);
      
      points.push({ x, y });
    }

    const theta = (projectionAngle * Math.PI) / 180;
    const vx = Math.cos(theta);
    const vy = Math.sin(theta);

    const projected = points.map(p => {
      const proj = p.x * vx + p.y * vy;
      return {
        x: proj * vx,
        y: proj * vy
      };
    });

    return {
      dataPoints: points,
      projectedPoints: projected,
      projectionLine: {
        x1: -10 * vx,
        y1: -10 * vy,
        x2: 15 * vx,
        y2: 15 * vy
      }
    };
  }, [projectionAngle]);

  const scale = 30;
  const centerX = 200;
  const centerY = 300;

  // 计算投影数据的统计量
  const theta = (projectionAngle * Math.PI) / 180;
  const vx = Math.cos(theta);
  const vy = Math.sin(theta);
  const projectedValues = dataPoints.map(p => p.x * vx + p.y * vy);
  const mean = projectedValues.reduce((a, b) => a + b, 0) / projectedValues.length;
  const std = Math.sqrt(projectedValues.reduce((a, b) => a + (b - mean) ** 2, 0) / projectedValues.length);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">📊 平面点线投影</h3>
        <p className="text-slate-600 text-sm">
          将2D数据投影到过原点的直线，观察投影分布
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">
              投影角度: {projectionAngle}°
            </label>
            <input
              type="range"
              min="0"
              max="180"
              step="15"
              value={projectionAngle}
              onChange={(e) => setProjectionAngle(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0°</span>
              <span>45°</span>
              <span>90°</span>
              <span>135°</span>
              <span>180°</span>
            </div>
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-xs text-blue-800">
              <strong>投影统计</strong><br/>
              均值: {mean.toFixed(2)}<br/>
              标准差: {std.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">投影原理</h4>
          <div className="text-xs text-indigo-700 space-y-2">
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">投影向量</p>
              <p className="font-mono text-xs">v = [cos{projectionAngle}°, sin{projectionAngle}°]</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">投影值</p>
              <p className="font-mono text-xs">z = x · v = x₁cos θ + x₂sin θ</p>
            </div>
            <div className="p-2 bg-white rounded">
              <p className="font-semibold">投影点</p>
              <p className="font-mono text-xs">x' = z · v</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="300" x2="400" y2="300" stroke="#333" strokeWidth="0.5" />
          <line x1="0" y1="0" x2="0" y2="400" stroke="#333" strokeWidth="0.5" />

          {/* 投影直线 */}
          <line
            x1={centerX + projectionLine.x1 * scale}
            y1={centerY - projectionLine.y1 * scale}
            x2={centerX + projectionLine.x2 * scale}
            y2={centerY - projectionLine.y2 * scale}
            stroke="#000"
            strokeWidth="2"
          />

          {/* 连线 */}
          {dataPoints.map((p, idx) => (
            <line
              key={`line-${idx}`}
              x1={centerX + p.x * scale}
              y1={centerY - p.y * scale}
              x2={centerX + projectedPoints[idx].x * scale}
              y2={centerY - projectedPoints[idx].y * scale}
              stroke="#ccc"
              strokeWidth="0.3"
            />
          ))}

          {/* 投影点 */}
          {projectedPoints.map((p, idx) => (
            <circle
              key={`proj-${idx}`}
              cx={centerX + p.x * scale}
              cy={centerY - p.y * scale}
              r="2"
              fill="#3b82f6"
            />
          ))}

          {/* 原始数据点 */}
          {dataPoints.map((p, idx) => (
            <circle
              key={`data-${idx}`}
              cx={centerX + p.x * scale}
              cy={centerY - p.y * scale}
              r="2"
              fill="#1e293b"
              opacity="0.4"
            />
          ))}

          {/* 质心 */}
          <circle
            cx={centerX + 5 * scale}
            cy={centerY - 3 * scale}
            r="5"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 最大方差投影</h4>
          <p className="text-sm text-blue-800">
            投影后标准差最大的方向，
            对应数据的主成分方向（PCA）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">📉 降维效果</h4>
          <p className="text-sm text-cyan-800">
            投影将2D数据降到1D，
            保留特定方向的信息。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🔍 应用场景</h4>
          <p className="text-sm text-teal-800">
            特征提取、数据可视化、
            Fisher判别分析。
          </p>
        </div>
      </div>
    </div>
  );
}
