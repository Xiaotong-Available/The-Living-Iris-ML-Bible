'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KValueImpactDemo() {
  const [k, setK] = useState(4);

  // 查询点
  const queryPoint = { x: 300, y: 200 };

  // 数据点（按距离排序）
  const dataPoints = [
    { x: 270, y: 180, class: 0, dist: 36 },
    { x: 280, y: 210, class: 0, dist: 24 },
    { x: 290, y: 190, class: 0, dist: 14 },
    { x: 310, y: 230, class: 1, dist: 32 },
    { x: 250, y: 200, class: 0, dist: 50 },
    { x: 320, y: 190, class: 1, dist: 24 },
    { x: 330, y: 210, class: 1, dist: 32 },
    { x: 340, y: 200, class: 1, dist: 40 },
    { x: 240, y: 180, class: 0, dist: 66 },
    { x: 350, y: 220, class: 1, dist: 54 },
    { x: 360, y: 200, class: 1, dist: 60 },
    { x: 230, y: 200, class: 1, dist: 70 },
    { x: 370, y: 210, class: 1, dist: 71 },
    { x: 220, y: 190, class: 1, dist: 82 },
    { x: 380, y: 220, class: 1, dist: 84 },
    { x: 210, y: 200, class: 1, dist: 90 },
  ];

  const neighbors = dataPoints.slice(0, k);
  const maxDist = neighbors[neighbors.length - 1].dist;

  // 计算投票
  const votes = {
    C1: neighbors.filter(n => n.class === 0).length,
    C2: neighbors.filter(n => n.class === 1).length
  };

  const predicted = votes.C1 > votes.C2 ? 0 : (votes.C1 < votes.C2 ? 1 : -1);
  const percentC1 = (votes.C1 / k * 100).toFixed(1);
  const percentC2 = (votes.C2 / k * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* k值控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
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
          <span>k=4</span>
          <span>k=8</span>
          <span>k=12</span>
          <span>k=16</span>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          k值影响查询点分类结果
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
          <svg width="600" height="450" viewBox="0 0 600 450">
            {/* 近邻圆圈 */}
            <motion.circle
              cx={queryPoint.x}
              cy={queryPoint.y}
              r={maxDist}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5,5"
              key={`circle-${k}`}
              initial={{ r: 0 }}
              animate={{ r: maxDist }}
              transition={{ duration: 0.5 }}
            />

            {/* 数据点和连线 */}
            {dataPoints.map((point, idx) => {
              const isNeighbor = idx < k;
              
              return (
                <g key={idx}>
                  {isNeighbor && (
                    <motion.line
                      x1={queryPoint.x}
                      y1={queryPoint.y}
                      x2={point.x}
                      y2={point.y}
                      stroke={point.class === 0 ? '#ef4444' : '#3b82f6'}
                      strokeWidth="1.5"
                      strokeDasharray="2,2"
                      opacity="0.3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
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
            <g>
              <circle
                cx={queryPoint.x}
                cy={queryPoint.y}
                r="12"
                fill={predicted === 0 ? '#ef4444' : predicted === 1 ? '#3b82f6' : '#94a3b8'}
                fillOpacity="0.3"
                stroke={predicted === 0 ? '#ef4444' : predicted === 1 ? '#3b82f6' : '#94a3b8'}
                strokeWidth="3"
              />
              <text
                x={queryPoint.x}
                y={queryPoint.y - 20}
                fontSize="14"
                fill="#64748b"
                textAnchor="middle"
                fontWeight="bold"
              >
                q
              </text>
            </g>

            {/* 投票统计面板 */}
            <g transform="translate(420, 80)">
              <rect width="160" height="180" fill="white" stroke="#cbd5e1" rx="5" strokeWidth="2" />
              <text x="80" y="25" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                k = {k} 投票统计
              </text>
              
              {/* C1投票 */}
              <g transform="translate(20, 50)">
                <circle cx="10" cy="0" r="6" fill="#ef4444" />
                <text x="25" y="4" fontSize="12" fill="#64748b">C₁ (红色)</text>
                <text x="110" y="4" fontSize="14" fill="#ef4444" fontWeight="bold">
                  {votes.C1}/{k}
                </text>
              </g>

              {/* C2投票 */}
              <g transform="translate(20, 80)">
                <circle cx="10" cy="0" r="6" fill="#3b82f6" />
                <text x="25" y="4" fontSize="12" fill="#64748b">C₂ (蓝色)</text>
                <text x="110" y="4" fontSize="14" fill="#3b82f6" fontWeight="bold">
                  {votes.C2}/{k}
                </text>
              </g>

              {/* 百分比 */}
              <g transform="translate(20, 110)">
                <text x="10" y="0" fontSize="11" fill="#ef4444">C₁: {percentC1}%</text>
                <text x="10" y="18" fontSize="11" fill="#3b82f6">C₂: {percentC2}%</text>
              </g>

              <line x1="20" y1="135" x2="140" y2="135" stroke="#cbd5e1" strokeWidth="1" />

              {/* 预测结果 */}
              <text x="80" y="155" fontSize="13" fill="#10b981" textAnchor="middle" fontWeight="bold">
                {predicted === 0 ? '预测: C₁ (红色)' : 
                 predicted === 1 ? '预测: C₂ (蓝色)' : 
                 '决策边界上'}
              </text>
            </g>

            {/* k值标注 */}
            <text x="300" y="420" fontSize="13" fill="#10b981" textAnchor="middle" fontWeight="bold">
              Neighborhood, k = {k}
            </text>
          </svg>

          {/* 说明文字 */}
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
              <div className="text-sm text-orange-900">
                <strong>当前状态：</strong>
                <br />
                k = {k} 时，查询点 q 的 {k} 个最近邻中：
                <br />
                • {votes.C1} 个属于 C₁（红色），占 {percentC1}%
                <br />
                • {votes.C2} 个属于 C₂（蓝色），占 {percentC2}%
              </div>
            </div>

            <div className={`rounded-lg p-3 border ${
              predicted === 0 ? 'bg-red-100 border-red-300' :
              predicted === 1 ? 'bg-blue-100 border-blue-300' :
              'bg-gray-100 border-gray-300'
            }`}>
              <div className={`text-sm ${
                predicted === 0 ? 'text-red-900' :
                predicted === 1 ? 'text-blue-900' :
                'text-gray-900'
              }`}>
                <strong>预测结果：</strong>
                <br />
                {predicted === 0 ? `C₁ (红色) 胜出 (${votes.C1} > ${votes.C2})` :
                 predicted === 1 ? `C₂ (蓝色) 胜出 (${votes.C2} > ${votes.C1})` :
                 `在决策边界上 (${votes.C1} = ${votes.C2})`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 直觉说明 */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-4 border-2 border-orange-200">
        <div className="text-sm text-orange-900 space-y-2">
          <p>
            <strong>💡 k值对分类的影响：</strong>
          </p>
          <div className="ml-4 space-y-1">
            <div>• <strong>k=4：</strong> 小范围投票，精确但易受局部噪声影响</div>
            <div>• <strong>k=8：</strong> 范围扩大，可能导致票数平衡（决策边界）</div>
            <div>• <strong>k=12：</strong> 范围更大，远处邻居参与投票，结果可能改变</div>
            <div>• <strong>k=16：</strong> 大范围投票，平滑但可能忽略局部特征</div>
          </div>
          <p className="mt-2">
            <strong>关键洞察：</strong>k值增大时，近邻"社区"扩大，投票结果受更远样本影响，分类结果可能发生变化。
          </p>
        </div>
      </div>
    </div>
  );
}
