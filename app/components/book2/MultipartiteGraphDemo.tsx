'use client';

import React, { useState, useMemo } from 'react';

export default function MultipartiteGraphDemo() {
  const [layers, setLayers] = useState([5, 4, 3, 4, 3]);
  const [showAllEdges, setShowAllEdges] = useState(true);

  // 预设配置
  const presets = [
    { name: '神经网络', layers: [4, 6, 6, 3] },
    { name: '组织架构', layers: [1, 3, 6, 12] },
    { name: '流水线', layers: [5, 4, 3, 4, 5] },
    { name: '漏斗模型', layers: [8, 5, 3, 1] },
  ];

  // 层颜色
  const layerColors = [
    '#f59e0b', '#8b5cf6', '#3b82f6', '#22c55e', '#ef4444', '#06b6d4', '#ec4899'
  ];

  // 生成图数据
  const graphData = useMemo(() => {
    const nodes: Array<{ id: number; x: number; y: number; layer: number }> = [];
    const edges: Array<{ source: number; target: number }> = [];

    const width = 400;
    const height = 350;
    const marginX = 50;
    const marginY = 30;

    const layerWidth = (width - 2 * marginX) / (layers.length - 1 || 1);

    let nodeId = 0;
    const layerNodeIds: number[][] = [];

    // 创建节点
    layers.forEach((count, layerIdx) => {
      const x = marginX + layerIdx * layerWidth;
      const nodeHeight = (height - 2 * marginY) / (count + 1);
      const layerNodes: number[] = [];

      for (let i = 0; i < count; i++) {
        const y = marginY + (i + 1) * nodeHeight;
        nodes.push({ id: nodeId, x, y, layer: layerIdx });
        layerNodes.push(nodeId);
        nodeId++;
      }
      layerNodeIds.push(layerNodes);
    });

    // 创建边（相邻层之间全连接）
    for (let i = 0; i < layerNodeIds.length - 1; i++) {
      const currentLayer = layerNodeIds[i];
      const nextLayer = layerNodeIds[i + 1];
      
      currentLayer.forEach(source => {
        nextLayer.forEach(target => {
          edges.push({ source, target });
        });
      });
    }

    return { nodes, edges };
  }, [layers]);

  // 更新单层节点数
  const updateLayer = (index: number, delta: number) => {
    const newLayers = [...layers];
    newLayers[index] = Math.max(1, Math.min(8, newLayers[index] + delta));
    setLayers(newLayers);
  };

  // 添加/删除层
  const addLayer = () => {
    if (layers.length < 7) {
      setLayers([...layers, 3]);
    }
  };

  const removeLayer = () => {
    if (layers.length > 2) {
      setLayers(layers.slice(0, -1));
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-purple-800 mb-2">
          🏗️ 多部图
        </h3>
        <p className="text-sm text-purple-600">
          Multipartite Graph - 分层网络结构
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {presets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => setLayers(preset.layers)}
                className="px-3 py-1 rounded text-xs font-semibold bg-purple-100 text-purple-700 hover:bg-purple-200"
              >
                {preset.name}
              </button>
            ))}
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3">各层节点数</h4>
            <div className="flex gap-2 flex-wrap">
              {layers.map((count, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <button
                    onClick={() => updateLayer(idx, 1)}
                    className="w-8 h-6 bg-purple-100 rounded-t text-purple-700 hover:bg-purple-200"
                  >+</button>
                  <div 
                    className="w-8 h-8 flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: layerColors[idx % layerColors.length] }}
                  >
                    {count}
                  </div>
                  <button
                    onClick={() => updateLayer(idx, -1)}
                    className="w-8 h-6 bg-purple-100 rounded-b text-purple-700 hover:bg-purple-200"
                  >-</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={addLayer}
                className="px-3 py-1 rounded text-xs font-semibold bg-green-100 text-green-700 hover:bg-green-200"
                disabled={layers.length >= 7}
              >
                + 添加层
              </button>
              <button
                onClick={removeLayer}
                className="px-3 py-1 rounded text-xs font-semibold bg-red-100 text-red-700 hover:bg-red-200"
                disabled={layers.length <= 2}
              >
                - 删除层
              </button>
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">📊 图统计</h4>
            <div className="text-xs text-purple-700 space-y-1">
              <p>层数：{layers.length}</p>
              <p>总节点数：{graphData.nodes.length}</p>
              <p>总边数：{graphData.edges.length}</p>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showAllEdges}
              onChange={(e) => setShowAllEdges(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-purple-700">显示所有边</span>
          </label>
        </div>

        <div className="flex justify-center items-center bg-white rounded-lg p-2">
          <svg width="400" height="350" viewBox="0 0 400 350">
            {/* 边 */}
            {showAllEdges && graphData.edges.map((edge, i) => (
              <line
                key={i}
                x1={graphData.nodes[edge.source].x}
                y1={graphData.nodes[edge.source].y}
                x2={graphData.nodes[edge.target].x}
                y2={graphData.nodes[edge.target].y}
                stroke="#cbd5e1"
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
                r={8}
                fill={layerColors[node.layer % layerColors.length]}
                stroke="#fff"
                strokeWidth="2"
              />
            ))}
            {/* 层标签 */}
            {layers.map((_, idx) => {
              const x = 50 + idx * ((400 - 100) / (layers.length - 1 || 1));
              return (
                <text
                  key={idx}
                  x={x}
                  y={340}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                >
                  第{idx + 1}层
                </text>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🧠 神经网络</h4>
          <p className="text-xs text-purple-700">
            输入层→隐藏层→输出层<br/>
            层间全连接
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🏢 组织架构</h4>
          <p className="text-xs text-purple-700">
            CEO→部门→团队→员工<br/>
            层级结构
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">📊 二分图</h4>
          <p className="text-xs text-purple-700">
            用户-商品、作者-论文<br/>
            两类节点的关联
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-purple-100 rounded-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 多部图：</strong>
          节点被划分为多个不相交的集合（层），边只存在于不同层的节点之间。
          这种结构广泛用于建模层级系统、推荐系统、神经网络等。
        </p>
      </div>
    </div>
  );
}
