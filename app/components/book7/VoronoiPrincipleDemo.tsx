'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function VoronoiPrincipleDemo() {
  const [showQuery, setShowQuery] = useState(false);
  const [queryPos, setQueryPos] = useState({ x: 480, y: 280 });

  // 三个质心
  const centroids = [
    { x: 200, y: 300, label: 'μ₁', class: 0, color: '#10b981' },
    { x: 400, y: 400, label: 'μ₂', class: 1, color: '#3b82f6' },
    { x: 500, y: 250, label: 'μ₃', class: 2, color: '#a855f7' }
  ];

  // 计算查询点到各质心的距离
  const distances = centroids.map((c, idx) => ({
    ...c,
    idx,
    dist: Math.sqrt(Math.pow(queryPos.x - c.x, 2) + Math.pow(queryPos.y - c.y, 2))
  })).sort((a, b) => a.dist - b.dist);

  const nearest = distances[0];

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowQuery(!showQuery)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showQuery
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showQuery ? '隐藏查询点' : '显示查询点'}
          </button>
          {showQuery && (
            <div className="text-sm text-slate-700">
              <strong>提示：</strong>点击画布上的任意位置放置查询点
            </div>
          )}
        </div>
      </div>

      {/* Voronoi图可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          Voronoi图：决策边界为质心的中垂线
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg 
            width="700" 
            height="500" 
            viewBox="0 0 700 500"
            onClick={(e) => {
              if (showQuery) {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 700;
                const y = ((e.clientY - rect.top) / rect.height) * 500;
                setQueryPos({ x, y });
              }
            }}
            className={showQuery ? 'cursor-crosshair' : ''}
          >
            {/* Voronoi区域（简化表示） */}
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.1 }} />
                <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.1 }} />
              </linearGradient>
            </defs>

            {/* 区域背景 */}
            <rect x="0" y="0" width="700" height="500" fill="#f8fafc" />

            {/* 质心间的中垂线 */}
            {centroids.map((c1, i) =>
              centroids.slice(i + 1).map((c2, j) => {
                // 计算中点
                const midX = (c1.x + c2.x) / 2;
                const midY = (c1.y + c2.y) / 2;
                
                // 计算垂直方向
                const dx = c2.x - c1.x;
                const dy = c2.y - c1.y;
                const len = Math.sqrt(dx * dx + dy * dy);
                const perpX = -dy / len * 200;
                const perpY = dx / len * 200;

                return (
                  <g key={`${i}-${j}`}>
                    {/* 中垂线 */}
                    <line
                      x1={midX - perpX}
                      y1={midY - perpY}
                      x2={midX + perpX}
                      y2={midY + perpY}
                      stroke="#64748b"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    {/* 质心连线（虚线） */}
                    <line
                      x1={c1.x}
                      y1={c1.y}
                      x2={c2.x}
                      y2={c2.y}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                      strokeDasharray="3,3"
                      opacity="0.5"
                    />
                    {/* 中点标记 */}
                    <circle
                      cx={midX}
                      cy={midY}
                      r="3"
                      fill="#64748b"
                    />
                  </g>
                );
              })
            )}

            {/* 质心 */}
            {centroids.map((c, idx) => (
              <g key={idx}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r="12"
                  fill={c.color}
                  stroke="white"
                  strokeWidth="3"
                />
                <circle
                  cx={c.x}
                  cy={c.y}
                  r="5"
                  fill="white"
                />
                <text
                  x={c.x}
                  y={c.y - 20}
                  fontSize="14"
                  fill={c.color}
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {c.label}
                </text>
              </g>
            ))}

            {/* 查询点 */}
            {showQuery && (
              <g>
                {/* 到各质心的连线 */}
                {distances.map((d, idx) => (
                  <line
                    key={idx}
                    x1={queryPos.x}
                    y1={queryPos.y}
                    x2={d.x}
                    y2={d.y}
                    stroke={d.color}
                    strokeWidth={idx === 0 ? 3 : 1.5}
                    strokeDasharray="2,2"
                    opacity={idx === 0 ? 0.8 : 0.3}
                  />
                ))}

                {/* 距离标注 */}
                {distances.map((d, idx) => (
                  <text
                    key={idx}
                    x={(queryPos.x + d.x) / 2}
                    y={(queryPos.y + d.y) / 2 - 10}
                    fontSize="11"
                    fill={d.color}
                    textAnchor="middle"
                    fontWeight={idx === 0 ? 'bold' : 'normal'}
                  >
                    {d.label}: {d.dist.toFixed(1)}
                  </text>
                ))}

                {/* 查询点标记 */}
                <circle
                  cx={queryPos.x}
                  cy={queryPos.y}
                  r="10"
                  fill={nearest.color}
                  fillOpacity="0.3"
                  stroke={nearest.color}
                  strokeWidth="3"
                />
                <text
                  x={queryPos.x}
                  y={queryPos.y + 25}
                  fontSize="12"
                  fill="#64748b"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  Query
                </text>
              </g>
            )}

            {/* 标注说明 */}
            <g transform="translate(20, 20)">
              <rect width="200" height="80" fill="white" stroke="#cbd5e1" rx="5" opacity="0.95" />
              <text x="100" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">
                决策边界
              </text>
              <line x1="30" y1="35" x2="170" y2="35" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
              <text x="100" y="55" fontSize="10" fill="#64748b" textAnchor="middle">
                两质心的中垂线
              </text>
              <text x="100" y="70" fontSize="9" fill="#64748b" textAnchor="middle">
                到两质心距离相等
              </text>
            </g>
          </svg>

          {/* 距离比较面板 */}
          {showQuery && (
            <motion.div 
              className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-sm text-blue-900">
                <strong>查询点到各质心的距离：</strong>
                <div className="mt-2 space-y-1">
                  {distances.map((d, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center justify-between ${
                        idx === 0 ? 'font-bold' : ''
                      }`}
                      style={{ color: d.color }}
                    >
                      <span>
                        {idx === 0 && '✓ '}
                        到 {d.label} 的距离:
                      </span>
                      <span>{d.dist.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <strong>预测分类：</strong>
                  <span className="ml-2 px-3 py-1 rounded" style={{ 
                    backgroundColor: nearest.color + '30',
                    color: nearest.color
                  }}>
                    {nearest.label} ({['Setosa', 'Versicolor', 'Virginica'][nearest.class]})
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* 原理说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p>
            <strong>💡 Voronoi图（沃罗诺伊图）原理：</strong>
          </p>
          <div className="ml-4 space-y-1">
            <div>• <strong>质心：</strong>每个类别样本数据的平均位置 μₖ = (1/count(Cₖ)) Σ x⁽ⁱ⁾</div>
            <div>• <strong>中垂线：</strong>任意两个质心的中垂线上，点到两质心距离相等</div>
            <div>• <strong>决策规则：</strong>查询点属于距离最近的质心所代表的类别</div>
            <div>• <strong>Voronoi区域：</strong>每个质心周围由中垂线围成的区域</div>
            <div>• <strong>几何意义：</strong>平面被质心的中垂线划分为多个区域</div>
          </div>
        </div>
      </div>
    </div>
  );
}
