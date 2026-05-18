'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'table' | 'overview' | 'matrix_relations' | 'svd_evd' | 'formulas';

const PCARoutesComparison: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [selectedRoute, setSelectedRoute] = useState(0);

  const routes = [
    { name: '原始数据X', method: 'SVD', formula: 'X = U_X S_X V_X^T', color: '#3b82f6',
      object: '原始数据矩阵 X', result: 'X = U_X S_X V_X^T' },
    { name: '格拉姆矩阵G', method: 'EVD', formula: 'G = V_X Λ_X V_X^T', color: '#10b981',
      object: '格拉姆矩阵 G = X^T X / (n-1)', result: 'G = V_X Λ_X V_X^T' },
    { name: '中心化X_c', method: 'SVD', formula: 'X_c = U_c S_c V_c^T', color: '#f59e0b',
      object: '中心化数据矩阵 X_c = X - E(X)', result: 'X_c = U_c S_c V_c^T' },
    { name: '协方差矩阵Σ', method: 'EVD', formula: 'Σ = V_c Λ_c V_c^T', color: '#ef4444',
      object: '协方差矩阵 Σ = (X-E(X))^T(X-E(X))/(n-1)', result: 'Σ = V_c Λ_c V_c^T' },
    { name: '标准化Z_X', method: 'SVD', formula: 'Z_X = U_Z S_Z V_Z^T', color: '#8b5cf6',
      object: '标准化数据 Z_X = (X-E(X))/σ', result: 'Z_X = U_Z S_Z V_Z^T' },
    { name: '相关性矩阵P', method: 'EVD', formula: 'P = V_Z Λ_Z V_Z^T', color: '#ec4899',
      object: '相关性系数矩阵 P = Z_X^T Z_X / (n-1)', result: 'P = V_Z Λ_Z V_Z^T' }
  ];

  const views = [
    { id: 'table' as ViewMode, name: '表1：技术路线表', icon: '📋' },
    { id: 'overview' as ViewMode, name: '六条路线总览', icon: '🔍' },
    { id: 'matrix_relations' as ViewMode, name: '图1：矩阵衍生', icon: '🔗' },
    { id: 'svd_evd' as ViewMode, name: 'SVD↔EVD等价性', icon: '⚡' },
    { id: 'formulas' as ViewMode, name: '公式1-15', icon: '📐' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🎯</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">六条PCA技术路线</h3>
            <p className="text-slate-500">区分联系 • SVD与EVD • 三大类路线</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 mb-6">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id)}
            className={`px-3 py-2 rounded-lg transition-all ${
              viewMode === view.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-105 shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-xl mb-1">{view.icon}</div>
            <div className="text-xs font-semibold">{view.name}</div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'table' && (
          <motion.div
            key="table"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-4">表1. 六条PCA技术路线（来自《矩阵力量》第25章）</div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border-2 border-slate-300 px-4 py-3 text-left font-semibold text-slate-700">对象</th>
                      <th className="border-2 border-slate-300 px-4 py-3 text-left font-semibold text-slate-700">方法</th>
                      <th className="border-2 border-slate-300 px-4 py-3 text-left font-semibold text-slate-700">结果</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routes.map((route, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="border-2 border-slate-300 px-4 py-3 text-sm" 
                          style={{ backgroundColor: `${route.color}10` }}>
                          <div className="font-semibold" style={{ color: route.color }}>{route.object}</div>
                        </td>
                        <td className="border-2 border-slate-300 px-4 py-3 text-center">
                          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: route.color, color: '#fff' }}>
                            {route.method === 'SVD' ? '奇异值分解' : '特征值分解'}
                          </div>
                        </td>
                        <td className="border-2 border-slate-300 px-4 py-3 text-sm font-mono text-center">
                          {route.result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
              <div className="text-sm text-blue-900">
                <strong>📖 说明：</strong>
                本章将讲解表1中六条PCA技术路线的细节，并比较它们的差异。
                六条路线衍生自原始数据矩阵X，实际上可归纳为<strong>三大类技术路线</strong>。
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-4">六条PCA技术路线</div>
              <div className="grid md:grid-cols-3 gap-4">
                {[0, 1].map(col => (
                  <div key={col} className="space-y-3">
                    {routes.filter((_, i) => i % 3 === col).map((route, idx) => {
                      const actualIdx = col + idx * 3;
                      return (
                        <button
                          key={actualIdx}
                          onClick={() => setSelectedRoute(actualIdx)}
                          className={`w-full p-4 rounded-lg transition-all ${
                            selectedRoute === actualIdx
                              ? 'shadow-lg scale-105'
                              : 'hover:scale-102'
                          }`}
                          style={{
                            backgroundColor: selectedRoute === actualIdx ? route.color : '#fff',
                            color: selectedRoute === actualIdx ? '#fff' : route.color,
                            border: `2px solid ${route.color}`
                          }}
                        >
                          <div className="font-semibold text-sm mb-1">{actualIdx + 1}. {route.name}</div>
                          <div className="text-xs opacity-90">{route.method}</div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">
                路线 {selectedRoute + 1}：{routes[selectedRoute].name}
              </div>
              <svg width="100%" height="250" viewBox="0 0 700 250" className="mx-auto">
                <defs>
                  <marker id={`arrow-${selectedRoute}`} markerWidth="10" markerHeight="8" 
                    refX="9" refY="4" orient="auto">
                    <polygon points="0 0, 10 4, 0 8" fill={routes[selectedRoute].color} />
                  </marker>
                </defs>

                {selectedRoute % 2 === 0 ? (
                  <>
                    <rect x="50" y="80" width="120" height="90" rx="8" 
                      fill={routes[selectedRoute].color} opacity="0.2"
                      stroke={routes[selectedRoute].color} strokeWidth="2" />
                    <text x="110" y="120" textAnchor="middle" className="text-sm font-bold" 
                      fill={routes[selectedRoute].color}>
                      {routes[selectedRoute].name}
                    </text>
                    <text x="110" y="140" textAnchor="middle" className="text-xs" fill="#64748b">
                      矩阵
                    </text>

                    <line x1="170" y1="125" x2="230" y2="125" 
                      stroke={routes[selectedRoute].color} strokeWidth="3" 
                      markerEnd={`url(#arrow-${selectedRoute})`} />
                    <text x="200" y="115" textAnchor="middle" className="text-xs font-semibold"
                      fill={routes[selectedRoute].color}>SVD</text>

                    <rect x="230" y="50" width="80" height="50" rx="6"
                      fill="#60a5fa" opacity="0.2" stroke="#60a5fa" strokeWidth="2" />
                    <text x="270" y="80" textAnchor="middle" className="text-xs font-bold" fill="#3b82f6">U</text>

                    <rect x="230" y="110" width="80" height="50" rx="6"
                      fill="#f59e0b" opacity="0.2" stroke="#f59e0b" strokeWidth="2" />
                    <text x="270" y="140" textAnchor="middle" className="text-xs font-bold" fill="#f59e0b">S</text>

                    <rect x="230" y="170" width="80" height="50" rx="6"
                      fill="#10b981" opacity="0.2" stroke="#10b981" strokeWidth="2" />
                    <text x="270" y="200" textAnchor="middle" className="text-xs font-bold" fill="#10b981">V^T</text>
                  </>
                ) : (
                  <>
                    <rect x="50" y="80" width="120" height="90" rx="8"
                      fill={routes[selectedRoute].color} opacity="0.2"
                      stroke={routes[selectedRoute].color} strokeWidth="2" />
                    <text x="110" y="120" textAnchor="middle" className="text-sm font-bold"
                      fill={routes[selectedRoute].color}>
                      {routes[selectedRoute].name}
                    </text>
                    <text x="110" y="140" textAnchor="middle" className="text-xs" fill="#64748b">
                      对称矩阵
                    </text>

                    <line x1="170" y1="125" x2="230" y2="125"
                      stroke={routes[selectedRoute].color} strokeWidth="3"
                      markerEnd={`url(#arrow-${selectedRoute})`} />
                    <text x="200" y="115" textAnchor="middle" className="text-xs font-semibold"
                      fill={routes[selectedRoute].color}>EVD</text>

                    <rect x="230" y="50" width="80" height="50" rx="6"
                      fill="#10b981" opacity="0.2" stroke="#10b981" strokeWidth="2" />
                    <text x="270" y="80" textAnchor="middle" className="text-xs font-bold" fill="#10b981">V</text>

                    <rect x="230" y="110" width="80" height="50" rx="6"
                      fill="#f59e0b" opacity="0.2" stroke="#f59e0b" strokeWidth="2" />
                    <text x="270" y="140" textAnchor="middle" className="text-xs font-bold" fill="#f59e0b">Λ</text>

                    <rect x="230" y="170" width="80" height="50" rx="6"
                      fill="#10b981" opacity="0.2" stroke="#10b981" strokeWidth="2" />
                    <text x="270" y="200" textAnchor="middle" className="text-xs font-bold" fill="#10b981">V^T</text>
                  </>
                )}

                <rect x="380" y="80" width="280" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
                <text x="520" y="110" textAnchor="middle" className="text-xs font-semibold text-slate-700">
                  公式
                </text>
                <text x="520" y="135" textAnchor="middle" className="text-sm font-mono" fill={routes[selectedRoute].color}>
                  {routes[selectedRoute].formula}
                </text>
              </svg>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border-2 border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>核心洞察：</strong>
                六条路线归纳为<strong className="text-purple-700">三大类</strong>：
                <span className="mx-2">①</span>原始数据（X、G）
                <span className="mx-2">②</span>中心化数据（X_c、Σ）
                <span className="mx-2">③</span>标准化数据（Z_X、P）
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'matrix_relations' && (
          <motion.div
            key="matrix_relations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-4">图1. X衍生得到的几个矩阵（来自《矩阵力量》）</div>
              <svg width="100%" height="500" viewBox="0 0 900 500" className="mx-auto">
                <defs>
                  {['blue', 'green', 'amber', 'red', 'purple', 'pink'].map((color, i) => (
                    <marker key={i} id={`arrow-${color}`} markerWidth="8" markerHeight="6" 
                      refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill={`var(--${color}-500)`} />
                    </marker>
                  ))}
                </defs>

                <rect x="320" y="20" width="160" height="80" rx="8" fill="#3b82f6" opacity="0.2" 
                  stroke="#3b82f6" strokeWidth="3" />
                <text x="400" y="50" textAnchor="middle" className="text-lg font-bold fill-blue-700">X</text>
                <text x="400" y="75" textAnchor="middle" className="text-xs fill-slate-600">原始数据矩阵</text>
                <text x="400" y="90" textAnchor="middle" className="text-xs fill-slate-500">n × D</text>

                <line x1="340" y1="100" x2="150" y2="180" stroke="#10b981" strokeWidth="2" 
                  markerEnd="url(#arrow-green)" strokeDasharray="4 2" />
                <text x="220" y="130" className="text-xs font-semibold fill-green-700">X^T X / (n-1)</text>

                <rect x="50" y="180" width="200" height="70" rx="8" fill="#10b981" opacity="0.2" 
                  stroke="#10b981" strokeWidth="2" />
                <text x="150" y="210" textAnchor="middle" className="text-base font-bold fill-green-700">
                  G = X^T X / (n-1)
                </text>
                <text x="150" y="230" textAnchor="middle" className="text-xs fill-slate-600">格拉姆矩阵</text>

                <line x1="400" y1="100" x2="400" y2="180" stroke="#f59e0b" strokeWidth="2" 
                  markerEnd="url(#arrow-amber)" />
                <text x="420" y="140" className="text-xs font-semibold fill-amber-700">X - E(X)</text>

                <rect x="300" y="180" width="200" height="70" rx="8" fill="#f59e0b" opacity="0.2" 
                  stroke="#f59e0b" strokeWidth="2" />
                <text x="400" y="210" textAnchor="middle" className="text-base font-bold fill-amber-700">
                  X_c = X - E(X)
                </text>
                <text x="400" y="230" textAnchor="middle" className="text-xs fill-slate-600">中心化数据</text>

                <line x1="460" y1="100" x2="650" y2="180" stroke="#8b5cf6" strokeWidth="2" 
                  markerEnd="url(#arrow-purple)" strokeDasharray="4 2" />
                <text x="580" y="130" className="text-xs font-semibold fill-purple-700">标准化</text>

                <rect x="550" y="180" width="200" height="70" rx="8" fill="#8b5cf6" opacity="0.2" 
                  stroke="#8b5cf6" strokeWidth="2" />
                <text x="650" y="210" textAnchor="middle" className="text-base font-bold fill-purple-700">
                  Z_X
                </text>
                <text x="650" y="230" textAnchor="middle" className="text-xs fill-slate-600">标准化数据</text>

                <line x1="400" y1="250" x2="400" y2="300" stroke="#ef4444" strokeWidth="2" 
                  markerEnd="url(#arrow-red)" strokeDasharray="4 2" />
                <text x="420" y="280" className="text-xs font-semibold fill-red-700">协方差</text>

                <rect x="300" y="300" width="200" height="70" rx="8" fill="#ef4444" opacity="0.2" 
                  stroke="#ef4444" strokeWidth="2" />
                <text x="400" y="330" textAnchor="middle" className="text-base font-bold fill-red-700">
                  Σ = Cov(X)
                </text>
                <text x="400" y="350" textAnchor="middle" className="text-xs fill-slate-600">协方差矩阵</text>

                <line x1="650" y1="250" x2="650" y2="300" stroke="#ec4899" strokeWidth="2" 
                  markerEnd="url(#arrow-pink)" strokeDasharray="4 2" />
                <text x="670" y="280" className="text-xs font-semibold fill-pink-700">相关性</text>

                <rect x="550" y="300" width="200" height="70" rx="8" fill="#ec4899" opacity="0.2" 
                  stroke="#ec4899" strokeWidth="2" />
                <text x="650" y="330" textAnchor="middle" className="text-base font-bold fill-pink-700">
                  P = Corr(X)
                </text>
                <text x="650" y="350" textAnchor="middle" className="text-xs fill-slate-600">相关性系数矩阵</text>
              </svg>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                <div className="font-semibold text-green-700 mb-2">格拉姆矩阵G</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• G = X^T X / (n-1)</div>
                  <div>• 主对角线：列向量模平方</div>
                  <div>• 非对角线：列向量内积</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-red-200">
                <div className="font-semibold text-red-700 mb-2">协方差矩阵Σ</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• Σ = (X_c)^T X_c / (n-1)</div>
                  <div>• 主对角线：方差</div>
                  <div>• 非对角线：协方差</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-pink-200">
                <div className="font-semibold text-pink-700 mb-2">相关性矩阵P</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• P = (Z_X)^T Z_X / (n-1)</div>
                  <div>• 主对角线：全为1</div>
                  <div>• 非对角线：相关系数</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'svd_evd' && (
          <motion.div
            key="svd_evd"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-4">SVD与EVD的等价性</div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-center mb-3 font-semibold text-purple-700">奇异值分解 (SVD)</div>
                  <div className="bg-purple-50 rounded p-3 text-sm font-mono mb-3 text-center">
                    X = U S V^T
                  </div>
                  <div className="text-xs text-slate-600 space-y-2">
                    <div>• 适用于任意矩阵</div>
                    <div>• U: 左奇异向量</div>
                    <div>• S: 奇异值（对角矩阵）</div>
                    <div>• V: 右奇异向量</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="text-center mb-3 font-semibold text-pink-700">特征值分解 (EVD)</div>
                  <div className="bg-pink-50 rounded p-3 text-sm font-mono mb-3 text-center">
                    A = V Λ V^T
                  </div>
                  <div className="text-xs text-slate-600 space-y-2">
                    <div>• 仅适用于对称矩阵</div>
                    <div>• V: 特征向量</div>
                    <div>• Λ: 特征值（对角矩阵）</div>
                    <div>• 谱分解</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold text-slate-700">三组等价关系</div>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-semibold text-blue-700 mb-2">① X → G</div>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-white rounded p-2">
                      <strong>SVD:</strong> X = U_X S_X V_X^T
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>EVD:</strong> G = V_X (S_X²) V_X^T
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    关系：λ_j = s_j² (特征值 = 奇异值平方)
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="font-semibold text-amber-700 mb-2">② X_c → Σ</div>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-white rounded p-2">
                      <strong>SVD:</strong> X_c = U_c S_c V_c^T
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>EVD:</strong> Σ = V_c (S_c²/(n-1)) V_c^T
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    关系：λ_j = s_j² / (n-1)
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-semibold text-purple-700 mb-2">③ Z_X → P</div>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-white rounded p-2">
                      <strong>SVD:</strong> Z_X = U_Z S_Z V_Z^T
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>EVD:</strong> P = V_Z (S_Z²/(n-1)) V_Z^T
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    关系：λ_j = s_j² / (n-1)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-purple-50 rounded-lg p-4 border-2 border-cyan-200">
              <div className="text-sm text-cyan-900">
                <strong>核心洞察：</strong>
                六条路线看似不同，实际上两两配对：SVD分解数据矩阵 ↔ EVD分解对应的对称矩阵（G/Σ/P），
                结果完全等价！右奇异向量 = 特征向量。
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'formulas' && (
          <motion.div
            key="formulas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border-2 border-slate-200">
              <div className="font-bold text-slate-800 mb-4">公式1-15：矩阵定义与SVD/EVD等价性</div>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
                  <div className="text-xs text-green-700 font-semibold mb-2">公式(1) 格拉姆矩阵</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">G = X^T X</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-l-4 border-amber-500">
                  <div className="text-xs text-amber-700 font-semibold mb-2">公式(2) 中心化</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">X_c = X - E(X)</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-l-4 border-red-500">
                  <div className="text-xs text-red-700 font-semibold mb-2">公式(3) 协方差矩阵</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">Σ = (X - E(X))^T (X - E(X)) / (n-1)</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
                  <div className="text-xs text-green-700 font-semibold mb-2">公式(4) 修正格拉姆矩阵</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">G = X^T X / (n-1)</div>
                  <div className="text-xs text-slate-600 mt-1">注：本章特别定义，便于与协方差比较</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
                  <div className="text-xs text-purple-700 font-semibold mb-2">公式(5-6) 标准化</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded mb-1">Z_X = (X - E(X)) / D</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">D = diag(diag(Σ)^(1/2))</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-l-4 border-pink-500">
                  <div className="text-xs text-pink-700 font-semibold mb-2">公式(7-8) 相关性系数矩阵</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded mb-1">P = D^(-1) Σ D^(-1)</div>
                  <div className="text-sm font-mono bg-slate-50 p-2 rounded">P = Z_X^T Z_X / (n-1)</div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
                  <div className="text-sm text-blue-900 font-semibold mb-2">SVD与EVD等价性</div>
                  <div className="space-y-2 text-xs">
                    <div><strong>公式(9-10):</strong> X = U_X S_X V_X^T → G = V_X S_X² V_X^T</div>
                    <div><strong>公式(11-12):</strong> X_c = U_c S_c V_c^T → Σ = V_c (S_c²/(n-1)) V_c^T</div>
                    <div><strong>公式(13):</strong> λ_j = s_j² / (n-1)</div>
                    <div><strong>公式(14-15):</strong> Z_X = U_Z S_Z V_Z^T → P = V_Z (S_Z²/(n-1)) V_Z^T</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
              <div className="text-sm text-purple-900">
                <strong>🔑 关键洞察：</strong>
                公式(13)揭示了奇异值与特征值的关系，这是SVD与EVD等价性的核心。
                将数据矩阵的SVD结果代入格拉姆/协方差/相关性矩阵，即可得到EVD结果。
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PCARoutesComparison;
