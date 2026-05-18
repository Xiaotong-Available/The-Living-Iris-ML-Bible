'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type DataType = 'correlation' | 'confusion' | 'random' | 'gradient';
type ColormapType = 'viridis' | 'coolwarm' | 'hot' | 'RdBu';

const HeatmapLab = () => {
  const [dataType, setDataType] = useState<DataType>('correlation');
  const [colormapType, setColormapType] = useState<ColormapType>('viridis');
  const [showValues, setShowValues] = useState(false);
  const [showColorbar, setShowColorbar] = useState(true);
  const [matrixSize, setMatrixSize] = useState(8);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成矩阵数据
  const matrixData = useMemo(() => {
    const size = matrixSize;
    const data: number[][] = [];
    
    for (let i = 0; i < size; i++) {
      const row: number[] = [];
      for (let j = 0; j < size; j++) {
        let value = 0;
        
        if (dataType === 'correlation') {
          // 相关性矩阵：对角线为1，其他为相关系数
          if (i === j) {
            value = 1;
          } else {
            value = Math.cos((i - j) * Math.PI / 4) * 0.8;
          }
        } else if (dataType === 'confusion') {
          // 混淆矩阵：对角线高，非对角线低
          if (i === j) {
            value = 80 + Math.random() * 20;
          } else {
            value = Math.random() * 10;
          }
        } else if (dataType === 'random') {
          value = Math.random();
        } else {
          // 梯度：从左上到右下递增
          value = (i + j) / (2 * (size - 1));
        }
        
        row.push(value);
      }
      data.push(row);
    }
    
    return data;
  }, [dataType, matrixSize]);

  // 获取数值范围
  const { minVal, maxVal } = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    
    matrixData.forEach(row => {
      row.forEach(val => {
        min = Math.min(min, val);
        max = Math.max(max, val);
      });
    });
    
    return { minVal: min, maxVal: max };
  }, [matrixData]);

  // 获取颜色
  const getColor = (value: number, cmap: ColormapType) => {
    const normalized = (value - minVal) / (maxVal - minVal);
    
    if (cmap === 'viridis') {
      const h = 240 + normalized * 120;
      return `hsl(${h}, 70%, ${40 + normalized * 40}%)`;
    } else if (cmap === 'coolwarm') {
      if (normalized < 0.5) {
        const t = normalized * 2;
        return `rgb(${59 + (220 - 59) * t}, ${76 + (220 - 76) * t}, ${192 + (237 - 192) * t})`;
      } else {
        const t = (normalized - 0.5) * 2;
        return `rgb(${220 + (178 - 220) * t}, ${220 + (10 - 220) * t}, ${237 + (10 - 237) * t})`;
      }
    } else if (cmap === 'hot') {
      if (normalized < 0.33) {
        return `rgb(${normalized * 3 * 255}, 0, 0)`;
      } else if (normalized < 0.67) {
        return `rgb(255, ${(normalized - 0.33) * 3 * 255}, 0)`;
      } else {
        return `rgb(255, 255, ${(normalized - 0.67) * 3 * 255})`;
      }
    } else {
      // RdBu
      if (normalized < 0.5) {
        const t = normalized * 2;
        return `rgb(${5 + (220 - 5) * (1 - t)}, ${48 + (220 - 48) * (1 - t)}, ${97 + (237 - 97) * (1 - t)})`;
      } else {
        const t = (normalized - 0.5) * 2;
        return `rgb(${220 + (178 - 220) * t}, ${220 + (10 - 220) * t}, ${237 + (10 - 237) * t})`;
      }
    }
  };

  // 智能分析
  const analyzeData = () => {
    const insights = [];
    const suggestions = [];
    
    if (dataType === 'correlation') {
      insights.push('📊 相关性矩阵：对角线为1（完全相关）');
      insights.push('🔄 对称矩阵：ρ(i,j) = ρ(j,i)');
      suggestions.push('推荐colormap: coolwarm（发散型）');
    } else if (dataType === 'confusion') {
      insights.push('🎯 混淆矩阵：对角线为正确分类');
      insights.push('⚠️ 非对角线为误分类');
      suggestions.push('推荐colormap: viridis（顺序型）');
    } else if (dataType === 'random') {
      insights.push('🎲 随机矩阵：无明显模式');
      suggestions.push('适合测试不同colormap效果');
    } else {
      insights.push('📈 梯度矩阵：从左上到右下递增');
      suggestions.push('推荐colormap: hot（顺序型）');
    }
    
    if (matrixSize < 5) {
      suggestions.push('⚠️ 矩阵过小，难以观察模式');
    } else if (matrixSize > 12) {
      suggestions.push('💡 矩阵较大，建议关闭数值显示');
    }
    
    return { insights, suggestions };
  };

  const analysis = analyzeData();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  const cellSize = Math.min(40, 320 / matrixSize);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🔥 热图实验室（Heatmap Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过调整参数，理解热图如何用颜色编码展示矩阵数据
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${dataType}-${colormapType}-${matrixSize}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="border-2 border-slate-300 rounded-lg bg-white p-4">
                <div className="flex justify-center">
                  <svg 
                    width={cellSize * matrixSize + 40} 
                    height={cellSize * matrixSize + 40}
                  >
                    {/* 热图单元格 */}
                    {matrixData.map((row, i) => 
                      row.map((value, j) => (
                        <motion.g key={`cell-${i}-${j}`}>
                          <motion.rect
                            x={20 + j * cellSize}
                            y={20 + i * cellSize}
                            width={cellSize - 1}
                            height={cellSize - 1}
                            fill={getColor(value, colormapType)}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ 
                              delay: (i + j) * 0.02,
                              duration: 0.3 
                            }}
                          />
                          {showValues && cellSize > 25 && (
                            <text
                              x={20 + j * cellSize + cellSize / 2}
                              y={20 + i * cellSize + cellSize / 2 + 4}
                              textAnchor="middle"
                              fontSize={Math.min(10, cellSize / 3)}
                              fill={value > (minVal + maxVal) / 2 ? '#fff' : '#000'}
                            >
                              {value.toFixed(1)}
                            </text>
                          )}
                        </motion.g>
                      ))
                    )}

                    {/* 坐标轴标签 */}
                    {Array.from({ length: matrixSize }, (_, i) => (
                      <React.Fragment key={`label-${i}`}>
                        <text
                          x={10}
                          y={20 + i * cellSize + cellSize / 2 + 4}
                          fontSize={Math.min(10, cellSize / 3)}
                          textAnchor="end"
                          fill="#64748b"
                        >
                          {i}
                        </text>
                        <text
                          x={20 + i * cellSize + cellSize / 2}
                          y={15}
                          fontSize={Math.min(10, cellSize / 3)}
                          textAnchor="middle"
                          fill="#64748b"
                        >
                          {i}
                        </text>
                      </React.Fragment>
                    ))}
                  </svg>
                </div>

                {/* Colorbar */}
                {showColorbar && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-slate-600 mb-1">
                      <span>{minVal.toFixed(2)}</span>
                      <span>Colorbar</span>
                      <span>{maxVal.toFixed(2)}</span>
                    </div>
                    <div className="h-6 rounded flex">
                      {Array.from({ length: 50 }, (_, i) => {
                        const value = minVal + (i / 49) * (maxVal - minVal);
                        return (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              backgroundColor: getColor(value, colormapType)
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-orange-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg"
            >
              <h4 className="font-semibold text-orange-900 mb-2">🔍 数据洞察</h4>
              <div className="space-y-1 text-sm text-orange-800">
                {analysis.insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 space-y-1 text-sm text-orange-700">
                {analysis.suggestions.map((sug, i) => (
                  <div key={i}>{sug}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• 切换数据类型，观察不同矩阵特征</li>
                <li>• 尝试不同colormap，理解适用场景</li>
                <li>• 调整矩阵大小，观察细节变化</li>
                <li>• 开启数值显示，对比颜色编码</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 数据类型选择 */}
            <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border-2 border-orange-300">
              <h4 className="font-bold text-orange-900 mb-3 text-lg">📊 数据类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'correlation', label: '📊 相关性', desc: '特征关联矩阵' },
                  { value: 'confusion', label: '🎯 混淆矩阵', desc: '分类性能' },
                  { value: 'random', label: '🎲 随机', desc: '无模式数据' },
                  { value: 'gradient', label: '📈 梯度', desc: '平滑递增' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setDataType(type.value as DataType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      dataType === type.value
                        ? 'bg-orange-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-orange-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Colormap选择 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3 text-lg">🎨 Colormap</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'viridis', label: '🟦 Viridis', type: 'Sequential' },
                  { value: 'coolwarm', label: '🔵🔴 Coolwarm', type: 'Diverging' },
                  { value: 'hot', label: '🔥 Hot', type: 'Sequential' },
                  { value: 'RdBu', label: '🔴🔵 RdBu', type: 'Diverging' }
                ].map(cmap => (
                  <button
                    key={cmap.value}
                    onClick={() => {
                      setColormapType(cmap.value as ColormapType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      colormapType === cmap.value
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-purple-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{cmap.label}</div>
                    <div className="text-xs opacity-75 mt-1">{cmap.type}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数控制 */}
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-blue-900">矩阵大小</label>
                  <span className="text-blue-700 font-mono">{matrixSize}×{matrixSize}</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="16"
                  step="1"
                  value={matrixSize}
                  onChange={(e) => {
                    setMatrixSize(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* 显示选项 */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowValues(!showValues);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showValues ? 'bg-green-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showValues ? '✓ 显示数值' : '○ 显示数值'}
              </button>

              <button
                onClick={() => {
                  setShowColorbar(!showColorbar);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showColorbar ? 'bg-indigo-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showColorbar ? '✓ 显示Colorbar' : '○ 显示Colorbar'}
              </button>
            </div>

            {/* 数值统计 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📈 数值统计</h4>
              <div className="text-sm text-amber-800 space-y-1">
                <div className="flex justify-between">
                  <span>最小值:</span>
                  <span className="font-mono">{minVal.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>最大值:</span>
                  <span className="font-mono">{maxVal.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>范围:</span>
                  <span className="font-mono">{(maxVal - minVal).toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 热图理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">颜色编码原理</div>
                <div className="text-sm text-slate-600">
                  热图将数值映射到颜色，利用视觉系统的色彩感知能力快速识别数据模式。
                  <div className="mt-2 text-xs">
                    • 低值→冷色（蓝、绿）
                    <br/>
                    • 高值→暖色（红、黄）
                    <br/>
                    • 或使用感知均匀的colormap
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">Colormap类型</div>
                <div className="text-sm text-slate-600 text-xs">
                  <strong>Sequential</strong>（顺序）：单向递增数据
                  <br/>
                  <strong>Diverging</strong>（发散）：有中心值（如0）
                  <br/>
                  <strong>Qualitative</strong>（分类）：离散标签
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">应用场景</div>
                <div className="text-sm text-slate-600 text-xs">
                  • <strong>相关性矩阵</strong>：特征关联分析
                  <br/>
                  • <strong>混淆矩阵</strong>：分类性能评估
                  <br/>
                  • <strong>基因表达</strong>：生物信息学
                  <br/>
                  • <strong>地理数据</strong>：温度、降雨分布
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">设计建议</div>
                <div className="text-sm text-slate-600 text-xs">
                  ✓ 选择合适的colormap类型
                  <br/>
                  ✓ 考虑色盲友好性（viridis）
                  <br/>
                  ✓ 添加colorbar图例
                  <br/>
                  ✓ 矩阵较大时隐藏数值
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整参数，理解热图如何通过颜色编码传递信息。
            观察不同colormap的视觉效果，建立"数值→颜色"的映射直觉。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch11原文）</div>
          <pre>{`# ===== 示例1：使用seaborn绘制热图 =====
import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

# 加载鸢尾花数据
iris = load_iris()
X = iris.data
feature_names = ['Sepal length, $X_1$', 'Sepal width, $X_2$',
                 'Petal length, $X_3$', 'Petal width, $X_4$']

# 转换为DataFrame
X_df = pd.DataFrame(X, columns=feature_names)

# 绘制热图
fig, ax = plt.subplots(figsize=(3, 4))
sns.heatmap(X_df,
           cmap='RdYlBu_r',           # 色谱
           xticklabels=list(X_df.columns),
           yticklabels=False,         # 关闭纵轴标签
           cbar_kws={"orientation": "vertical"},
           vmin=0, vmax=8)
plt.title('Iris Dataset')
plt.show()


# ===== 示例2：聚类热图（带树状图） =====
sns.clustermap(X_df,
              cmap='RdYlBu_r',
              xticklabels=list(X_df.columns),
              yticklabels=False,
              figsize=(3, 6),
              vmin=0, vmax=8)
plt.show()


# ===== 示例3：格拉姆矩阵可视化 =====
# 计算格拉姆矩阵 G = X^T @ X
G = X.T @ X

fig, axs = plt.subplots(1, 5, figsize=(8, 3),
                       gridspec_kw={'width_ratios': [3, 0.5, 3, 0.5, 3]})

# G矩阵
plt.sca(axs[0])
sns.heatmap(G, cmap='RdYlBu_r',
           vmax=5000, vmin=0,
           annot=True, fmt=".0f",
           cbar_kws={'orientation': 'horizontal'},
           yticklabels=False,
           square='equal')
plt.title('$G$')

# 等号
plt.sca(axs[1])
plt.title('=')
plt.axis('off')

# X^T
plt.sca(axs[2])
sns.heatmap(X.T, cmap='RdYlBu_r',
           vmax=8, vmin=0,
           cbar_kws={'orientation': 'horizontal'},
           xticklabels=False,
           yticklabels=False)
plt.title('$X^T$')

# @符号
plt.sca(axs[3])
plt.title('@')
plt.axis('off')

# X
plt.sca(axs[4])
sns.heatmap(X, cmap='RdYlBu_r',
           vmax=8, vmin=0,
           cbar_kws={'orientation': 'horizontal'},
           xticklabels=False,
           yticklabels=False)
plt.title('$X$')
plt.show()


# ===== 示例4：Cholesky分解可视化 =====
# G = L @ L^T
L = np.linalg.cholesky(G)

fig, axs = plt.subplots(1, 5, figsize=(8, 3),
                       gridspec_kw={'width_ratios': [3, 0.5, 3, 0.5, 3]})

plt.sca(axs[0])
sns.heatmap(G, cmap='RdYlBu_r',
           vmax=5000, vmin=0,
           annot=True, fmt=".0f",
           square='equal')
plt.title('$G$')

plt.sca(axs[1])
plt.title('=')
plt.axis('off')

plt.sca(axs[2])
sns.heatmap(L, cmap='RdYlBu_r',
           annot=True,
           xticklabels=False,
           yticklabels=False)
plt.title('$L$')

plt.sca(axs[3])
plt.title('@')
plt.axis('off')

plt.sca(axs[4])
sns.heatmap(L.T, cmap='RdYlBu_r',
           annot=True,
           xticklabels=False,
           yticklabels=False)
plt.title('$L^T$')
plt.show()


# 💡 关键学习点：
# 1. seaborn.heatmap()：快速绘制热图，自动配色
# 2. clustermap()：带层次聚类的热图，自动排序
# 3. annot=True：在单元格中显示数值
# 4. cmap参数：选择色谱（RdYlBu_r红黄蓝翻转）
# 5. vmin/vmax：控制色谱范围，保证对比度`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default HeatmapLab;
