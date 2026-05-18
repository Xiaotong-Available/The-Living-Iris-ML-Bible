'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function GaussianDecisionBoundary() {
  const [showBoundary, setShowBoundary] = useState(true);
  const [showContours, setShowContours] = useState(true);

  // 类别参数
  const classParams = {
    C1: { name: 'Setosa', color: '#ef4444', mu1: 5.0, sigma1: 0.35, mu2: 3.4, sigma2: 0.38, prior: 1/3 },
    C2: { name: 'Versicolor', color: '#3b82f6', mu1: 5.9, sigma1: 0.52, mu2: 2.8, sigma2: 0.31, prior: 1/3 },
    C3: { name: 'Virginica', color: '#94a3b8', mu1: 6.6, sigma1: 0.64, mu2: 3.0, sigma2: 0.32, prior: 1/3 }
  };

  // 生成训练数据
  const trainingData = useMemo(() => {
    const data: { x1: number; x2: number; label: 'C1' | 'C2' | 'C3' }[] = [];
    
    ['C1', 'C2', 'C3'].forEach((cls) => {
      const params = classParams[cls as 'C1' | 'C2' | 'C3'];
      for (let i = 0; i < 50; i++) {
        const x1 = params.mu1 + (Math.random() - 0.5) * params.sigma1 * 4;
        const x2 = params.mu2 + (Math.random() - 0.5) * params.sigma2 * 4;
        data.push({ x1, x2, label: cls as 'C1' | 'C2' | 'C3' });
      }
    });
    
    return data;
  }, []);

  // 计算决策函数
  const classify = (x1: number, x2: number) => {
    let maxProb = -Infinity;
    let bestClass: 'C1' | 'C2' | 'C3' = 'C1';

    ['C1', 'C2', 'C3'].forEach((cls) => {
      const params = classParams[cls as 'C1' | 'C2' | 'C3'];
      
      // 联合概率 = 先验 × 似然
      const likelihood = Math.exp(
        -Math.pow(x1 - params.mu1, 2) / (2 * params.sigma1 * params.sigma1) -
        Math.pow(x2 - params.mu2, 2) / (2 * params.sigma2 * params.sigma2)
      ) / (2 * Math.PI * params.sigma1 * params.sigma2);
      
      const joint = params.prior * likelihood;
      
      if (joint > maxProb) {
        maxProb = joint;
        bestClass = cls as 'C1' | 'C2' | 'C3';
      }
    });

    return bestClass;
  };

  // 生成决策边界
  const generateDecisionBoundary = () => {
    const xMin = 4.0, xMax = 8.0, yMin = 2.0, yMax = 4.5;
    const gridSize = 100;
    const boundaries: { x: number; y: number }[] = [];

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = xMin + (xMax - xMin) * i / gridSize;
        const x2 = yMin + (yMax - yMin) * j / gridSize;
        
        const cls = classify(x1, x2);
        const clsRight = classify(x1 + (xMax - xMin) / gridSize, x2);
        const clsUp = classify(x1, x2 + (yMax - yMin) / gridSize);
        
        if (cls !== clsRight || cls !== clsUp) {
          boundaries.push({ x: x1, y: x2 });
        }
      }
    }

    return boundaries;
  };

  const decisionBoundaries = useMemo(() => generateDecisionBoundary(), []);

  // 坐标转换
  const toSVG = (x1: number, x2: number, width: number, height: number) => {
    const xMin = 4.0, xMax = 8.0, yMin = 2.0, yMax = 4.5;
    return {
      x: ((x1 - xMin) / (xMax - xMin)) * width + 50,
      y: height - ((x2 - yMin) / (yMax - yMin)) * height + 50
    };
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showBoundary}
              onChange={(e) => setShowBoundary(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-medium text-slate-700">显示决策边界</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showContours}
              onChange={(e) => setShowContours(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-medium text-slate-700">显示区域着色</span>
          </label>
        </div>
      </div>

      {/* 决策边界可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图28. 鸢尾花分类预测，朴素贝叶斯决策边界，基于高斯分布
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
          <svg width="700" height="600" viewBox="0 0 700 600" className="mx-auto">
            {/* 背景区域着色 */}
            {showContours && (
              <g opacity="0.2">
                {Array.from({ length: 80 }, (_, i) => 
                  Array.from({ length: 60 }, (_, j) => {
                    const x1 = 4.0 + (8.0 - 4.0) * i / 80;
                    const x2 = 2.0 + (4.5 - 2.0) * j / 60;
                    const cls = classify(x1, x2);
                    const pos = toSVG(x1, x2, 600, 500);
                    return (
                      <rect
                        key={`${i}-${j}`}
                        x={pos.x}
                        y={pos.y}
                        width="8"
                        height="9"
                        fill={classParams[cls].color}
                        opacity="0.3"
                      />
                    );
                  })
                )}
              </g>
            )}

            {/* 训练数据点 */}
            <g>
              {trainingData.map((point, idx) => {
                const pos = toSVG(point.x1, point.x2, 600, 500);
                return (
                  <circle
                    key={idx}
                    cx={pos.x}
                    cy={pos.y}
                    r="3"
                    fill={classParams[point.label].color}
                    opacity="0.7"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                );
              })}
            </g>

            {/* 决策边界 */}
            {showBoundary && (
              <g>
                {decisionBoundaries.map((point, idx) => {
                  const pos = toSVG(point.x, point.y, 600, 500);
                  return (
                    <circle
                      key={idx}
                      cx={pos.x}
                      cy={pos.y}
                      r="1.5"
                      fill="#1e40af"
                      opacity="0.8"
                    />
                  );
                })}
              </g>
            )}

            {/* 坐标轴 */}
            <g>
              <line x1="50" y1="550" x2="650" y2="550" stroke="#64748b" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="550" stroke="#64748b" strokeWidth="2" />
              
              {/* X轴刻度 */}
              {[4, 5, 6, 7, 8].map(val => {
                const pos = toSVG(val, 2.0, 600, 500);
                return (
                  <g key={val}>
                    <line x1={pos.x} y1="550" x2={pos.x} y2="560" stroke="#64748b" strokeWidth="1" />
                    <text x={pos.x} y="575" fontSize="12" fill="#64748b" textAnchor="middle">{val}</text>
                  </g>
                );
              })}
              
              {/* Y轴刻度 */}
              {[2.0, 2.5, 3.0, 3.5, 4.0, 4.5].map(val => {
                const pos = toSVG(4.0, val, 600, 500);
                return (
                  <g key={val}>
                    <line x1="50" y1={pos.y} x2="40" y2={pos.y} stroke="#64748b" strokeWidth="1" />
                    <text x="30" y={pos.y + 4} fontSize="12" fill="#64748b" textAnchor="end">{val.toFixed(1)}</text>
                  </g>
                );
              })}
              
              {/* 轴标签 */}
              <text x="350" y="595" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                Sepal length, x₁ (cm)
              </text>
              <text x="20" y="300" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90, 20, 300)">
                Sepal width, x₂ (cm)
              </text>
            </g>

            {/* 图例 */}
            <g transform="translate(520, 80)">
              <rect x="0" y="0" width="140" height="120" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="4" />
              
              {[
                { label: 'Setosa, C₁', color: classParams.C1.color, y: 20 },
                { label: 'Versicolor, C₂', color: classParams.C2.color, y: 50 },
                { label: 'Virginica, C₃', color: classParams.C3.color, y: 80 }
              ].map((item, idx) => (
                <g key={idx}>
                  <circle cx="20" cy={item.y} r="5" fill={item.color} opacity="0.7" />
                  <text x="35" y={item.y + 4} fontSize="11" fill="#475569">{item.label}</text>
                </g>
              ))}
              
              <line x1="10" y1="105" x2="30" y2="105" stroke="#1e40af" strokeWidth="2" />
              <text x="35" y="109" fontSize="11" fill="#475569">Decision boundary</text>
            </g>

            {/* 标题 */}
            <text x="350" y="25" fontSize="16" fill="#1e40af" textAnchor="middle" fontWeight="bold">
              Gaussian Naive Bayes 决策边界
            </text>
          </svg>

          {/* 说明 */}
          <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-sm text-blue-900">
              <strong>💡 决策边界分析：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>
                  • <strong>背景着色：</strong>显示特征空间被划分为三个决策区域
                </div>
                <div>
                  • <strong>决策边界：</strong>蓝色曲线，分隔不同类别的决策区域
                </div>
                <div>
                  • <strong>数据点：</strong>训练样本的分布，颜色对应类别
                </div>
                <div>
                  • <strong>分类规则：</strong>ŷ = arg max [p(C<sub>k</sub>) × f(x|C<sub>k</sub>)]
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* sklearn代码示例 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p><strong>💻 sklearn实现（图28）：</strong></p>
          <div className="bg-white rounded-lg p-3 mt-2 font-mono text-xs overflow-x-auto">
            <pre className="text-slate-800">
{`from sklearn.naive_bayes import GaussianNB

# 创建高斯朴素贝叶斯分类器
gnb = GaussianNB()

# 训练模型
gnb.fit(X_train, y_train)

# 预测
y_pred = gnb.predict(X_test)

# 决策边界可视化
# 网格评估每个点的类别，绘制决策边界`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
