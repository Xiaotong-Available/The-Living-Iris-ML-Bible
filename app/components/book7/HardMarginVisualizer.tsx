'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HardMarginVisualizer() {
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(1);
  const [b, setB] = useState(-2);
  const [showDistance, setShowDistance] = useState(false);
  const [showContours, setShowContours] = useState(false);
  const [derivationStep, setDerivationStep] = useState(0);
  const [highlightedPoint, setHighlightedPoint] = useState<string | null>(null);

  const wNorm = Math.sqrt(w1 * w1 + w2 * w2);
  const marginWidth = 2 / wNorm;

  const class1Data = [
    { x: 1, y: 3, label: 1 },
    { x: 1.5, y: 2.5, label: 1 },
    { x: 2, y: 3.5, label: 1 },
    { x: 0.5, y: 2.8, label: 1 },
  ];

  const class2Data = [
    { x: 3, y: 1, label: -1 },
    { x: 3.5, y: 1.5, label: -1 },
    { x: 4, y: 0.8, label: -1 },
    { x: 3.2, y: 0.5, label: -1 },
  ];

  const allData = [...class1Data, ...class2Data];

  const supportVectors = allData.filter(point => {
    const distance = Math.abs(w1 * point.x + w2 * point.y + b) / wNorm;
    return Math.abs(distance - 1) < 0.15;
  });

  // 定义关键点A、B、C（对应图8）
  const keyPoints = [
    { id: 'A', x: 1.5, y: 2.5, label: 1, name: 'A' },
    { id: 'B', x: 3.5, y: 1.5, label: -1, name: 'B' },
    { id: 'C', x: 0.5, y: 2.8, label: 1, name: 'C' },
  ];

  const toSVG = (x: number, y: number) => {
    const scale = 80;
    return {
      x: 50 + x * scale,
      y: 450 - 50 - y * scale
    };
  };

  const getLinePoints = (offset: number = 0) => {
    const x1 = 0;
    const x2 = 5;
    const y1 = -(w1 * x1 + b + offset * wNorm) / w2;
    const y2 = -(w1 * x2 + b + offset * wNorm) / w2;
    return { x1, y1, x2, y2 };
  };

  const decisionLine = getLinePoints(0);
  const upperMargin = getLinePoints(1);
  const lowerMargin = getLinePoints(-1);

  const checkClassification = () => {
    let correct = 0;
    allData.forEach(point => {
      const predicted = w1 * point.x + w2 * point.y + b > 0 ? 1 : -1;
      if (predicted === point.label) correct++;
    });
    return { correct, total: allData.length };
  };

  const classification = checkClassification();

  // 公式推导步骤
  const derivationSteps = [
    {
      title: '步骤1：决策边界定义',
      formula: 'f(x) = w^T x + b = 0',
      description: 'w为法向量（梯度方向），b为截距，超平面分离两类数据',
      visual: 'decision-boundary'
    },
    {
      title: '步骤2：分类规则',
      formula: 'f(x) > 0 → 预测 y = +1\nf(x) < 0 → 预测 y = -1',
      description: '决策边界上方的点预测为+1，下方预测为-1',
      visual: 'classification'
    },
    {
      title: '步骤3：点到超平面距离',
      formula: 'd = |w^T q + b| / ||w||',
      description: '支持向量q到决策边界的有向距离，||w||为w的范数',
      visual: 'distance'
    },
    {
      title: '步骤4：支持向量条件',
      formula: 'w^T x + b = +h  (y = +1)\nw^T x + b = -h  (y = -1)',
      description: '间隔边界距离决策边界为h，支持向量恰好在间隔边界上',
      visual: 'support-vectors'
    },
    {
      title: '步骤5：统一表达式',
      formula: '(w^T x + b)y / (||w||h) ≥ 1',
      description: '将两个间隔边界统一为一个不等式约束',
      visual: 'unified'
    },
    {
      title: '步骤6：归一化（令||w||h = 1）',
      formula: '(w^T x + b)y ≥ 1',
      description: '通过归一化简化约束条件',
      visual: 'normalized'
    },
    {
      title: '步骤7：间隔宽度',
      formula: '2h = 2 / ||w||',
      description: 'Margin宽度等于2/||w||，最大化间隔等价于最小化||w||',
      visual: 'margin-width'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <h5 className="text-md font-bold text-slate-800 mb-4">调节决策边界参数</h5>
        
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              w₁: {w1.toFixed(2)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={w1}
              onChange={(e) => setW1(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              w₂: {w2.toFixed(2)}
            </label>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={w2}
              onChange={(e) => setW2(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              b: {b.toFixed(2)}
            </label>
            <input
              type="range"
              min="-5"
              max="1"
              step="0.1"
              value={b}
              onChange={(e) => setB(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="font-semibold text-blue-900 mb-1">决策边界方程</div>
            <div className="font-mono text-slate-800">
              {w1.toFixed(2)}x₁ + {w2.toFixed(2)}x₂ + {b.toFixed(2)} = 0
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-1">间隔宽度</div>
            <div className="font-mono text-slate-800">
              2/||w|| = {marginWidth.toFixed(3)}
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">支持向量</div>
            <div className="text-slate-800">
              {supportVectors.length} 个数据点
            </div>
          </div>
          <div className={`rounded-lg p-3 ${classification.correct === classification.total ? 'bg-green-50' : 'bg-orange-50'}`}>
            <div className={`font-semibold mb-1 ${classification.correct === classification.total ? 'text-green-900' : 'text-orange-900'}`}>
              分类准确度
            </div>
            <div className="text-slate-800">
              {classification.correct}/{classification.total} ({((classification.correct/classification.total)*100).toFixed(0)}%)
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showDistance}
              onChange={(e) => setShowDistance(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示点到边界距离</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showContours}
              onChange={(e) => setShowContours(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示等高线</span>
          </label>
        </div>
      </div>

      {/* 公式推导步骤 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <h5 className="text-md font-bold text-indigo-900 mb-3">📖 公式推导步骤（对应原文图6-8）</h5>
        
        <div className="flex gap-2 mb-4 flex-wrap">
          {derivationSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setDerivationStep(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                derivationStep === idx
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-indigo-600 hover:bg-indigo-100'
              }`}
            >
              步骤 {idx + 1}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={derivationStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-lg p-4"
          >
            <div className="font-bold text-indigo-900 mb-2">{derivationSteps[derivationStep].title}</div>
            <div className="font-mono text-sm bg-indigo-50 rounded p-3 mb-2 whitespace-pre-line">
              {derivationSteps[derivationStep].formula}
            </div>
            <div className="text-sm text-slate-700">{derivationSteps[derivationStep].description}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200"
        key={`${w1}-${w2}-${b}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h5 className="text-lg font-bold text-blue-900 mb-4">硬间隔SVM可视化（图6、图8）</h5>
        
        <svg width="500" height="450" viewBox="0 0 500 450" className="bg-white rounded-lg">
          <defs>
            <marker id="w-arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
            </marker>
          </defs>

          {/* 坐标轴 */}
          <line x1="50" y1="400" x2="450" y2="400" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="50" y1="50" x2="50" y2="400" stroke="#cbd5e1" strokeWidth="2" />
          <text x="460" y="405" fontSize="12" fill="#64748b">x₁</text>
          <text x="55" y="40" fontSize="12" fill="#64748b">x₂</text>

          {/* 等高线（图7）- 展示f(x) = w^T x + b的不同值 */}
          {showContours && Math.abs(w2) > 0.01 && (
            <g opacity="0.3">
              {[-2, -1.5, -0.5, 0.5, 1.5, 2].map((offset) => {
                const line = getLinePoints(offset);
                const color = offset > 0 ? '#ef4444' : offset < 0 ? '#3b82f6' : '#10b981';
                return (
                  <line
                    key={offset}
                    {...toSVG(line.x1, line.y1)}
                    {...toSVG(line.x2, line.y2)}
                    stroke={color}
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                );
              })}
            </g>
          )}

          {/* 间隔区域（半透明） */}
          {Math.abs(w2) > 0.01 && (
            <path
              d={`
                M ${toSVG(upperMargin.x1, upperMargin.y1).x} ${toSVG(upperMargin.x1, upperMargin.y1).y}
                L ${toSVG(upperMargin.x2, upperMargin.y2).x} ${toSVG(upperMargin.x2, upperMargin.y2).y}
                L ${toSVG(lowerMargin.x2, lowerMargin.y2).x} ${toSVG(lowerMargin.x2, lowerMargin.y2).y}
                L ${toSVG(lowerMargin.x1, lowerMargin.y1).x} ${toSVG(lowerMargin.x1, lowerMargin.y1).y}
                Z
              `}
              fill="#fde68a"
              opacity="0.2"
            />
          )}

          {/* 上边界 */}
          {Math.abs(w2) > 0.01 && (
            <line
              {...toSVG(upperMargin.x1, upperMargin.y1)}
              {...toSVG(upperMargin.x2, upperMargin.y2)}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          )}

          {/* 下边界 */}
          {Math.abs(w2) > 0.01 && (
            <line
              {...toSVG(lowerMargin.x1, lowerMargin.y1)}
              {...toSVG(lowerMargin.x2, lowerMargin.y2)}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          )}

          {/* 决策边界 */}
          {Math.abs(w2) > 0.01 && (
            <line
              {...toSVG(decisionLine.x1, decisionLine.y1)}
              {...toSVG(decisionLine.x2, decisionLine.y2)}
              stroke="#10b981"
              strokeWidth="3"
            />
          )}

          {/* 梯度向量w（法向量） */}
          {Math.abs(w2) > 0.01 && (
            <>
              <line
                x1={250}
                y1={225}
                x2={250 + w1 * 60}
                y2={225 - w2 * 60}
                stroke="#8b5cf6"
                strokeWidth="3"
                markerEnd="url(#w-arrow)"
              />
              <text x={250 + w1 * 65} y={225 - w2 * 65} fontSize="14" fill="#8b5cf6" fontWeight="bold">w</text>
              <rect x={250 + w1 * 35 - 30} y={225 - w2 * 35 - 25} width="60" height="20" fill="white" opacity="0.9" rx="4" />
              <text x={250 + w1 * 35} y={225 - w2 * 35 - 10} fontSize="10" fill="#8b5cf6" textAnchor="middle">Gradient</text>
            </>
          )}

          {/* 间隔宽度标注（Margin） */}
          {Math.abs(w2) > 0.01 && (
            <>
              {/* 垂直于决策边界的距离线 */}
              <line
                x1={250 - w1 * 30}
                y1={225 + w2 * 30}
                x2={250 + w1 * 30}
                y2={225 - w2 * 30}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="3,3"
              />
              <text
                x={250}
                y={225 + 40}
                fontSize="12"
                fill="#f59e0b"
                fontWeight="bold"
                textAnchor="middle"
              >
                Margin = 2/||w|| = {marginWidth.toFixed(2)}
              </text>
            </>
          )}

          {/* 关键点A、B、C（对应图8） */}
          {keyPoints.map((point) => {
            const svg = toSVG(point.x, point.y);
            const distance = Math.abs(w1 * point.x + w2 * point.y + b) / wNorm;
            const fValue = w1 * point.x + w2 * point.y + b;
            const isHighlighted = highlightedPoint === point.id;
            
            return (
              <g
                key={point.id}
                onMouseEnter={() => setHighlightedPoint(point.id)}
                onMouseLeave={() => setHighlightedPoint(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* 距离线 */}
                {(showDistance || isHighlighted) && Math.abs(w2) > 0.01 && (
                  <>
                    <line
                      x1={svg.x}
                      y1={svg.y}
                      x2={svg.x - (fValue / wNorm) * (w1 / wNorm) * 80}
                      y2={svg.y + (fValue / wNorm) * (w2 / wNorm) * 80}
                      stroke="#64748b"
                      strokeWidth="1.5"
                      strokeDasharray="2,2"
                    />
                  </>
                )}
                {(showDistance || isHighlighted) && (
                  <text x={svg.x + 15} y={svg.y - 15} fontSize="11" fill="#1e293b" fontWeight="bold">
                    d={distance.toFixed(2)}
                  </text>
                )}
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r={isHighlighted ? 12 : 10}
                  fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                  stroke="#1e293b"
                  strokeWidth="3"
                />
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="16"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <text
                  x={svg.x}
                  y={svg.y + 30}
                  fontSize="13"
                  fill="#1e293b"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {point.name}
                </text>
                {isHighlighted && (
                  <text
                    x={svg.x}
                    y={svg.y + 45}
                    fontSize="10"
                    fill="#64748b"
                    textAnchor="middle"
                  >
                    f(x)={fValue.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}

          {/* 其他数据点 */}
          {class1Data.map((point, idx) => {
            if (keyPoints.some(kp => kp.x === point.x && kp.y === point.y)) return null;
            const svg = toSVG(point.x, point.y);
            const isSupport = supportVectors.some(sv => sv.x === point.x && sv.y === point.y);
            const distance = Math.abs(w1 * point.x + w2 * point.y + b) / wNorm;
            
            return (
              <g key={`c1-${idx}`}>
                {showDistance && (
                  <text x={svg.x + 15} y={svg.y - 15} fontSize="10" fill="#64748b">
                    d={distance.toFixed(2)}
                  </text>
                )}
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r={isSupport ? 10 : 8}
                  fill="#ef4444"
                  stroke={isSupport ? '#1e293b' : 'white'}
                  strokeWidth={isSupport ? 3 : 2}
                />
                {isSupport && (
                  <circle
                    cx={svg.x}
                    cy={svg.y}
                    r="14"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                )}
              </g>
            );
          })}

          {class2Data.map((point, idx) => {
            if (keyPoints.some(kp => kp.x === point.x && kp.y === point.y)) return null;
            const svg = toSVG(point.x, point.y);
            const isSupport = supportVectors.some(sv => sv.x === point.x && sv.y === point.y);
            const distance = Math.abs(w1 * point.x + w2 * point.y + b) / wNorm;
            
            return (
              <g key={`c2-${idx}`}>
                {showDistance && (
                  <text x={svg.x + 15} y={svg.y + 5} fontSize="10" fill="#64748b">
                    d={distance.toFixed(2)}
                  </text>
                )}
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r={isSupport ? 10 : 8}
                  fill="#3b82f6"
                  stroke={isSupport ? '#1e293b' : 'white'}
                  strokeWidth={isSupport ? 3 : 2}
                />
                {isSupport && (
                  <circle
                    cx={svg.x}
                    cy={svg.y}
                    r="14"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                )}
              </g>
            );
          })}          

          {/* 图例 */}
          <g transform="translate(340, 25)">
            <rect width="145" height="135" fill="white" rx="8" opacity="0.95" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="15" cy="20" r="6" fill="#ef4444" stroke="#1e293b" strokeWidth="2" />
            <text x="30" y="25" fontSize="11" fill="#1e293b">Class 1 (y=+1)</text>
            <circle cx="15" cy="45" r="6" fill="#3b82f6" stroke="#1e293b" strokeWidth="2" />
            <text x="30" y="50" fontSize="11" fill="#1e293b">Class 2 (y=-1)</text>
            <line x1="10" y1="70" x2="25" y2="70" stroke="#10b981" strokeWidth="3" />
            <text x="30" y="75" fontSize="11" fill="#1e293b">决策边界</text>
            <line x1="10" y1="95" x2="25" y2="95" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />
            <text x="30" y="100" fontSize="11" fill="#1e293b">间隔边界</text>
            <circle cx="15" cy="120" r="8" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="2,2" />
            <text x="30" y="125" fontSize="11" fill="#1e293b">支持向量</text>
          </g>
        </svg>
      </motion.div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">📐 硬间隔核心概念</h5>
        <div className="grid md:grid-cols-2 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">决策边界方程</div>
            <div className="text-slate-700 space-y-1">
              <div>• f(x) = wᵀx + b = 0</div>
              <div>• w为法向量（紫色箭头）</div>
              <div>• b为截距</div>
              <div>• 超平面分离两类数据</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">间隔宽度公式</div>
            <div className="text-slate-700 space-y-1">
              <div>• 间隔 = 2/||w||</div>
              <div>• ||w|| = √(w₁² + w₂²)</div>
              <div>• 最大化间隔 → 最小化||w||</div>
              <div>• 黄色区域为间隔</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">支持向量条件</div>
            <div className="text-slate-700 space-y-1">
              <div>• y(wᵀx + b) = 1</div>
              <div>• 恰好在间隔边界上</div>
              <div>• 用黑圈标注</div>
              <div>• 决定决策边界位置</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">点到超平面距离</div>
            <div className="text-slate-700 space-y-1">
              <div>• d = |wᵀx + b| / ||w||</div>
              <div>• 支持向量：d = 1/||w||</div>
              <div>• 其他点：d ≥ 1/||w||</div>
              <div>• 勾选复选框显示距离</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
