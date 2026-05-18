'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ConceptType = 'walk' | 'trail' | 'path' | 'circuit' | 'cycle';

export default function PathConceptsDemo() {
  const [concept, setConcept] = useState<ConceptType>('path');
  const [showGuide, setShowGuide] = useState(false);

  const concepts = {
    walk: {
      name: '通道 Walk',
      path: ['a', 'b', 'c', 'a', 'c', 'd'],
      edges: [[0,1], [1,2], [2,0], [0,2], [2,3]],
      allowDupNode: true,
      allowDupEdge: true,
      closed: false
    },
    trail: {
      name: '迹 Trail',
      path: ['a', 'b', 'd', 'a', 'c'],
      edges: [[0,1], [1,3], [3,0], [0,2]],
      allowDupNode: true,
      allowDupEdge: false,
      closed: false
    },
    path: {
      name: '路径 Path',
      path: ['a', 'b', 'c', 'd'],
      edges: [[0,1], [1,2], [2,3]],
      allowDupNode: false,
      allowDupEdge: false,
      closed: false
    },
    circuit: {
      name: '回路 Circuit',
      path: ['a', 'd', 'c', 'a', 'b', 'a'],
      edges: [[0,3], [3,2], [2,0], [0,1], [1,0]],
      allowDupNode: true,
      allowDupEdge: false,
      closed: true
    },
    cycle: {
      name: '环 Cycle',
      path: ['a', 'd', 'c', 'b', 'a'],
      edges: [[0,3], [3,2], [2,1], [1,0]],
      allowDupNode: false,
      allowDupEdge: false,
      closed: true
    }
  };

  const nodePositions = {
    a: { x: 100, y: 100 },
    b: { x: 300, y: 100 },
    c: { x: 300, y: 250 },
    d: { x: 100, y: 250 }
  };

  const currentConcept = concepts[concept];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          通道、迹、路径、回路、环
        </h3>
        <p className="text-blue-100 text-sm">
          理解图中的基本概念
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同概念查看区别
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
              className="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🛤️</span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">概念区别</h4>
                  <p className="text-sm text-blue-700">
                    这些概念的区别主要在于：<strong>是否允许重复节点</strong>、
                    <strong>是否允许重复边</strong>、<strong>首尾是否闭合</strong>。
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {currentConcept.name}
            </h4>
            
            <svg width="400" height="350" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={concept}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Base graph edges */}
                  <line x1={100} y1={100} x2={300} y2={100} stroke="#e2e8f0" strokeWidth={2} />
                  <line x1={300} y1={100} x2={300} y2={250} stroke="#e2e8f0" strokeWidth={2} />
                  <line x1={300} y1={250} x2={100} y2={250} stroke="#e2e8f0" strokeWidth={2} />
                  <line x1={100} y1={250} x2={100} y2={100} stroke="#e2e8f0" strokeWidth={2} />
                  <line x1={100} y1={100} x2={300} y2={250} stroke="#e2e8f0" strokeWidth={2} />

                  {/* Highlight path edges */}
                  {currentConcept.edges.map((edge, idx) => {
                    const fromIdx = edge[0];
                    const toIdx = edge[1];
                    const fromNode = currentConcept.path[fromIdx];
                    const toNode = currentConcept.path[toIdx];
                    const from = nodePositions[fromNode as keyof typeof nodePositions];
                    const to = nodePositions[toNode as keyof typeof nodePositions];
                    
                    return (
                      <line
                        key={`edge-${idx}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="#3b82f6"
                        strokeWidth={4}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {Object.entries(nodePositions).map(([label, pos]) => (
                    <g key={label}>
                      <circle cx={pos.x} cy={pos.y} r={20} fill="white" stroke="#3b82f6" strokeWidth={2} />
                      <text
                        x={pos.x}
                        y={pos.y + 5}
                        textAnchor="middle"
                        className="text-lg font-bold fill-blue-700"
                      >
                        {label}
                      </text>
                    </g>
                  ))}

                  {/* Path sequence */}
                  <text x="200" y="330" textAnchor="middle" className="text-sm font-mono fill-blue-700">
                    {currentConcept.path.join(' → ')}
                  </text>
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-4">概念选择</h4>

            <div className="space-y-3">
              {[
                { value: 'walk', label: '🚶 通道 Walk', desc: '可重复节点和边' },
                { value: 'trail', label: '🛤️ 迹 Trail', desc: '不重复边，可重复节点' },
                { value: 'path', label: '➡️ 路径 Path', desc: '不重复节点和边' },
                { value: 'circuit', label: '🔄 回路 Circuit', desc: '闭合，不重复边' },
                { value: 'cycle', label: '🔁 环 Cycle', desc: '闭合，不重复节点和边' }
              ].map(item => (
                <motion.button
                  key={item.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setConcept(item.value as ConceptType)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    concept === item.value
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold">{item.label}</div>
                  <div className={`text-xs mt-1 ${
                    concept === item.value ? 'text-blue-100' : 'text-slate-500'
                  }`}>
                    {item.desc}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-lg p-4 border border-blue-200">
              <div className="text-sm font-semibold text-blue-700 mb-3">特征对比</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">重复节点：</span>
                  <span className={`font-bold ${currentConcept.allowDupNode ? 'text-orange-600' : 'text-green-600'}`}>
                    {currentConcept.allowDupNode ? '✓ 允许' : '✗ 不允许'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">重复边：</span>
                  <span className={`font-bold ${currentConcept.allowDupEdge ? 'text-orange-600' : 'text-green-600'}`}>
                    {currentConcept.allowDupEdge ? '✓ 允许' : '✗ 不允许'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">首尾闭合：</span>
                  <span className={`font-bold ${currentConcept.closed ? 'text-blue-600' : 'text-slate-600'}`}>
                    {currentConcept.closed ? '✓ 是' : '✗ 否'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 层次关系</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>通道</strong>最宽松</div>
              <div>• <strong>迹</strong>限制边不重复</div>
              <div>• <strong>路径</strong>最严格（节点边都不重复）</div>
              <div>• <strong>回路</strong>是闭合的迹</div>
              <div>• <strong>环</strong>是不重复节点的回路</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 实际应用</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>路径：</strong>寻路算法</div>
              <div>• <strong>环：</strong>检测循环依赖</div>
              <div>• <strong>回路：</strong>电路分析</div>
              <div>• <strong>迹：</strong>一笔画问题</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📝 英文术语</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono">
              <div className="bg-white rounded p-2">Walk - 通道</div>
              <div className="bg-white rounded p-2">Trail - 迹</div>
              <div className="bg-white rounded p-2">Path - 路径</div>
              <div className="bg-white rounded p-2">Circuit - 回路</div>
              <div className="bg-white rounded p-2">Cycle - 环</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
