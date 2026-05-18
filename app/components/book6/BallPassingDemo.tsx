'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'network' | 'matrix' | 'tree';

export default function BallPassingDemo() {
  const [currentPass, setCurrentPass] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('network');
  const [isAnimating, setIsAnimating] = useState(false);

  const nodes = ['a', 'b', 'c', 'd', 'e', 'f'];
  const positions: {[key: string]: {x: number, y: number}} = {
    a: { x: 200, y: 100 },
    b: { x: 350, y: 150 },
    c: { x: 350, y: 300 },
    d: { x: 200, y: 350 },
    e: { x: 50, y: 300 },
    f: { x: 50, y: 150 },
  };

  // 邻接矩阵 A
  const A = [
    [0, 1, 1, 1, 1, 1],
    [1, 0, 1, 1, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 1, 1, 0, 1, 1],
    [1, 1, 1, 1, 0, 1],
    [1, 1, 1, 1, 1, 0],
  ];

  // 计算矩阵乘法
  const matrixMultiply = (m1: number[][], m2: number[][]): number[][] => {
    const result: number[][] = Array(6).fill(0).map(() => Array(6).fill(0));
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 6; j++) {
        for (let k = 0; k < 6; k++) {
          result[i][j] += m1[i][k] * m2[k][j];
        }
      }
    }
    return result;
  };

  // 计算A的n次幂
  const matrixPower = (n: number): number[][] => {
    if (n === 0) return Array(6).fill(0).map((_, i) => Array(6).fill(0).map((_, j) => i === j ? 1 : 0));
    let result = A;
    for (let i = 1; i < n; i++) {
      result = matrixMultiply(result, A);
    }
    return result;
  };

  // 获取当前传球次数的状态向量
  const getStateVector = (n: number): number[] => {
    const An = matrixPower(n);
    return An.map(row => row[0]); // 取第一列，代表从a开始
  };

  const stateVector = useMemo(() => getStateVector(currentPass), [currentPass]);
  const totalPaths = useMemo(() => stateVector.reduce((sum, val) => sum + val, 0), [stateVector]);

  const An = useMemo(() => matrixPower(currentPass), [currentPass]);

  // 生成路径树数据结构
  const generatePathTree = (maxDepth: number) => {
    interface TreeNode {
      id: string;
      person: string;
      depth: number;
      x: number;
      y: number;
      parent?: string;
    }

    const tree: TreeNode[] = [];
    const baseWidth = 800;
    
    // 第0层：a
    tree.push({ id: 'a-0', person: 'a', depth: 0, x: baseWidth / 2, y: 50 });

    if (maxDepth === 0) return tree;

    // 第1层：从a到其他5个人
    const layer1 = ['b', 'c', 'd', 'e', 'f'];
    layer1.forEach((p, i) => {
      tree.push({
        id: `${p}-1`,
        person: p,
        depth: 1,
        x: (i + 1) * (baseWidth / 6),
        y: 150,
        parent: 'a-0'
      });
    });

    if (maxDepth === 1) return tree;

    // 第2层及以后：展开部分路径作为示例
    if (maxDepth >= 2) {
      // 从b展开到其他5个人
      const layer2From = ['a', 'c', 'd', 'e', 'f'];
      layer2From.forEach((p, i) => {
        tree.push({
          id: `${p}-2-from-b`,
          person: p,
          depth: 2,
          x: 100 + i * 80,
          y: 250,
          parent: 'b-1'
        });
      });
    }

    if (maxDepth >= 3) {
      // 从a-2-from-b展开
      ['b', 'c', 'd'].forEach((p, i) => {
        tree.push({
          id: `${p}-3-from-a`,
          person: p,
          depth: 3,
          x: 120 + i * 60,
          y: 350,
          parent: 'a-2-from-b'
        });
      });
    }

    if (maxDepth >= 4) {
      // 最后回到a
      tree.push({
        id: 'a-4-final',
        person: 'a',
        depth: 4,
        x: 180,
        y: 450,
        parent: 'b-3-from-a'
      });
    }

    return tree;
  };

  const pathTree = useMemo(() => generatePathTree(currentPass), [currentPass]);

  const animateToNextStep = () => {
    if (currentPass < 4) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPass(currentPass + 1);
        setIsAnimating(false);
      }, 600);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          传球问题
        </h3>
        <p className="text-green-100 text-sm">
          用邻接矩阵的幂解决组合数学问题
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 mb-4">
            <h4 className="font-semibold text-blue-800 mb-2">问题描述</h4>
            <p className="text-sm text-slate-700">
              6名同学（a、b、c、d、e、f）相互传球，每次可以传给其他任何人（不能传给自己）。
              从a开始，传球{' '}
              <span className="font-bold text-blue-600 text-lg">{currentPass}</span> 次后，
              球回到a的手中有{' '}
              <span className="font-bold text-green-600 text-2xl">{stateVector[0]}</span> 种传法。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            {(['network', 'matrix', 'tree'] as ViewMode[]).map(mode => (
              <motion.button
                key={mode}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  viewMode === mode
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {mode === 'network' && '📊 状态分布'}
                {mode === 'matrix' && '🔢 矩阵乘法'}
                {mode === 'tree' && '🌳 路径树'}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="font-semibold text-slate-700">传球次数:</label>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPass(0)}
                className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
              >
                重置
              </button>
              <button
                onClick={animateToNextStep}
                disabled={currentPass >= 4 || isAnimating}
                className="px-4 py-1 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded font-semibold"
              >
                {isAnimating ? '传球中...' : `传第${currentPass + 1}次球 →`}
              </button>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              value={currentPass}
              onChange={(e) => setCurrentPass(Number(e.target.value))}
              className="flex-1"
            />
            <span className="font-bold text-blue-600 text-xl w-12 text-center">{currentPass}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'tree' && (
            <motion.div
              key="tree"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <h4 className="font-semibold text-slate-800 mb-4">路径树："一生五，五生二十五..."</h4>
              <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 overflow-auto">
                <svg width="800" height="500" viewBox="0 0 800 500">
                  {/* 绘制连接线 */}
                  {pathTree.map(node => {
                    if (!node.parent) return null;
                    const parent = pathTree.find(n => n.id === node.parent);
                    if (!parent) return null;
                    
                    return (
                      <motion.line
                        key={`line-${node.id}`}
                        x1={parent.x}
                        y1={parent.y}
                        x2={node.x}
                        y2={node.y}
                        stroke="#94a3b8"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: node.depth * 0.3 }}
                      />
                    );
                  })}

                  {/* 绘制节点 */}
                  {pathTree.map(node => (
                    <motion.g
                      key={node.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: node.depth * 0.3 + 0.2 }}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="20"
                        fill={node.person === 'a' ? '#10b981' : '#3b82f6'}
                        stroke="white"
                        strokeWidth="2"
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        className="text-sm font-bold fill-white"
                      >
                        {node.person}
                      </text>
                      <text
                        x={node.x}
                        y={node.y - 35}
                        textAnchor="middle"
                        className="text-xs fill-slate-600"
                      >
                        {node.depth === 0 ? '起点' : `第${node.depth}次`}
                      </text>
                    </motion.g>
                  ))}

                  {/* 层级标注 */}
                  {[0, 1, 2, 3, 4].slice(0, currentPass + 1).map(depth => (
                    <text
                      key={`depth-${depth}`}
                      x="20"
                      y={50 + depth * 100}
                      className="text-sm font-semibold fill-slate-700"
                    >
                      x{depth}
                    </text>
                  ))}
                </svg>
              </div>
              <div className="mt-4 bg-green-50 rounded-xl p-4 border border-green-200">
                <div className="text-sm text-slate-700 space-y-2">
                  <div>• 每个节点代表"球在某人手中"的一个状态</div>
                  <div>• 从每个状态可以分裂到5个新状态（不能传给自己）</div>
                  <div>• 路径总数 = 5<sup>{currentPass}</sup> = {Math.pow(5, currentPass)}</div>
                  <div>• 绿色节点 = 球在a手中</div>
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === 'matrix' && (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <h4 className="font-semibold text-slate-800 mb-4">矩阵乘法过程：x<sub>{currentPass}</sub> = A<sup>{currentPass}</sup> · x<sub>0</sub></h4>
              <div className="space-y-4">
                {Array.from({ length: currentPass + 1 }).map((_, step) => {
                  const vec = getStateVector(step);
                  return (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: step * 0.2 }}
                      className={`p-4 rounded-xl border-2 ${
                        step === currentPass
                          ? 'bg-green-50 border-green-300'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-bold text-lg">x<sub>{step}</sub></span>
                        <div className="flex-1 h-px bg-slate-300"></div>
                        {step > 0 && (
                          <span className="text-sm text-slate-600">
                            = A · x<sub>{step - 1}</sub>
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {nodes.map((node, idx) => (
                          <div key={node} className="flex-1 text-center">
                            <div className="text-xs text-slate-600 mb-1">{node}</div>
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: step * 0.2 + 0.1 }}
                              className={`p-2 rounded font-bold ${
                                vec[idx] > 0
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              {vec[idx]}
                            </motion.div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 text-xs text-slate-600 text-right">
                        总路径数: {vec.reduce((a, b) => a + b, 0)} = 5<sup>{step}</sup>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {viewMode === 'network' && (
            <motion.div
              key="network"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-6"
            >
          <div className="min-w-0 space-y-4">
            <div>
              <h4 className="font-semibold text-slate-800 mb-4">状态分布图</h4>
              <svg width="100%" height="400" viewBox="0 0 400 400" className="bg-slate-50 rounded-lg border border-slate-200">
                <defs>
                  <marker
                    id="arrow-ball"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
                  </marker>
                </defs>

                {/* 绘制所有可能的边（淡化） */}
                {nodes.map(from => 
                  nodes.filter(to => to !== from).map(to => {
                    const fromPos = positions[from];
                    const toPos = positions[to];
                    const dx = toPos.x - fromPos.x;
                    const dy = toPos.y - fromPos.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const ux = dx / dist;
                    const uy = dy / dist;
                    
                    return (
                      <line
                        key={`${from}-${to}`}
                        x1={fromPos.x + ux * 30}
                        y1={fromPos.y + uy * 30}
                        x2={toPos.x - ux * 30}
                        y2={toPos.y - uy * 30}
                        stroke="#e2e8f0"
                        strokeWidth="1"
                        markerEnd="url(#arrow-ball)"
                        opacity="0.3"
                      />
                    );
                  })
                )}

                {/* 绘制节点 */}
                {nodes.map((node, idx) => {
                  const pos = positions[node];
                  const pathCount = stateVector[idx];
                  const isStart = node === 'a';
                  const maxCount = Math.max(...stateVector);
                  const opacity = pathCount === 0 ? 0.3 : 0.5 + (pathCount / maxCount) * 0.5;

                  return (
                    <g key={node}>
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r="30"
                        fill={isStart ? '#10b981' : '#3b82f6'}
                        stroke="white"
                        strokeWidth="3"
                        opacity={opacity}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 6}
                        textAnchor="middle"
                        className="text-xl font-bold fill-white"
                      >
                        {node}
                      </text>
                      {pathCount > 0 && (
                        <text
                          x={pos.x}
                          y={pos.y + 55}
                          textAnchor="middle"
                          className="text-sm font-bold fill-blue-600"
                        >
                          {pathCount}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">状态向量 x{currentPass}</h4>
              <div className="grid grid-cols-6 gap-2 text-center">
                {nodes.map((node, idx) => (
                  <div key={node} className="space-y-1">
                    <div className="font-bold text-slate-700">{node}</div>
                    <div className={`p-2 rounded font-bold text-lg ${
                      stateVector[idx] > 0
                        ? 'bg-green-200 text-green-800'
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {stateVector[idx]}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-sm text-slate-700 text-center">
                总路径数: <span className="font-bold text-green-600 text-lg">{totalPaths}</span>
                {currentPass > 0 && (
                  <span className="text-slate-500 ml-2">
                    (= 5<sup>{currentPass}</sup> = {Math.pow(5, currentPass)})
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">A<sup>{currentPass}</sup> 矩阵</h4>
              <div className="overflow-auto">
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  <div></div>
                  {nodes.map(node => (
                    <div key={node} className="font-bold text-slate-700">
                      {node}
                    </div>
                  ))}
                  
                  {An.map((row, i) => (
                    <React.Fragment key={i}>
                      <div className="font-bold text-slate-700 flex items-center">
                        {nodes[i]}
                      </div>
                      {row.map((val, j) => (
                        <div
                          key={j}
                          className={`aspect-square flex items-center justify-center font-semibold rounded text-xs ${
                            j === 0 && i === 0
                              ? 'bg-green-300 text-green-900'
                              : i === j
                                ? 'bg-orange-200 text-orange-800'
                                : val > 0
                                  ? 'bg-blue-200 text-blue-800'
                                  : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {val}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-600">
                • A<sup>{currentPass}</sup>的第1列 = 状态向量 x{currentPass}<br/>
                • A<sup>{currentPass}</sup>[i][j] = 从i到j经过{currentPass}步的路径数
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-3">核心思想</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-purple-700 mb-1">矩阵乘法</div>
                  <div className="text-xs space-y-1 font-mono">
                    <div>x₁ = A · x₀</div>
                    <div>x₂ = A · x₁ = A² · x₀</div>
                    <div>x₃ = A · x₂ = A³ · x₀</div>
                    <div>x₄ = A · x₃ = A⁴ · x₀</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-blue-700 mb-1">组合意义</div>
                  <div className="text-xs space-y-1">
                    <div>• A的幂次 = 传球次数</div>
                    <div>• 矩阵元素 = 路径数量</div>
                    <div>• 主对角线 = 回到自己</div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border">
                  <div className="font-semibold text-green-700 mb-1">特殊值</div>
                  <div className="text-xs space-y-1">
                    {currentPass === 0 && <div>• 0次传球：球还在a手中</div>}
                    {currentPass === 1 && <div>• 1次传球："一生五"</div>}
                    {currentPass === 2 && <div>• 2次传球："五生二十五"</div>}
                    {currentPass === 4 && <div>• 4次传球：答案 = {stateVector[0]}</div>}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-2">🤔 思考题</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>1. 如果允许传给自己，邻接矩阵如何变化？</div>
                <div>2. 从a传4次到f有多少种传法？</div>
                <div>3. 如何用组合数公式验证结果？</div>
              </div>
            </div>
          </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
