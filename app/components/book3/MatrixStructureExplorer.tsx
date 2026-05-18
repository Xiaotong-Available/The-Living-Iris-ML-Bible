'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MatrixStructureExplorer: React.FC = () => {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [highlightRow, setHighlightRow] = useState<number | null>(null);
  const [highlightCol, setHighlightCol] = useState<number | null>(null);

  const generateMatrix = () => {
    const matrix: number[][] = [];
    for (let i = 0; i < rows; i++) {
      const row: number[] = [];
      for (let j = 0; j < cols; j++) {
        row.push(i * cols + j + 1);
      }
      matrix.push(row);
    }
    return matrix;
  };

  const matrix = generateMatrix();

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">⊞</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">矩阵结构探索器</h3>
            <p className="text-slate-500">理解矩阵的行、列和元素</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
            <h4 className="text-lg font-semibold text-blue-900 mb-4">矩阵维度</h4>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">行数 (n)</label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded">{rows}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={rows}
                  onChange={(e) => setRows(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">列数 (D)</label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded">{cols}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={cols}
                  onChange={(e) => setCols(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="mt-4 bg-white p-4 rounded-lg">
              <div className="text-center">
                <div className="text-sm text-slate-600 mb-2">矩阵大小</div>
                <div className="text-2xl font-bold text-blue-700">
                  {rows} × {cols}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {rows} 行 {cols} 列，共 {rows * cols} 个元素
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">交互操作</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-200 rounded border-2 border-blue-500"></div>
                <span className="text-slate-700">点击行号高亮整行</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-200 rounded border-2 border-green-500"></div>
                <span className="text-slate-700">点击列号高亮整列</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-200 rounded border-2 border-purple-500"></div>
                <span className="text-slate-700">同时高亮显示元素</span>
              </div>
            </div>

            {(highlightRow !== null || highlightCol !== null) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-purple-50 p-3 rounded-lg"
              >
                <div className="text-sm">
                  {highlightRow !== null && highlightCol !== null && (
                    <>
                      <strong className="text-purple-700">选中元素:</strong>
                      <div className="font-mono mt-1">
                        x<sub>{highlightRow + 1},{highlightCol + 1}</sub> = {matrix[highlightRow][highlightCol]}
                      </div>
                      <div className="text-xs text-slate-600 mt-1">
                        第 {highlightRow + 1} 行，第 {highlightCol + 1} 列
                      </div>
                    </>
                  )}
                  {highlightRow !== null && highlightCol === null && (
                    <>
                      <strong className="text-blue-700">选中第 {highlightRow + 1} 行</strong>
                      <div className="text-xs text-slate-600 mt-1">行向量</div>
                    </>
                  )}
                  {highlightCol !== null && highlightRow === null && (
                    <>
                      <strong className="text-green-700">选中第 {highlightCol + 1} 列</strong>
                      <div className="text-xs text-slate-600 mt-1">列向量</div>
                    </>
                  )}
                </div>
              </motion.div>
            )}

            <button
              onClick={() => {
                setHighlightRow(null);
                setHighlightCol(null);
              }}
              className="mt-3 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-semibold transition-all"
            >
              清除选择
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">矩阵 X ({rows}×{cols})</h4>
          
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <table className="border-collapse">
                <thead>
                  <tr>
                    <th className="w-12"></th>
                    {Array.from({ length: cols }).map((_, j) => (
                      <th key={j} className="p-1">
                        <button
                          onClick={() => setHighlightCol(highlightCol === j ? null : j)}
                          className={`w-12 h-8 rounded text-sm font-semibold transition-all ${
                            highlightCol === j
                              ? 'bg-green-500 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-green-100'
                          }`}
                        >
                          {j + 1}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((row, i) => (
                    <tr key={i}>
                      <td className="p-1">
                        <button
                          onClick={() => setHighlightRow(highlightRow === i ? null : i)}
                          className={`w-12 h-12 rounded text-sm font-semibold transition-all ${
                            highlightRow === i
                              ? 'bg-blue-500 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-blue-100'
                          }`}
                        >
                          {i + 1}
                        </button>
                      </td>
                      {row.map((val, j) => (
                        <td key={j} className="p-1">
                          <motion.div
                            className={`w-12 h-12 rounded flex items-center justify-center font-mono text-sm font-semibold cursor-pointer transition-all ${
                              highlightRow === i && highlightCol === j
                                ? 'bg-purple-500 text-white scale-110 shadow-lg'
                                : highlightRow === i
                                ? 'bg-blue-200 text-blue-900'
                                : highlightCol === j
                                ? 'bg-green-200 text-green-900'
                                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                            onClick={() => {
                              setHighlightRow(i);
                              setHighlightCol(j);
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {val}
                          </motion.div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <div className="bg-blue-50 p-3 rounded">
              <strong className="text-blue-700">矩阵表示：</strong>
              <div className="font-mono text-xs mt-1">
                X<sub>{rows}×{cols}</sub> 或 X ∈ ℝ<sup>{rows}×{cols}</sup>
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded">
              <strong className="text-slate-700">元素表示：</strong>
              <div className="font-mono text-xs mt-1">
                x<sub>i,j</sub> 表示第 i 行第 j 列的元素
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">📐 矩阵维度</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• n：行数（样本数）</div>
            <div>• D：列数（特征数）</div>
            <div>• n×D 读作"n乘D"</div>
            <div>• 矩阵有 n·D 个元素</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">🎯 应用示例</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 鸢尾花数据：150×5</div>
            <div>• 图像：高×宽×通道</div>
            <div>• 时间序列：时间×特征</div>
            <div>• 文本：文档×词汇</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">💡 索引规则</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 行索引 i：1到n</div>
            <div>• 列索引 j：1到D</div>
            <div>• Python中从0开始</div>
            <div>• 数学中从1开始</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatrixStructureExplorer;
