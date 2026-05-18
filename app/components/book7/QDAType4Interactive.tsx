'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QDAType4Interactive() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sigma1, setSigma1] = useState(1.0);
  const [sigma2, setSigma2] = useState(1.7);
  const [prior1, setPrior1] = useState(0.3);
  const [mu1X, setMu1X] = useState(-1);
  const [mu1Y, setMu1Y] = useState(1);
  const [mu2X, setMu2X] = useState(1);
  const [mu2Y, setMu2Y] = useState(-1);

  // 推导步骤
  const derivationSteps = [
    {
      title: '步骤1：协方差矩阵定义',
      formula: 'Σ₁ = σ₁²I, Σ₂ = σ₂²I（σ₁ ≠ σ₂）',
      explanation: '第四类GDA（QDA）：两类协方差矩阵都是对角阵且对角元素相等，但Σ₁ ≠ Σ₂',
      highlight: '关键：Σ₁ ≠ Σ₂ → 决策边界为二次曲线',
      visual: 'matrix'
    },
    {
      title: '步骤2：求逆矩阵',
      formula: 'Σ₁⁻¹ = (1/σ₁²)I, Σ₂⁻¹ = (1/σ₂²)I',
      explanation: '对角阵求逆：每个对角元素取倒数',
      highlight: 'Σ₁⁻¹ ≠ Σ₂⁻¹ → 二次项无法消去',
      visual: 'matrix'
    },
    {
      title: '步骤3：代入决策边界',
      formula: '½(x-μ₁)ᵀΣ₁⁻¹(x-μ₁) - ½(x-μ₂)ᵀΣ₂⁻¹(x-μ₂) + ln[p(C₁)/p(C₂)] = 0',
      explanation: '与LDA不同，这里Σ₁⁻¹ ≠ Σ₂⁻¹，二次项系数不同',
      highlight: '二次项：(1/σ₁²)(x₁²+x₂²) - (1/σ₂²)(x₁²+x₂²) ≠ 0',
      visual: 'contour'
    },
    {
      title: '步骤4：展开并整理',
      formula: '(1/σ₁² - 1/σ₂²)(x₁²+x₂²) + 线性项 + 常数 = 0',
      explanation: '二次项系数：(1/σ₁² - 1/σ₂²)，决定边界曲率',
      highlight: 'σ₁ < σ₂时系数为正 → 圆形边界',
      visual: 'contour'
    },
    {
      title: '步骤5：决策边界形式',
      formula: 'A(x₁²+x₂²) + Bx₁ + Cx₂ + D = 0',
      explanation: 'A = 1/σ₁² - 1/σ₂²（二次项系数），B,C,D由质心和先验决定',
      highlight: 'A > 0 → 圆形边界（围绕σ较小的类）',
      visual: 'boundary'
    },
    {
      title: '步骤6：几何意义',
      formula: '圆心和半径由所有参数共同决定',
      explanation: 'σ₁ < σ₂时，决策边界是围绕C₁的圆；σ₁ > σ₂时，决策边界是围绕C₂的圆',
      highlight: '先验概率影响圆的大小：p(C₁)越大，圆越大',
      visual: 'geometry'
    }
  ];

  const totalSteps = derivationSteps.length;
  const currentDerivation = derivationSteps[currentStep];

  // 计算决策边界（圆）
  const calculateBoundary = () => {
    const A = 1 / (sigma1 * sigma1) - 1 / (sigma2 * sigma2);
    
    if (Math.abs(A) < 0.001) return null; // 退化为直线
    
    const inv1 = 1 / (sigma1 * sigma1);
    const inv2 = 1 / (sigma2 * sigma2);
    
    const B = -2 * (inv1 * mu1X - inv2 * mu2X);
    const C = -2 * (inv1 * mu1Y - inv2 * mu2Y);
    
    const D = inv1 * (mu1X * mu1X + mu1Y * mu1Y) - 
              inv2 * (mu2X * mu2X + mu2Y * mu2Y) + 
              2 * Math.log(prior1 / (1 - prior1));
    
    // 圆心：(-B/2A, -C/2A)
    const centerX = -B / (2 * A);
    const centerY = -C / (2 * A);
    
    // 半径：sqrt((B²+C²)/(4A²) - D/A)
    const radiusSquared = (B * B + C * C) / (4 * A * A) - D / A;
    const radius = radiusSquared > 0 ? Math.sqrt(radiusSquared) : 0;
    
    return { centerX, centerY, radius, A };
  };

  const boundary = calculateBoundary();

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

  // 生成圆形等高线
  const generateCircle = (muX: number, muY: number, r: number) => {
    const points = [];
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * 2 * Math.PI;
      points.push({
        x: muX + r * Math.cos(angle),
        y: muY + r * Math.sin(angle)
      });
    }
    return points;
  };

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
              max="3"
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
          <div className="flex items-center">
            <div className={`text-xs font-bold px-3 py-2 rounded-lg ${
              Math.abs(sigma1 - sigma2) < 0.15 
                ? 'bg-yellow-100 text-yellow-800' 
                : 'bg-green-100 text-green-800'
            }`}>
              {Math.abs(sigma1 - sigma2) < 0.15 
                ? '⚠️ σ₁≈σ₂ → 近似LDA' 
                : '✓ σ₁≠σ₂ → QDA'}
            </div>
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

        {boundary && (
          <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600">
            <div className="flex gap-4">
              <div>二次项系数 A = {(1/(sigma1*sigma1) - 1/(sigma2*sigma2)).toFixed(4)}</div>
              <div>圆心 = ({boundary.centerX.toFixed(2)}, {boundary.centerY.toFixed(2)})</div>
              <div>半径 = {boundary.radius.toFixed(2)}</div>
              <div className={boundary.A > 0 ? 'text-blue-600 font-bold' : 'text-red-600 font-bold'}>
                {boundary.A > 0 ? '围绕C₁（σ₁<σ₂）' : '围绕C₂（σ₁>σ₂）'}
              </div>
            </div>
          </div>
        )}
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
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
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
                  ? 'bg-orange-600'
                  : idx < currentStep
                  ? 'bg-orange-300'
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
            <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
              {/* 标题 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-orange-100 text-orange-700 rounded-full font-bold">
                  {currentStep + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {currentDerivation.title}
                </h4>
              </div>

              {/* 公式 */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 mb-4 border-2 border-orange-200">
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
              <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                <div className="text-sm text-red-900">
                  <strong>🔥 关键：</strong>{currentDerivation.highlight}
                </div>
              </div>

              {/* 当前参数 */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>当前参数：</strong></div>
                  <div>• Σ₁ = σ₁²I = {sigma1.toFixed(2)}²I, Σ₂ = σ₂²I = {sigma2.toFixed(2)}²I</div>
                  <div className={sigma1 === sigma2 ? 'text-orange-600 font-bold' : ''}>
                    • σ₁/σ₂ = {(sigma1/sigma2).toFixed(2)} {sigma1 === sigma2 ? '（相等→LDA）' : sigma1 < sigma2 ? '（σ₁<σ₂）' : '（σ₁>σ₂）'}
                  </div>
                  <div>• p(C₁) = {prior1.toFixed(2)}, p(C₂) = {(1 - prior1).toFixed(2)}</div>
                  <div>• μ₁ = [{mu1X.toFixed(1)}, {mu1Y.toFixed(1)}], μ₂ = [{mu2X.toFixed(1)}, {mu2Y.toFixed(1)}]</div>
                  {currentStep >= 4 && boundary && (
                    <>
                      <div>• 二次项系数A = {(boundary.A).toFixed(4)} {boundary.A > 0 ? '(正→圆)' : '(负→圆)'}</div>
                      <div>• 决策边界：圆心({boundary.centerX.toFixed(2)}, {boundary.centerY.toFixed(2)})，半径{boundary.radius.toFixed(2)}</div>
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
          <div className="bg-white rounded-xl p-6 border-2 border-amber-200">
            <h5 className="text-lg font-bold text-amber-900 mb-4">
              {currentDerivation.visual === 'matrix' && '协方差矩阵可视化'}
              {currentDerivation.visual === 'contour' && '圆形等高线（不同大小）'}
              {currentDerivation.visual === 'boundary' && '圆形决策边界'}
              {currentDerivation.visual === 'geometry' && '几何意义'}
            </h5>

            {/* 矩阵可视化 */}
            {(currentStep === 0 || currentStep === 1) && (
              <svg width="400" height="320" viewBox="0 0 400 320">
                {/* Σ₁ */}
                <text x="40" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ₁ = σ₁²I</text>
                <rect x="30" y="50" width="140" height="140" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                
                <rect x="30" y="50" width="70" height="70" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="65" y="90" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₁²</text>
                
                <rect x="100" y="50" width="70" height="70" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="135" y="90" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="30" y="120" width="70" height="70" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="65" y="160" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="100" y="120" width="70" height="70" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="135" y="160" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₁²</text>

                {/* Σ₂ */}
                <text x="230" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ₂ = σ₂²I</text>
                <rect x="220" y="50" width="140" height="140" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                
                <rect x="220" y="50" width="70" height="70" fill="rgba(239, 68, 68, 0.3)" stroke="#e2e8f0" />
                <text x="255" y="90" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₂²</text>
                
                <rect x="290" y="50" width="70" height="70" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="325" y="90" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="220" y="120" width="70" height="70" fill="rgba(148, 163, 184, 0.1)" stroke="#e2e8f0" />
                <text x="255" y="160" fontSize="16" fill="#64748b" textAnchor="middle">0</text>
                
                <rect x="290" y="120" width="70" height="70" fill="rgba(239, 68, 68, 0.3)" stroke="#e2e8f0" />
                <text x="325" y="160" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₂²</text>

                <text x="200" y="215" fontSize="12" fill="#64748b" textAnchor="middle">
                  对角阵（圆形等高线），σ₁={sigma1.toFixed(1)}, σ₂={sigma2.toFixed(1)}
                </text>
                <text x="200" y="235" fontSize="12" fill={sigma1 === sigma2 ? '#10b981' : '#f59e0b'} textAnchor="middle" fontWeight="bold">
                  {sigma1 === sigma2 ? 'σ₁ = σ₂ → LDA（直线边界）' : 'σ₁ ≠ σ₂ → QDA（二次边界）'}
                </text>

                {currentStep === 1 && (
                  <>
                    <line x1="100" y1="250" x2="300" y2="250" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow-qda)" />
                    <defs>
                      <marker id="arrow-qda" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                      </marker>
                    </defs>
                    <text x="200" y="270" fontSize="11" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                      Σ₁⁻¹ ≠ Σ₂⁻¹ → 二次项无法消去
                    </text>
                  </>
                )}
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

                {/* C1圆形等高线（小圆） */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const circle = generateCircle(mu1X, mu1Y, scale * sigma1);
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

                {/* C2圆形等高线（大圆） */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const circle = generateCircle(mu2X, mu2Y, scale * sigma2);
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

                {/* 决策边界（圆形，步骤4+显示） */}
                {currentStep >= 3 && boundary && boundary.radius > 0 && (
                  <circle
                    {...toSVG(boundary.centerX, boundary.centerY, 400, 400)}
                    r={boundary.radius * 50}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                )}

                {/* 质心 */}
                <circle {...toSVG(mu1X, mu1Y, 400, 400)} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2X, mu2Y, 400, 400)} r="6" fill="#ef4444" stroke="white" strokeWidth="2" />

                {/* 决策边界圆心（几何意义） */}
                {currentStep === 5 && boundary && (
                  <>
                    <circle {...toSVG(boundary.centerX, boundary.centerY, 400, 400)} r="4" fill="#10b981" stroke="white" strokeWidth="1" />
                    <line
                      {...toSVG(boundary.centerX, boundary.centerY, 400, 400)}
                      {...toSVG(boundary.centerX + boundary.radius, boundary.centerY, 400, 400)}
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="3,3"
                    />
                    <text
                      {...toSVG(boundary.centerX + boundary.radius/2, boundary.centerY + 0.3, 400, 400)}
                      fontSize="10"
                      fill="#10b981"
                      fontWeight="bold"
                    >
                      r
                    </text>
                  </>
                )}

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />
                
                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>

                {/* 标注 */}
                <text {...toSVG(mu1X - 0.3, mu1Y + 0.6, 400, 400)} fontSize="12" fill="#3b82f6" fontWeight="bold">
                  μ₁(σ₁={sigma1.toFixed(1)})
                </text>
                <text {...toSVG(mu2X + 0.3, mu2Y - 0.6, 400, 400)} fontSize="12" fill="#ef4444" fontWeight="bold">
                  μ₂(σ₂={sigma2.toFixed(1)})
                </text>
              </svg>
            )}
          </div>
        </motion.div>
      </div>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-4 border-2 border-orange-200">
        <div className="text-sm text-orange-900 space-y-2">
          <p><strong>🎯 第四类GDA（QDA）特点：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-1">圆形等高线（不同大小）</div>
              <div className="text-slate-700">
                Σ₁ = σ₁²I, Σ₂ = σ₂²I<br/>
                两类都是圆形等高线<br/>
                但σ₁ ≠ σ₂ → 大小不同<br/>
                σ小的类更"集中"
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-1">圆形决策边界</div>
              <div className="text-slate-700">
                Σ₁ ≠ Σ₂ → 二次项不消去<br/>
                A(x₁²+x₂²) + Bx₁ + Cx₂ + D = 0<br/>
                A = 1/σ₁² - 1/σ₂²<br/>
                σ₁{'<'}σ₂时，围绕C₁
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-1">与LDA对比</div>
              <div className="text-slate-700">
                LDA：Σ₁ = Σ₂ → 直线<br/>
                QDA：Σ₁ ≠ Σ₂ → 二次曲线<br/>
                第四类：圆形边界<br/>
                先验概率影响圆大小
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
