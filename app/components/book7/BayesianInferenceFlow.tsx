'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BayesianInferenceFlow() {
  const [sampleSize, setSampleSize] = useState(10);
  const [viewMode, setViewMode] = useState<'flow' | 'evolution'>('flow');

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          {[
            { mode: 'flow' as const, label: '贝叶斯推断流程', icon: '🔄', desc: 'Prior → Posterior' },
            { mode: 'evolution' as const, label: '后验分布演化', icon: '📈', desc: '样本增加效应' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-indigo-100 to-purple-100 border-indigo-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold mb-1 ${viewMode === item.mode ? 'text-indigo-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 样本数量控制 */}
      {viewMode === 'evolution' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200"
        >
          <label className="text-sm font-semibold text-indigo-900 mb-2 block">
            样本数量 n = {sampleSize}
          </label>
          <input
            type="range"
            min="1"
            max="100"
            value={sampleSize}
            onChange={(e) => setSampleSize(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-indigo-700 mt-1">
            <span>1</span>
            <span>50</span>
            <span>100</span>
          </div>
        </motion.div>
      )}

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 贝叶斯推断流程 */}
          {viewMode === 'flow' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-6">贝叶斯推断流程图</h4>
              
              <div className="bg-white rounded-xl p-8 border-2 border-indigo-200">
                <svg width="700" height="400" viewBox="0 0 700 400">
                  {/* 先验 Prior */}
                  <g>
                    <motion.rect
                      x="50"
                      y="50"
                      width="140"
                      height="80"
                      rx="10"
                      fill="#a78bfa"
                      opacity="0.2"
                      stroke="#7c3aed"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    />
                    <text x="120" y="85" fontSize="16" fill="#5b21b6" fontWeight="bold" textAnchor="middle">
                      先验分布
                    </text>
                    <text x="120" y="105" fontSize="14" fill="#7c3aed" textAnchor="middle">
                      f(θ)
                    </text>
                  </g>

                  {/* 数据 Data */}
                  <g>
                    <motion.rect
                      x="50"
                      y="250"
                      width="140"
                      height="80"
                      rx="10"
                      fill="#60a5fa"
                      opacity="0.2"
                      stroke="#2563eb"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4 }}
                    />
                    <text x="120" y="285" fontSize="16" fill="#1e40af" fontWeight="bold" textAnchor="middle">
                      观测数据
                    </text>
                    <text x="120" y="305" fontSize="14" fill="#2563eb" textAnchor="middle">
                      y
                    </text>
                  </g>

                  {/* 似然 Likelihood */}
                  <g>
                    <motion.rect
                      x="280"
                      y="150"
                      width="140"
                      height="80"
                      rx="10"
                      fill="#34d399"
                      opacity="0.2"
                      stroke="#059669"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 }}
                    />
                    <text x="350" y="185" fontSize="16" fill="#065f46" fontWeight="bold" textAnchor="middle">
                      似然函数
                    </text>
                    <text x="350" y="205" fontSize="14" fill="#059669" textAnchor="middle">
                      f(y|θ)
                    </text>
                  </g>

                  {/* 贝叶斯定理 */}
                  <g>
                    <motion.circle
                      cx="350"
                      cy="290"
                      r="50"
                      fill="#fbbf24"
                      opacity="0.2"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8 }}
                    />
                    <text x="350" y="285" fontSize="14" fill="#92400e" fontWeight="bold" textAnchor="middle">
                      贝叶斯
                    </text>
                    <text x="350" y="305" fontSize="14" fill="#92400e" fontWeight="bold" textAnchor="middle">
                      定理
                    </text>
                  </g>

                  {/* 后验 Posterior */}
                  <g>
                    <motion.rect
                      x="510"
                      y="150"
                      width="140"
                      height="80"
                      rx="10"
                      fill="#f472b6"
                      opacity="0.2"
                      stroke="#ec4899"
                      strokeWidth="3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.0 }}
                    />
                    <text x="580" y="185" fontSize="16" fill="#9f1239" fontWeight="bold" textAnchor="middle">
                      后验分布
                    </text>
                    <text x="580" y="205" fontSize="14" fill="#ec4899" textAnchor="middle">
                      f(θ|y)
                    </text>
                  </g>

                  {/* 箭头：先验 → 贝叶斯定理 */}
                  <motion.path
                    d="M 190 90 Q 270 140 310 260"
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead1)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                  />

                  {/* 箭头：数据 → 似然 */}
                  <motion.path
                    d="M 190 290 L 280 210"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead2)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                  />

                  {/* 箭头：似然 → 贝叶斯定理 */}
                  <motion.path
                    d="M 350 230 L 350 240"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead3)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.6, duration: 0.5 }}
                  />

                  {/* 箭头：贝叶斯定理 → 后验 */}
                  <motion.path
                    d="M 400 290 L 510 210"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead4)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.8, duration: 0.5 }}
                  />

                  {/* 箭头定义 */}
                  <defs>
                    <marker id="arrowhead1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#7c3aed" />
                    </marker>
                    <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
                    </marker>
                    <marker id="arrowhead3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#059669" />
                    </marker>
                    <marker id="arrowhead4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                    </marker>
                  </defs>

                  {/* 公式标注 */}
                  <text x="350" y="370" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                    f(θ|y) ∝ f(y|θ) × f(θ)
                  </text>
                </svg>

                <div className="mt-6 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                  <div className="text-sm text-indigo-900">
                    <strong>流程说明：</strong>
                    <br />
                    1. <span className="text-purple-600">先验分布 f(θ)</span>：基于经验和既有知识对参数的初步判断
                    <br />
                    2. <span className="text-blue-600">观测数据 y</span>：实际收集的样本数据
                    <br />
                    3. <span className="text-green-600">似然函数 f(y|θ)</span>：在给定参数下，观测到数据的概率
                    <br />
                    4. <span className="text-yellow-600">贝叶斯定理</span>：结合先验和似然
                    <br />
                    5. <span className="text-pink-600">后验分布 f(θ|y)</span>：基于数据更新后的参数分布
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 后验分布演化 */}
          {viewMode === 'evolution' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-6">后验分布随样本增加的演化</h4>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* 参数空间 */}
                <div className="bg-white rounded-lg p-4 border-2 border-indigo-200">
                  <h5 className="text-sm font-bold text-center text-indigo-900 mb-3">参数空间（θ₀, θ₁）</h5>
                  <svg width="300" height="300" viewBox="0 0 300 300">
                    {/* 坐标轴 */}
                    <line x1="50" y1="250" x2="280" y2="250" stroke="#64748b" strokeWidth="2" />
                    <line x1="50" y1="30" x2="50" y2="250" stroke="#64748b" strokeWidth="2" />
                    <text x="270" y="270" fontSize="12" fill="#64748b">θ₁</text>
                    <text x="30" y="40" fontSize="12" fill="#64748b">θ₀</text>

                    {/* 真实参数点 */}
                    <circle cx="200" cy="100" r="5" fill="#ef4444" />
                    <text x="210" y="105" fontSize="11" fill="#ef4444" fontWeight="bold">真值</text>

                    {/* 后验分布椭圆 */}
                    {[1, 2, 3].map((level, idx) => {
                      const baseSize = Math.max(20, 120 - sampleSize);
                      const rx = baseSize + level * 15;
                      const ry = (baseSize * 0.7) + level * 10;
                      const centerX = 200 - (sampleSize / 100) * 50;
                      const centerY = 100 + (sampleSize / 100) * 30;
                      
                      return (
                        <motion.ellipse
                          key={level}
                          cx={centerX}
                          cy={centerY}
                          rx={rx}
                          ry={ry}
                          fill="none"
                          stroke="#8b5cf6"
                          strokeWidth="2"
                          opacity={0.6 - idx * 0.15}
                          animate={{
                            cx: centerX,
                            cy: centerY,
                            rx: rx,
                            ry: ry
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      );
                    })}

                    {/* MAP估计点 */}
                    <motion.circle
                      r="6"
                      fill="#f59e0b"
                      animate={{
                        cx: 200 - (sampleSize / 100) * 50,
                        cy: 100 + (sampleSize / 100) * 30
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </svg>
                </div>

                {/* 回归线演化 */}
                <div className="bg-white rounded-lg p-4 border-2 border-indigo-200">
                  <h5 className="text-sm font-bold text-center text-indigo-900 mb-3">回归线演化</h5>
                  <svg width="300" height="300" viewBox="0 0 300 300">
                    {/* 坐标轴 */}
                    <line x1="50" y1="250" x2="280" y2="250" stroke="#64748b" strokeWidth="2" />
                    <line x1="50" y1="30" x2="50" y2="250" stroke="#64748b" strokeWidth="2" />
                    <text x="270" y="270" fontSize="12" fill="#64748b">x</text>
                    <text x="30" y="40" fontSize="12" fill="#64748b">y</text>

                    {/* 散点数据 */}
                    {Array.from({ length: Math.min(sampleSize, 30) }, (_, i) => {
                      const x = 50 + (i / 30) * 230;
                      const yTrue = 200 - (i / 30) * 150;
                      const yNoise = (Math.sin(i * 0.5) * 10);
                      const y = yTrue + yNoise;
                      
                      return (
                        <motion.circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#3b82f6"
                          opacity={0.6}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.02 }}
                        />
                      );
                    })}

                    {/* 真实回归线 */}
                    <line x1="50" y1="200" x2="280" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />

                    {/* 预测回归线 */}
                    <motion.line
                      x1="50"
                      y1="200"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      animate={{
                        x2: 280,
                        y2: 50 + (100 - sampleSize) * 0.8
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-6 bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-900">
                  <strong>观察：</strong>
                  <br />
                  • 样本少时（n&lt;10）：后验分布较宽，MAP估计偏离真值较远
                  <br />
                  • 样本增加（10&lt;n&lt;50）：后验分布逐渐收窄，MAP估计向真值靠近
                  <br />
                  • 样本充足（n&gt;50）：后验分布高度集中，MAP估计接近真值
                  <br />
                  • <strong>关键洞察：</strong>随着样本增多，不确定性降低，估计精度提高
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <p className="text-sm text-indigo-900">
          <strong>🎯 贝叶斯推断核心：</strong>
          <br />
          <strong>公式：</strong>后验 ∝ 似然 × 先验
          <br />
          <strong>目标：</strong>最大后验估计（MAP）= argmax f(θ|y)
          <br />
          <strong>优势：</strong>量化不确定性，融合先验知识，样本自适应
        </p>
      </div>
    </div>
  );
}
