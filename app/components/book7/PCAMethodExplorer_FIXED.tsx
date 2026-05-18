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
              <div className="text-center mb-4 font-semibold text-slate-700">图19. 陡坡图：PC variance（左）与累积解释方差比（右）</div>
              <div className="text-center text-xs text-slate-500 mb-2">蓝线：各PC特征值，红线：累积贡献率</div>
              <div className="h-64 flex items-center justify-center bg-slate-50 rounded">
                <p className="text-slate-600">双Y轴陡坡图（简化版，实际应包含两条线）</p>
              </div>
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
              <div className="text-center mb-4 font-semibold text-slate-700">图21. 投影三热图：Y_X = X @ V_X</div>
              <div className="text-center text-xs text-slate-500 mb-4">展示Y_X、X、V_X三个热图并列对比</div>
              <div className="h-64 flex items-center justify-center bg-slate-50 rounded">
                <p className="text-slate-600">三热图可视化（待完善）</p>
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'biplot' && (
          <motion.div key="biplot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图22. V_X双标图，9个子图展示所有PC组合</div>
              <div className="grid grid-cols-3 gap-3">
                {['PC2-PC1', 'PC2-PC3', 'PC2-PC4', 'PC3-PC1', 'PC3-PC2', 'PC3-PC4', 'PC4-PC1', 'PC4-PC2', 'PC4-PC3'].map((combo, idx) => (
                  <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-slate-50">
                    <div className="text-xs text-center font-semibold mb-1">{combo}</div>
                    <div className="h-24 flex items-center justify-center">
                      <p className="text-xs text-slate-500">双标图{idx + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'reconstruction' && (
          <motion.div key="reconstruction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图23. 第一主成分估计X：误差E、原始X、重构X̂</div>
              <div className="text-center text-xs text-slate-500 mb-4">X ≈ X_v1 ⊗ v1（第一主成分重构）</div>
              <div className="h-64 flex items-center justify-center bg-slate-50 rounded">
                <p className="text-slate-600">三热图对比（E = X - X̂）</p>
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'ellipse' && (
          <motion.div key="ellipse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图24. 马氏距离1椭圆（G投影前），9个子图</div>
              <div className="grid grid-cols-3 gap-3">
                {['X5-X1', 'X5-X2', 'X5-X3', 'X4-X1', 'X4-X2', 'X4-X3', 'X3-X1', 'X3-X2', 'X2-X1'].map((combo, idx) => (
                  <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-slate-50">
                    <div className="text-xs text-center font-semibold mb-1">{combo}</div>
                    <div className="h-24 flex items-center justify-center">
                      <svg width="100%" height="100" viewBox="0 0 100 100">
                        <ellipse cx="50" cy="50" rx="35" ry="8" fill="none" 
                          stroke={currentMethod.color} strokeWidth="2"
                          style={{ transform: 'rotate(30deg)', transformOrigin: '50px 50px' }} />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-sm text-slate-600 text-center">
                椭圆相当细长，说明未去均值的数据分布特征
              </div>
            </div>
          </motion.div>
        )}

        {subView === 'ellipse_projected' && (
          <motion.div key="ellipse_projected" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">图25. 马氏距离1椭圆（Y_X投影后），9个子图</div>
              <div className="grid grid-cols-3 gap-3">
                {['PC2-PC1', 'PC3-PC1', 'PC4-PC1', 'PC3-PC1', 'PC3-PC2', 'PC4-PC2', 'PC4-PC1', 'PC4-PC2', 'PC4-PC3'].map((combo, idx) => (
                  <div key={idx} className="border-2 border-slate-200 rounded p-2 bg-slate-50">
                    <div className="text-xs text-center font-semibold mb-1">{combo}</div>
                    <div className="h-24 flex items-center justify-center">
                      <svg width="100%" height="100" viewBox="0 0 100 100">
                        {idx === 0 ? (
                          <ellipse cx="50" cy="50" rx="30" ry="15" fill="none" 
                            stroke="#f59e0b" strokeWidth="2" />
                        ) : idx < 3 ? (
                          <line x1="20" y1="50" x2="80" y2="50" stroke="#f59e0b" strokeWidth="2" />
                        ) : (
                          <circle cx="50" cy="50" r="2" fill="#f59e0b" />
                        )}
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-sm text-slate-600 text-center">
                投影后椭圆退化为圆、线或点，主成分间线性无关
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
