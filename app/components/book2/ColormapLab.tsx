'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type DataType = 'sequential' | 'diverging' | 'cyclic' | 'categorical';

const ColormapLab = () => {
  const [selectedColormap, setSelectedColormap] = useState('viridis');
  const [dataType, setDataType] = useState<DataType>('sequential');
  const [showFeedback, setShowFeedback] = useState(false);
  const [interactionHistory, setInteractionHistory] = useState<string[]>([]);

  // 生成不同类型的测试数据
  const generateData = (type: DataType) => {
    const size = 20;
    const data: number[][] = [];
    
    for (let i = 0; i < size; i++) {
      const row: number[] = [];
      for (let j = 0; j < size; j++) {
        if (type === 'sequential') {
          // 单调递增数据
          row.push(i * size + j);
        } else if (type === 'diverging') {
          // 中心发散数据
          const centerX = size / 2;
          const centerY = size / 2;
          const dist = Math.sqrt((i - centerX) ** 2 + (j - centerY) ** 2);
          row.push(dist - size / 2);
        } else if (type === 'cyclic') {
          // 周期性数据（角度）
          const angle = Math.atan2(i - size / 2, j - size / 2);
          row.push(angle);
        } else {
          // 分类数据
          row.push(Math.floor(Math.random() * 5));
        }
      }
      data.push(row);
    }
    return data;
  };

  const data = useMemo(() => generateData(dataType), [dataType]);

  // 色谱定义
  const colormaps = {
    sequential: ['viridis', 'plasma', 'inferno', 'magma', 'Blues', 'Reds'],
    diverging: ['RdBu_r', 'coolwarm', 'seismic', 'RdYlBu_r', 'PuOr', 'BrBG'],
    cyclic: ['twilight', 'hsv', 'twilight_shifted'],
    categorical: ['tab10', 'Set1', 'Set2', 'Paired', 'Dark2'],
  };

  // 色谱颜色映射（简化版）
  const getColorForValue = (value: number, min: number, max: number, cmap: string) => {
    const normalized = (value - min) / (max - min);
    const colorMaps: Record<string, string[]> = {
      'viridis': ['#440154', '#31688e', '#35b779', '#fde724'],
      'plasma': ['#0d0887', '#b12a90', '#f2844b', '#f0f921'],
      'RdBu_r': ['#b2182b', '#ef8a62', '#f7f7f7', '#67a9cf', '#2166ac'],
      'coolwarm': ['#3b4cc0', '#7788ee', '#dddddd', '#f4a582', '#b40426'],
      'twilight': ['#e2d9e2', '#9ebbc9', '#6785be', '#2f4b9e', '#412446', '#a23f4f'],
      'Blues': ['#f7fbff', '#deebf7', '#9ecae1', '#4292c6', '#08519c'],
      'tab10': ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b'],
    };

    const colors = colorMaps[cmap] || colorMaps['viridis'];
    const idx = Math.floor(normalized * (colors.length - 1));
    return colors[Math.max(0, Math.min(idx, colors.length - 1))];
  };

  const flatData = data.flat();
  const min = Math.min(...flatData);
  const max = Math.max(...flatData);

  // 智能识别色谱适配性
  const analyzeColormapFit = (cmap: string, type: DataType) => {
    const analysis = {
      score: 0,
      issues: [] as string[],
      recommendations: [] as string[],
    };

    if (type === 'sequential') {
      if (colormaps.sequential.includes(cmap)) {
        analysis.score = 100;
        analysis.recommendations.push('✅ 完美匹配！顺序型色谱适合单调数据');
      } else if (colormaps.diverging.includes(cmap)) {
        analysis.score = 40;
        analysis.issues.push('⚠️ 发散型色谱会在中间产生误导性高亮');
        analysis.recommendations.push('建议使用 viridis 或 plasma');
      } else {
        analysis.score = 20;
        analysis.issues.push('❌ 此色谱不适合顺序数据');
      }
    } else if (type === 'diverging') {
      if (colormaps.diverging.includes(cmap)) {
        analysis.score = 100;
        analysis.recommendations.push('✅ 完美匹配！发散型色谱突出正负差异');
      } else {
        analysis.score = 30;
        analysis.issues.push('⚠️ 无法突出中心值（零点）');
        analysis.recommendations.push('建议使用 RdBu_r 或 coolwarm');
      }
    } else if (type === 'cyclic') {
      if (colormaps.cyclic.includes(cmap)) {
        analysis.score = 100;
        analysis.recommendations.push('✅ 完美匹配！循环色谱首尾颜色相同');
      } else {
        analysis.score = 25;
        analysis.issues.push('❌ 首尾颜色不连续，会产生伪边界');
        analysis.recommendations.push('建议使用 twilight 或 hsv');
      }
    } else {
      if (colormaps.categorical.includes(cmap)) {
        analysis.score = 100;
        analysis.recommendations.push('✅ 完美匹配！离散色谱用于分类数据');
      } else {
        analysis.score = 50;
        analysis.issues.push('⚠️ 连续色谱在分类数据上会产生误导');
      }
    }

    return analysis;
  };

  const analysis = analyzeColormapFit(selectedColormap, dataType);

  const handleColormapChange = (cmap: string) => {
    setSelectedColormap(cmap);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 500);
    
    // 记录交互历史
    const newEntry = `${new Date().toLocaleTimeString()}: 切换到 ${cmap}`;
    setInteractionHistory([...interactionHistory.slice(-4), newEntry]);
  };

  const cellSize = 18;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎨 色谱实验室（Colormap Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过直接操作理解色谱类型与数据类型的匹配关系
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 交互可视化区域 */}
          <div className="space-y-4">
            {/* 数据热图 */}
            <motion.div
              key={`${dataType}-${selectedColormap}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg 
                width={data[0].length * cellSize} 
                height={data.length * cellSize}
                className="border-2 border-slate-300 rounded-lg"
              >
                {data.map((row, i) =>
                  row.map((value, j) => (
                    <motion.rect
                      key={`${i}-${j}`}
                      x={j * cellSize}
                      y={i * cellSize}
                      width={cellSize}
                      height={cellSize}
                      fill={getColorForValue(value, min, max, selectedColormap)}
                      stroke="#e5e7eb"
                      strokeWidth={0.5}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: (i + j) * 0.001 }}
                    />
                  ))
                )}
              </svg>

              {/* 即时反馈动画 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-green-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 数据类型切换 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">数据类型选择</h4>
              <div className="grid grid-cols-2 gap-2">
                {(['sequential', 'diverging', 'cyclic', 'categorical'] as DataType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setDataType(type);
                      setShowFeedback(true);
                      setTimeout(() => setShowFeedback(false), 300);
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      dataType === type
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    {type === 'sequential' && '📈 顺序型'}
                    {type === 'diverging' && '🎯 发散型'}
                    {type === 'cyclic' && '🔄 循环型'}
                    {type === 'categorical' && '🏷️ 分类型'}
                  </button>
                ))}
              </div>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 切换不同数据类型，观察哪些色谱更合适</li>
                <li>• 注意发散型数据的中心值如何被突出</li>
                <li>• 观察循环型数据的首尾连续性</li>
                <li>• 尝试"错误"搭配，理解为什么不合适</li>
              </ul>
            </div>
          </div>

          {/* 控制和分析区域 */}
          <div className="space-y-4">
            {/* 智能分析 */}
            <motion.div
              key={`${selectedColormap}-${dataType}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border-2 ${
                analysis.score >= 80
                  ? 'bg-green-50 border-green-500'
                  : analysis.score >= 50
                  ? 'bg-amber-50 border-amber-500'
                  : 'bg-red-50 border-red-500'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="text-2xl">
                  {analysis.score >= 80 ? '✅' : analysis.score >= 50 ? '⚠️' : '❌'}
                </div>
                <div>
                  <div className="font-bold text-lg">适配性评分: {analysis.score}/100</div>
                  <div className="text-xs opacity-75">
                    {selectedColormap} × {dataType}
                  </div>
                </div>
              </div>

              {analysis.issues.length > 0 && (
                <div className="space-y-1 mb-2">
                  {analysis.issues.map((issue, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-sm"
                    >
                      {issue}
                    </motion.div>
                  ))}
                </div>
              )}

              {analysis.recommendations.length > 0 && (
                <div className="space-y-1">
                  {analysis.recommendations.map((rec, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (analysis.issues.length + i) * 0.1 }}
                      className="text-sm font-semibold"
                    >
                      {rec}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* 色谱选择 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">选择色谱</h4>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {Object.entries(colormaps).map(([category, cmaps]) => (
                  <div key={category}>
                    <div className="text-xs text-slate-500 mb-1 capitalize">{category}</div>
                    <div className="grid grid-cols-2 gap-2">
                      {cmaps.map((cmap) => (
                        <motion.button
                          key={cmap}
                          onClick={() => handleColormapChange(cmap)}
                          className={`px-2 py-2 rounded text-xs transition-all ${
                            selectedColormap === cmap
                              ? 'ring-2 ring-purple-500 bg-purple-50'
                              : 'bg-slate-50 hover:bg-slate-100'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {cmap}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 交互历史 */}
            {interactionHistory.length > 0 && (
              <div className="p-3 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">📜 操作历史</h4>
                <div className="space-y-1">
                  {interactionHistory.map((entry, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-xs text-slate-600"
                    >
                      {entry}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* 学习要点 */}
            <div className="p-4 bg-indigo-50 rounded-lg text-sm">
              <h4 className="font-semibold text-indigo-900 mb-2">💡 关键洞察</h4>
              <div className="space-y-2 text-indigo-800 text-xs">
                <div><strong>Sequential（顺序型）</strong>：单方向渐变，如 viridis</div>
                <div><strong>Diverging（发散型）</strong>：中心对称，如 RdBu_r</div>
                <div><strong>Cyclic（循环型）</strong>：首尾相连，如 twilight</div>
                <div><strong>Categorical（分类型）</strong>：离散颜色，如 tab10</div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部理论说明 */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200"
        >
          <h4 className="font-semibold text-blue-900 mb-4 text-lg">📚 色谱-数据匹配原则</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-3 rounded-lg">
                <div className="font-semibold text-slate-800 mb-1">✅ 正确匹配示例</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 温度数据 → viridis（顺序型）</li>
                  <li>• 偏差数据 → RdBu_r（发散型）</li>
                  <li>• 角度数据 → twilight（循环型）</li>
                  <li>• 类别数据 → tab10（分类型）</li>
                </ul>
              </div>

              <div className="bg-white p-3 rounded-lg">
                <div className="font-semibold text-slate-800 mb-1">💡 选择依据</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• <strong>数据特性</strong>：单调/对称/周期/离散</li>
                  <li>• <strong>感知均匀性</strong>：viridis优于jet</li>
                  <li>• <strong>色盲友好</strong>：避免红绿组合</li>
                  <li>• <strong>打印友好</strong>：避免纯黄纯青</li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-3 rounded-lg">
                <div className="font-semibold text-slate-800 mb-1">❌ 常见错误</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• 顺序数据用发散色谱 → 中心被误导性强调</li>
                  <li>• 循环数据用顺序色谱 → 产生伪边界</li>
                  <li>• 分类数据用连续色谱 → 暗示不存在的顺序</li>
                  <li>• 使用jet/rainbow → 感知不均匀，色盲不友好</li>
                </ul>
              </div>

              <div className="bg-white p-3 rounded-lg">
                <div className="font-semibold text-slate-800 mb-1">🔬 验证方法</div>
                <ul className="text-xs text-slate-600 space-y-1">
                  <li>• <strong>灰度测试</strong>：转为灰度看感知是否均匀</li>
                  <li>• <strong>色盲模拟</strong>：使用工具检查可访问性</li>
                  <li>• <strong>打印预览</strong>：检查打印效果</li>
                  <li>• <strong>用户测试</strong>：询问他人理解是否正确</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-100 rounded text-sm text-blue-900">
            <strong>🎯 实验目标</strong>：通过"做中学"建立色谱选择的直觉。
            观察不同搭配的效果，理解为什么某些组合有效，某些组合会误导。
            这是数据可视化的核心技能之一。
          </div>
        </motion.div>

        {/* Python代码示例 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>
{`import matplotlib.pyplot as plt
import numpy as np

# 选择合适的色谱
data_type = '${dataType}'
if data_type == 'sequential':
    cmap = 'viridis'  # 或 plasma, inferno, magma
elif data_type == 'diverging':
    cmap = 'RdBu_r'   # 或 coolwarm, seismic
elif data_type == 'cyclic':
    cmap = 'twilight' # 或 hsv
else:
    cmap = 'tab10'    # 或 Set1, Set2

# 绘制热图
plt.imshow(data, cmap=cmap)
plt.colorbar()`}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default ColormapLab;
