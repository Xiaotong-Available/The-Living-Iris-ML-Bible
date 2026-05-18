'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type StylingMode = 'size' | 'color' | 'marker' | 'colormap' | 'degree';

export default function NodeStylingDemo() {
  const [stylingMode, setStylingMode] = useState<StylingMode>('size');
  const [showGuide, setShowGuide] = useState(false);

  const nodeCount = 20;
  const nodes = useMemo(() => 
    Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      degree: Math.floor(Math.random() * 5) + 1,
      value: Math.random()
    })), []
  );

  const positions = useMemo(() => {
    const pos: { [key: number]: { x: number; y: number } } = {};
    const centerX = 200;
    const centerY = 200;
    const radius = 150;
    
    nodes.forEach((node, idx) => {
      const angle = (idx / nodes.length) * 2 * Math.PI;
      pos[node.id] = {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      };
    });
    return pos;
  }, [nodes]);

  const edges = useMemo(() => {
    const edgeList: Array<[number, number]> = [];
    nodes.forEach((node, idx) => {
      if (idx < nodes.length - 1) edgeList.push([node.id, nodes[idx + 1].id]);
      if (idx === nodes.length - 1) edgeList.push([node.id, nodes[0].id]);
    });
    return edgeList;
  }, [nodes]);

  const getNodeSize = (node: typeof nodes[0]) => {
    if (stylingMode === 'size') return 3 + node.value * 12;
    if (stylingMode === 'degree') return 3 + node.degree * 2;
    return 6;
  };

  const getNodeColor = (node: typeof nodes[0]) => {
    if (stylingMode === 'color') return node.id % 2 === 0 ? '#3b82f6' : '#ef4444';
    if (stylingMode === 'colormap') {
      const hue = node.value * 360;
      return `hsl(${hue}, 70%, 60%)`;
    }
    if (stylingMode === 'degree') {
      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
      return colors[Math.min(node.degree - 1, colors.length - 1)];
    }
    return '#3b82f6';
  };

  const getNodeMarker = (node: typeof nodes[0]) => {
    if (stylingMode === 'marker') {
      const markers = ['circle', 'square', 'triangle', 'diamond'];
      return markers[node.id % markers.length];
    }
    return 'circle';
  };

  const renderNode = (node: typeof nodes[0]) => {
    const pos = positions[node.id];
    const size = getNodeSize(node);
    const color = getNodeColor(node);
    const marker = getNodeMarker(node);

    if (marker === 'circle') {
      return (
        <motion.circle
          key={`node-${node.id}`}
          cx={pos.x}
          cy={pos.y}
          r={size}
          fill={color}
          stroke="white"
          strokeWidth={1.5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: node.id * 0.02 }}
        />
      );
    } else if (marker === 'square') {
      return (
        <motion.rect
          key={`node-${node.id}`}
          x={pos.x - size}
          y={pos.y - size}
          width={size * 2}
          height={size * 2}
          fill={color}
          stroke="white"
          strokeWidth={1.5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: node.id * 0.02 }}
        />
      );
    } else if (marker === 'triangle') {
      const h = size * 1.732;
      const points = `${pos.x},${pos.y - h} ${pos.x - size},${pos.y + h/2} ${pos.x + size},${pos.y + h/2}`;
      return (
        <motion.polygon
          key={`node-${node.id}`}
          points={points}
          fill={color}
          stroke="white"
          strokeWidth={1.5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: node.id * 0.02 }}
        />
      );
    } else {
      const points = `${pos.x},${pos.y - size} ${pos.x + size},${pos.y} ${pos.x},${pos.y + size} ${pos.x - size},${pos.y}`;
      return (
        <motion.polygon
          key={`node-${node.id}`}
          points={points}
          fill={color}
          stroke="white"
          strokeWidth={1.5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: node.id * 0.02 }}
        />
      );
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          节点装饰
        </h3>
        <p className="text-purple-100 text-sm">
          大小、颜色、形状、透明度
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的节点装饰方案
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
              className="mb-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎨
                </motion.span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">节点装饰的作用</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>大小：</strong>表示重要性、权重、度数</li>
                    <li>• <strong>颜色：</strong>表示分类、聚类、属性值</li>
                    <li>• <strong>形状：</strong>区分不同类型的节点</li>
                    <li>• <strong>透明度：</strong>突出重点或显示置信度</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {stylingMode === 'size' ? '按大小装饰' :
               stylingMode === 'color' ? '按颜色装饰' :
               stylingMode === 'marker' ? '按形状装饰' :
               stylingMode === 'colormap' ? '颜色映射' : '按度数装饰'}
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              {edges.map(([from, to]) => {
                const fromPos = positions[from];
                const toPos = positions[to];
                
                return (
                  <line
                    key={`edge-${from}-${to}`}
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke="#cbd5e1"
                    strokeWidth={1}
                    opacity={0.4}
                  />
                );
              })}

              <AnimatePresence mode="wait">
                {nodes.map(node => renderNode(node))}
              </AnimatePresence>
            </svg>

            {stylingMode === 'colormap' && (
              <div className="mt-4">
                <div className="text-xs text-center text-slate-600 mb-2">颜色映射：HSV</div>
                <div className="h-4 rounded-full" style={{
                  background: 'linear-gradient(to right, hsl(0, 70%, 60%), hsl(60, 70%, 60%), hsl(120, 70%, 60%), hsl(180, 70%, 60%), hsl(240, 70%, 60%), hsl(300, 70%, 60%), hsl(360, 70%, 60%))'
                }}></div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4">装饰模式</h4>

            <div className="space-y-3">
              {[
                { value: 'size', label: '📏 大小', desc: '节点大小反映属性值' },
                { value: 'color', label: '🎨 颜色', desc: '不同颜色区分类别' },
                { value: 'marker', label: '⚫ 形状', desc: '不同形状表示类型' },
                { value: 'colormap', label: '🌈 颜色映射', desc: 'HSV颜色映射连续值' },
                { value: 'degree', label: '📊 度数', desc: '按节点度数渲染' }
              ].map(mode => (
                <motion.button
                  key={mode.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStylingMode(mode.value as StylingMode)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    stylingMode === mode.value
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-semibold">{mode.label}</div>
                  <div className={`text-xs mt-1 ${
                    stylingMode === mode.value ? 'text-purple-100' : 'text-slate-500'
                  }`}>
                    {mode.desc}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX 参数</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-blue-200">
                <div className="font-mono text-xs">node_size=500</div>
                <div className="text-slate-500 mt-1">节点大小</div>
              </div>
              <div className="bg-white rounded p-2 border border-cyan-200">
                <div className="font-mono text-xs">node_color='#3b82f6'</div>
                <div className="text-slate-500 mt-1">节点颜色</div>
              </div>
              <div className="bg-white rounded p-2 border border-teal-200">
                <div className="font-mono text-xs">node_shape='o'</div>
                <div className="text-slate-500 mt-1">节点形状（o, s, ^, D）</div>
              </div>
              <div className="bg-white rounded p-2 border border-blue-200">
                <div className="font-mono text-xs">alpha=0.7</div>
                <div className="text-slate-500 mt-1">透明度</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 颜色映射</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-green-200">
                <div className="font-semibold mb-1">Matplotlib colormaps:</div>
                <div>• viridis, plasma, inferno</div>
                <div>• RdYlBu_r (红黄蓝反向)</div>
                <div>• hsv (色调-饱和度-明度)</div>
              </div>
              <div className="bg-white rounded p-2 border border-emerald-200">
                <div className="font-mono text-xs">cmap=plt.cm.viridis</div>
                <div className="text-slate-500 mt-1">设置颜色映射</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📊 图着色问题</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>定义：</strong>相邻节点颜色不同</div>
              <div>• <strong>目标：</strong>最少颜色数</div>
              <div>• <strong>算法：</strong>贪心着色</div>
              <div className="bg-white rounded p-2 border border-orange-200 mt-2">
                <div className="font-mono text-xs">nx.greedy_color(G)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">装饰设计原则</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>视觉层次：</strong>重要节点应更突出</div>
                <div>• <strong>颜色区分：</strong>使用对比色区分类别</div>
                <div>• <strong>避免过载：</strong>不要同时使用太多视觉通道</div>
                <div>• <strong>色盲友好：</strong>考虑色盲用户，增加形状区分</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
