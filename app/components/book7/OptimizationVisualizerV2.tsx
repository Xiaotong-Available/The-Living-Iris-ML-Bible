'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OptimizationVisualizerV2() {
  const [currentStep, setCurrentStep] = useState(0);

  // 示例数据点：2个正类（红色）+ 2个负类（蓝色）
  const exampleData = [
    { x: [1.5, 3], y: 1, color: '#ef4444', label: '+1' },
    { x: [2, 3.5], y: 1, color: '#ef4444', label: '+1' },
    { x: [4, 1.5], y: -1, color: '#3b82f6', label: '-1' },
    { x: [4.5, 1], y: -1, color: '#3b82f6', label: '-1' },
  ];

  // 计算格拉姆矩阵
  const calculateGramMatrix = () => {
    const n = exampleData.length;
    const gram: number[][] = [];
    for (let i = 0; i < n; i++) {
      gram[i] = [];
      for (let j = 0; j < n; j++) {
        const innerProduct = exampleData[i].x.reduce((sum, xi, idx) => 
          sum + xi * exampleData[j].x[idx], 0
        );
        gram[i][j] = Math.round(innerProduct * 10) / 10;
      }
    }
    return gram;
  };

  const gramMatrix = calculateGramMatrix();

  // 推导步骤
  const derivationSteps = [
    {
      id: 0,
      title: '步骤0：最大化间隔宽度',
      formula: 'max 2/||w||',
      constraint: 'y^(i)(w^T x^(i) + b) ≥ 1',
      description: '目标：找到使间隔宽度最大的决策边界',
      formulaNum: '(22)',
      geometricMeaning: '间隔宽度 = 2/||w||，正负支持向量到决策边界的垂直距离',
    },
    {
      id: 1,
      title: '步骤1：转换为最小化问题',
      formula: 'min ||w||²/2',
      constraint: 'y^(i)(w^T x^(i) + b) ≥ 1',
      description: '最大化2/||w|| ⇔ 最小化||w||²/2（便于求导）',
      formulaNum: '(23)',
      geometricMeaning: '最小化||w||意味着让法向量尽可能"短"，从而间隔尽可能"宽"',
    },
    {
      id: 2,
      title: '步骤2：拉格朗日函数',
      formula: 'L(w,b,λ) = ||w||²/2 + Σλᵢ[1 - y^(i)(w^T x^(i) + b)]',
      constraint: 'λᵢ ≥ 0（拉格朗日乘子）',
      description: '将约束优化问题转化为无约束问题',
      formulaNum: '(24-25)',
      geometricMeaning: 'λᵢ是每个约束的"权重"，违反约束越多λᵢ越大',
    },
    {
      id: 3,
      title: '步骤3：对w和b求偏导',
      formula: '∂L/∂w = w - Σλᵢy^(i)x^(i) = 0\n∂L/∂b = Σλᵢy^(i) = 0',
      constraint: '',
      description: '最优点处偏导数为0（KKT条件）',
      formulaNum: '(26)',
      geometricMeaning: 'w是所有数据点的加权和，权重由λᵢy^(i)决定',
    },
    {
      id: 4,
      title: '步骤4：整理得到w表达式',
      formula: 'w = Σλᵢy^(i)x^(i)',
      constraint: 'Σλᵢy^(i) = 0',
      description: 'w由数据点线性组合而成，系数是λᵢy^(i)',
      formulaNum: '(27)',
      geometricMeaning: '决策边界法向量w完全由数据点决定，尤其是支持向量（λᵢ>0）',
    },
    {
      id: 5,
      title: '步骤5：代入消元',
      formula: 'L(λ) = Σλᵢ - ½ΣΣλᵢλⱼy^(i)y^(j)(x^(i)·x^(j))',
      constraint: '',
      description: '将w和b代入拉格朗日函数，消去w和b',
      formulaNum: '(28-29)',
      geometricMeaning: '现在只关心λ，优化目标变为关于λ的函数',
    },
    {
      id: 6,
      title: '步骤6：对偶问题',
      formula: 'max L(λ) = Σλᵢ - ½ΣΣλᵢλⱼy^(i)y^(j)(x^(i)·x^(j))',
      constraint: 'Σλᵢy^(i) = 0, λᵢ ≥ 0',
      description: '原始问题（min关于w,b）→ 对偶问题（max关于λ）',
      formulaNum: '(30)',
      geometricMeaning: '双重求和项是二次型，涉及数据点之间的内积',
    },
    {
      id: 7,
      title: '步骤7：格拉姆矩阵（n=4示例）',
      formula: 'K[i,j] = x^(i)·x^(j)（内积矩阵）',
      constraint: '',
      description: '格拉姆矩阵是对称矩阵，元素为数据点之间的内积',
      formulaNum: '(31-33)',
      geometricMeaning: '内积x^(i)·x^(j)衡量两点的"相似度"，对角线是点自身的模长平方',
    },
    {
      id: 8,
      title: '步骤8：决策函数最终形式',
      formula: 'f(x) = (Σλᵢy^(i)x^(i))^T x + b',
      constraint: '',
      description: '利用w = Σλᵢy^(i)x^(i)，决策函数只依赖支持向量',
      formulaNum: '(34)',
      geometricMeaning: '只有λᵢ>0的点（支持向量）才对决策函数有贡献',
    },
    {
      id: 9,
      title: '步骤9：分类决策',
      formula: 'p(x) = sign(f(x)) = sign(Σλᵢy^(i)(x^(i)·x) + b)',
      constraint: '',
      description: '新点x的分类只需计算它与支持向量的内积',
      formulaNum: '(35)',
      geometricMeaning: '内积形式为引入核函数铺平道路（下一章）',
    },
  ];

  const currentStepData = derivationSteps[currentStep];

  return (
    <div className="space-y-6">
      {/* 步骤控制 */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-2">🧮 SVM优化问题完整推导（公式22-35）</h5>
        <p className="text-sm text-purple-700 mb-4">每步公式配几何可视化，帮助理解抽象推导</p>
        
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-4">
          {derivationSteps.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(idx)}
              className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                currentStep === idx
                  ? 'bg-purple-600 text-white shadow-lg scale-110'
                  : 'bg-white text-purple-600 hover:bg-purple-100'
              }`}
            >
              {idx}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-purple-700 transition-all font-semibold"
          >
            ← 上一步
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(derivationSteps.length - 1, currentStep + 1))}
            disabled={currentStep === derivationSteps.length - 1}
            className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-purple-700 transition-all font-semibold"
          >
            下一步 →
          </button>
        </div>

        <div className="text-sm text-slate-600 mt-2 text-center">
          步骤 {currentStep} / {derivationSteps.length - 1} • {currentStepData.formulaNum}
        </div>
      </div>

      {/* 当前步骤详情 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl p-6 border-2 border-slate-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h5 className="text-xl font-bold text-slate-900">{currentStepData.title}</h5>
              <p className="text-sm text-slate-600 mt-1">{currentStepData.description}</p>
            </div>
            <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
              {currentStepData.formulaNum}
            </span>
          </div>

          {/* 公式显示 */}
          <div className="bg-indigo-50 rounded-lg p-4 mb-4">
            <div className="font-semibold text-indigo-900 mb-2 text-sm">数学公式</div>
            <div className="font-mono text-base text-indigo-900 whitespace-pre-wrap bg-white p-3 rounded">
              {currentStepData.formula}
            </div>
            {currentStepData.constraint && (
              <div className="mt-2 text-sm text-indigo-700">
                约束条件: {currentStepData.constraint}
              </div>
            )}
          </div>

          {/* 几何意义 */}
          <div className="bg-amber-50 rounded-lg p-4 mb-4">
            <div className="font-semibold text-amber-900 mb-2 text-sm">💡 几何意义</div>
            <div className="text-amber-900 text-sm">{currentStepData.geometricMeaning}</div>
          </div>

          {/* 可视化区域 */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="font-semibold text-slate-900 mb-3 text-sm">📊 几何可视化</div>
            {renderVisualization(currentStep, exampleData, gramMatrix)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );

  function renderVisualization(step: number, data: typeof exampleData, gram: number[][]) {
    if (step <= 1) {
      // 步骤0-1：展示间隔和决策边界
      return renderMarginVisualization(data);
    } else if (step === 2 || step === 3) {
      // 步骤2-3：展示拉格朗日乘子
      return renderLagrangianVisualization(data);
    } else if (step === 4) {
      // 步骤4：展示w的组成
      return renderWCompositionVisualization(data);
    } else if (step === 5 || step === 6) {
      // 步骤5-6：展示二次型和内积
      return renderQuadraticFormVisualization(data);
    } else if (step === 7) {
      // 步骤7：展示格拉姆矩阵
      return renderGramMatrixVisualization(data, gram);
    } else {
      // 步骤8-9：展示决策函数
      return renderDecisionFunctionVisualization(data);
    }
  }

  function renderMarginVisualization(data: typeof exampleData) {
    return (
      <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-white rounded-lg">
        {/* 坐标轴 */}
        <line x1="50" y1="350" x2="550" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <text x="560" y="355" fontSize="14" fill="#64748b">x₁</text>
        <text x="40" y="40" fontSize="14" fill="#64748b">x₂</text>

        {/* 决策边界（w^T x + b = 0） */}
        <line x1="100" y1="300" x2="500" y2="100" stroke="#10b981" strokeWidth="3" />
        <text x="350" y="180" fontSize="14" fill="#10b981" fontWeight="bold">w^T x + b = 0</text>

        {/* 正间隔边界（w^T x + b = 1） */}
        <line x1="100" y1="250" x2="500" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
        <text x="350" y="130" fontSize="12" fill="#ef4444">w^T x + b = 1</text>

        {/* 负间隔边界（w^T x + b = -1） */}
        <line x1="100" y1="350" x2="500" y2="150" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
        <text x="350" y="230" fontSize="12" fill="#3b82f6">w^T x + b = -1</text>

        {/* 间隔宽度标注 */}
        <line x1="280" y1="200" x2="320" y2="200" stroke="#f59e0b" strokeWidth="2" />
        <line x1="280" y1="160" x2="280" y2="240" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="320" y1="160" x2="320" y2="240" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
        <text x="285" y="210" fontSize="12" fill="#f59e0b" fontWeight="bold">2/||w||</text>

        {/* 法向量w */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
          </marker>
        </defs>
        <line x1="300" y1="200" x2="350" y2="150" stroke="#8b5cf6" strokeWidth="3" markerEnd="url(#arrowhead)" />
        <text x="355" y="145" fontSize="14" fill="#8b5cf6" fontWeight="bold">w</text>

        {/* 数据点 */}
        {data.map((point, i) => {
          const x = 50 + point.x[0] * 100;
          const y = 350 - point.x[1] * 100;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="8" fill={point.color} stroke="white" strokeWidth="2" />
              <text x={x + 15} y={y + 5} fontSize="12" fill={point.color} fontWeight="bold">
                {point.label}
              </text>
            </g>
          );
        })}

        {/* 说明文字 */}
        <text x="70" y="380" fontSize="13" fill="#64748b">
          目标：最大化间隔宽度 2/||w||（绿色虚线之间的距离）
        </text>
      </svg>
    );
  }

  function renderLagrangianVisualization(data: typeof exampleData) {
    return (
      <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-white rounded-lg">
        {/* 坐标轴 */}
        <line x1="50" y1="350" x2="550" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="350" stroke="#cbd5e1" strokeWidth="2" />

        {/* 决策边界 */}
        <line x1="100" y1="300" x2="500" y2="100" stroke="#10b981" strokeWidth="3" />
        <line x1="100" y1="250" x2="500" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
        <line x1="100" y1="350" x2="500" y2="150" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />

        {/* 数据点和λ标注 */}
        {data.map((point, i) => {
          const x = 50 + point.x[0] * 100;
          const y = 350 - point.x[1] * 100;
          const lambda = i < 2 ? 'λ₁' : 'λ₃'; // 简化示例
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="10" fill={point.color} stroke="white" strokeWidth="2" />
              {/* λ标注 */}
              <circle cx={x + 25} cy={y - 25} r="15" fill="#f59e0b" opacity="0.9" />
              <text x={x + 20} y={y - 20} fontSize="12" fill="white" fontWeight="bold">
                {lambda}
              </text>
            </g>
          );
        })}

        {/* 拉格朗日乘子说明 */}
        <rect x="60" y="60" width="200" height="100" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="8" />
        <text x="75" y="85" fontSize="14" fill="#92400e" fontWeight="bold">拉格朗日乘子λᵢ</text>
        <text x="75" y="105" fontSize="11" fill="#92400e">• λᵢ {`>`} 0: 支持向量</text>
        <text x="75" y="125" fontSize="11" fill="#92400e">• λᵢ = 0: 非支持向量</text>
        <text x="75" y="145" fontSize="11" fill="#92400e">• λᵢ越大，约束越紧</text>

        <text x="70" y="380" fontSize="13" fill="#64748b">
          每个数据点都有一个拉格朗日乘子λᵢ（橙色圆圈），只有支持向量的λᵢ {`>`} 0
        </text>
      </svg>
    );
  }

  function renderWCompositionVisualization(data: typeof exampleData) {
    return (
      <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-white rounded-lg">
        {/* 坐标轴 */}
        <line x1="50" y1="350" x2="550" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="350" stroke="#cbd5e1" strokeWidth="2" />

        {/* 决策边界 */}
        <line x1="100" y1="300" x2="500" y2="100" stroke="#10b981" strokeWidth="3" opacity="0.3" />

        {/* 数据点向量 */}
        <defs>
          <marker id="arrow-red" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
          </marker>
          <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
          <marker id="arrow-purple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
          </marker>
        </defs>

        {/* 从原点到数据点的向量 */}
        {data.map((point, i) => {
          const x = 50 + point.x[0] * 100;
          const y = 350 - point.x[1] * 100;
          const color = point.color;
          const markerId = color === '#ef4444' ? 'arrow-red' : 'arrow-blue';
          return (
            <g key={i}>
              <line x1="50" y1="350" x2={x} y2={y} stroke={color} strokeWidth="2" 
                    markerEnd={`url(#${markerId})`} opacity="0.6" />
              <text x={(50 + x) / 2} y={(350 + y) / 2 - 10} fontSize="11" fill={color}>
                λ{i+1}y{point.label}x{i+1}
              </text>
            </g>
          );
        })}

        {/* w向量（所有向量的和） */}
        <line x1="50" y1="350" x2="350" y2="150" stroke="#8b5cf6" strokeWidth="4" 
              markerEnd="url(#arrow-purple)" />
        <text x="360" y="145" fontSize="16" fill="#8b5cf6" fontWeight="bold">w = Σλᵢy^(i)x^(i)</text>

        {/* 说明 */}
        <rect x="60" y="60" width="280" height="80" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="2" rx="8" />
        <text x="75" y="85" fontSize="14" fill="#6b21a8" fontWeight="bold">w的组成</text>
        <text x="75" y="105" fontSize="11" fill="#6b21a8">w是所有数据点向量的加权和</text>
        <text x="75" y="125" fontSize="11" fill="#6b21a8">权重 = λᵢy^(i)（拉格朗日乘子×标签）</text>

        <text x="70" y="380" fontSize="13" fill="#64748b">
          紫色粗箭头w由4个细箭头加权组合而成，权重由λᵢy^(i)决定
        </text>
      </svg>
    );
  }

  function renderQuadraticFormVisualization(data: typeof exampleData) {
    return (
      <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-white rounded-lg">
        {/* 内积示意图 */}
        <text x="300" y="40" fontSize="18" fill="#64748b" textAnchor="middle" fontWeight="bold">
          二次型：ΣΣλᵢλⱼy^(i)y^(j)(x^(i)·x^(j))
        </text>

        {/* 4×4网格展示所有内积项 */}
        {[0, 1, 2, 3].map((i) => {
          return [0, 1, 2, 3].map((j) => {
            const x = 150 + j * 80;
            const y = 100 + i * 60;
            const isDiagonal = i === j;
            const fillColor = isDiagonal ? '#fef3c7' : '#dbeafe';
            const borderColor = isDiagonal ? '#f59e0b' : '#3b82f6';
            
            return (
              <g key={`${i}-${j}`}>
                <rect x={x} y={y} width="70" height="50" fill={fillColor} 
                      stroke={borderColor} strokeWidth="2" rx="4" />
                <text x={x + 35} y={y + 20} fontSize="10" fill="#1e293b" textAnchor="middle">
                  λ{i+1}λ{j+1}
                </text>
                <text x={x + 35} y={y + 35} fontSize="9" fill="#475569" textAnchor="middle">
                  y{i+1}y{j+1}(x{i+1}·x{j+1})
                </text>
              </g>
            );
          });
        })}

        {/* 说明 */}
        <text x="300" y="360" fontSize="13" fill="#64748b" textAnchor="middle">
          16项（4×4）：对角线是自己与自己的内积，非对角线是不同点之间的内积
        </text>
        
        <text x="300" y="385" fontSize="12" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
          黄色：对角项 x^(i)·x^(i) = ||x^(i)||²（模长平方）
        </text>
      </svg>
    );
  }

  function renderGramMatrixVisualization(data: typeof exampleData, gram: number[][]) {
    return (
      <div className="space-y-4">
        <div className="text-center text-sm text-slate-700 mb-2">
          格拉姆矩阵 K[i,j] = x^(i) · x^(j)（4×4对称矩阵）
        </div>
        
        {/* 格拉姆矩阵可视化 */}
        <div className="flex justify-center">
          <div className="inline-grid grid-cols-4 gap-2">
            {gram.map((row, i) =>
              row.map((value, j) => {
                const isDiagonal = i === j;
                const bgColor = isDiagonal ? 'bg-amber-100' : 'bg-blue-50';
                const textColor = isDiagonal ? 'text-amber-900' : 'text-blue-900';
                return (
                  <div
                    key={`${i}-${j}`}
                    className={`${bgColor} ${textColor} w-20 h-20 flex flex-col items-center justify-center rounded-lg border-2 ${
                      isDiagonal ? 'border-amber-400' : 'border-blue-300'
                    }`}
                  >
                    <div className="text-xs text-slate-600">K[{i+1},{j+1}]</div>
                    <div className="text-lg font-bold">{value}</div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 数据点展示 */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {data.map((point, i) => (
            <div key={i} className="bg-slate-50 rounded-lg p-3 text-center">
              <div className={`w-6 h-6 rounded-full mx-auto mb-2`} style={{ backgroundColor: point.color }}></div>
              <div className="text-xs text-slate-600">x^({i+1}) = [{point.x[0]}, {point.x[1]}]</div>
              <div className="text-xs text-slate-600 mt-1">y^({i+1}) = {point.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-amber-50 rounded-lg p-3 text-sm text-amber-900">
          <strong>对角线元素</strong>（黄色）: K[i,i] = x^(i)·x^(i) = ||x^(i)||²（点自身的模长平方）<br/>
          <strong>非对角线元素</strong>（蓝色）: K[i,j] = x^(i)·x^(j)（两点之间的内积，衡量相似度）<br/>
          <strong>对称性</strong>: K[i,j] = K[j,i]（内积满足交换律）
        </div>
      </div>
    );
  }

  function renderDecisionFunctionVisualization(data: typeof exampleData) {
    return (
      <svg width="100%" height="400" viewBox="0 0 600 400" className="bg-white rounded-lg">
        {/* 坐标轴 */}
        <line x1="50" y1="350" x2="550" y2="350" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="50" y1="50" x2="50" y2="350" stroke="#cbd5e1" strokeWidth="2" />

        {/* 决策边界 */}
        <line x1="100" y1="300" x2="500" y2="100" stroke="#10b981" strokeWidth="3" />
        <text x="350" y="180" fontSize="14" fill="#10b981" fontWeight="bold">f(x) = 0</text>

        {/* 支持向量（λᵢ > 0） */}
        {data.slice(0, 2).map((point, i) => {
          const x = 50 + point.x[0] * 100;
          const y = 350 - point.x[1] * 100;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="12" fill={point.color} stroke="#fbbf24" strokeWidth="3" />
              <circle cx={x} cy={y} r="18" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,3" />
              <text x={x - 5} y={y + 5} fontSize="12" fill="white" fontWeight="bold">SV</text>
            </g>
          );
        })}

        {/* 非支持向量（λᵢ = 0） */}
        {data.slice(2).map((point, i) => {
          const x = 50 + point.x[0] * 100;
          const y = 350 - point.x[1] * 100;
          return (
            <circle key={i} cx={x} cy={y} r="8" fill={point.color} opacity="0.4" stroke="white" strokeWidth="2" />
          );
        })}

        {/* 新点x */}
        <circle cx="380" cy="280" r="10" fill="#8b5cf6" stroke="white" strokeWidth="2" />
        <text x="395" y="285" fontSize="14" fill="#8b5cf6" fontWeight="bold">新点x</text>

        {/* 从新点到支持向量的连线（表示内积计算） */}
        {data.slice(0, 2).map((point, i) => {
          const x1 = 50 + point.x[0] * 100;
          const y1 = 350 - point.x[1] * 100;
          return (
            <line key={i} x1={x1} y1={y1} x2="380" y2="280" stroke="#a78bfa" strokeWidth="1" strokeDasharray="3,3" />
          );
        })}

        {/* 说明 */}
        <rect x="60" y="60" width="260" height="100" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="2" rx="8" />
        <text x="75" y="85" fontSize="14" fill="#6b21a8" fontWeight="bold">决策函数计算</text>
        <text x="75" y="105" fontSize="11" fill="#6b21a8">p(x) = sign(Σλᵢy^(i)(x^(i)·x) + b)</text>
        <text x="75" y="125" fontSize="11" fill="#6b21a8">只有支持向量（SV，金色边框）</text>
        <text x="75" y="145" fontSize="11" fill="#6b21a8">参与计算，非SV点被忽略</text>

        <text x="70" y="380" fontSize="13" fill="#64748b">
          分类新点x：计算它与支持向量的内积（紫色虚线），非支持向量不参与
        </text>
      </svg>
    );
  }
}
