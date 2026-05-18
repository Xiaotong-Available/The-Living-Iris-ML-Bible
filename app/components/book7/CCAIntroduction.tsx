'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CCAIntroduction: React.FC = () => {
  const [viewMode, setViewMode] = useState<'principle' | 'linear'>('principle');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔗</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">典型相关分析原理</h3>
            <p className="text-slate-500">最大化两组变量线性组合的相关性</p>
          </div>
        </div>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          onClick={() => setViewMode('principle')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            viewMode === 'principle'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          原理视角
        </button>
        <button
          onClick={() => setViewMode('linear')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            viewMode === 'linear'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
          }`}
        >
          线性组合视角
        </button>
      </div>

      {viewMode === 'principle' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="text-lg font-bold text-purple-800 mb-4">CCA核心思想</h4>
            <svg width="100%" height="400" viewBox="0 0 800 400">
              <rect x="50" y="80" width="200" height="120" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="8" />
              <text x="150" y="110" textAnchor="middle" className="text-sm font-bold fill-indigo-800">
                数据矩阵 X
              </text>
              <text x="150" y="135" textAnchor="middle" className="text-xs fill-slate-600">
                n × p
              </text>
              <text x="150" y="155" textAnchor="middle" className="text-xs fill-slate-600">
                (花萼: 长度、宽度)
              </text>

              <rect x="550" y="80" width="200" height="120" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="8" />
              <text x="650" y="110" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                数据矩阵 Y
              </text>
              <text x="650" y="135" textAnchor="middle" className="text-xs fill-slate-600">
                n × q
              </text>
              <text x="650" y="155" textAnchor="middle" className="text-xs fill-slate-600">
                (花瓣: 长度、宽度)
              </text>

              <motion.path
                d="M 150 210 L 150 250"
                stroke="#6366f1"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowBlue)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
              <motion.text
                x="170" y="230" className="text-xs fill-indigo-700 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                标准化
              </motion.text>

              <motion.path
                d="M 650 210 L 650 250"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowOrange)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
              <motion.text
                x="670" y="230" className="text-xs fill-amber-700 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                标准化
              </motion.text>

              <motion.rect
                x="70" y="260" width="160" height="80" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              />
              <text x="150" y="290" textAnchor="middle" className="text-sm font-bold fill-blue-800">
                投影 s₁ = Xu₁
              </text>
              <text x="150" y="310" textAnchor="middle" className="text-xs fill-slate-600">
                n × 1
              </text>
              <text x="150" y="328" textAnchor="middle" className="text-xs fill-blue-600">
                花萼综合得分
              </text>

              <motion.rect
                x="570" y="260" width="160" height="80" fill="#fed7aa" stroke="#f97316" strokeWidth="2" rx="8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              />
              <text x="650" y="290" textAnchor="middle" className="text-sm font-bold fill-orange-800">
                投影 t₁ = Yv₁
              </text>
              <text x="650" y="310" textAnchor="middle" className="text-xs fill-slate-600">
                n × 1
              </text>
              <text x="650" y="328" textAnchor="middle" className="text-xs fill-orange-600">
                花瓣综合得分
              </text>

              <motion.path
                d="M 240 300 Q 400 300 560 300"
                stroke="#10b981"
                strokeWidth="4"
                fill="none"
                strokeDasharray="8,4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
              />
              <motion.text
                x="400" y="285" textAnchor="middle" className="text-sm fill-green-700 font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                最大化 corr(s₁, t₁)
              </motion.text>

              <defs>
                <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#6366f1" />
                </marker>
                <marker id="arrowOrange" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
              <h5 className="font-semibold text-blue-800 mb-2">投影向量 u₁</h5>
              <p className="text-sm text-slate-700 mb-2">
                形状: p × 1
              </p>
              <p className="text-xs text-slate-600">
                决定如何将X的p个特征线性组合成一维s₁。寻找u₁使得s₁与t₁相关性最大。
              </p>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
              <h5 className="font-semibold text-orange-800 mb-2">投影向量 v₁</h5>
              <p className="text-sm text-slate-700 mb-2">
                形状: q × 1
              </p>
              <p className="text-xs text-slate-600">
                决定如何将Y的q个特征线性组合成一维t₁。与u₁共同优化，最大化相关性。
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'linear' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
            <h4 className="text-lg font-bold text-indigo-800 mb-4">线性组合视角</h4>
            
            <svg width="100%" height="450" viewBox="0 0 800 450">
              <text x="400" y="25" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                原始特征 → 线性组合 → 典型变量
              </text>

              <g>
                <rect x="50" y="50" width="140" height="160" fill="#f0f9ff" stroke="#0ea5e9" strokeWidth="2" rx="6" />
                <text x="120" y="75" textAnchor="middle" className="text-xs font-bold fill-sky-800">
                  X特征
                </text>
                {['x₁', 'x₂', '...', 'xₚ'].map((label, i) => (
                  <g key={i}>
                    <rect x="70" y={95 + i * 35} width="80" height="25" fill="white" stroke="#0ea5e9" strokeWidth="1" rx="3" />
                    <text x="110" y={112 + i * 35} textAnchor="middle" className="text-xs fill-slate-700">
                      {label}
                    </text>
                  </g>
                ))}
              </g>

              <motion.path
                d="M 195 130 L 260 130"
                stroke="#6366f1"
                strokeWidth="2"
                markerEnd="url(#arrow1)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3 }}
              />
              <text x="227" y="120" textAnchor="middle" className="text-xs fill-indigo-700">
                u₁
              </text>

              <motion.rect
                x="270" y="100" width="100" height="60" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              />
              <text x="320" y="125" textAnchor="middle" className="text-sm font-bold fill-indigo-800">
                s₁
              </text>
              <text x="320" y="145" textAnchor="middle" className="text-xs fill-slate-600">
                = Xu₁
              </text>

              <motion.path
                d="M 195 175 L 260 175"
                stroke="#8b5cf6"
                strokeWidth="2"
                markerEnd="url(#arrow2)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.6 }}
              />
              <text x="227" y="165" textAnchor="middle" className="text-xs fill-purple-700">
                u₂
              </text>

              <motion.rect
                x="270" y="165" width="100" height="60" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="2" rx="6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              />
              <text x="320" y="190" textAnchor="middle" className="text-sm font-bold fill-purple-800">
                s₂
              </text>
              <text x="320" y="210" textAnchor="middle" className="text-xs fill-slate-600">
                = Xu₂
              </text>

              <g transform="translate(430, 0)">
                <rect x="50" y="50" width="140" height="160" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" rx="6" />
                <text x="120" y="75" textAnchor="middle" className="text-xs font-bold fill-amber-800">
                  Y特征
                </text>
                {['y₁', 'y₂', '...', 'yq'].map((label, i) => (
                  <g key={i}>
                    <rect x="70" y={95 + i * 35} width="80" height="25" fill="white" stroke="#f59e0b" strokeWidth="1" rx="3" />
                    <text x="110" y={112 + i * 35} textAnchor="middle" className="text-xs fill-slate-700">
                      {label}
                    </text>
                  </g>
                ))}
              </g>

              <motion.path
                d="M 425 130 L 360 130"
                stroke="#f59e0b"
                strokeWidth="2"
                markerEnd="url(#arrow3)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.9 }}
              />
              <text x="393" y="120" textAnchor="middle" className="text-xs fill-amber-700">
                v₁
              </text>

              <motion.path
                d="M 425 175 L 360 175"
                stroke="#ea580c"
                strokeWidth="2"
                markerEnd="url(#arrow4)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2 }}
              />
              <text x="393" y="165" textAnchor="middle" className="text-xs fill-orange-700">
                v₂
              </text>

              <g transform="translate(0, 260)">
                <text x="400" y="20" textAnchor="middle" className="text-sm font-semibold fill-green-700">
                  典型相关系数
                </text>

                <rect x="260" y="35" width="120" height="45" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="6" />
                <text x="320" y="55" textAnchor="middle" className="text-xs fill-green-800">
                  max corr(s₁, t₁)
                </text>
                <text x="320" y="72" textAnchor="middle" className="text-lg font-bold fill-green-700">
                  ρ₁ ≈ 0.94
                </text>

                <rect x="260" y="90" width="120" height="45" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" rx="6" />
                <text x="320" y="110" textAnchor="middle" className="text-xs fill-green-800">
                  max corr(s₂, t₂)
                </text>
                <text x="320" y="127" textAnchor="middle" className="text-sm font-semibold fill-green-600">
                  ρ₂ ≈ 0.12
                </text>

                <text x="420" y="58" textAnchor="start" className="text-xs fill-slate-600">
                  第一对典型变量
                </text>
                <text x="420" y="113" textAnchor="start" className="text-xs fill-slate-600">
                  第二对典型变量
                </text>
              </g>

              <defs>
                {['#6366f1', '#8b5cf6', '#f59e0b', '#ea580c'].map((color, i) => (
                  <marker key={i} id={`arrow${i + 1}`} markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill={color} />
                  </marker>
                ))}
              </defs>
            </svg>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
            <p className="text-sm text-green-900">
              <strong>🎯 关键约束：</strong>
              第二对典型变量s₂和t₂与第一对不相关，即 uᵀ₁u₂ = 0, vᵀ₁v₂ = 0, uᵀ₁v₂ = 0, vᵀ₁u₂ = 0。
              最多可找到 min(p, q) 对典型变量。
            </p>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 核心思想：</strong>
          CCA不是简单地看X和Y各个特征的相关性，而是找到X的最佳线性组合和Y的最佳线性组合，
          使得这两个组合之间的相关性最大。这揭示了两组变量的"整体"关系，而非"个体"关系。
        </p>
      </div>
    </div>
  );
};

export default CCAIntroduction;
