'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Node = 'a' | 'b' | 'c' | 'd';
type Edge = { from: Node; to: Node; id: string };

export default function SevenBridgesExplorer() {
  const [path, setPath] = useState<Node[]>(['a']);
  const [traversedEdges, setTraversedEdges] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  const edges: Edge[] = [
    { from: 'a', to: 'b', id: 'ab1' },
    { from: 'a', to: 'b', id: 'ab2' },
    { from: 'a', to: 'd', id: 'ad' },
    { from: 'b', to: 'c', id: 'bc1' },
    { from: 'b', to: 'c', id: 'bc2' },
    { from: 'c', to: 'd', id: 'cd1' },
    { from: 'c', to: 'd', id: 'cd2' },
  ];

  const nodePositions = {
    a: { x: 200, y: 100 },
    b: { x: 100, y: 250 },
    c: { x: 300, y: 250 },
    d: { x: 200, y: 400 },
  };

  const edgePaths = {
    ab1: 'M 200 100 Q 120 150 100 250',
    ab2: 'M 200 100 Q 180 150 100 250',
    ad: 'M 200 100 L 200 400',
    bc1: 'M 100 250 Q 150 230 300 250',
    bc2: 'M 100 250 Q 200 280 300 250',
    cd1: 'M 300 250 Q 280 320 200 400',
    cd2: 'M 300 250 Q 250 320 200 400',
  };

  const getAvailableMoves = (currentNode: Node): { node: Node; edgeId: string }[] => {
    return edges
      .filter(e => !traversedEdges.includes(e.id))
      .filter(e => e.from === currentNode || e.to === currentNode)
      .map(e => ({
        node: e.from === currentNode ? e.to : e.from,
        edgeId: e.id
      }));
  };

  const makeMove = (nextNode: Node, edgeId: string) => {
    setPath([...path, nextNode]);
    setTraversedEdges([...traversedEdges, edgeId]);
    
    if (traversedEdges.length + 1 === 7) {
      setMessage('🎉 恭喜！你成功走遍了所有7座桥！');
    } else {
      setMessage('');
    }
  };

  const reset = () => {
    setPath(['a']);
    setTraversedEdges([]);
    setMessage('');
  };

  const showHint = () => {
    setMessage('💡 欧拉定理：若图中奇度节点（连接奇数条边的节点）数量不等于0或2，则不存在Eulerian path。本图中所有4个节点度数都是奇数（3），因此无解！');
  };

  const currentNode = path[path.length - 1];
  const availableMoves = getAvailableMoves(currentNode);

  const getNodeDegree = (node: Node) => {
    return edges.filter(e => e.from === node || e.to === node).length;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              七桥问题：欧拉的抽象化思维
            </h3>
            <p className="text-blue-100 text-sm">
              尝试走遍所有7座桥，每座桥只经过一次
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>已走过: {traversedEdges.length}/7 座桥</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="mb-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">七桥问题图</h4>
              <svg width="400" height="500" className="mx-auto">
                {Object.entries(edgePaths).map(([id, path]) => (
                  <motion.path
                    key={id}
                    d={path}
                    fill="none"
                    stroke={traversedEdges.includes(id) ? '#10b981' : '#94a3b8'}
                    strokeWidth={traversedEdges.includes(id) ? 4 : 3}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                ))}

                {Object.entries(nodePositions).map(([node, pos]) => (
                  <g key={node}>
                    <motion.circle
                      cx={pos.x}
                      cy={pos.y}
                      r={30}
                      fill={currentNode === node ? '#3b82f6' : '#e0f2fe'}
                      stroke={currentNode === node ? '#1e40af' : '#60a5fa'}
                      strokeWidth={currentNode === node ? 3 : 2}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 5}
                      textAnchor="middle"
                      className="text-lg font-bold fill-slate-700"
                    >
                      {node.toUpperCase()}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 50}
                      textAnchor="middle"
                      className="text-xs fill-slate-600"
                    >
                      度数: {getNodeDegree(node as Node)}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3">当前状态</h4>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>当前位置：</strong>{currentNode.toUpperCase()}</div>
                <div>• <strong>路径：</strong>{path.map(n => n.toUpperCase()).join(' → ')}</div>
                <div>• <strong>剩余桥梁：</strong>{7 - traversedEdges.length}座</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">可选下一步</h4>
              {availableMoves.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {availableMoves.map(({ node, edgeId }) => (
                    <button
                      key={edgeId}
                      onClick={() => makeMove(node, edgeId)}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
                    >
                      去 {node.toUpperCase()}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-red-600">
                  ❌ 无路可走！所有相邻的桥都已走过。
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex-1 px-4 py-2 bg-slate-500 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
              >
                🔄 重新开始
              </button>
              <button
                onClick={showHint}
                className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                💡 提示
              </button>
            </div>

            {message && (
              <motion.div
                className={`p-4 rounded-xl border ${
                  message.includes('恭喜') 
                    ? 'bg-green-50 border-green-300 text-green-800'
                    : 'bg-orange-50 border-orange-300 text-orange-800'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="text-sm">{message}</div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🧠 欧拉的抽象化</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>地理问题 → 数学问题：</strong>陆地→节点，桥→边</div>
              <div>• <strong>一笔画问题：</strong>经过每条边一次且仅一次</div>
              <div>• <strong>Eulerian Path：</strong>遍历所有边的路径</div>
              <div>• <strong>开创图论：</strong>1736年，欧拉奠定图论基础</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 欧拉定理</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>节点度数：</strong>连接该节点的边的数量</div>
              <div>• <strong>奇度节点：</strong>度数为奇数的节点</div>
              <div>• <strong>存在Eulerian Path条件：</strong>奇度节点数量 = 0或2</div>
              <div>• <strong>本题结论：</strong>4个节点度数都是3（奇数），无解！</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">关键洞察</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>抽象化力量：</strong>将实际问题转化为数学结构</div>
                <div>• <strong>图论诞生：</strong>欧拉通过七桥问题创立图论</div>
                <div>• <strong>度数奇偶性：</strong>决定了Eulerian path的存在性</div>
                <div>• <strong>实践意义：</strong>路径规划、网络优化等应用</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
