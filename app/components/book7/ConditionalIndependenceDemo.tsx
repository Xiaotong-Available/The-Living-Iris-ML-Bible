'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ConditionalIndependenceDemo() {
  const [showType, setShowType] = useState<'independent' | 'conditional'>('conditional');

  // 鸢尾花数据（简化）- Setosa
  const setosaData = [
    { x1: 5.1, x2: 3.5 }, { x1: 4.9, x2: 3.0 }, { x1: 4.7, x2: 3.2 },
    { x1: 4.6, x2: 3.1 }, { x1: 5.0, x2: 3.6 }, { x1: 5.4, x2: 3.9 },
    { x1: 4.6, x2: 3.4 }, { x1: 5.0, x2: 3.4 }, { x1: 4.4, x2: 2.9 },
    { x1: 4.9, x2: 3.1 }, { x1: 5.4, x2: 3.7 }, { x1: 4.8, x2: 3.4 }
  ];

  return (
    <div className="space-y-6">
      {/* 切换控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex gap-2">
          <button
            onClick={() => setShowType('conditional')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              showType === 'conditional'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            特征条件独立（朴素）
          </button>
          <button
            onClick={() => setShowType('independent')}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              showType === 'independent'
                ? 'bg-orange-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            特征独立（对比）
          </button>
        </div>
      </div>

      {/* 主可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={showType}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          {showType === 'conditional' ? '特征条件独立（给定类别C₁）' : '特征独立（不考虑类别）'}
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <svg width="650" height="450" viewBox="0 0 650 450">
            {/* 坐标轴 */}
            <line x1="60" y1="380" x2="600" y2="380" stroke="#64748b" strokeWidth="2" />
            <line x1="60" y1="60" x2="60" y2="380" stroke="#64748b" strokeWidth="2" />
            
            {/* x1轴刻度 */}
            {[4, 4.5, 5, 5.5, 6, 6.5, 7].map(x => {
              const xPos = 60 + (x - 4) * 150;
              return (
                <g key={x}>
                  <line x1={xPos} y1="380" x2={xPos} y2="385" stroke="#64748b" />
                  <text x={xPos} y="400" fontSize="11" fill="#64748b" textAnchor="middle">{x}</text>
                </g>
              );
            })}

            {/* x2轴刻度 */}
            {[2, 2.5, 3, 3.5, 4, 4.5].map(y => {
              const yPos = 380 - (y - 2) * 120;
              return (
                <g key={y}>
                  <line x1="55" y1={yPos} x2="60" y2={yPos} stroke="#64748b" />
                  <text x="45" y={yPos + 4} fontSize="11" fill="#64748b" textAnchor="end">{y}</text>
                </g>
              );
            })}

            {/* 轴标签 */}
            <text x="330" y="420" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              花萼长度 x₁ (cm)
            </text>
            <text x="20" y="220" fontSize="13" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 220)" fontWeight="bold">
              花萼宽度 x₂ (cm)
            </text>

            {/* 数据点 */}
            {setosaData.map((point, idx) => (
              <circle
                key={idx}
                cx={60 + (point.x1 - 4) * 150}
                cy={380 - (point.x2 - 2) * 120}
                r="5"
                fill="#ef4444"
                opacity="0.6"
              />
            ))}

            {showType === 'conditional' ? (
              // 条件独立：正椭圆等高线
              <>
                <ellipse
                  cx={60 + (4.95 - 4) * 150}
                  cy={380 - (3.35 - 2) * 120}
                  rx="60"
                  ry="45"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <ellipse
                  cx={60 + (4.95 - 4) * 150}
                  cy={380 - (3.35 - 2) * 120}
                  rx="90"
                  ry="67"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.6"
                />
                <ellipse
                  cx={60 + (4.95 - 4) * 150}
                  cy={380 - (3.35 - 2) * 120}
                  rx="120"
                  ry="90"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.4"
                />

                {/* 边际分布 */}
                <g>
                  {/* x1边际 */}
                  <path
                    d="M 60 400 Q 210 390 210 380 Q 210 370 60 360"
                    fill="#a855f7"
                    opacity="0.2"
                  />
                  {/* x2边际 */}
                  <path
                    d="M 40 380 Q 30 280 40 220"
                    fill="#a855f7"
                    opacity="0.2"
                  />
                </g>

                <text x="330" y="40" fontSize="14" fill="#a855f7" textAnchor="middle" fontWeight="bold">
                  f(x₁, x₂ | C₁) = f(x₁ | C₁) × f(x₂ | C₁)
                </text>
              </>
            ) : (
              // 特征独立：不准确的估计
              <>
                <rect
                  x={60 + (4.4 - 4) * 150}
                  y={380 - (4 - 2) * 120}
                  width={120}
                  height={150}
                  fill="#fb923c"
                  opacity="0.1"
                  stroke="#fb923c"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />

                <text x="330" y="40" fontSize="14" fill="#fb923c" textAnchor="middle" fontWeight="bold">
                  f(x₁, x₂) = f(x₁) × f(x₂) （不准确！）
                </text>
              </>
            )}

            {/* 图例 */}
            <g transform="translate(450, 100)">
              <rect width="160" height="120" fill="white" stroke="#cbd5e1" rx="5" opacity="0.95" />
              <text x="80" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">
                {showType === 'conditional' ? 'Setosa (C₁)' : '所有数据'}
              </text>
              <circle cx="20" cy="40" r="5" fill="#ef4444" opacity="0.6" />
              <text x="35" y="44" fontSize="11" fill="#64748b">数据点</text>
              
              {showType === 'conditional' ? (
                <>
                  <line x1="20" y1="65" x2="50" y2="65" stroke="#a855f7" strokeWidth="2" strokeDasharray="5,5" />
                  <text x="60" y="69" fontSize="10" fill="#a855f7">等高线</text>
                  <text x="80" y="90" fontSize="9" fill="#64748b" textAnchor="middle">正椭圆</text>
                  <text x="80" y="105" fontSize="9" fill="#64748b" textAnchor="middle">条件独立</text>
                </>
              ) : (
                <>
                  <rect x="20" y="60" width="30" height="20" fill="#fb923c" opacity="0.1" stroke="#fb923c" strokeWidth="1" strokeDasharray="3,3" />
                  <text x="60" y="72" fontSize="10" fill="#fb923c">矩形区域</text>
                  <text x="80" y="95" fontSize="9" fill="#64748b" textAnchor="middle">特征独立</text>
                  <text x="80" y="110" fontSize="9" fill="#fb923c" textAnchor="middle">偏差较大</text>
                </>
              )}
            </g>
          </svg>

          {/* 公式展示 */}
          <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-sm text-purple-900">
              {showType === 'conditional' ? (
                <>
                  <strong>特征条件独立假设：</strong>
                  <div className="mt-2 space-y-1">
                    <div>给定类别C₁，特征x₁和x₂条件独立：</div>
                    <div className="font-mono text-xs bg-white p-2 rounded">
                      f<sub>X₁,X₂|Y</sub>(x₁, x₂ | C₁) = f<sub>X₁|Y</sub>(x₁ | C₁) × f<sub>X₂|Y</sub>(x₂ | C₁)
                    </div>
                    <div className="mt-2">这是<strong>"朴素"</strong>的核心假设！</div>
                  </div>
                </>
              ) : (
                <>
                  <strong>特征独立（对比）：</strong>
                  <div className="mt-2 space-y-1">
                    <div>不考虑类别，假设x₁和x₂独立：</div>
                    <div className="font-mono text-xs bg-white p-2 rounded">
                      f<sub>X₁,X₂</sub>(x₁, x₂) = f<sub>X₁</sub>(x₁) × f<sub>X₂</sub>(x₂)
                    </div>
                    <div className="mt-2 text-orange-700">这个假设<strong>偏差很大</strong>，不能准确描述数据分布！</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 对比说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>💡 特征独立 vs 特征条件独立：</strong></p>
          <div className="grid md:grid-cols-2 gap-4 mt-2">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-2">特征条件独立 ✓</div>
              <div className="space-y-1 text-xs">
                <div>• 给定类别C<sub>k</sub>，特征独立</div>
                <div>• f(x | C<sub>k</sub>) = ∏ f(x<sub>j</sub> | C<sub>k</sub>)</div>
                <div>• 朴素贝叶斯的核心假设</div>
                <div>• 等高线为正椭圆</div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-2">特征独立 ✗</div>
              <div className="space-y-1 text-xs">
                <div>• 不考虑类别，特征独立</div>
                <div>• f(x) = ∏ f(x<sub>j</sub>)</div>
                <div>• 对数据描述不准确</div>
                <div>• 不用于朴素贝叶斯</div>
              </div>
            </div>
          </div>
          <p className="mt-2">
            <strong>关键：</strong>A和B条件独立 ≠ A和B独立
          </p>
        </div>
      </div>
    </div>
  );
}
