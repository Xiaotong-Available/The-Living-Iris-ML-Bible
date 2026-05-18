'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type EdgeMode = 'basic' | 'weight' | 'selective' | 'weighted';

export default function EdgeStylingDemo() {
  const [edgeMode, setEdgeMode] = useState<EdgeMode>('basic');
  const [threshold, setThreshold] = useState(0.5);
  const [showGuide, setShowGuide] = useState(false);

  const nodes = useMemo(() => [
    { id: 'a', x: 150, y: 100 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 200, y: 250 },
    { id: 'd', x: 300, y: 250 },
    { id: 'e', x: 250, y: 100 },
    { id: 'f', x: 350, y: 100 }
  ], []);

  const edges = useMemo(() => [
    { from: 'a', to: 'b', weight: 0.6 },
    { from: 'a', to: 'c', weight: 0.2 },
    { from: 'c', to: 'd', weight: 0.1 },
    { from: 'c', to: 'e', weight: 0.7 },
    { from: 'c', to: 'f', weight: 0.9 },
    { from: 'a', to: 'd', weight: 0.3 },
    { from: 'e', to: 'f', weight: 0.4 }
  ], []);

  const getEdgeColor = (weight: number) => {
    if (edgeMode === 'basic') return '#94a3b8';
    if (edgeMode === 'weight') return weight > 0.5 ? '#ef4444' : '#3b82f6';
    if (edgeMode === 'weighted') {
      const hue = (1 - weight) * 240;
      return `hsl(${hue}, 70%, 60%)`;
    }
    return '#94a3b8';
  };

  const getEdgeWidth = (weight: number) => {
    if (edgeMode === 'weight' || edgeMode === 'weighted') {
      return weight * 4 + 1;
    }
    return 2;
  };

  const getEdgeStyle = (weight: number) => {
    if (edgeMode === 'weight' && weight <= 0.5) {
      return 'dashed';
    }
    return 'solid';
  };

  const shouldShowEdge = (weight: number) => {
    if (edgeMode === 'selective') {
      return weight <= threshold;
    }
    return true;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          边装饰
        </h3>
        <p className="text-green-100 text-sm">
          颜色、线宽、线型、选择性绘制
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的边装饰方案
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
              className="mb-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ pathLength: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ━
                </motion.span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">边装饰的作用</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>线宽：</strong>表示边的权重或强度</li>
                    <li>• <strong>颜色：</strong>区分不同类型或权重的边</li>
                    <li>• <strong>线型：</strong>虚线表示弱连接，实线表示强连接</li>
                    <li>• <strong>选择性绘制：</strong>过滤噪声边，突出重要连接</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {edgeMode === 'basic' ? '基础模式' :
               edgeMode === 'weight' ? '按权重分组' :
               edgeMode === 'selective' ? '选择性绘制' : '图7(b)：权重颜色映射'}
            </h4>
            
            <svg width="400" height="350" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence>
                {edges.map((edge, idx) => {
                  if (!shouldShowEdge(edge.weight)) return null;
                  
                  const fromNode = nodes.find(n => n.id === edge.from)!;
                  const toNode = nodes.find(n => n.id === edge.to)!;
                  
                  const color = getEdgeColor(edge.weight);
                  const width = getEdgeWidth(edge.weight);
                  const style = getEdgeStyle(edge.weight);

                  return (
                    <motion.line
                      key={`${edgeMode}-edge-${edge.from}-${edge.to}`}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={color}
                      strokeWidth={width}
                      strokeDasharray={style === 'dashed' ? '5,5' : '0'}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                    />
                  );
                })}
              </AnimatePresence>

              {nodes.map((node, idx) => (
                <motion.g
                  key={node.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.05, type: 'spring' }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={20}
                    fill="#e0f2fe"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    className="text-base font-bold fill-blue-700"
                  >
                    {node.id}
                  </text>
                </motion.g>
              ))}
            </svg>

            {edgeMode === 'weighted' && (
              <div className="mt-4">
                <div className="text-xs text-center text-slate-600 mb-2">权重颜色映射</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">低</span>
                  <div className="flex-1 h-4 rounded-full" style={{
                    background: 'linear-gradient(to right, hsl(240, 70%, 60%), hsl(180, 70%, 60%), hsl(120, 70%, 60%), hsl(60, 70%, 60%), hsl(0, 70%, 60%))'
                  }}></div>
                  <span className="text-xs text-slate-500">高</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-4">边装饰模式</h4>

            <div className="space-y-3 mb-6">
              {[
                { value: 'basic', label: '📏 基础', desc: '图7(a)：统一颜色和线宽' },
                { value: 'weighted', label: '🌈 图7(b)', desc: '颜色和线宽映射权重' },
                { value: 'weight', label: '⚖️ 权重分组', desc: '>0.5实线，≤0.5虚线' },
                { value: 'selective', label: '🔍 选择性绘制', desc: '过滤高权重边' }
              ].map(mode => (
                <motion.button
                  key={mode.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setEdgeMode(mode.value as EdgeMode)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    edgeMode === mode.value
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-green-300'
                  }`}
                >
                  <div className="font-semibold">{mode.label}</div>
                  <div className={`text-xs mt-1 ${
                    edgeMode === mode.value ? 'text-green-100' : 'text-slate-500'
                  }`}>
                    {mode.desc}
                  </div>
                </motion.button>
              ))}
            </div>

            {edgeMode === 'selective' && (
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <label className="text-sm font-semibold text-green-700 mb-2 block">
                  权重阈值: {threshold.toFixed(2)}
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={threshold}
                  onChange={(e) => setThreshold(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-slate-500 mt-2">
                  只显示权重 ≤ {threshold.toFixed(2)} 的边
                </div>
              </div>
            )}

            <div className="mt-4 bg-white rounded-lg p-4 border border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">边的统计</div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">总边数：</span>
                  <span className="font-bold text-green-700">{edges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">显示边数：</span>
                  <span className="font-bold text-green-700">
                    {edges.filter(e => shouldShowEdge(e.weight)).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX 参数</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-blue-200">
                <div className="font-mono text-xs">edge_color='#666'</div>
                <div className="text-slate-500 mt-1">边颜色</div>
              </div>
              <div className="bg-white rounded p-2 border border-cyan-200">
                <div className="font-mono text-xs">width=2</div>
                <div className="text-slate-500 mt-1">边线宽</div>
              </div>
              <div className="bg-white rounded p-2 border border-teal-200">
                <div className="font-mono text-xs">style='dashed'</div>
                <div className="text-slate-500 mt-1">边线型（solid, dashed, dotted）</div>
              </div>
              <div className="bg-white rounded p-2 border border-blue-200">
                <div className="font-mono text-xs">edge_cmap=plt.cm.RdYlBu_r</div>
                <div className="text-slate-500 mt-1">边颜色映射</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔍 选择性绘制</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-purple-200">
                <div className="font-semibold mb-1">列表生成式过滤：</div>
                <div className="font-mono text-xs">
                  edge_kept = [(u, v) for (u, v, d) in G.edges(data=True) if d["weight"] &lt;= 0.5]
                </div>
              </div>
              <div className="bg-white rounded p-2 border border-pink-200">
                <div className="font-semibold mb-1">指定边列表：</div>
                <div className="font-mono text-xs">
                  nx.draw_networkx(G, edgelist=edge_kept)
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>社交网络：</strong>线宽表示互动频率</div>
              <div>• <strong>交通网络：</strong>颜色表示拥堵程度</div>
              <div>• <strong>知识图谱：</strong>虚线表示弱关联</div>
              <div>• <strong>推荐系统：</strong>过滤低权重边减少噪声</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">边装饰最佳实践</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>避免过载：</strong>不要同时使用颜色、线宽、线型表示同一属性</div>
                <div>• <strong>对比度：</strong>确保边和背景有足够对比度</div>
                <div>• <strong>权重映射：</strong>高权重边应更粗或更亮</div>
                <div>• <strong>过滤策略：</strong>根据具体任务选择合适的阈值</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
