'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LDAType3Interactive() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sigma11, setSigma11] = useState(1.0);
  const [sigma22, setSigma22] = useState(2.0);
  const [sigma12, setSigma12] = useState(0.8);
  const [prior1, setPrior1] = useState(0.5);
  const [mu1X, setMu1X] = useState(-1);
  const [mu1Y, setMu1Y] = useState(1);
  const [mu2X, setMu2X] = useState(1);
  const [mu2Y, setMu2Y] = useState(-1);

  // 推导步骤
  const derivationSteps = [
    {
      title: '步骤1：协方差矩阵定义',
      formula: 'Σ₁ = Σ₂ = [σ₁₁ σ₁₂; σ₁₂ σ₂₂]',
      explanation: '第三类LDA：非对角阵（σ₁₂ ≠ 0），方差和条件独立不做任何限制',
      highlight: '协方差σ₁₂ ≠ 0 → 特征相关 → 旋转椭圆',
      visual: 'matrix'
    },
    {
      title: '步骤2：求逆矩阵',
      formula: 'Σ⁻¹ = 1/(σ₁₁σ₂₂ - σ₁₂²) [σ₂₂ -σ₁₂; -σ₁₂ σ₁₁]',
      explanation: '非对角阵求逆需要行列式：det(Σ) = σ₁₁σ₂₂ - σ₁₂²',
      highlight: '逆矩阵也是非对角阵（保持相关性）',
      visual: 'matrix'
    },
    {
      title: '步骤3：代入决策边界',
      formula: '½(x-μ₁)ᵀΣ⁻¹(x-μ₁) - ½(x-μ₂)ᵀΣ⁻¹(x-μ₂) = ln[p(C₂)/p(C₁)]',
      explanation: '关键：由于Σ₁ = Σ₂，二次型展开后x²项系数相同，可消去',
      highlight: 'Σ₁ = Σ₂ 仍保证线性边界（即使σ₁₂ ≠ 0）',
      visual: 'contour'
    },
    {
      title: '步骤4：展开二次型',
      formula: '(x-μ₁)ᵀΣ⁻¹(x-μ₁) - (x-μ₂)ᵀΣ⁻¹(x-μ₂) = 2ln[p(C₂)/p(C₁)]',
      explanation: '展开后：x²项来自xᵀΣ⁻¹x，在两边相同，消去后剩余线性项',
      highlight: '非对角Σ不影响边界形态（仍为直线）',
      visual: 'contour'
    },
    {
      title: '步骤5：决策边界解析解',
      formula: '(μ₂ - μ₁)ᵀΣ⁻¹x = ½(μ₂ᵀΣ⁻¹μ₂ - μ₁ᵀΣ⁻¹μ₁) + ln[p(C₂)/p(C₁)]',
      explanation: '整理得到直线方程：wᵀx + b = 0，其中w = Σ⁻¹(μ₂ - μ₁)',
      highlight: '法向量w被完整的Σ⁻¹变换（非对角）',
      visual: 'boundary'
    },
    {
      title: '步骤6：几何意义',
      formula: 'w = Σ⁻¹(μ₂ - μ₁)，椭圆旋转角θ = ½arctan(2σ₁₂/(σ₁₁-σ₂₂))',
      explanation: '协方差σ₁₂决定椭圆旋转角度，但边界仍为直线',
      highlight: '旋转椭圆 + 直线边界是第三类LDA的标志',
      visual: 'geometry'
    }
  ];

  const totalSteps = derivationSteps.length;
  const currentDerivation = derivationSteps[currentStep];

  // 计算决策边界
  const calculateBoundary = () => {
    const det = sigma11 * sigma22 - sigma12 * sigma12;
    if (Math.abs(det) < 0.001) return { w1: 0, w2: 0, b: 0 };
    
    const inv11 = sigma22 / det;
    const inv12 = -sigma12 / det;
    const inv22 = sigma11 / det;
    
    const deltaX = mu2X - mu1X;
    const deltaY = mu2Y - mu1Y;
    
    const w1 = inv11 * deltaX + inv12 * deltaY;
    const w2 = inv12 * deltaX + inv22 * deltaY;
    
    const term1 = mu2X * (inv11 * mu2X + inv12 * mu2Y) + mu2Y * (inv12 * mu2X + inv22 * mu2Y);
    const term2 = mu1X * (inv11 * mu1X + inv12 * mu1Y) + mu1Y * (inv12 * mu1X + inv22 * mu1Y);
    const b = -0.5 * (term1 - term2) - Math.log((1 - prior1) / prior1);
    
    return { w1, w2, b };
  };

  const { w1, w2, b } = calculateBoundary();

  // 计算椭圆旋转角度
  const calculateRotation = () => {
    if (Math.abs(sigma11 - sigma22) < 0.001) return Math.PI / 4;
    return 0.5 * Math.atan2(2 * sigma12, sigma11 - sigma22);
  };

  const rotationAngle = calculateRotation();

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

  // 生成旋转椭圆等高线
  const generateRotatedEllipse = (muX: number, muY: number, scale: number) => {
    const points = [];
    const det = sigma11 * sigma22 - sigma12 * sigma12;
    if (det <= 0) return points;
    
    const trace = sigma11 + sigma22;
    const lambda1 = (trace + Math.sqrt(trace * trace - 4 * det)) / 2;
    const lambda2 = (trace - Math.sqrt(trace * trace - 4 * det)) / 2;
    
    const angle = rotationAngle;
    
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * 2 * Math.PI;
      const x = scale * Math.sqrt(Math.max(0, lambda1)) * Math.cos(t);
      const y = scale * Math.sqrt(Math.max(0, lambda2)) * Math.sin(t);
      
      const xRot = x * Math.cos(angle) - y * Math.sin(angle);
      const yRot = x * Math.sin(angle) + y * Math.cos(angle);
      
      points.push({
        x: muX + xRot,
        y: muY + yRot
      });
    }
    return points;
  };

  // 生成决策边界点
  const getBoundaryLine = () => {
    if (Math.abs(w2) > 0.01) {
      return {
        x1: -4,
        y1: -(w1 * (-4) + b) / w2,
        x2: 4,
        y2: -(w1 * 4 + b) / w2
      };
    } else {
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
              σ₁₁: {sigma11.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={sigma11}
              onChange={(e) => setSigma11(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              σ₂₂: {sigma22.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={sigma22}
              onChange={(e) => setSigma22(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              σ₁₂: {sigma12.toFixed(2)}
            </label>
            <input
              type="range"
              min="-1.5"
              max="1.5"
              step="0.1"
              value={sigma12}
              onChange={(e) => setSigma12(parseFloat(e.target.value))}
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

        <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600">
          <div className="flex gap-4">
            <div>行列式 det(Σ) = {(sigma11 * sigma22 - sigma12 * sigma12).toFixed(3)}</div>
            <div>旋转角度 θ = {(rotationAngle * 180 / Math.PI).toFixed(1)}°</div>
            <div className={sigma12 === 0 ? 'text-green-600 font-bold' : 'text-orange-600 font-bold'}>
              {sigma12 === 0 ? '对角阵（无旋转）' : '非对角阵（旋转椭圆）'}
            </div>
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
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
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
                  ? 'bg-cyan-600'
                  : idx < currentStep
                  ? 'bg-cyan-300'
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
            <div className="bg-white rounded-xl p-6 border-2 border-cyan-200">
              {/* 标题 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-cyan-100 text-cyan-700 rounded-full font-bold">
                  {currentStep + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {currentDerivation.title}
                </h4>
              </div>

              {/* 公式 */}
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 mb-4 border-2 border-cyan-200">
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
                  <div>• Σ = [{sigma11.toFixed(2)} {sigma12.toFixed(2)}; {sigma12.toFixed(2)} {sigma22.toFixed(2)}]</div>
                  <div>• 协方差σ₁₂ = {sigma12.toFixed(2)} {sigma12 === 0 ? '（独立）' : sigma12 > 0 ? '（正相关）' : '（负相关）'}</div>
                  <div>• p(C₁) = {prior1.toFixed(2)}, p(C₂) = {(1 - prior1).toFixed(2)}</div>
                  <div>• μ₁ = [{mu1X.toFixed(1)}, {mu1Y.toFixed(1)}], μ₂ = [{mu2X.toFixed(1)}, {mu2Y.toFixed(1)}]</div>
                  {currentStep >= 5 && (
                    <>
                      <div>• w = [{w1.toFixed(3)}, {w2.toFixed(3)}]（由Σ⁻¹变换）</div>
                      <div>• 椭圆旋转角：{(rotationAngle * 180 / Math.PI).toFixed(1)}°</div>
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
          key={`${sigma11}-${sigma22}-${sigma12}-${prior1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <h5 className="text-lg font-bold text-blue-900 mb-4">
              {currentDerivation.visual === 'matrix' && '协方差矩阵可视化'}
              {currentDerivation.visual === 'contour' && '旋转椭圆等高线'}
              {currentDerivation.visual === 'boundary' && '直线决策边界'}
              {currentDerivation.visual === 'geometry' && '几何意义'}
            </h5>

            {/* 矩阵可视化 */}
            {(currentStep === 0 || currentStep === 1) && (
              <svg width="400" height="300" viewBox="0 0 400 300">
                {/* Σ */}
                <text x="60" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ（非对角阵）</text>
                <rect x="40" y="50" width="160" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                
                <rect x="40" y="50" width="80" height="80" fill="rgba(6, 182, 212, 0.3)" stroke="#e2e8f0" />
                <text x="80" y="95" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₁₁</text>
                
                <rect x="120" y="50" width="80" height="80" fill={sigma12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="160" y="95" fontSize="16" fill={sigma12 !== 0 ? "#1e293b" : "#64748b"} textAnchor="middle" fontWeight="bold">σ₁₂</text>
                
                <rect x="40" y="130" width="80" height="80" fill={sigma12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="80" y="175" fontSize="16" fill={sigma12 !== 0 ? "#1e293b" : "#64748b"} textAnchor="middle" fontWeight="bold">σ₁₂</text>
                
                <rect x="120" y="130" width="80" height="80" fill="rgba(6, 182, 212, 0.3)" stroke="#e2e8f0" />
                <text x="160" y="175" fontSize="16" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₂₂</text>

                {currentStep === 1 && (
                  <g>
                    <text x="260" y="30" fontSize="16" fill="#64748b" fontWeight="bold">Σ⁻¹</text>
                    <rect x="220" y="50" width="160" height="160" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                    
                    <rect x="220" y="50" width="80" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="260" y="90" fontSize="13" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₂₂/det</text>
                    
                    <rect x="300" y="50" width="80" height="80" fill="rgba(239, 68, 68, 0.3)" stroke="#e2e8f0" />
                    <text x="340" y="90" fontSize="13" fill="#1e293b" textAnchor="middle" fontWeight="bold">-σ₁₂/det</text>
                    
                    <rect x="220" y="130" width="80" height="80" fill="rgba(239, 68, 68, 0.3)" stroke="#e2e8f0" />
                    <text x="260" y="170" fontSize="13" fill="#1e293b" textAnchor="middle" fontWeight="bold">-σ₁₂/det</text>
                    
                    <rect x="300" y="130" width="80" height="80" fill="rgba(16, 185, 129, 0.3)" stroke="#e2e8f0" />
                    <text x="340" y="170" fontSize="13" fill="#1e293b" textAnchor="middle" fontWeight="bold">σ₁₁/det</text>
                  </g>
                )}

                <text x="200" y="235" fontSize="11" fill="#64748b" textAnchor="middle">
                  非对角阵：σ₁₂={sigma12.toFixed(2)}, det={((sigma11 * sigma22 - sigma12 * sigma12).toFixed(2))}
                </text>
                <text x="200" y="255" fontSize="11" fill={sigma12 === 0 ? '#10b981' : '#f59e0b'} textAnchor="middle" fontWeight="bold">
                  {sigma12 === 0 ? '对角阵 → 正椭圆' : `非对角阵 → 旋转椭圆（θ=${(rotationAngle * 180 / Math.PI).toFixed(0)}°）`}
                </text>
                <text x="200" y="275" fontSize="10" fill="#64748b" textAnchor="middle">
                  {sigma12 > 0 ? '正相关：x₁↑ → x₂↑' : sigma12 < 0 ? '负相关：x₁↑ → x₂↓' : '独立：x₁与x₂无关'}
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

                {/* C1旋转椭圆等高线 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateRotatedEllipse(mu1X, mu1Y, scale);
                  if (ellipse.length === 0) return null;
                  return (
                    <path
                      key={`c1-${idx}`}
                      d={ellipse.map((p, i) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#06b6d4' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#06b6d4"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* C2旋转椭圆等高线 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateRotatedEllipse(mu2X, mu2Y, scale);
                  if (ellipse.length === 0) return null;
                  return (
                    <path
                      key={`c2-${idx}`}
                      d={ellipse.map((p, i) => {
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

                {/* 椭圆长轴标注（几何意义） */}
                {currentStep === 5 && (
                  <g>
                    <line
                      {...toSVG(mu1X, mu1Y, 400, 400)}
                      {...toSVG(mu1X + 1.2 * Math.cos(rotationAngle), mu1Y + 1.2 * Math.sin(rotationAngle), 400, 400)}
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeDasharray="2,2"
                    />
                    <text
                      {...toSVG(mu1X + 1.5 * Math.cos(rotationAngle), mu1Y + 1.5 * Math.sin(rotationAngle), 400, 400)}
                      fontSize="10"
                      fill="#f59e0b"
                      fontWeight="bold"
                    >
                      θ
                    </text>
                  </g>
                )}

                {/* 质心 */}
                <circle {...toSVG(mu1X, mu1Y, 400, 400)} r="6" fill="#06b6d4" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2X, mu2Y, 400, 400)} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />
                
                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>

                {/* 标注 */}
                <text {...toSVG(mu1X - 0.4, mu1Y + 0.6, 400, 400)} fontSize="12" fill="#06b6d4" fontWeight="bold">μ₁</text>
                <text {...toSVG(mu2X + 0.4, mu2Y + 0.6, 400, 400)} fontSize="12" fill="#3b82f6" fontWeight="bold">μ₂</text>
              </svg>
            )}
          </div>
        </motion.div>
      </div>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-200">
        <div className="text-sm text-cyan-900 space-y-2">
          <p><strong>🎯 第三类LDA特点：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-cyan-900 mb-1">旋转椭圆</div>
              <div className="text-slate-700">
                σ₁₂ ≠ 0 → 特征相关<br/>
                旋转角θ = ½arctan(2σ₁₂/(σ₁₁-σ₂₂))<br/>
                正相关：斜率为正<br/>
                负相关：斜率为负
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-cyan-900 mb-1">直线边界</div>
              <div className="text-slate-700">
                Σ₁ = Σ₂ → 仍为直线<br/>
                法向量w = Σ⁻¹(μ₂-μ₁)<br/>
                完整矩阵变换<br/>
                非对角不影响边界形态
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-cyan-900 mb-1">与前两类对比</div>
              <div className="text-slate-700">
                第一类：σ₁₂=0, σ₁=σ₂ → 圆<br/>
                第二类：σ₁₂=0, σ₁≠σ₂ → 正椭圆<br/>
                第三类：σ₁₂≠0 → 旋转椭圆<br/>
                都是直线边界
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
