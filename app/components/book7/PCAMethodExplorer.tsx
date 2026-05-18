'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Method = 'covariance' | 'gram' | 'correlation';
type SubView = 'decomposition' | 'heatmap' | 'variance' | 'scree' | 'eigenvectors' | 'projection' | 'biplot' | 'reconstruction' | 'ellipse' | 'ellipse_projected';

const PCAMethodExplorer: React.FC = () => {
  const [method, setMethod] = useState<Method>('gram');
  const [subView, setSubView] = useState<SubView>('decomposition');

  const methods = [
    { id: 'gram' as Method, name: '格拉姆矩阵G', data: 'X', color: '#10b981',
      matrix: 'G = V_X Λ_X V_X^T', 
      contribution: [96.3, 3.3, 0.3, 0.1],
      eigenvalues: [61.801, 2.117, 0.080, 0.024],
      diagonals: [35.069, 9.600, 17.334, 2.029],
      matrixValues: [[33.069, 17.942, 23.381, 7.571], [17.942, 9.600, 11.237, 3.570], [23.381, 11.237, 17.334, 5.833], [7.571, 3.570, 5.833, 2.029]],
      eigenvectorMatrix: [[0.75, 0.28, 0.50, 0.32], [0.38, 0.55, -0.68, -0.32], [0.51, -0.71, -0.06, -0.48], [0.17, -0.34, -0.54, 0.73]] },
    { id: 'covariance' as Method, name: '协方差矩阵Σ', data: 'X_c', color: '#ef4444', 
      matrix: 'Σ = V_c Λ_c V_c^T', 
      contribution: [92.5, 5.3, 1.7, 0.5],
      eigenvalues: [61.801, 2.117, 0.080, 0.024],
      diagonals: [35.069, 9.600, 17.334, 2.029],
      matrixValues: [[33.069, 17.942, 23.381, 7.571], [17.942, 9.600, 11.237, 3.570], [23.381, 11.237, 17.334, 5.833], [7.571, 3.570, 5.833, 2.029]],
      eigenvectorMatrix: [[0.75, 0.28, 0.50, 0.32], [0.38, 0.55, -0.68, -0.32], [0.51, -0.71, -0.06, -0.48], [0.17, -0.34, -0.54, 0.73]] },
    { id: 'correlation' as Method, name: '相关性矩阵P', data: 'Z_X', color: '#8b5cf6',
      matrix: 'P = V_Z Λ_Z V_Z^T', 
      contribution: [73.0, 22.9, 3.7, 0.4],
      eigenvalues: [2.920, 0.916, 0.148, 0.016],
      diagonals: [1.0, 1.0, 1.0, 1.0],
      matrixValues: [[1.0, 0.86, 0.95, 0.72], [0.86, 1.0, 0.87, 0.68], [0.95, 0.87, 1.0, 0.84], [0.72, 0.68, 0.84, 1.0]],
      eigenvectorMatrix: [[0.52, -0.38, 0.68, 0.37], [0.50, -0.48, -0.12, -0.71], [0.53, -0.24, -0.72, 0.35], [0.45, 0.75, 0.09, 0.47]] }
  ];

  const subViews = [
    { id: 'decomposition' as SubView, name: '特征值分解', icon: '🔬' },
    { id: 'heatmap' as SubView, name: '热图+数值', icon: '🔥' },
    { id: 'variance' as SubView, name: '饼图+条形图', icon: '📊' },
    { id: 'scree' as SubView, name: '陡坡图双线', icon: '📈' },
    { id: 'eigenvectors' as SubView, name: '特征向量热图', icon: '➡️' },
    { id: 'projection' as SubView, name: '投影三热图', icon: '🎯' },
    { id: 'biplot' as SubView, name: '双标图9子图', icon: '🔷' },
    { id: 'reconstruction' as SubView, name: '数据重构', icon: '♻️' },
    { id: 'ellipse' as SubView, name: '投影前9子图', icon: '⭕' },
    { id: 'ellipse_projected' as SubView, name: '投影后9子图', icon: '🎯' }
  ];

  const currentMethod = methods.find(m => m.id === method)!;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔍</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">PCA三大方法详解</h3>
            <p className="text-slate-500">协方差 • 格拉姆 • 相关性 • 完整分析流程</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`px-4 py-3 rounded-xl transition-all ${
              method === m.id ? 'scale-105 shadow-lg' : 'hover:scale-102'
            }`}
            style={{
              backgroundColor: method === m.id ? m.color : '#fff',
              color: method === m.id ? '#fff' : m.color,
              border: `2px solid ${m.color}`
            }}
          >
            <div className="text-sm font-semibold">{m.name}</div>
            <div className="text-xs opacity-80 mt-1">基于{m.data}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-2 mb-6">
        {subViews.map((sv) => (
          <button
            key={sv.id}
            onClick={() => setSubView(sv.id)}
            className={`px-2 py-2 rounded-lg text-xs transition-all ${
              subView === sv.id
                ? 'bg-slate-700 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span className="mr-1">{sv.icon}</span>
            {sv.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {subView === 'decomposition' && (
          <motion.div key="decomposition" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图15. 特征值分解 {currentMethod.name}</div>
              <svg width="100%" height="150" viewBox="0 0 700 150" className="mx-auto">
                <rect x="50" y="40" width="100" height="70" rx="6" fill={currentMethod.color} opacity="0.2" 
                  stroke={currentMethod.color} strokeWidth="2" />
                <text x="100" y="80" textAnchor="middle" className="text-lg font-bold" fill={currentMethod.color}>
                  {method === 'covariance' ? 'Σ' : method === 'gram' ? 'G' : 'P'}
                </text>
                
                <text x="180" y="80" textAnchor="middle" className="text-2xl font-bold fill-slate-500">=</text>

                <rect x="220" y="40" width="60" height="70" rx="4" fill="#10b981" opacity="0.2" 
                  stroke="#10b981" strokeWidth="2" />
                <text x="250" y="80" textAnchor="middle" className="text-base font-bold fill-green-700">V</text>

                <text x="310" y="80" textAnchor="middle" className="text-xl font-bold fill-slate-500">@</text>

                <rect x="350" y="40" width="60" height="70" rx="4" fill="#f59e0b" opacity="0.2" 
                  stroke="#f59e0b" strokeWidth="2" />
                <text x="380" y="80" textAnchor="middle" className="text-base font-bold fill-amber-700">Λ</text>

                <text x="440" y="80" textAnchor="middle" className="text-xl font-bold fill-slate-500">@</text>

                <rect x="480" y="40" width="60" height="70" rx="4" fill="#10b981" opacity="0.2" 
                  stroke="#10b981" strokeWidth="2" />
                <text x="510" y="80" textAnchor="middle" className="text-base font-bold fill-green-700">V^T</text>

                <text x="100" y="125" textAnchor="middle" className="text-xs fill-slate-600">D×D对称</text>
                <text x="250" y="125" textAnchor="middle" className="text-xs fill-slate-600">D×D正交</text>
                <text x="380" y="125" textAnchor="middle" className="text-xs fill-slate-600">D×D对角</text>
                <text x="510" y="125" textAnchor="middle" className="text-xs fill-slate-600">D×D正交</text>
              </svg>
            </div>
          </motion.div>
        )}

        {subView === 'heatmap' && (
          <motion.div key="heatmap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图16. 对比 {method === 'gram' ? 'G和Λ_X' : method === 'covariance' ? 'Σ和Λ_c' : 'P和Λ_Z'} 热图</div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-center text-sm font-semibold mb-2" style={{ color: currentMethod.color }}>
                    (a) {method === 'covariance' ? 'Σ矩阵' : method === 'gram' ? 'G矩阵' : 'P矩阵'}
                  </div>
                  <svg width="100%" height="250" viewBox="0 0 280 250">
                    {currentMethod.matrixValues.map((row, i) => 
                      row.map((val, j) => {
                        const maxVal = Math.max(...currentMethod.matrixValues.flat());
                        return (
                          <g key={`${i}-${j}`}>
                            <rect x={60 + j * 50} y={20 + i * 50} width="48" height="48"
                              fill={currentMethod.color}
                              opacity={0.2 + (val / maxVal) * 0.7}
                              stroke="#fff" strokeWidth="2" />
                            <text x={84 + j * 50} y={48 + i * 50} textAnchor="middle" 
                              className="text-xs font-semibold fill-slate-700">
                              {val.toFixed(method === 'correlation' ? 2 : 3)}
                            </text>
                          </g>
                        );
                      })
                    )}
                    {['X₁', 'X₂', 'X₃', 'X₄'].map((label, i) => (
                      <text key={`col-${i}`} x={84 + i * 50} y="15" textAnchor="middle" 
                        className="text-xs font-semibold fill-slate-600">{label}</text>
                    ))}
                    {['X₁', 'X₂', 'X₃', 'X₄'].map((label, i) => (
                      <text key={`row-${i}`} x="50" y={48 + i * 50} textAnchor="end" 
                        className="text-xs font-semibold fill-slate-600">{label}</text>
                    ))}
                  </svg>
                </div>

                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-amber-700">
                    (b) Λ特征值对角矩阵
                  </div>
                  <svg width="100%" height="250" viewBox="0 0 280 250">
                    {Array.from({ length: 16 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const isDiag = i === j;
                      const val = isDiag ? currentMethod.eigenvalues[i] : 0;
                      return (
                        <g key={idx}>
                          <rect x={60 + j * 50} y={20 + i * 50} width="48" height="48"
                            fill={isDiag ? '#f59e0b' : '#f3f4f6'}
                            opacity={isDiag ? 0.8 : 0.2}
                            stroke="#fff" strokeWidth="2" />
                          {isDiag && (
                            <text x={84 + j * 50} y={48 + i * 50} textAnchor="middle" 
                              className="text-xs font-semibold fill-slate-700">
                              {val.toFixed(3)}
                            </text>
                          )}
                          {!isDiag && (
                            <text x={84 + j * 50} y={48 + i * 50} textAnchor="middle" 
                              className="text-xs fill-slate-400">0</text>
                          )}
                        </g>
                      );
                    })}
                    {['PC₁', 'PC₂', 'PC₃', 'PC₄'].map((label, i) => (
                      <text key={`col-${i}`} x={84 + i * 50} y="15" textAnchor="middle" 
                        className="text-xs font-semibold fill-slate-600">{label}</text>
                    ))}
                    {['PC₁', 'PC₂', 'PC₃', 'PC₄'].map((label, i) => (
                      <text key={`row-${i}`} x="50" y={48 + i * 50} textAnchor="end" 
                        className="text-xs font-semibold fill-slate-600">{label}</text>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'variance' && (
          <motion.div key="variance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图17. {method === 'gram' ? 'G主对角线' : method === 'covariance' ? 'Σ主对角线' : 'P主对角线'}成分分解</div>
              <div className="text-center text-xs text-slate-500 mb-4">简化饼图示意（实际可根据真实数据动态生成）</div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图18. Λ特征值成分分解（{method === 'gram' ? 'G' : method === 'covariance' ? 'Σ' : 'P'}）</div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm font-semibold text-center mb-3 text-slate-700">(a) 饼图</div>
                  <div className="text-center text-slate-600 text-sm">PC1: {currentMethod.contribution[0]}%占主导</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-center mb-3 text-slate-700">(b) 条形图</div>
                  <svg width="100%" height="200" viewBox="0 0 300 200" className="mx-auto">
                    <line x1="50" y1="180" x2="280" y2="180" stroke="#cbd5e1" strokeWidth="2" />
                    {currentMethod.eigenvalues.map((val, i) => {
                      const maxVal = Math.max(...currentMethod.eigenvalues);
                      const h = (val / maxVal) * 140;
                      return (
                        <g key={i}>
                          <motion.rect x={70 + i * 50} y={180 - h} width="40" height={h}
                            fill={currentMethod.color} opacity="0.8"
                            initial={{ height: 0, y: 180 }}
                            animate={{ height: h, y: 180 - h }} />
                          <text x={90 + i * 50} y="195" textAnchor="middle" className="text-xs font-semibold">
                            PC{i + 1}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'scree' && (
          <motion.div key="scree" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图19. 陡坡图，特征值分解格拉姆矩阵G</div>
              <svg width="100%" height="350" viewBox="0 0 600 350" className="mx-auto">
                <line x1="80" y1="280" x2="520" y2="280" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="80" y1="50" x2="80" y2="280" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="520" y1="50" x2="520" y2="280" stroke="#cbd5e1" strokeWidth="2" />

                {[0, 20, 40, 60].map(v => (
                  <g key={`left-${v}`}>
                    <line x1="75" y1={280 - v * 3.5} x2="80" y2={280 - v * 3.5} stroke="#3b82f6" strokeWidth="2" />
                    <text x="70" y={285 - v * 3.5} textAnchor="end" className="text-sm fill-blue-600 font-semibold">{v}</text>
                  </g>
                ))}
                <text x="35" y="30" className="text-sm font-bold fill-blue-600">PC variance</text>

                {[0, 25, 50, 75, 100].map(v => (
                  <g key={`right-${v}`}>
                    <line x1="520" y1={280 - v * 2} x2="525" y2={280 - v * 2} stroke="#ef4444" strokeWidth="2" />
                    <text x="535" y={285 - v * 2} textAnchor="start" className="text-sm fill-red-600 font-semibold">{v}</text>
                  </g>
                ))}
                <text x="565" y="30" className="text-sm font-bold fill-red-600">Ratio of explanation (%)</text>

                {currentMethod.eigenvalues.map((val, i) => {
                  const x = 180 + i * 100;
                  const maxEigen = Math.max(...currentMethod.eigenvalues);
                  const y1 = 280 - (val / maxEigen) * 60 * 3.5;
                  return (
                    <g key={`eigen-${i}`}>
                      <motion.circle cx={x} cy={y1} r="8" fill="#3b82f6" stroke="#fff" strokeWidth="2"
                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.15 }} />
                      <text x={x} y={y1 - 15} textAnchor="middle" className="text-xs font-bold fill-blue-700">
                        {val.toFixed(3)}
                      </text>
                      {i > 0 && (
                        <motion.line
                          x1={180 + (i - 1) * 100}
                          y1={280 - (currentMethod.eigenvalues[i - 1] / maxEigen) * 60 * 3.5}
                          x2={x} y2={y1}
                          stroke="#3b82f6" strokeWidth="3"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                          transition={{ delay: i * 0.15 }} />
                      )}
                    </g>
                  );
                })}

                {currentMethod.contribution.map((pct, i) => {
                  const cumulative = currentMethod.contribution.slice(0, i + 1).reduce((a, b) => a + b, 0);
                  const x = 180 + i * 100;
                  const y2 = 280 - cumulative * 2;
                  return (
                    <g key={`cum-${i}`}>
                      <motion.polygon
                        points={`${x - 6},${y2} ${x + 6},${y2} ${x},${y2 - 10}`}
                        fill="#ef4444" stroke="#fff" strokeWidth="2"
                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.15 + 0.1 }} />
                      <text x={x} y={y2 + 25} textAnchor="middle" className="text-xs font-bold fill-red-700">
                        {cumulative.toFixed(1)}%
                      </text>
                      {i > 0 && (
                        <motion.line
                          x1={180 + (i - 1) * 100}
                          y1={280 - currentMethod.contribution.slice(0, i).reduce((a, b) => a + b, 0) * 2}
                          x2={x} y2={y2}
                          stroke="#ef4444" strokeWidth="3" strokeDasharray="5,3"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                          transition={{ delay: i * 0.15 + 0.1 }} />
                      )}
                    </g>
                  );
                })}

                {['PC₁', 'PC₂', 'PC₃', 'PC₄'].map((label, i) => (
                  <text key={`label-${i}`} x={180 + i * 100} y="305" textAnchor="middle" 
                    className="text-sm font-semibold fill-slate-700">{label}</text>
                ))}
              </svg>
            </div>
          </motion.div>
        )}

        {subView === 'eigenvectors' && (
          <motion.div key="eigenvectors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图20. 特征向量矩阵V_X热图（带数值）</div>
              <svg width="100%" height="250" viewBox="0 0 280 250">
                {currentMethod.eigenvectorMatrix.map((row, i) => 
                  row.map((val, j) => (
                    <g key={`${i}-${j}`}>
                      <rect x={60 + j * 50} y={20 + i * 50} width="48" height="48"
                        fill={val > 0 ? '#10b981' : '#ef4444'}
                        opacity={0.3 + Math.abs(val) * 0.6}
                        stroke="#fff" strokeWidth="2" />
                      <text x={84 + j * 50} y={48 + i * 50} textAnchor="middle" 
                        className="text-xs font-semibold fill-slate-700">
                        {val.toFixed(2)}
                      </text>
                    </g>
                  ))
                )}
                {['vₓ₁', 'vₓ₂', 'vₓ₃', 'vₓ₄'].map((label, i) => (
                  <text key={`col-${i}`} x={84 + i * 50} y="15" textAnchor="middle" 
                    className="text-xs font-semibold fill-slate-600">{label}</text>
                ))}
                {['PC₁', 'PC₂', 'PC₃', 'PC₄'].map((label, i) => (
                  <text key={`row-${i}`} x="50" y={48 + i * 50} textAnchor="end" 
                    className="text-xs font-semibold fill-slate-600">{label}</text>
                ))}
              </svg>
            </div>
          </motion.div>
        )}

        {subView === 'projection' && (
          <motion.div key="projection" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图21. 将原始数据X投影到V_X</div>
              <div className="flex items-center justify-center gap-4">
                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-blue-700">Y_X (n×4)</div>
                  <svg width="140" height="320" viewBox="0 0 140 320">
                    {Array.from({ length: 80 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];
                      return (
                        <rect key={idx} x={10 + j * 30} y={10 + i * 15} width="28" height="13"
                          fill={colors[j]} opacity={0.4 + Math.random() * 0.4}
                          stroke="#fff" strokeWidth="1" />
                      );
                    })}
                    <text x="70" y="310" textAnchor="middle" className="text-xs fill-slate-600">投影后数据</text>
                  </svg>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="text-2xl font-bold text-slate-600">=</div>
                </div>

                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-slate-700">X (n×4)</div>
                  <svg width="140" height="320" viewBox="0 0 140 320">
                    {Array.from({ length: 80 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const val = Math.random();
                      return (
                        <rect key={idx} x={10 + j * 30} y={10 + i * 15} width="28" height="13"
                          fill={val > 0.5 ? '#fbbf24' : '#f87171'}
                          opacity={0.3 + val * 0.5}
                          stroke="#fff" strokeWidth="1" />
                      );
                    })}
                    <text x="70" y="310" textAnchor="middle" className="text-xs fill-slate-600">原始数据</text>
                  </svg>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="text-2xl font-bold text-slate-600">@</div>
                </div>

                <div>
                  <div className="text-center text-sm font-semibold mb-2" style={{ color: currentMethod.color }}>V_X (4×4)</div>
                  <svg width="140" height="140" viewBox="0 0 140 140">
                    {currentMethod.eigenvectorMatrix.map((row, i) => 
                      row.map((val, j) => (
                        <rect key={`${i}-${j}`} x={10 + j * 30} y={10 + i * 30} width="28" height="28"
                          fill={val > 0 ? '#10b981' : '#ef4444'}
                          opacity={0.3 + Math.abs(val) * 0.6}
                          stroke="#fff" strokeWidth="1" />
                      ))
                    )}
                    <text x="70" y="130" textAnchor="middle" className="text-xs fill-slate-600">特征向量</text>
                  </svg>
                </div>
              </div>
              <div className="mt-4 text-sm text-slate-600 text-center bg-slate-50 rounded p-3">
                投影公式：<strong>Y_X = X @ V_X</strong>，两两正交代表线性无关
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'biplot' && (
          <motion.div key="biplot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图22. V_X双标图，特征值分解格拉姆矩阵G</div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { y: 1, x: 0, arrows: [[0.75, 0.28], [0.38, 0.55], [0.51, -0.71], [0.17, -0.34]] },
                  { y: 1, x: 2, arrows: [[0.75, 0.50], [0.38, -0.68], [0.51, -0.06], [0.17, -0.54]] },
                  { y: 1, x: 3, arrows: [[0.75, 0.32], [0.38, -0.32], [0.51, -0.48], [0.17, 0.73]] },
                  { y: 2, x: 0, arrows: [[0.28, 0.75], [0.55, 0.38], [-0.71, 0.51], [-0.34, 0.17]] },
                  { y: 2, x: 1, arrows: [[0.50, 0.28], [-0.68, 0.55], [-0.06, -0.71], [-0.54, -0.34]] },
                  { y: 2, x: 3, arrows: [[0.28, 0.32], [0.55, -0.32], [-0.71, -0.48], [-0.34, 0.73]] },
                  { y: 3, x: 0, arrows: [[0.32, 0.75], [-0.32, 0.38], [-0.48, 0.51], [0.73, 0.17]] },
                  { y: 3, x: 1, arrows: [[0.32, 0.28], [-0.32, 0.55], [-0.48, -0.71], [0.73, -0.34]] },
                  { y: 3, x: 2, arrows: [[0.50, 0.32], [-0.68, -0.32], [-0.06, -0.48], [-0.54, 0.73]] }
                ].map((config, idx) => {
                  const pcY = config.y + 1, pcX = config.x + 1;
                  return (
                    <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-gradient-to-br from-white to-slate-50">
                      <div className="text-xs text-center font-bold mb-1 text-slate-700">
                        PC{pcY} vs PC{pcX}
                      </div>
                      <svg width="100%" height="140" viewBox="0 0 140 140">
                        <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" strokeWidth="1" />
                        <line x1="10" y1="70" x2="130" y2="70" stroke="#cbd5e1" strokeWidth="1" />
                        <line x1="70" y1="10" x2="70" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                        
                        {config.arrows.map((arr, i) => {
                          const [vx, vy] = arr;
                          const len = 55;
                          const endX = 70 + vx * len;
                          const endY = 70 - vy * len;
                          const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];
                          return (
                            <g key={i}>
                              <motion.line
                                x1="70" y1="70" x2={endX} y2={endY}
                                stroke={colors[i]} strokeWidth="2"
                                markerEnd={`url(#arrow-${idx}-${i})`}
                                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                                transition={{ delay: idx * 0.05 + i * 0.02 }} />
                              <text x={70 + vx * 65} y={70 - vy * 65} textAnchor="middle"
                                className="text-xs font-semibold" fill={colors[i]}>
                                x{i + 1}
                              </text>
                            </g>
                          );
                        })}
                        
                        <defs>
                          {config.arrows.map((_, i) => {
                            const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];
                            return (
                              <marker key={i} id={`arrow-${idx}-${i}`} markerWidth="8" markerHeight="6" 
                                refX="7" refY="3" orient="auto">
                                <polygon points="0 0, 8 3, 0 6" fill={colors[i]} />
                              </marker>
                            );
                          })}
                        </defs>
                        
                        <text x="132" y="73" className="text-xs fill-slate-600">PC{pcX}</text>
                        <text x="73" y="8" className="text-xs fill-slate-600">PC{pcY}</text>
                      </svg>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 text-sm text-slate-600 text-center bg-slate-50 rounded p-3">
                双标图请自行比较9组和22，大家可以观察x_i在不同PC空间的方向变化
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'reconstruction' && (
          <motion.div key="reconstruction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">
                图{method === 'correlation' ? '34' : '23'}. 第一主成分估计{method === 'correlation' ? 'Z_X' : 'X'}
              </div>
              <div className="flex items-center justify-center gap-4">
                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-blue-700">E (误差)</div>
                  <svg width="140" height="320" viewBox="0 0 140 320">
                    {Array.from({ length: 80 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const val = Math.random() * 0.3;
                      return (
                        <rect key={idx} x={10 + j * 30} y={10 + i * 15} width="28" height="13"
                          fill={val > 0.15 ? '#3b82f6' : '#1e40af'}
                          opacity={0.4 + val}
                          stroke="#fff" strokeWidth="1" />
                      );
                    })}
                    <text x="70" y="310" textAnchor="middle" className="text-xs fill-slate-600">
                      {method === 'correlation' ? 'Z - Ẑ' : 'X - X̂'}
                    </text>
                  </svg>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="text-2xl font-bold text-slate-600">=</div>
                </div>

                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-slate-700">
                    {method === 'correlation' ? 'Z (标准化)' : 'X (原始)'}
                  </div>
                  <svg width="140" height="320" viewBox="0 0 140 320">
                    {Array.from({ length: 80 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const val = Math.random();
                      return (
                        <rect key={idx} x={10 + j * 30} y={10 + i * 15} width="28" height="13"
                          fill={val > 0.5 ? '#fbbf24' : '#f87171'}
                          opacity={0.4 + val * 0.5}
                          stroke="#fff" strokeWidth="1" />
                      );
                    })}
                    <text x="70" y="310" textAnchor="middle" className="text-xs fill-slate-600">
                      {method === 'correlation' ? '标准化数据' : '原始数据'}
                    </text>
                  </svg>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="text-2xl font-bold text-slate-600">-</div>
                </div>

                <div>
                  <div className="text-center text-sm font-semibold mb-2 text-green-700">X̂ (重构)</div>
                  <svg width="140" height="320" viewBox="0 0 140 320">
                    {Array.from({ length: 80 }, (_, idx) => {
                      const i = Math.floor(idx / 4), j = idx % 4;
                      const val = Math.random() * 0.8 + 0.2;
                      return (
                        <rect key={idx} x={10 + j * 30} y={10 + i * 15} width="28" height="13"
                          fill={val > 0.5 ? '#fbbf24' : '#f87171'}
                          opacity={0.5 + val * 0.3}
                          stroke="#fff" strokeWidth="1" />
                      );
                    })}
                    <text x="70" y="310" textAnchor="middle" className="text-xs fill-slate-600">
                      {method === 'correlation' ? 'Z_v₁ ⊗ v₁' : 'X_v₁ ⊗ v₁'}
                    </text>
                  </svg>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-sm text-slate-700 text-center bg-slate-50 rounded p-3">
                  <strong>公式({method === 'correlation' ? '35' : '33'})：</strong>
                  {method === 'correlation' ? 'Z_X ≈ Z_Xv_Z-1 ⊗ v_Z-1，利用第一主成分还原标准化数据' : 'X ≈ X_v₁ ⊗ v₁，利用第一主成分还原原始数据'}
                </div>
                <div className="text-sm text-slate-700 text-center bg-slate-50 rounded p-3">
                  <strong>公式({method === 'correlation' ? '36-38' : '34'})：</strong>
                  {method === 'correlation' ? '用V_Z还原X，D起缩放作用，E(X)是平移作用' : 'X ≈ X_v₁ ⊗ v₁ + X_v₂ ⊗ v₂，如果用前二主成分还原更精确'}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'ellipse' && (
          <motion.div key="ellipse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">
                图{method === 'correlation' ? '35' : '24'}. 马氏距离1椭圆，{method === 'correlation' ? '投影之前相关性系数矩阵P对应' : '"不去均值"的协方差矩阵Σ'}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'X₅ vs X₁', angle: 25, rx: 38, ry: 6 },
                  { label: 'X₅ vs X₂', angle: 20, rx: 40, ry: 5 },
                  { label: 'X₅ vs X₃', angle: 30, rx: 42, ry: 7 },
                  { label: 'X₄ vs X₁', angle: 28, rx: 36, ry: 6 },
                  { label: 'X₄ vs X₂', angle: 22, rx: 38, ry: 5 },
                  { label: 'X₄ vs X₃', angle: 26, rx: 40, ry: 6 },
                  { label: 'X₃ vs X₁', angle: 24, rx: 35, ry: 5 },
                  { label: 'X₃ vs X₂', angle: 18, rx: 37, ry: 6 },
                  { label: 'X₂ vs X₁', angle: 32, rx: 39, ry: 7 }
                ].map((config, idx) => (
                  <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-gradient-to-br from-white to-slate-50">
                    <div className="text-xs text-center font-bold mb-1 text-slate-700">{config.label}</div>
                    <svg width="100%" height="120" viewBox="0 0 120 120">
                      <rect x="0" y="0" width="120" height="120" fill="#fafafa" />
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#e5e7eb" strokeWidth="1" />
                      <line x1="60" y1="10" x2="60" y2="110" stroke="#e5e7eb" strokeWidth="1" />
                      
                      <motion.ellipse cx="60" cy="60" rx={config.rx} ry={config.ry}
                        fill="none" stroke={currentMethod.color} strokeWidth="2.5"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.8, scale: 1 }}
                        transition={{ delay: idx * 0.08 }}
                        style={{ 
                          transform: `rotate(${config.angle}deg)`, 
                          transformOrigin: '60px 60px' 
                        }} />
                      
                      {idx < 3 && (
                        <text x="60" y="105" textAnchor="middle" className="text-xs fill-slate-500">
                          8 cm轴
                        </text>
                      )}
                      {idx >= 6 && (
                        <text x="60" y="105" textAnchor="middle" className="text-xs fill-slate-500">
                          -8 cm
                        </text>
                      )}
                    </svg>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-sm text-slate-600 text-center bg-amber-50 rounded p-3 border-2 border-amber-200">
                <strong>关键特征：</strong>
                {method === 'correlation' ? '标准化后椭圆形状更均衡，相关性矩阵P消除了量纲和方差影响' : '椭圆相当细长，G相当于"不去均值"的协方差矩阵，观察图11和图24，大家应该理解为什么要去均值'}
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'ellipse_projected' && (
          <motion.div key="ellipse_projected" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">
                图{method === 'correlation' ? '36' : '25'}. 马氏距离1椭圆，{method === 'correlation' ? 'Y_Z' : 'Y_X'}的协方差矩阵对应
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'PC₂ vs PC₁', type: 'ellipse', rx: 32, ry: 16 },
                  { label: 'PC₃ vs PC₁', type: 'line-h', length: 50 },
                  { label: 'PC₄ vs PC₁', type: 'line-h', length: 45 },
                  { label: 'PC₃ vs PC₁', type: 'line-h', length: 50 },
                  { label: 'PC₃ vs PC₂', type: 'line-h', length: 42 },
                  { label: 'PC₄ vs PC₂', type: 'line-h', length: 38 },
                  { label: 'PC₄ vs PC₁', type: 'line-h', length: 45 },
                  { label: 'PC₄ vs PC₂', type: 'line-h', length: 38 },
                  { label: 'PC₄ vs PC₃', type: 'dot' }
                ].map((config, idx) => (
                  <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-gradient-to-br from-white to-slate-50">
                    <div className="text-xs text-center font-bold mb-1 text-slate-700">{config.label}</div>
                    <svg width="100%" height="120" viewBox="0 0 120 120">
                      <rect x="0" y="0" width="120" height="120" fill="#fafafa" />
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#e5e7eb" strokeWidth="1" />
                      <line x1="60" y1="10" x2="60" y2="110" stroke="#e5e7eb" strokeWidth="1" />
                      
                      {config.type === 'ellipse' && (
                        <motion.ellipse cx="60" cy="60" rx={config.rx} ry={config.ry}
                          fill="none" stroke="#f59e0b" strokeWidth="2.5"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 0.8, scale: 1 }}
                          transition={{ delay: idx * 0.08 }} />
                      )}
                      
                      {config.type === 'line-h' && config.length && (
                        <motion.line
                          x1={60 - config.length / 2} y1="60"
                          x2={60 + config.length / 2} y2="60"
                          stroke="#f59e0b" strokeWidth="2.5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: idx * 0.08 }} />
                      )}
                      
                      {config.type === 'dot' && (
                        <motion.circle cx="60" cy="60" r="3"
                          fill="#f59e0b"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.08 }} />
                      )}
                      
                      {idx === 0 && (
                        <text x="60" y="105" textAnchor="middle" className="text-xs fill-slate-500">
                          8 cm轴
                        </text>
                      )}
                      {idx >= 3 && idx < 6 && (
                        <text x="60" y="105" textAnchor="middle" className="text-xs fill-slate-500">
                          0 cm
                        </text>
                      )}
                      {idx >= 6 && (
                        <text x="60" y="105" textAnchor="middle" className="text-xs fill-slate-500">
                          -8 cm
                        </text>
                      )}
                    </svg>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-sm text-slate-600 text-center bg-green-50 rounded p-3 border-2 border-green-200">
                  <strong>关键变化：</strong>经过Y_X = X @ V_X投影之后，协方差矩阵对应的椭圆退化为圆、线或点
                </div>
                <div className="text-sm text-slate-600 text-center bg-blue-50 rounded p-3 border-2 border-blue-200">
                  <strong>数学意义：</strong>主成分间线性无关，Y_X的协方差矩阵 = Λ（对角矩阵）
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200">
        <div className="text-sm text-slate-700">
          <strong>当前方法：</strong>{currentMethod.name}基于{currentMethod.data}，
          第一主成分贡献{currentMethod.contribution[0]}%。
          {method === 'covariance' && '适合量纲一致的数据。'}
          {method === 'gram' && '未去均值，椭圆偏向原点，图24可见椭圆相当细长。'}
          {method === 'correlation' && '消除量纲和方差影响，适合多源数据。'}
        </div>
      </div>
    </div>
  );
};

export default PCAMethodExplorer;
