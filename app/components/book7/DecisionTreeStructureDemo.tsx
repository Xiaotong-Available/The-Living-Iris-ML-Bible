'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DecisionTreeStructureDemo: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showLabels, setShowLabels] = useState(true);

  const treeSteps = [
    { name: '完整树结构', desc: '展示根节点、内部节点、叶节点' },
    { name: '深度标注', desc: '展示二叉树的3层深度' },
    { name: '节点类型', desc: '区分根节点、内部节点、叶节点' },
    { name: '二叉分支', desc: '左子树和右子树的划分' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🌳</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">决策树结构</h3>
            <p className="text-slate-500">Tree Structure • 图1 • 根节点 → 内部节点 → 叶节点</p>
          </div>
        </div>
      </div>

      {/* 步骤选择 */}
      <div className="mb-6">
        <div className="flex gap-2 flex-wrap">
          {treeSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentStep === idx
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {step.name}
            </button>
          ))}
        </div>
        <div className="mt-2 text-sm text-slate-600">
          {treeSteps[currentStep].desc}
        </div>
      </div>

      {/* 树形可视化 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 mb-6">
        <svg width="100%" height="400" viewBox="0 0 800 400" className="mx-auto">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
          </defs>

          {/* 边 - 左子树 */}
          <motion.line
            x1="400" y1="80" x2="250" y2="180"
            stroke="#64748b"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            markerEnd="url(#arrowhead)"
          />
          <motion.line
            x1="250" y1="200" x2="150" y2="300"
            stroke="#64748b"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            markerEnd="url(#arrowhead)"
          />
          <motion.line
            x1="250" y1="200" x2="350" y2="300"
            stroke="#64748b"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            markerEnd="url(#arrowhead)"
          />

          {/* 边 - 右子树 */}
          <motion.line
            x1="400" y1="80" x2="550" y2="180"
            stroke="#64748b"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            markerEnd="url(#arrowhead)"
          />
          <motion.line
            x1="550" y1="200" x2="500" y2="300"
            stroke="#64748b"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            markerEnd="url(#arrowhead)"
          />

          {/* 根节点 */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <circle
              cx="400" cy="60"
              r="40"
              fill={currentStep === 2 ? '#10b981' : '#60a5fa'}
              stroke="#1e40af"
              strokeWidth="3"
            />
            <text x="400" y="68" textAnchor="middle" className="text-white font-bold text-lg fill-white">
              Root
            </text>
            {showLabels && currentStep === 2 && (
              <text x="400" y="-10" textAnchor="middle" className="text-sm font-semibold fill-green-700">
                根节点
              </text>
            )}
          </motion.g>

          {/* 内部节点 - 左 */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <circle
              cx="250" cy="190"
              r="35"
              fill={currentStep === 2 ? '#f59e0b' : '#60a5fa'}
              stroke="#1e40af"
              strokeWidth="3"
            />
            <text x="250" y="198" textAnchor="middle" className="text-white font-bold fill-white">
              Node
            </text>
            {showLabels && currentStep === 2 && (
              <text x="250" y="250" textAnchor="middle" className="text-sm font-semibold fill-amber-700">
                内部节点
              </text>
            )}
          </motion.g>

          {/* 内部节点 - 右 */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <circle
              cx="550" cy="190"
              r="35"
              fill={currentStep === 2 ? '#f59e0b' : '#60a5fa'}
              stroke="#1e40af"
              strokeWidth="3"
            />
            <text x="550" y="198" textAnchor="middle" className="text-white font-bold fill-white">
              Node
            </text>
          </motion.g>

          {/* 叶节点 */}
          {[
            { x: 150, y: 320, label: 'Leaf 1' },
            { x: 350, y: 320, label: 'Leaf 2' },
            { x: 500, y: 320, label: 'Leaf 3' }
          ].map((leaf, idx) => (
            <motion.g
              key={idx}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 + idx * 0.1 }}
            >
              <rect
                x={leaf.x - 35}
                y={leaf.y - 20}
                width="70"
                height="40"
                rx="8"
                fill={currentStep === 2 ? '#ec4899' : '#93c5fd'}
                stroke="#1e40af"
                strokeWidth="3"
              />
              <text x={leaf.x} y={leaf.y + 5} textAnchor="middle" className="text-white font-bold text-sm fill-white">
                {leaf.label}
              </text>
              {showLabels && currentStep === 2 && idx === 0 && (
                <text x={leaf.x} y={leaf.y + 50} textAnchor="middle" className="text-sm font-semibold fill-pink-700">
                  叶节点
                </text>
              )}
            </motion.g>
          ))}

          {/* 深度标注 */}
          <AnimatePresence>
            {currentStep === 1 && (
              <motion.g
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <line x1="50" y1="60" x2="50" y2="120" stroke="#ef4444" strokeWidth="3" />
                <text x="20" y="95" className="text-sm font-bold fill-red-600">深度=1</text>
                
                <line x1="50" y1="190" x2="50" y2="250" stroke="#f59e0b" strokeWidth="3" />
                <text x="20" y="225" className="text-sm font-bold fill-amber-600">深度=2</text>
                
                <line x1="50" y1="320" x2="50" y2="360" stroke="#10b981" strokeWidth="3" />
                <text x="20" y="345" className="text-sm font-bold fill-green-600">深度=3</text>
              </motion.g>
            )}
          </AnimatePresence>

          {/* 左/右子树标注 */}
          <AnimatePresence>
            {currentStep === 3 && (
              <>
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <rect x="100" y="140" width="200" height="200" rx="12" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="8 4" />
                  <text x="200" y="130" textAnchor="middle" className="text-lg font-bold fill-blue-600">
                    左子树 (Left Branch)
                  </text>
                </motion.g>
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <rect x="450" y="140" width="150" height="200" rx="12" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="8 4" />
                  <text x="525" y="130" textAnchor="middle" className="text-lg font-bold fill-purple-600">
                    右子树 (Right Branch)
                  </text>
                </motion.g>
              </>
            )}
          </AnimatePresence>
        </svg>
      </div>

      {/* 控制选项 */}
      <div className="mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showLabels}
            onChange={(e) => setShowLabels(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示标签说明</span>
        </label>
      </div>

      {/* 概念说明 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
          <div className="font-bold text-green-900 mb-2">🎯 根节点 (Root Node)</div>
          <div className="text-sm text-green-800">
            决策树的起点，包含所有样本数据。从这里开始进行第一次划分。
          </div>
        </div>
        <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-500">
          <div className="font-bold text-amber-900 mb-2">🔀 内部节点 (Internal Node)</div>
          <div className="text-sm text-amber-800">
            中间决策节点，根据特征阈值将数据划分为左右子树。也称母节点 (Parent Node)。
          </div>
        </div>
        <div className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-500">
          <div className="font-bold text-pink-900 mb-2">🍃 叶节点 (Leaf Node)</div>
          <div className="text-sm text-pink-800">
            终端节点，不再划分，直接给出分类预测结果。也称子节点 (Child Node)。
          </div>
        </div>
      </div>

      {/* 关键概念 */}
      <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="font-bold text-blue-900 mb-3">📊 决策树关键概念</div>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-900">
          <div>
            <strong>• 二叉分割 (Binary Split)：</strong>每个节点根据某个特征的阈值划分为左右两个子集
          </div>
          <div>
            <strong>• 深度 (Depth)：</strong>从根节点到叶节点的层数，图中深度为3
          </div>
          <div>
            <strong>• 最大叶节点数 (Max Leaf Nodes)：</strong>控制树的大小，图中有4个叶节点
          </div>
          <div>
            <strong>• 剪枝 (Pruning)：</strong>通过限制叶节点数或深度来避免过拟合
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionTreeStructureDemo;
