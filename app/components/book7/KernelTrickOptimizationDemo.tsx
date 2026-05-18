'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KernelTrickOptimizationDemo() {
  const [selectedPointI, setSelectedPointI] = useState<number | null>(null);
  const [selectedPointJ, setSelectedPointJ] = useState<number | null>(null);
  const [showAllMatrix, setShowAllMatrix] = useState(false);

  // 示例数据点（4个点用于演示）
  const dataPoints = [
    { id: 1, x: [2, 3], y: 1, color: '#ef4444', label: '+1' },
    { id: 2, x: [3, 4], y: 1, color: '#ef4444', label: '+1' },
    { id: 3, x: [5, 2], y: -1, color: '#3b82f6', label: '-1' },
    { id: 4, x: [6, 3], y: -1, color: '#3b82f6', label: '-1' },
  ];

  // 计算内积（核函数）
  const calculateInnerProduct = (i: number, j: number) => {
    const xi = dataPoints[i].x;
    const xj = dataPoints[j].x;
    return xi[0] * xj[0] + xi[1] * xj[1];
  };

  // 计算完整格拉姆矩阵
  const calculateGramMatrix = () => {
    const n = dataPoints.length;
    const matrix: number[][] = [];
    for (let i = 0; i < n; i++) {
      matrix[i] = [];
      for (let j = 0; j < n; j++) {
        matrix[i][j] = calculateInnerProduct(i, j);
      }
    }
    return matrix;
  };

  const gramMatrix = calculateGramMatrix();

  return (
    <div className="space-y-6">
      {/* 核心概念说明 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
        <h5 className="text-md font-bold text-blue-900 mb-2">🎯 核技巧的关键洞察</h5>
        <div className="text-sm text-blue-800 space-y-1">
          <div>• 原始问题：需要显式计算高维映射φ(x)，计算量大</div>
          <div>• <strong>核技巧</strong>：只需计算内积⟨φ(x^(i)), φ(x^(j))⟩ = K(x^(i), x^(j))</div>
          <div>• <strong>格拉姆矩阵</strong>：存储所有数据点对之间的核函数值</div>
          <div>• 优化目标：从最小化||w||²转化为最大化关于λ的对偶函数</div>
        </div>
      </div>

      {/* 交互式格拉姆矩阵生成 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-900 mb-4">
          📊 交互式格拉姆矩阵生成（图7）
        </h5>
        <p className="text-sm text-slate-600 mb-4">
          点击数据点对，查看内积计算过程 • 格拉姆矩阵K[i,j] = x^(i) · x^(j)
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 左侧：数据点可视化 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              选择数据点对
            </div>
            <svg width="100%" height="300" viewBox="0 0 300 300" className="bg-slate-50 rounded-lg">
              {/* 坐标轴 */}
              <line x1="30" y1="270" x2="270" y2="270" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="270" stroke="#cbd5e1" strokeWidth="2" />
              <text x="280" y="275" fontSize="12" fill="#64748b">x₁</text>
              <text x="25" y="25" fontSize="12" fill="#64748b">x₂</text>

              {/* 数据点 */}
              {dataPoints.map((point, idx) => {
                const x = 30 + point.x[0] * 35;
                const y = 270 - point.x[1] * 50;
                const isSelectedI = selectedPointI === idx;
                const isSelectedJ = selectedPointJ === idx;
                const isSelected = isSelectedI || isSelectedJ;

                return (
                  <g key={point.id}>
                    {/* 选中高亮圈 */}
                    {isSelected && (
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="25"
                        fill="none"
                        stroke={isSelectedI ? '#f59e0b' : '#10b981'}
                        strokeWidth="3"
                        strokeDasharray="5,5"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}

                    {/* 数据点 */}
                    <circle
                      cx={x}
                      cy={y}
                      r="15"
                      fill={point.color}
                      stroke="white"
                      strokeWidth="2"
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => {
                        if (selectedPointI === null) {
                          setSelectedPointI(idx);
                        } else if (selectedPointJ === null && selectedPointI !== idx) {
                          setSelectedPointJ(idx);
                        } else {
                          setSelectedPointI(null);
                          setSelectedPointJ(null);
                        }
                      }}
                    />
                    <text
                      x={x}
                      y={y + 5}
                      fontSize="12"
                      fill="white"
                      textAnchor="middle"
                      fontWeight="bold"
                      className="pointer-events-none"
                    >
                      {idx + 1}
                    </text>

                    {/* 标注 */}
                    <text x={x + 25} y={y + 5} fontSize="11" fill={point.color} fontWeight="bold">
                      x^({idx + 1})
                    </text>
                    <text x={x + 25} y={y + 18} fontSize="9" fill="#64748b">
                      [{point.x[0]}, {point.x[1]}]
                    </text>
                  </g>
                );
              })}

              {/* 连线 */}
              {selectedPointI !== null && selectedPointJ !== null && (
                <motion.line
                  x1={30 + dataPoints[selectedPointI].x[0] * 35}
                  y1={270 - dataPoints[selectedPointI].x[1] * 50}
                  x2={30 + dataPoints[selectedPointJ].x[0] * 35}
                  y2={270 - dataPoints[selectedPointJ].x[1] * 50}
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              )}
            </svg>

            <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded p-2">
              <div className="font-semibold mb-1">操作说明：</div>
              <div>1️⃣ 点击第一个数据点（橙色圈）</div>
              <div>2️⃣ 点击第二个数据点（绿色圈）</div>
              <div>3️⃣ 查看右侧内积计算过程</div>
              <div>4️⃣ 再次点击任意点重置选择</div>
            </div>
          </div>

          {/* 右侧：内积计算过程 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              内积计算过程
            </div>
            <AnimatePresence mode="wait">
              {selectedPointI !== null && selectedPointJ !== null ? (
                <motion.div
                  key={`${selectedPointI}-${selectedPointJ}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-4"
                >
                  {/* 选中的点信息 */}
                  <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
                    <div className="font-semibold text-amber-900 mb-2">选中点对</div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <div className="font-mono text-amber-900">
                          x^({selectedPointI + 1}) = [{dataPoints[selectedPointI].x[0]}, {dataPoints[selectedPointI].x[1]}]
                        </div>
                        <div className="text-amber-700 text-xs">
                          标签: {dataPoints[selectedPointI].label}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-green-900">
                          x^({selectedPointJ + 1}) = [{dataPoints[selectedPointJ].x[0]}, {dataPoints[selectedPointJ].x[1]}]
                        </div>
                        <div className="text-green-700 text-xs">
                          标签: {dataPoints[selectedPointJ].label}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 内积计算步骤 */}
                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <div className="font-semibold text-purple-900 mb-2">核函数计算</div>
                    <div className="space-y-2 text-sm font-mono">
                      <div className="text-purple-900">
                        K(x^({selectedPointI + 1}), x^({selectedPointJ + 1})) = x^({selectedPointI + 1}) · x^({selectedPointJ + 1})
                      </div>
                      <div className="text-purple-800">
                        = [{dataPoints[selectedPointI].x[0]}, {dataPoints[selectedPointI].x[1]}] · [{dataPoints[selectedPointJ].x[0]}, {dataPoints[selectedPointJ].x[1]}]
                      </div>
                      <div className="text-purple-800">
                        = {dataPoints[selectedPointI].x[0]} × {dataPoints[selectedPointJ].x[0]} + {dataPoints[selectedPointI].x[1]} × {dataPoints[selectedPointJ].x[1]}
                      </div>
                      <div className="text-purple-800">
                        = {dataPoints[selectedPointI].x[0] * dataPoints[selectedPointJ].x[0]} + {dataPoints[selectedPointI].x[1] * dataPoints[selectedPointJ].x[1]}
                      </div>
                      <div className="text-xl text-purple-900 font-bold mt-2">
                        = {calculateInnerProduct(selectedPointI, selectedPointJ)}
                      </div>
                    </div>
                  </div>

                  {/* 格拉姆矩阵位置 */}
                  <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                    <div className="font-semibold text-blue-900 mb-2">在格拉姆矩阵中的位置</div>
                    <div className="text-sm text-blue-800">
                      K[{selectedPointI + 1}, {selectedPointJ + 1}] = {calculateInnerProduct(selectedPointI, selectedPointJ)}
                    </div>
                    {selectedPointI === selectedPointJ && (
                      <div className="text-xs text-blue-700 mt-2">
                        📌 对角线元素：x^({selectedPointI + 1}) · x^({selectedPointI + 1}) = ||x^({selectedPointI + 1})||² （模长平方）
                      </div>
                    )}
                    {selectedPointI !== selectedPointJ && (
                      <div className="text-xs text-blue-700 mt-2">
                        📌 非对角线元素：衡量两点的相似度
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center bg-slate-50 rounded-lg p-8 text-center"
                >
                  <div className="text-slate-400">
                    <div className="text-4xl mb-2">👆</div>
                    <div className="text-sm">点击左侧数据点开始计算内积</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="mt-6 flex gap-3 justify-center">
          <button
            onClick={() => {
              setSelectedPointI(null);
              setSelectedPointJ(null);
              setShowAllMatrix(!showAllMatrix);
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold"
          >
            {showAllMatrix ? '隐藏' : '显示'}完整格拉姆矩阵
          </button>
          <button
            onClick={() => {
              setSelectedPointI(null);
              setSelectedPointJ(null);
            }}
            className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all"
          >
            重置选择
          </button>
        </div>
      </div>

      {/* 完整格拉姆矩阵展示 */}
      <AnimatePresence>
        {showAllMatrix && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-xl p-6 border-2 border-slate-200"
          >
            <h5 className="text-lg font-bold text-slate-900 mb-4 text-center">
              完整格拉姆矩阵 K（4×4）
            </h5>

            {/* 矩阵可视化 */}
            <div className="flex justify-center mb-6">
              <div className="inline-grid grid-cols-4 gap-3">
                {gramMatrix.map((row, i) =>
                  row.map((value, j) => {
                    const isDiagonal = i === j;
                    const isSelected = 
                      (selectedPointI === i && selectedPointJ === j) ||
                      (selectedPointI === j && selectedPointJ === i);
                    
                    return (
                      <motion.div
                        key={`${i}-${j}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: (i * 4 + j) * 0.05 }}
                        className={`w-20 h-20 flex flex-col items-center justify-center rounded-lg border-2 ${
                          isSelected
                            ? 'bg-purple-100 border-purple-400 scale-110'
                            : isDiagonal
                            ? 'bg-amber-100 border-amber-400'
                            : 'bg-blue-50 border-blue-300'
                        } transition-all cursor-pointer hover:scale-105`}
                        onClick={() => {
                          setSelectedPointI(i);
                          setSelectedPointJ(j);
                        }}
                      >
                        <div className="text-xs text-slate-600">K[{i + 1},{j + 1}]</div>
                        <div className="text-lg font-bold text-slate-900">{value}</div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 矩阵解释 */}
            <div className="grid md:grid-cols-3 gap-3 text-xs">
              <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                <div className="font-semibold text-amber-900 mb-1">对角线（黄色）</div>
                <div className="text-slate-700">
                  K[i,i] = x^(i)·x^(i) = ||x^(i)||²<br />
                  点自身的模长平方
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-1">非对角线（蓝色）</div>
                <div className="text-slate-700">
                  K[i,j] = x^(i)·x^(j)<br />
                  两点之间的内积（相似度）
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                <div className="font-semibold text-slate-900 mb-1">对称性</div>
                <div className="text-slate-700">
                  K[i,j] = K[j,i]<br />
                  内积满足交换律
                </div>
              </div>
            </div>

            {/* 图7说明 */}
            <div className="mt-4 text-center text-sm text-slate-600">
              图7. 格拉姆矩阵示意图 • X^T X 矩阵乘法 • 非线性核
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 核技巧优化流程总结 */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <h5 className="text-md font-bold text-green-900 mb-3">🎓 核技巧优化问题转换</h5>
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">步骤1: 原始问题（公式7）</div>
            <div className="text-slate-700 font-mono text-xs">
              min<sub>w,b</sub> ||w||²/2 subject to y^(i)(w^T φ(x^(i)) + b) ≥ 1
            </div>
            <div className="text-slate-600 text-xs mt-1">
              需要显式计算高维映射φ(x)，计算复杂
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">步骤2: 拉格朗日函数（公式8-10）</div>
            <div className="text-slate-700 font-mono text-xs">
              L(w,b,λ) → 偏导为0 → w = Σλ<sub>i</sub>y^(i)φ(x^(i))
            </div>
            <div className="text-slate-600 text-xs mt-1">
              w可表示为数据点的线性组合
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">步骤3: 核函数替换（公式11-14）</div>
            <div className="text-slate-700 font-mono text-xs">
              ⟨φ(x^(i)), φ(x^(j))⟩ → K(x^(i), x^(j)) = 核函数
            </div>
            <div className="text-slate-600 text-xs mt-1">
              用核函数替换内积，无需计算φ(x)
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">步骤4: 对偶问题（公式21）</div>
            <div className="text-slate-700 font-mono text-xs">
              max<sub>λ</sub> Σλ<sub>i</sub> - ½ΣΣλ<sub>i</sub>λ<sub>j</sub>y^(i)y^(j)K(x^(i), x^(j))
            </div>
            <div className="text-slate-600 text-xs mt-1">
              只关于λ的优化问题，格拉姆矩阵参与计算
            </div>
          </div>

          <div className="bg-white rounded-lg p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">步骤5: 决策函数（公式23-24）</div>
            <div className="text-slate-700 font-mono text-xs">
              f(x) = Σλ<sub>i</sub>y^(i)K(x^(i), x) + b
            </div>
            <div className="text-slate-600 text-xs mt-1">
              分类新点只需计算核函数K(x^(i), x)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
