'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KNNParameterExplorer() {
  const [k, setK] = useState(4);
  const [weightMode, setWeightMode] = useState<'uniform' | 'distance'>('uniform');

  // 模拟查询点周围的数据点
  const queryPoint = { x: 250, y: 200 };
  
  const dataPoints = [
    { x: 180, y: 180, class: 0, distance: 0 },
    { x: 200, y: 160, class: 0, distance: 0 },
    { x: 220, y: 190, class: 0, distance: 0 },
    { x: 160, y: 200, class: 1, distance: 0 },
    { x: 190, y: 230, class: 1, distance: 0 },
    { x: 210, y: 220, class: 0, distance: 0 },
    { x: 280, y: 180, class: 1, distance: 0 },
    { x: 300, y: 200, class: 1, distance: 0 },
    { x: 320, y: 210, class: 1, distance: 0 },
    { x: 290, y: 230, class: 1, distance: 0 },
    { x: 260, y: 240, class: 1, distance: 0 },
    { x: 240, y: 250, class: 1, distance: 0 },
    { x: 270, y: 160, class: 1, distance: 0 },
    { x: 230, y: 170, class: 0, distance: 0 },
    { x: 310, y: 230, class: 1, distance: 0 },
    { x: 170, y: 210, class: 0, distance: 0 },
  ];

  // 计算距离
  const pointsWithDist = dataPoints.map(p => ({
    ...p,
    distance: Math.sqrt(Math.pow(p.x - queryPoint.x, 2) + Math.pow(p.y - queryPoint.y, 2))
  })).sort((a, b) => a.distance - b.distance);

  const neighbors = pointsWithDist.slice(0, k);
  const maxDist = neighbors[neighbors.length - 1].distance;
  const minDist = neighbors[0].distance;

  // 计算投票权重
  const calculateWeight = (dist: number) => {
    if (weightMode === 'uniform') return 1;
    // distance模式：权重 = (maxDist - dist) / (maxDist - minDist)
    if (maxDist === minDist) return 1;
    return (maxDist - dist) / (maxDist - minDist);
  };

  // 计算投票结果
  let voteC1 = 0, voteC2 = 0;
  neighbors.forEach(n => {
    const weight = calculateWeight(n.distance);
    if (n.class === 0) voteC1 += weight;
    else voteC2 += weight;
  });

  const predicted = voteC1 > voteC2 ? 0 : 1;

  return (
    <div className="space-y-6">
      {/* 参数控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
          {/* k值控制 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              近邻数量 k = {k}
            </label>
            <input
              type="range"
              min="4"
              max="16"
              step="4"
              value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>4</span>
              <span>8</span>
              <span>12</span>
              <span>16</span>
            </div>
          </div>

          {/* 投票权重模式 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              投票权重模式
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setWeightMode('uniform')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'uniform'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                等权重
              </button>
              <button
                onClick={() => setWeightMode('distance')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'distance'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                距离加权
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          k值与投票权重影响
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
          <svg width="550" height="420" viewBox="0 0 550 420">
            {/* 近邻圆圈 */}
            <motion.circle
              cx={queryPoint.x}
              cy={queryPoint.y}
              r={maxDist}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeDasharray="5,5"
              key={`circle-${k}`}
              initial={{ r: 0 }}
              animate={{ r: maxDist }}
              transition={{ duration: 0.5 }}
            />

            {/* 数据点和连线 */}
            {pointsWithDist.map((point, idx) => {
              const isNeighbor = idx < k;
              const weight = isNeighbor ? calculateWeight(point.distance) : 0;
              
              return (
                <g key={idx}>
                  {isNeighbor && (
                    <motion.line
                      x1={queryPoint.x}
                      y1={queryPoint.y}
                      x2={point.x}
                      y2={point.y}
                      stroke={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      strokeWidth={weightMode === 'uniform' ? 2 : 1 + weight * 3}
                      strokeDasharray="2,2"
                      opacity={0.4}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.4 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  <motion.circle
                    cx={point.x}
                    cy={point.y}
                    r={isNeighbor ? 7 : 5}
                    fill={point.class === 0 ? '#ef4444' : '#3b82f6'}
                    stroke="white"
                    strokeWidth="2"
                    opacity={isNeighbor ? 1 : 0.3}
                    animate={{ 
                      r: isNeighbor ? 7 : 5,
                      opacity: isNeighbor ? 1 : 0.3
                    }}
                  />
                </g>
              );
            })}

            {/* 查询点 */}
            <circle
              cx={queryPoint.x}
              cy={queryPoint.y}
              r="12"
              fill={predicted === 0 ? '#ef4444' : '#3b82f6'}
              fillOpacity="0.3"
              stroke={predicted === 0 ? '#ef4444' : '#3b82f6'}
              strokeWidth="3"
            />
            <text x={queryPoint.x} y={queryPoint.y - 20} fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              Query
            </text>

            {/* 图例 */}
            <g transform="translate(20, 320)">
              <rect width="240" height="90" fill="white" stroke="#cbd5e1" rx="5" />
              <circle cx="20" cy="20" r="6" fill="#ef4444" />
              <text x="35" y="24" fontSize="12" fill="#64748b">Class C₁ (红色)</text>
              <circle cx="20" cy="45" r="6" fill="#3b82f6" />
              <text x="35" y="49" fontSize="12" fill="#64748b">Class C₂ (蓝色)</text>
              <text x="15" y="72" fontSize="11" fill="#06b6d4" fontWeight="bold">
                k = {k} | {weightMode === 'uniform' ? '等权投票' : '距离加权'}
              </text>
            </g>
          </svg>

          {/* 投票结果 */}
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-red-50 rounded-lg p-3 border border-red-200">
              <div className="text-sm text-red-900">
                <strong>C₁ (红色)</strong>
                <br />
                票数: {voteC1.toFixed(2)}
                <br />
                占比: {((voteC1 / (voteC1 + voteC2)) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>C₂ (蓝色)</strong>
                <br />
                票数: {voteC2.toFixed(2)}
                <br />
                占比: {((voteC2 / (voteC1 + voteC2)) * 100).toFixed(1)}%
              </div>
            </div>
            <div className={`rounded-lg p-3 border ${predicted === 0 ? 'bg-red-100 border-red-300' : 'bg-blue-100 border-blue-300'}`}>
              <div className={`text-sm ${predicted === 0 ? 'text-red-900' : 'text-blue-900'}`}>
                <strong>预测结果</strong>
                <br />
                {predicted === 0 ? 'Class C₁' : 'Class C₂'}
                <br />
                ({predicted === 0 ? '红色' : '蓝色'})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-200">
        <div className="text-sm text-cyan-900 space-y-2">
          <p>
            <strong>💡 k值影响：</strong>
            k=4时精确但易受噪声影响，k=16时平滑但边界模糊
          </p>
          <p>
            <strong>💡 投票权重：</strong>
            等权重模式下每个邻居一票；距离加权模式下，距离近的邻居权重更大（连线越粗，权重越大）
          </p>
          <p>
            <strong>💡 权重公式：</strong>
            w = (d_max - d) / (d_max - d_min)，距离越近权重越大
          </p>
        </div>
      </div>
    </div>
  );
}
