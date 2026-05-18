'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
  label?: number;
  predicted?: number;
}

export default function SupervisedVsUnsupervisedDemo() {
  const [mode, setMode] = useState<'supervised' | 'unsupervised'>('supervised');
  const [showLabels, setShowLabels] = useState(true);
  
  // 生成示例数据
  const generateData = (): DataPoint[] => {
    const data: DataPoint[] = [];
    // 类别1（红色）
    for (let i = 0; i < 15; i++) {
      data.push({
        x: 150 + Math.random() * 120,
        y: 150 + Math.random() * 100,
        label: 0
      });
    }
    // 类别2（蓝色）
    for (let i = 0; i < 15; i++) {
      data.push({
        x: 350 + Math.random() * 120,
        y: 200 + Math.random() * 100,
        label: 1
      });
    }
    // 类别3（绿色）
    for (let i = 0; i < 15; i++) {
      data.push({
        x: 250 + Math.random() * 120,
        y: 320 + Math.random() * 80,
        label: 2
      });
    }
    return data;
  };

  const [data] = useState<DataPoint[]>(generateData());

  const getLabelColor = (label?: number) => {
    if (label === undefined) return '#94a3b8';
    const colors = ['#ef4444', '#3b82f6', '#10b981'];
    return colors[label];
  };

  const getClusterColor = (x: number, y: number) => {
    // 简单的聚类逻辑（基于位置）
    if (x < 270 && y < 250) return '#ef4444';
    if (x > 350) return '#3b82f6';
    return '#10b981';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          📊 有监督 vs 无监督学习
        </h3>
        <p className="text-purple-100 text-sm">
          观察标签的作用：数据如何指导学习
        </p>
      </div>

      <div className="p-6">
        {/* 模式切换 */}
        <div className="mb-6 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMode('supervised')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'supervised'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-2xl mb-1">✅</div>
            <div>有监督学习</div>
            <div className="text-xs opacity-75 mt-1">Supervised Learning</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMode('unsupervised')}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'unsupervised'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-2xl mb-1">🔍</div>
            <div>无监督学习</div>
            <div className="text-xs opacity-75 mt-1">Unsupervised Learning</div>
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-slate-800">
                {mode === 'supervised' ? '训练数据（有标签）' : '训练数据（无标签）'}
              </h4>
              {mode === 'supervised' && (
                <button
                  onClick={() => setShowLabels(!showLabels)}
                  className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  {showLabels ? '隐藏' : '显示'}标签
                </button>
              )}
            </div>
            
            <svg width="100%" height="450" viewBox="0 0 600 450" className="bg-white rounded-lg border border-slate-200">
              {/* 网格 */}
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="600" height="450" fill="url(#grid)" />

              {/* 数据点 */}
              {data.map((point, idx) => {
                const color = mode === 'supervised' && showLabels
                  ? getLabelColor(point.label)
                  : mode === 'unsupervised'
                  ? getClusterColor(point.x, point.y)
                  : '#94a3b8';
                
                return (
                  <motion.circle
                    key={idx}
                    cx={point.x}
                    cy={point.y}
                    r={mode === 'supervised' && showLabels ? 8 : 6}
                    fill={color}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.01 }}
                    opacity={mode === 'supervised' && !showLabels ? 0.5 : 0.8}
                  />
                );
              })}

              {/* 标签图例 */}
              {mode === 'supervised' && showLabels && (
                <g>
                  <rect x="420" y="20" width="160" height="90" fill="white" stroke="#cbd5e1" rx="8"/>
                  <text x="440" y="40" className="text-xs font-semibold" fill="#334155">标签类别</text>
                  <circle cx="440" cy="60" r="6" fill="#ef4444"/>
                  <text x="455" y="64" className="text-xs" fill="#64748b">类别 0</text>
                  <circle cx="440" cy="80" r="6" fill="#3b82f6"/>
                  <text x="455" y="84" className="text-xs" fill="#64748b">类别 1</text>
                  <circle cx="440" cy="100" r="6" fill="#10b981"/>
                  <text x="455" y="104" className="text-xs" fill="#64748b">类别 2</text>
                </g>
              )}

              {/* 聚类图例 */}
              {mode === 'unsupervised' && (
                <g>
                  <rect x="420" y="20" width="160" height="90" fill="white" stroke="#cbd5e1" rx="8"/>
                  <text x="440" y="40" className="text-xs font-semibold" fill="#334155">发现的簇</text>
                  <circle cx="440" cy="60" r="6" fill="#ef4444"/>
                  <text x="455" y="64" className="text-xs" fill="#64748b">簇 A</text>
                  <circle cx="440" cy="80" r="6" fill="#3b82f6"/>
                  <text x="455" y="84" className="text-xs" fill="#64748b">簇 B</text>
                  <circle cx="440" cy="100" r="6" fill="#10b981"/>
                  <text x="455" y="104" className="text-xs" fill="#64748b">簇 C</text>
                </g>
              )}
            </svg>
          </div>

          {/* 说明区域 */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === 'supervised' ? (
                <motion.div
                  key="supervised"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                    <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                      <span className="text-2xl">✅</span>
                      有监督学习特点
                    </h4>
                    <ul className="space-y-2 text-sm text-green-800">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>有标签数据</strong>：每个样本都有对应的标签值</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>学习目标</strong>：学习从特征到标签的映射关系</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>预测能力</strong>：可以对新数据进行预测</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                    <h5 className="font-semibold text-blue-900 mb-2">包含算法</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-white rounded px-3 py-2 text-blue-700">📈 回归</div>
                      <div className="bg-white rounded px-3 py-2 text-blue-700">🎯 分类</div>
                      <div className="bg-white rounded px-3 py-2 text-blue-700">🤖 SVM</div>
                      <div className="bg-white rounded px-3 py-2 text-blue-700">🌳 决策树</div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
                    <div className="font-semibold text-amber-900 mb-1">应用场景</div>
                    <div className="text-sm text-amber-800">
                      垃圾邮件分类、房价预测、图像识别、语音识别等
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="unsupervised"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                    <h4 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                      <span className="text-2xl">🔍</span>
                      无监督学习特点
                    </h4>
                    <ul className="space-y-2 text-sm text-purple-800">
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-0.5">•</span>
                        <span><strong>无标签数据</strong>：样本没有对应的标签值</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-0.5">•</span>
                        <span><strong>学习目标</strong>：发现数据的内在结构和规律</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-0.5">•</span>
                        <span><strong>探索性质</strong>：挖掘数据中的隐藏模式</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
                    <h5 className="font-semibold text-purple-900 mb-2">包含算法</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-white rounded px-3 py-2 text-purple-700">🔄 PCA</div>
                      <div className="bg-white rounded px-3 py-2 text-purple-700">🎨 K-Means</div>
                      <div className="bg-white rounded px-3 py-2 text-purple-700">🌈 GMM</div>
                      <div className="bg-white rounded px-3 py-2 text-purple-700">🌲 层次聚类</div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
                    <div className="font-semibold text-amber-900 mb-1">应用场景</div>
                    <div className="text-sm text-amber-800">
                      客户分群、异常检测、主题建模、数据压缩等
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 探索建议 */}
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-blue-900 mb-1">探索建议</div>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 切换"有监督"和"无监督"模式，观察数据展示的差异</li>
                <li>• 在有监督模式下，尝试隐藏标签，思考标签的重要性</li>
                <li>• 对比两种学习方式的目标和应用场景</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
