'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
}

interface Edge {
  from: number;
  to: number;
}

export default function RandomGraphComponents() {
  const [numNodes, setNumNodes] = useState(100);
  const [edgeProbability, setEdgeProbability] = useState(0.01);
  const [seed, setSeed] = useState(8);

  // 生成随机图
  const { nodes, edges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    // 使用简单的伪随机数生成器
    let randomSeed = seed;
    const random = () => {
      randomSeed = (randomSeed * 9301 + 49297) % 233280;
      return randomSeed / 233280;
    };

    // Spring layout simulation (简化版)
    for (let i = 0; i < numNodes; i++) {
      const angle = (i / numNodes) * 2 * Math.PI + random() * 0.5;
      const radius = 200 + random() * 150;
      nodes.push({
        id: i,
        x: 400 + Math.cos(angle) * radius,
        y: 300 + Math.sin(angle) * radius
      });
    }

    // 生成边
    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        if (random() < edgeProbability) {
          edges.push({ from: i, to: j });
        }
      }
    }

    return { nodes, edges };
  }, [numNodes, edgeProbability, seed]);

  // 使用BFS查找连通分量
  const components = useMemo(() => {
    const visited = new Set<number>();
    const components: number[][] = [];

    const bfs = (start: number) => {
      const queue = [start];
      const component: number[] = [];
      visited.add(start);

      while (queue.length > 0) {
        const current = queue.shift()!;
        component.push(current);

        edges.forEach(edge => {
          if (edge.from === current && !visited.has(edge.to)) {
            visited.add(edge.to);
            queue.push(edge.to);
          } else if (edge.to === current && !visited.has(edge.from)) {
            visited.add(edge.from);
            queue.push(edge.from);
          }
        });
      }

      return component;
    };

    nodes.forEach(node => {
      if (!visited.has(node.id)) {
        const component = bfs(node.id);
        components.push(component);
      }
    });

    // 按大小排序
    return components.sort((a, b) => b.length - a.length);
  }, [nodes, edges]);

  const isConnected = components.length === 1;
  const largestComponents = components.slice(0, 6);

  const getComponentColor = (nodeId: number) => {
    const componentIndex = components.findIndex(comp => comp.includes(nodeId));
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
    return colors[componentIndex % colors.length];
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          随机图的连通分量
        </h3>
        <p className="text-green-100 text-sm">
          G(n, p) 随机图模型
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              节点数量: {numNodes}
            </label>
            <input
              type="range"
              min={20}
              max={150}
              value={numNodes}
              onChange={(e) => setNumNodes(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              边概率: {edgeProbability.toFixed(3)}
            </label>
            <input
              type="range"
              min={0.001}
              max={0.05}
              step={0.001}
              value={edgeProbability}
              onChange={(e) => setEdgeProbability(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              随机种子: {seed}
            </label>
            <div className="flex gap-2">
              <input
                type="range"
                min={1}
                max={20}
                value={seed}
                onChange={(e) => setSeed(parseInt(e.target.value))}
                className="flex-1"
              />
              <button
                onClick={() => setSeed(Math.floor(Math.random() * 100))}
                className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
              >
                随机
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">完整图 (图9)</h4>
            <svg width="800" height="600" viewBox="0 0 800 600" className="bg-slate-50 rounded-lg border border-slate-200">
              {/* 绘制边 */}
              {edges.map((edge, idx) => {
                const fromNode = nodes[edge.from];
                const toNode = nodes[edge.to];
                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#cbd5e1"
                    strokeWidth={0.5}
                    opacity={0.3}
                  />
                );
              })}

              {/* 绘制节点 */}
              {nodes.map(node => (
                <circle
                  key={node.id}
                  cx={node.x}
                  cy={node.y}
                  r={3}
                  fill={getComponentColor(node.id)}
                  stroke="white"
                  strokeWidth={0.5}
                />
              ))}
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className={`p-3 rounded-lg ${isConnected ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'}`}>
                <div className="text-sm font-semibold text-slate-800">连通性</div>
                <div className={`text-lg font-bold ${isConnected ? 'text-green-700' : 'text-red-700'}`}>
                  {isConnected ? '连通图' : '非连通图'}
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-sm font-semibold text-slate-800">连通分量</div>
                <div className="text-2xl font-bold text-blue-700">
                  {components.length}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-4">前6大连通分量 (图10)</h4>
            <div className="grid grid-cols-3 gap-3">
              {largestComponents.map((comp, idx) => {
                const compNodes = nodes.filter(n => comp.includes(n.id));
                const compEdges = edges.filter(e => comp.includes(e.from) && comp.includes(e.to));
                
                // 计算边界
                const minX = Math.min(...compNodes.map(n => n.x)) - 20;
                const maxX = Math.max(...compNodes.map(n => n.x)) + 20;
                const minY = Math.min(...compNodes.map(n => n.y)) - 20;
                const maxY = Math.max(...compNodes.map(n => n.y)) + 20;
                const width = maxX - minX;
                const height = maxY - minY;

                return (
                  <div key={idx} className="border rounded p-2 bg-white">
                    <div className="text-xs text-slate-600 mb-1 text-center">
                      分量 {idx + 1}: {comp.length}节点
                    </div>
                    <svg 
                      width="100%" 
                      height="120" 
                      viewBox={`${minX} ${minY} ${width} ${height}`}
                      className="bg-slate-50 rounded"
                    >
                      {/* 绘制边 */}
                      {compEdges.map((edge, edgeIdx) => {
                        const fromNode = nodes[edge.from];
                        const toNode = nodes[edge.to];
                        return (
                          <line
                            key={edgeIdx}
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke="#64748b"
                            strokeWidth={2}
                          />
                        );
                      })}

                      {/* 绘制节点 */}
                      {compNodes.map(node => (
                        <circle
                          key={node.id}
                          cx={node.x}
                          cy={node.y}
                          r={4}
                          fill={getComponentColor(node.id)}
                          stroke="white"
                          strokeWidth={1}
                        />
                      ))}
                    </svg>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">分量统计</h4>
              <div className="space-y-2 text-sm">
                {largestComponents.slice(0, 3).map((comp, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-white rounded border">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getComponentColor(comp[0]) }}
                      />
                      <span className="font-semibold">分量 {idx + 1}</span>
                    </div>
                    <span className="text-slate-600">{comp.length} 节点</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-4">G(n, p) 随机图模型</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="space-y-2">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">模型定义</div>
                <div className="text-xs space-y-1">
                  <div>• n 个节点</div>
                  <div>• 任意两节点间以概率 p 连边</div>
                  <div>• 期望边数: n(n-1)p/2</div>
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-blue-700 mb-1">连通性阈值</div>
                <div className="text-xs space-y-1">
                  <div>• p {"<"} ln(n)/n: 几乎必然非连通</div>
                  <div>• p {">"} ln(n)/n: 几乎必然连通</div>
                  <div>• p = ln(n)/n: 相变点</div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-green-700 mb-1">当前统计</div>
                <div className="text-xs space-y-1">
                  <div>• 节点数: {numNodes}</div>
                  <div>• 实际边数: {edges.length}</div>
                  <div>• 期望边数: {Math.round(numNodes * (numNodes - 1) * edgeProbability / 2)}</div>
                  <div>• 连通分量: {components.length}</div>
                  <div>• 最大分量: {components[0]?.length || 0} 节点 ({((components[0]?.length || 0) / numNodes * 100).toFixed(1)}%)</div>
                </div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-semibold text-purple-700 mb-1">NetworkX函数</div>
                <div className="text-xs font-mono space-y-1">
                  <div>nx.gnp_random_graph(n, p)</div>
                  <div>nx.connected_components(G)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
