'use client';

import React, { useState, useMemo } from 'react';

type GraphType = 'complete' | 'random' | 'tree' | 'grid' | 'star' | 'cycle';
type LayoutType = 'force' | 'circular' | 'grid' | 'radial';

interface Node {
  id: number;
  x: number;
  y: number;
  degree?: number;
  centrality?: number;
}

interface Edge {
  source: number;
  target: number;
}

// 布局算法（移到组件外部避免暂时性死区）
const applyLayout = (nodes: Node[], edges: Edge[], layout: LayoutType, n: number) => {
  const width = 380;
  const height = 380;
  const centerX = width / 2;
  const centerY = height / 2;

  switch (layout) {
    case 'circular':
      // 圆形布局
      nodes.forEach((node, i) => {
        const angle = (2 * Math.PI * i) / n;
        const radius = Math.min(width, height) * 0.4;
        node.x = centerX + radius * Math.cos(angle);
        node.y = centerY + radius * Math.sin(angle);
      });
      break;

    case 'grid':
      // 网格布局
      const gridSize = Math.ceil(Math.sqrt(n));
      const cellW = width / (gridSize + 1);
      const cellH = height / (gridSize + 1);
      nodes.forEach((node, i) => {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;
        node.x = cellW * (col + 1);
        node.y = cellH * (row + 1);
      });
      break;

    case 'radial':
      // 辐射布局（基于度数）
      const layers: number[][] = [[], [], [], []];
      nodes.forEach(node => {
        const layer = Math.min(Math.floor((node.degree || 0) / 2), 3);
        layers[layer].push(node.id);
      });
      layers.forEach((layer, layerIdx) => {
        const radius = (layerIdx + 1) * 80;
        layer.forEach((nodeId, i) => {
          const angle = (2 * Math.PI * i) / layer.length;
          nodes[nodeId].x = centerX + radius * Math.cos(angle);
          nodes[nodeId].y = centerY + radius * Math.sin(angle);
        });
      });
      break;

    case 'force':
    default:
      // 力导向布局（简化版）
      // 初始随机位置
      nodes.forEach(node => {
        node.x = Math.random() * width;
        node.y = Math.random() * height;
      });

      // 迭代优化
      for (let iter = 0; iter < 100; iter++) {
        // 斥力
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[j].x - nodes[i].x;
            const dy = nodes[j].y - nodes[i].y;
            const dist = Math.sqrt(dx * dx + dy * dy) + 0.01;
            const force = 500 / (dist * dist);
            nodes[i].x -= (dx / dist) * force;
            nodes[i].y -= (dy / dist) * force;
            nodes[j].x += (dx / dist) * force;
            nodes[j].y += (dy / dist) * force;
          }
        }

        // 引力（只对连边的节点）
        edges.forEach(edge => {
          const source = nodes[edge.source];
          const target = nodes[edge.target];
          const dx = target.x - source.x;
          const dy = target.y - source.y;
          const dist = Math.sqrt(dx * dx + dy * dy) + 0.01;
          const force = dist * 0.01;
          source.x += (dx / dist) * force;
          source.y += (dy / dist) * force;
          target.x -= (dx / dist) * force;
          target.y -= (dy / dist) * force;
        });

        // 居中
        const avgX = nodes.reduce((sum, n) => sum + n.x, 0) / nodes.length;
        const avgY = nodes.reduce((sum, n) => sum + n.y, 0) / nodes.length;
        nodes.forEach(node => {
          node.x += (centerX - avgX) * 0.1;
          node.y += (centerY - avgY) * 0.1;
        });
      }

      // 边界约束
      nodes.forEach(node => {
        node.x = Math.max(20, Math.min(width - 20, node.x));
        node.y = Math.max(20, Math.min(height - 20, node.y));
      });
      break;
  }
};

export default function NetworkGraphExplorer() {
  const [graphType, setGraphType] = useState<GraphType>('random');
  const [layoutType, setLayoutType] = useState<LayoutType>('force');
  const [nodeCount, setNodeCount] = useState(15);
  const [edgeDensity, setEdgeDensity] = useState(0.3);
  const [showLabels, setShowLabels] = useState(false);
  const [colorBy, setColorBy] = useState<'none' | 'degree' | 'centrality'>('degree');

  // 生成图的节点和边
  const { nodes, edges } = useMemo(() => {
    const n = Math.min(nodeCount, 30);
    const nodeList: Node[] = [];
    const edgeList: Edge[] = [];

    // 初始化节点
    for (let i = 0; i < n; i++) {
      nodeList.push({ id: i, x: 0, y: 0 });
    }

    // 根据图类型生成边
    switch (graphType) {
      case 'complete':
        // 完全图：所有节点两两相连
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            edgeList.push({ source: i, target: j });
          }
        }
        break;

      case 'random':
        // 随机图：根据密度随机连边
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            if (Math.random() < edgeDensity) {
              edgeList.push({ source: i, target: j });
            }
          }
        }
        break;

      case 'tree':
        // 树：每个节点连接到父节点
        for (let i = 1; i < n; i++) {
          const parent = Math.floor((i - 1) / 2);
          edgeList.push({ source: parent, target: i });
        }
        break;

      case 'grid':
        // 网格图
        const gridSize = Math.floor(Math.sqrt(n));
        for (let i = 0; i < gridSize; i++) {
          for (let j = 0; j < gridSize; j++) {
            const idx = i * gridSize + j;
            if (idx >= n) break;
            // 右边
            if (j < gridSize - 1 && idx + 1 < n) {
              edgeList.push({ source: idx, target: idx + 1 });
            }
            // 下边
            if (i < gridSize - 1 && idx + gridSize < n) {
              edgeList.push({ source: idx, target: idx + gridSize });
            }
          }
        }
        break;

      case 'star':
        // 星形图：中心节点连接所有其他节点
        for (let i = 1; i < n; i++) {
          edgeList.push({ source: 0, target: i });
        }
        break;

      case 'cycle':
        // 环形图：节点围成一圈
        for (let i = 0; i < n; i++) {
          edgeList.push({ source: i, target: (i + 1) % n });
        }
        break;
    }

    // 计算度数
    const degrees = new Array(n).fill(0);
    edgeList.forEach(e => {
      degrees[e.source]++;
      degrees[e.target]++;
    });
    nodeList.forEach((node, i) => {
      node.degree = degrees[i];
    });

    // 计算简单的中心性（度中心性归一化）
    const maxDegree = Math.max(...degrees, 1);
    nodeList.forEach(node => {
      node.centrality = (node.degree || 0) / maxDegree;
    });

    // 应用布局算法
    applyLayout(nodeList, edgeList, layoutType, n);

    return { nodes: nodeList, edges: edgeList };
  }, [graphType, nodeCount, edgeDensity, layoutType]);

  // 获取节点颜色
  const getNodeColor = (node: Node): string => {
    if (colorBy === 'none') return '#3b82f6';
    if (colorBy === 'degree') {
      const hue = ((node.degree || 0) / 10) * 240;
      return `hsl(${Math.min(hue, 240)}, 70%, 50%)`;
    }
    if (colorBy === 'centrality') {
      const value = (node.centrality || 0) * 100;
      return `hsl(${value * 1.2}, 80%, 50%)`;
    }
    return '#3b82f6';
  };

  // 获取节点大小
  const getNodeSize = (node: Node): number => {
    if (colorBy === 'degree') {
      return 4 + (node.degree || 0) * 2;
    }
    if (colorBy === 'centrality') {
      return 4 + (node.centrality || 0) * 12;
    }
    return 6;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🕸️ 网络图探索器（NetworkX）</h3>
        <p className="text-slate-600 text-sm">
          调整图类型、节点数量和布局算法，探索网络图的结构和美学
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">图类型</label>
            <div className="grid grid-cols-3 gap-2">
              {(['complete', 'random', 'tree', 'grid', 'star', 'cycle'] as GraphType[]).map(type => (
                <button
                  key={type}
                  onClick={() => setGraphType(type)}
                  className={`px-3 py-2 rounded text-xs font-medium ${
                    graphType === type 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {type === 'complete' && '完全图'}
                  {type === 'random' && '随机图'}
                  {type === 'tree' && '树'}
                  {type === 'grid' && '网格'}
                  {type === 'star' && '星形'}
                  {type === 'cycle' && '环形'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              节点数量 = {nodeCount}
            </label>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={nodeCount}
              onChange={(e) => setNodeCount(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {graphType === 'random' && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                边密度 = {edgeDensity.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={edgeDensity}
                onChange={(e) => setEdgeDensity(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">布局算法</label>
            <div className="grid grid-cols-2 gap-2">
              {(['force', 'circular', 'grid', 'radial'] as LayoutType[]).map(type => (
                <button
                  key={type}
                  onClick={() => setLayoutType(type)}
                  className={`px-3 py-2 rounded text-xs font-medium ${
                    layoutType === type 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  }`}
                >
                  {type === 'force' && '力导向'}
                  {type === 'circular' && '圆形'}
                  {type === 'grid' && '网格'}
                  {type === 'radial' && '辐射'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">节点着色</label>
            <div className="grid grid-cols-3 gap-2">
              {(['none', 'degree', 'centrality'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setColorBy(type)}
                  className={`px-3 py-2 rounded text-xs font-medium ${
                    colorBy === type 
                      ? 'bg-green-500 text-white' 
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {type === 'none' && '无'}
                  {type === 'degree' && '度数'}
                  {type === 'centrality' && '中心性'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <button
              onClick={() => setShowLabels(!showLabels)}
              className={`w-full px-3 py-2 rounded text-sm ${
                showLabels ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {showLabels ? '✓' : '○'} 显示节点标签
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg 
          width="400" 
          height="400" 
          viewBox="0 0 400 400" 
          className="border-2 border-slate-300 rounded-lg bg-slate-50"
        >
          {/* 边 */}
          <g>
            {edges.map((edge, i) => {
              const source = nodes[edge.source];
              const target = nodes[edge.target];
              return (
                <line
                  key={i}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#94a3b8"
                  strokeWidth="1"
                  opacity="0.4"
                />
              );
            })}
          </g>

          {/* 节点 */}
          <g>
            {nodes.map(node => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={getNodeSize(node)}
                  fill={getNodeColor(node)}
                  stroke="#fff"
                  strokeWidth="1.5"
                />
                {showLabels && (
                  <text
                    x={node.x}
                    y={node.y + 3}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#1e293b"
                    fontWeight="bold"
                  >
                    {node.id}
                  </text>
                )}
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="font-semibold text-blue-900">📊 图信息</p>
          <p className="text-blue-800 text-xs mt-1">
            节点数: {nodes.length}<br/>
            边数: {edges.length}<br/>
            平均度数: {(2 * edges.length / nodes.length).toFixed(2)}
          </p>
        </div>
        <div className="p-3 bg-purple-50 rounded-lg">
          <p className="font-semibold text-purple-900">🎨 布局说明</p>
          <p className="text-purple-800 text-xs mt-1">
            {layoutType === 'force' && '力导向：斥力+引力平衡'}
            {layoutType === 'circular' && '圆形：节点均匀分布在圆周'}
            {layoutType === 'grid' && '网格：节点排列成规则网格'}
            {layoutType === 'radial' && '辐射：按度数分层辐射'}
          </p>
        </div>
      </div>
    </div>
  );
}
