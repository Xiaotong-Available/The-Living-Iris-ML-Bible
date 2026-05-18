'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
  label: number;
}

const KNNClassifierAnimator = () => {
  const [k, setK] = useState(5);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [testPoint, setTestPoint] = useState({ x: 0, y: 0 });
  const [nearestNeighbors, setNearestNeighbors] = useState<number[]>([]);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 训练数据点
  const [trainingData] = useState<DataPoint[]>(() => {
    const data: DataPoint[] = [];
    // 类别0（蓝色）：左下区域
    for (let i = 0; i < 30; i++) {
      data.push({
        x: -1.5 + Math.random() * 1.5,
        y: -1.5 + Math.random() * 1.5,
        label: 0
      });
    }
    // 类别1（红色）：右上区域
    for (let i = 0; i < 30; i++) {
      data.push({
        x: 0.5 + Math.random() * 1.5,
        y: 0.5 + Math.random() * 1.5,
        label: 1
      });
    }
    return data;
  });

  // kNN预测
  const predictKNN = (point: { x: number; y: number }, kVal: number) => {
    // 计算距离
    const distances = trainingData.map((p, idx) => ({
      idx,
      dist: Math.sqrt((p.x - point.x) ** 2 + (p.y - point.y) ** 2),
      label: p.label
    }));
    
    // 排序并取前k个
    distances.sort((a, b) => a.dist - b.dist);
    const kNearest = distances.slice(0, kVal);
    
    // 投票
    const votes = [0, 0];
    kNearest.forEach(n => votes[n.label]++);
    
    return {
      neighbors: kNearest.map(n => n.idx),
      prediction: votes[0] > votes[1] ? 0 : 1,
      votes
    };
  };

  // 动画播放
  useEffect(() => {
    if (isPlaying) {
      if (currentStep === 0) {
        // 步骤1: 设置测试点
        setTestPoint({ x: 0, y: 0 });
        setNearestNeighbors([]);
        setPrediction(null);
        setCurrentStep(1);
      } else if (currentStep === 1) {
        // 步骤2: 计算距离，逐步显示最近邻
        const result = predictKNN(testPoint, k);
        let neighborIndex = 0;
        
        const interval = setInterval(() => {
          if (neighborIndex < result.neighbors.length) {
            setNearestNeighbors(prev => [...prev, result.neighbors[neighborIndex]]);
            neighborIndex++;
          } else {
            clearInterval(interval);
            setCurrentStep(2);
          }
        }, 200 / speed);
        
        intervalRef.current = interval;
        return () => clearInterval(interval);
      } else if (currentStep === 2) {
        // 步骤3: 显示预测结果
        const result = predictKNN(testPoint, k);
        setPrediction(result.prediction);
        setTimeout(() => {
          setIsPlaying(false);
          setCurrentStep(3);
        }, 1000 / speed);
      }
    }
  }, [isPlaying, currentStep, testPoint, k, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setNearestNeighbors([]);
    setPrediction(null);
  };

  const handlePlay = () => {
    if (currentStep >= 3) {
      handleReset();
    }
    setIsPlaying(true);
  };

  // 生成决策区域热图
  const generateHeatmap = () => {
    const gridSize = 40;
    const cells = [];
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = -2 + (i / gridSize) * 4;
        const y = -2 + (j / gridSize) * 4;
        const result = predictKNN({ x, y }, k);
        
        cells.push({
          x: 20 + i * 9,
          y: 20 + j * 9,
          label: result.prediction
        });
      }
    }
    
    return cells;
  };

  const heatmapCells = showHeatmap ? generateHeatmap() : [];

  // 坐标转换
  const toCanvas = (val: number) => {
    return (val + 2) * 90 + 20;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎯 kNN分类动画器（k-Nearest Neighbors Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察k近邻算法如何通过邻居投票进行分类
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 决策区域热图 */}
                {showHeatmap && (
                  <g opacity={0.3}>
                    {heatmapCells.map((cell, i) => (
                      <rect
                        key={`heatmap-${i}`}
                        x={cell.x}
                        y={cell.y}
                        width={9}
                        height={9}
                        fill={cell.label === 0 ? '#bfdbfe' : '#fecaca'}
                      />
                    ))}
                  </g>
                )}

                {/* 训练数据点 */}
                {trainingData.map((point, i) => {
                  const isNeighbor = nearestNeighbors.includes(i);
                  return (
                    <motion.g key={`point-${i}`}>
                      {isNeighbor && (
                        <motion.line
                          x1={toCanvas(testPoint.x)}
                          y1={toCanvas(-testPoint.y)}
                          x2={toCanvas(point.x)}
                          y2={toCanvas(-point.y)}
                          stroke="#fbbf24"
                          strokeWidth={2}
                          strokeDasharray="4"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                      <motion.circle
                        cx={toCanvas(point.x)}
                        cy={toCanvas(-point.y)}
                        r={isNeighbor ? 6 : 4}
                        fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                        stroke={isNeighbor ? '#fbbf24' : 'white'}
                        strokeWidth={isNeighbor ? 3 : 1}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: 1, 
                          opacity: isNeighbor ? 1 : 0.6,
                        }}
                        transition={{ delay: 0.3 + i * 0.01, duration: 0.3 }}
                      />
                    </motion.g>
                  );
                })}

                {/* 测试点 */}
                {currentStep > 0 && (
                  <motion.g>
                    <motion.circle
                      cx={toCanvas(testPoint.x)}
                      cy={toCanvas(-testPoint.y)}
                      r={12}
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth={3}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.circle
                      cx={toCanvas(testPoint.x)}
                      cy={toCanvas(-testPoint.y)}
                      r={6}
                      fill={prediction !== null ? (prediction === 0 ? '#3b82f6' : '#ef4444') : '#7c3aed'}
                      stroke="white"
                      strokeWidth={2}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                    />
                    <motion.text
                      x={toCanvas(testPoint.x)}
                      y={toCanvas(-testPoint.y) - 20}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight="bold"
                      fill="#7c3aed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      测试点
                    </motion.text>
                  </motion.g>
                )}

                {/* 图例 */}
                <g transform="translate(30, 360)">
                  <circle cx={0} cy={0} r={4} fill="#3b82f6" />
                  <text x={10} y={4} fontSize={10} fill="#1e293b">类别 0</text>
                  <circle cx={70} cy={0} r={4} fill="#ef4444" />
                  <text x={80} y={4} fontSize={10} fill="#1e293b">类别 1</text>
                </g>
              </svg>

              {/* 步骤指示器 */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                {currentStep === 0 && '准备'}
                {currentStep === 1 && `寻找${k}个最近邻...`}
                {currentStep === 2 && '投票决策'}
                {currentStep === 3 && '分类完成'}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying && currentStep < 3}
                  className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {currentStep >= 3 ? '🔄 重新开始' : isPlaying ? '⏸ 运行中...' : '▶️ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
                >
                  🔄 重置
                </button>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>速度</span>
                  <span>{speed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 黄色线连接测试点和k个最近邻</li>
                <li>• 最近邻会被高亮显示（金色边框）</li>
                <li>• 投票决定分类（多数获胜）</li>
                <li>• 背景热图展示整体决策区域</li>
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* k值选择 */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-300">
              <h4 className="font-bold text-blue-900 mb-3 text-lg">🔢 k值（邻居数量）</h4>
              
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-blue-800">k = {k}</span>
                  <span className="text-sm text-blue-700">
                    {k % 2 === 1 ? '✓ 奇数（避免平局）' : '⚠️ 偶数（可能平局）'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="1"
                  value={k}
                  onChange={(e) => {
                    setK(parseInt(e.target.value));
                    handleReset();
                  }}
                  disabled={isPlaying}
                  className="w-full"
                />
              </div>

              <div className="text-sm text-blue-800 space-y-2">
                {k === 1 && (
                  <div className="p-2 bg-white rounded">
                    ⚠️ k=1：最简单，但易受噪声影响
                  </div>
                )}
                {k >= 3 && k <= 7 && (
                  <div className="p-2 bg-white rounded">
                    ✅ k={k}：平衡了局部性和稳定性
                  </div>
                )}
                {k > 7 && (
                  <div className="p-2 bg-white rounded">
                    💡 k={k}：平滑决策边界，但可能过于全局
                  </div>
                )}
              </div>
            </div>

            {/* 投票结果 */}
            {currentStep >= 2 && (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-300"
              >
                <h4 className="font-bold text-green-900 mb-3">🗳️ 投票结果</h4>
                
                {(() => {
                  const result = predictKNN(testPoint, k);
                  return (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-white rounded">
                        <span className="text-sm">类别 0（蓝色）</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-200 rounded-full h-4">
                            <motion.div
                              className="bg-blue-500 h-4 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${(result.votes[0] / k) * 100}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <span className="text-lg font-bold text-blue-600 w-8">
                            {result.votes[0]}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-white rounded">
                        <span className="text-sm">类别 1（红色）</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-200 rounded-full h-4">
                            <motion.div
                              className="bg-red-500 h-4 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${(result.votes[1] / k) * 100}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <span className="text-lg font-bold text-red-600 w-8">
                            {result.votes[1]}
                          </span>
                        </div>
                      </div>
                      {prediction !== null && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className={`p-3 rounded-lg text-center font-bold ${
                            prediction === 0 ? 'bg-blue-100 text-blue-900' : 'bg-red-100 text-red-900'
                          }`}
                        >
                          预测: 类别 {prediction}
                        </motion.div>
                      )}
                    </div>
                  );
                })()}
              </motion.div>
            )}

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => setShowHeatmap(!showHeatmap)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showHeatmap ? 'bg-indigo-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showHeatmap ? '✓ 显示决策区域' : '○ 显示决策区域'}
              </button>
            </div>

            {/* kNN原理 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📚 kNN算法原理</h4>
              <div className="text-sm text-amber-800 space-y-2">
                <div>
                  <strong>步骤1</strong>：计算测试点到所有训练点的距离
                </div>
                <div>
                  <strong>步骤2</strong>：选择距离最近的k个邻居
                </div>
                <div>
                  <strong>步骤3</strong>：邻居投票，多数类别获胜
                </div>
                <div className="mt-2 p-2 bg-white rounded text-xs">
                  距离公式：d = √[(x₁-x₂)² + (y₁-y₂)²]
                </div>
              </div>
            </div>

            {/* k值影响 */}
            <div className="p-4 bg-pink-50 rounded-lg">
              <h4 className="font-semibold text-pink-900 mb-2">⚖️ k值的影响</h4>
              <ul className="text-sm text-pink-800 space-y-1">
                <li>• <strong>k小</strong>：决策边界复杂，易过拟合</li>
                <li>• <strong>k大</strong>：决策边界平滑，易欠拟合</li>
                <li>• <strong>选择</strong>：交叉验证确定最优k</li>
                <li>• <strong>建议</strong>：通常选奇数避免平局</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">📖 kNN分类理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-slate-800 mb-1">非参数方法</div>
              <div className="text-sm text-slate-600">
                kNN不学习显式模型，而是记住训练数据，基于距离进行分类
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📏</div>
              <div className="font-semibold text-slate-800 mb-1">距离度量</div>
              <div className="text-sm text-slate-600">
                常用欧氏距离，也可使用曼哈顿距离、闵可夫斯基距离等
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <div className="font-semibold text-slate-800 mb-1">计算复杂度</div>
              <div className="text-sm text-slate-600">
                训练O(1)，预测O(n)，可用KD树加速
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h5 className="font-semibold text-indigo-900 mb-2">🎓 优缺点</h5>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-indigo-800">
              <div>
                <strong>优点</strong>:
                <br/>• 简单直观，易于理解
                <br/>• 无需训练过程
                <br/>• 适合多分类问题
              </div>
              <div>
                <strong>缺点</strong>:
                <br/>• 预测速度慢（需遍历）
                <br/>• 对维度敏感（维度灾难）
                <br/>• 需选择合适的k值
              </div>
            </div>
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch11原文）</div>
          <pre>{`# ===== 示例1：伪彩色网格图（pcolormesh） =====
import matplotlib.pyplot as plt
import numpy as np

# 生成网格数据
y, x = np.meshgrid(np.linspace(-3, 3, 16), np.linspace(-3, 3, 16))
z = (1 - x/2. + x**5 + y**3) * np.exp(-x**2 - y**2)
z = z[:-1, :-1]  # 移除最后一个值
z_min, z_max = -np.abs(z).max(), np.abs(z).max()

# 绘制伪彩色网格图
fig, ax = plt.subplots()
c = ax.pcolormesh(x, y, z, cmap='RdBu', vmin=z_min, vmax=z_max)
ax.axis([x.min(), x.max(), y.min(), y.max()])
fig.colorbar(c, ax=ax)
plt.show()


# ===== 示例2：KNN分类决策边界 =====
from sklearn import neighbors, datasets
from matplotlib.colors import ListedColormap

# 创建色谱（3类分类）
cmap_light = ListedColormap(['#FFAAAA', '#AAFFAA', '#AAAAFF'])
cmap_bold = ListedColormap(['#FF0000', '#00FF00', '#0000FF'])

# 加载鸢尾花数据
iris = datasets.load_iris()
X = iris.data[:, :2]  # 只取前两个特征
y = iris.target

# 定义网格范围
x_min, x_max = 4, 8
y_min, y_max = 2, 5
xx, yy = np.meshgrid(
    np.linspace(x_min, x_max, 40),
    np.linspace(y_min, y_max, 40)
)

# 训练不同的KNN分类器
num_neighbors = [2, 5]

fig = plt.figure(figsize=(6, 9))

for idx, n_neighbors in enumerate(num_neighbors):
    ax = fig.add_subplot(2, 1, idx + 1)
    
    # 训练KNN
    knn = neighbors.KNeighborsClassifier(n_neighbors=n_neighbors)
    knn.fit(X, y)
    
    # 预测网格点
    Z = knn.predict(np.c_[xx.ravel(), yy.ravel()])
    Z = Z.reshape(xx.shape)
    
    # 绘制决策区域（pcolormesh）
    plt.pcolormesh(xx, yy, Z, cmap=cmap_light, shading='auto')
    
    # 绘制训练样本点
    plt.scatter(X[:, 0], X[:, 1], c=y, cmap=cmap_bold)
    plt.xlabel('Sepal length (cm)')
    plt.ylabel('Sepal width (cm)')
    plt.title(f'KNN (k={n_neighbors})')
    plt.axis('tight')

plt.show()


# 💡 关键学习点：
# 1. pcolormesh()：绘制伪彩色网格图，适合规则网格数据
# 2. KNeighborsClassifier：k近邻分类器
# 3. n_neighbors参数：控制决策边界平滑度
#    - k小：边界复杂，易过拟合
#    - k大：边界平滑，可能欠拟合
# 4. ListedColormap：自定义离散色谱
# 5. shading='auto'：避免matplotlib警告`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default KNNClassifierAnimator;
