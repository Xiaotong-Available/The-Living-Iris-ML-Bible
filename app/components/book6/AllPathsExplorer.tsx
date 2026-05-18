'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AllPathsExplorer() {
  const [sourceNode, setSourceNode] = useState(0);
  const [targetNode, setTargetNode] = useState(3);
  const [selectedPath, setSelectedPath] = useState(0);
  const [showGuide, setShowGuide] = useState(false);

  const nodePositions = useMemo(() => [
    { x: 200 + 120 * Math.cos(0 * 2 * Math.PI / 5 - Math.PI / 2), y: 200 + 120 * Math.sin(0 * 2 * Math.PI / 5 - Math.PI / 2) },
    { x: 200 + 120 * Math.cos(1 * 2 * Math.PI / 5 - Math.PI / 2), y: 200 + 120 * Math.sin(1 * 2 * Math.PI / 5 - Math.PI / 2) },
    { x: 200 + 120 * Math.cos(2 * 2 * Math.PI / 5 - Math.PI / 2), y: 200 + 120 * Math.sin(2 * 2 * Math.PI / 5 - Math.PI / 2) },
    { x: 200 + 120 * Math.cos(3 * 2 * Math.PI / 5 - Math.PI / 2), y: 200 + 120 * Math.sin(3 * 2 * Math.PI / 5 - Math.PI / 2) },
    { x: 200 + 120 * Math.cos(4 * 2 * Math.PI / 5 - Math.PI / 2), y: 200 + 120 * Math.sin(4 * 2 * Math.PI / 5 - Math.PI / 2) }
  ], []);

  const allPaths = useMemo(() => {
    const paths: number[][] = [];
    
    const findPaths = (current: number, target: number, visited: Set<number>, path: number[]) => {
      if (current === target) {
        paths.push([...path]);
        return;
      }
      
      for (let next = 0; next < 5; next++) {
        if (next !== current && !visited.has(next)) {
          visited.add(next);
          path.push(next);
          findPaths(next, target, visited, path);
          path.pop();
          visited.delete(next);
        }
      }
    };
    
    const visited = new Set<number>([sourceNode]);
    findPaths(sourceNode, targetNode, visited, [sourceNode]);
    
    return paths;
  }, [sourceNode, targetNode]);

  const currentPath = allPaths[selectedPath] || [];
  const shortestPath = allPaths.reduce((shortest, path) => 
    path.length < shortest.length ? path : shortest, allPaths[0] || []);

  const hamiltonianPaths = allPaths.filter(path => path.length === 5);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          路径探索器
        </h3>
        <p className="text-green-100 text-sm">
          完全图K5中的所有路径
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            调整起点和终点，探索所有路径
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
                <span className="text-3xl">🗺️</span>
                <div>
                  <h4 className="font-bold text-green-800 mb-2">路径发现</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>简单路径：</strong>不重复节点和边</li>
                    <li>• <strong>最短路径：</strong>长度最小的路径</li>
                    <li>• <strong>哈密尔顿路径：</strong>经过所有节点</li>
                    <li>• <strong>NetworkX：</strong>all_simple_paths()</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-slate-800">
                路径 {selectedPath + 1}/{allPaths.length}
              </h4>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPath(Math.max(0, selectedPath - 1))}
                  disabled={selectedPath === 0}
                  className="px-2 py-1 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 rounded text-xs"
                >
                  ←
                </button>
                <button
                  onClick={() => setSelectedPath(Math.min(allPaths.length - 1, selectedPath + 1))}
                  disabled={selectedPath === allPaths.length - 1}
                  className="px-2 py-1 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 rounded text-xs"
                >
                  →
                </button>
              </div>
            </div>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={selectedPath}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* All edges (light) */}
                  {[0,1,2,3,4].map(i => 
                    [0,1,2,3,4].map(j => {
                      if (i < j) {
                        return (
                          <line
                            key={`edge-${i}-${j}`}
                            x1={nodePositions[i].x}
                            y1={nodePositions[i].y}
                            x2={nodePositions[j].x}
                            y2={nodePositions[j].y}
                            stroke="#e2e8f0"
                            strokeWidth={1}
                          />
                        );
                      }
                      return null;
                    })
                  )}

                  {/* Current path edges */}
                  {currentPath.map((node, idx) => {
                    if (idx < currentPath.length - 1) {
                      const nextNode = currentPath[idx + 1];
                      return (
                        <line
                          key={`path-${idx}`}
                          x1={nodePositions[node].x}
                          y1={nodePositions[node].y}
                          x2={nodePositions[nextNode].x}
                          y2={nodePositions[nextNode].y}
                          stroke={currentPath.length === shortestPath.length ? '#10b981' : '#3b82f6'}
                          strokeWidth={3}
                        />
                      );
                    }
                    return null;
                  })}

                  {/* Nodes */}
                  {nodePositions.map((pos, idx) => {
                    const isInPath = currentPath.includes(idx);
                    const isSource = idx === sourceNode;
                    const isTarget = idx === targetNode;
                    
                    return (
                      <g key={`node-${idx}`}>
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={15}
                          fill={isSource ? '#10b981' : isTarget ? '#ef4444' : isInPath ? '#3b82f6' : 'white'}
                          stroke={isInPath ? '#3b82f6' : '#94a3b8'}
                          strokeWidth={2}
                        />
                        <text
                          x={pos.x}
                          y={pos.y + 5}
                          textAnchor="middle"
                          className={`text-sm font-bold ${isInPath ? 'fill-white' : 'fill-slate-600'}`}
                        >
                          {idx}
                        </text>
                      </g>
                    );
                  })}
                </motion.g>
              </AnimatePresence>
            </svg>

            <div className="mt-4 text-center">
              <div className="text-sm text-slate-600 mb-2">当前路径</div>
              <div className="font-mono text-lg text-blue-700">
                {currentPath.join(' → ')}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                长度: {currentPath.length - 1} 
                {currentPath.length === shortestPath.length && ' (最短路径)'}
                {hamiltonianPaths.some(p => p === currentPath) && ' (哈密尔顿路径)'}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-semibold text-green-800 mb-4">控制面板</h4>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  起点: {sourceNode}
                </label>
                <div className="flex gap-2">
                  {[0,1,2,3,4].map(n => (
                    <button
                      key={n}
                      onClick={() => {
                        setSourceNode(n);
                        setSelectedPath(0);
                      }}
                      className={`flex-1 py-2 rounded ${
                        sourceNode === n ? 'bg-green-500 text-white' : 'bg-white border'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">
                  终点: {targetNode}
                </label>
                <div className="flex gap-2">
                  {[0,1,2,3,4].map(n => (
                    <button
                      key={n}
                      onClick={() => {
                        setTargetNode(n);
                        setSelectedPath(0);
                      }}
                      className={`flex-1 py-2 rounded ${
                        targetNode === n ? 'bg-red-500 text-white' : 'bg-white border'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="text-sm font-semibold text-green-700 mb-3">路径统计</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">总路径数：</span>
                    <span className="font-bold text-green-700">{allPaths.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">最短路径长度：</span>
                    <span className="font-bold text-green-700">{shortestPath.length - 1}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">哈密尔顿路径：</span>
                    <span className="font-bold text-green-700">{hamiltonianPaths.length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-200">
                <div className="text-sm font-semibold text-emerald-700 mb-2">💻 NetworkX代码</div>
                <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs space-y-1">
                  <div>paths = nx.all_simple_paths(</div>
                  <div className="ml-4">G, source={sourceNode}, target={targetNode})</div>
                  <div>shortest = nx.shortest_path(</div>
                  <div className="ml-4">G, source={sourceNode}, target={targetNode})</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 路径类型</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>简单路径：</strong>节点不重复</div>
              <div>• <strong>最短路径：</strong>边数最少</div>
              <div>• <strong>哈密尔顿路径：</strong>经过所有节点</div>
              <div>• <strong>欧拉路径：</strong>经过所有边</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📊 路径长度</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>无权图：</strong>边的数量</div>
              <div>• <strong>有权图：</strong>边权重之和</div>
              <div>• 完全图K<sub>5</sub>：直接相连</div>
              <div>• 最短路径长度为1</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔍 NetworkX函数</h4>
            <div className="text-xs text-slate-700 space-y-2 font-mono">
              <div className="bg-white rounded p-2">all_simple_paths()</div>
              <div className="bg-white rounded p-2">shortest_path()</div>
              <div className="bg-white rounded p-2">has_path()</div>
              <div className="bg-white rounded p-2">shortest_path_length()</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
