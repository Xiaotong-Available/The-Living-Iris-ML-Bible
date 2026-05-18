'use client';

import React, { useState, useMemo } from 'react';

export default function CompleteGraphDemo() {
  const [numNodes, setNumNodes] = useState(13);
  const [showRainbow, setShowRainbow] = useState(true);

  // 边颜色映射（彩虹色）
  const distanceColors = [
    '#ef4444', // 1 - 红
    '#f97316', // 2 - 橙
    '#84cc16', // 3 - 黄绿
    '#22c55e', // 4 - 绿
    '#3b82f6', // 5 - 蓝
    '#8b5cf6', // 6 - 紫
  ];

  // 生成完全图数据
  const graphData = useMemo(() => {
    const nodes: Array<{ id: number; x: number; y: number }> = [];
    const edges: Array<{ source: number; target: number; distance: number }> = [];

    const centerX = 200, centerY = 200;
    const radius = 150;

    // 生成环形布局的节点
    for (let i = 0; i < numNodes; i++) {
      const angle = (2 * Math.PI * i) / numNodes - Math.PI / 2;
      nodes.push({
        id: i,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      });
    }

    // 生成所有边，计算节点距离
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        // 环上的最短距离
        const diff = Math.abs(i - j);
        const distance = Math.min(diff, numNodes - diff);
        edges.push({ source: i, target: j, distance });
      }
    }

    return { nodes, edges };
  }, [numNodes]);

  // 获取边颜色
  const getEdgeColor = (distance: number): string => {
    if (!showRainbow) return '#94a3b8';
    const maxDist = Math.floor(numNodes / 2);
    const idx = Math.min(distance - 1, distanceColors.length - 1);
    return distanceColors[idx];
  };

  // 计算边数
  const edgeCount = numNodes * (numNodes - 1) / 2;

  return (
    <div className="w-full bg-gradient-to-br from-rose-50 to-orange-50 rounded-2xl p-6 border-2 border-rose-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-rose-800 mb-2">
          🌈 完全图与彩虹着色
        </h3>
        <p className="text-sm text-rose-600">
          Complete Graph & Rainbow Coloring - Ringel猜想可视化
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              节点数：{numNodes}（边数：{edgeCount}）
            </label>
            <input
              type="range"
              min="5"
              max="21"
              step="2"
              value={numNodes}
              onChange={(e) => setNumNodes(Number(e.target.value))}
              className="w-full"
            />
            <p className="text-xs text-slate-500 mt-1">
              选择奇数节点以满足Ringel猜想条件
            </p>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showRainbow}
              onChange={(e) => setShowRainbow(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-rose-700">显示彩虹着色</span>
          </label>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-rose-900 mb-2">🎨 彩虹着色规则</h4>
            <p className="text-xs text-rose-700 mb-2">
              边的颜色由节点在环上的<strong>最短距离</strong>决定：
            </p>
            <div className="flex gap-2 flex-wrap">
              {distanceColors.slice(0, Math.floor(numNodes / 2)).map((color, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: color }}></div>
                  <span className="text-xs">距离{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-rose-900 mb-2">📐 Ringel猜想</h4>
            <p className="text-xs text-rose-700">
              <strong>猜想内容</strong>：任何有2n+1个节点的完全图，
              都可以被n+1个节点的任意树完美覆盖。<br/>
              <strong>状态</strong>：2020年已被证明为真！
            </p>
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
                stroke={getEdgeColor(edge.distance)}
                strokeWidth="1.5"
                opacity="0.7"
              />
            ))}
            {/* 节点 */}
            {graphData.nodes.map((node, i) => (
              <g key={i}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={12}
                  fill="white"
                  stroke="#1f2937"
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="bold"
                  fill="#1f2937"
                >
                  {i}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">Kₙ 完全图</h4>
          <p className="text-xs text-rose-700">
            n个节点两两相连<br/>
            边数 = n(n-1)/2
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">圆对称性</h4>
          <p className="text-xs text-rose-700">
            环形布局利用旋转对称<br/>
            简化着色和分析
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-rose-900 text-sm mb-1">图论应用</h4>
          <p className="text-xs text-rose-700">
            调度、锦标赛、分解<br/>
            组合设计
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-rose-100 rounded-lg">
        <p className="text-sm text-rose-900">
          <strong>💡 可视化意义：</strong>
          彩虹着色不仅美观，更揭示了完全图的结构。同色边形成特定模式（正多边形），
          这种对称性是证明Ringel猜想的关键工具。
        </p>
      </div>
    </div>
  );
}
