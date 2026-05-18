'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SoftMarginEnhanced() {
  const [C, setC] = useState(1.0);
  const [showDerivation, setShowDerivation] = useState(false);
  const [compareMode, setCompareMode] = useState(false);

  // 线性不可分数据（图13、14）
  const data = [
    // Class 1 (红色)
    { x: -3, y: 4, label: 1, type: 'normal' },
    { x: -2, y: 3.5, label: 1, type: 'normal' },
    { x: -1, y: 4.5, label: 1, type: 'normal' },
    { x: 0, y: 3, label: 1, type: 'normal' },
    { x: 1, y: 4, label: 1, type: 'normal' },
    { x: 2, y: 3.5, label: 1, type: 'normal' },
    { x: -1, y: 2, label: 1, type: 'margin' }, // 在间隔内
    { x: 0.5, y: 0.5, label: 1, type: 'misclassified' }, // 误分类
    
    // Class 2 (蓝色)
    { x: -4, y: -1, label: -1, type: 'normal' },
    { x: -3, y: -2, label: -1, type: 'normal' },
    { x: -2, y: -1.5, label: -1, type: 'normal' },
    { x: -1, y: -3, label: -1, type: 'normal' },
    { x: 0, y: -2, label: -1, type: 'normal' },
    { x: 1, y: -3.5, label: -1, type: 'normal' },
    { x: 2, y: -2, label: -1, type: 'normal' },
    { x: 1, y: 0, label: -1, type: 'margin' }, // 在间隔内
  ];

  // 决策边界参数（根据C调整）
  const getDecisionBoundary = (cValue: number) => {
    // C越大，边界越接近硬间隔
    const wNorm = 1 + (2 - cValue) * 0.1;
    return {
      w1: 0.5,
      w2: 0.5,
      b: 0,
      wNorm: wNorm,
    };
  };

  const db = getDecisionBoundary(C);
  
  // SVG坐标转换
  const toSVG = (x: number, y: number, width: number = 500, height: number = 500) => {
    const scale = 40;
    const centerX = width / 2;
    const centerY = height / 2;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale,
    };
  };

  // 计算松弛变量
  const calculateSlack = (point: { x: number; y: number; label: number }) => {
    const fValue = db.w1 * point.x + db.w2 * point.y + db.b;
    const distance = fValue / db.wNorm;
    const slack = 1 - point.label * distance;
    return Math.max(0, slack);
  };

  // 获取线的点
  const getLinePoints = (offset: number = 0, width: number = 500) => {
    const x1 = -6;
    const x2 = 6;
    const y1 = -(db.w1 * x1 + db.b + offset * db.wNorm) / db.w2;
    const y2 = -(db.w1 * x2 + db.b + offset * db.wNorm) / db.w2;
    return { x1, y1, x2, y2 };
  };

  // 公式推导步骤（47-52）
  const derivationSteps = [
    {
      num: '(47)',
      title: '松弛变量引入',
      formula: '(w·x + b)y ≥ 1 - ξ',
      description: '引入松弛变量ξ，允许部分数据点侵入间隔，(19)被改造为此形式',
    },
    {
      num: '(48)',
      title: '正类约束（y=+1）',
      formula: '(w·x + b) ≥ 1 - ξ',
      description: '对于正类样本，决策函数值至少为1-ξ',
    },
    {
      num: '(49)',
      title: '负类约束（y=-1）',
      formula: '(w·x + b) ≤ -1 + ξ',
      description: '对于负类样本，决策函数值最多为-1+ξ',
    },
    {
      num: '(50)',
      title: '点到边界距离',
      formula: 'dᵢ = ξᵢ / ||w||',
      description: '松弛变量ξᵢ决定了点x^(i)到间隔边界的距离',
    },
    {
      num: '(51)',
      title: '软间隔优化问题',
      formula: 'arg min_{w,b,ξ} (w·w)/2 + C∑ξᵢ\nsubject to:\n  y^(i)(x^(i)^T w + b) ≥ 1 - ξᵢ\n  ξᵢ ≥ 0',
      description: '在(23)基础上引入惩罚因子C，构造软间隔SVM优化问题',
    },
    {
      num: '(52)',
      title: '等价形式',
      formula: 'arg min_{w,b} (w·w)/2 + C∑ξᵢ²\nsubject to:\n  y^(i)(w·x^(i) + b) ≥ 1 - ξᵢ\n  ξᵢ ≥ 0',
      description: '也可以使用L2范数的松弛变量惩罚项',
    },
  ];

  // 渲染单个子图
  const renderSubplot = (cValue: number, width: number = 250, height: number = 250) => {
    const localDb = getDecisionBoundary(cValue);
    const decision = getLinePoints(0, width);
    const upper = getLinePoints(1, width);
    const lower = getLinePoints(-1, width);

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="bg-white rounded-lg">
        {/* 网格 */}
        <defs>
          <pattern id={`grid-${cValue}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={width} height={height} fill={`url(#grid-${cValue})`} />

        {/* 坐标轴 */}
        <line x1={width/2} y1="0" x2={width/2} y2={height} stroke="#cbd5e1" strokeWidth="1" />
        <line x1="0" y1={height/2} x2={width} y2={height/2} stroke="#cbd5e1" strokeWidth="1" />

        {/* 分类区域渐变 */}
        <defs>
          <linearGradient id={`grad-red-${cValue}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#fecaca', stopOpacity: 0.3}} />
            <stop offset="100%" style={{stopColor: '#fca5a5', stopOpacity: 0.2}} />
          </linearGradient>
          <linearGradient id={`grad-blue-${cValue}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" style={{stopColor: '#bfdbfe', stopOpacity: 0.3}} />
            <stop offset="100%" style={{stopColor: '#93c5fd', stopOpacity: 0.2}} />
          </linearGradient>
        </defs>

        <path
          d={`
            M ${toSVG(decision.x1, decision.y1, width, height).x} ${toSVG(decision.x1, decision.y1, width, height).y}
            L ${toSVG(decision.x2, decision.y2, width, height).x} ${toSVG(decision.x2, decision.y2, width, height).y}
            L ${toSVG(decision.x2, 6, width, height).x} ${toSVG(decision.x2, 6, width, height).y}
            L ${toSVG(decision.x1, 6, width, height).x} ${toSVG(decision.x1, 6, width, height).y}
            Z
          `}
          fill={`url(#grad-red-${cValue})`}
        />
        <path
          d={`
            M ${toSVG(decision.x1, decision.y1, width, height).x} ${toSVG(decision.x1, decision.y1, width, height).y}
            L ${toSVG(decision.x2, decision.y2, width, height).x} ${toSVG(decision.x2, decision.y2, width, height).y}
            L ${toSVG(decision.x2, -6, width, height).x} ${toSVG(decision.x2, -6, width, height).y}
            L ${toSVG(decision.x1, -6, width, height).x} ${toSVG(decision.x1, -6, width, height).y}
            Z
          `}
          fill={`url(#grad-blue-${cValue})`}
        />

        {/* 间隔边界 */}
        <line
          {...toSVG(upper.x1, upper.y1, width, height)}
          {...toSVG(upper.x2, upper.y2, width, height)}
          stroke="#000000"
          strokeWidth="1.5"
          strokeDasharray="4,4"
        />
        <line
          {...toSVG(lower.x1, lower.y1, width, height)}
          {...toSVG(lower.x2, lower.y2, width, height)}
          stroke="#000000"
          strokeWidth="1.5"
          strokeDasharray="4,4"
        />

        {/* 决策边界 */}
        <line
          {...toSVG(decision.x1, decision.y1, width, height)}
          {...toSVG(decision.x2, decision.y2, width, height)}
          stroke="#1e40af"
          strokeWidth="2.5"
        />

        {/* 数据点 */}
        {data.map((point, idx) => {
          const svg = toSVG(point.x, point.y, width, height);
          const slack = calculateSlack(point);
          const isSupport = Math.abs(slack - 0) < 0.1 || slack > 0.01;
          
          return (
            <g key={idx}>
              {/* 松弛变量线（只在特定点显示） */}
              {slack > 0.01 && point.type !== 'normal' && (
                <line
                  x1={svg.x}
                  y1={svg.y}
                  x2={svg.x}
                  y2={svg.y - slack * localDb.wNorm * 20}
                  stroke="#f59e0b"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              )}
              
              <circle
                cx={svg.x}
                cy={svg.y}
                r={point.type === 'misclassified' ? 5 : 4}
                fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                stroke={point.type === 'misclassified' ? '#fbbf24' : isSupport ? '#1e293b' : 'white'}
                strokeWidth={point.type === 'misclassified' ? 2 : isSupport ? 2 : 1}
              />
              
              {point.type === 'misclassified' && (
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="7"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  const totalSlack = data.reduce((sum, point) => sum + calculateSlack(point), 0);
  const penalty = C * totalSlack;

  return (
    <div className="space-y-6">
      {/* 图13：硬间隔vs软间隔对比 */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border-2 border-orange-200">
        <h5 className="text-md font-bold text-orange-900 mb-3">📊 图13：比较硬间隔和软间隔</h5>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-slate-900 mb-2">(a) 硬间隔（线性可分）</div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 所有数据点严格在间隔外</div>
              <div>• 约束：y(w^T x + b) ≥ 1</div>
              <div>• 仅适用于线性可分数据</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-slate-900 mb-2">(b) 软间隔（线性不可分）</div>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 允许部分点侵入间隔</div>
              <div>• 约束：y(w^T x + b) ≥ 1 - ξ</div>
              <div>• 处理线性不可分数据</div>
            </div>
          </div>
        </div>
      </div>

      {/* 惩罚因子C调节 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <h5 className="text-md font-bold text-slate-800 mb-4">⚙️ 惩罚因子C调节</h5>
        
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">
              C = {C.toFixed(2)}
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setCompareMode(!compareMode)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  compareMode ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {compareMode ? '单图模式' : '对比模式'}
              </button>
            </div>
          </div>
          <input
            type="range"
            min="0.01"
            max="1"
            step="0.01"
            value={C}
            onChange={(e) => setC(parseFloat(e.target.value))}
            className="w-full"
            disabled={compareMode}
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>C→0 (宽松)</span>
            <span>C→∞ (严格)</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="font-semibold text-blue-900 mb-1">松弛变量总和</div>
            <div className="font-mono text-slate-800">Σξᵢ = {totalSlack.toFixed(3)}</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-3">
            <div className="font-semibold text-orange-900 mb-1">惩罚项</div>
            <div className="font-mono text-slate-800">C·Σξᵢ = {penalty.toFixed(3)}</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">误分类点</div>
            <div className="text-slate-800">
              {data.filter(p => p.type === 'misclassified').length} 个
            </div>
          </div>
        </div>
      </div>

      {/* 图14或图15：根据模式切换 */}
      {!compareMode ? (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
          <h5 className="text-lg font-bold text-indigo-900 mb-4">图14：软间隔中松弛变量作用</h5>
          <div className="bg-white rounded-lg p-4">
            {renderSubplot(C, 600, 600)}
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">ξ = 0</div>
              <div className="text-slate-700">
                正确分类且位于间隔外或正好在间隔边界上
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">0 {'<'} ξ {'<'} 1</div>
              <div className="text-slate-700">
                样本位于软间隔范围之内，但仍然在错误的分类区域内（黄色线标注）
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-indigo-900 mb-1">ξ ≥ 1</div>
              <div className="text-slate-700">
                样本在错误分类区域内，黄色圈标注误分类点
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
          <h5 className="text-lg font-bold text-purple-900 mb-4">图15：惩罚因子C对软间隔宽度和决策边界影响</h5>
          <div className="grid grid-cols-2 gap-4">
            {[1, 0.1, 0.05, 0.01].map((cValue) => (
              <div key={cValue} className="bg-white rounded-lg p-3">
                <div className="font-semibold text-purple-900 mb-2 text-center">
                  ({['a', 'b', 'c', 'd'][[1, 0.1, 0.05, 0.01].indexOf(cValue)]}) C = {cValue}
                </div>
                {renderSubplot(cValue)}
                <div className="text-xs text-slate-600 mt-2 text-center">
                  {cValue === 1 ? '接近硬间隔' : 
                   cValue === 0.1 ? '适度宽松' :
                   cValue === 0.05 ? '较宽松' : '非常宽松'}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-700">
            <strong>关键发现：</strong>
            <div className="space-y-1 mt-2 text-xs">
              <div>• C越大，决策边界越严格，接近硬间隔（图a）</div>
              <div>• C越小，决策边界越宽松，间隔更宽（图d）</div>
              <div>• 支持向量数量随C减小而增加</div>
              <div>• C控制了间隔最大化和误分类惩罚的权衡</div>
            </div>
          </div>
        </div>
      )}

      {/* 公式推导 */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-md font-bold text-indigo-900">📐 软间隔公式推导（公式47-52）</h5>
          <button
            onClick={() => setShowDerivation(!showDerivation)}
            className="text-sm px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
          >
            {showDerivation ? '收起' : '展开'}推导过程
          </button>
        </div>

        <AnimatePresence>
          {showDerivation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="grid md:grid-cols-2 gap-3 text-xs"
            >
              {derivationSteps.map((step, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-indigo-900">{step.title}</span>
                    <span className="text-slate-500 font-mono text-xs">{step.num}</span>
                  </div>
                  <div className="font-mono text-xs bg-indigo-50 rounded p-2 mb-1 whitespace-pre-line">
                    {step.formula}
                  </div>
                  <div className="text-slate-600">{step.description}</div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 核心概念总结 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">💡 软间隔核心洞察</h5>
        <div className="grid md:grid-cols-2 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">为什么需要软间隔？</div>
            <div className="text-slate-700 space-y-1">
              <div>• 硬间隔只适用于线性可分数据</div>
              <div>• 现实数据常有噪声和异常值</div>
              <div>• 软间隔允许部分误分类，提升鲁棒性</div>
              <div>• 通过C平衡间隔和误分类</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">C的选择策略</div>
            <div className="text-slate-700 space-y-1">
              <div>• C大：低偏差，高方差（可能过拟合）</div>
              <div>• C小：高偏差，低方差（可能欠拟合）</div>
              <div>• 使用交叉验证选择最优C</div>
              <div>• 网格搜索：C ∈ {`{0.01, 0.1, 1, 10, 100}`}</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">松弛变量的意义</div>
            <div className="text-slate-700 space-y-1">
              <div>• ξᵢ衡量样本违反间隔约束的程度</div>
              <div>• ξᵢ/||w||是点到间隔边界的距离</div>
              <div>• Σξᵢ是总的"错误量"</div>
              <div>• C·Σξᵢ是误分类的惩罚</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">优化目标平衡</div>
            <div className="text-slate-700 space-y-1">
              <div>• 第一项：min ½||w||² → 最大化间隔</div>
              <div>• 第二项：C·Σξᵢ → 最小化误分类</div>
              <div>• C是两个目标的权衡参数</div>
              <div>• 仍然是凸优化问题，全局最优解</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
