'use client';

import React, { useMemo } from 'react';

export default function MultiDirectionProjection() {
  const { dataPoints, projections } = useMemo(() => {
    // 生成相关性数据
    const cov = [[1, 0.86], [0.86, 1]];
    const points: { x: number; y: number }[] = [];
    
    for (let i = 0; i < 118; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
      
      const x = z0 * Math.sqrt(cov[0][0]) + z1 * cov[0][1] / Math.sqrt(cov[0][0]);
      const y = z1 * Math.sqrt(cov[1][1] - cov[0][1] * cov[0][1] / cov[0][0]);
      
      points.push({ x, y });
    }

    // 16个方向投影
    const numDirections = 16;
    const projectionResults: Array<{
      angle: number;
      theta: number;
      color: string;
      projected: Array<{ x: number; y: number; value: number }>;
      mean: number;
      std: number;
      direction: { x: number; y: number };
      offset: { x: number; y: number };
    }> = [];
    
    for (let i = 0; i < numDirections; i++) {
      const angle = (i / numDirections) * 360;
      const theta = (angle * Math.PI) / 180;
      const vx = Math.cos(theta);
      const vy = Math.sin(theta);
      
      // 投影到不过原点的直线
      const R = 10;
      const alpha = theta - Math.PI / 2;
      const p0x = R * Math.cos(alpha);
      const p0y = R * Math.sin(alpha);
      
      const projected = points.map(p => {
        const z = p.x * vx + p.y * vy;
        const projX = z * vx + p0x * (1 - vx * vx) + p0y * (-vx * vy);
        const projY = z * vy + p0x * (-vx * vy) + p0y * (1 - vy * vy);
        return { x: projX, y: projY, value: z };
      });

      // 计算统计量
      const values = projected.map(p => p.value);
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const std = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length);
      
      projectionResults.push({
        angle,
        theta,
        color: `hsl(${angle}, 70%, 50%)`,
        projected,
        mean,
        std,
        direction: { x: vx, y: vy },
        offset: { x: p0x, y: p0y }
      });
    }

    return { dataPoints: points, projections: projectionResults };
  }, []);

  const scale = 15;
  const centerX = 200;
  const centerY = 200;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌈 16个方向同时投影</h3>
        <p className="text-slate-600 text-sm">
          将数据同时投影到16个均匀分布的方向，用彩虹色区分
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-indigo-900 mb-2">🎨 颜色编码</h4>
          <p className="text-xs text-indigo-700 mb-2">
            16个方向用HSV色谱标记，每隔22.5度一个方向。
            相同颜色的点、线、曲线属于同一投影方向。
          </p>
          <div className="flex items-center gap-1 mt-2">
            {projections.slice(0, 8).map((proj, idx) => (
              <div
                key={idx}
                className="h-4 flex-1 rounded"
                style={{ backgroundColor: proj.color }}
                title={`${proj.angle.toFixed(0)}°`}
              />
            ))}
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-900 mb-2">📊 方差分析</h4>
          <p className="text-xs text-purple-700">
            最大标准差方向: {projections.reduce((max, p) => p.std > max.std ? p : max, projections[0]).angle.toFixed(0)}°
            (std = {projections.reduce((max, p) => p.std > max.std ? p : max, projections[0]).std.toFixed(2)})
          </p>
          <p className="text-xs text-purple-700 mt-1">
            最小标准差方向: {projections.reduce((min, p) => p.std < min.std ? p : min, projections[0]).angle.toFixed(0)}°
            (std = {projections.reduce((min, p) => p.std < min.std ? p : min, projections[0]).std.toFixed(2)})
          </p>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="200" x2="400" y2="200" stroke="#333" strokeWidth="0.5" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="#333" strokeWidth="0.5" />

          {/* 所有投影方向的结果 */}
          {projections.map((proj, idx) => (
            <g key={`proj-${idx}`} opacity="0.6">
              {/* 投影点 */}
              {proj.projected.map((p, pidx) => (
                <circle
                  key={`point-${idx}-${pidx}`}
                  cx={centerX + p.x * scale}
                  cy={centerY - p.y * scale}
                  r="1.5"
                  fill={proj.color}
                />
              ))}
              
              {/* 连线（每10个点绘制一条，避免过密） */}
              {proj.projected.filter((_, i) => i % 10 === 0).map((p, pidx) => {
                const orig = dataPoints[pidx * 10];
                return (
                  <line
                    key={`line-${idx}-${pidx}`}
                    x1={centerX + orig.x * scale}
                    y1={centerY - orig.y * scale}
                    x2={centerX + p.x * scale}
                    y2={centerY - p.y * scale}
                    stroke={proj.color}
                    strokeWidth="0.1"
                    opacity="0.3"
                  />
                );
              })}

              {/* 简化的PDF曲线（仅绘制方向指示） */}
              <line
                x1={centerX + proj.offset.x * scale - proj.direction.y * proj.std * scale * 2}
                y1={centerY - proj.offset.y * scale + proj.direction.x * proj.std * scale * 2}
                x2={centerX + proj.offset.x * scale + proj.direction.y * proj.std * scale * 2}
                y2={centerY - proj.offset.y * scale - proj.direction.x * proj.std * scale * 2}
                stroke={proj.color}
                strokeWidth="2"
              />
            </g>
          ))}

          {/* 原始数据点（半透明黑色） */}
          {dataPoints.map((p, idx) => (
            <circle
              key={`orig-${idx}`}
              cx={centerX + p.x * scale}
              cy={centerY - p.y * scale}
              r="1"
              fill="#000"
              opacity="0.2"
            />
          ))}

          {/* 质心 */}
          <circle cx="200" cy="200" r="4" fill="#dc2626" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎯 主成分方向</h4>
          <p className="text-sm text-blue-800">
            方差最大的方向对应第一主成分，
            揭示数据的主要变化方向。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">📐 相关性可视化</h4>
          <p className="text-sm text-cyan-800">
            正相关数据在对角线方向方差大，
            垂直方向方差小。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🌟 放射状分布</h4>
          <p className="text-sm text-teal-800">
            16个方向的投影形成完整的
            "指纹"，展示数据全貌。
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl">
        <h4 className="text-lg font-semibold text-violet-900 mb-2">💡 PCA联系</h4>
        <p className="text-violet-800 text-sm">
          主成分分析（PCA）就是寻找使投影方差最大的方向。
          第一主成分是方差最大的方向，第二主成分是在垂直于第一主成分的方向中方差最大的方向。
          通过观察16个方向的标准差分布，可以直观理解PCA的目标。
        </p>
      </div>
    </div>
  );
}
