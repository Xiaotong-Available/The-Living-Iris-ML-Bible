'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function PriorDistributionExplorer() {
  const [tau, setTau] = useState(2);
  const [b, setB] = useState(2);
  const [priorType, setPriorType] = useState<'normal' | 'laplace'>('normal');

  // 生成正态分布PDF
  const generateNormalPDF = (tau: number) => {
    const points: string[] = [];
    for (let x = -6; x <= 6; x += 0.1) {
      const y = (1 / (tau * Math.sqrt(2 * Math.PI))) * Math.exp(-(x * x) / (2 * tau * tau));
      const svgX = 150 + x * 20;
      const svgY = 200 - y * 150;
      points.push(`${points.length === 0 ? 'M' : 'L'} ${svgX} ${svgY}`);
    }
    return points.join(' ');
  };

  // 生成拉普拉斯分布PDF
  const generateLaplacePDF = (b: number) => {
    const points: string[] = [];
    for (let x = -6; x <= 6; x += 0.1) {
      const y = (1 / (2 * b)) * Math.exp(-Math.abs(x) / b);
      const svgX = 150 + x * 20;
      const svgY = 200 - y * 150;
      points.push(`${points.length === 0 ? 'M' : 'L'} ${svgX} ${svgY}`);
    }
    return points.join(' ');
  };

  return (
    <div className="space-y-6">
      {/* 先验类型选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setPriorType('normal')}
            className={`p-3 rounded-lg border-2 transition-all ${
              priorType === 'normal'
                ? 'bg-gradient-to-br from-green-100 to-teal-100 border-green-400 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-2xl mb-1">📊</div>
            <div className={`text-sm font-semibold mb-1 ${priorType === 'normal' ? 'text-green-900' : 'text-gray-700'}`}>
              正态先验（岭回归）
            </div>
            <div className="text-xs text-gray-500">f(θ) = N(0, τ²)</div>
          </button>
          
          <button
            onClick={() => setPriorType('laplace')}
            className={`p-3 rounded-lg border-2 transition-all ${
              priorType === 'laplace'
                ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-2xl mb-1">📉</div>
            <div className={`text-sm font-semibold mb-1 ${priorType === 'laplace' ? 'text-purple-900' : 'text-gray-700'}`}>
              拉普拉斯先验（套索）
            </div>
            <div className="text-xs text-gray-500">f(θ) = Laplace(0, b)</div>
          </button>
        </div>
      </div>

      {/* 参数控制 */}
      {priorType === 'normal' ? (
        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-4 border-2 border-green-200">
          <label className="text-sm font-semibold text-green-900 mb-2 block">
            标准差 τ = {tau.toFixed(1)} 
            {tau < 1.5 && <span className="ml-2 text-green-700">（确信度高）</span>}
            {tau > 3.5 && <span className="ml-2 text-green-700">（确信度低）</span>}
          </label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={tau}
            onChange={(e) => setTau(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-green-700 mt-1">
            <span>0.5 (窄)</span>
            <span>2.5</span>
            <span>5.0 (宽)</span>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
          <label className="text-sm font-semibold text-purple-900 mb-2 block">
            尺度参数 b = {b.toFixed(1)}
            {b < 1.5 && <span className="ml-2 text-purple-700">（尖峰）</span>}
            {b > 3.5 && <span className="ml-2 text-purple-700">（平缓）</span>}
          </label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.1"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-purple-700 mt-1">
            <span>0.5 (尖)</span>
            <span>2.5</span>
            <span>5.0 (平)</span>
          </div>
        </div>
      )}

      {/* 主可视化区域 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        {priorType === 'normal' ? (
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">岭回归：正态先验分布</h4>
            
            <div className="bg-white rounded-xl p-6 border-2 border-green-200">
              <svg width="600" height="400" viewBox="0 0 600 400">
                {/* 坐标轴 */}
                <line x1="50" y1="350" x2="550" y2="350" stroke="#64748b" strokeWidth="2" />
                <line x1="300" y1="50" x2="300" y2="350" stroke="#64748b" strokeWidth="2" />
                <text x="540" y="370" fontSize="14" fill="#64748b">θ</text>
                <text x="310" y="60" fontSize="14" fill="#64748b">PDF</text>

                {/* 多条曲线对比 */}
                {[1, 2, 3, 4, 5].map((tauVal) => (
                  <motion.path
                    key={tauVal}
                    d={generateNormalPDF(tauVal)}
                    fill="none"
                    stroke={tauVal === Math.round(tau) ? '#059669' : '#94a3b8'}
                    strokeWidth={tauVal === Math.round(tau) ? 3 : 1.5}
                    opacity={tauVal === Math.round(tau) ? 1 : 0.3}
                    animate={{
                      stroke: tauVal === Math.round(tau) ? '#059669' : '#94a3b8',
                      strokeWidth: tauVal === Math.round(tau) ? 3 : 1.5
                    }}
                  />
                ))}

                {/* 当前τ的曲线（高亮） */}
                <motion.path
                  d={generateNormalPDF(tau)}
                  fill="#10b981"
                  fillOpacity="0.1"
                  stroke="#059669"
                  strokeWidth="3"
                  animate={{ d: generateNormalPDF(tau) }}
                  transition={{ duration: 0.3 }}
                />

                {/* 图例 */}
                {[1, 2, 3, 4, 5].map((tauVal, idx) => (
                  <g key={tauVal} transform={`translate(400, ${60 + idx * 20})`}>
                    <line x1="0" y1="0" x2="30" y2="0" stroke={tauVal === Math.round(tau) ? '#059669' : '#94a3b8'} strokeWidth="2" />
                    <text x="35" y="5" fontSize="11" fill="#64748b">τ = {tauVal}</text>
                  </g>
                ))}
              </svg>

              <div className="mt-4 bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>正态先验：</strong>f(θⱼ) = (1/√(2πτ²)) exp(-θⱼ²/(2τ²))
                  <br />
                  <strong>参数τ：</strong>τ越小 → 分布越窄 → 确信度越高 → 对应更大的λ（正则化强度）
                  <br />
                  <strong>与岭回归关系：</strong>λ = σ²/τ²（σ为噪声标准差）
                  <br />
                  <strong>贝叶斯收缩：</strong>MAP解向先验均值0收缩
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">套索回归：拉普拉斯先验分布</h4>
            
            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              <svg width="600" height="400" viewBox="0 0 600 400">
                {/* 坐标轴 */}
                <line x1="50" y1="350" x2="550" y2="350" stroke="#64748b" strokeWidth="2" />
                <line x1="300" y1="50" x2="300" y2="350" stroke="#64748b" strokeWidth="2" />
                <text x="540" y="370" fontSize="14" fill="#64748b">θ</text>
                <text x="310" y="60" fontSize="14" fill="#64748b">PDF</text>

                {/* 多条曲线对比 */}
                {[1, 2, 3, 4, 5].map((bVal) => (
                  <motion.path
                    key={bVal}
                    d={generateLaplacePDF(bVal)}
                    fill="none"
                    stroke={bVal === Math.round(b) ? '#a855f7' : '#94a3b8'}
                    strokeWidth={bVal === Math.round(b) ? 3 : 1.5}
                    opacity={bVal === Math.round(b) ? 1 : 0.3}
                    animate={{
                      stroke: bVal === Math.round(b) ? '#a855f7' : '#94a3b8',
                      strokeWidth: bVal === Math.round(b) ? 3 : 1.5
                    }}
                  />
                ))}

                {/* 当前b的曲线（高亮） */}
                <motion.path
                  d={generateLaplacePDF(b)}
                  fill="#a855f7"
                  fillOpacity="0.1"
                  stroke="#7c3aed"
                  strokeWidth="3"
                  animate={{ d: generateLaplacePDF(b) }}
                  transition={{ duration: 0.3 }}
                />

                {/* 图例 */}
                {[1, 2, 3, 4, 5].map((bVal, idx) => (
                  <g key={bVal} transform={`translate(400, ${60 + idx * 20})`}>
                    <line x1="0" y1="0" x2="30" y2="0" stroke={bVal === Math.round(b) ? '#a855f7' : '#94a3b8'} strokeWidth="2" />
                    <text x="35" y="5" fontSize="11" fill="#64748b">b = {bVal}</text>
                  </g>
                ))}
              </svg>

              <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>拉普拉斯先验：</strong>f(θⱼ) = (1/(2b)) exp(-|θⱼ|/b)
                  <br />
                  <strong>参数b：</strong>b越小 → 尖峰越明显 → 对应更大的λ（正则化强度）
                  <br />
                  <strong>与套索回归关系：</strong>λ = σ²/(2b)
                  <br />
                  <strong>稀疏性来源：</strong>拉普拉斯分布在0处有尖峰，倾向于产生0值
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 对比总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-900 mb-3">先验分布对比</h4>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-green-200">
            <div className="font-semibold text-green-900 mb-1">正态先验 → 岭回归</div>
            <div className="text-green-800">
              • 分布形状：钟形，光滑
              <br />
              • 零处行为：连续可导
              <br />
              • 正则化效果：平滑收缩
              <br />
              • 系数行为：非零，向0收缩
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">拉普拉斯先验 → 套索</div>
            <div className="text-purple-800">
              • 分布形状：尖峰，双指数衰减
              <br />
              • 零处行为：尖峰（不可导）
              <br />
              • 正则化效果：稀疏化
              <br />
              • 系数行为：部分归零
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
