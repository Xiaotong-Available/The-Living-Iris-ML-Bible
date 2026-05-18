'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CreationType = 'list' | 'dataframe' | 'matrix';

export default function GraphCreationDemo() {
  const [creationType, setCreationType] = useState<CreationType>('list');
  const [isDirected, setIsDirected] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  const nodes = [
    { id: 'a', x: 100, y: 100 },
    { id: 'b', x: 100, y: 300 },
    { id: 'c', x: 300, y: 300 },
    { id: 'd', x: 300, y: 100 }
  ];

  const edges = [
    { from: 'b', to: 'a' },
    { from: 'b', to: 'd' },
    { from: 'd', to: 'c' },
    { from: 'c', to: 'b' },
    { from: 'a', to: 'c' }
  ];

  const renderArrow = (edge: typeof edges[0]) => {
    const fromNode = nodes.find(n => n.id === edge.from)!;
    const toNode = nodes.find(n => n.id === edge.to)!;

    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;
    const angle = Math.atan2(dy, dx);

    const arrowSize = 12;
    const nodeRadius = 25;
    
    const startX = fromNode.x + Math.cos(angle) * nodeRadius;
    const startY = fromNode.y + Math.sin(angle) * nodeRadius;
    const endX = toNode.x - Math.cos(angle) * nodeRadius;
    const endY = toNode.y - Math.sin(angle) * nodeRadius;

    const arrowPoints = `
      ${endX},${endY}
      ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
      ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
    `;

    return (
      <g key={`${edge.from}-${edge.to}`}>
        <line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke="#3b82f6"
          strokeWidth={2}
        />
        {isDirected && <polygon points={arrowPoints} fill="#3b82f6" />}
      </g>
    );
  };

  const listCode = `import networkx as nx

# 创建边列表
edgelist = [('b', 'a'),
            ('b', 'd'),
            ('d', 'c'),
            ('c', 'b'),
            ('a', 'c')]

# 创建${isDirected ? '有向图' : '无向图'}
G = nx.from_edgelist(
    edgelist,
    create_using=nx.${isDirected ? 'DiGraph' : 'Graph'}()
)`;

  const dataframeCode = `import pandas as pd
import networkx as nx

# 创建数据帧
df = pd.DataFrame({
    'source': ['b','b','d','c','a'],
    'target': ['a','d','c','b','c'],
    'weight': [1, 2, 3, 4, 5]
})

# 创建${isDirected ? '有向图' : '无向图'}
G = nx.from_pandas_edgelist(
    df,
    source='source',
    target='target',
    edge_attr=['weight'],
    create_using=nx.${isDirected ? 'DiGraph' : 'Graph'}()
)`;

  const matrixCode = `import numpy as np
import networkx as nx

# 邻接矩阵
matrix = np.array([
    [0, 0, 1, 0],  # a
    [1, 0, 0, 1],  # b
    [0, 1, 0, 0],  # c
    [0, 0, 1, 0]   # d
])

# 创建${isDirected ? '有向图' : '无向图'}
G = nx.from_numpy_array(
    matrix,
    create_using=nx.${isDirected ? 'DiGraph' : 'Graph'}
)

# 修改节点标签
mapping = {0:'a', 1:'b', 2:'c', 3:'d'}
G = nx.relabel_nodes(G, mapping)`;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          NetworkX 创建图的方法
        </h3>
        <p className="text-cyan-100 text-sm">
          列表、数据帧、NumPy数组三种方式
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCreationType('list')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                creationType === 'list'
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              📋 列表
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCreationType('dataframe')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                creationType === 'dataframe'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              📊 数据帧
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCreationType('matrix')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                creationType === 'matrix'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              🔢 邻接矩阵
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDirected(!isDirected)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                isDirected
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-500 text-white'
              }`}
            >
              {isDirected ? '➡️ 有向图' : '⚪ 无向图'}
            </motion.button>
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
              className="mb-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  🔄
                </motion.span>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-2">创建图的灵活性</h4>
                  <ul className="text-sm text-cyan-700 space-y-1">
                    <li>• <strong>列表：</strong>最简单，直接列出所有边</li>
                    <li>• <strong>数据帧：</strong>可附加边的属性（权重等）</li>
                    <li>• <strong>邻接矩阵：</strong>数学表示，矩阵就是图</li>
                    <li>• <strong>通用：</strong>所有方法都支持有向图和无向图</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {isDirected ? '有向图' : '无向图'}可视化
            </h4>
            <svg width="400" height="400" className="mx-auto">
              {edges.map(edge => renderArrow(edge))}

              {nodes.map((node) => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={25}
                    fill="#e0f2fe"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-lg font-bold fill-blue-700"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">
              {creationType === 'list' ? '列表方法' : creationType === 'dataframe' ? '数据帧方法' : '邻接矩阵方法'}
            </h4>

            <AnimatePresence mode="wait">
              <motion.div
                key={creationType + isDirected}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-slate-900 rounded-lg p-4 overflow-x-auto"
              >
                <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
                  {creationType === 'list' ? listCode : creationType === 'dataframe' ? dataframeCode : matrixCode}
                </pre>
              </motion.div>
            </AnimatePresence>

            {creationType === 'matrix' && (
              <div className="mt-4 bg-white rounded-lg p-4 border border-orange-200">
                <div className="text-sm font-semibold text-orange-800 mb-2">邻接矩阵</div>
                <div className="overflow-x-auto">
                  <table className="text-xs border-collapse">
                    <thead>
                      <tr>
                        <th className="border border-slate-300 px-2 py-1"></th>
                        {nodes.map(n => (
                          <th key={n.id} className="border border-slate-300 px-2 py-1 font-bold">{n.id}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {nodes.map((row, i) => (
                        <tr key={row.id}>
                          <td className="border border-slate-300 px-2 py-1 font-bold">{row.id}</td>
                          {nodes.map((col, j) => {
                            const hasEdge = edges.some(e => e.from === row.id && e.to === col.id);
                            return (
                              <td 
                                key={col.id} 
                                className={`border border-slate-300 px-2 py-1 text-center ${
                                  hasEdge ? 'bg-blue-100 font-bold' : ''
                                }`}
                              >
                                {hasEdge ? '1' : '0'}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  {isDirected ? '非对称矩阵（有向图）' : '对称矩阵（无向图）'}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📋 列表方法</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-purple-200">
                <div className="font-semibold mb-1">优点：</div>
                <div>• 最简单直观</div>
                <div>• 直接列出所有边</div>
                <div>• 适合小规模图</div>
              </div>
              <div className="bg-white rounded p-3 border border-purple-200">
                <div className="font-semibold mb-1">函数：</div>
                <div className="font-mono text-xs">nx.from_edgelist()</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 数据帧方法</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold mb-1">优点：</div>
                <div>• 可附加边属性</div>
                <div>• 支持权重、标签</div>
                <div>• 适合数据分析</div>
              </div>
              <div className="bg-white rounded p-3 border border-green-200">
                <div className="font-semibold mb-1">函数：</div>
                <div className="font-mono text-xs">nx.from_pandas_edgelist()</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔢 邻接矩阵方法</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-orange-200">
                <div className="font-semibold mb-1">优点：</div>
                <div>• 数学表示</div>
                <div>• 矩阵运算</div>
                <div>• 线性代数分析</div>
              </div>
              <div className="bg-white rounded p-3 border border-orange-200">
                <div className="font-semibold mb-1">函数：</div>
                <div className="font-mono text-xs">nx.from_numpy_array()</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-4">🔗 图就是矩阵，矩阵就是图</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700">
            <div>
              <div className="font-semibold text-blue-700 mb-2">邻接矩阵特性：</div>
              <ul className="space-y-1 text-xs">
                <li>• 行和列：代表节点</li>
                <li>• 元素值：1表示有边，0表示无边</li>
                <li>• 有权图：元素值为权重</li>
                <li>• 无向图：对称矩阵</li>
                <li>• 有向图：非对称矩阵</li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-cyan-700 mb-2">矩阵运算：</div>
              <ul className="space-y-1 text-xs">
                <li>• A²：长度为2的路径数</li>
                <li>• A<sup>n</sup>：长度为n的路径数</li>
                <li>• 特征值：图的谱分析</li>
                <li>• 特征向量：中心性度量</li>
                <li>• 拉普拉斯矩阵：图聚类</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">创建图的最佳实践</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>小规模图：</strong>使用列表方法，简单直观</div>
                <div>• <strong>数据分析：</strong>使用数据帧方法，方便处理属性</div>
                <div>• <strong>数学计算：</strong>使用邻接矩阵，支持矩阵运算</div>
                <div>• <strong>转换：</strong>这三种表示可以互相转换</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
