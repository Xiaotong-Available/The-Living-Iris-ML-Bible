'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'matrix' | 'column-vectors' | 'row-vectors' | 'transpose';

const MatrixVectorViewDemo: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('matrix');

  const matrix = [
    [1, 2, 3],
    [4, 5, 6]
  ];

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">⟷</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">矩阵的向量视图</h3>
            <p className="text-slate-500">矩阵可以看作列向量组或行向量组</p>
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { mode: 'matrix' as ViewMode, label: '矩阵视图', icon: '⊞' },
          { mode: 'column-vectors' as ViewMode, label: '列向量视图', icon: '⇓' },
          { mode: 'row-vectors' as ViewMode, label: '行向量视图', icon: '⇒' },
          { mode: 'transpose' as ViewMode, label: '转置', icon: '⤭' }
        ].map(({ mode, label, icon }) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`p-4 rounded-xl transition-all ${
              viewMode === mode
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-2xl mb-1">{icon}</div>
            <div className="text-sm font-semibold">{label}</div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">可视化</h4>
          
          <div className="flex items-center justify-center min-h-[400px]">
            <AnimatePresence mode="wait">
              {viewMode === 'matrix' && (
                <motion.div
                  key="matrix"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-col gap-2"
                >
                  <div className="text-center mb-2 font-mono text-sm text-slate-600">
                    X<sub>2×3</sub>
                  </div>
                  {matrix.map((row, i) => (
                    <div key={i} className="flex gap-2">
                      {row.map((val, j) => (
                        <motion.div
                          key={j}
                          className="w-20 h-20 bg-blue-500 text-white rounded-lg flex items-center justify-center text-2xl font-bold shadow-md"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: (i * row.length + j) * 0.05 }}
                        >
                          {val}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}

              {viewMode === 'column-vectors' && (
                <motion.div
                  key="column-vectors"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="flex gap-6 items-end"
                >
                  {matrix[0].map((_, j) => (
                    <div key={j} className="flex flex-col gap-2 items-center">
                      <div className="text-sm font-semibold text-slate-600 mb-2">
                        x<sup>({j + 1})</sup>
                      </div>
                      {matrix.map((row, i) => (
                        <motion.div
                          key={i}
                          className="w-20 h-20 text-white rounded-lg flex items-center justify-center text-2xl font-bold shadow-md"
                          style={{ backgroundColor: colors[j % colors.length] }}
                          initial={{ y: 50, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: (i + j * matrix.length) * 0.1 }}
                        >
                          {row[j]}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}

              {viewMode === 'row-vectors' && (
                <motion.div
                  key="row-vectors"
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  className="flex flex-col gap-6"
                >
                  {matrix.map((row, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <div className="text-sm font-semibold text-slate-600">
                        x<sub>({i + 1})</sub>
                      </div>
                      <div className="flex gap-2">
                        {row.map((val, j) => (
                          <motion.div
                            key={j}
                            className="w-20 h-20 text-white rounded-lg flex items-center justify-center text-2xl font-bold shadow-md"
                            style={{ backgroundColor: colors[i % colors.length] }}
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: (j + i * row.length) * 0.1 }}
                          >
                            {val}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {viewMode === 'transpose' && (
                <motion.div
                  key="transpose"
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  className="flex flex-col gap-2"
                >
                  <div className="text-center mb-2 font-mono text-sm text-slate-600">
                    X<sup>T</sup><sub>3×2</sub>
                  </div>
                  {matrix[0].map((_, j) => (
                    <div key={j} className="flex gap-2">
                      {matrix.map((row, i) => (
                        <motion.div
                          key={i}
                          className="w-20 h-20 bg-purple-500 text-white rounded-lg flex items-center justify-center text-2xl font-bold shadow-md"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: (j * matrix.length + i) * 0.05 }}
                        >
                          {row[j]}
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-4">
          {viewMode === 'matrix' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200"
            >
              <h4 className="text-lg font-semibold text-blue-900 mb-3">矩阵视图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>矩阵是数字按长方形方式排列的表格。</p>
                <div className="bg-white p-3 rounded mt-2">
                  <div className="font-mono text-center">
                    X = [1  2  3]
                    <br />
                    [4  5  6]<sub>2×3</sub>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  • 2行3列的矩阵<br/>
                  • 共6个元素<br/>
                  • 记作 X<sub>2×3</sub> 或 X ∈ ℝ<sup>2×3</sup>
                </p>
              </div>
            </motion.div>
          )}

          {viewMode === 'column-vectors' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200"
            >
              <h4 className="text-lg font-semibold text-green-900 mb-3">列向量视图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>矩阵可以看作是一组列向量并排放置。</p>
                <div className="bg-white p-3 rounded mt-2">
                  <div className="font-mono text-sm">
                    X = [x<sup>(1)</sup> x<sup>(2)</sup> x<sup>(3)</sup>]
                    <br />
                    <br />
                    x<sup>(1)</sup> = [1, 4]<sup>T</sup>
                    <br />
                    x<sup>(2)</sup> = [2, 5]<sup>T</sup>
                    <br />
                    x<sup>(3)</sup> = [3, 6]<sup>T</sup>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  • 3个列向量<br/>
                  • 每个列向量有2个元素<br/>
                  • 列向量是竖直排列
                </p>
              </div>
            </motion.div>
          )}

          {viewMode === 'row-vectors' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-2 border-orange-200"
            >
              <h4 className="text-lg font-semibold text-orange-900 mb-3">行向量视图</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>矩阵也可以看作是一组行向量上下叠放。</p>
                <div className="bg-white p-3 rounded mt-2">
                  <div className="font-mono text-sm">
                    X = [x<sub>(1)</sub>]
                    <br />
                    [x<sub>(2)</sub>]
                    <br />
                    <br />
                    x<sub>(1)</sub> = [1, 2, 3]
                    <br />
                    x<sub>(2)</sub> = [4, 5, 6]
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  • 2个行向量<br/>
                  • 每个行向量有3个元素<br/>
                  • 行向量是水平排列
                </p>
              </div>
            </motion.div>
          )}

          {viewMode === 'transpose' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200"
            >
              <h4 className="text-lg font-semibold text-purple-900 mb-3">矩阵转置</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <p>转置是将矩阵的行列互换的操作。</p>
                <div className="bg-white p-3 rounded mt-2">
                  <div className="font-mono text-sm">
                    X<sup>T</sup> = [1  4]
                    <br />
                    [2  5]
                    <br />
                    [3  6]<sub>3×2</sub>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  • 原矩阵的第i行变成第i列<br/>
                  • 原矩阵的第j列变成第j行<br/>
                  • (X<sup>T</sup>)<sub>i,j</sub> = X<sub>j,i</sub><br/>
                  • (X<sup>T</sup>)<sup>T</sup> = X
                </p>
              </div>
            </motion.div>
          )}

          <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
            <h5 className="text-sm font-semibold text-slate-800 mb-3">数学表示</h5>
            <div className="space-y-2 text-xs font-mono">
              <div className="bg-slate-50 p-2 rounded">
                <strong>矩阵:</strong> X<sub>2×3</sub>
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <strong>列向量:</strong> x<sup>(j)</sup>, j=1,2,3
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <strong>行向量:</strong> x<sub>(i)</sub>, i=1,2
              </div>
              <div className="bg-slate-50 p-2 rounded">
                <strong>转置:</strong> X<sup>T</sup><sub>3×2</sub>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">📊 列向量视图</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 矩阵 = 多个列向量并排</div>
            <div>• 列数 = 列向量个数</div>
            <div>• 用于特征表示</div>
            <div>• 线性代数运算基础</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">📈 行向量视图</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 矩阵 = 多个行向量堆叠</div>
            <div>• 行数 = 行向量个数</div>
            <div>• 用于样本表示</div>
            <div>• 数据分析常用视角</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">🔄 转置操作</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 行列互换</div>
            <div>• 维度变为 D×n</div>
            <div>• 对称矩阵: X<sup>T</sup>=X</div>
            <div>• (AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatrixVectorViewDemo;
