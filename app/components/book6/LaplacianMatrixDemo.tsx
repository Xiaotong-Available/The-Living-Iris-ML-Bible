'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'formula' | 'spectral' | 'clustering' | 'examples';

export default function LaplacianMatrixDemo() {
  const [viewMode, setViewMode] = useState<ViewMode>('formula');
  const [useNormalized, setUseNormalized] = useState(false);
  const [showCalculation, setShowCalculation] = useState(false);
  const [calculationStep, setCalculationStep] = useState(0);
  const [showHeatmap, setShowHeatmap] = useState(false);

  // 简化的空手道俱乐部数据（34个节点太多，这里用8个节点示例）
  const simpleGraph = {
    nodes: ['1', '2', '3', '4', '5', '6', '7', '8'],
    edges: [
      [0, 1], [0, 2], [0, 3],
      [1, 2], [1, 3],
      [2, 3],
      [4, 5], [4, 6], [4, 7],
      [5, 6], [5, 7],
      [6, 7],
      [3, 4], // 连接两个簇
    ],
    positions: [
      [80, 100], [180, 80], [180, 120], [120, 160],
      [200, 160], [260, 120], [260, 180], [320, 150],
    ],
  };

  // 邻接矩阵
  const adjacencyMatrix = useMemo(() => {
    const n = simpleGraph.nodes.length;
    const A = Array(n).fill(0).map(() => Array(n).fill(0));
    
    simpleGraph.edges.forEach(([i, j]) => {
      A[i][j] = 1;
      A[j][i] = 1;
    });
    
    return A;
  }, []);

  // 度矩阵
  const degreeMatrix = useMemo(() => {
    const n = simpleGraph.nodes.length;
    const D = Array(n).fill(0).map(() => Array(n).fill(0));
    
    adjacencyMatrix.forEach((row, i) => {
      D[i][i] = row.reduce((sum, val) => sum + val, 0);
    });
    
    return D;
  }, [adjacencyMatrix]);

  // 拉普拉斯矩阵 L = D - A
  const laplacianMatrix = useMemo(() => {
    const n = simpleGraph.nodes.length;
    return degreeMatrix.map((row, i) => 
      row.map((val, j) => val - adjacencyMatrix[i][j])
    );
  }, [degreeMatrix, adjacencyMatrix]);

  // 归一化拉普拉斯矩阵（简化计算）
  const normalizedLaplacian = useMemo(() => {
    const n = simpleGraph.nodes.length;
    const L_norm = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          L_norm[i][j] = 1;
        } else if (adjacencyMatrix[i][j] === 1) {
          const d_i = degreeMatrix[i][i];
          const d_j = degreeMatrix[j][j];
          L_norm[i][j] = -1 / Math.sqrt(d_i * d_j);
        }
      }
    }
    
    return L_norm;
  }, [adjacencyMatrix, degreeMatrix]);

  // 模拟特征值（实际应该通过数值方法计算）
  const mockEigenvalues = [0, 0.38, 1.09, 1.62, 2.15, 2.68, 3.21, 3.87];
  
  // 模拟聚类结果（基于第二特征向量）
  const clusterLabels = [0, 0, 0, 0, 1, 1, 1, 1];

  const currentMatrix = useNormalized ? normalizedLaplacian : laplacianMatrix;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          21.4 拉普拉斯矩阵
        </h3>
        <p className="text-purple-100 text-sm">
          图的谱分解与聚类
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-purple-50 rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-3">拉普拉斯矩阵定义</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded border">
              <div className="font-semibold text-purple-700 mb-2">一般形式</div>
              <div className="font-mono text-center text-lg mb-2">L = D - A</div>
              <div className="text-xs text-slate-600">
                • D：度矩阵（对角矩阵）<br/>
                • A：邻接矩阵<br/>
                • L：拉普拉斯矩阵（对称矩阵）
              </div>
            </div>
            <div className="p-4 bg-white rounded border">
              <div className="font-semibold text-blue-700 mb-2">归一化形式</div>
              <div className="font-mono text-center text-sm mb-2">
                L<sub>norm</sub> = D<sup>-1/2</sup> L D<sup>-1/2</sup>
              </div>
              <div className="text-xs text-slate-600">
                = I - D<sup>-1/2</sup> A D<sup>-1/2</sup><br/>
                归一化后特征值∈[0, 2]
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3 justify-center">
          {[
            { mode: 'formula' as ViewMode, label: '矩阵计算', icon: '🔢' },
            { mode: 'examples' as ViewMode, label: '常见图', icon: '📐' },
            { mode: 'spectral' as ViewMode, label: '谱分解', icon: '📊' },
            { mode: 'clustering' as ViewMode, label: '谱聚类', icon: '🎯' },
          ].map(({ mode, label, icon }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                viewMode === mode
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'formula' && (
            <motion.div
              key="formula"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-4">
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={useNormalized}
                    onChange={(e) => setUseNormalized(e.target.checked)}
                    className="rounded"
                  />
                  <span>使用归一化形式</span>
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setShowCalculation(!showCalculation);
                      setCalculationStep(0);
                    }}
                    className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors text-sm"
                  >
                    {showCalculation ? '隐藏' : '显示'}计算步骤
                  </button>
                  <button
                    onClick={() => setShowHeatmap(!showHeatmap)}
                    className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold transition-colors text-sm"
                  >
                    {showHeatmap ? '矩阵' : '热图'}视图
                  </button>
                </div>
              </div>

              {showCalculation && (
                <div className="mb-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                  <div className="flex items-center gap-2 mb-4">
                    {[0, 1, 2].map(step => (
                      <button
                        key={step}
                        onClick={() => setCalculationStep(step)}
                        className={`flex-1 px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                          calculationStep === step
                            ? 'bg-purple-500 text-white'
                            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                      >
                        步骤{step + 1}
                      </button>
                    ))}
                  </div>
                  <div className="p-4 bg-white rounded-lg border">
                    {calculationStep === 0 && (
                      <div className="space-y-2 text-sm">
                        <div className="font-semibold text-purple-800">步骤1：计算度矩阵D</div>
                        <div className="text-slate-700">度矩阵是对角矩阵，D[i][i] = 节点i的度数</div>
                        <div className="font-mono text-center p-3 bg-purple-50 rounded">D[i][i] = Σ A[i][j]</div>
                      </div>
                    )}
                    {calculationStep === 1 && (
                      <div className="space-y-2 text-sm">
                        <div className="font-semibold text-purple-800">步骤2：减去邻接矩阵A</div>
                        <div className="text-slate-700">逐元素计算 L = D - A</div>
                        <div className="font-mono text-center p-3 bg-purple-50 rounded">L[i][j] = D[i][j] - A[i][j]</div>
                      </div>
                    )}
                    {calculationStep === 2 && (
                      <div className="space-y-2 text-sm">
                        <div className="font-semibold text-purple-800">步骤3：得到拉普拉斯矩阵L</div>
                        <div className="text-slate-700">
                          • 对角线：L[i][i] = 节点i的度数<br/>
                          • 非对角线：L[i][j] = -1（若有边）或0
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {showHeatmap ? (
                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-800 text-center">
                    {useNormalized ? '归一化拉普拉斯矩阵热图' : '拉普拉斯矩阵热图'}
                  </h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                    <svg width="100%" height="400" viewBox="0 0 400 400">
                      {currentMatrix.map((row, i) => 
                        row.map((val, j) => {
                          const size = 48;
                          const x = 20 + j * (size + 1);
                          const y = 20 + i * (size + 1);
                          const maxVal = Math.max(...currentMatrix.flat().map(v => Math.abs(v)));
                          const intensity = Math.abs(val) / maxVal;
                          
                          let color;
                          if (i === j) {
                            color = `rgb(${Math.floor(100 + 155 * intensity)}, ${Math.floor(100 + 155 * intensity * 0.5)}, ${Math.floor(255 * (1 - intensity * 0.5))})`;
                          } else if (val < 0) {
                            color = `rgb(${Math.floor(255 * (1 - intensity))}, ${Math.floor(100 + 155 * intensity * 0.5)}, ${Math.floor(100 + 155 * intensity)})`;
                          } else {
                            color = '#f1f5f9';
                          }
                          
                          return (
                            <g key={`${i}-${j}`}>
                              <rect
                                x={x}
                                y={y}
                                width={size}
                                height={size}
                                fill={color}
                                stroke="white"
                                strokeWidth="1"
                              />
                            </g>
                          );
                        })
                      )}
                    </svg>
                  </div>
                  <div className="flex items-center justify-center gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ background: 'rgb(100, 100, 255)' }}></div>
                      <span>对角线（度数）</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ background: 'rgb(100, 177, 255)' }}></div>
                      <span>负值（邻接）</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-slate-100"></div>
                      <span>零值</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid lg:grid-cols-3 gap-6">
                {/* 度矩阵 */}
                <div className="min-w-0">
                  <h4 className="font-semibold text-slate-800 mb-4 text-center">度矩阵 D</h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                    <div className="grid grid-cols-8 gap-[2px] text-center">
                      {degreeMatrix.map((row, i) => (
                        row.map((val, j) => (
                          <div
                            key={`${i}-${j}`}
                            className={`aspect-square flex items-center justify-center text-[8px] font-bold rounded ${
                              i === j
                                ? 'bg-green-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {val}
                          </div>
                        ))
                      ))}
                    </div>
                  </div>
                </div>

                {/* 邻接矩阵 */}
                <div className="min-w-0">
                  <h4 className="font-semibold text-slate-800 mb-4 text-center">邻接矩阵 A</h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                    <div className="grid grid-cols-8 gap-[2px] text-center">
                      {adjacencyMatrix.map((row, i) => (
                        row.map((val, j) => (
                          <div
                            key={`${i}-${j}`}
                            className={`aspect-square flex items-center justify-center text-[8px] font-bold rounded ${
                              val === 1
                                ? 'bg-blue-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {val}
                          </div>
                        ))
                      ))}
                    </div>
                  </div>
                </div>

                {/* 拉普拉斯矩阵 */}
                <div className="min-w-0">
                  <h4 className="font-semibold text-slate-800 mb-4 text-center">
                    {useNormalized ? '归一化拉普拉斯 L_norm' : '拉普拉斯矩阵 L'}
                  </h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
                    <div className="grid grid-cols-8 gap-[2px] text-center">
                      {currentMatrix.map((row, i) => (
                        row.map((val, j) => (
                          <div
                            key={`${i}-${j}`}
                            className={`aspect-square flex items-center justify-center text-[7px] font-bold rounded ${
                              val > 0
                                ? 'bg-purple-500 text-white'
                                : val < 0
                                  ? 'bg-red-400 text-white'
                                  : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {Math.abs(val) < 0.01 ? '0' : val.toFixed(1)}
                          </div>
                        ))
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-4">拉普拉斯矩阵性质</h4>
                  <div className="text-sm text-slate-700 space-y-2 text-xs">
                    <div>• <strong>对称矩阵</strong>：L = L<sup>T</sup></div>
                    <div>• <strong>半正定</strong>：所有特征值 ≥ 0</div>
                    <div>• <strong>行和=0</strong>：每行元素和为0</div>
                    <div>• <strong>对角线</strong>：L[i][i] = 节点i的度</div>
                    <div>• <strong>非对角线</strong>：L[i][j] = -1（若有边）或0</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-4">为什么叫拉普拉斯？</h4>
                  <div className="text-sm text-slate-700 space-y-2 text-xs">
                    <div>• 类似于<strong>拉普拉斯算子</strong>（二阶微分）</div>
                    <div>• 连续域：∇²f = ∂²f/∂x² + ∂²f/∂y²</div>
                    <div>• 离散域：Lf = (度-邻居值之和)</div>
                    <div className="p-3 bg-white rounded border mt-3">
                      <div className="font-mono text-center text-[10px]">
                        (Lf)<sub>i</sub> = d<sub>i</sub>f<sub>i</sub> - Σ<sub>j~i</sub> f<sub>j</sub>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === 'examples' && (
            <motion.div
              key="examples"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-200">
                <h4 className="font-bold text-indigo-800 mb-4">常见图的归一化拉普拉斯矩阵</h4>
                <div className="text-sm text-slate-700 mb-4">
                  不同图结构有不同的拉普拉斯矩阵模式，反映了图的几何和代数性质。
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  { name: '完全图K₄', pattern: [[1, -0.33, -0.33, -0.33], [-0.33, 1, -0.33, -0.33], [-0.33, -0.33, 1, -0.33], [-0.33, -0.33, -0.33, 1]], desc: '所有节点两两相连' },
                  { name: '路径图P₄', pattern: [[1, -0.71, 0, 0], [-0.71, 1, -0.58, 0], [0, -0.58, 1, -0.71], [0, 0, -0.71, 1]], desc: '节点排成一条链' },
                  { name: '环图C₄', pattern: [[1, -0.5, 0, -0.5], [-0.5, 1, -0.5, 0], [0, -0.5, 1, -0.5], [-0.5, 0, -0.5, 1]], desc: '节点排成一个环' },
                  { name: '星图S₄', pattern: [[1, -0.58, -0.58, -0.58], [-0.58, 1, 0, 0], [-0.58, 0, 1, 0], [-0.58, 0, 0, 1]], desc: '中心节点连接所有外围' },
                ].map(({ name, pattern, desc }) => (
                  <div key={name} className="bg-white rounded-xl border border-slate-200 p-4">
                    <h5 className="font-semibold text-slate-800 mb-3 text-center">{name}</h5>
                    <div className="bg-slate-50 rounded-lg border border-slate-200 p-3 mb-3">
                      <div className="grid grid-cols-4 gap-1 text-center">
                        {pattern.map((row, i) => 
                          row.map((val, j) => (
                            <div
                              key={`${i}-${j}`}
                              className={`aspect-square flex items-center justify-center text-[8px] font-bold rounded ${
                                i === j
                                  ? 'bg-indigo-500 text-white'
                                  : val < 0
                                    ? 'bg-blue-300 text-blue-900'
                                    : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              {Math.abs(val) < 0.01 ? '0' : val.toFixed(2)}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                    <div className="text-xs text-slate-600 text-center">{desc}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-green-800 mb-4">观察模式</h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-green-700 mb-2">对角线</div>
                    <div className="text-xs text-slate-700">归一化后全为1</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-2">非对角线</div>
                    <div className="text-xs text-slate-700">负值表示邻接关系</div>
                  </div>
                  <div className="p-3 bg-white rounded border">
                    <div className="font-semibold text-purple-700 mb-2">对称性</div>
                    <div className="text-xs text-slate-700">矩阵关于对角线对称</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === 'spectral' && (
            <motion.div
              key="spectral"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                <h4 className="font-bold text-indigo-800 mb-4">谱分解（特征值分解）</h4>
                <div className="p-4 bg-white rounded border mb-4">
                  <div className="font-mono text-center text-lg mb-2">
                    L = V Λ V<sup>T</sup>
                  </div>
                  <div className="text-sm text-slate-600 text-center">
                    V = 特征向量矩阵，Λ = 特征值对角矩阵
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-blue-50 rounded border">
                    <div className="font-semibold text-blue-700 mb-2">特征值的意义</div>
                    <div className="text-xs space-y-1">
                      <div>• λ₁ = 0（总是）</div>
                      <div>• λ₂：代数连通度</div>
                      <div>• λ₂ &gt; 0 ⟺ 图连通</div>
                      <div>• λ₂越大，图越"紧密"</div>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded border">
                    <div className="font-semibold text-green-700 mb-2">特征向量的意义</div>
                    <div className="text-xs space-y-1">
                      <div>• v₁ = [1,1,...,1]（常向量）</div>
                      <div>• v₂：Fiedler向量</div>
                      <div>• v₂用于图分割</div>
                      <div>• v₂符号变化处是分割点</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">特征值谱（散点图）</h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                    <svg width="100%" height="250" viewBox="0 0 400 250">
                      {/* 坐标轴 */}
                      <line x1="50" y1="200" x2="350" y2="200" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="50" y1="30" x2="50" y2="200" stroke="#94a3b8" strokeWidth="2" />
                      
                      {/* 特征值点 */}
                      {mockEigenvalues.map((val, i) => (
                        <g key={i}>
                          <circle
                            cx={50 + (i / 7) * 300}
                            cy={200 - val * 40}
                            r="6"
                            fill="#8b5cf6"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={50 + (i / 7) * 300}
                            y={220}
                            textAnchor="middle"
                            className="text-xs fill-slate-600"
                          >
                            λ{i + 1}
                          </text>
                          <text
                            x={50 + (i / 7) * 300}
                            y={200 - val * 40 - 12}
                            textAnchor="middle"
                            className="text-xs font-bold fill-purple-700"
                          >
                            {val.toFixed(2)}
                          </text>
                        </g>
                      ))}
                      
                      {/* 标注 */}
                      <text x="200" y="245" textAnchor="middle" className="text-sm fill-slate-700">
                        特征值索引
                      </text>
                      <text x="20" y="120" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 120)">
                        特征值
                      </text>
                      
                      {/* 高亮第二特征值 */}
                      <rect
                        x={50 + (1 / 7) * 300 - 15}
                        y={200 - mockEigenvalues[1] * 40 - 15}
                        width="30"
                        height="30"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeDasharray="4"
                      />
                      <text
                        x={50 + (1 / 7) * 300 + 25}
                        y={200 - mockEigenvalues[1] * 40 + 5}
                        className="text-xs font-bold fill-green-700"
                      >
                        用于聚类
                      </text>
                    </svg>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">特征值直方图</h4>
                  <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 mb-4">
                    <svg width="100%" height="250" viewBox="0 0 400 250">
                      <line x1="50" y1="200" x2="350" y2="200" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="50" y1="30" x2="50" y2="200" stroke="#94a3b8" strokeWidth="2" />
                      
                      {mockEigenvalues.map((val, i) => {
                        const barWidth = 35;
                        const x = 50 + i * 42;
                        const height = 150;
                        return (
                          <g key={i}>
                            <rect
                              x={x}
                              y={200 - height}
                              width={barWidth}
                              height={height}
                              fill="#6366f1"
                              opacity={i === 1 ? 1 : 0.6}
                              stroke={i === 1 ? '#10b981' : 'none'}
                              strokeWidth="2"
                            />
                            <text
                              x={x + barWidth / 2}
                              y={220}
                              textAnchor="middle"
                              className="text-xs fill-slate-600"
                            >
                              {i + 1}
                            </text>
                          </g>
                        );
                      })}
                      
                      <text x="200" y="245" textAnchor="middle" className="text-sm fill-slate-700">
                        特征值索引
                      </text>
                      <text x="20" y="120" textAnchor="middle" className="text-sm fill-slate-700" transform="rotate(-90, 20, 120)">
                        频数
                      </text>
                    </svg>
                  </div>

                  <h4 className="font-semibold text-slate-800 mb-4 mt-6">特征值分布特点</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-purple-50 rounded border border-purple-200">
                      <div className="font-semibold text-purple-700 mb-2">λ₁ = 0</div>
                      <div className="text-sm text-slate-700">
                        对应特征向量v₁ = [1, 1, ..., 1]<br/>
                        <span className="text-xs text-slate-500">表示图的连通分量数量</span>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-green-50 rounded border border-green-200">
                      <div className="font-semibold text-green-700 mb-2">λ₂（代数连通度）</div>
                      <div className="text-sm text-slate-700">
                        Fiedler特征值，衡量图的连通性<br/>
                        <span className="text-xs text-slate-500">λ₂越大，图越难被分割</span>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-blue-50 rounded border border-blue-200">
                      <div className="font-semibold text-blue-700 mb-2">其他特征值</div>
                      <div className="text-sm text-slate-700">
                        反映图的几何和拓扑性质<br/>
                        <span className="text-xs text-slate-500">用于社区检测、图嵌入</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === 'clustering' && (
            <motion.div
              key="clustering"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <h4 className="font-bold text-green-800 mb-4">谱聚类算法</h4>
                <div className="grid md:grid-cols-4 gap-3 text-sm">
                  {[
                    { step: '1', title: '构建拉普拉斯', desc: 'L = D - A' },
                    { step: '2', title: '谱分解', desc: '计算特征值/向量' },
                    { step: '3', title: '取Fiedler向量', desc: '第2小特征值对应' },
                    { step: '4', title: '阈值分割', desc: 'v₂ > 0 → 簇1\nv₂ ≤ 0 → 簇2' },
                  ].map(({ step, title, desc }) => (
                    <div key={step} className="p-3 bg-white rounded border">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">
                          {step}
                        </div>
                        <div className="font-semibold text-green-700 text-xs">{title}</div>
                      </div>
                      <div className="text-xs text-slate-600 whitespace-pre-line">{desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">聚类前（原始图）</h4>
                  <svg width="100%" height="300" viewBox="0 0 400 300" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 绘制边 */}
                    {simpleGraph.edges.map(([i, j], idx) => {
                      const pos1 = simpleGraph.positions[i];
                      const pos2 = simpleGraph.positions[j];
                      return (
                        <line
                          key={idx}
                          x1={pos1[0]}
                          y1={pos1[1]}
                          x2={pos2[0]}
                          y2={pos2[1]}
                          stroke="#cbd5e1"
                          strokeWidth="2"
                        />
                      );
                    })}
                    
                    {/* 绘制节点 */}
                    {simpleGraph.nodes.map((node, i) => {
                      const pos = simpleGraph.positions[i];
                      return (
                        <g key={node}>
                          <circle
                            cx={pos[0]}
                            cy={pos[1]}
                            r="18"
                            fill="#94a3b8"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={pos[0]}
                            y={pos[1] + 5}
                            textAnchor="middle"
                            className="text-sm font-bold fill-white"
                          >
                            {node}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4">聚类后（2个簇）</h4>
                  <svg width="100%" height="300" viewBox="0 0 400 300" className="bg-slate-50 rounded-lg border border-slate-200">
                    {/* 绘制边 */}
                    {simpleGraph.edges.map(([i, j], idx) => {
                      const pos1 = simpleGraph.positions[i];
                      const pos2 = simpleGraph.positions[j];
                      const crossCluster = clusterLabels[i] !== clusterLabels[j];
                      return (
                        <line
                          key={idx}
                          x1={pos1[0]}
                          y1={pos1[1]}
                          x2={pos2[0]}
                          y2={pos2[1]}
                          stroke={crossCluster ? '#ef4444' : '#cbd5e1'}
                          strokeWidth={crossCluster ? '3' : '2'}
                          strokeDasharray={crossCluster ? '4' : '0'}
                        />
                      );
                    })}
                    
                    {/* 绘制节点 */}
                    {simpleGraph.nodes.map((node, i) => {
                      const pos = simpleGraph.positions[i];
                      const color = clusterLabels[i] === 0 ? '#3b82f6' : '#10b981';
                      return (
                        <g key={node}>
                          <circle
                            cx={pos[0]}
                            cy={pos[1]}
                            r="18"
                            fill={color}
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={pos[0]}
                            y={pos[1] + 5}
                            textAnchor="middle"
                            className="text-sm font-bold fill-white"
                          >
                            {node}
                          </text>
                        </g>
                      );
                    })}
                    
                    {/* 图例 */}
                    <g transform="translate(20, 260)">
                      <circle cx="10" cy="10" r="8" fill="#3b82f6" />
                      <text x="25" y="15" className="text-xs fill-slate-700">簇1</text>
                      <circle cx="80" cy="10" r="8" fill="#10b981" />
                      <text x="95" y="15" className="text-xs fill-slate-700">簇2</text>
                      <line x1="150" y1="10" x2="170" y2="10" stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />
                      <text x="175" y="15" className="text-xs fill-slate-700">跨簇边</text>
                    </g>
                  </svg>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
                <h4 className="font-bold text-orange-800 mb-4">谱聚类 vs K-means</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-orange-700 mb-3">谱聚类优势</div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div>✓ 能发现<strong>非凸形状</strong>的簇</div>
                      <div>✓ 基于<strong>图连接</strong>而非距离</div>
                      <div>✓ 自动考虑<strong>全局结构</strong></div>
                      <div>✓ 对噪声相对<strong>鲁棒</strong></div>
                    </div>
                  </div>
                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-3">应用场景</div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <div>• <strong>社交网络</strong>：社区检测</div>
                      <div>• <strong>图像分割</strong>：超像素</div>
                      <div>• <strong>生物信息学</strong>：基因聚类</div>
                      <div>• <strong>推荐系统</strong>：用户分组</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 核心思想</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• 拉普拉斯矩阵编码了<strong>图的结构</strong></div>
              <div>• 特征值反映<strong>连通性</strong>和<strong>紧密度</strong></div>
              <div>• 特征向量揭示<strong>社区结构</strong></div>
              <div>• 第二特征向量是<strong>最佳分割</strong></div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 重要性质</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>对称</strong>：L = L<sup>T</sup></div>
              <div>• <strong>半正定</strong>：x<sup>T</sup>Lx ≥ 0</div>
              <div>• <strong>最小特征值</strong>：λ₁ = 0</div>
              <div>• <strong>0特征值重数</strong> = 连通分量数</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">💡 应用领域</h4>
            <div className="text-sm text-slate-700 space-y-2 text-xs">
              <div>• <strong>图聚类</strong>：谱聚类算法</div>
              <div>• <strong>图分割</strong>：最小割问题</div>
              <div>• <strong>图嵌入</strong>：降维可视化</div>
              <div>• <strong>随机游走</strong>：PageRank等</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
