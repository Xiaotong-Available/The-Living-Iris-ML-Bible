'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GDAParameterExplorer() {
  // 参数状态
  const [mu1X, setMu1X] = useState(-1.5);
  const [mu1Y, setMu1Y] = useState(0);
  const [mu2X, setMu2X] = useState(1.5);
  const [mu2Y, setMu2Y] = useState(0);
  const [sigma1, setSigma1] = useState(1.0);
  const [sigma2, setSigma2] = useState(1.0);
  const [prior1, setPrior1] = useState(0.5);
  const [showContours, setShowContours] = useState(true);
  const [showBoundary, setShowBoundary] = useState(true);

  // 计算后验概率
  const calculatePosterior = (x: number, y: number) => {
    const dx1 = x - mu1X;
    const dy1 = y - mu1Y;
    const dx2 = x - mu2X;
    const dy2 = y - mu2Y;
    
    const exp1 = Math.exp(-(dx1 * dx1 + dy1 * dy1) / (2 * sigma1 * sigma1));
    const exp2 = Math.exp(-(dx2 * dx2 + dy2 * dy2) / (2 * sigma2 * sigma2));
    
    const likelihood1 = exp1 / (2 * Math.PI * sigma1 * sigma1);
    const likelihood2 = exp2 / (2 * Math.PI * sigma2 * sigma2);
    
    const joint1 = prior1 * likelihood1;
    const joint2 = (1 - prior1) * likelihood2;
    
    const evidence = joint1 + joint2;
    
    return {
      posterior1: evidence > 0 ? joint1 / evidence : 0,
      posterior2: evidence > 0 ? joint2 / evidence : 0,
      joint1,
      joint2
    };
  };

  // 生成决策边界
  const boundaryPoints = useMemo(() => {
    const points = [];
    const resolution = 0.1;
    
    for (let x = -4; x <= 4; x += resolution) {
      for (let y = -3; y <= 3; y += resolution) {
        const { posterior1, posterior2 } = calculatePosterior(x, y);
        if (Math.abs(posterior1 - posterior2) < 0.02) {
          points.push({ x, y });
        }
      }
    }
    
    return points;
  }, [mu1X, mu1Y, mu2X, mu2Y, sigma1, sigma2, prior1]);

  // 坐标转换
  const toSVG = (x: number, y: number) => {
    const scale = 50;
    const centerX = 300;
    const centerY = 250;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale
    };
  };

  // 生成等高线
  const generateContour = (muX: number, muY: number, sigma: number, level: number) => {
    const points = [];
    const steps = 60;
    const radius = sigma * level;
    
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * 2 * Math.PI;
      const x = muX + radius * Math.cos(angle);
      const y = muY + radius * Math.sin(angle);
      points.push({ x, y });
    }
    
    return points;
  };

  // 重置参数
  const resetParams = () => {
    setMu1X(-1.5);
    setMu1Y(0);
    setMu2X(1.5);
    setMu2Y(0);
    setSigma1(1.0);
    setSigma2(1.0);
    setPrior1(0.5);
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-bold text-slate-800">参数控制</h4>
          <button
            onClick={resetParams}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-medium transition-colors"
          >
            重置参数
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* C1参数 */}
          <div className="space-y-4">
            <h5 className="font-semibold text-blue-700 border-b pb-2">类别 C₁ (蓝色)</h5>
            
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                质心 μ₁x: {mu1X.toFixed(2)}
              </label>
              <input
                type="range"
                min="-3"
                max="0"
                step="0.1"
                value={mu1X}
                onChange={(e) => setMu1X(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                质心 μ₁y: {mu1Y.toFixed(2)}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={mu1Y}
                onChange={(e) => setMu1Y(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                标准差 σ₁: {sigma1.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.3"
                max="2.5"
                step="0.1"
                value={sigma1}
                onChange={(e) => setSigma1(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                先验概率 p(C₁): {prior1.toFixed(2)}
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

          {/* C2参数 */}
          <div className="space-y-4">
            <h5 className="font-semibold text-purple-700 border-b pb-2">类别 C₂ (紫色)</h5>
            
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                质心 μ₂x: {mu2X.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="3"
                step="0.1"
                value={mu2X}
                onChange={(e) => setMu2X(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                质心 μ₂y: {mu2Y.toFixed(2)}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={mu2Y}
                onChange={(e) => setMu2Y(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                标准差 σ₂: {sigma2.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.3"
                max="2.5"
                step="0.1"
                value={sigma2}
                onChange={(e) => setSigma2(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                先验概率 p(C₂): {(1 - prior1).toFixed(2)}
              </label>
              <div className="h-10 bg-slate-100 rounded flex items-center justify-center text-sm text-slate-600">
                自动计算 = 1 - p(C₁)
              </div>
            </div>
          </div>
        </div>

        {/* 显示选项 */}
        <div className="mt-6 pt-4 border-t flex gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showContours}
              onChange={(e) => setShowContours(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-slate-700">显示等高线</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showBoundary}
              onChange={(e) => setShowBoundary(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-slate-700">显示决策边界</span>
          </label>
        </div>
      </div>

      {/* 主可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          实时参数探索：高斯判别分析
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
          <svg width="600" height="500" viewBox="0 0 600 500" className="mx-auto">
            {/* 背景网格 */}
            <g opacity="0.1">
              {[-3, -2, -1, 0, 1, 2, 3, 4].map(val => (
                <g key={`grid-${val}`}>
                  <line
                    {...toSVG(val, -3)}
                    {...toSVG(val, 3)}
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                  <line
                    {...toSVG(-4, val)}
                    {...toSVG(4, val)}
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                </g>
              ))}
            </g>

            {/* C1等高线 */}
            {showContours && [1.0, 1.5, 2.0, 2.5].map((level, idx) => {
              const contour = generateContour(mu1X, mu1Y, sigma1, level);
              return (
                <motion.path
                  key={`c1-${idx}`}
                  d={contour.map((p, i) => {
                    const svg = toSVG(p.x, p.y);
                    return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                  }).join(' ') + ' Z'}
                  fill={idx === 0 ? '#3b82f6' : 'none'}
                  fillOpacity={idx === 0 ? 0.15 : 0}
                  stroke="#3b82f6"
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={0.8 - idx * 0.15}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              );
            })}

            {/* C2等高线 */}
            {showContours && [1.0, 1.5, 2.0, 2.5].map((level, idx) => {
              const contour = generateContour(mu2X, mu2Y, sigma2, level);
              return (
                <motion.path
                  key={`c2-${idx}`}
                  d={contour.map((p, i) => {
                    const svg = toSVG(p.x, p.y);
                    return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                  }).join(' ') + ' Z'}
                  fill={idx === 0 ? '#8b5cf6' : 'none'}
                  fillOpacity={idx === 0 ? 0.15 : 0}
                  stroke="#8b5cf6"
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={0.8 - idx * 0.15}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              );
            })}

            {/* 决策边界 */}
            {showBoundary && boundaryPoints.map((p, idx) => {
              const svg = toSVG(p.x, p.y);
              return (
                <circle
                  key={idx}
                  cx={svg.x}
                  cy={svg.y}
                  r="1.5"
                  fill="#10b981"
                  opacity="0.6"
                />
              );
            })}

            {/* 质心标记 */}
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <circle
                {...toSVG(mu1X, mu1Y)}
                r="6"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
              />
              <text
                {...toSVG(mu1X - 0.4, mu1Y + 0.6)}
                fontSize="14"
                fill="#3b82f6"
                fontWeight="bold"
              >
                μ₁
              </text>
            </motion.g>

            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <circle
                {...toSVG(mu2X, mu2Y)}
                r="6"
                fill="#8b5cf6"
                stroke="white"
                strokeWidth="2"
              />
              <text
                {...toSVG(mu2X + 0.4, mu2Y + 0.6)}
                fontSize="14"
                fill="#8b5cf6"
                fontWeight="bold"
              >
                μ₂
              </text>
            </motion.g>

            {/* 坐标轴 */}
            <line x1="50" y1="250" x2="550" y2="250" stroke="#64748b" strokeWidth="2" />
            <line x1="300" y1="50" x2="300" y2="450" stroke="#64748b" strokeWidth="2" />
            
            <text x="560" y="255" fontSize="14" fill="#64748b" fontWeight="bold">x₁</text>
            <text x="305" y="45" fontSize="14" fill="#64748b" fontWeight="bold">x₂</text>

            {/* 参数显示 */}
            <g transform="translate(30, 80)">
              <rect x="0" y="0" width="160" height="100" fill="white" opacity="0.9" rx="4" />
              <text x="10" y="20" fontSize="12" fill="#3b82f6" fontWeight="bold">C₁参数：</text>
              <text x="10" y="38" fontSize="11" fill="#64748b">μ₁ = ({mu1X.toFixed(1)}, {mu1Y.toFixed(1)})</text>
              <text x="10" y="54" fontSize="11" fill="#64748b">σ₁ = {sigma1.toFixed(2)}</text>
              <text x="10" y="70" fontSize="11" fill="#64748b">p(C₁) = {prior1.toFixed(2)}</text>
            </g>

            <g transform="translate(410, 80)">
              <rect x="0" y="0" width="160" height="100" fill="white" opacity="0.9" rx="4" />
              <text x="10" y="20" fontSize="12" fill="#8b5cf6" fontWeight="bold">C₂参数：</text>
              <text x="10" y="38" fontSize="11" fill="#64748b">μ₂ = ({mu2X.toFixed(1)}, {mu2Y.toFixed(1)})</text>
              <text x="10" y="54" fontSize="11" fill="#64748b">σ₂ = {sigma2.toFixed(2)}</text>
              <text x="10" y="70" fontSize="11" fill="#64748b">p(C₂) = {(1 - prior1).toFixed(2)}</text>
            </g>
          </svg>

          {/* 说明 */}
          <div className="mt-4 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <div className="text-sm text-indigo-900">
              <strong>💡 参数探索提示：</strong>
              <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
                <div>
                  • <strong>调整质心：</strong>观察等高线中心位置变化
                </div>
                <div>
                  • <strong>调整标准差：</strong>观察等高线大小变化
                </div>
                <div>
                  • <strong>调整先验：</strong>观察决策边界偏移
                </div>
              </div>
              <div className="mt-2 text-xs">
                <strong>关键洞察：</strong>当σ₁ = σ₂时，决策边界是直线（LDA）；当σ₁ ≠ σ₂时，决策边界是曲线（QDA）
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 实验建议 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p><strong>🔬 探索实验建议：</strong></p>
          <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">实验1：先验概率影响</div>
              <div className="text-slate-700">
                固定μ和σ，改变p(C₁)从0.1到0.9，观察决策边界向哪个类别移动
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">实验2：标准差差异</div>
              <div className="text-slate-700">
                保持σ₁=1.0，改变σ₂从0.5到2.0，观察决策边界形状变化
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">实验3：质心距离</div>
              <div className="text-slate-700">
                改变μ₁和μ₂的距离，观察两类别的分离程度
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">实验4：LDA vs QDA</div>
              <div className="text-slate-700">
                设置σ₁=σ₂观察直线边界，然后改变σ₂观察曲线出现
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
