'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BiplotExplorer: React.FC = () => {
  const [selectedPCs, setSelectedPCs] = useState({ x: 0, y: 1 }); // PC1 vs PC2
  const [showDataPoints, setShowDataPoints] = useState(true);
  const [showClassification, setShowClassification] = useState(true);
  const [useStandardized, setUseStandardized] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [showVMatrix, setShowVMatrix] = useState(false);

  const features = ['花萼长度 x₁', '花萼宽度 x₂', '花瓣长度 x₃', '花瓣宽度 x₄'];
  const classColors = ['#ef4444', '#10b981', '#3b82f6'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  // 原始协方差矩阵的特征向量
  const eigenvectorsOriginal = [
    [0.361, -0.084, 0.856, 0.358],  // PC1
    [0.656, 0.730, -0.173, -0.075], // PC2
    [-0.582, 0.597, 0.076, 0.545],  // PC3
    [0.315, -0.319, 0.479, -0.753]  // PC4
  ];

  // 标准化后（相关性矩阵）的特征向量（模拟）
  const eigenvectorsStandardized = [
    [0.521, 0.377, 0.720, -0.261],  // PC1
    [-0.269, 0.923, -0.244, 0.124], // PC2
    [0.580, 0.024, -0.142, 0.801],  // PC3
    [0.565, 0.067, -0.634, -0.524]  // PC4
  ];

  const eigenvectors = useStandardized ? eigenvectorsStandardized : eigenvectorsOriginal;
  const eigenvalues = useStandardized 
    ? [2.918, 0.914, 0.147, 0.021]
    : [4.228, 0.242, 0.078, 0.023];

  // 生成模拟数据点（150个样本在主成分空间的投影）
  const dataPoints = useMemo(() => {
    const points: Array<{ pc: number[]; class: number }> = [];
    for (let c = 0; c < 3; c++) {
      for (let i = 0; i < 50; i++) {
        const offset = c === 0 ? -2 : c === 1 ? 0 : 2;
        const pc = [
          offset + (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 1,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.3
        ];
        points.push({ pc, class: c });
      }
    }
    return points;
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">双标图交互式探索器</h3>
            <p className="text-slate-500">Biplot Interactive Explorer • 14.7节 • 图30-36</p>
          </div>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* 标准化切换 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-bold text-purple-900 mb-1">数据标准化</div>
              <div className="text-xs text-purple-700">
                {useStandardized ? '标准化数据（图34）' : '原始数据（图31）'}
              </div>
            </div>
            <button
              onClick={() => setUseStandardized(!useStandardized)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                useStandardized
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-purple-700 border-2 border-purple-300'
              }`}
            >
              {useStandardized ? '✓ 已标准化' : '标准化'}
            </button>
          </div>
          <div className="text-xs text-purple-800">
            {useStandardized 
              ? '基于相关性矩阵P的PCA，特征向量不同'
              : '基于协方差矩阵Σ的PCA，原始特征向量'
            }
          </div>
        </div>

        {/* 显示选项 */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
          <div className="font-bold text-green-900 mb-3">显示选项</div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowDataPoints(!showDataPoints)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                showDataPoints
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 border-2 border-green-300'
              }`}
            >
              {showDataPoints ? '✓' : ''} 数据点
            </button>
            <button
              onClick={() => setShowClassification(!showClassification)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                showClassification
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 border-2 border-green-300'
              }`}
            >
              {showClassification ? '✓' : ''} 分类
            </button>
            <button
              onClick={() => setShowVMatrix(!showVMatrix)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                showVMatrix
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 border-2 border-green-300'
              }`}
            >
              {showVMatrix ? '✓' : ''} V矩阵
            </button>
          </div>
        </div>
      </div>

      {/* PC对选择器 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
        <div className="font-bold text-blue-900 mb-4">选择主成分平面（图30-36）</div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-semibold text-blue-800 mb-2 block">
              X轴主成分：
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map(pc => {
                const variance = eigenvalues[pc];
                const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);
                const percent = (variance / totalVariance * 100).toFixed(1);
                
                return (
                  <button
                    key={pc}
                    onClick={() => setSelectedPCs({ ...selectedPCs, x: pc })}
                    className={`px-3 py-3 rounded-lg text-sm font-bold transition-all ${
                      selectedPCs.x === pc
                        ? 'bg-blue-600 text-white shadow-lg scale-105'
                        : 'bg-white text-slate-700 hover:bg-blue-100'
                    }`}
                  >
                    <div className="text-base mb-1">PC{pc + 1}</div>
                    <div className="text-xs opacity-80">{percent}%</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-blue-800 mb-2 block">
              Y轴主成分：
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map(pc => {
                const variance = eigenvalues[pc];
                const totalVariance = eigenvalues.reduce((a, b) => a + b, 0);
                const percent = (variance / totalVariance * 100).toFixed(1);
                
                return (
                  <button
                    key={pc}
                    onClick={() => setSelectedPCs({ ...selectedPCs, y: pc })}
                    className={`px-3 py-3 rounded-lg text-sm font-bold transition-all ${
                      selectedPCs.y === pc
                        ? 'bg-cyan-600 text-white shadow-lg scale-105'
                        : 'bg-white text-slate-700 hover:bg-cyan-100'
                    }`}
                  >
                    <div className="text-base mb-1">PC{pc + 1}</div>
                    <div className="text-xs opacity-80">{percent}%</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* V矩阵热图（图30-32） */}
      <AnimatePresence>
        {showVMatrix && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-50 rounded-xl p-6 mb-6"
          >
            <div className="text-center mb-4">
              <span className="font-semibold text-slate-700">
                图30-32: 特征向量矩阵V的热图 • 选中列高亮
              </span>
            </div>

            <div className="bg-white rounded-lg p-6">
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[0, 1, 2, 3].map(pc => (
                  <div
                    key={pc}
                    className={`text-center text-sm font-bold py-2 rounded ${
                      pc === selectedPCs.x || pc === selectedPCs.y
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    PC{pc + 1} (v{pc + 1})
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {eigenvectors[0].map((_, colIdx) =>
                  eigenvectors.map((row, rowIdx) => {
                    const value = row[colIdx];
                    const isSelected = colIdx === selectedPCs.x || colIdx === selectedPCs.y;
                    const absValue = Math.abs(value);
                    const hue = value >= 0 ? 220 : 0;
                    
                    return (
                      <motion.div
                        key={`${rowIdx}-${colIdx}`}
                        className={`aspect-square rounded flex flex-col items-center justify-center text-xs font-bold ${
                          isSelected ? 'ring-4 ring-blue-500' : ''
                        }`}
                        style={{
                          backgroundColor: `hsl(${hue}, ${absValue * 80}%, ${80 - absValue * 40}%)`
                        }}
                        whileHover={{ scale: 1.1 }}
                        title={`v${colIdx+1}[${rowIdx+1}] = ${value.toFixed(3)}`}
                      >
                        <span className="text-slate-800">{value.toFixed(2)}</span>
                        <span className="text-xs text-slate-600 mt-0.5">x{rowIdx + 1}</span>
                      </motion.div>
                    );
                  })
                )}
              </div>

              <div className="mt-4 text-xs text-slate-600 text-center">
                每列是一个主成分v_i的系数，当前选中PC{selectedPCs.x + 1}和PC{selectedPCs.y + 1}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 双标图主体 */}
      <div className="bg-slate-50 rounded-xl p-6">
        <div className="text-center mb-4">
          <span className="font-bold text-slate-700">
            双标图: PC{selectedPCs.x + 1} vs PC{selectedPCs.y + 1} • 
            图{useStandardized ? '34-35' : '31-35'}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.svg
            key={`${selectedPCs.x}-${selectedPCs.y}-${useStandardized}-${showDataPoints}-${showClassification}`}
            width="100%"
            height="600"
            viewBox="0 0 700 600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-auto"
          >
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
              </marker>
            </defs>

            {/* 背景网格 */}
            <rect x="50" y="50" width="600" height="500" fill="#f8fafc" />
            {Array.from({ length: 13 }, (_, i) => (
              <React.Fragment key={i}>
                <line
                  x1={50 + i * 50}
                  y1="50"
                  x2={50 + i * 50}
                  y2="550"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <line
                  x1="50"
                  y1={50 + i * 41.67}
                  x2="650"
                  y2={50 + i * 41.67}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              </React.Fragment>
            ))}

            {/* 坐标轴 */}
            <line x1="50" y1="300" x2="650" y2="300" stroke="#475569" strokeWidth="2" />
            <line x1="350" y1="50" x2="350" y2="550" stroke="#475569" strokeWidth="2" />

            {/* 刻度 */}
            {[-3, -2, -1, 0, 1, 2, 3].map(val => (
              <g key={val}>
                <text
                  x={350 + val * 80}
                  y="315"
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {val}
                </text>
                <text
                  x="340"
                  y={300 - val * 80}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {val}
                </text>
              </g>
            ))}

            {/* 轴标签 */}
            <text x="350" y="575" textAnchor="middle" className="text-base font-bold fill-slate-700">
              PC{selectedPCs.x + 1} (v{selectedPCs.x + 1})
            </text>
            <text x="20" y="300" textAnchor="middle" className="text-base font-bold fill-slate-700" transform="rotate(-90 20 300)">
              PC{selectedPCs.y + 1} (v{selectedPCs.y + 1})
            </text>

            {/* 数据点散点图 */}
            {showDataPoints && dataPoints.map((point, i) => {
              const x = 350 + point.pc[selectedPCs.x] * 80;
              const y = 300 - point.pc[selectedPCs.y] * 80;
              const color = showClassification ? classColors[point.class] : '#6366f1';

              return (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={color}
                  opacity="0.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.002 }}
                  whileHover={{ r: 6, opacity: 1 }}
                >
                  <title>
                    {showClassification ? `${classNames[point.class]}: ` : ''}
                    PC{selectedPCs.x + 1}={point.pc[selectedPCs.x].toFixed(2)}, 
                    PC{selectedPCs.y + 1}={point.pc[selectedPCs.y].toFixed(2)}
                  </title>
                </motion.circle>
              );
            })}

            {/* 特征向量箭头（图32） */}
            {features.map((feature, i) => {
              const vx = eigenvectors[selectedPCs.x][i];
              const vy = eigenvectors[selectedPCs.y][i];
              const scale = 200;
              const x = 350 + vx * scale;
              const y = 300 - vy * scale;
              const isHovered = hoveredFeature === i;

              return (
                <g
                  key={i}
                  onMouseEnter={() => setHoveredFeature(i)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <motion.line
                    x1="350"
                    y1="300"
                    x2={x}
                    y2={y}
                    stroke="#ef4444"
                    strokeWidth={isHovered ? 4 : 3}
                    markerEnd="url(#arrowhead)"
                    animate={isHovered ? { strokeWidth: 5 } : {}}
                  />
                  
                  {/* 系数标注 */}
                  {isHovered && (
                    <motion.g
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <rect
                        x={x + (vx > 0 ? 10 : -90)}
                        y={y + (vy > 0 ? -50 : 10)}
                        width="80"
                        height="35"
                        fill="white"
                        stroke="#ef4444"
                        strokeWidth="2"
                        rx="4"
                      />
                      <text
                        x={x + (vx > 0 ? 50 : -50)}
                        y={y + (vy > 0 ? -35 : 20)}
                        textAnchor="middle"
                        className="text-xs font-bold fill-red-700"
                      >
                        v{selectedPCs.x + 1},{i + 1}={vx.toFixed(3)}
                      </text>
                      <text
                        x={x + (vx > 0 ? 50 : -50)}
                        y={y + (vy > 0 ? -20 : 35)}
                        textAnchor="middle"
                        className="text-xs font-bold fill-red-700"
                      >
                        v{selectedPCs.y + 1},{i + 1}={vy.toFixed(3)}
                      </text>
                    </motion.g>
                  )}
                  
                  <text
                    x={x + (vx > 0 ? 15 : -15)}
                    y={y + (vy > 0 ? -10 : 15)}
                    textAnchor={vx > 0 ? 'start' : 'end'}
                    className="text-sm font-bold fill-red-700"
                  >
                    {feature}
                  </text>
                </g>
              );
            })}
          </motion.svg>
        </AnimatePresence>

        {showClassification && (
          <div className="mt-4 flex justify-center gap-6">
            {classNames.map((name, idx) => (
              <div key={name} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: classColors[idx] }}
                />
                <span className="text-sm font-semibold text-slate-700">{name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 夹角分析 */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6 border-2 border-amber-200">
        <div className="text-amber-900 font-semibold mb-3">🔍 双标图解读（图31说明）</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-amber-800">
          <div>
            <strong>夹角小 → 正相关：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• x₃和x₄几乎重合（ρ=0.963）</li>
              <li>• 说明花瓣长度和宽度高度相关</li>
            </ul>
          </div>
          <div>
            <strong>夹角接近90° → 无关：</strong>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• x₁和x₂夹角大（ρ=-0.118）</li>
              <li>• 说明花萼长度和宽度几乎无关</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 交互提示 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-2">💡 交互提示</div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>• 切换PC对探索不同平面的双标图</div>
          <div>• Hover特征向量查看详细系数</div>
          <div>• 对比标准化前后的差异（图31 vs 图34）</div>
        </div>
      </div>
    </div>
  );
};

export default BiplotExplorer;
