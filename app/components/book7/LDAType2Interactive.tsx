'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LDAType2Interactive() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sigma1, setSigma1] = useState(1.0);
  const [sigma2, setSigma2] = useState(1.4);
  const [prior1, setPrior1] = useState(0.4);
  const [mu1X, setMu1X] = useState(-1);
  const [mu1Y, setMu1Y] = useState(1);
  const [mu2X, setMu2X] = useState(1);
  const [mu2Y, setMu2Y] = useState(-1);

  // 推导步骤
  const derivationSteps = [
    {
      title: '步骤1：协方差矩阵定义',
      formula: 'Σ₁ = Σ₂ = [σ₁² 0; 0 σ₂²]',
      explanation: '第二类LDA：对角阵（特征独立），但对角元素不相等（σ₁ ≠ σ₂）',
      highlight: '等高线为正椭圆（轴对齐）',
      visual: 'matrix'
    },
    {
      title: '步骤2：求逆矩阵',
      formula: 'Σ₁⁻¹ = Σ₂⁻¹ = [1/σ₁² 0; 0 1/σ₂²]',
      explanation: '对角阵求逆简单：每个对角元素取倒数',
      highlight: '逆矩阵仍为对角阵',
      visual: 'matrix'
    },
    {
      title: '步骤3：代入决策边界',
      formula: '½(x-μ₁)ᵀΣ⁻¹(x-μ₁) - ½(x-μ₂)ᵀΣ⁻¹(x-μ₂) = ln[p(C₂)/p(C₁)]',
      explanation: '由于Σ₁ = Σ₂，二次项消去，仍为线性方程',
      highlight: '虽然椭圆长短不一，决策边界仍是直线',
      visual: 'contour'
    },
    {
      title: '步骤4：展开二次型',
      formula: '[(x₁-μ₁₁)²/σ₁² + (x₂-μ₁₂)²/σ₂²] - [(x₁-μ₂₁)²/σ₁² + (x₂-μ₂₂)²/σ₂²] = 2ln[p(C₂)/p(C₁)]',
      explanation: '展开后发现二次项x₁²/σ₁² 和 x₂²/σ₂² 在两边相同，可消去',
      highlight: '关键：Σ₁ = Σ₂ 保证二次项消去',
      visual: 'contour'
    },
    {
      title: '步骤5：决策边界解析解',
      formula: 'w₁x₁ + w₂x₂ + b = 0',
      explanation: 'w₁ = (μ₂₁-μ₁₁)/σ₁², w₂ = (μ₂₂-μ₁₂)/σ₂²',
      highlight: '仍为直线方程，但权重w受σ₁²和σ₂²影响',
      visual: 'boundary'
    },
    {
      title: '步骤6：几何意义',
      formula: '法向量：w = [(μ₂₁-μ₁₁)/σ₁²; (μ₂₂-μ₁₂)/σ₂²]',
      explanation: '不同于第一类，法向量不再是简单的(μ₂-μ₁)，而是被方差加权',
      highlight: 'σ₁² ≠ σ₂² 导致法向量方向不同于质心连线',
      visual: 'geometry'
    }
  ];

  const totalSteps = derivationSteps.length;
  const currentDerivation = derivationSteps[currentStep];

  // 计算决策边界
  const calculateBoundary = () => {
    const w1 = (mu2X - mu1X) / (sigma1 * sigma1);
    const w2 = (mu2Y - mu1Y) / (sigma2 * sigma2);
    const b = -0.5 * ((mu1X * mu1X + mu1Y * mu1Y) / (sigma1 * sigma1) + (mu1X * mu1X + mu1Y * mu1Y) / (sigma2 * sigma2) - 
                      (mu2X * mu2X + mu2Y * mu2Y) / (sigma1 * sigma1) - (mu2X * mu2X + mu2Y * mu2Y) / (sigma2 * sigma2)) -
              Math.log((1 - prior1) / prior1);
    return { w1, w2, b };
  };

  const { w1, w2, b } = calculateBoundary();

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

  // 生成椭圆等高线
  const generateEllipse = (muX: number, muY: number, s1: number, s2: number, scale: number) => {
    const points = [];
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * 2 * Math.PI;
      points.push({
        x: muX + scale * s1 * Math.cos(angle),
        y: muY + scale * s2 * Math.sin(angle)
      });
    }
    return points;
  };

  // 生成决策边界点（两端点）
  const getBoundaryLine = () => {
    // w1*x1 + w2*x2 + b = 0 => x2 = -(w1*x1 + b)/w2
    if (Math.abs(w2) > 0.01) {
      return {
        x1: -4,
        y1: -(w1 * (-4) + b) / w2,
        x2: 4,
        y2: -(w1 * 4 + b) / w2
      };
    } else {
      // 近似垂直线
      const x0 = -b / w1;
      return { x1: x0, y1: -3, x2: x0, y2: 3 };
    }
  };

  const boundary = getBoundaryLine();

  return (
    <div className="space-y-6">
      {/* 参数控制 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              σ₁: {sigma1.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigma1}
              onChange={(e) => setSigma1(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              σ₂: {sigma2.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={sigma2}
              onChange={(e) => setSigma2(parseFloat(e.target.value))}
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
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₁x: {mu1X.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="0"
              step="0.5"
              value={mu1X}
              onChange={(e) => setMu1X(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₁y: {mu1Y.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.5"
              value={mu1Y}
              onChange={(e) => setMu1Y(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₂x: {mu2X.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.5"
              value={mu2X}
              onChange={(e) => setMu2X(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              μ₂y: {mu2Y.toFixed(1)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.5"
              value={mu2Y}
              onChange={(e) => setMu2Y(parseFloat(e.target.value))}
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
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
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
                  ? 'bg-purple-600'
                  : idx < currentStep
                  ? 'bg-purple-300'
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
            <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
              {/* 标题 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-700 rounded-full font-bold">
                  {currentStep + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {currentDerivation.title}
                </h4>
              </div>

              {/* 公式 */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-4 border-2 border-purple-200">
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

              {/* 当前参数 */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>当前参数：</strong></div>
                  <div>• σ₁ = {sigma1.toFixed(2)}, σ₂ = {sigma2.toFixed(2)} {sigma1 === sigma2 ? '（相等→圆）' : '（不等→椭圆）'}</div>
                  <div>• p(C₁) = {prior1.toFixed(2)}, p(C₂) = {(1 - prior1).toFixed(2)}</div>
                  <div>• μ₁ = [{mu1X.toFixed(1)}, {mu1Y.toFixed(1)}], μ₂ = [{mu2X.toFixed(1)}, {mu2Y.toFixed(1)}]</div>
                  {currentStep >= 5 && (
                    <>
                      <div>• w = [{w1.toFixed(3)}, {w2.toFixed(3)}]</div>
                      <div>• 椭圆长短轴比：{Math.max(sigma1, sigma2) / Math.min(sigma1, sigma2) > 1 ? (Math.max(sigma1, sigma2) / Math.min(sigma1, sigma2)).toFixed(2) : '1.00'}</div>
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
          key={`${sigma1}-${sigma2}-${prior1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-pink-200">
            <h5 className="text-lg font-bold text-pink-900 mb-4">
              {currentDerivation.visual === 'matrix' && '协方差矩阵可视化'}
              {currentDerivation.visual === 'contour' && '等高线与决策边界'}
              {currentDerivation.visual === 'boundary' && '直线决策边界'}
              {currentDerivation.visual === 'geometry' && '几何意义'}
            </h5>

            {/* 矩阵可视化 */}
            {(currentStep === 0 || currentStep === 1) && (
              <svg width="400" height="280" viewBox="0 0 400 280">
                {/* Σ */}
                <text x="80" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ</text>
                <rect x="60" y="50" width="160" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                
                <rect x="60" y="50" width="80" height="80" fill="rgba(147, 51, 234, 0.3)" stroke="#e2e8f0" />
                <text x="100" y="95" fontSize="18" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₁²</text>
                
                <rect x="140" y="50" width="80" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="180" y="95" fontSize="18" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="60" y="130" width="80" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="100" y="175" fontSize="18" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="140" y="130" width="80" height="80" fill="rgba(236, 72, 153, 0.3)" stroke="#e2e8f0" />
                <text x="180" y="175" fontSize="18" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₂²</text>

                {currentStep === 1 && (
                  <g>
                    <text x="310" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ⁻¹</text>
                    <rect x="260" y="50" width="120" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                    
                    <rect x="260" y="50" width="60" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="290" y="90" fontSize="14" fill="#1e293b" textAnchor="middle" fontWeight="bold">1/σ₁²</text>
                    
                    <rect x="320" y="50" width="60" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                    <text x="350" y="90" fontSize="14" fill="#64748b" textAnchor="middle">0</text>
                    
                    <rect x="260" y="130" width="60" height="80" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                    <text x="290" y="170" fontSize="14" fill="#64748b" textAnchor="middle">0</text>
                    
                    <rect x="320" y="130" width="60" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="350" y="170" fontSize="14" fill="#1e293b" textAnchor="middle" fontWeight="bold">1/σ₂²</text>
                  </g>
                )}

                <text x="200" y="235" fontSize="11" fill="#64748b" textAnchor="middle">
                  对角阵：特征独立，σ₁={sigma1.toFixed(1)}, σ₂={sigma2.toFixed(1)}
                </text>
                <text x="200" y="255" fontSize="11" fill={sigma1 === sigma2 ? '#10b981' : '#f59e0b'} textAnchor="middle" fontWeight="bold">
                  {sigma1 === sigma2 ? '相等 → 圆形等高线' : '不等 → 椭圆等高线'}
                </text>
              </svg>
            )}

            {/* 等高线可视化 */}
            {(currentStep >= 2 && currentStep <= 5) && (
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

                {/* C1椭圆等高线 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateEllipse(mu1X, mu1Y, sigma1, sigma2, scale);
                  return (
                    <path
                      key={`c1-${idx}`}
                      d={ellipse.map((p, i) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#a855f7' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#a855f7"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* C2椭圆等高线 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateEllipse(mu2X, mu2Y, sigma1, sigma2, scale);
                  return (
                    <path
                      key={`c2-${idx}`}
                      d={ellipse.map((p, i) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#ec4899' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#ec4899"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* 决策边界（步骤4+显示） */}
                {currentStep >= 3 && (
                  <line
                    {...toSVG(boundary.x1, boundary.y1, 400, 400)}
                    {...toSVG(boundary.x2, boundary.y2, 400, 400)}
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                )}

                {/* 质心 */}
                <circle {...toSVG(mu1X, mu1Y, 400, 400)} r="6" fill="#a855f7" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2X, mu2Y, 400, 400)} r="6" fill="#ec4899" stroke="white" strokeWidth="2" />

                {/* 质心连线（几何意义） */}
                {currentStep === 5 && (
                  <line
                    {...toSVG(mu1X, mu1Y, 400, 400)}
                    {...toSVG(mu2X, mu2Y, 400, 400)}
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                    opacity="0.5"
                  />
                )}

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />
                
                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>

                {/* 标注 */}
                <text {...toSVG(mu1X - 0.4, mu1Y + 0.6, 400, 400)} fontSize="12" fill="#a855f7" fontWeight="bold">μ₁</text>
                <text {...toSVG(mu2X + 0.4, mu2Y + 0.6, 400, 400)} fontSize="12" fill="#ec4899" fontWeight="bold">μ₂</text>
              </svg>
            )}
          </div>
        </motion.div>
      </div>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>🎯 第二类LDA特点：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">椭圆等高线</div>
              <div className="text-slate-700">
                σ₁ ≠ σ₂ → 正椭圆<br/>
                长轴/短轴 = max(σ)/min(σ)<br/>
                特征条件独立但方差不同
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">直线边界</div>
              <div className="text-slate-700">
                Σ₁ = Σ₂ → 二次项消去<br/>
                决策边界仍为直线<br/>
                但法向量被方差加权
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">与第一类对比</div>
              <div className="text-slate-700">
                第一类：σ₁ = σ₂ → 圆<br/>
                第二类：σ₁ ≠ σ₂ → 椭圆<br/>
                都是直线边界
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
