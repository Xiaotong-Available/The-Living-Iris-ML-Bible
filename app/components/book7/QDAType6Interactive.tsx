'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QDAType6Interactive() {
  const [currentStep, setCurrentStep] = useState(0);
  const [preset, setPreset] = useState<'ellipse' | 'hyperbola'>('ellipse');
  
  // 椭圆边界参数
  const [sigma1_11_e, setSigma1_11_e] = useState(1.0);
  const [sigma1_22_e, setSigma1_22_e] = useState(1.0);
  const [sigma1_12_e, setSigma1_12_e] = useState(0.6);
  const [sigma2_11_e, setSigma2_11_e] = useState(3.0);
  const [sigma2_22_e, setSigma2_22_e] = useState(3.0);
  const [sigma2_12_e, setSigma2_12_e] = useState(1.8);
  const [prior1_e, setPrior1_e] = useState(0.2);
  
  // 双曲线边界参数
  const [sigma1_11_h, setSigma1_11_h] = useState(1.0);
  const [sigma1_22_h, setSigma1_22_h] = useState(1.0);
  const [sigma1_12_h, setSigma1_12_h] = useState(-0.6);
  const [sigma2_11_h, setSigma2_11_h] = useState(1.0);
  const [sigma2_22_h, setSigma2_22_h] = useState(1.0);
  const [sigma2_12_h, setSigma2_12_h] = useState(0.6);
  const [prior1_h, setPrior1_h] = useState(0.4);

  const [mu1X, setMu1X] = useState(-1);
  const [mu1Y, setMu1Y] = useState(1);
  const [mu2X, setMu2X] = useState(1);
  const [mu2Y, setMu2Y] = useState(-1);

  // 当前参数集
  const isEllipse = preset === 'ellipse';
  const sigma1_11 = isEllipse ? sigma1_11_e : sigma1_11_h;
  const sigma1_22 = isEllipse ? sigma1_22_e : sigma1_22_h;
  const sigma1_12 = isEllipse ? sigma1_12_e : sigma1_12_h;
  const sigma2_11 = isEllipse ? sigma2_11_e : sigma2_11_h;
  const sigma2_22 = isEllipse ? sigma2_22_e : sigma2_22_h;
  const sigma2_12 = isEllipse ? sigma2_12_e : sigma2_12_h;
  const prior1 = isEllipse ? prior1_e : prior1_h;

  // 推导步骤
  const derivationSteps = [
    {
      title: '步骤1：协方差矩阵定义',
      formula: 'Σ₁ = [σ₁₁⁽¹⁾ σ₁₂⁽¹⁾; σ₁₂⁽¹⁾ σ₂₂⁽¹⁾], Σ₂ = [σ₁₁⁽²⁾ σ₁₂⁽²⁾; σ₁₂⁽²⁾ σ₂₂⁽²⁾]',
      explanation: '第六类GDA（QDA）：对Σk不做任何限制，完全自由',
      highlight: '关键：Σ₁ ≠ Σ₂ → 二次曲线边界（椭圆、双曲线、抛物线）',
      visual: 'matrix'
    },
    {
      title: '步骤2：求逆矩阵',
      formula: 'Σ₁⁻¹ = 1/det(Σ₁) [σ₂₂⁽¹⁾ -σ₁₂⁽¹⁾; -σ₁₂⁽¹⁾ σ₁₁⁽¹⁾], Σ₂⁻¹类似',
      explanation: '两个协方差矩阵都需要求逆，且形式完全不同',
      highlight: 'Σ₁⁻¹ ≠ Σ₂⁻¹ → 二次项系数矩阵不同',
      visual: 'matrix'
    },
    {
      title: '步骤3：代入判别函数',
      formula: 'δk(x) = -½(x-μk)ᵀΣk⁻¹(x-μk) - ½ln|Σk| + ln p(Ck)',
      explanation: '完整的判别函数，包含二次型、行列式项、先验项',
      highlight: '决策边界：δ₁(x) = δ₂(x)',
      visual: 'contour'
    },
    {
      title: '步骤4：展开二次型',
      formula: '(x-μ₁)ᵀΣ₁⁻¹(x-μ₁) - (x-μ₂)ᵀΣ₂⁻¹(x-μ₂) = ...',
      explanation: '展开后得到：二次项xᵀ(Σ₁⁻¹-Σ₂⁻¹)x + 线性项 + 常数',
      highlight: '二次项系数矩阵：A = Σ₁⁻¹ - Σ₂⁻¹决定曲线类型',
      visual: 'contour'
    },
    {
      title: '步骤5：一般二次曲线形式',
      formula: 'Ax₁² + Bx₁x₂ + Cx₂² + Dx₁ + Ex₂ + F = 0',
      explanation: '判别式Δ = B² - 4AC决定曲线类型',
      highlight: 'Δ>0→双曲线, Δ=0→抛物线, Δ<0→椭圆',
      visual: 'boundary'
    },
    {
      title: '步骤6：几何意义与分类',
      formula: '曲线类型由Σ₁和Σ₂的相对关系决定',
      explanation: '不同的协方差矩阵组合产生不同的边界形态',
      highlight: '最灵活的GDA，可拟合复杂决策边界',
      visual: 'geometry'
    }
  ];

  const totalSteps = derivationSteps.length;
  const currentDerivation = derivationSteps[currentStep];

  // 计算行列式
  const det1 = sigma1_11 * sigma1_22 - sigma1_12 * sigma1_12;
  const det2 = sigma2_11 * sigma2_22 - sigma2_12 * sigma2_12;

  // 计算逆矩阵
  const inv1_11 = det1 > 0.001 ? sigma1_22 / det1 : 0;
  const inv1_12 = det1 > 0.001 ? -sigma1_12 / det1 : 0;
  const inv1_22 = det1 > 0.001 ? sigma1_11 / det1 : 0;

  const inv2_11 = det2 > 0.001 ? sigma2_22 / det2 : 0;
  const inv2_12 = det2 > 0.001 ? -sigma2_12 / det2 : 0;
  const inv2_22 = det2 > 0.001 ? sigma2_11 / det2 : 0;

  // 二次曲线系数
  const A = (inv1_11 - inv2_11) / 2;
  const B = 2 * (inv1_12 - inv2_12) / 2;
  const C = (inv1_22 - inv2_22) / 2;
  
  // 判别式
  const discriminant = B * B - 4 * A * C;
  
  const boundaryType = Math.abs(discriminant) < 0.01 ? '抛物线' :
                       discriminant > 0 ? '双曲线' : '椭圆';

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
  const generateRotatedEllipse = (
    muX: number, 
    muY: number, 
    s11: number, 
    s22: number, 
    s12: number, 
    scale: number
  ) => {
    const points = [];
    const det = s11 * s22 - s12 * s12;
    if (det <= 0) return points;
    
    const trace = s11 + s22;
    const lambda1 = (trace + Math.sqrt(Math.max(0, trace * trace - 4 * det))) / 2;
    const lambda2 = (trace - Math.sqrt(Math.max(0, trace * trace - 4 * det))) / 2;
    
    const angle = Math.abs(s11 - s22) < 0.001 
      ? Math.PI / 4 
      : 0.5 * Math.atan2(2 * s12, s11 - s22);
    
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

  return (
    <div className="space-y-6">
      {/* 预设选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setPreset('ellipse')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              preset === 'ellipse'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📐 椭圆边界示例（图15）
          </button>
          <button
            onClick={() => setPreset('hyperbola')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              preset === 'hyperbola'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📈 双曲线边界示例（图16）
          </button>
        </div>

        {/* 参数控制 */}
        {preset === 'ellipse' ? (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-700 mb-2">Σ₁参数（小椭圆）</div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-600">σ₁₁⁽¹⁾: {sigma1_11_e.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma1_11_e} 
                  onChange={(e) => setSigma1_11_e(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₂₂⁽¹⁾: {sigma1_22_e.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma1_22_e} 
                  onChange={(e) => setSigma1_22_e(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₁₂⁽¹⁾: {sigma1_12_e.toFixed(2)}</label>
                <input type="range" min="-1" max="1.5" step="0.1" value={sigma1_12_e} 
                  onChange={(e) => setSigma1_12_e(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>
            
            <div className="text-sm font-semibold text-slate-700 mb-2 mt-4">Σ₂参数（大椭圆）</div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-600">σ₁₁⁽²⁾: {sigma2_11_e.toFixed(2)}</label>
                <input type="range" min="1" max="4" step="0.1" value={sigma2_11_e} 
                  onChange={(e) => setSigma2_11_e(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₂₂⁽²⁾: {sigma2_22_e.toFixed(2)}</label>
                <input type="range" min="1" max="4" step="0.1" value={sigma2_22_e} 
                  onChange={(e) => setSigma2_22_e(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₁₂⁽²⁾: {sigma2_12_e.toFixed(2)}</label>
                <input type="range" min="-2" max="3" step="0.1" value={sigma2_12_e} 
                  onChange={(e) => setSigma2_12_e(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="text-xs text-slate-600">p(C₁): {prior1_e.toFixed(2)}</label>
                <input type="range" min="0.1" max="0.9" step="0.05" value={prior1_e} 
                  onChange={(e) => setPrior1_e(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-700 mb-2">Σ₁参数（负相关椭圆）</div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-600">σ₁₁⁽¹⁾: {sigma1_11_h.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma1_11_h} 
                  onChange={(e) => setSigma1_11_h(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₂₂⁽¹⁾: {sigma1_22_h.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma1_22_h} 
                  onChange={(e) => setSigma1_22_h(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₁₂⁽¹⁾: {sigma1_12_h.toFixed(2)}</label>
                <input type="range" min="-1.5" max="0.5" step="0.1" value={sigma1_12_h} 
                  onChange={(e) => setSigma1_12_h(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>
            
            <div className="text-sm font-semibold text-slate-700 mb-2 mt-4">Σ₂参数（正相关椭圆）</div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-600">σ₁₁⁽²⁾: {sigma2_11_h.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma2_11_h} 
                  onChange={(e) => setSigma2_11_h(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₂₂⁽²⁾: {sigma2_22_h.toFixed(2)}</label>
                <input type="range" min="0.5" max="2" step="0.1" value={sigma2_22_h} 
                  onChange={(e) => setSigma2_22_h(parseFloat(e.target.value))} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₁₂⁽²⁾: {sigma2_12_h.toFixed(2)}</label>
                <input type="range" min="-0.5" max="1.5" step="0.1" value={sigma2_12_h} 
                  onChange={(e) => setSigma2_12_h(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="text-xs text-slate-600">p(C₁): {prior1_h.toFixed(2)}</label>
                <input type="range" min="0.1" max="0.9" step="0.05" value={prior1_h} 
                  onChange={(e) => setPrior1_h(parseFloat(e.target.value))} className="w-full" />
              </div>
            </div>
          </div>
        )}

        <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600">
          <div className="grid grid-cols-2 gap-2">
            <div>det(Σ₁) = {det1.toFixed(3)}</div>
            <div>det(Σ₂) = {det2.toFixed(3)}</div>
            <div>判别式 Δ = {discriminant.toFixed(3)}</div>
            <div className="font-bold text-purple-700">边界类型：{boundaryType}</div>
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
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-700 rounded-full font-bold">
                  {currentStep + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {currentDerivation.title}
                </h4>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 mb-4 border-2 border-purple-200">
                <div className="text-center font-mono text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {currentDerivation.formula}
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-3 mb-3 border border-amber-200">
                <div className="text-sm text-amber-900">
                  <strong>💡 说明：</strong>{currentDerivation.explanation}
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                <div className="text-sm text-red-900">
                  <strong>🔥 关键：</strong>{currentDerivation.highlight}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-600 space-y-1">
                  <div><strong>当前参数：</strong></div>
                  <div>• Σ₁ = [{sigma1_11.toFixed(2)} {sigma1_12.toFixed(2)}; {sigma1_12.toFixed(2)} {sigma1_22.toFixed(2)}]</div>
                  <div>• Σ₂ = [{sigma2_11.toFixed(2)} {sigma2_12.toFixed(2)}; {sigma2_12.toFixed(2)} {sigma2_22.toFixed(2)}]</div>
                  <div>• p(C₁) = {prior1.toFixed(2)}, p(C₂) = {(1 - prior1).toFixed(2)}</div>
                  {currentStep >= 4 && (
                    <>
                      <div>• 判别式Δ = {discriminant.toFixed(3)}</div>
                      <div className="font-bold text-purple-700">• 边界类型：{boundaryType}</div>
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
          key={`${preset}-${sigma1_11}-${sigma2_11}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
            <h5 className="text-lg font-bold text-indigo-900 mb-4">
              {currentDerivation.visual === 'matrix' && '协方差矩阵可视化'}
              {currentDerivation.visual === 'contour' && '任意椭圆等高线'}
              {currentDerivation.visual === 'boundary' && `${boundaryType}决策边界`}
              {currentDerivation.visual === 'geometry' && '几何意义'}
            </h5>

            {/* 矩阵可视化 */}
            {(currentStep === 0 || currentStep === 1) && (
              <svg width="400" height="260" viewBox="0 0 400 260">
                <text x="40" y="25" fontSize="14" fill="#64748b" fontWeight="bold">
                  Σ₁ = [{sigma1_11.toFixed(1)} {sigma1_12.toFixed(1)}; {sigma1_12.toFixed(1)} {sigma1_22.toFixed(1)}]
                </text>
                <rect x="30" y="40" width="160" height="100" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                <rect x="30" y="40" width="80" height="50" fill="rgba(139, 92, 246, 0.3)" stroke="#e2e8f0" />
                <text x="70" y="70" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma1_11.toFixed(2)}</text>
                <rect x="110" y="40" width="80" height="50" fill={sigma1_12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="150" y="70" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma1_12.toFixed(2)}</text>
                <rect x="30" y="90" width="80" height="50" fill={sigma1_12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="70" y="120" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma1_12.toFixed(2)}</text>
                <rect x="110" y="90" width="80" height="50" fill="rgba(139, 92, 246, 0.3)" stroke="#e2e8f0" />
                <text x="150" y="120" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma1_22.toFixed(2)}</text>

                <text x="230" y="25" fontSize="14" fill="#64748b" fontWeight="bold">
                  Σ₂ = [{sigma2_11.toFixed(1)} {sigma2_12.toFixed(1)}; {sigma2_12.toFixed(1)} {sigma2_22.toFixed(1)}]
                </text>
                <rect x="220" y="40" width="160" height="100" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
                <rect x="220" y="40" width="80" height="50" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="260" y="70" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma2_11.toFixed(2)}</text>
                <rect x="300" y="40" width="80" height="50" fill={sigma2_12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="340" y="70" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma2_12.toFixed(2)}</text>
                <rect x="220" y="90" width="80" height="50" fill={sigma2_12 !== 0 ? "rgba(245, 158, 11, 0.3)" : "rgba(148, 163, 184, 0.1)"} stroke="#e2e8f0" />
                <text x="260" y="120" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma2_12.toFixed(2)}</text>
                <rect x="300" y="90" width="80" height="50" fill="rgba(59, 130, 246, 0.3)" stroke="#e2e8f0" />
                <text x="340" y="120" fontSize="14" fill="#1e293b" textAnchor="middle">{sigma2_22.toFixed(2)}</text>

                <text x="200" y="165" fontSize="11" fill="#64748b" textAnchor="middle">
                  非对角阵（完全自由），det(Σ₁)={det1.toFixed(2)}, det(Σ₂)={det2.toFixed(2)}
                </text>
                <text x="200" y="185" fontSize="11" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
                  Σ₁ ≠ Σ₂ → 二次曲线边界
                </text>

                {currentStep === 1 && (
                  <>
                    <text x="200" y="210" fontSize="11" fill="#64748b" textAnchor="middle">
                      逆矩阵：det(Σ)={det1.toFixed(2)}, Σ⁻¹={`[${inv1_11.toFixed(2)} ${inv1_12.toFixed(2)}; ${inv1_12.toFixed(2)} ${inv1_22.toFixed(2)}]`}
                    </text>
                    <text x="200" y="230" fontSize="10" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
                      二次项系数矩阵：A = Σ₁⁻¹ - Σ₂⁻¹
                    </text>
                  </>
                )}
              </svg>
            )}

            {/* 等高线可视化 */}
            {(currentStep >= 2 && currentStep <= 5) && (
              <svg width="400" height="400" viewBox="0 0 400 400">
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
                  const ellipse = generateRotatedEllipse(mu1X, mu1Y, sigma1_11, sigma1_22, sigma1_12, scale);
                  if (ellipse.length === 0) return null;
                  return (
                    <path
                      key={`c1-${idx}`}
                      d={ellipse.map((p: {x: number, y: number}, i: number) => {
                        const svg = toSVG(p.x, p.y, 400, 400);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#8b5cf6' : 'none'}
                      fillOpacity={idx === 0 ? 0.15 : 0}
                      stroke="#8b5cf6"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* C2旋转椭圆等高线 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateRotatedEllipse(mu2X, mu2Y, sigma2_11, sigma2_22, sigma2_12, scale);
                  if (ellipse.length === 0) return null;
                  return (
                    <path
                      key={`c2-${idx}`}
                      d={ellipse.map((p: {x: number, y: number}, i: number) => {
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

                {/* 质心 */}
                <circle {...toSVG(mu1X, mu1Y, 400, 400)} r="6" fill="#8b5cf6" stroke="white" strokeWidth="2" />
                <circle {...toSVG(mu2X, mu2Y, 400, 400)} r="6" fill="#3b82f6" stroke="white" strokeWidth="2" />

                {/* 坐标轴 */}
                <line x1="20" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
                <line x1="200" y1="20" x2="200" y2="380" stroke="#64748b" strokeWidth="2" />
                
                <text x="385" y="205" fontSize="12" fill="#64748b" fontWeight="bold">x₁</text>
                <text x="205" y="15" fontSize="12" fill="#64748b" fontWeight="bold">x₂</text>

                <text {...toSVG(mu1X - 0.5, mu1Y + 0.7, 400, 400)} fontSize="11" fill="#8b5cf6" fontWeight="bold">C₁</text>
                <text {...toSVG(mu2X + 0.5, mu2Y - 0.7, 400, 400)} fontSize="11" fill="#3b82f6" fontWeight="bold">C₂</text>

                {/* 决策边界提示 */}
                {currentStep >= 4 && (
                  <text x="200" y="380" fontSize="12" fill="#10b981" textAnchor="middle" fontWeight="bold">
                    决策边界：{boundaryType}
                  </text>
                )}
              </svg>
            )}
          </div>
        </motion.div>
      </div>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>🎯 第六类GDA（QDA）特点：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">完全自由的协方差矩阵</div>
              <div className="text-slate-700">
                Σk不做任何限制<br/>
                形状、大小、旋转角度都不同<br/>
                最灵活的GDA模型<br/>
                可拟合复杂边界
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">一般二次曲线边界</div>
              <div className="text-slate-700">
                Δ = B² - 4AC<br/>
                Δ {'>'} 0 → 双曲线<br/>
                Δ = 0 → 抛物线<br/>
                Δ {'<'} 0 → 椭圆
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">完整GDA体系</div>
              <div className="text-slate-700">
                第1-3类：Σ₁=Σ₂ → LDA<br/>
                第4类：圆形差异 → QDA圆<br/>
                第6类：完全自由 → QDA曲线<br/>
                涵盖所有情况
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
