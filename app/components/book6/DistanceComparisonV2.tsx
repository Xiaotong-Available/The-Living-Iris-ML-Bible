'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';

type DistanceType = 'euclidean' | 'standardized' | 'mahalanobis' | 'manhattan' | 'chebyshev' | 'minkowski';

interface Point {
  x: number;
  y: number;
  label: string;
}

interface GuidedStep {
  distanceType: DistanceType;
  title: string;
  description: string;
  highlightPoints?: number[];
  showFormula?: boolean;
  cameraFocus?: { x: number; y: number; zoom: number };
  minkowskiP?: number;
}

const guidedTour: GuidedStep[] = [
  {
    distanceType: 'euclidean',
    title: '第1步：欧氏距离 - 最直观的距离',
    description: '欧氏距离就是两点之间的直线距离，等距线形成同心圆。这是我们日常生活中最熟悉的距离概念。',
    highlightPoints: [0],
    showFormula: true,
  },
  {
    distanceType: 'manhattan',
    title: '第2步：曼哈顿距离 - 城市街区距离',
    description: '如果你在纽约的街道上行走，只能沿着街区移动，这就是曼哈顿距离。等距线变成了旋转45°的正方形。',
    showFormula: true,
  },
  {
    distanceType: 'standardized',
    title: '第3步：标准化欧氏距离 - 考虑尺度差异',
    description: '当特征的标准差不同时，标准化欧氏距离会"拉伸"坐标轴，等距线变成正椭圆。',
    showFormula: true,
  },
  {
    distanceType: 'mahalanobis',
    title: '第4步：马氏距离 - 考虑相关性',
    description: '马氏距离不仅考虑标准差，还考虑特征间的相关性，等距线是旋转的椭圆。这是多元统计分析中的重要工具。',
    showFormula: true,
  },
  {
    distanceType: 'minkowski',
    title: '第5步：闵氏距离 - 统一框架',
    description: '闵氏距离是一个通用框架：p=1是曼哈顿，p=2是欧氏，p→∞是切比雪夫。调节p参数，观察形状的连续变化。',
    showFormula: true,
    minkowskiP: 1,
  },
];

export default function DistanceComparisonV2() {
  const [distanceType, setDistanceType] = useState<DistanceType>('euclidean');
  const [minkowskiP, setMinkowskiP] = useState(3);
  const [showPoints, setShowPoints] = useState(true);
  const [isGuidedMode, setIsGuidedMode] = useState(false);
  const [guidedStep, setGuidedStep] = useState(0);
  const [hoveredContour, setHoveredContour] = useState<number | null>(null);
  const [animateTransition, setAnimateTransition] = useState(false);

  const springConfig = { stiffness: 80, damping: 20 };
  const pSpring = useSpring(minkowskiP, springConfig);

  const points = useMemo(() => [
    { x: 5, y: 0, label: 'A' },
    { x: 4, y: 3, label: 'B' },
    { x: 3, y: -4, label: 'C' },
  ], []);

  useEffect(() => {
    if (isGuidedMode) {
      const step = guidedTour[guidedStep];
      setDistanceType(step.distanceType);
      if (step.minkowskiP !== undefined) {
        setMinkowskiP(step.minkowskiP);
      }
      setAnimateTransition(true);
      setTimeout(() => setAnimateTransition(false), 600);
    }
  }, [guidedStep, isGuidedMode]);

  const nextStep = () => {
    if (guidedStep < guidedTour.length - 1) {
      setGuidedStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (guidedStep > 0) {
      setGuidedStep(prev => prev - 1);
    }
  };

  const startGuidedTour = () => {
    setIsGuidedMode(true);
    setGuidedStep(0);
  };

  const exitGuidedMode = () => {
    setIsGuidedMode(false);
  };

  const width = 700;
  const height = 600;
  const padding = { top: 50, right: 50, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -6;
  const xMax = 6;
  const yMin = -6;
  const yMax = 6;

  const xScale = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const generateContour = (distance: number, type: DistanceType = distanceType, p: number = minkowskiP) => {
    const nPoints = 100;
    const pathPoints: { x: number; y: number }[] = [];

    for (let i = 0; i <= nPoints; i++) {
      const angle = (i / nPoints) * 2 * Math.PI;
      let x = 0, y = 0;

      if (type === 'euclidean') {
        x = distance * Math.cos(angle);
        y = distance * Math.sin(angle);
      } else if (type === 'standardized') {
        const sigma1 = 2;
        const sigma2 = 1;
        const a = Math.cos(angle) / sigma1;
        const b = Math.sin(angle) / sigma2;
        const r = distance / Math.sqrt(a * a + b * b);
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      } else if (type === 'mahalanobis') {
        const rho = 0.7;
        const sigma1 = 2;
        const sigma2 = 1;
        const theta = Math.atan2(Math.sin(angle), Math.cos(angle));
        const cos2 = Math.cos(theta) * Math.cos(theta);
        const sin2 = Math.sin(theta) * Math.sin(theta);
        const sin2theta = Math.sin(2 * theta);
        
        const a = cos2 / (sigma1 * sigma1) + sin2 / (sigma2 * sigma2) - rho * sin2theta / (sigma1 * sigma2);
        const r = distance / Math.sqrt(Math.max(a, 0.01));
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      } else if (type === 'manhattan') {
        const t = (i / nPoints) * 4;
        if (t < 1) {
          x = distance * t;
          y = distance * (1 - t);
        } else if (t < 2) {
          x = distance * (2 - t);
          y = -distance * (t - 1);
        } else if (t < 3) {
          x = -distance * (t - 2);
          y = -distance * (3 - t);
        } else {
          x = -distance * (4 - t);
          y = distance * (t - 3);
        }
      } else if (type === 'chebyshev') {
        const t = (i / nPoints) * 4;
        if (t < 1) {
          x = distance * t;
          y = distance;
        } else if (t < 2) {
          x = distance;
          y = distance * (2 - t * 2);
        } else if (t < 3) {
          x = distance * (3 - t * 2);
          y = -distance;
        } else {
          x = -distance;
          y = -distance + distance * 2 * (t - 3);
        }
      } else if (type === 'minkowski') {
        const absX = Math.pow(Math.abs(Math.cos(angle)), p);
        const absY = Math.pow(Math.abs(Math.sin(angle)), p);
        const r = distance / Math.pow(absX + absY, 1 / p);
        x = r * Math.cos(angle);
        y = r * Math.sin(angle);
      }

      pathPoints.push({ x, y });
    }

    return pathPoints.map((p, i) => {
      const sx = xScale(p.x);
      const sy = yScale(p.y);
      return i === 0 ? `M ${sx} ${sy}` : `L ${sx} ${sy}`;
    }).join(' ') + ' Z';
  };

  const currentStep = isGuidedMode ? guidedTour[guidedStep] : null;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              距离度量对比
            </h3>
            <p className="text-purple-100 text-sm">
              交互式探索不同距离的几何形状
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{distanceType.toUpperCase()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* 模式切换 */}
        <div className="mb-6 flex gap-3">
          {isGuidedMode ? (
            <motion.button
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={exitGuidedMode}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <span>🚪</span>
              退出引导模式
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGuidedTour}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium shadow-lg flex items-center gap-2"
            >
              <span>🎓</span>
              开始引导教程
            </motion.button>
          )}
        </div>

        {/* 引导模式提示框 */}
        <AnimatePresence>
          {isGuidedMode && currentStep && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 border-2 border-blue-300"
            >
              <div className="flex items-start gap-3">
                <motion.span 
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  💡
                </motion.span>
                <div className="flex-1">
                  <h4 className="font-bold text-blue-800 mb-2">{currentStep.title}</h4>
                  <p className="text-sm text-blue-700 leading-relaxed">{currentStep.description}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="text-xs text-blue-600">
                  步骤 {guidedStep + 1} / {guidedTour.length}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={prevStep}
                    disabled={guidedStep === 0}
                    className="px-3 py-1 bg-white text-blue-700 rounded text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-50"
                  >
                    ← 上一步
                  </button>
                  <button
                    onClick={nextStep}
                    disabled={guidedStep === guidedTour.length - 1}
                    className="px-3 py-1 bg-blue-500 text-white rounded text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600"
                  >
                    下一步 →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 自由探索模式：距离类型选择器 */}
        {!isGuidedMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 grid grid-cols-3 md:grid-cols-6 gap-2"
          >
            {[
              { id: 'euclidean' as const, label: '欧氏', icon: '⭕', color: 'purple' },
              { id: 'standardized' as const, label: '标准化欧氏', icon: '🔵', color: 'blue' },
              { id: 'mahalanobis' as const, label: '马氏', icon: '🟣', color: 'purple' },
              { id: 'manhattan' as const, label: '城市街区', icon: '◆', color: 'orange' },
              { id: 'chebyshev' as const, label: '切比雪夫', icon: '■', color: 'green' },
              { id: 'minkowski' as const, label: '闵氏', icon: '⬟', color: 'pink' },
            ].map(({ id, label, icon }) => (
              <motion.button
                key={id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setDistanceType(id);
                  setAnimateTransition(true);
                  setTimeout(() => setAnimateTransition(false), 600);
                }}
                className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all ${
                  distanceType === id
                    ? 'bg-purple-100 text-purple-700 border-2 border-purple-400 shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span className="text-lg">{icon}</span>
                <span className="text-center">{label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* 参数控制 */}
        {distanceType === 'minkowski' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Minkowski参数 p = {minkowskiP.toFixed(1)}
              </label>
              <motion.div
                animate={{ scale: animateTransition ? [1, 1.2, 1] : 1 }}
                className="text-xs text-purple-600 font-mono bg-purple-50 px-2 py-1 rounded"
              >
                形状变化中...
              </motion.div>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="0.2"
              value={minkowskiP}
              onChange={(e) => setMinkowskiP(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>p=1 (曼哈顿)</span>
              <span>p=2 (欧氏)</span>
              <span>p→∞ (切比雪夫)</span>
            </div>
          </motion.div>
        )}

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showPoints}
              onChange={(e) => setShowPoints(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded"
            />
            显示样本点
          </label>
        </div>

        {/* SVG可视化 */}
        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {distanceType === 'euclidean' && '欧氏距离 - 同心圆'}
              {distanceType === 'standardized' && '标准化欧氏距离 - 正椭圆'}
              {distanceType === 'mahalanobis' && '马氏距离 - 旋转椭圆'}
              {distanceType === 'manhattan' && '城市街区距离 (L₁范数) - 旋转正方形'}
              {distanceType === 'chebyshev' && '切比雪夫距离 (L∞范数) - 正方形'}
              {distanceType === 'minkowski' && `闵氏距离 (Lₚ范数, p=${minkowskiP.toFixed(1)})`}
            </text>

            <line x1={xScale(xMin)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} />
            <line x1={xScale(0)} y1={yScale(yMin)} x2={xScale(0)} y2={yScale(yMax)} stroke="#cbd5e1" strokeWidth={1} />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
              </marker>
            </defs>

            <line x1={xScale(0)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead)" />
            <line x1={xScale(0)} y1={yScale(0)} x2={xScale(0)} y2={yScale(yMax)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead)" />

            <text x={xScale(xMax) - 10} y={yScale(0) + 20} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₁</text>
            <text x={xScale(0) - 10} y={yScale(yMax) + 5} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₂</text>

            {/* 等距线 - 使用AnimatePresence实现变形动画 */}
            <AnimatePresence mode="sync">
              {[1, 2, 3, 4, 5].map(d => (
                <motion.path
                  key={`${distanceType}-${d}`}
                  d={generateContour(d)}
                  fill="none"
                  stroke={hoveredContour === d ? '#8b5cf6' : (d === 5 ? '#8b5cf6' : '#e9d5ff')}
                  strokeWidth={hoveredContour === d ? 3 : (d === 5 ? 2 : 1)}
                  opacity={hoveredContour === d ? 1 : (d === 5 ? 1 : 0.5)}
                  filter={hoveredContour === d ? 'url(#glow)' : undefined}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: hoveredContour === d ? 1 : (d === 5 ? 1 : 0.5) }}
                  exit={{ pathLength: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  onMouseEnter={() => setHoveredContour(d)}
                  onMouseLeave={() => setHoveredContour(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <title>距离 d = {d}</title>
                </motion.path>
              ))}
            </AnimatePresence>

            {/* 原点 */}
            <motion.circle 
              cx={xScale(0)} 
              cy={yScale(0)} 
              r={5} 
              fill="#ef4444" 
              stroke="white" 
              strokeWidth={2}
              animate={{ scale: animateTransition ? [1, 1.3, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <title>查询点 q = (0, 0)</title>
            </motion.circle>
            <text x={xScale(0) + 10} y={yScale(0) - 10} className="text-xs fill-red-600 font-bold">q</text>

            {/* 样本点 */}
            {showPoints && points.map((p, i) => (
              <motion.g 
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <motion.circle 
                  cx={xScale(p.x)} 
                  cy={yScale(p.y)} 
                  r={6} 
                  fill="#3b82f6" 
                  stroke="white" 
                  strokeWidth={2}
                  whileHover={{ r: 8, fill: '#2563eb' }}
                />
                <text x={xScale(p.x) + 12} y={yScale(p.y) + 4} className="text-xs fill-blue-700 font-bold">{p.label}</text>
              </motion.g>
            ))}

            {/* 坐标轴刻度 */}
            {[-6, -4, -2, 2, 4, 6].map(v => (
              <g key={`x${v}`}>
                <line x1={xScale(v)} y1={yScale(0) - 3} x2={xScale(v)} y2={yScale(0) + 3} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(v)} y={yScale(0) + 20} textAnchor="middle" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}

            {[-6, -4, -2, 2, 4, 6].map(v => (
              <g key={`y${v}`}>
                <line x1={xScale(0) - 3} y1={yScale(v)} x2={xScale(0) + 3} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(0) - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}
          </svg>
        </div>

        {/* 公式展示 - 动画淡入淡出 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={distanceType}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 mb-6"
          >
            <h4 className="font-bold text-purple-800 mb-4">📐 当前距离公式与特性</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h5 className="font-semibold text-blue-700 mb-3 text-sm">
                  {distanceType === 'euclidean' ? '欧氏距离' : 
                   distanceType === 'standardized' ? '标准化欧氏距离' : 
                   distanceType === 'mahalanobis' ? '马氏距离' : 
                   distanceType === 'manhattan' ? '城市街区距离' : 
                   distanceType === 'chebyshev' ? '切比雪夫距离' : '闵氏距离'}
                </h5>
                <div className="text-xs text-slate-600 space-y-2">
                  {distanceType === 'euclidean' && (
                    <>
                      <div>• <strong>公式：</strong>d = √[(x₁-q₁)² + (x₂-q₂)²]</div>
                      <div>• <strong>等距线：</strong>同心圆</div>
                      <div>• <strong>应用：</strong>KNN, K-Means聚类</div>
                      <div>• <strong>特点：</strong>L₂范数，最常用距离</div>
                    </>
                  )}
                  {distanceType === 'standardized' && (
                    <>
                      <div>• <strong>公式：</strong>d = √[(x₁-q₁)²/σ₁² + (x₂-q₂)²/σ₂²]</div>
                      <div>• <strong>等距线：</strong>正椭圆（不旋转）</div>
                      <div>• <strong>特点：</strong>考虑标准差，消除量纲影响</div>
                      <div>• <strong>应用：</strong>特征尺度差异大的场景</div>
                    </>
                  )}
                  {distanceType === 'mahalanobis' && (
                    <>
                      <div>• <strong>公式：</strong>d = √[(x-q)ᵀΣ⁻¹(x-q)]</div>
                      <div>• <strong>等距线：</strong>旋转椭圆</div>
                      <div>• <strong>特点：</strong>考虑标准差+相关性</div>
                      <div>• <strong>应用：</strong>离群值检测，多元高斯</div>
                    </>
                  )}
                  {distanceType === 'manhattan' && (
                    <>
                      <div>• <strong>公式：</strong>d = |x₁-q₁| + |x₂-q₂|</div>
                      <div>• <strong>等距线：</strong>旋转45°正方形</div>
                      <div>• <strong>特点：</strong>L₁范数，城市街区路径</div>
                      <div>• <strong>应用：</strong>网格世界路径规划</div>
                    </>
                  )}
                  {distanceType === 'chebyshev' && (
                    <>
                      <div>• <strong>公式：</strong>d = max(|x₁-q₁|, |x₂-q₂|)</div>
                      <div>• <strong>等距线：</strong>正方形（不旋转）</div>
                      <div>• <strong>特点：</strong>L∞范数，国际象棋王走法</div>
                      <div>• <strong>应用：</strong>游戏AI, 棋类算法</div>
                    </>
                  )}
                  {distanceType === 'minkowski' && (
                    <>
                      <div>• <strong>公式：</strong>d = (|x₁-q₁|ᵖ + |x₂-q₂|ᵖ)^(1/p)</div>
                      <div>• <strong>特殊情况：</strong>p=1→曼哈顿, p=2→欧氏, p→∞→切比雪夫</div>
                      <div>• <strong>特点：</strong>Lₚ范数，参数化距离</div>
                      <div>• <strong>应用：</strong>可调节的距离度量</div>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h5 className="font-semibold text-green-700 mb-3 text-sm">交互提示</h5>
                <div className="text-xs text-slate-600 space-y-2">
                  <div>• <strong>鼠标悬停：</strong>等距线高亮显示</div>
                  <div>• <strong>等距线含义：</strong>到原点距离相同的点集合</div>
                  <div>• <strong>对比学习：</strong>切换不同距离观察形状变化</div>
                  <div>• <strong>引导模式：</strong>系统化学习各距离特点</div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 洞察卡片 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200"
        >
          <div className="flex gap-3">
            <motion.span 
              className="text-purple-500 text-xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              💡
            </motion.span>
            <div>
              <div className="font-bold text-purple-800 mb-2">为什么距离如此重要？</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>机器学习核心：</strong>KNN、K-Means、层次聚类等算法都基于距离</div>
                <div>• <strong>相似性度量：</strong>距离越小，样本越相似</div>
                <div>• <strong>特征空间：</strong>不同距离定义不同的特征空间几何结构</div>
                <div>• <strong>优化问题：</strong>很多优化目标本质上是最小化距离</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
