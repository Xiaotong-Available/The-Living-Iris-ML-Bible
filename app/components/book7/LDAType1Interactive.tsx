'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LDAType1Interactive() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sigma, setSigma] = useState(1.0);
  const [prior1, setPrior1] = useState(0.6);
  const [mu1, setMu1] = useState(-1);
  const [mu2, setMu2] = useState(2);

  // 推导步骤定义
  const derivationSteps = [
    {
      title: '步骤1：协方差矩阵定义',
      formula: 'Σ₁ = Σ₂ = [σ² 0; 0 σ²] = σ²I',
      explanation: '第一类LDA：协方差矩阵为对角阵，且对角元素相等（特征条件独立，方差相同）',
      highlight: '两类协方差矩阵完全相同',
      visual: 'matrix'
    },
    {
      title: '步骤2：求逆矩阵',
      formula: 'Σ₁⁻¹ = Σ₂⁻¹ = (1/σ²)[1 0; 0 1] = I/σ²',
      explanation: '对角阵求逆：每个对角元素取倒数',
      highlight: '逆矩阵仍为对角阵',
      visual: 'matrix'
    },
    {
      title: '步骤3：代入判别函数',
      formula: '½(x-μ₁)ᵀ(I/σ²)(x-μ₁) - ½(x-μ₂)ᵀ(I/σ²)(x-μ₂) = ln[p(C₂)/p(C₁)]',
      explanation: '将Σ⁻¹代入决策边界方程g₁(x) = g₂(x)',
      highlight: 'σ²可以提取出来',
      visual: 'contour'
    },
    {
      title: '步骤4：化简',
      formula: '(x-μ₁)ᵀ(x-μ₁) - (x-μ₂)ᵀ(x-μ₂) = 2σ²(ln p_Y(C₁) - ln p_Y(C₂))',
      explanation: '两边同乘2σ²，消去公因子',
      highlight: '二次项展开后可消去',
      visual: 'contour'
    },
    {
      title: '步骤5：决策边界解析解',
      formula: '(μ₂ - μ₁)ᵀx - [σ²(ln p_Y(C₁) - ln p_Y(C₂)) + ½(μ₂ᵀμ₂ - μ₁ᵀμ₁)] = 0',
      explanation: '整理得到直线方程 wᵀx + b = 0',
      highlight: '这是一个线性方程，决策边界为直线',
      visual: 'boundary'
    },
    {
      title: '步骤6：几何意义',
      formula: 'w = μ₂ - μ₁（法向量）\nb = -[σ²ln(p₂/p₁) + ½(μ₂ᵀμ₂ - μ₁ᵀμ₁)]',
      explanation: '决策边界垂直于连接两质心的向量，先验概率影响截距',
      highlight: 'p(C₁) = p(C₂)时，边界是μ₁和μ₂的中垂线',
      visual: 'geometry'
    }
  ];

  const totalSteps = derivationSteps.length;
  const currentDerivation = derivationSteps[currentStep];

  // 计算决策边界
  const calculateBoundary = () => {
    const w = mu2 - mu1;
    const b = -(sigma * sigma * Math.log(prior1 / (1 - prior1)) + 0.5 * (mu2 * mu2 - mu1 * mu1));
    return { w, b, x0: -b / w };
  };

  const { w, b, x0 } = calculateBoundary();

  // 坐标转换
  const toSVG = (x: number, y: number, width: number, height: number) => {
    const scale = 50;
    const centerX = width / 2;
    const centerY = height / 2;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale
    };
  };

  // 生成高斯等高线（圆形）
  const generateCircle = (mu: number, r: number) => {
    const points = [];
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * 2 * Math.PI;
      points.push({
        x: mu + r * Math.cos(angle),
        y: r * Math.sin(angle)
      });
    }
    return points;
  };

  return (
    <div className="space-y-6">
      {/* 参数控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              σ: {sigma.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              p(C₁): {prior1.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.9"
              step="0.05"
              value={prior1}
              onChange={(e) => setPrior1(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₁: {mu1.toFixed(1)}
            </label>
            <input
              type="range"
              min="-3"
              max="0"
              step="0.5"
              value={mu1}
              onChange={(e) => setMu1(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₂: {mu2.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max="3"
              step="0.5"
              value={mu2}
              onChange={(e) => setMu2(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 推导步骤控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold text-slate-700">
            推导步骤：{currentStep + 1} / {totalSteps}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
            >
              ← 上一步
            </button>
            <button
              onClick={() => setCurrentStep(Math.min(totalSteps - 1, currentStep + 1))}
              disabled={currentStep === totalSteps - 1}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
            >
              下一步 →
            </button>
          </div>
        </div>

        {/* 步骤指示器 */}
        <div className="flex gap-2">
          {derivationSteps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`flex-1 h-2 rounded-full transition-all ${
                idx === currentStep
                  ? 'bg-indigo-600'
                  : idx < currentStep
                  ? 'bg-indigo-300'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 主内容：公式+可视化并排 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* 左侧：公式推导 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
              {/* 标题 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full font-bold">
                  {currentStep + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {currentDerivation.title}
                </h4>
              </div>

              {/* 公式 */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-4 border-2 border-blue-200">
                <div className="text-center font-mono text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {currentDerivation.formula}
                </div>
              </div>

              {/* 说明 */}
              <div className="bg-amber-50 rounded-lg p-3 mb-3 border border-amber-200">
                <div className="text-sm text-amber-900">
                  <strong>💡 说明：</strong>{currentDerivation.explanation}
                </div>
              </div>

              {/* 关键点 */}
              <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>✨ 关键：</strong>{currentDerivation.highlight}
                </div>
              </div>

              {/* 当前参数值 */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>当前参数：</strong></div>
                  <div>• σ = {sigma.toFixed(2)}, p(C₁) = {prior1.toFixed(2)}</div>
                  <div>• μ₁ = {mu1.toFixed(1)}, μ₂ = {mu2.toFixed(1)}</div>
                  {currentStep >= 5 && (
                    <>
                      <div>• w = μ₂ - μ₁ = {w.toFixed(2)}</div>
                      <div>• 决策边界：x₁ = {x0.toFixed(2)}</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 右侧：实时可视化 */}
        <motion.div
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
          key={`${sigma}-${prior1}-${mu1}-${mu2}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
            <h5 className="text-lg font-bold text-purple-900 mb-4">
              {currentDerivation.visual === 'matrix' && '协方差矩阵可视化'}
              {currentDerivation.visual === 'contour' && '等高线与数据点'}
              {currentDerivation.visual === 'boundary' && '决策边界'}
              {currentDerivation.visual === 'geometry' && '几何意义'}
            </h5>

            {/* 矩阵可视化 */}
            {(currentStep === 0 || currentStep === 1) && (
              <svg width="400" height="250" viewBox="0 0 400 250">
                {/* Σ */}
                <text x="80" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ = σ²I</text>
                <rect x="60" y="50" width="160" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                
                {/* 矩阵单元格 */}
                <rect x="60" y="50" width="80" height="80" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="100" y="95" fontSize="20" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ²</text>
                
                <rect x="140" y="50" width="80" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="180" y="95" fontSize="20" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="60" y="130" width="80" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="100" y="175" fontSize="20" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="140" y="130" width="80" height="80" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="180" y="175" fontSize="20" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ²</text>

                {currentStep === 1 && (
                  <g>
                    <text x="280" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ⁻¹ = I/σ²</text>
                    <rect x="260" y="50" width="120" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                    
                    <rect x="260" y="50" width="60" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="290" y="95" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">1/σ²</text>
                    
                    <rect x="320" y="50" width="60" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                    <text x="350" y="95" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                    
                    <rect x="260" y="130" width="60" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                    <text x="290" y="175" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                    
                    <rect x="320" y="130" width="60" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="350" y="175" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">1/σ²</text>
                  </g>
                )}

                <text x="200" y="235" fontSize="12" fill="#64748b" textAnchor="middle">
                  对角阵：非对角元素为0，特征条件独立
                </text>
              </svg>
            )}

            {/* 等高线可视化 */}
            {(currentStep === 2 || currentStep === 3 || currentStep === 4) && (
              <svg width="400" height="400" viewBox="0 0 400 400">
                {/* 背景网格 */}
                <g opacity="0.1">
                  {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                    <g key={`grid-${val}`}>
                      <line {...toSVG(val, -3, 400, 400)} {...toSVG(val, 3, 400, 400)} stroke="#64748b" strokeWidth="1" />
                      <line {...toSVG(-4, val, 400, 400)} {...toSVG(4, val, 400, 400)} stroke="#64748b" strokeWidth="1" />
                    </g>
                  ))}
                </g>

                {/* C1等高线（正圆） */}
                {[1.0, 1.5, 2.0].map((r, idx) => {
                  const circle = generateCircle(mu1, r * sigma);
                  return (
                    <path
                      key={`c1-${idx}`}
                      d={circle.map((p, i) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#3b82f6' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#3b82f6"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* C2等高线（正圆） */}
                {[1.0, 1.5, 2.0].map((r, idx) => {
                  const circle = generateCircle(mu2, r * sigma);
                  return (
                    <path
                      key={`c2-${idx}`}
                      d={circle.map((p, i) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#ef4444' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#ef4444"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* 决策边界（步骤4+显示） */}
                {currentStep >= 4 && (
                  <line
                    {...toSVG(x0, -3, 400, 400)}
                    {...toSVG(x0, 3, 400, 400)}
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                )}

                {/* 质心 */}
                <circle {...toSVG(mu1, 0, 400, 400)} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2, 0, 400, 400)} r="6" fill="#ef4444" stroke="white" strokeWidth="2" />

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />
                
                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>

                {/* 标注 */}
                <text {...toSVG(mu1 - 0.3, 0.5, 400, 400)} fontSize="12" fill="#3b82f6" fontWeight="bold">μ₁</text>
                <text {...toSVG(mu2 + 0.3, 0.5, 400, 400)} fontSize="12" fill="#ef4444" fontWeight="bold">μ₂</text>
              </svg>
            )}

            {/* 几何意义可视化 */}
            {currentStep === 5 && (
              <svg width="400" height="400" viewBox="0 0 400 400">
                {/* C1和C2等高线 */}
                {[1.0, 1.5, 2.0].map((r, idx) => {
                  const circle1 = generateCircle(mu1, r * sigma);
                  const circle2 = generateCircle(mu2, r * sigma);
                  return (
                    <g key={`circles-${idx}`}>
                      <path
                        d={circle1.map((p, i) => {
                          const svg = toSVG(p.x, p.y, 400, 400);
                          return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                        }).join(' ') + ' Z'}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="1"
                        opacity={0.6 - idx * 0.15}
                      />
                      <path
                        d={circle2.map((p, i) => {
                          const svg = toSVG(p.x, p.y, 400, 400);
                          return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                        }).join(' ') + ' Z'}
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="1"
                        opacity={0.6 - idx * 0.15}
                      />
                    </g>
                  );
                })}

                {/* 质心连线 */}
                <line
                  {...toSVG(mu1, 0, 400, 400)}
                  {...toSVG(mu2, 0, 400, 400)}
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />

                {/* 决策边界 */}
                <line
                  {...toSVG(x0, -3, 400, 400)}
                  {...toSVG(x0, 3, 400, 400)}
                  stroke="#10b981"
                  strokeWidth="3"
                />

                {/* 法向量 */}
                <defs>
                  <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
                  </marker>
                </defs>
                <line
                  {...toSVG(x0, 0, 400, 400)}
                  {...toSVG(x0 + w * 0.5, 0, 400, 400)}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead2)"
                />

                {/* 质心 */}
                <circle {...toSVG(mu1, 0, 400, 400)} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2, 0, 400, 400)} r="6" fill="#ef4444" stroke="white" strokeWidth="2" />

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />

                {/* 标注 */}
                <text {...toSVG(mu1 - 0.3, -0.6, 400, 400)} fontSize="12" fill="#3b82f6" fontWeight="bold">μ₁</text>
                <text {...toSVG(mu2 + 0.3, -0.6, 400, 400)} fontSize="12" fill="#ef4444" fontWeight="bold">μ₂</text>
                <text {...toSVG(x0 + 0.3, -2.5, 400, 400)} fontSize="12" fill="#10b981" fontWeight="bold">边界</text>
                <text {...toSVG(x0 + w * 0.3, 0.7, 400, 400)} fontSize="11" fill="#8b5cf6" fontWeight="bold">w=(μ₂-μ₁)</text>
              </svg>
            )}
          </div>
        </motion.div>
      </div>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>🎯 交互式学习提示：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">调整σ</div>
              <div className="text-slate-700">
                观察等高线圆圈大小变化，σ越大，分布越分散
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">调整p(C₁)</div>
              <div className="text-slate-700">
                观察决策边界位置变化，p(C₁) {'>'} p(C₂)时边界远离μ₁
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">调整μ₁, μ₂</div>
              <div className="text-slate-700">
                观察质心距离变化，距离越大，两类越容易区分
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
