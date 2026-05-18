'use client';
import { useState } from 'react';

export default function MLPipelinePlay() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { name: '数据收集', icon: '📊', desc: '获取原始数据 X, y', color: '#3b82f6' },
    { name: '数据预处理', icon: '🧹', desc: '清洗、标准化、特征工程', color: '#10b981' },
    { name: '模型选择', icon: '🔧', desc: '选择合适的算法', color: '#f59e0b' },
    { name: '训练', icon: '🎯', desc: '最小化损失函数', color: '#ef4444' },
    { name: '评估', icon: '📈', desc: '验证集/测试集评估', color: '#8b5cf6' },
    { name: '部署', icon: '🚀', desc: '上线预测服务', color: '#ec4899' },
  ];

  const details = {
    0: ['• 结构化数据（表格）', '• 非结构化数据（图像、文本）', '• 标注数据（监督学习）'],
    1: ['• 缺失值处理', '• 标准化/归一化', '• 特征选择 (PCA)', '• 数据增强'],
    2: ['• 线性模型 vs 非线性', '• 参数模型 vs 非参数', '• 复杂度与过拟合权衡'],
    3: ['• 梯度下降优化', '• 正则化防止过拟合', '• 交叉验证调参'],
    4: ['• 准确率、召回率、F1', '• MSE、R²（回归）', '• 混淆矩阵、ROC曲线'],
    5: ['• 模型序列化', '• API 服务', '• 持续监控与更新'],
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 机器学习流程</h3>
        <p className="text-sm text-slate-500">从数据到部署的完整管道</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {/* Pipeline steps */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex flex-wrap gap-2">
              {steps.map((step, i) => (
                <button key={i} onClick={() => setActiveStep(i)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    activeStep === i 
                      ? 'text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  style={{ backgroundColor: activeStep === i ? step.color : undefined }}>
                  <span>{step.icon}</span>
                  <span>{step.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active step detail */}
          <div className="rounded-lg p-4" 
            style={{ backgroundColor: steps[activeStep].color + '20', borderLeft: `4px solid ${steps[activeStep].color}` }}>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{steps[activeStep].icon}</span>
              <div>
                <div className="text-lg font-bold" style={{ color: steps[activeStep].color }}>
                  {steps[activeStep].name}
                </div>
                <div className="text-sm text-slate-600">{steps[activeStep].desc}</div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">关键操作</div>
            <div className="space-y-1">
              {details[activeStep as keyof typeof details].map((d, i) => (
                <div key={i} className="text-xs text-slate-600 py-1 px-2 bg-slate-50 rounded">
                  {d}
                </div>
              ))}
            </div>
          </div>

          {/* Linear algebra connections */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">线性代数连接</div>
            <div className="text-xs text-slate-600 space-y-1">
              {activeStep === 0 && <div>• 数据矩阵 X ∈ ℝⁿˣᵈ</div>}
              {activeStep === 1 && <div>• 标准化: Z = (X - μ) / σ</div>}
              {activeStep === 1 && <div>• PCA: 协方差矩阵特征分解</div>}
              {activeStep === 2 && <div>• 线性模型: y = Xβ</div>}
              {activeStep === 3 && <div>• 正规方程: β = (XᵀX)⁻¹Xᵀy</div>}
              {activeStep === 3 && <div>• 梯度: ∇L = Xᵀ(Xβ - y)</div>}
              {activeStep === 4 && <div>• 误差向量: e = y - ŷ</div>}
              {activeStep === 5 && <div>• 矩阵运算加速预测</div>}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="text-sm text-slate-600 text-center mb-3">流程可视化</div>
          <svg viewBox="0 0 280 300" className="w-full">
            <defs>
              <marker id="arrowPL" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#94a3b8" />
              </marker>
            </defs>

            {/* Flow diagram */}
            {steps.map((step, i) => {
              const row = Math.floor(i / 2);
              const col = i % 2;
              const x = 50 + col * 130;
              const y = 40 + row * 90;
              const isActive = activeStep === i;
              
              return (
                <g key={i} onClick={() => setActiveStep(i)} style={{ cursor: 'pointer' }}>
                  <rect x={x} y={y} width="100" height="60" rx="8"
                    fill={isActive ? step.color : '#f1f5f9'}
                    stroke={step.color} strokeWidth={isActive ? 3 : 1} />
                  <text x={x + 50} y={y + 25} fontSize="16" textAnchor="middle">{step.icon}</text>
                  <text x={x + 50} y={y + 45} fontSize="10" textAnchor="middle"
                    fill={isActive ? 'white' : '#64748b'} fontWeight={isActive ? 'bold' : 'normal'}>
                    {step.name}
                  </text>
                </g>
              );
            })}

            {/* Arrows */}
            <line x1="150" y1="70" x2="180" y2="70" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />
            <line x1="100" y1="100" x2="100" y2="130" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />
            <line x1="150" y1="160" x2="180" y2="160" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />
            <line x1="230" y1="100" x2="230" y2="130" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />
            <line x1="100" y1="190" x2="100" y2="220" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />
            <line x1="150" y1="250" x2="180" y2="250" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowPL)" />

            {/* Feedback loop */}
            <path d="M 230 280 Q 260 280 260 200 Q 260 120 230 100"
              fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
            <text x="265" y="190" fontSize="8" fill="#94a3b8" transform="rotate(90 265 190)">迭代改进</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>线性代数是核心</strong>：从数据表示到模型训练，矩阵运算贯穿机器学习全流程。
      </div>
    </div>
  );
}
