'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ViewMode = 'pca_relation' | 'ols_projection' | 'tls_projection' | 'univariate';

const OrthogonalRegressionGeometry: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('pca_relation');

  const views = [
    { id: 'pca_relation' as ViewMode, name: 'PCA分解关系', icon: '🔄', desc: '主元方向与回归直线关系' },
    { id: 'ols_projection' as ViewMode, name: 'OLS投影', icon: '📊', desc: '投影到x₁x₂平面' },
    { id: 'tls_projection' as ViewMode, name: 'TLS投影', icon: '🎯', desc: '投影到主成分平面H' },
    { id: 'univariate' as ViewMode, name: '一元TLS', icon: '📐', desc: 'v₂为法向量' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📐</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">正交回归几何原理</h3>
            <p className="text-slate-500">通过PCA主成分分析构造正交空间</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id)}
            className={`px-4 py-3 rounded-lg text-left transition-all ${
              viewMode === view.id
                ? 'bg-gradient-to-r from-green-600 to-cyan-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span>{view.icon}</span>
              <span className="font-semibold">{view.name}</span>
            </div>
            <div className="text-xs opacity-80">{view.desc}</div>
          </button>
        ))}
      </div>

      {viewMode === 'pca_relation' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-green-50 to-cyan-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="text-lg font-bold text-green-800 mb-4 text-center">
              图2&6：正交回归与PCA分解关系
            </h4>
            <svg width="100%" height="400" viewBox="0 0 600 400" className="mx-auto">
              <defs>
                <marker id="arrow-v1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                </marker>
                <marker id="arrow-v2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                </marker>
                <marker id="arrow-n" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                </marker>
              </defs>

              <line x1="100" y1="200" x2="500" y2="200" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="300" y1="50" x2="300" y2="350" stroke="#cbd5e1" strokeWidth="2" />

              {[...Array(15)].map((_, i) => {
                const x = 200 + Math.random() * 200 - 100;
                const y = 200 - (1.2 * (x - 300) + (Math.random() - 0.5) * 40);
                return <circle key={i} cx={x} cy={y} r="4" fill="#64748b" opacity="0.6" />;
              })}

              <motion.line
                x1="150"
                y1={200 + 150 * 0.75}
                x2="450"
                y2={200 - 150 * 0.75}
                stroke="#10b981"
                strokeWidth="3"
                markerEnd="url(#arrow-v1)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.2 }}
              />

              <motion.line
                x1="300"
                y1="200"
                x2={300 + 80 * 0.75}
                y2={200 - 80 * 0.75}
                stroke="#3b82f6"
                strokeWidth="3"
                markerEnd="url(#arrow-v2)"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 }}
              />

              <motion.line
                x1="300"
                y1="200"
                x2={300 - 60 * 0.75}
                y2={200 - 60}
                stroke="#ef4444"
                strokeWidth="3"
                markerEnd="url(#arrow-n)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.8 }}
              />

              <circle cx="300" cy="200" r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" />

              <text x="460" y={200 - 150 * 0.75 - 10} className="text-sm font-bold fill-green-700">v₁</text>
              <text x={300 + 80 * 0.75 + 10} y={200 - 80 * 0.75 - 10} className="text-sm font-bold fill-blue-700">v₂</text>
              <text x={300 - 60 * 0.75 - 30} y={200 - 60 - 10} className="text-sm font-bold fill-red-700">n</text>
              <text x="310" y="215" className="text-xs fill-amber-700">(E(x), E(y))</text>

              <text x="510" y="205" className="text-xs fill-slate-600">x</text>
              <text x="305" y="45" className="text-xs fill-slate-600">y</text>
            </svg>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">🎯 v₁（第一主成分）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 特征值最大的方向</div>
                <div>• 平行于回归直线切线</div>
                <div>• 数据变化最大的方向</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
              <div className="text-sm font-semibold text-blue-700 mb-2">📐 v₂（第二主成分）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 特征值次小的方向</div>
                <div>• 平行于回归直线法向量</div>
                <div>• v₂ ⊥ v₁（正交关系）</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-red-200">
              <div className="text-sm font-semibold text-red-700 mb-2">⊥ n（法向量）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• n = [-1, b₁]ᵀ</div>
                <div>• n // v₂（平行关系）</div>
                <div>• 用于求解斜率b₁</div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
            <p className="text-sm text-amber-900">
              <strong>💡 关键关系：</strong>回归直线通过数据中心(E(x), E(y))，
              方向与第一主成分v₁平行，垂直于第二主成分v₂。
              因此可以用v₂作为法向量求解回归系数。
            </p>
          </div>
        </motion.div>
      )}

      {viewMode === 'ols_projection' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-6 border-2 border-blue-200">
            <h4 className="text-lg font-bold text-blue-800 mb-4 text-center">
              图3：OLS回归 - y投影到x₁x₂平面
            </h4>
            <svg width="100%" height="450" viewBox="0 0 600 450" className="mx-auto bg-white rounded-lg">
              <defs>
                <linearGradient id="plane-ols" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              <text x="300" y="30" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                最小二乘法：ε = y - ŷ
              </text>

              <ellipse cx="300" cy="280" rx="200" ry="100" fill="url(#plane-ols)" stroke="#3b82f6" strokeWidth="2" />

              <motion.line
                x1="300"
                y1="120"
                x2="300"
                y2="250"
                stroke="#ef4444"
                strokeWidth="3"
                strokeDasharray="6,6"
                markerEnd="url(#arrow-n)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 }}
              />

              <circle cx="300" cy="120" r="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
              <circle cx="300" cy="250" r="6" fill="#10b981" stroke="#fff" strokeWidth="2" />
              <circle cx="300" cy="280" r="5" fill="#64748b" />

              <text x="310" y="115" className="text-sm font-bold fill-amber-700">y</text>
              <text x="310" y="245" className="text-sm font-bold fill-green-700">ŷ</text>
              <text x="310" y="175" className="text-xs font-bold fill-red-700">ε</text>
              <text x="310" y="290" className="text-xs fill-slate-600">数据中心</text>

              <text x="200" y="320" className="text-xs fill-blue-700">x₁, x₂构造的平面</text>
            </svg>

            <div className="mt-4 bg-white rounded-lg p-4 border-2 border-blue-200">
              <div className="text-sm text-slate-700 space-y-2">
                <div><strong className="text-blue-700">OLS策略：</strong></div>
                <div>• 将y垂直投影到x₁、x₂张成的平面</div>
                <div>• 仅考虑y方向的误差</div>
                <div>• 假设x₁、x₂无测量误差</div>
                <div>• ε = y - ŷ，残差垂直于x平面</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'tls_projection' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-purple-50 to-slate-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="text-lg font-bold text-purple-800 mb-4 text-center">
              图4：TLS正交回归 - y投影到主成分平面H
            </h4>
            <svg width="100%" height="450" viewBox="0 0 600 450" className="mx-auto bg-white rounded-lg">
              <defs>
                <linearGradient id="plane-tls" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f3e8ff" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              <text x="300" y="30" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                正交回归：ε = y - ŷ（平行于v₃）
              </text>

              <ellipse cx="300" cy="280" rx="200" ry="100" fill="url(#plane-tls)" stroke="#9333ea" strokeWidth="2" transform="rotate(-15 300 280)" />

              <motion.line
                x1="280"
                y1="120"
                x2="310"
                y2="260"
                stroke="#ef4444"
                strokeWidth="3"
                strokeDasharray="6,6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 }}
              />

              <motion.line
                x1="320"
                y1="100"
                x2="340"
                y2="180"
                stroke="#10b981"
                strokeWidth="2.5"
                markerEnd="url(#arrow-v1)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.8 }}
              />

              <motion.line
                x1="320"
                y1="100"
                x2="250"
                y2="120"
                stroke="#3b82f6"
                strokeWidth="2.5"
                markerEnd="url(#arrow-v2)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.0 }}
              />

              <circle cx="280" cy="120" r="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
              <circle cx="310" cy="260" r="6" fill="#10b981" stroke="#fff" strokeWidth="2" />
              <circle cx="320" cy="100" r="5" fill="#64748b" />

              <text x="265" y="115" className="text-sm font-bold fill-amber-700">y</text>
              <text x="315" y="255" className="text-sm font-bold fill-green-700">ŷ</text>
              <text x="290" y="185" className="text-xs font-bold fill-red-700">ε // v₃</text>
              <text x="345" y="185" className="text-xs font-bold fill-green-700">v₁</text>
              <text x="240" y="115" className="text-xs font-bold fill-blue-700">v₂</text>

              <text x="220" y="330" className="text-xs fill-purple-700">H: v₁、v₂张成的平面</text>
            </svg>

            <div className="mt-4 bg-white rounded-lg p-4 border-2 border-purple-200">
              <div className="text-sm text-slate-700 space-y-2">
                <div><strong className="text-purple-700">TLS策略：</strong></div>
                <div>• 将y投影到主成分v₁、v₂张成的平面H</div>
                <div>• 残差ε平行于v₃（特征值最小方向）</div>
                <div>• 同时考虑x和y的误差</div>
                <div>• 平面H通过数据中心，方向由PCA确定</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'univariate' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-cyan-50 to-slate-50 rounded-xl p-6 border-2 border-cyan-200">
            <h4 className="text-lg font-bold text-cyan-800 mb-4 text-center">
              图7：一元正交回归数据关系
            </h4>
            <svg width="100%" height="400" viewBox="0 0 700 400" className="mx-auto bg-white rounded-lg">
              <text x="350" y="30" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                数据流：[x, y] → 中心化 → 正交化 [v₁, v₂] → 推导 ŷ = b₁x
              </text>

              <rect x="50" y="120" width="100" height="120" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
              <text x="100" y="170" textAnchor="middle" className="text-sm font-bold fill-blue-700">x</text>
              <text x="100" y="190" textAnchor="middle" className="text-sm font-bold fill-blue-700">y</text>
              <text x="100" y="250" textAnchor="middle" className="text-xs fill-slate-600">原始数据</text>

              <motion.path
                d="M 150 180 L 220 180"
                stroke="#64748b"
                strokeWidth="2"
                markerEnd="url(#arrow-v1)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3 }}
              />
              <text x="185" y="170" textAnchor="middle" className="text-xs fill-slate-600">中心化</text>

              <rect x="230" y="120" width="100" height="120" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="280" y="180" textAnchor="middle" className="text-sm font-bold fill-amber-700">x̃ = x - E(x)</text>
              <text x="280" y="200" textAnchor="middle" className="text-sm font-bold fill-amber-700">ỹ = y - E(y)</text>
              <text x="280" y="250" textAnchor="middle" className="text-xs fill-slate-600">中心化数据</text>

              <motion.path
                d="M 330 180 L 400 180"
                stroke="#64748b"
                strokeWidth="2"
                markerEnd="url(#arrow-v2)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.6 }}
              />
              <text x="365" y="170" textAnchor="middle" className="text-xs fill-slate-600">PCA</text>

              <rect x="410" y="120" width="100" height="120" rx="8" fill="#dcfce7" stroke="#10b981" strokeWidth="2" />
              <text x="460" y="170" textAnchor="middle" className="text-sm font-bold fill-green-700">v₁</text>
              <text x="460" y="190" textAnchor="middle" className="text-sm font-bold fill-blue-700">v₂</text>
              <text x="460" y="250" textAnchor="middle" className="text-xs fill-slate-600">正交化</text>

              <motion.path
                d="M 510 180 L 580 180"
                stroke="#64748b"
                strokeWidth="2"
                markerEnd="url(#arrow-n)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.9 }}
              />
              <text x="545" y="170" textAnchor="middle" className="text-xs fill-slate-600">v₂ ⊥ ŷ</text>

              <rect x="590" y="120" width="100" height="120" rx="8" fill="#fce7f3" stroke="#ec4899" strokeWidth="2" />
              <text x="640" y="180" textAnchor="middle" className="text-sm font-bold fill-pink-700">ŷ = b₁x</text>
              <text x="640" y="250" textAnchor="middle" className="text-xs fill-slate-600">回归方程</text>

              <line x1="100" y1="280" x2="640" y2="280" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />
              <text x="100" y="300" className="text-xs fill-slate-500">v₂作为法向量：n = [-1, b₁]ᵀ // v₂</text>
              <text x="100" y="320" className="text-xs fill-slate-500">直线通过(E(x), E(y))，斜率由v₂计算</text>
            </svg>

            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-cyan-200">
                <div className="text-sm font-semibold text-cyan-700 mb-2">🔢 关键公式</div>
                <div className="text-xs text-slate-700 space-y-1 font-mono">
                  <div>Σ = [x̃ ỹ]ᵀ [x̃ ỹ]</div>
                  <div>Σv₂ = λ₂v₂</div>
                  <div>b₁ = -(λ₂ - x̃ᵀx̃) / (x̃ᵀỹ)</div>
                  <div>b₀ = E(y) - b₁E(x)</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-cyan-200">
                <div className="text-sm font-semibold text-cyan-700 mb-2">✨ 核心思想</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• x和y都参与PCA</div>
                  <div>• v₁为主方向（切线）</div>
                  <div>• v₂为次方向（法线）</div>
                  <div>• 用v₂求解斜率b₁</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default OrthogonalRegressionGeometry;
