'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BinaryClassificationDemo() {
  const [showDerivation, setShowDerivation] = useState(false);
  const [removePointA, setRemovePointA] = useState(false);
  const [testPoint, setTestPoint] = useState({ x: 4, y: 4 });
  const [showTestPoint, setShowTestPoint] = useState(false);

  // 图10的20个样本数据
  const class1Data = [
    { x: 0, y: 4, id: 1 },
    { x: 1, y: 3.5, id: 2 },
    { x: 1.5, y: 3, id: 3 },
    { x: 2, y: 2.5, id: 4 },
    { x: 3, y: 3.5, id: 5 },
    { x: 3, y: 0.5, id: 6 },
    { x: 4, y: 3, id: 7 },
    { x: 4.5, y: 4.5, id: 8 },
    { x: 5, y: 0, id: 9 },
    { x: 5, y: 4, id: 10 },
  ];

  const class2Data = [
    { x: -4, y: -4, id: 11 },
    { x: -4, y: 0, id: 12 },
    { x: -3.5, y: -1, id: 13 },
    { x: -3, y: -4, id: 14 },
    { x: -2, y: 0, id: 15 },
    { x: -2, y: -2.5, id: 16 },
    { x: -1, y: -1.5, id: 17 },
    { x: -0.5, y: -3, id: 18 },
    { x: 0, y: -1, id: 19 },
    { x: 1, y: -2, id: 20 },
  ];

  // 三个支持向量（图11中标注的A、B、C）
  const supportVectorsOriginal = [
    { x: 0, y: 2, label: 1, name: 'A', id: 'A' },
    { x: 2, y: 0, label: 1, name: 'B', id: 'B' },
    { x: -1, y: -1, label: -1, name: 'C', id: 'C' },
  ];

  // 如果移除A点，支持向量变化
  const supportVectorsWithoutA = [
    { x: 2, y: 0, label: 1, name: 'B', id: 'B' },
    { x: -1, y: -1, label: -1, name: 'C', id: 'C' },
    { x: -2, y: -2.5, label: -1, name: 'D', id: 'D' },
  ];

  const supportVectors = removePointA ? supportVectorsWithoutA : supportVectorsOriginal;

  // 决策边界参数（原始：x1/2 + x2/2 = 0）
  const decisionBoundary = removePointA
    ? { w1: 0.4, w2: 0.6, b: -0.2 } // 删除A后的近似边界
    : { w1: 0.5, w2: 0.5, b: 0 }; // 原始边界 x2 = -x1

  // SVG坐标转换
  const toSVG = (x: number, y: number) => {
    const scale = 40;
    return {
      x: 300 + x * scale,
      y: 300 - y * scale,
    };
  };

  // 获取决策边界和间隔线的点
  const getLinePoints = (offset: number = 0) => {
    const { w1, w2, b } = decisionBoundary;
    const wNorm = Math.sqrt(w1 * w1 + w2 * w2);
    const x1 = -6;
    const x2 = 6;
    const y1 = -(w1 * x1 + b + offset * wNorm) / w2;
    const y2 = -(w1 * x2 + b + offset * wNorm) / w2;
    return { x1, y1, x2, y2 };
  };

  const decision = getLinePoints(0);
  const upperMargin = getLinePoints(1);
  const lowerMargin = getLinePoints(-1);

  // 分类函数
  const classify = (x: number, y: number) => {
    const { w1, w2, b } = decisionBoundary;
    const result = w1 * x + w2 * y + b;
    return result > 0 ? 1 : result < 0 ? -1 : 0;
  };

  const testClassification = classify(testPoint.x, testPoint.y);

  // 推导步骤（公式36-43）
  const derivationSteps = [
    {
      num: '(36)',
      title: '决策边界（D=2）',
      formula: 'w₁x₁ + w₂x₂ + b = 0',
      description: '对于二维数据，决策边界是一条直线',
    },
    {
      num: '(37)',
      title: '用x₂表示x₁',
      formula: 'x₂ = -(w₁/w₂)x₁ - b/w₂',
      description: '当w₂≠0时，可以将x₂表示为x₁的一次函数',
    },
    {
      num: '(38)',
      title: '硬间隔上边界',
      formula: 'w₁x₁ + w₂x₂ + b = 1  ⟹  x₂ = -(w₁/w₂)x₁ - (b-1)/w₂',
      description: '根据(20)，硬间隔上边界为y=1的点集',
    },
    {
      num: '(39)',
      title: '硬间隔下边界',
      formula: 'w₁x₁ + w₂x₂ + b = -1  ⟹  x₂ = -(w₁/w₂)x₁ - (b+1)/w₂',
      description: '硬间隔下边界为y=-1的点集',
    },
    {
      num: '(40)',
      title: '本例决策边界',
      formula: 'x₁/2 + x₂/2 = 0  ⟹  x₁ + x₂ = 0  ⟹  x₂ = -x₁',
      description: '图11中深蓝色直线，w=(1/2, 1/2), b=0',
    },
    {
      num: '(41)',
      title: '分类决策函数',
      formula: 'p(x₁, x₂) = sign(x₁ + x₂)',
      description: '对于新样本点，计算x₁+x₂的符号即可分类',
    },
    {
      num: '(42)',
      title: '间隔上边界',
      formula: 'x₁/2 + x₂/2 = 1  ⟹  x₂ = -x₁ + 2',
      description: '对应A点(0, 2)满足此方程',
    },
    {
      num: '(43)',
      title: '间隔下边界',
      formula: 'x₁/2 + x₂/2 = -1  ⟹  x₂ = -x₁ - 2',
      description: '对应C点(-1, -1)满足此方程',
    },
  ];

  // 测试点示例
  const testExamples = [
    { x: 4, y: 4, expected: 1, desc: '(4, 4)' },
    { x: -2, y: -3, expected: -1, desc: '(-2, -3)' },
    { x: 3, y: -3, expected: 0, desc: '(3, -3)' },
  ];

  return (
    <div className="space-y-6">
      {/* 数据集说明 */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border-2 border-orange-200">
        <h5 className="text-md font-bold text-orange-900 mb-3">📊 实例：20个样本数据分类（图10）</h5>
        <div className="text-sm text-orange-800 space-y-1">
          <div>• <strong>Class 1 (y=+1)：</strong>10个红色样本点</div>
          <div>• <strong>Class 2 (y=-1)：</strong>10个蓝色样本点</div>
          <div>• <strong>目标：</strong>找到最优决策边界和支持向量</div>
          <div>• <strong>维度：</strong>D = 2（二维特征空间）</div>
        </div>
      </div>

      {/* 主可视化区域 */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-lg font-bold text-blue-900">
            {removePointA ? '图12：删除支持向量A后的分类结果' : '图11：硬间隔分类结果'}
          </h5>
          <div className="flex gap-2">
            <button
              onClick={() => setRemovePointA(!removePointA)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                removePointA
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-orange-600 hover:bg-orange-50'
              }`}
            >
              {removePointA ? '恢复点A' : '删除点A'}
            </button>
            <button
              onClick={() => setShowTestPoint(!showTestPoint)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                showTestPoint
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-600 hover:bg-green-50'
              }`}
            >
              {showTestPoint ? '隐藏测试点' : '显示测试点'}
            </button>
          </div>
        </div>

        <svg width="600" height="600" viewBox="0 0 600 600" className="bg-white rounded-lg">
          <defs>
            <marker id="arrow-margin" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#1e293b" />
            </marker>
          </defs>

          {/* 坐标轴 */}
          <line x1="50" y1="300" x2="550" y2="300" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="300" y1="50" x2="300" y2="550" stroke="#cbd5e1" strokeWidth="2" />
          <text x="560" y="305" fontSize="14" fill="#64748b">x₁</text>
          <text x="305" y="40" fontSize="14" fill="#64748b">x₂</text>

          {/* 刻度 */}
          {[-4, -2, 0, 2, 4].map((val) => (
            <g key={`tick-x-${val}`}>
              <line
                x1={toSVG(val, 0).x}
                y1={295}
                x2={toSVG(val, 0).x}
                y2={305}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text x={toSVG(val, 0).x} y="320" fontSize="11" fill="#64748b" textAnchor="middle">
                {val}
              </text>
            </g>
          ))}
          {[-4, -2, 2, 4].map((val) => (
            <g key={`tick-y-${val}`}>
              <line
                x1={295}
                y1={toSVG(0, val).y}
                x2={305}
                y2={toSVG(0, val).y}
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text x="285" y={toSVG(0, val).y + 5} fontSize="11" fill="#64748b" textAnchor="end">
                {val}
              </text>
            </g>
          ))}

          {/* 间隔区域（半透明） */}
          <path
            d={`
              M ${toSVG(upperMargin.x1, upperMargin.y1).x} ${toSVG(upperMargin.x1, upperMargin.y1).y}
              L ${toSVG(upperMargin.x2, upperMargin.y2).x} ${toSVG(upperMargin.x2, upperMargin.y2).y}
              L ${toSVG(lowerMargin.x2, lowerMargin.y2).x} ${toSVG(lowerMargin.x2, lowerMargin.y2).y}
              L ${toSVG(lowerMargin.x1, lowerMargin.y1).x} ${toSVG(lowerMargin.x1, lowerMargin.y1).y}
              Z
            `}
            fill="#fef3c7"
            opacity="0.3"
          />

          {/* 分类区域背景（左上红色，右下蓝色） */}
          <path
            d={`
              M ${toSVG(decision.x1, decision.y1).x} ${toSVG(decision.x1, decision.y1).y}
              L ${toSVG(decision.x2, decision.y2).x} ${toSVG(decision.x2, decision.y2).y}
              L ${toSVG(decision.x2, 6).x} ${toSVG(decision.x2, 6).y}
              L ${toSVG(decision.x1, 6).x} ${toSVG(decision.x1, 6).y}
              Z
            `}
            fill="#fecaca"
            opacity="0.15"
          />
          <path
            d={`
              M ${toSVG(decision.x1, decision.y1).x} ${toSVG(decision.x1, decision.y1).y}
              L ${toSVG(decision.x2, decision.y2).x} ${toSVG(decision.x2, decision.y2).y}
              L ${toSVG(decision.x2, -6).x} ${toSVG(decision.x2, -6).y}
              L ${toSVG(decision.x1, -6).x} ${toSVG(decision.x1, -6).y}
              Z
            `}
            fill="#bfdbfe"
            opacity="0.15"
          />

          {/* 间隔边界虚线 */}
          <line
            {...toSVG(upperMargin.x1, upperMargin.y1)}
            {...toSVG(upperMargin.x2, upperMargin.y2)}
            stroke="#000000"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          <line
            {...toSVG(lowerMargin.x1, lowerMargin.y1)}
            {...toSVG(lowerMargin.x2, lowerMargin.y2)}
            stroke="#000000"
            strokeWidth="2"
            strokeDasharray="5,5"
          />

          {/* 决策边界（深蓝色粗线） */}
          <line
            {...toSVG(decision.x1, decision.y1)}
            {...toSVG(decision.x2, decision.y2)}
            stroke="#1e40af"
            strokeWidth="4"
          />

          {/* 边界方程标注 */}
          <g transform={`translate(${toSVG(-3, 3.5).x}, ${toSVG(-3, 3.5).y})`}>
            <rect x="-60" y="-15" width="120" height="30" fill="white" opacity="0.95" rx="8" stroke="#10b981" strokeWidth="2" />
            <text x="0" y="5" fontSize="12" fill="#10b981" fontWeight="bold" textAnchor="middle">
              w^T x + b = 0
            </text>
          </g>

          <g transform={`translate(${toSVG(3.5, 5).x}, ${toSVG(3.5, 5).y})`}>
            <rect x="-65" y="-15" width="130" height="30" fill="white" opacity="0.95" rx="8" stroke="#dc2626" strokeWidth="2" />
            <text x="0" y="5" fontSize="11" fill="#dc2626" fontWeight="bold" textAnchor="middle">
              w^T x + b = +1
            </text>
          </g>

          <g transform={`translate(${toSVG(-3.5, -4.5).x}, ${toSVG(-3.5, -4.5).y})`}>
            <rect x="-65" y="-15" width="130" height="30" fill="white" opacity="0.95" rx="8" stroke="#2563eb" strokeWidth="2" />
            <text x="0" y="5" fontSize="11" fill="#2563eb" fontWeight="bold" textAnchor="middle">
              w^T x + b = -1
            </text>
          </g>

          {/* 间隔宽度标注 */}
          <g>
            <line
              x1={toSVG(2, -2).x}
              y1={toSVG(2, -2).y}
              x2={toSVG(2, -2).x - 40}
              y2={toSVG(2, -2).y - 40}
              stroke="#1e293b"
              strokeWidth="2"
              markerEnd="url(#arrow-margin)"
            />
            <text
              x={toSVG(2, -2).x + 20}
              y={toSVG(2, -2).y}
              fontSize="12"
              fill="#1e293b"
              fontWeight="bold"
            >
              Margin
            </text>
          </g>

          {/* Class 1 数据点（排除A点如果被删除） */}
          {class1Data.map((point) => {
            if (removePointA && point.x === 0 && point.y === 4) return null;
            const svg = toSVG(point.x, point.y);
            return (
              <circle
                key={`c1-${point.id}`}
                cx={svg.x}
                cy={svg.y}
                r="5"
                fill="#ef4444"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}

          {/* Class 2 数据点 */}
          {class2Data.map((point) => {
            const svg = toSVG(point.x, point.y);
            return (
              <circle
                key={`c2-${point.id}`}
                cx={svg.x}
                cy={svg.y}
                r="5"
                fill="#3b82f6"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}

          {/* 支持向量标注（A、B、C或B、C、D） */}
          {supportVectors.map((sv) => {
            const svg = toSVG(sv.x, sv.y);
            return (
              <g key={sv.id}>
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="10"
                  fill={sv.label === 1 ? '#ef4444' : '#3b82f6'}
                  stroke="#1e293b"
                  strokeWidth="3"
                />
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="18"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <circle
                  cx={svg.x}
                  cy={svg.y}
                  r="28"
                  fill="white"
                  opacity="0.9"
                />
                <text
                  x={svg.x}
                  y={svg.y + 5}
                  fontSize="16"
                  fill="#1e293b"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {sv.name}
                </text>
              </g>
            );
          })}

          {/* 测试点 */}
          {showTestPoint && (
            <g>
              <circle
                cx={toSVG(testPoint.x, testPoint.y).x}
                cy={toSVG(testPoint.x, testPoint.y).y}
                r="8"
                fill={testClassification === 1 ? '#fbbf24' : testClassification === -1 ? '#a78bfa' : '#6b7280'}
                stroke="#1e293b"
                strokeWidth="2"
              />
              <text
                x={toSVG(testPoint.x, testPoint.y).x}
                y={toSVG(testPoint.x, testPoint.y).y - 15}
                fontSize="11"
                fill="#1e293b"
                fontWeight="bold"
                textAnchor="middle"
              >
                ({testPoint.x}, {testPoint.y})
              </text>
            </g>
          )}
        </svg>

        {/* 支持向量信息 */}
        <div className="mt-4 grid md:grid-cols-3 gap-3 text-sm">
          {supportVectors.map((sv) => (
            <div key={sv.id} className="bg-white rounded-lg p-3 border border-slate-200">
              <div className="font-bold text-slate-900 mb-1">支持向量 {sv.name}</div>
              <div className="text-slate-700 space-y-1 text-xs">
                <div>坐标: ({sv.x}, {sv.y})</div>
                <div>类别: {sv.label === 1 ? '+1' : '-1'}</div>
                <div className="font-mono">
                  {decisionBoundary.w1}×{sv.x} + {decisionBoundary.w2}×{sv.y} + {decisionBoundary.b} = {sv.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 决策边界推导 */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="flex items-center justify-between mb-3">
          <h5 className="text-md font-bold text-indigo-900">📐 决策边界推导（公式36-43）</h5>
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
                  <div className="font-mono text-xs bg-indigo-50 rounded p-2 mb-1">
                    {step.formula}
                  </div>
                  <div className="text-slate-600">{step.description}</div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 预测分类测试 */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <h5 className="text-md font-bold text-green-900 mb-3">🎯 预测分类（公式44-46）</h5>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-green-900 mb-3">测试示例</div>
            <div className="space-y-2 text-sm">
              {testExamples.map((ex, idx) => {
                const result = classify(ex.x, ex.y);
                const formula = `${decisionBoundary.w1}×${ex.x} + ${decisionBoundary.w2}×${ex.y} + ${decisionBoundary.b}`;
                const value = decisionBoundary.w1 * ex.x + decisionBoundary.w2 * ex.y + decisionBoundary.b;
                return (
                  <div key={idx} className="border border-slate-200 rounded-lg p-2">
                    <div className="font-mono text-xs text-slate-700 mb-1">
                      p{ex.desc} = sign({ex.x} + {ex.y}) = {result === 1 ? '+1' : result === -1 ? '-1' : '0'}
                    </div>
                    <div className="text-xs text-slate-600">
                      {formula} = {value.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-green-900 mb-3">自定义测试点</div>
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-slate-600 block mb-1">x₁</label>
                  <input
                    type="number"
                    value={testPoint.x}
                    onChange={(e) => setTestPoint({ ...testPoint, x: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    step="0.5"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-slate-600 block mb-1">x₂</label>
                  <input
                    type="number"
                    value={testPoint.y}
                    onChange={(e) => setTestPoint({ ...testPoint, y: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                    step="0.5"
                  />
                </div>
              </div>
              <div className={`rounded-lg p-3 text-sm ${
                testClassification === 1 ? 'bg-red-50 text-red-900' :
                testClassification === -1 ? 'bg-blue-50 text-blue-900' :
                'bg-slate-50 text-slate-900'
              }`}>
                <div className="font-bold mb-1">预测结果</div>
                <div className="font-mono text-xs">
                  p({testPoint.x}, {testPoint.y}) = sign({testPoint.x} + {testPoint.y}) = 
                  {testClassification === 1 ? ' +1 (Class 1)' : 
                   testClassification === -1 ? ' -1 (Class 2)' : 
                   ' 0 (在决策边界上)'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 支持向量影响说明 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">💡 支持向量的影响（图12）</h5>
        <div className="text-sm text-amber-800 space-y-2">
          <div>
            <strong>实验：</strong>点击上方"删除点A"按钮，观察决策边界变化
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">关键发现</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• <strong>支持向量决定边界：</strong>删除A后，支持向量变为B、C、D</div>
              <div>• <strong>决策边界改变：</strong>位置和方向都发生变化</div>
              <div>• <strong>间隔宽度改变：</strong>新的间隔可能变窄或变宽</div>
              <div>• <strong>非支持向量无影响：</strong>删除其他点不会改变边界</div>
            </div>
          </div>
          <div className="text-xs text-slate-600 italic">
            再次强调，支持向量算法中，除支持向量之外的样本数据对决策边界没有影响。
          </div>
        </div>
      </div>
    </div>
  );
}
