'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OptimizationVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  // 示例数据点：2个正类（红色）+ 2个负类（蓝色）
  const exampleData = [
    { x: [1, 2], y: 1, color: '#ef4444', label: '+1' },
    { x: [2, 3], y: 1, color: '#ef4444', label: '+1' },
    { x: [4, 1], y: -1, color: '#3b82f6', label: '-1' },
    { x: [5, 2], y: -1, color: '#3b82f6', label: '-1' },
  ];

  // 计算格拉姆矩阵（内积矩阵）
  const calculateGramMatrix = () => {
    const n = exampleData.length;
    const gram: number[][] = [];
    for (let i = 0; i < n; i++) {
      gram[i] = [];
      for (let j = 0; j < n; j++) {
        const innerProduct = exampleData[i].x.reduce((sum, xi, idx) => 
          sum + xi * exampleData[j].x[idx], 0
        );
        gram[i][j] = innerProduct;
      }
    }
    return gram;
  };

  const gramMatrix = calculateGramMatrix();

  // 推导步骤（对应公式22-35）
  const derivationSteps = [
    {
      id: 0,
      title: '步骤0：最大化间隔宽度（原始目标）',
      formula: 'arg max_{w,b} 2/||w||',
      constraint: 'subject to: (x^(i)^T w + b)y^(i) ≥ 1, i=1,2,3,...,n',
      description: '支持向量机的核心目标：找到使间隔宽度最大的决策边界',
      formulaNum: '(22)',
      color: 'purple'
    },
    {
      id: 1,
      title: '步骤1：转换为最小化问题',
      formula: 'arg min_{w,b} ||w||²/2 = (w^T w)/2 = (w·w)/2',
      constraint: 'subject to: (x^(i)^T w + b)y^(i) ≥ 1, i=1,2,3,...,n',
      description: '最大化2/||w||等价于最小化||w||²/2，后者更便于求导',
      formulaNum: '(23)',
      color: 'indigo'
    },
    {
      id: 2,
      title: '步骤2：构造拉格朗日函数',
      formula: 'L(w, b, λ) = (w·w)/2 + Σλᵢ[1 - y^(i)(x^(i)^T w + b)]',
      constraint: 'λ = [λ₁ λ₂ ... λₙ]^T，拉格朗日乘子',
      description: '引入拉格朗日乘子λ，将约束优化问题转化为无约束问题',
      formulaNum: '(24-25)',
      color: 'blue'
    },
    {
      id: 3,
      title: '步骤3：对w和b求偏导',
      formula: '∂L/∂w = w - Σλᵢy^(i)x^(i)^T = 0\n∂L/∂b = Σλᵢy^(i) = 0',
      constraint: '',
      description: '令偏导数为0，得到最优性条件（KKT条件的一部分）',
      formulaNum: '(26)',
      color: 'cyan'
    },
    {
      id: 4,
      title: '步骤4：整理偏导方程',
      formula: 'w = Σλᵢy^(i)x^(i)^T\nΣλᵢy^(i) = 0',
      constraint: '',
      description: 'w可以表示为数据点的线性组合，系数为λᵢy^(i)。注意w为列向量，x^(i)为行向量',
      formulaNum: '(27)',
      color: 'teal'
    },
    {
      id: 5,
      title: '步骤5：将w和b代入拉格朗日函数',
      formula: 'L(w, b, λ) → L(λ)',
      constraint: '经过复杂代数运算（见原文公式28）',
      description: '消去w和b，得到只关于λ的函数',
      formulaNum: '(28)',
      color: 'green'
    },
    {
      id: 6,
      title: '步骤6：简化后的拉格朗日函数',
      formula: 'L(λ) = Σλᵢ - (1/2)ΣΣλᵢλⱼy^(i)y^(j)(x^(i)·x^(j))',
      constraint: '',
      description: '双重求和项是二次型，涉及数据点之间的内积',
      formulaNum: '(29)',
      color: 'emerald'
    },
    {
      id: 7,
      title: '步骤7：对偶问题（Dual Problem）',
      formula: 'arg max_λ Σλᵢ - (1/2)ΣΣλᵢλⱼy^(i)y^(j)(x^(i)·x^(j))',
      constraint: 'subject to:\n  Σλᵢy^(i) = 0\n  λᵢ ≥ 0, i=1,2,3,...,n',
      description: '原始问题（关于w,b的最小化）转化为对偶问题（关于λ的最大化）',
      formulaNum: '(30)',
      color: 'lime'
    },
    {
      id: 8,
      title: '步骤8：发现格拉姆矩阵（n=2示例）',
      formula: 'L(λ) = (λ₁+λ₂) - (1/2)(λ₁λ₁y^(1)y^(1)(x^(1)·x^(1)) + 2λ₁λ₂y^(1)y^(2)(x^(1)·x^(2)) + λ₂λ₂y^(2)y^(2)(x^(2)·x^(2)))',
      constraint: '',
      description: '当n=2时，双重求和展开为3项',
      formulaNum: '(31)',
      color: 'amber'
    },
    {
      id: 9,
      title: '步骤9：二次型矩阵形式（n=2）',
      formula: 'L(λ) = (λ₁+λ₂) - (1/2)[λ₁y^(1) λ₂y^(2)][...][(λ₁y^(1))^T (λ₂y^(2))^T]',
      constraint: '矩阵为2×2格拉姆矩阵',
      description: '二次型可以表示为矩阵乘法形式',
      formulaNum: '(32)',
      color: 'orange'
    },
    {
      id: 10,
      title: '步骤10：一般形式（格拉姆矩阵）',
      formula: 'L(λ) = Σλᵢ - (1/2)[λ₁y^(1) ... λₙy^(n)][Gram Matrix][λ₁y^(1) ... λₙy^(n)]^T',
      constraint: 'Gram Matrix[i,j] = (x^(i), x^(j)) = x^(i)·x^(j)',
      description: '格拉姆矩阵是n×n对称矩阵，元素为数据点之间的内积',
      formulaNum: '(33)',
      color: 'red'
    },
    {
      id: 11,
      title: '步骤11：决策边界最终形式',
      formula: 'f(x) = w^T x + b = (Σλᵢy^(i)x^(i))^T x + b',
      constraint: '',
      description: '利用w = Σλᵢy^(i)x^(i)^T，决策边界只依赖于支持向量',
      formulaNum: '(34)',
      color: 'pink'
    },
    {
      id: 12,
      title: '步骤12：分类决策函数',
      formula: 'p(x) = sign(w^T x + b) = sign((Σλᵢy^(i)x^(i))^T x + b)',
      constraint: '',
      description: '分类只需计算新点与支持向量的内积，便于引入核函数',
      formulaNum: '(35)',
      color: 'violet'
    }
  ];

  const currentStepData = derivationSteps[currentStep];

  return (
    <div className="space-y-6">
      {/* 公式推导步骤控制 */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🧮 SVM优化问题完整推导（公式22-35）</h5>
        <p className="text-sm text-purple-700 mb-4">每步公式配几何可视化，点击步骤查看详细解释</p>
        
        <div className="grid grid-cols-6 md:grid-cols-13 gap-2 mb-4">
          {derivationSteps.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(idx)}
              className={`px-2 py-2 rounded-lg text-xs font-bold transition-all ${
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
            onClick={() => setCurrentStep(0)}
            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all ml-auto"
          >
            重置
          </button>
        </div>

        <div className="text-sm text-slate-600 mb-2">
          步骤 {currentStep + 1} / {derivationSteps.length}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-lg p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="font-bold text-lg" style={{ color: `var(--${currentStepData.color}-700, #4f46e5)` }}>
                {currentStepData.title}
              </div>
              <span className="text-sm font-mono text-slate-500 ml-2">{currentStepData.formulaNum}</span>
            </div>
            
            <div className="font-mono text-sm bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 mb-3 whitespace-pre-line overflow-x-auto">
              {currentStepData.formula}
            </div>
            
            {currentStepData.constraint && (
              <div className="font-mono text-xs bg-amber-50 rounded-lg p-3 mb-3 whitespace-pre-line text-amber-900">
                {currentStepData.constraint}
              </div>
            )}
            
            <div className="text-sm text-slate-700 leading-relaxed">
              {currentStepData.description}
            </div>

            {/* 格拉姆矩阵特殊展示 */}
            {currentStep >= 8 && (
              <div className="mt-4">
                <button
                  onClick={() => setShowGramMatrix(!showGramMatrix)}
                  className="text-sm px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-all"
                >
                  {showGramMatrix ? '隐藏' : '显示'}格拉姆矩阵示例
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 格拉姆矩阵可视化（图9） */}
      <AnimatePresence>
        {showGramMatrix && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200"
          >
            <h5 className="text-lg font-bold text-indigo-900 mb-4">📊 格拉姆矩阵可视化（图9）</h5>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* 数据点展示 */}
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-indigo-900 mb-3">数据点 (n={exampleData.length})</div>
                <div className="space-y-2 text-sm">
                  {exampleData.map((point, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6 rounded-full" 
                        style={{ backgroundColor: point.color }}
                      />
                      <span className="font-mono">
                        x^({i+1}) = [{point.x.join(', ')}]^T, y^({i+1}) = {point.y > 0 ? '+1' : '-1'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 格拉姆矩阵 */}
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-indigo-900 mb-3">格拉姆矩阵 G[i,j] = (x^(i), x^(j))</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-sm">
                    <thead>
                      <tr>
                        <th className="p-2 border border-slate-300 bg-slate-100"></th>
                        {exampleData.map((_, j) => (
                          <th key={j} className="p-2 border border-slate-300 bg-slate-100 font-mono">
                            x^({j+1})
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {gramMatrix.map((row, i) => (
                        <tr key={i}>
                          <th className="p-2 border border-slate-300 bg-slate-100 font-mono">
                            x^({i+1})
                          </th>
                          {row.map((value, j) => (
                            <td 
                              key={j} 
                              className="p-2 border border-slate-300 font-mono"
                              style={{
                                backgroundColor: `rgba(99, 102, 241, ${Math.abs(value) / 30})`,
                                fontWeight: i === j ? 'bold' : 'normal'
                              }}
                            >
                              {value.toFixed(1)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  • 对角线：x^(i)·x^(i) = ||x^(i)||²<br/>
                  • 对称矩阵：G[i,j] = G[j,i]<br/>
                  • 半正定矩阵（所有特征值≥0）
                </div>
              </div>
            </div>

            {/* 内积计算示例 */}
            <div className="mt-4 bg-white rounded-lg p-4">
              <div className="font-semibold text-indigo-900 mb-2">内积计算示例</div>
              <div className="text-sm space-y-2 font-mono">
                <div className="text-slate-700">
                  G[1,1] = x^(1)·x^(1) = [{exampleData[0].x.join(', ')}]·[{exampleData[0].x.join(', ')}] 
                  = {exampleData[0].x[0]}×{exampleData[0].x[0]} + {exampleData[0].x[1]}×{exampleData[0].x[1]} 
                  = {gramMatrix[0][0]}
                </div>
                <div className="text-slate-700">
                  G[1,2] = x^(1)·x^(2) = [{exampleData[0].x.join(', ')}]·[{exampleData[1].x.join(', ')}] 
                  = {exampleData[0].x[0]}×{exampleData[1].x[0]} + {exampleData[0].x[1]}×{exampleData[1].x[1]} 
                  = {gramMatrix[0][1]}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 关键洞察总结 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">💡 对偶问题的关键洞察</h5>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">原始问题 vs 对偶问题</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• <strong>原始：</strong>min<sub>w,b</sub> ||w||², n个约束</div>
              <div>• <strong>对偶：</strong>max<sub>λ</sub> L(λ), 简单约束</div>
              <div>• 原始：D维优化变量（w的维度）</div>
              <div>• 对偶：n维优化变量（样本数）</div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">为什么要对偶化？</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 只涉及<strong>内积(x^(i)·x^(j))</strong></div>
              <div>• 便于引入<strong>核函数</strong>（核技巧）</div>
              <div>• 高维空间无需显式计算w</div>
              <div>• KKT条件揭示<strong>稀疏性</strong></div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">格拉姆矩阵性质</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• n×n对称矩阵</div>
              <div>• 元素 G[i,j] = (x^(i), x^(j))</div>
              <div>• 对角线 = ||x^(i)||²</div>
              <div>• 半正定（特征值≥0）</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">最终决策函数</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• f(x) = Σλᵢy^(i)(x^(i)·x) + b</div>
              <div>• 只依赖<strong>支持向量</strong></div>
              <div>• 非支持向量：λᵢ = 0</div>
              <div>• 分类 = sign(f(x))</div>
            </div>
          </div>
        </div>
      </div>

      {/* KKT条件详解 */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <h5 className="text-md font-bold text-green-900 mb-3">📋 KKT条件（Karush-Kuhn-Tucker）</h5>
        <div className="grid md:grid-cols-2 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-2">原始可行性</div>
            <div className="font-mono text-slate-700 bg-slate-50 rounded p-2 mb-1">
              y^(i)(w^T x^(i) + b) - 1 ≥ 0, ∀i
            </div>
            <div className="text-slate-600">所有数据点在间隔外或间隔上</div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-2">对偶可行性</div>
            <div className="font-mono text-slate-700 bg-slate-50 rounded p-2 mb-1">
              λᵢ ≥ 0, ∀i
            </div>
            <div className="text-slate-600">拉格朗日乘子非负</div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-2">互补松弛条件</div>
            <div className="font-mono text-slate-700 bg-slate-50 rounded p-2 mb-1">
              λᵢ[y^(i)(w^T x^(i) + b) - 1] = 0
            </div>
            <div className="text-slate-600">
              λᵢ {`>`} 0 ⟺ 支持向量<br/>
              λᵢ = 0 ⟺ 非支持向量
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-2">平稳性条件</div>
            <div className="font-mono text-slate-700 bg-slate-50 rounded p-2 mb-1">
              ∂L/∂w = 0, ∂L/∂b = 0
            </div>
            <div className="text-slate-600">梯度为零（公式26-27）</div>
          </div>
        </div>
      </div>
    </div>
  );
}
