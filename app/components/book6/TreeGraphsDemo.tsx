'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type TreeType = 'balanced' | 'binary' | 'star' | 'path';

export default function TreeGraphsDemo() {
  const [treeType, setTreeType] = useState<TreeType>('balanced');
  const [showGuide, setShowGuide] = useState(false);

  const renderTree = (type: TreeType) => {
    switch (type) {
      case 'balanced':
        return (
          <>
            {/* Root */}
            <circle cx={200} cy={80} r={8} fill="#3b82f6" />
            {/* Level 1 */}
            {[0, 1, 2].map(i => {
              const x = 100 + i * 100;
              return (
                <g key={`l1-${i}`}>
                  <line x1={200} y1={80} x2={x} y2={140} stroke="#3b82f6" strokeWidth={2} />
                  <circle cx={x} cy={140} r={8} fill="#3b82f6" />
                </g>
              );
            })}
            {/* Level 2 */}
            {[0, 1, 2].map(i =>
              [0, 1].map(j => {
                const x = 70 + i * 100 + j * 30;
                const parentX = 100 + i * 100;
                return (
                  <g key={`l2-${i}-${j}`}>
                    <line x1={parentX} y1={140} x2={x} y2={200} stroke="#3b82f6" strokeWidth={2} />
                    <circle cx={x} cy={200} r={6} fill="#3b82f6" />
                  </g>
                );
              })
            )}
          </>
        );
      case 'binary':
        return (
          <>
            <circle cx={200} cy={80} r={8} fill="#10b981" />
            <line x1={200} y1={80} x2={150} y2={140} stroke="#10b981" strokeWidth={2} />
            <line x1={200} y1={80} x2={250} y2={140} stroke="#10b981" strokeWidth={2} />
            <circle cx={150} cy={140} r={8} fill="#10b981" />
            <circle cx={250} cy={140} r={8} fill="#10b981" />
            
            <line x1={150} y1={140} x2={120} y2={200} stroke="#10b981" strokeWidth={2} />
            <line x1={150} y1={140} x2={180} y2={200} stroke="#10b981" strokeWidth={2} />
            <circle cx={120} cy={200} r={6} fill="#10b981" />
            <circle cx={180} cy={200} r={6} fill="#10b981" />
            
            <line x1={250} y1={140} x2={220} y2={200} stroke="#10b981" strokeWidth={2} />
            <line x1={250} y1={140} x2={280} y2={200} stroke="#10b981" strokeWidth={2} />
            <circle cx={220} cy={200} r={6} fill="#10b981" />
            <circle cx={280} cy={200} r={6} fill="#10b981" />

            <line x1={120} y1={200} x2={105} y2={260} stroke="#10b981" strokeWidth={2} />
            <line x1={120} y1={200} x2={135} y2={260} stroke="#10b981" strokeWidth={2} />
            <circle cx={105} cy={260} r={5} fill="#10b981" />
            <circle cx={135} cy={260} r={5} fill="#10b981" />
          </>
        );
      case 'star':
        return (
          <>
            <circle cx={200} cy={200} r={12} fill="#f59e0b" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
              const angle = (i / 8) * 2 * Math.PI;
              const x = 200 + 120 * Math.cos(angle);
              const y = 200 + 120 * Math.sin(angle);
              return (
                <g key={`star-${i}`}>
                  <line x1={200} y1={200} x2={x} y2={y} stroke="#f59e0b" strokeWidth={2} />
                  <circle cx={x} cy={y} r={6} fill="#f59e0b" />
                </g>
              );
            })}
          </>
        );
      case 'path':
        return (
          <>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => {
              if (i < 8) {
                return (
                  <line
                    key={`edge-${i}`}
                    x1={50 + i * 40}
                    y1={200}
                    x2={90 + i * 40}
                    y2={200}
                    stroke="#8b5cf6"
                    strokeWidth={2}
                  />
                );
              }
              return null;
            })}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <circle key={`node-${i}`} cx={50 + i * 40} cy={200} r={6} fill="#8b5cf6" />
            ))}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-teal-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          树
        </h3>
        <p className="text-green-100 text-sm">
          无环连通图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的树类型
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGuide(!showGuide)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            <span>💡</span>
            {showGuide ? '隐藏' : '引导'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-5 border-2 border-green-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🌳</span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">树的特性</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>无环：</strong>没有环路</li>
                    <li>• <strong>连通：</strong>任意两节点间有路径</li>
                    <li>• <strong>唯一路径：</strong>节点间路径唯一</li>
                    <li>• <strong>边数：</strong>n个节点有n-1条边</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {treeType === 'balanced' ? '平衡树' :
               treeType === 'binary' ? '二叉树' :
               treeType === 'star' ? '星图' : '路径图'}
            </h4>
            
            <svg width="400" height="350" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={treeType}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderTree(treeType)}
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-4">树类型</h4>

            <div className="space-y-3">
              {[
                { value: 'balanced', label: '🌲 平衡树', desc: 'balanced_tree()' },
                { value: 'binary', label: '🌿 二叉树', desc: 'binomial_tree()' },
                { value: 'star', label: '⭐ 星图', desc: 'star_graph()' },
                { value: 'path', label: '➡️ 路径图', desc: 'path_graph()' }
              ].map(tree => (
                <motion.button
                  key={tree.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setTreeType(tree.value as TreeType)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    treeType === tree.value
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-green-300'
                  }`}
                >
                  <div className="font-semibold">{tree.label}</div>
                  <div className={`text-xs mt-1 font-mono ${
                    treeType === tree.value ? 'text-green-100' : 'text-slate-500'
                  }`}>
                    nx.{tree.desc}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-lg p-4 border border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">树的应用</div>
              <div className="text-sm text-slate-700 space-y-2">
                {treeType === 'balanced' && (
                  <>
                    <div>• 数据库索引（B树）</div>
                    <div>• 搜索算法</div>
                  </>
                )}
                {treeType === 'binary' && (
                  <>
                    <div>• 二叉搜索树</div>
                    <div>• 决策树</div>
                  </>
                )}
                {treeType === 'star' && (
                  <>
                    <div>• 中心化网络</div>
                    <div>• 服务器-客户端</div>
                  </>
                )}
                {treeType === 'path' && (
                  <>
                    <div>• 链表结构</div>
                    <div>• 序列数据</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🌳 生命之树</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>物种分类：</strong>地球生物分类树</div>
              <div>• <strong>层次结构：</strong>域→界→门→纲→目→科→属→种</div>
              <div>• <strong>进化关系：</strong>亲缘关系可视化</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">💻 NetworkX函数</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono">
              <div className="bg-white rounded p-2 border">nx.balanced_tree(2, 3)</div>
              <div className="bg-white rounded p-2 border">nx.binomial_tree(4)</div>
              <div className="bg-white rounded p-2 border">nx.star_graph(8)</div>
              <div className="bg-white rounded p-2 border">nx.path_graph(9)</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📊 树的性质</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• n个节点，n-1条边</div>
              <div>• 删除任意边变为不连通</div>
              <div>• 增加任意边产生环</div>
              <div>• 节点间路径唯一</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
