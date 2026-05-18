'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function KNNRegression() {
  const [k, setK] = useState(3);
  const [weightMode, setWeightMode] = useState<'uniform' | 'distance'>('uniform');

  // 1D数据点
  const dataPoints = [
    { x: 1, y: 2.5 },
    { x: 1.5, y: 3.2 },
    { x: 2, y: 2.8 },
    { x: 2.5, y: 4.1 },
    { x: 3, y: 3.5 },
    { x: 3.5, y: 4.8 },
    { x: 4, y: 4.2 },
    { x: 4.5, y: 5.1 },
    { x: 5, y: 4.5 },
    { x: 5.5, y: 5.8 }
  ];

  const queryX = 3.2;

  // 计算距离并排序
  const distances = dataPoints.map((p, idx) => ({
    ...p,
    idx,
    dist: Math.abs(p.x - queryX)
  })).sort((a, b) => a.dist - b.dist);

  const neighbors = distances.slice(0, k);

  // 等权预测
  const uniformPred = neighbors.reduce((sum, n) => sum + n.y, 0) / k;

  // 加权预测
  const weights = neighbors.map(n => 1 / (n.dist + 0.01));
  const sumWeights = weights.reduce((sum, w) => sum + w, 0);
  const weightedPred = neighbors.reduce((sum, n, i) => sum + weights[i] * n.y, 0) / sumWeights;

  const prediction = weightMode === 'uniform' ? uniformPred : weightedPred;

  // SVG坐标转换
  const xScale = 80;
  const yScale = 60;
  const xOffset = 60;
  const yOffset = 380;

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-2 gap-4">
          {/* k值控制 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              近邻数量 k = {k}
            </label>
            <input
              type="range"
              min="1"
              max="8"
              value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>1</span>
              <span>8</span>
            </div>
          </div>

          {/* 权重模式 */}
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              投票权重模式
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setWeightMode('uniform')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'uniform'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                等权重
              </button>
              <button
                onClick={() => setWeightMode('distance')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  weightMode === 'distance'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                加权
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          k-NN回归可视化
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg width="650" height="450" viewBox="0 0 650 450">
            {/* 坐标轴 */}
            <line x1="60" y1="380" x2="580" y2="380" stroke="#64748b" strokeWidth="2" />
            <line x1="60" y1="50" x2="60" y2="380" stroke="#64748b" strokeWidth="2" />
            
            {/* x轴刻度 */}
            {[0, 1, 2, 3, 4, 5, 6].map(i => (
              <g key={i}>
                <line x1={xOffset + i * xScale} y1="380" x2={xOffset + i * xScale} y2="385" stroke="#64748b" />
                <text x={xOffset + i * xScale} y="400" fontSize="11" fill="#64748b" textAnchor="middle">{i}</text>
              </g>
            ))}

            {/* y轴刻度 */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
              <g key={i}>
                <line x1="55" y1={yOffset - i * yScale} x2="60" y2={yOffset - i * yScale} stroke="#64748b" />
                <text x="45" y={yOffset - i * yScale + 4} fontSize="11" fill="#64748b" textAnchor="end">{i}</text>
              </g>
            ))}

            {/* 轴标签 */}
            <text x="320" y="425" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">x₁</text>
            <text x="20" y="215" fontSize="13" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 215)" fontWeight="bold">y</text>

            {/* 查询点垂直线 */}
            <line
              x1={xOffset + queryX * xScale}
              y1="50"
              x2={xOffset + queryX * xScale}
              y2="380"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="5,5"
              opacity="0.4"
            />

            {/* 数据点和连线 */}
            {dataPoints.map((point, idx) => {
              const isNeighbor = neighbors.some(n => n.idx === idx);
              const neighborIdx = neighbors.findIndex(n => n.idx === idx);
              const weight = neighborIdx >= 0 ? weights[neighborIdx] / sumWeights : 0;
              
              const xPos = xOffset + point.x * xScale;
              const yPos = yOffset - point.y * yScale;
              const qXPos = xOffset + queryX * xScale;

              return (
                <g key={idx}>
                  {/* 连线到查询点x位置 */}
                  {isNeighbor && (
                    <motion.line
                      x1={qXPos}
                      y1={yOffset}
                      x2={xPos}
                      y2={yPos}
                      stroke={weightMode === 'distance' ? '#a855f7' : '#3b82f6'}
                      strokeWidth={weightMode === 'distance' ? 1 + weight * 4 : 2}
                      strokeDasharray="3,3"
                      opacity="0.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, delay: neighborIdx * 0.05 }}
                    />
                  )}

                  {/* 数据点 */}
                  <circle
                    cx={xPos}
                    cy={yPos}
                    r={isNeighbor ? 7 : 5}
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="2"
                    opacity={isNeighbor ? 1 : 0.3}
                  />

                  {/* y值标注（仅近邻） */}
                  {isNeighbor && (
                    <text
                      x={xPos + 12}
                      y={yPos + 5}
                      fontSize="10"
                      fill="#3b82f6"
                      fontWeight="bold"
                    >
                      y={point.y.toFixed(1)}
                    </text>
                  )}

                  {/* 权重标注 */}
                  {isNeighbor && weightMode === 'distance' && (
                    <text
                      x={xPos}
                      y={yPos - 12}
                      fontSize="9"
                      fill="#a855f7"
                      textAnchor="middle"
                    >
                      w={weight.toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* 查询点 */}
            <circle
              cx={xOffset + queryX * xScale}
              cy={yOffset}
              r="10"
              fill="#10b981"
              stroke="white"
              strokeWidth="3"
            />
            <text
              x={xOffset + queryX * xScale}
              y={yOffset + 25}
              fontSize="12"
              fill="#10b981"
              textAnchor="middle"
              fontWeight="bold"
            >
              Q (x={queryX})
            </text>

            {/* 预测值 */}
            <motion.g
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={`${k}-${weightMode}-${prediction}`}
            >
              <line
                x1={xOffset + queryX * xScale}
                y1={yOffset - prediction * yScale}
                x2={xOffset + queryX * xScale}
                y2={yOffset}
                stroke="#10b981"
                strokeWidth="3"
              />
              <circle
                cx={xOffset + queryX * xScale}
                cy={yOffset - prediction * yScale}
                r="8"
                fill="#10b981"
                stroke="white"
                strokeWidth="3"
              />
              <text
                x={xOffset + queryX * xScale + 35}
                y={yOffset - prediction * yScale + 5}
                fontSize="12"
                fill="#10b981"
                fontWeight="bold"
              >
                ŷ = {prediction.toFixed(2)}
              </text>
            </motion.g>

            {/* k近邻标注 */}
            <text x="320" y="30" fontSize="13" fill="#3b82f6" textAnchor="middle" fontWeight="bold">
              k = {k} 近邻，权重模式: {weightMode === 'uniform' ? '等权' : '加权'}
            </text>
          </svg>

          {/* 计算详情 */}
          <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-sm text-blue-900">
              <strong>计算过程：</strong>
              <div className="mt-2 space-y-1">
                <div>k = {k} 个最近邻的y值: [{neighbors.map(n => n.y.toFixed(1)).join(', ')}]</div>
                
                {weightMode === 'uniform' ? (
                  <>
                    <div>等权平均: ŷ = (1/{k}) × ({neighbors.map(n => n.y.toFixed(1)).join(' + ')})</div>
                    <div className="font-bold text-blue-700">ŷ = {uniformPred.toFixed(2)}</div>
                  </>
                ) : (
                  <>
                    <div>权重: [{weights.map((w, i) => (w / sumWeights).toFixed(2)).join(', ')}]</div>
                    <div>加权平均: ŷ = Σ(wᵢ × yᵢ) / Σwᵢ</div>
                    <div className="font-bold text-purple-700">ŷ = {weightedPred.toFixed(2)}</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border-2 border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p>
            <strong>💡 k-NN回归直觉：</strong>
          </p>
          <div className="ml-4 space-y-1">
            <div>• <strong>等权回归：</strong>k个邻居的y值简单平均</div>
            <div>• <strong>加权回归：</strong>距离近的邻居y值权重更大</div>
            <div>• <strong>k值影响：</strong>k小→精确，k大→平滑</div>
            <div>• <strong>应用场景：</strong>房价预测、温度预测等连续值预测</div>
          </div>
        </div>
      </div>
    </div>
  );
}
