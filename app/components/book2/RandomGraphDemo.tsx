'use client';

import React, { useState, useMemo } from 'react';

type LayoutType = 'random' | 'circular' | 'grid' | 'force';

interface Node {
  id: number;
  x: number;
  y: number;
}

interface Edge {
  source: number;
  target: number;
}

export default function RandomGraphDemo() {
  const [numNodes, setNumNodes] = useState(30);
  const [connectionRadius, setConnectionRadius] = useState(0.2);
  const [layout, setLayout] = useState<LayoutType>('random');
  const [seed, setSeed] = useState(42);

  // 伪随机数生成器
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };

  // 生成图数据
  const graphData = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const size = 400;
    const margin = 30;

    // 生成节点位置
    for (let i = 0; i < numNodes; i++) {
      let x: number, y: number;

      switch (layout) {
        case 'circular':
          const angle = (2 * Math.PI * i) / numNodes;
          x = margin + (size - 2 * margin) / 2 + Math.cos(angle) * (size - 2 * margin) / 2.5;
          y = margin + (size - 2 * margin) / 2 + Math.sin(angle) * (size - 2 * margin) / 2.5;
          break;
        case 'grid':
          const cols = Math.ceil(Math.sqrt(numNodes));
          const cellSize = (size - 2 * margin) / cols;
          x = margin + (i % cols) * cellSize + cellSize / 2;
          y = margin + Math.floor(i / cols) * cellSize + cellSize / 2;
          break;
        default: // random
          x = margin + seededRandom(seed + i * 2) * (size - 2 * margin);
          y = margin + seededRandom(seed + i * 2 + 1) * (size - 2 * margin);
      }

      nodes.push({ id: i, x, y });
    }

    // 基于距离连接节点（随机几何图）
    const threshold = connectionRadius * (size - 2 * margin);
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < threshold) {
          edges.push({ source: i, target: j });
        }
      }
    }

    // 计算每个节点的度数
    const degrees = new Array(numNodes).fill(0);
    edges.forEach(e => {
      degrees[e.source]++;
      degrees[e.target]++;
    });

    // 找到中心节点（最接近中心的节点）
    let centerNode = 0;
    let minDist = Infinity;
    nodes.forEach((n, i) => {
      const d = Math.sqrt((n.x - size / 2) ** 2 + (n.y - size / 2) ** 2);
      if (d < minDist) {
        minDist = d;
        centerNode = i;
      }
    });

    return { nodes, edges, degrees, centerNode };
  }, [numNodes, connectionRadius, layout, seed]);

  // 颜色映射（基于度数）
  const getNodeColor = (degree: number, maxDegree: number): string => {
    const t = maxDegree > 0 ? degree / maxDegree : 0;
    const r = Math.round(220 - t * 150);
    const g = Math.round(50 + t * 100);
    const b = Math.round(50 + t * 150);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const maxDegree = Math.max(...graphData.degrees, 1);

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-blue-800 mb-2">
          🔗 随机几何图
        </h3>
        <p className="text-sm text-blue-600">
          Random Geometric Graph - 基于空间距离的网络连接
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              节点数：{numNodes}
            </label>
            <input
              type="range"
              min="10"
              max="80"
              value={numNodes}
              onChange={(e) => setNumNodes(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              连接半径：{connectionRadius.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.05"
              max="0.5"
              step="0.01"
              value={connectionRadius}
              onChange={(e) => setConnectionRadius(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {(['random', 'circular', 'grid'] as LayoutType[]).map(l => (
              <button
                key={l}
                onClick={() => setLayout(l)}
                className={`px-3 py-1 rounded text-sm font-semibold ${
                  layout === l
                    ? 'bg-blue-500 text-white'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                {l === 'random' ? '随机' : l === 'circular' ? '环形' : '网格'}
              </button>
            ))}
            <button
              onClick={() => setSeed(seed + 1)}
              className="px-3 py-1 rounded text-sm font-semibold bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              🎲 重新生成
            </button>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">📊 图统计</h4>
            <div className="text-xs text-blue-700 space-y-1">
              <p>节点数：{graphData.nodes.length}</p>
              <p>边数：{graphData.edges.length}</p>
              <p>平均度数：{(2 * graphData.edges.length / graphData.nodes.length).toFixed(2)}</p>
              <p>最大度数：{maxDegree}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center bg-white rounded-lg p-2">
          <svg width="400" height="400" viewBox="0 0 400 400">
            {/* 边 */}
            {graphData.edges.map((edge, i) => (
              <line
                key={i}
                x1={graphData.nodes[edge.source].x}
                y1={graphData.nodes[edge.source].y}
                x2={graphData.nodes[edge.target].x}
                y2={graphData.nodes[edge.target].y}
                stroke="#94a3b8"
                strokeWidth="1"
                opacity="0.5"
              />
            ))}
            {/* 节点 */}
            {graphData.nodes.map((node, i) => (
              <circle
                key={i}
                cx={node.x}
                cy={node.y}
                r={4 + graphData.degrees[i] * 0.8}
                fill={getNodeColor(graphData.degrees[i], maxDegree)}
                stroke="#fff"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 text-sm mb-1">📐 空间网络</h4>
          <p className="text-xs text-blue-700">
            节点随机分布在空间中<br/>
            距离小于阈值则连边
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 text-sm mb-1">🎨 度数可视化</h4>
          <p className="text-xs text-blue-700">
            节点颜色深度表示度数<br/>
            节点大小与度数成正比
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 text-sm mb-1">🌐 应用场景</h4>
          <p className="text-xs text-blue-700">
            无线网络、社交网络<br/>
            传感器网络、流行病传播
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-100 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 核心概念：</strong>
          随机几何图(RGG)模拟了物理空间中的网络。节点位置随机，只有距离足够近的节点才会连接。
          这种模型广泛用于无线通信、社交网络分析等领域。
        </p>
      </div>
    </div>
  );
}
