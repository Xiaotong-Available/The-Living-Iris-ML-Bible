'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GaussianProcessClassification() {
  const [viewMode, setViewMode] = useState<'decision' | 'posterior'>('decision');

  // 鸢尾花数据（简化）
  const irisData = [
    // Setosa (C1)
    { x1: 5.1, x2: 3.5, class: 0, name: 'Setosa' },
    { x1: 4.9, x2: 3.0, class: 0, name: 'Setosa' },
    { x1: 4.7, x2: 3.2, class: 0, name: 'Setosa' },
    { x1: 5.0, x2: 3.6, class: 0, name: 'Setosa' },
    { x1: 5.4, x2: 3.9, class: 0, name: 'Setosa' },
    { x1: 4.6, x2: 3.4, class: 0, name: 'Setosa' },
    
    // Versicolor (C2)
    { x1: 7.0, x2: 3.2, class: 1, name: 'Versicolor' },
    { x1: 6.4, x2: 3.2, class: 1, name: 'Versicolor' },
    { x1: 6.9, x2: 3.1, class: 1, name: 'Versicolor' },
    { x1: 6.5, x2: 2.8, class: 1, name: 'Versicolor' },
    { x1: 6.3, x2: 3.3, class: 1, name: 'Versicolor' },
    { x1: 5.8, x2: 2.7, class: 1, name: 'Versicolor' },
    
    // Virginica (C3)
    { x1: 6.3, x2: 3.3, class: 2, name: 'Virginica' },
    { x1: 5.8, x2: 2.7, class: 2, name: 'Virginica' },
    { x1: 7.1, x2: 3.0, class: 2, name: 'Virginica' },
    { x1: 6.5, x2: 3.0, class: 2, name: 'Virginica' },
    { x1: 7.6, x2: 3.0, class: 2, name: 'Virginica' },
    { x1: 7.3, x2: 2.9, class: 2, name: 'Virginica' }
  ];

  const classColors = ['#10b981', '#3b82f6', '#a855f7'];
  const classNames = ['Setosa', 'Versicolor', 'Virginica'];

  // 计算后验概率（简化）
  const getPosteriorProb = (x1: number, x2: number, targetClass: number) => {
    const l = 0.5;
    let totalProb = 0;
    
    const classData = irisData.filter(d => d.class === targetClass);
    
    for (const point of classData) {
      const dist = Math.sqrt(Math.pow(x1 - point.x1, 2) + Math.pow(x2 - point.x2, 2));
      const prob = Math.exp(-dist * dist / (2 * l * l));
      totalProb += prob;
    }
    
    return totalProb / classData.length;
  };

  // 预测类别
  const predictClass = (x1: number, x2: number) => {
    const probs = [0, 1, 2].map(c => getPosteriorProb(x1, x2, c));
    const maxProb = Math.max(...probs);
    return probs.indexOf(maxProb);
  };

  // 生成网格点
  const gridSize = 40;
  const decisionGrid: Array<{x1: number, x2: number, class: number}> = [];
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const x1 = 4.5 + (i / gridSize) * 3.5;
      const x2 = 2.0 + (j / gridSize) * 2.5;
      const cls = predictClass(x1, x2);
      decisionGrid.push({ x1, x2, class: cls });
    }
  }

  // 渲染单个类别的后验概率曲面
  const renderPosteriorSurface = (classIdx: number) => {
    const gridSize = 30;
    const probGrid: number[][] = [];
    
    for (let i = 0; i < gridSize; i++) {
      probGrid[i] = [];
      for (let j = 0; j < gridSize; j++) {
        const x1 = 4.5 + (i / gridSize) * 3.5;
        const x2 = 2.0 + (j / gridSize) * 2.5;
        probGrid[i][j] = getPosteriorProb(x1, x2, classIdx);
      }
    }

    return (
      <div className="mb-8">
        <h5 className="text-lg font-bold text-center mb-3" style={{ color: classColors[classIdx] }}>
          ({String.fromCharCode(97 + classIdx)}) {classNames[classIdx]}
        </h5>
        
        <div className="grid md:grid-cols-2 gap-4">
          {/* 3D网格曲面 */}
          <div className="bg-white rounded-lg p-3 border-2" style={{ borderColor: classColors[classIdx] + '40' }}>
            <div className="text-xs text-center text-gray-600 mb-2">3D网格曲面</div>
            <svg width="280" height="240" viewBox="0 0 280 240">
              {/* 3D网格绘制 */}
              {Array.from({ length: 20 }, (_, i) =>
                Array.from({ length: 20 }, (_, j) => {
                  const x1 = 4.5 + (i / 20) * 3.5;
                  const x2 = 2.0 + (j / 20) * 2.5;
                  const prob = getPosteriorProb(x1, x2, classIdx);
                  
                  // 3D投影：等距投影
                  const x3d = 50 + i * 9 + j * 3;
                  const y3d = 200 - j * 7 - prob * 120;
                  const z3d = prob;
                  
                  // 颜色映射
                  const brightness = Math.floor(200 - z3d * 120);
                  const color = `rgb(${brightness}, ${brightness}, ${brightness})`;
                  
                  return (
                    <circle
                      key={`${i}-${j}`}
                      cx={x3d}
                      cy={y3d}
                      r="1.5"
                      fill={color}
                      opacity="0.7"
                    />
                  );
                })
              )}
              
              {/* 网格线 */}
              {Array.from({ length: 20 }, (_, i) => {
                const path: string[] = [];
                for (let j = 0; j < 20; j++) {
                  const x1 = 4.5 + (i / 20) * 3.5;
                  const x2 = 2.0 + (j / 20) * 2.5;
                  const prob = getPosteriorProb(x1, x2, classIdx);
                  const x3d = 50 + i * 9 + j * 3;
                  const y3d = 200 - j * 7 - prob * 120;
                  path.push(`${j === 0 ? 'M' : 'L'} ${x3d} ${y3d}`);
                }
                return (
                  <path
                    key={`row-${i}`}
                    d={path.join(' ')}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                );
              })}

              {/* 坐标轴标注 */}
              <text x="140" y="230" fontSize="10" fill="#64748b" textAnchor="middle">Sepal length</text>
              <text x="20" y="120" fontSize="10" fill="#64748b" textAnchor="middle">Sepal width</text>
              <text x="250" y="80" fontSize="10" fill="#64748b" textAnchor="end">Posterior</text>
            </svg>
          </div>

          {/* 等高线图 */}
          <div className="bg-white rounded-lg p-3 border-2" style={{ borderColor: classColors[classIdx] + '40' }}>
            <div className="text-xs text-center text-gray-600 mb-2">平面等高线</div>
            <svg width="280" height="240" viewBox="0 0 280 240">
              {/* 后验概率热图 */}
              {Array.from({ length: gridSize }, (_, i) =>
                Array.from({ length: gridSize }, (_, j) => {
                  const x1 = 4.5 + (i / gridSize) * 3.5;
                  const x2 = 2.0 + (j / gridSize) * 2.5;
                  const prob = probGrid[i][j];
                  
                  const xPos = 30 + (i / gridSize) * 220;
                  const yPos = 210 - (j / gridSize) * 180;
                  const size = 220 / gridSize;
                  
                  // 使用颜色映射：蓝色(低) → 黄色(中) → 红色(高)
                  let r, g, b;
                  if (prob < 0.5) {
                    r = Math.floor(70 + prob * 2 * 185);
                    g = Math.floor(130 + prob * 2 * 125);
                    b = Math.floor(180 - prob * 2 * 30);
                  } else {
                    r = Math.floor(255);
                    g = Math.floor(255 - (prob - 0.5) * 2 * 150);
                    b = Math.floor(150 - (prob - 0.5) * 2 * 150);
                  }
                  
                  return (
                    <rect
                      key={`${i}-${j}`}
                      x={xPos}
                      y={yPos}
                      width={size}
                      height={size}
                      fill={`rgb(${r}, ${g}, ${b})`}
                      opacity="0.8"
                    />
                  );
                })
              )}

              {/* 坐标轴 */}
              <line x1="30" y1="210" x2="250" y2="210" stroke="#64748b" strokeWidth="1.5" />
              <line x1="30" y1="30" x2="30" y2="210" stroke="#64748b" strokeWidth="1.5" />
              
              {/* 刻度标签 */}
              <text x="30" y="225" fontSize="9" fill="#64748b" textAnchor="middle">4.5</text>
              <text x="140" y="225" fontSize="9" fill="#64748b" textAnchor="middle">6.5</text>
              <text x="250" y="225" fontSize="9" fill="#64748b" textAnchor="middle">8.0</text>
              <text x="15" y="213" fontSize="9" fill="#64748b" textAnchor="end">2.0</text>
              <text x="15" y="123" fontSize="9" fill="#64748b" textAnchor="end">3.0</text>
              <text x="15" y="33" fontSize="9" fill="#64748b" textAnchor="end">4.0</text>

              {/* 数据点：本类用白圈，其他类用彩色小圆点 */}
              {irisData.map((point, idx) => {
                const xPos = 30 + ((point.x1 - 4.5) / 3.5) * 220;
                const yPos = 210 - ((point.x2 - 2.0) / 2.5) * 180;
                
                if (point.class === classIdx) {
                  // 本类：白色圆圈
                  return (
                    <circle
                      key={idx}
                      cx={xPos}
                      cy={yPos}
                      r="3.5"
                      fill="white"
                      stroke={classColors[classIdx]}
                      strokeWidth="1.5"
                    />
                  );
                } else {
                  // 其他类：小彩色点
                  return (
                    <circle
                      key={idx}
                      cx={xPos}
                      cy={yPos}
                      r="2"
                      fill={classColors[point.class]}
                      opacity="0.6"
                    />
                  );
                }
              })}

              {/* 坐标轴标签 */}
              <text x="140" y="237" fontSize="10" fill="#64748b" textAnchor="middle">Sepal length</text>
              <text x="12" y="120" fontSize="10" fill="#64748b" textAnchor="middle" transform="rotate(-90, 12, 120)">
                Sepal width
              </text>
            </svg>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 视图切换 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-2 gap-3">
          {[
            { mode: 'decision' as const, label: '决策边界', icon: '🎯', desc: '图11：分类区域' },
            { mode: 'posterior' as const, label: '后验概率曲面', icon: '🏔️', desc: '图12：三个类别' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold mb-1 ${viewMode === item.mode ? 'text-purple-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 决策边界 */}
          {viewMode === 'decision' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图11：高斯过程分类决策边界</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                <svg width="600" height="500" viewBox="0 0 600 500">
                  {/* 背景分类区域 */}
                  {decisionGrid.map((point, i) => {
                    const xPos = 50 + ((point.x1 - 4.5) / 3.5) * 500;
                    const yPos = 450 - ((point.x2 - 2.0) / 2.5) * 400;
                    const size = 500 / gridSize;
                    
                    return (
                      <rect
                        key={i}
                        x={xPos}
                        y={yPos}
                        width={size}
                        height={size}
                        fill={classColors[point.class]}
                        opacity="0.15"
                      />
                    );
                  })}

                  {/* 坐标轴 */}
                  <line x1="50" y1="450" x2="550" y2="450" stroke="#64748b" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="450" stroke="#64748b" strokeWidth="2" />
                  
                  {/* 刻度 */}
                  <text x="50" y="470" fontSize="12" fill="#64748b" textAnchor="middle">4.5</text>
                  <text x="300" y="470" fontSize="12" fill="#64748b" textAnchor="middle">6.5</text>
                  <text x="550" y="470" fontSize="12" fill="#64748b" textAnchor="middle">8.0</text>
                  <text x="30" y="453" fontSize="12" fill="#64748b" textAnchor="end">2.0</text>
                  <text x="30" y="253" fontSize="12" fill="#64748b" textAnchor="end">3.0</text>
                  <text x="30" y="53" fontSize="12" fill="#64748b" textAnchor="end">4.5</text>
                  
                  <text x="300" y="490" fontSize="14" fill="#64748b" textAnchor="middle">
                    Sepal length, x₁ (cm)
                  </text>
                  <text x="20" y="250" fontSize="14" fill="#64748b" textAnchor="middle" transform="rotate(-90, 20, 250)">
                    Sepal width, x₂ (cm)
                  </text>

                  {/* 数据点 */}
                  {irisData.map((point, i) => {
                    const xPos = 50 + ((point.x1 - 4.5) / 3.5) * 500;
                    const yPos = 450 - ((point.x2 - 2.0) / 2.5) * 400;
                    
                    return (
                      <motion.circle
                        key={i}
                        cx={xPos}
                        cy={yPos}
                        r="6"
                        fill={classColors[point.class]}
                        stroke="white"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.02 }}
                      />
                    );
                  })}

                  {/* 图例 */}
                  <g transform="translate(420, 80)">
                    <rect x="0" y="0" width="140" height="100" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="5" />
                    {classNames.map((name, idx) => (
                      <g key={idx} transform={`translate(10, ${20 + idx * 25})`}>
                        <circle cx="10" cy="0" r="6" fill={classColors[idx]} stroke="white" strokeWidth="1" />
                        <text x="25" y="4" fontSize="12" fill="#64748b">{name}, C{idx + 1}</text>
                      </g>
                    ))}
                  </g>
                </svg>

                <div className="mt-4 bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-sm text-purple-900">
                    <strong>决策边界：</strong>不同颜色区域代表不同类别的分类区域
                    <br />
                    <strong>平滑边界：</strong>高斯过程给出的决策边界是平滑的曲线
                    <br />
                    <strong>样本点：</strong>彩色圆点表示训练数据的实际类别
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 后验概率曲面（三个类别） */}
          {viewMode === 'posterior' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-6 text-center">
                图12：后验概率曲面
              </h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                {/* 三个类别的后验曲面 */}
                {[0, 1, 2].map(classIdx => renderPosteriorSurface(classIdx))}

                <div className="mt-6 bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="text-sm text-purple-900">
                    <strong>3D网格曲面（左）：</strong>展示后验概率的高度变化，峰值在训练样本附近
                    <br />
                    <strong>平面等高线（右）：</strong>颜色从蓝（低概率）→黄（中等）→红（高概率）
                    <br />
                    <strong>白色圆圈：</strong>该类别的训练样本；<strong>小彩色点：</strong>其他类别的样本
                    <br />
                    <strong>后验概率：</strong>表示该位置属于特定类别的概率（0-1）
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <p className="text-sm text-purple-900">
          <strong>💡 关键洞察：</strong>
          高斯过程分类同时输出每个类别的后验概率。图12展示了三个类别各自的概率分布曲面，
          在决策边界附近，多个类别的后验概率相近；远离边界时，某一类的概率接近1（高确信度）。
        </p>
      </div>
    </div>
  );
}
