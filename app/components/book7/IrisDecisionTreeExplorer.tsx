'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IrisDecisionTreeExplorer: React.FC = () => {
  const [controlMode, setControlMode] = useState<'leaf' | 'depth'>('leaf');
  const [maxLeafNodes, setMaxLeafNodes] = useState(3);
  const [maxDepth, setMaxDepth] = useState(2);
  const [showTree, setShowTree] = useState(true);

  const irisData = useMemo(() => {
    const data: Array<{ x1: number; x2: number; class: number; name: string }> = [];
    
    // Setosa (C1) - 左下区域
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 4.5 + Math.random() * 1.5,
        x2: 2.5 + Math.random() * 1.5,
        class: 0,
        name: 'Setosa'
      });
    }
    
    // Versicolor (C2) - 中间区域
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 5.5 + Math.random() * 1.5,
        x2: 2.5 + Math.random() * 1.0,
        class: 1,
        name: 'Versicolor'
      });
    }
    
    // Virginica (C3) - 右上区域
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 6.0 + Math.random() * 1.5,
        x2: 2.8 + Math.random() * 1.2,
        class: 2,
        name: 'Virginica'
      });
    }
    
    return data;
  }, []);

  const splits = useMemo(() => {
    if (controlMode === 'leaf') {
      if (maxLeafNodes === 2) return [{ x: 5.45, dir: 'v' }];
      if (maxLeafNodes === 3) return [{ x: 5.45, dir: 'v' }, { x: 6.15, dir: 'v' }];
      if (maxLeafNodes === 4) return [{ x: 5.45, dir: 'v' }, { x: 6.15, dir: 'v' }, { y: 2.8, dir: 'h' }];
      if (maxLeafNodes === 5) return [{ x: 5.45, dir: 'v' }, { x: 6.15, dir: 'v' }, { y: 2.8, dir: 'h' }, { y: 3.45, dir: 'h' }];
    } else {
      if (maxDepth === 1) return [{ x: 5.45, dir: 'v' }];
      if (maxDepth === 2) return [{ x: 5.45, dir: 'v' }, { x: 6.15, dir: 'v' }, { y: 2.8, dir: 'h' }];
      if (maxDepth === 3) return [{ x: 5.45, dir: 'v' }, { x: 6.15, dir: 'v' }, { y: 2.8, dir: 'h' }, { y: 3.45, dir: 'h' }, { x: 5.35, dir: 'v' }, { x: 7.05, dir: 'v' }];
    }
    return [];
  }, [controlMode, maxLeafNodes, maxDepth]);

  const classColors = ['#ff6b6b', '#4dabf7', '#51cf66'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌸</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">鸢尾花分类实战</h3>
            <p className="text-slate-500">Iris Classification • 13.5-13.6节 • 图7-15</p>
          </div>
        </div>
      </div>

      {/* 控制模式切换 */}
      <div className="mb-6">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setControlMode('leaf')}
            className={`flex-1 px-6 py-3 rounded-xl transition-all ${
              controlMode === 'leaf'
                ? 'bg-teal-500 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="font-bold mb-1">13.5 最大叶节点数</div>
            <div className="text-xs opacity-80">Max Leaf Nodes • 图7-10</div>
          </button>
          <button
            onClick={() => setControlMode('depth')}
            className={`flex-1 px-6 py-3 rounded-xl transition-all ${
              controlMode === 'depth'
                ? 'bg-cyan-500 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="font-bold mb-1">13.6 最大深度</div>
            <div className="text-xs opacity-80">Max Depth • 图12-15</div>
          </button>
        </div>
      </div>

      {/* 参数控制 */}
      <div className="mb-6 bg-slate-50 rounded-xl p-6">
        {controlMode === 'leaf' ? (
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                最大叶节点数 (max_leaf_nodes) = {maxLeafNodes}
              </label>
              <div className="text-xs text-slate-600">
                控制树的大小，叶节点越多越复杂
              </div>
            </div>
            <input
              type="range"
              min="2"
              max="5"
              step="1"
              value={maxLeafNodes}
              onChange={(e) => setMaxLeafNodes(parseInt(e.target.value))}
              className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>2 (最简单)</span>
              <span>3</span>
              <span>4</span>
              <span>5 (较复杂)</span>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                最大深度 (max_depth) = {maxDepth}
              </label>
              <div className="text-xs text-slate-600">
                控制二叉树层数，深度越大越复杂
              </div>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={maxDepth}
              onChange={(e) => setMaxDepth(parseInt(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1 (最简单)</span>
              <span>2 (中等)</span>
              <span>3 (较复杂)</span>
            </div>
          </div>
        )}
      </div>

      {/* 可视化区域 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* 决策边界 */}
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="text-center mb-2">
            <span className="font-semibold text-slate-700">(a) 决策边界</span>
          </div>
          <svg width="100%" height="400" viewBox="0 0 400 400">
            <defs>
              <pattern id="grid-iris" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>

            {/* 背景网格 */}
            <rect x="40" y="40" width="320" height="320" fill="url(#grid-iris)" />

            {/* 决策边界线 */}
            <AnimatePresence mode="wait">
              {splits.map((split, idx) => (
                <motion.g
                  key={`${controlMode}-${maxLeafNodes}-${maxDepth}-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  {split.dir === 'v' && split.x !== undefined && (
                    <>
                      <line
                        x1={40 + (split.x - 4) * 320 / 4}
                        y1="40"
                        x2={40 + (split.x - 4) * 320 / 4}
                        y2="360"
                        stroke="#1e40af"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      <text
                        x={40 + (split.x - 4) * 320 / 4}
                        y="30"
                        textAnchor="middle"
                        className="text-xs font-semibold fill-blue-700"
                      >
                        x₁={split.x.toFixed(2)}
                      </text>
                    </>
                  )}
                  {split.dir === 'h' && split.y !== undefined && (
                    <>
                      <line
                        x1="40"
                        y1={360 - (split.y - 2) * 320 / 2}
                        x2="360"
                        y2={360 - (split.y - 2) * 320 / 2}
                        stroke="#1e40af"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      <text
                        x="370"
                        y={360 - (split.y - 2) * 320 / 2 + 5}
                        className="text-xs font-semibold fill-blue-700"
                      >
                        x₂={split.y.toFixed(2)}
                      </text>
                    </>
                  )}
                </motion.g>
              ))}
            </AnimatePresence>

            {/* 数据点 */}
            {irisData.map((point, idx) => {
              const cx = 40 + (point.x1 - 4) * 320 / 4;
              const cy = 360 - (point.x2 - 2) * 320 / 2;
              return (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill={classColors[point.class]}
                  stroke="#1e293b"
                  strokeWidth="0.5"
                  opacity="0.7"
                />
              );
            })}

            {/* 坐标轴 */}
            <line x1="40" y1="360" x2="360" y2="360" stroke="#475569" strokeWidth="2" />
            <line x1="40" y1="40" x2="40" y2="360" stroke="#475569" strokeWidth="2" />

            {/* 刻度 */}
            {[4, 5, 6, 7, 8].map((val) => (
              <g key={val}>
                <line x1={40 + (val - 4) * 80} y1="360" x2={40 + (val - 4) * 80} y2="365" stroke="#475569" strokeWidth="1" />
                <text x={40 + (val - 4) * 80} y="380" textAnchor="middle" className="text-xs fill-slate-600">
                  {val}
                </text>
              </g>
            ))}
            {[2, 2.5, 3, 3.5, 4].map((val) => (
              <g key={val}>
                <line x1="35" y1={360 - (val - 2) * 160} x2="40" y2={360 - (val - 2) * 160} stroke="#475569" strokeWidth="1" />
                <text x="28" y={360 - (val - 2) * 160 + 4} textAnchor="end" className="text-xs fill-slate-600">
                  {val}
                </text>
              </g>
            ))}

            <text x="200" y="395" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
              花萼长度 x₁ (cm)
            </text>
            <text x="15" y="200" textAnchor="middle" className="text-sm font-semibold fill-slate-700" transform="rotate(-90 15 200)">
              花萼宽度 x₂ (cm)
            </text>

            {/* 图例 */}
            <g transform="translate(260, 60)">
              {classNames.map((name, idx) => (
                <g key={idx} transform={`translate(0, ${idx * 20})`}>
                  <circle cx="0" cy="0" r="4" fill={classColors[idx]} />
                  <text x="8" y="4" className="text-[10px] fill-slate-700">{name}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* 树形结构 */}
        <AnimatePresence mode="wait">
          {showTree && (
            <motion.div
              key={`${controlMode}-${maxLeafNodes}-${maxDepth}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-slate-50 rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="font-semibold text-slate-700">(b) 树形结构</span>
              </div>
              <div className="bg-white rounded-lg p-4 text-xs">
                <div className="font-mono text-center mb-4">
                  <div className="inline-block bg-blue-100 px-3 py-2 rounded border border-blue-300">
                    <div className="font-semibold text-blue-900">根节点</div>
                    <div className="text-[10px] text-blue-700">x₁ ≤ 5.45</div>
                    <div className="text-[10px] text-slate-600">Gini=0.667, n=150</div>
                  </div>
                </div>

                {(controlMode === 'leaf' && maxLeafNodes >= 2) || (controlMode === 'depth' && maxDepth >= 1) ? (
                  <div className="flex justify-around mb-4">
                    <div className="inline-block bg-green-100 px-2 py-2 rounded border border-green-300">
                      <div className="font-semibold text-green-900">叶节点A</div>
                      <div className="text-[10px] text-green-700">Setosa</div>
                      <div className="text-[10px] text-slate-600">Gini=0.237, n=52</div>
                    </div>
                    <div className="inline-block bg-amber-100 px-2 py-2 rounded border border-amber-300">
                      <div className="font-semibold text-amber-900">节点B</div>
                      <div className="text-[10px] text-amber-700">x₁ ≤ 6.15</div>
                      <div className="text-[10px] text-slate-600">Gini=0.546, n=98</div>
                    </div>
                  </div>
                ) : null}

                {(controlMode === 'leaf' && maxLeafNodes >= 3) || (controlMode === 'depth' && maxDepth >= 2) ? (
                  <div className="flex justify-around mb-2">
                    <div className="w-1/4"></div>
                    <div className="inline-block bg-green-100 px-2 py-1 rounded border border-green-300">
                      <div className="font-semibold text-green-900 text-[10px]">叶C</div>
                      <div className="text-[9px] text-slate-600">Versicolor</div>
                    </div>
                    <div className="inline-block bg-green-100 px-2 py-1 rounded border border-green-300">
                      <div className="font-semibold text-green-900 text-[10px]">叶D</div>
                      <div className="text-[9px] text-slate-600">Virginica</div>
                    </div>
                  </div>
                ) : null}

                <div className="mt-4 text-center text-slate-600">
                  {controlMode === 'leaf' ? (
                    <div>
                      <strong>叶节点数:</strong> {maxLeafNodes}
                      <br/>
                      <span className="text-[10px]">
                        {maxLeafNodes === 2 && '图7: 一次划分，2个区域'}
                        {maxLeafNodes === 3 && '图8: 两次划分，3个区域'}
                        {maxLeafNodes === 4 && '图9: 三次划分，4个区域'}
                        {maxLeafNodes === 5 && '图10: 四次划分，5个区域'}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <strong>深度:</strong> {maxDepth}
                      <br/>
                      <span className="text-[10px]">
                        {maxDepth === 1 && '图12: 深度1，1层二叉树'}
                        {maxDepth === 2 && '图13: 深度2，2层二叉树'}
                        {maxDepth === 3 && '图14-15: 深度3，3层二叉树'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="text-sm text-blue-700 mb-1">样本总数</div>
          <div className="text-2xl font-bold text-blue-900">150</div>
          <div className="text-xs text-blue-600 mt-1">每类50个</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm text-green-700 mb-1">特征维度</div>
          <div className="text-2xl font-bold text-green-900">2</div>
          <div className="text-xs text-green-600 mt-1">花萼长度 x₁, 宽度 x₂</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="text-sm text-purple-700 mb-1">类别数</div>
          <div className="text-2xl font-bold text-purple-900">3</div>
          <div className="text-xs text-purple-600 mt-1">Setosa, Versicolor, Virginica</div>
        </div>
      </div>

      {/* 控制选项 */}
      <div className="mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showTree}
            onChange={(e) => setShowTree(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示树形结构</span>
        </label>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-teal-50 rounded-lg p-4 border-l-4 border-teal-500">
          <div className="font-bold text-teal-900 mb-2">🍃 最大叶节点数 (max_leaf_nodes)</div>
          <div className="text-sm text-teal-800">
            • 直接控制叶节点数量
            <br/>
            • L越大，决策边界越复杂
            <br/>
            • 防止过拟合：限制L的大小
            <br/>
            • 图7-10展示L=2,3,4,5的效果
          </div>
        </div>
        <div className="bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
          <div className="font-bold text-cyan-900 mb-2">📏 最大深度 (max_depth)</div>
          <div className="text-sm text-cyan-800">
            • 控制二叉树的层数
            <br/>
            • 深度越大，树越复杂
            <br/>
            • 图12-13: depth=1,2 效果与 L=2,4 一致
            <br/>
            • 图14-15展示depth=3的效果
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="bg-slate-900 rounded-xl p-6 mb-6">
        <div className="text-white text-sm font-mono">
          <div className="text-green-400 mb-2"># sklearn 决策树分类示例 (代码1, Bk7_Ch13_01.ipynb)</div>
          <div className="text-slate-300">
            <span className="text-purple-400">from</span> sklearn.tree <span className="text-purple-400">import</span> DecisionTreeClassifier, plot_tree
            <br/>
            <br/>
            <span className="text-slate-500"># 创建决策树分类器</span>
            <br/>
            clf = DecisionTreeClassifier(
            <br/>
            <span className="ml-4">max_leaf_nodes=<span className="text-yellow-400">{maxLeafNodes}</span>,</span>
            <span className="text-slate-500"> # 最大叶节点数</span>
            <br/>
            <span className="ml-4 text-slate-500"># max_depth={maxDepth},  # 或使用最大深度</span>
            <br/>
            <span className="ml-4">criterion=<span className="text-yellow-400">'gini'</span></span>
            <span className="text-slate-500">  # 默认使用基尼指数</span>
            <br/>
            ).fit(X, y)
            <br/>
            <br/>
            <span className="text-slate-500"># 预测</span>
            <br/>
            Z = clf.predict(np.c_[xx.ravel(), yy.ravel()])
            <br/>
            <br/>
            <span className="text-slate-500"># 可视化树形结构</span>
            <br/>
            plot_tree(clf, filled=<span className="text-purple-400">True</span>, rounded=<span className="text-purple-400">True</span>)
          </div>
        </div>
      </div>

      {/* 总结 */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 border-2 border-indigo-200">
        <div className="font-bold text-indigo-900 mb-3">💡 决策树超参数选择</div>
        <div className="text-sm text-indigo-900 space-y-3">
          <div>
            <strong>剪枝方法：</strong>
            <ul className="mt-1 ml-4 space-y-1">
              <li>• <strong>max_leaf_nodes</strong>: 限制叶节点数量，直接控制树的复杂度</li>
              <li>• <strong>max_depth</strong>: 限制树的深度，从层数角度控制</li>
              <li>• <strong>min_samples_split</strong>: 节点分裂所需的最小样本数</li>
              <li>• <strong>min_samples_leaf</strong>: 叶节点所需的最小样本数</li>
            </ul>
          </div>
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-indigo-200">
            <strong>实践建议：</strong>决策树容易过拟合，必须通过剪枝控制复杂度。
            建议使用<strong>交叉验证</strong>选择最优的max_leaf_nodes或max_depth，
            在训练精度和泛化能力之间找到平衡。sklearn默认使用Gini指数（criterion='gini'）作为划分标准。
          </div>
        </div>
      </div>
    </div>
  );
};

export default IrisDecisionTreeExplorer;
