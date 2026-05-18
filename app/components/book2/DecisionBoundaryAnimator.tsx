'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type ClassifierType = 'linear' | 'polynomial' | 'rbf' | 'complex';

const DecisionBoundaryAnimator = () => {
  const [classifierType, setClassifierType] = useState<ClassifierType>('linear');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [dataPoints, setDataPoints] = useState<{ x: number; y: number; label: number }[]>([]);
  const [boundaryRevealed, setBoundaryRevealed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 生成数据点
  useEffect(() => {
    const points = [];
    // 类别1（蓝色）
    for (let i = 0; i < 30; i++) {
      points.push({
        x: -1.5 + Math.random() * 1.5,
        y: -1.5 + Math.random() * 1.5,
        label: 0
      });
    }
    // 类别2（红色）
    for (let i = 0; i < 30; i++) {
      points.push({
        x: 0.5 + Math.random() * 1.5,
        y: 0.5 + Math.random() * 1.5,
        label: 1
      });
    }
    setDataPoints(points);
  }, []);

  // 决策边界函数
  const decisionFunction = (x: number, y: number, type: ClassifierType) => {
    if (type === 'linear') {
      return x + y;
    } else if (type === 'polynomial') {
      return x * x + y * y - 1;
    } else if (type === 'rbf') {
      const d1 = Math.sqrt((x + 1) ** 2 + (y + 1) ** 2);
      const d2 = Math.sqrt((x - 1) ** 2 + (y - 1) ** 2);
      return d1 - d2;
    } else {
      return Math.sin(x * 2) + Math.cos(y * 2);
    }
  };

  // 播放控制
  useEffect(() => {
    if (isPlaying && boundaryRevealed < 100) {
      const interval = setInterval(() => {
        setBoundaryRevealed(prev => Math.min(prev + 2, 100));
        setCurrentStep(prev => prev + 1);
      }, 50 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (boundaryRevealed >= 100) {
      setIsPlaying(false);
    }
  }, [isPlaying, boundaryRevealed, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setBoundaryRevealed(0);
    setCurrentStep(0);
  };

  const handlePlay = () => {
    if (boundaryRevealed >= 100) {
      handleReset();
    }
    setIsPlaying(true);
  };

  const handleClassifierChange = (newType: ClassifierType) => {
    setClassifierType(newType);
    handleReset();
  };

  // 归一化坐标
  const toCanvas = (val: number) => {
    return (val + 2) * 90 + 20;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎯 决策边界动画器（Decision Boundary Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察分类器决策边界的逐步形成过程
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {/* 背景网格 */}
                <g opacity={0.1}>
                  {Array.from({ length: 20 }, (_, i) => (
                    <React.Fragment key={`grid-${i}`}>
                      <line x1={20 + i * 19} y1={20} x2={20 + i * 19} y2={380} stroke="#94a3b8" strokeWidth={1} />
                      <line x1={20} y1={20 + i * 19} x2={380} y2={20 + i * 19} stroke="#94a3b8" strokeWidth={1} />
                    </React.Fragment>
                  ))}
                </g>

                {/* 决策区域着色（逐步显示） */}
                <defs>
                  <clipPath id="revealClip">
                    <rect x={20} y={20} width={(boundaryRevealed / 100) * 360} height={360} />
                  </clipPath>
                </defs>

                <g clipPath="url(#revealClip)">
                  {/* 生成决策区域网格 */}
                  {Array.from({ length: 40 }, (_, i) =>
                    Array.from({ length: 40 }, (_, j) => {
                      const x = -2 + (i / 40) * 4;
                      const y = -2 + (j / 40) * 4;
                      const decision = decisionFunction(x, y, classifierType);
                      const color = decision > 0 ? '#fecaca' : '#bfdbfe';
                      
                      return (
                        <rect
                          key={`cell-${i}-${j}`}
                          x={20 + i * 9}
                          y={20 + j * 9}
                          width={9}
                          height={9}
                          fill={color}
                          opacity={0.5}
                        />
                      );
                    })
                  )}
                </g>

                {/* 决策边界线 */}
                <motion.path
                  d={(() => {
                    const points = [];
                    for (let i = 0; i <= 100; i++) {
                      const x = -2 + (i / 100) * 4;
                      // 找y使得decision = 0
                      let y = 0;
                      if (classifierType === 'linear') {
                        y = -x;
                      } else if (classifierType === 'polynomial') {
                        y = Math.sqrt(Math.max(0, 1 - x * x));
                      } else if (classifierType === 'rbf') {
                        y = x;
                      } else {
                        y = Math.sin(x * 2) / 2;
                      }
                      
                      const cx = toCanvas(x);
                      const cy = toCanvas(-y);
                      points.push(`${i === 0 ? 'M' : 'L'} ${cx} ${cy}`);
                    }
                    return points.join(' ');
                  })()}
                  stroke="#7c3aed"
                  strokeWidth={3}
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: boundaryRevealed / 100 }}
                  transition={{ duration: 0.1 }}
                />

                {/* 数据点 */}
                {dataPoints.map((point, i) => (
                  <motion.circle
                    key={`point-${i}`}
                    cx={toCanvas(point.x)}
                    cy={toCanvas(-point.y)}
                    r={4}
                    fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                    stroke="white"
                    strokeWidth={1}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.8 }}
                    transition={{ delay: 0.5 + i * 0.01, duration: 0.3 }}
                  />
                ))}

                {/* 分类器标签 */}
                <text x={200} y={15} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                  {classifierType === 'linear' && '线性分类器'}
                  {classifierType === 'polynomial' && '多项式分类器'}
                  {classifierType === 'rbf' && 'RBF分类器'}
                  {classifierType === 'complex' && '复杂分类器'}
                </text>

                {/* 类别图例 */}
                <g transform="translate(30, 360)">
                  <circle cx={0} cy={0} r={4} fill="#3b82f6" />
                  <text x={10} y={4} fontSize={10} fill="#1e293b">类别 A</text>
                  <circle cx={70} cy={0} r={4} fill="#ef4444" />
                  <text x={80} y={4} fontSize={10} fill="#1e293b">类别 B</text>
                </g>
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                {boundaryRevealed.toFixed(0)}%
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {boundaryRevealed >= 100 ? '🔄 重新开始' : isPlaying ? '⏸ 绘制中...' : '▶️ 播放'}
                </button>
                <button
                  onClick={() => setIsPlaying(false)}
                  disabled={!isPlaying}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  ⏸ 暂停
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

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🔍 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 注意决策边界如何分隔两类数据</li>
                <li>• 观察不同分类器的边界形状</li>
                <li>• 线性边界：直线或超平面</li>
                <li>• 非线性边界：曲线或复杂形状</li>
              </ul>
            </div>
          </div>

          {/* 分类器选择和分析 */}
          <div className="space-y-4">
            {/* 分类器类型选择 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3 text-lg">🤖 分类器类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { 
                    value: 'linear', 
                    label: '📏 线性', 
                    desc: '直线决策边界',
                    formula: 'w·x + b = 0'
                  },
                  { 
                    value: 'polynomial', 
                    label: '📐 多项式', 
                    desc: '二次曲线边界',
                    formula: 'x² + y² = c'
                  },
                  { 
                    value: 'rbf', 
                    label: '🎯 RBF', 
                    desc: '径向基函数',
                    formula: 'K(x,x\')'
                  },
                  { 
                    value: 'complex', 
                    label: '🌊 复杂', 
                    desc: '非线性边界',
                    formula: 'sin/cos组合'
                  }
                ].map(cls => (
                  <button
                    key={cls.value}
                    onClick={() => handleClassifierChange(cls.value as ClassifierType)}
                    disabled={isPlaying}
                    className={`p-3 rounded-lg text-left transition-all ${
                      classifierType === cls.value
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-purple-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{cls.label}</div>
                    <div className="text-xs opacity-75 mt-1">{cls.desc}</div>
                    <div className="text-[10px] font-mono mt-1 opacity-60">{cls.formula}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 分类性能 */}
            <motion.div
              key={`stats-${classifierType}`}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-300"
            >
              <h4 className="font-bold text-blue-900 mb-3">📊 分类特性</h4>
              
              <div className="space-y-2 text-sm">
                {classifierType === 'linear' && (
                  <>
                    <div className="p-2 bg-white rounded">✓ 简单高效，可解释性强</div>
                    <div className="p-2 bg-white rounded">✓ 适合线性可分数据</div>
                    <div className="p-2 bg-white rounded">⚠️ 无法处理非线性问题</div>
                  </>
                )}
                {classifierType === 'polynomial' && (
                  <>
                    <div className="p-2 bg-white rounded">✓ 可处理二次可分数据</div>
                    <div className="p-2 bg-white rounded">✓ 边界为圆、椭圆等</div>
                    <div className="p-2 bg-white rounded">⚠️ 参数选择需谨慎</div>
                  </>
                )}
                {classifierType === 'rbf' && (
                  <>
                    <div className="p-2 bg-white rounded">✓ 强大的非线性能力</div>
                    <div className="p-2 bg-white rounded">✓ 局部决策边界</div>
                    <div className="p-2 bg-white rounded">⚠️ 可能过拟合</div>
                  </>
                )}
                {classifierType === 'complex' && (
                  <>
                    <div className="p-2 bg-white rounded">✓ 极强的表达能力</div>
                    <div className="p-2 bg-white rounded">✓ 复杂边界形状</div>
                    <div className="p-2 bg-white rounded">⚠️ 易过拟合，难解释</div>
                  </>
                )}
              </div>
            </motion.div>

            {/* 数学原理 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">📐 数学原理</h4>
              <div className="text-sm text-green-800 space-y-2">
                {classifierType === 'linear' && (
                  <div>
                    <strong>线性分类器</strong>：
                    <div className="font-mono text-xs mt-1">f(x) = w·x + b</div>
                    <div className="mt-1">决策边界：f(x) = 0</div>
                  </div>
                )}
                {classifierType === 'polynomial' && (
                  <div>
                    <strong>多项式核</strong>：
                    <div className="font-mono text-xs mt-1">K(x,y) = (x·y + c)^d</div>
                    <div className="mt-1">边界：二次曲线</div>
                  </div>
                )}
                {classifierType === 'rbf' && (
                  <div>
                    <strong>径向基函数</strong>：
                    <div className="font-mono text-xs mt-1">K(x,y) = exp(-γ||x-y||²)</div>
                    <div className="mt-1">局部影响，平滑边界</div>
                  </div>
                )}
                {classifierType === 'complex' && (
                  <div>
                    <strong>神经网络</strong>：
                    <div className="mt-1">多层非线性变换</div>
                    <div className="mt-1">可拟合任意复杂边界</div>
                  </div>
                )}
              </div>
            </div>

            {/* 应用场景 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">🎯 应用场景</h4>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• 图像分类：猫vs狗</li>
                <li>• 垃圾邮件检测</li>
                <li>• 医疗诊断辅助</li>
                <li>• 信用评分</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">📚 决策边界理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📏</div>
              <div className="font-semibold text-slate-800 mb-1">线性可分</div>
              <div className="text-sm text-slate-600">
                两类数据可用直线（2D）或超平面（高维）完全分开
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🌀</div>
              <div className="font-semibold text-slate-800 mb-1">非线性可分</div>
              <div className="text-sm text-slate-600">
                需要曲线边界，通过核技巧或神经网络实现
              </div>
            </div>
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">⚖️</div>
              <div className="font-semibold text-slate-800 mb-1">复杂度权衡</div>
              <div className="text-sm text-slate-600">
                简单模型欠拟合，复杂模型过拟合，需要平衡
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h5 className="font-semibold text-indigo-900 mb-2">🎓 核心概念</h5>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-indigo-800">
              <div>• <strong>支持向量机（SVM）</strong>：最大化边界间隔</div>
              <div>• <strong>核技巧</strong>：映射到高维空间</div>
              <div>• <strong>正则化</strong>：防止过拟合</div>
              <div>• <strong>软间隔</strong>：容忍少量误分类</div>
            </div>
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch10原文）</div>
          <pre>{`# ===== 决策边界可视化 =====
import numpy as np
from matplotlib import pyplot as plt
from sklearn import neighbors, datasets
from matplotlib.colors import ListedColormap
from sklearn.naive_bayes import GaussianNB
from sklearn.tree import DecisionTreeClassifier

# 创建色谱（3类分类问题）
cmap_light = ListedColormap(['#FFAAAA', '#AAFFAA', '#AAAAFF'])
cmap_bold = ListedColormap(['#FF0000', '#00FF00', '#0000FF'])

# 加载鸢尾花数据
iris = datasets.load_iris()
X = iris.data[:, :2]  # 只取前两个特征（花萼长度、宽度）
y = iris.target

# 定义绘图网格范围
x_min, x_max = 4, 8
y_min, y_max = 2, 5
xx, yy = np.meshgrid(
    np.linspace(x_min, x_max, 1000),
    np.linspace(y_min, y_max, 100)
)


# ===== 示例1：决策树分类器 =====
clf_tree = DecisionTreeClassifier(max_depth=5)
clf_tree.fit(X, y)

# 预测网格点的类别
Z = clf_tree.predict(np.c_[xx.ravel(), yy.ravel()])
Z = Z.reshape(xx.shape)

# 绘制决策边界（填充等高线）
fig, ax = plt.subplots(figsize=(8, 6))
plt.contourf(xx, yy, Z, cmap=cmap_light)

# 绘制训练样本点
plt.scatter(X[:, 0], X[:, 1], c=y, cmap=cmap_bold)
plt.xlabel('Sepal length (cm)')
plt.ylabel('Sepal width (cm)')
plt.title('Decision Tree Classifier')
plt.axis('tight')
plt.show()


# ===== 示例2：朴素贝叶斯分类器 =====
clf_nb = GaussianNB()
clf_nb.fit(X, y)

Z = clf_nb.predict(np.c_[xx.ravel(), yy.ravel()])
Z = Z.reshape(xx.shape)

fig, ax = plt.subplots(figsize=(8, 6))
plt.contourf(xx, yy, Z, cmap=cmap_light)
plt.scatter(X[:, 0], X[:, 1], c=y, cmap=cmap_bold)
plt.xlabel('Sepal length (cm)')
plt.ylabel('Sepal width (cm)')
plt.title('Gaussian Naive Bayes')
plt.axis('tight')
plt.show()


# ===== 示例3：KNN分类器 =====
clf_knn = neighbors.KNeighborsClassifier(n_neighbors=15)
clf_knn.fit(X, y)

Z = clf_knn.predict(np.c_[xx.ravel(), yy.ravel()])
Z = Z.reshape(xx.shape)

fig, ax = plt.subplots(figsize=(8, 6))
plt.contourf(xx, yy, Z, cmap=cmap_light)
plt.scatter(X[:, 0], X[:, 1], c=y, cmap=cmap_bold, edgecolors='k')
plt.xlabel('Sepal length (cm)')
plt.ylabel('Sepal width (cm)')
plt.title('KNN (k=15) Classifier')
plt.axis('tight')
plt.show()


# 💡 关键学习点：
# 1. contourf()绘制决策边界：展示分类器的决策区域
# 2. meshgrid()生成密集网格：覆盖整个特征空间
# 3. predict()预测每个网格点：确定决策边界
# 4. ListedColormap自定义色谱：区分不同类别
# 5. 决策边界形状反映分类器特性：
#    - 决策树：矩形分割
#    - 朴素贝叶斯：平滑曲线
#    - KNN：局部敏感的边界`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default DecisionBoundaryAnimator;
