'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function RSquaredVisualization() {
  const [angleIndex, setAngleIndex] = useState(2);
  
  const scenarios = [
    { theta: 60, desc: '向量夹角θ越大', quality: '拟合效果越差' },
    { theta: 45, desc: '向量夹角θ减小', quality: '拟合效果改善' },
    { theta: 30, desc: '向量夹角θ继续减小', quality: '拟合效果良好' },
    { theta: 15, desc: '向量夹角θ很小', quality: '拟合效果很好' }
  ];
  
  const current = scenarios[angleIndex];
  const thetaRad = (current.theta * Math.PI) / 180;
  const R2 = Math.cos(thetaRad) ** 2;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          📊 拟合优度 R² 的几何意义
        </h3>
        <p className="text-indigo-100 text-sm">
          图13. 因变量与角和预测值与角从大到小
        </p>
      </div>

      <div className="p-6">
        {/* 角度选择 */}
        <div className="mb-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="font-semibold text-slate-800 mb-3">选择不同的拟合场景</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {scenarios.map((s, i) => (
              <button
                key={i}
                onClick={() => setAngleIndex(i)}
                className={`p-3 rounded-lg font-semibold transition-all border-2 ${
                  angleIndex === i
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="text-lg mb-1">θ = {s.theta}°</div>
                <div className="text-xs">{s.quality}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* 向量图示 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">向量夹角示意</h4>
            <motion.svg 
              width="400" 
              height="350" 
              className="bg-white rounded border border-slate-200"
              key={angleIndex}
            >
              <defs>
                <marker id="arrow-total" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                </marker>
                <marker id="arrow-pred" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#ec4899" />
                </marker>
                <marker id="arrow-resid" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>
              
              {/* 坐标参考线 */}
              <line x1="50" y1="300" x2="350" y2="300" stroke="#e2e8f0" strokeWidth="1" />
              
              {/* ŷ - ȳ·1 向量（粉色水平） */}
              <motion.line
                initial={{ x2: 50, y2: 300 }}
                animate={{ x2: 270, y2: 300 }}
                transition={{ duration: 0.5 }}
                x1="50"
                y1="300"
                stroke="#ec4899"
                strokeWidth="4"
                markerEnd="url(#arrow-pred)"
              />
              <text x="160" y="320" fill="#ec4899" className="text-sm font-bold">ŷ - ȳ·1</text>
              
              {/* ε = y - ŷ 向量（黄色垂直） */}
              <motion.line
                initial={{ y2: 300 }}
                animate={{ 
                  x1: 270,
                  y1: 300,
                  x2: 270,
                  y2: 300 - 220 * Math.tan(thetaRad)
                }}
                transition={{ duration: 0.5 }}
                stroke="#f59e0b"
                strokeWidth="4"
                markerEnd="url(#arrow-resid)"
              />
              <text x="280" y={300 - 110 * Math.tan(thetaRad)} fill="#f59e0b" className="text-sm font-bold">
                ε = y - ŷ
              </text>
              
              {/* y - ȳ·1 向量（红色斜边） */}
              <motion.line
                initial={{ x2: 50, y2: 300 }}
                animate={{ 
                  x1: 50,
                  y1: 300,
                  x2: 270,
                  y2: 300 - 220 * Math.tan(thetaRad)
                }}
                transition={{ duration: 0.5 }}
                stroke="#ef4444"
                strokeWidth="4"
                markerEnd="url(#arrow-total)"
              />
              <text 
                x={160} 
                y={300 - 110 * Math.tan(thetaRad) - 20} 
                fill="#ef4444" 
                className="text-sm font-bold"
              >
                y - ȳ·1
              </text>
              
              {/* 直角标记 */}
              <path
                d={`M 270 ${300 - 220 * Math.tan(thetaRad) + 15} L 270 ${300 - 220 * Math.tan(thetaRad)} L ${270 - 15} ${300 - 220 * Math.tan(thetaRad)}`}
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
              />
              
              {/* 角度θ弧线 */}
              <motion.path
                initial={{ d: "M 90 300 A 40 40 0 0 1 90 300" }}
                animate={{ 
                  d: `M 90 300 A 40 40 0 0 1 ${90 + 40 * Math.cos(thetaRad)} ${300 - 40 * Math.sin(thetaRad)}` 
                }}
                transition={{ duration: 0.5 }}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2"
                strokeDasharray="3,3"
              />
              <text x="110" y="280" fill="#8b5cf6" className="text-lg font-bold">
                θ = {current.theta}°
              </text>
            </motion.svg>
          </div>

          {/* R²计算 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-3">R² 公式 (20)</div>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-mono text-center text-purple-900">
                    R² = cos(θ)²
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-3 border border-purple-200">
                  <div className="font-mono text-center text-purple-900">
                    R² = cos({current.theta}°)²
                  </div>
                </div>
                
                <div className="bg-purple-100 rounded-lg p-4 border-2 border-purple-300">
                  <div className="text-sm text-purple-700 mb-1">当前R²值</div>
                  <div className="font-mono text-3xl text-purple-900 text-center">
                    {R2.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">R² 另一种表示 (21)</div>
              <div className="space-y-2 text-sm">
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <div className="font-mono text-center text-blue-900">
                    R² = SSR/SST = 1 - SSE/SST
                  </div>
                </div>
                
                <div className="text-blue-800 space-y-1">
                  <div>• 当 R² → 1：拟合效果越好</div>
                  <div>• 当 R² → 0：拟合效果越差</div>
                  <div>• 若 R² {'<'} 0：还不如用均值</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-2">几何意义</div>
              <div className="text-sm text-green-800 space-y-1">
                <div>• θ 越小 → cos(θ) 越大 → R² 越大</div>
                <div>• 夹角越小，说明 y 和 ŷ 偏离均值的方向越接近</div>
                <div>• 代表拟合效果越好</div>
              </div>
            </div>
          </div>
        </div>

        {/* 一元线性回归特殊情况 */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
          <h4 className="font-bold text-amber-900 mb-4">一元线性回归</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <div className="font-semibold text-amber-900 mb-2">R²与相关系数关系 (22)</div>
              <div className="font-mono text-sm text-amber-800 bg-amber-50 p-3 rounded">
                R² = ρ²<sub>x,y</sub> = (b<sub>1</sub> · σ<sub>x</sub>/σ<sub>y</sub>)²
              </div>
              <div className="text-xs text-amber-700 mt-2">
                R²是相关系数ρ的平方
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-amber-200">
              <div className="font-semibold text-amber-900 mb-2">斜率公式 (23)</div>
              <div className="font-mono text-sm text-amber-800 bg-amber-50 p-3 rounded">
                b<sub>1</sub> = ρ<sub>x,y</sub> · σ<sub>y</sub>/σ<sub>x</sub>
              </div>
              <div className="text-xs text-amber-700 mt-2">
                斜率与相关系数和标准差的关系
              </div>
            </div>
          </div>

          <div className="mt-4 bg-amber-100 rounded-lg p-4 border border-amber-300">
            <div className="text-sm text-amber-900 space-y-1">
              <div>• 当 ρ 等于 ±1 时，R² 为 1，表示自变量X对因变量Y完全由自变量解释</div>
              <div>• 当 ρ 等于 0 时，R² 为 0，表示自变量对因变量没有任何解释能力</div>
            </div>
          </div>
        </div>

        {/* 探索提示 */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-1">关键洞察</div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• R²的几何意义：向量 (y - ȳ·1) 和 (ŷ - ȳ·1) 夹角θ的余弦平方</li>
                <li>• 夹角越小，说明拟合效果越好</li>
                <li>• 切换不同场景观察θ变化对R²的影响</li>
                <li>• 线性相关系数ρ和决定系数R²都是衡量拟合优度的重要指标</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
