'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type PCRView = 'principle' | 'data' | 'pca_components' | 'projection' | 'covariance' | 'workflow' | 'regression' | 'component_selection';

const PCRExplorer: React.FC = () => {
  const [viewMode, setViewMode] = useState<PCRView>('principle');
  const [numComponents, setNumComponents] = useState(4);

  const views = [
    { id: 'principle' as PCRView, name: 'PCR原理', icon: '🎯', desc: '图18流程' },
    { id: 'data' as PCRView, name: '原始数据', icon: '📊', desc: '图19-21' },
    { id: 'pca_components' as PCRView, name: 'PCA分解', icon: '🔧', desc: '表1+图22-23' },
    { id: 'projection' as PCRView, name: '数据投影', icon: '📐', desc: '图24-26' },
    { id: 'covariance' as PCRView, name: '协方差', icon: '📈', desc: '图27-28' },
    { id: 'workflow' as PCRView, name: 'PCR流程', icon: '🔄', desc: '图35' },
    { id: 'regression' as PCRView, name: '回归系数', icon: '🎲', desc: '系数转换' },
    { id: 'component_selection' as PCRView, name: '主元选择', icon: '⚙️', desc: '图36-38' }
  ];

  const stockNames = ['SP500', 'TSLA', 'WMT', 'MCD', 'USB', 'YUM', 'NFLX', 'JPM', 'PFE', 'F', 'GM', 'COST', 'JNJ'];
  
  const pcComponents = [
    { name: 'PC1', lambda: 0.0028, variance: 0.5915, explained: 0.48, color: '#10b981' },
    { name: 'PC2', lambda: 0.0017, variance: 0.4624, explained: 0.29, color: '#3b82f6' },
    { name: 'PC3', lambda: 0.00067, variance: 0.2911, explained: 0.11, color: '#f59e0b' },
    { name: 'PC4', lambda: 0.00038, variance: 0.2179, explained: 0.07, color: '#ef4444' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">主元回归 PCR</h3>
            <p className="text-slate-500">Principal Components Regression</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 mb-6">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id)}
            className={`px-3 py-3 rounded-lg text-left transition-all ${
              viewMode === view.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{view.icon}</span>
              <span className="font-semibold text-sm">{view.name}</span>
            </div>
            <div className="text-xs opacity-80">{view.desc}</div>
          </button>
        ))}
      </div>

      {viewMode === 'principle' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
            <h4 className="text-lg font-bold text-blue-800 mb-4">图18：PCR完整流程</h4>
            <p className="text-sm text-slate-700 mb-4">
              主元回归(PCR)通过PCA对自变量X降维，再用主成分Z进行OLS回归。
              关键：y不参与PCA，只对X进行降维。
            </p>
            <div className="bg-white rounded-lg p-4">
              <div className="text-xs text-slate-600 mb-2">完整流程概览</div>
              <div className="space-y-2">
                {[
                  '① X标准化 → X̃',
                  '② PCA分解：X̃ᵀX̃ = VΛVᵀ',
                  '③ 选择前P个主成分',
                  '④ 投影：Z = X̃V',
                  '⑤ OLS回归：y = Zbz + ε',
                  '⑥ 系数转换：bx = Vbz'
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">
                      {i + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'component_selection' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
            <h4 className="text-lg font-bold text-amber-800 mb-4">图36-38：主元数量选择</h4>
            
            <div className="bg-white rounded-lg p-4 mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                选择主成分数量：{numComponents} 个
              </label>
              <input
                type="range"
                min="1"
                max="4"
                value={numComponents}
                onChange={(e) => setNumComponents(parseInt(e.target.value))}
                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3">累计方差解释率</div>
                <svg width="100%" height="200" viewBox="0 0 350 200">
                  <line x1="50" y1="150" x2="320" y2="150" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="50" y1="20" x2="50" y2="150" stroke="#cbd5e1" strokeWidth="2" />

                  {pcComponents.map((pc, i) => {
                    const x = 80 + i * 70;
                    const cumVar = [48, 77, 88, 95][i];
                    const y = 150 - cumVar;
                    const isSelected = i < numComponents;
                    return (
                      <g key={i}>
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 6 : 4}
                          fill={isSelected ? '#f59e0b' : '#cbd5e1'}
                          stroke={isSelected ? '#d97706' : '#94a3b8'}
                          strokeWidth="2"
                        />
                        {i > 0 && (
                          <line
                            x1={80 + (i - 1) * 70}
                            y1={150 - [48, 77, 88, 95][i - 1]}
                            x2={x}
                            y2={y}
                            stroke={isSelected ? '#f59e0b' : '#cbd5e1'}
                            strokeWidth="2"
                          />
                        )}
                        <text x={x} y="165" textAnchor="middle" className="text-xs fill-slate-600">
                          {i + 1}
                        </text>
                      </g>
                    );
                  })}

                  <text x="30" y="25" className="text-xs fill-slate-600">
                    方差(%)
                  </text>
                  <text x="185" y="185" textAnchor="middle" className="text-xs fill-slate-600">
                    主成分数量
                  </text>
                </svg>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3">选择的主成分</div>
                <div className="space-y-2">
                  {pcComponents.map((pc, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded-lg border-2 ${
                        i < numComponents
                          ? 'bg-amber-50 border-amber-500'
                          : 'bg-slate-50 border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{pc.name}</span>
                        <span className="text-xs">
                          {i < numComponents ? '✓ 保留' : '✗ 舍弃'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1">
                        解释方差: {(pc.explained * 100).toFixed(0)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-lg p-4">
              <p className="text-sm text-slate-700">
                当前选择{numComponents}个主成分，累计解释
                {[48, 77, 88, 95][numComponents - 1]}%方差。
                需要在模型复杂度和解释能力间权衡。
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>🔑 PCR关键特性：</strong>
          (1) y不参与PCA，仅X正交化；
          (2) 选择前P个主成分降维；
          (3) 在主成分空间Z进行OLS回归；
          (4) 通过bx=Vbz转换回原空间。
          PCR适合处理自变量间高度相关的情况。
        </p>
      </div>
    </div>
  );
};

export default PCRExplorer;
