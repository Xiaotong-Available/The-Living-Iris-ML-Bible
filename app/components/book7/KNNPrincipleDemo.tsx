'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function KNNPrincipleDemo() {
  const [k, setK] = useState(4);

  // 模拟数据点
  const dataPoints = [
    { x: 150, y: 200, class: 0 }, // C1 红色
    { x: 180, y: 150, class: 0 },
    { x: 200, y: 180, class: 0 },
    { x: 120, y: 160, class: 0 },
    { x: 350, y: 220, class: 1 }, // C2 蓝色
    { x: 380, y: 180, class: 1 },
    { x: 330, y: 250, class: 1 },
    { x: 400, y: 230, class: 1 },
  ];

  const queryPoint = { x: 250, y: 200 };

  // 计算距离并排序
  const distances = dataPoints.map((point, idx) => ({
    ...point,
    idx,
    distance: Math.sqrt(Math.pow(point.x - queryPoint.x, 2) + Math.pow(point.y - queryPoint.y, 2))
  })).sort((a, b) => a.distance - b.distance);

  const neighbors = distances.slice(0, k);
  const votes = {
    C1: neighbors.filter(n => n.class === 0).length,
    C2: neighbors.filter(n => n.class === 1).length
  };
  const predicted = votes.C1 > votes.C2 ? 0 : 1;

  return (
    <div className="space-y-6">
      {/* k值控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          近邻数量 k = {k}
        </label>
        <input
          type="range"
          min="1"
          max="8"
          step="1"
          value={k}
          onChange={(e) => setK(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-600 mt-1">
          <span>1</span>
          <span>4</span>
          <span>8</span>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">k近邻原理：小范围投票</h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-emerald-200">
          <svg width="500" height="350" viewBox="0 0 500 350">
            {/* 近邻圆圈 */}
            {k > 0 && (
              <motion.circle
                cx={queryPoint.x}
                cy={queryPoint.y}
                r={neighbors[k - 1].distance}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ r: 0 }}
                animate={{ r: neighbors[k - 1].distance }}
                transition={{ duration: 0.5 }}
              />
            )}

            {/* 数据点 */}
            {dataPoints.map((point, idx) => {
              const isNeighbor = neighbors.some(n => n.idx === idx);
              return (
                <g key={idx}>
                  <motion.circle
                    cx={point.x}
                    cy={point.y}
                    r={isNeighbor ? 8 : 6}
                    fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                    stroke="white"
                    strokeWidth="2"
                    animate={{ r: isNeighbor ? 8 : 6 }}
                  />
                  {isNeighbor && (
                    <motion.line
                      x1={queryPoint.x}
                      y1={queryPoint.y}
                      x2={point.x}
                      y2={point.y}
                      stroke="#94a3b8"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.5 }}
                    />
                  )}
                </g>
              );
            })}

            {/* 查询点 */}
            <g>
              <circle
                cx={queryPoint.x}
                cy={queryPoint.y}
                r="10"
                fill={predicted === 0 ? '#ef4444' : '#3b82f6'}
                fillOpacity="0.3"
                stroke={predicted === 0 ? '#ef4444' : '#3b82f6'}
                strokeWidth="3"
              />
              <text x={queryPoint.x} y={queryPoint.y - 20} fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                Query
              </text>
            </g>

            {/* 图例 */}
            <g transform="translate(20, 20)">
              <rect width="120" height="80" fill="white" stroke="#cbd5e1" rx="5" />
              <circle cx="20" cy="20" r="6" fill="#ef4444" />
              <text x="35" y="24" fontSize="12" fill="#64748b">Class C₁</text>
              <circle cx="20" cy="45" r="6" fill="#3b82f6" />
              <text x="35" y="49" fontSize="12" fill="#64748b">Class C₂</text>
              <text x="15" y="70" fontSize="11" fill="#10b981" fontWeight="bold">
                k = {k} 邻居
              </text>
            </g>
          </svg>

          {/* 投票结果 */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-red-50 rounded-lg p-3 border border-red-200">
              <div className="text-sm text-red-900">
                <strong>C₁ (红色)：</strong>{votes.C1} / {k} 票
                <br />
                <strong>占比：</strong>{((votes.C1 / k) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>C₂ (蓝色)：</strong>{votes.C2} / {k} 票
                <br />
                <strong>占比：</strong>{((votes.C2 / k) * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="mt-4 bg-emerald-50 rounded-lg p-3 border border-emerald-200">
            <div className="text-sm text-emerald-900 text-center">
              <strong>预测结果：</strong>
              <span className={`ml-2 px-3 py-1 rounded ${predicted === 0 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                {predicted === 0 ? 'Class C₁ (红色)' : 'Class C₂ (蓝色)'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border-2 border-emerald-200">
        <p className="text-sm text-emerald-900">
          <strong>💡 算法流程：</strong>
          ① 计算查询点到所有样本点的距离 → 
          ② 找出k个最近的邻居 → 
          ③ 统计k个邻居的类别投票 → 
          ④ 多数类别即为预测结果
        </p>
      </div>
    </div>
  );
}
