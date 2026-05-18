'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type EncodingChannel = 'position' | 'color' | 'size' | 'shape';
type DataFeature = 'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width' | 'species';

const ScatterEncodingLab = () => {
  const [xEncoding, setXEncoding] = useState<DataFeature>('sepal_length');
  const [yEncoding, setYEncoding] = useState<DataFeature>('sepal_width');
  const [colorEncoding, setColorEncoding] = useState<DataFeature>('species');
  const [sizeEncoding, setSizeEncoding] = useState<DataFeature | 'none'>('petal_width');
  const [showFeedback, setShowFeedback] = useState(false);
  const [dimensionCount, setDimensionCount] = useState(4);

  // 模拟鸢尾花数据（简化）
  const irisData = useMemo(() => {
    const species = ['setosa', 'versicolor', 'virginica'];
    const data = [];
    for (let i = 0; i < 30; i++) {
      const sp = species[Math.floor(i / 10)];
      data.push({
        sepal_length: 4.5 + Math.random() * 3 + (sp === 'virginica' ? 0.8 : sp === 'versicolor' ? 0.3 : -0.5),
        sepal_width: 2.5 + Math.random() * 1.5 + (sp === 'setosa' ? 0.5 : -0.2),
        petal_length: 2 + Math.random() * 4 + (sp === 'virginica' ? 1.5 : sp === 'versicolor' ? 0.5 : -1.5),
        petal_width: 0.5 + Math.random() * 1.5 + (sp === 'virginica' ? 0.8 : sp === 'versicolor' ? 0.3 : -0.4),
        species: sp,
      });
    }
    return data;
  }, []);

  const features: DataFeature[] = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width', 'species'];
  const featureLabels: Record<DataFeature, string> = {
    sepal_length: '花萼长度',
    sepal_width: '花萼宽度',
    petal_length: '花瓣长度',
    petal_width: '花瓣宽度',
    species: '物种',
  };

  const speciesColors: Record<string, string> = {
    setosa: '#3b82f6',
    versicolor: '#f59e0b',
    virginica: '#10b981',
  };

  const getPointColor = (point: any) => {
    if (colorEncoding === 'species') {
      return speciesColors[point.species];
    } else {
      const val = point[colorEncoding];
      const normalized = (val - 1) / 6;
      return `hsl(${200 - normalized * 200}, 70%, 50%)`;
    }
  };

  const getPointSize = (point: any) => {
    if (sizeEncoding === 'none') return 4;
    const val = point[sizeEncoding];
    return 2 + (val / 8) * 10;
  };

  const normalizeValue = (val: number, feature: DataFeature) => {
    const ranges: Record<DataFeature, [number, number]> = {
      sepal_length: [4, 8],
      sepal_width: [2, 4.5],
      petal_length: [1, 7],
      petal_width: [0, 3],
      species: [0, 1],
    };
    const [min, max] = ranges[feature];
    return ((val - min) / (max - min)) * 280 + 10;
  };

  const handleEncodingChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
    
    // 计算维度数
    const usedFeatures = new Set([xEncoding, yEncoding, colorEncoding]);
    if (sizeEncoding !== 'none') usedFeatures.add(sizeEncoding);
    setDimensionCount(usedFeatures.size);
  };

  // 智能编码建议
  const getEncodingSuggestion = () => {
    const issues = [];
    const suggestions = [];

    // 检查位置编码重复
    if (xEncoding === yEncoding) {
      issues.push('⚠️ X和Y轴使用了相同特征');
      suggestions.push('位置编码应该映射到不同特征');
    }

    // 检查颜色编码
    if (colorEncoding === 'species') {
      suggestions.push('✅ 用颜色区分类别是最佳实践');
    } else {
      suggestions.push('💡 尝试用颜色编码"species"以区分物种');
    }

    // 检查大小编码
    if (sizeEncoding === 'none') {
      suggestions.push('💡 尝试添加size编码以展示第4维');
    } else if (sizeEncoding === colorEncoding) {
      issues.push('⚠️ 颜色和大小编码了相同特征（冗余）');
    }

    // 检查维度数
    if (dimensionCount === 2) {
      suggestions.push('💡 只使用了2个维度，可以增加更多');
    } else if (dimensionCount >= 4) {
      suggestions.push('✅ 很好！在2D平面展示了多维数据');
    }

    return { issues, suggestions, score: Math.max(0, 100 - issues.length * 30 + (dimensionCount - 2) * 15) };
  };

  const analysis = getEncodingSuggestion();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎨 散点图编码实验室（Scatter Encoding Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过直接操作理解多维数据的视觉编码策略
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${xEncoding}-${yEncoding}-${colorEncoding}-${sizeEncoding}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={300} height={300} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 坐标轴 */}
                <line x1={10} y1={290} x2={290} y2={290} stroke="#cbd5e1" strokeWidth={2} />
                <line x1={10} y1={10} x2={10} y2={290} stroke="#cbd5e1" strokeWidth={2} />
                
                {/* 轴标签 */}
                <text x={150} y={298} textAnchor="middle" fontSize={10} fill="#64748b">
                  {featureLabels[xEncoding]}
                </text>
                <text x={5} y={150} textAnchor="middle" fontSize={10} fill="#64748b" transform="rotate(-90 5 150)">
                  {featureLabels[yEncoding]}
                </text>

                {/* 数据点 */}
                {irisData.map((point, i) => {
                  const x = normalizeValue(point[xEncoding], xEncoding);
                  const y = 300 - normalizeValue(point[yEncoding], yEncoding);
                  const color = getPointColor(point);
                  const size = getPointSize(point);
                  
                  return (
                    <motion.g key={i}>
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={size}
                        fill={color}
                        opacity={0.7}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.7 }}
                        transition={{ delay: i * 0.01, duration: 0.3 }}
                      />
                    </motion.g>
                  );
                })}
              </svg>

              {/* 即时反馈动画 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-green-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 图例 */}
            {colorEncoding === 'species' && (
              <div className="p-3 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">物种图例</h4>
                <div className="flex gap-4 text-xs">
                  {Object.entries(speciesColors).map(([species, color]) => (
                    <div key={species} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                      <span className="capitalize">{species}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-amber-800">
                <li>• 尝试不同的X-Y组合，观察数据分布</li>
                <li>• 用颜色编码"species"，用大小编码其他特征</li>
                <li>• 思考：哪些特征组合最能区分物种？</li>
                <li>• 注意：避免X=Y（对角线分布无意义）</li>
              </ul>
            </div>
          </div>

          {/* 控制和分析区域 */}
          <div className="space-y-4">
            {/* 智能评分 */}
            <motion.div
              key={`analysis-${xEncoding}-${yEncoding}`}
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
                  <div className="font-bold text-lg">编码质量: {analysis.score}/100</div>
                  <div className="text-xs opacity-75">
                    已使用 {dimensionCount} 个维度
                  </div>
                </div>
              </div>

              {analysis.issues.length > 0 && (
                <div className="space-y-1 mb-2 text-sm">
                  {analysis.issues.map((issue, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {issue}
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="space-y-1 text-sm">
                {analysis.suggestions.map((sug, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (analysis.issues.length + i) * 0.1 }}
                  >
                    {sug}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 编码通道控制 */}
            <div className="space-y-4">
              {/* X轴 */}
              <div className="p-3 bg-blue-50 rounded-lg">
                <label className="font-semibold text-sm text-blue-900 mb-2 block">
                  📍 X轴（位置编码）
                </label>
                <select
                  value={xEncoding}
                  onChange={(e) => {
                    setXEncoding(e.target.value as DataFeature);
                    handleEncodingChange();
                  }}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                >
                  {features.filter(f => f !== 'species').map(f => (
                    <option key={f} value={f}>{featureLabels[f]}</option>
                  ))}
                </select>
              </div>

              {/* Y轴 */}
              <div className="p-3 bg-green-50 rounded-lg">
                <label className="font-semibold text-sm text-green-900 mb-2 block">
                  📍 Y轴（位置编码）
                </label>
                <select
                  value={yEncoding}
                  onChange={(e) => {
                    setYEncoding(e.target.value as DataFeature);
                    handleEncodingChange();
                  }}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                >
                  {features.filter(f => f !== 'species').map(f => (
                    <option key={f} value={f}>{featureLabels[f]}</option>
                  ))}
                </select>
              </div>

              {/* 颜色 */}
              <div className="p-3 bg-purple-50 rounded-lg">
                <label className="font-semibold text-sm text-purple-900 mb-2 block">
                  🎨 颜色编码
                </label>
                <select
                  value={colorEncoding}
                  onChange={(e) => {
                    setColorEncoding(e.target.value as DataFeature);
                    handleEncodingChange();
                  }}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                >
                  {features.map(f => (
                    <option key={f} value={f}>{featureLabels[f]}</option>
                  ))}
                </select>
              </div>

              {/* 大小 */}
              <div className="p-3 bg-orange-50 rounded-lg">
                <label className="font-semibold text-sm text-orange-900 mb-2 block">
                  ⚫ 大小编码
                </label>
                <select
                  value={sizeEncoding}
                  onChange={(e) => {
                    setSizeEncoding(e.target.value as DataFeature | 'none');
                    handleEncodingChange();
                  }}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                >
                  <option value="none">无</option>
                  {features.filter(f => f !== 'species').map(f => (
                    <option key={f} value={f}>{featureLabels[f]}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 视觉编码理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">编码通道效力排序</div>
                <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
                  <li><strong>位置（Position）</strong>：最精确，用于主要维度</li>
                  <li><strong>长度（Length）</strong>：次精确，柱状图常用</li>
                  <li><strong>角度（Angle）</strong>：中等，饼图使用</li>
                  <li><strong>面积/体积</strong>：较难判断精确值</li>
                  <li><strong>颜色饱和度</strong>：适合顺序数据</li>
                  <li><strong>颜色色调</strong>：适合分类数据</li>
                </ol>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">编码最佳实践</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 用<strong>位置</strong>编码最重要的两个维度</li>
                  <li>• 用<strong>颜色</strong>区分分类（如物种）</li>
                  <li>• 用<strong>大小</strong>表示数量或权重</li>
                  <li>• 用<strong>形状</strong>辅助分类（当颜色不够时）</li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">❌ 常见错误</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• X=Y：对角线分布无意义</li>
                  <li>• 用颜色编码连续数值（不如位置）</li>
                  <li>• 冗余编码（颜色和大小编码同一维度）</li>
                  <li>• 过多维度导致视觉混乱（&gt;6维）</li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">🎯 鸢尾花数据洞察</div>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• <strong>Setosa</strong>：花瓣小，易区分</li>
                  <li>• <strong>Versicolor</strong>：中等特征</li>
                  <li>• <strong>Virginica</strong>：花瓣大</li>
                  <li>• petal_length × petal_width 分类效果最好</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整编码方式，建立"数据特征→视觉通道"的映射直觉。
            理解不同编码通道的效力差异，学会为不同类型数据选择最优编码策略。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch07原文）</div>
          <pre>{`# ===== 示例1：使用scatter()绘制网格散点 =====
import matplotlib.pyplot as plt
import numpy as np

# 生成规则网格（高颗粒度）
num_points = 51
XX, YY = np.meshgrid(
    np.linspace(-2, 2, num_points),
    np.linspace(-2, 2, num_points)
)

# 颜色映射函数
color_function = XX * np.exp(-(XX**2 + YY**2))

# 绘制散点图
fig, ax = plt.subplots(figsize=(5, 5))
plt.scatter(XX, YY, 
           c=color_function,
           s=20,
           cmap='RdYlBu_r')  # 红黄蓝翻转色谱

ax.set_xlabel(r'$x_1$')
ax.set_ylabel(r'$x_2$', rotation=0)
plt.grid(color=(0.8, 0.8, 0.8))
plt.show()


# ===== 示例2：使用seaborn绘制鸢尾花散点图 =====
import seaborn as sns

# 加载鸢尾花数据
iris = sns.load_dataset("iris")

# 多维编码：位置+颜色+大小
sns.scatterplot(data=iris,
               x="petal_length",    # X轴：花瓣长度
               y="petal_width",     # Y轴：花瓣宽度
               hue="species",       # 颜色：物种分类
               size="sepal_length", # 大小：花萼长度
               sizes=(20, 200))

plt.xlabel('Petal length (cm)')
plt.ylabel('Petal width (cm)')
plt.show()


# ===== 示例3：添加散点包络线（凸包） =====
from scipy.spatial import ConvexHull

def encircle(x, y, ax=None, **kw):
    if not ax: ax = plt.gca()
    p = np.c_[x, y]
    hull = ConvexHull(p)
    poly = plt.Polygon(p[hull.vertices,:], **kw)
    ax.add_patch(poly)

# 为每个物种绘制包络线
for species in iris.species.unique():
    data = iris[iris.species == species]
    encircle(data['sepal_length'], 
            data['sepal_width'],
            fc=colors[species], alpha=0.2)

# 💡 关键学习点：
# 1. scatter()的c参数：用函数值映射颜色
# 2. seaborn的hue/size参数：多维编码
# 3. ConvexHull：计算散点的凸包包络线`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScatterEncodingLab;
