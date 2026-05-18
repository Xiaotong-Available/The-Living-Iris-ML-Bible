'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type LayoutType = 'spring' | 'circular' | 'random' | 'star' | 'custom';

export default function LayoutExplorer() {
  const [layoutType, setLayoutType] = useState<LayoutType>('spring');
  const [nodeCount, setNodeCount] = useState(20);
  const [showGuide, setShowGuide] = useState(false);

  const generateSpringLayout = (nodes: number[]) => {
    const positions: { [key: number]: { x: number; y: number } } = {};
    const centerX = 200;
    const centerY = 200;
    const radius = 150;
    
    nodes.forEach((id, idx) => {
      const angle = (idx / nodes.length) * 2 * Math.PI + Math.sin(idx) * 0.5;
      const r = radius * (0.3 + Math.random() * 0.7);
      positions[id] = {
        x: centerX + r * Math.cos(angle),
        y: centerY + r * Math.sin(angle)
      };
    });
    return positions;
  };

  const generateCircularLayout = (nodes: number[]) => {
    const positions: { [key: number]: { x: number; y: number } } = {};
    const centerX = 200;
    const centerY = 200;
    const radius = 150;
    
    nodes.forEach((id, idx) => {
      const angle = (idx / nodes.length) * 2 * Math.PI;
      positions[id] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      };
    });
    return positions;
  };

  const generateRandomLayout = (nodes: number[]) => {
    const positions: { [key: number]: { x: number; y: number } } = {};
    nodes.forEach(id => {
      positions[id] = {
        x: 50 + Math.random() * 300,
        y: 50 + Math.random() * 300
      };
    });
    return positions;
  };

  const generateStarLayout = (nodes: number[]) => {
    const positions: { [key: number]: { x: number; y: number } } = {};
    const centerX = 200;
    const centerY = 200;
    
    positions[0] = { x: centerX, y: centerY };
    
    const radius = 150;
    nodes.slice(1).forEach((id, idx) => {
      const angle = (idx / (nodes.length - 1)) * 2 * Math.PI;
      positions[id] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      };
    });
    return positions;
  };

  const generateCustomLayout = (nodes: number[]) => {
    const positions: { [key: number]: { x: number; y: number } } = {};
    const centerX = 200;
    const centerY = 200;
    
    if (nodes.length > 0) positions[5] = { x: centerX, y: centerY };
    
    const radius = 150;
    const others = nodes.filter(id => id !== 5);
    others.forEach((id, idx) => {
      const angle = (idx / others.length) * 2 * Math.PI;
      positions[id] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      };
    });
    return positions;
  };

  const nodes = useMemo(() => Array.from({ length: nodeCount }, (_, i) => i), [nodeCount]);
  
  const edges = useMemo(() => {
    const edgeList: Array<[number, number]> = [];
    if (layoutType === 'star') {
      nodes.slice(1).forEach(id => edgeList.push([0, id]));
    } else {
      nodes.forEach((id, idx) => {
        if (idx < nodes.length - 1) edgeList.push([id, nodes[idx + 1]]);
        if (idx > 0 && Math.random() > 0.7) edgeList.push([id, nodes[Math.floor(Math.random() * idx)]]);
      });
    }
    return edgeList;
  }, [nodes, layoutType]);

  const positions = useMemo(() => {
    switch (layoutType) {
      case 'spring': return generateSpringLayout(nodes);
      case 'circular': return generateCircularLayout(nodes);
      case 'random': return generateRandomLayout(nodes);
      case 'star': return generateStarLayout(nodes);
      case 'custom': return generateCustomLayout(nodes);
      default: return generateSpringLayout(nodes);
    }
  }, [nodes, layoutType]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          节点位置布局算法
        </h3>
        <p className="text-blue-100 text-sm">
          不同布局算法的效果对比
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择布局算法，调整节点数量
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
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  🎯
                </motion.span>
                <div>
                  <h4 className="font-bold text-blue-800 mb-2">布局算法的重要性</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>弹簧布局：</strong>模拟节点间的弹簧力和斥力</li>
                    <li>• <strong>圆周布局：</strong>节点均匀分布在圆周上</li>
                    <li>• <strong>随机布局：</strong>节点随机分布</li>
                    <li>• <strong>星型布局：</strong>中心节点连接所有其他节点</li>
                    <li>• <strong>自定义布局：</strong>手动调整特定节点位置</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {layoutType === 'spring' ? '弹簧布局' :
               layoutType === 'circular' ? '圆周布局' :
               layoutType === 'random' ? '随机布局' :
               layoutType === 'star' ? '星型布局' : '自定义布局'}
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                {edges.map(([from, to], idx) => {
                  const fromPos = positions[from];
                  const toPos = positions[to];
                  if (!fromPos || !toPos) return null;
                  
                  return (
                    <motion.line
                      key={`${layoutType}-${from}-${to}`}
                      x1={fromPos.x}
                      y1={fromPos.y}
                      x2={toPos.x}
                      y2={toPos.y}
                      stroke="#cbd5e1"
                      strokeWidth={1}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.01 }}
                    />
                  );
                })}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {nodes.map((id, idx) => {
                  const pos = positions[id];
                  if (!pos) return null;
                  
                  const isCenter = layoutType === 'star' && id === 0;
                  const isSpecial = layoutType === 'custom' && id === 5;
                  
                  return (
                    <motion.g key={`${layoutType}-node-${id}`}>
                      <motion.circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isCenter || isSpecial ? 8 : 5}
                        fill={isCenter || isSpecial ? '#ef4444' : '#3b82f6'}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.02 }}
                      />
                      {(isCenter || isSpecial) && (
                        <motion.text
                          x={pos.x}
                          y={pos.y - 15}
                          textAnchor="middle"
                          className="text-xs fill-red-600 font-bold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          {isCenter ? '中心' : '节点5'}
                        </motion.text>
                      )}
                    </motion.g>
                  );
                })}
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4">控制面板</h4>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  布局算法
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'spring', label: '🌸 弹簧', color: 'blue' },
                    { value: 'circular', label: '⭕ 圆周', color: 'green' },
                    { value: 'random', label: '🎲 随机', color: 'orange' },
                    { value: 'star', label: '⭐ 星型', color: 'yellow' },
                    { value: 'custom', label: '✏️ 自定义', color: 'purple' }
                  ].map(layout => (
                    <motion.button
                      key={layout.value}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setLayoutType(layout.value as LayoutType)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        layoutType === layout.value
                          ? `bg-${layout.color}-500 text-white shadow-lg`
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {layout.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  节点数量: {nodeCount}
                </label>
                <input
                  type="range"
                  min={5}
                  max={50}
                  value={nodeCount}
                  onChange={(e) => setNodeCount(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">图的统计</div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">节点数：</span>
                    <span className="font-bold text-purple-700">{nodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">边数：</span>
                    <span className="font-bold text-purple-700">{edges.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX 代码</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-blue-200 font-mono text-xs">
                pos = nx.spring_layout(G)
              </div>
              <div className="text-slate-500">弹簧布局（力导向）</div>

              <div className="bg-white rounded p-2 border border-cyan-200 font-mono text-xs">
                pos = nx.circular_layout(G)
              </div>
              <div className="text-slate-500">圆周布局</div>

              <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                pos = nx.random_layout(G)
              </div>
              <div className="text-slate-500">随机布局</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>社交网络：</strong>弹簧布局展示社区结构</div>
              <div>• <strong>组织结构：</strong>星型布局展示层级关系</div>
              <div>• <strong>时间序列：</strong>圆周布局展示周期性</div>
              <div>• <strong>地理分布：</strong>自定义布局对应真实位置</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📐 布局参数</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>seed：</strong>随机种子，保证可重复性</div>
              <div>• <strong>iterations：</strong>弹簧布局迭代次数</div>
              <div>• <strong>k：</strong>节点间理想距离</div>
              <div>• <strong>scale：</strong>布局缩放因子</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">布局选择建议</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>数据驱动：</strong>根据数据特点选择合适的布局</div>
                <div>• <strong>可读性优先：</strong>避免节点和边的重叠</div>
                <div>• <strong>语义一致：</strong>布局应反映数据的语义关系</div>
                <div>• <strong>交互探索：</strong>允许用户调整和自定义布局</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
