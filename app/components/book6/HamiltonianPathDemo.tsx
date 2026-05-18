'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type GraphType = 'tetrahedron' | 'cube' | 'octahedron' | 'dodecahedron' | 'icosahedron';

export default function HamiltonianPathDemo() {
  const [graphType, setGraphType] = useState<GraphType>('cube');
  const [showGuide, setShowGuide] = useState(false);
  const [animateStep, setAnimateStep] = useState(0);

  const hamiltonianCycles = {
    tetrahedron: [0, 1, 2, 3, 0],
    cube: [0, 1, 2, 3, 7, 6, 5, 4, 0],
    octahedron: [0, 1, 2, 3, 4, 5, 0],
    dodecahedron: Array.from({length: 21}, (_, i) => i % 20),
    icosahedron: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0]
  };

  const renderGraph = (type: GraphType) => {
    const cycle = hamiltonianCycles[type];
    
    switch (type) {
      case 'tetrahedron':
        return (
          <>
            {[[0,1], [1,2], [2,0], [0,3], [1,3], [2,3]].map(([i,j]) => {
              const positions = [
                {x:200, y:100}, {x:150, y:250}, {x:250, y:250}, {x:200, y:200}
              ];
              const isInCycle = cycle.some((node, idx) => 
                idx < cycle.length - 1 && 
                ((cycle[idx] === i && cycle[idx + 1] === j) || 
                 (cycle[idx] === j && cycle[idx + 1] === i))
              );
              return (
                <line
                  key={`${i}-${j}`}
                  x1={positions[i].x}
                  y1={positions[i].y}
                  x2={positions[j].x}
                  y2={positions[j].y}
                  stroke={isInCycle ? '#10b981' : '#cbd5e1'}
                  strokeWidth={isInCycle ? 3 : 1.5}
                />
              );
            })}
            {[{x:200, y:100}, {x:150, y:250}, {x:250, y:250}, {x:200, y:200}].map((pos, i) => (
              <circle key={i} cx={pos.x} cy={pos.y} r={8} fill="#10b981" stroke="white" strokeWidth={2} />
            ))}
          </>
        );
      case 'cube':
        return (
          <>
            {[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].map(([i,j]) => {
              const positions = [
                {x:140,y:140}, {x:260,y:140}, {x:260,y:260}, {x:140,y:260},
                {x:180,y:100}, {x:300,y:100}, {x:300,y:220}, {x:180,y:220}
              ];
              const isInCycle = cycle.some((node, idx) => 
                idx < cycle.length - 1 && 
                ((cycle[idx] === i && cycle[idx + 1] === j) || 
                 (cycle[idx] === j && cycle[idx + 1] === i))
              );
              return (
                <line
                  key={`${i}-${j}`}
                  x1={positions[i].x}
                  y1={positions[i].y}
                  x2={positions[j].x}
                  y2={positions[j].y}
                  stroke={isInCycle ? '#10b981' : '#cbd5e1'}
                  strokeWidth={isInCycle ? 3 : 1.5}
                />
              );
            })}
            {[
              {x:140,y:140}, {x:260,y:140}, {x:260,y:260}, {x:140,y:260},
              {x:180,y:100}, {x:300,y:100}, {x:300,y:220}, {x:180,y:220}
            ].map((pos, i) => (
              <circle key={i} cx={pos.x} cy={pos.y} r={6} fill="#10b981" stroke="white" strokeWidth={2} />
            ))}
          </>
        );
      case 'octahedron':
        return (
          <>
            {[0,1,2,3,4,5].map(i => {
              const angle = (i / 4) * 2 * Math.PI;
              const positions = i < 4 ? 
                {x: 200 + 100*Math.cos(angle), y: 200 + 100*Math.sin(angle)} :
                i === 4 ? {x:200, y:120} : {x:200, y:280};
              
              if (i < 4) {
                const nextAngle = ((i+1) / 4) * 2 * Math.PI;
                const nextPos = {x: 200 + 100*Math.cos(nextAngle), y: 200 + 100*Math.sin(nextAngle)};
                return (
                  <g key={`rim-${i}`}>
                    <line x1={positions.x} y1={positions.y} x2={nextPos.x} y2={nextPos.y} stroke="#cbd5e1" strokeWidth={1.5} />
                    <line x1={200} y1={120} x2={positions.x} y2={positions.y} stroke="#cbd5e1" strokeWidth={1.5} />
                    <line x1={200} y1={280} x2={positions.x} y2={positions.y} stroke="#cbd5e1" strokeWidth={1.5} />
                  </g>
                );
              }
              return null;
            })}
            {/* Hamiltonian cycle highlight */}
            {cycle.map((node, idx) => {
              if (idx < cycle.length - 1) {
                const positions = [0,1,2,3].map(i => {
                  const angle = (i / 4) * 2 * Math.PI;
                  return {x: 200 + 100*Math.cos(angle), y: 200 + 100*Math.sin(angle)};
                });
                positions.push({x:200, y:120}, {x:200, y:280});
                
                return (
                  <line
                    key={`cycle-${idx}`}
                    x1={positions[node].x}
                    y1={positions[node].y}
                    x2={positions[cycle[idx+1]].x}
                    y2={positions[cycle[idx+1]].y}
                    stroke="#10b981"
                    strokeWidth={3}
                  />
                );
              }
              return null;
            })}
            {[0,1,2,3].map(i => {
              const angle = (i / 4) * 2 * Math.PI;
              return (
                <circle
                  key={i}
                  cx={200 + 100*Math.cos(angle)}
                  cy={200 + 100*Math.sin(angle)}
                  r={6}
                  fill="#10b981"
                  stroke="white"
                  strokeWidth={2}
                />
              );
            })}
            <circle cx={200} cy={120} r={6} fill="#10b981" stroke="white" strokeWidth={2} />
            <circle cx={200} cy={280} r={6} fill="#10b981" stroke="white" strokeWidth={2} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-emerald-200 overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          哈密尔顿路径与回路
        </h3>
        <p className="text-emerald-100 text-sm">
          经过所有节点恰好一次
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择柏拉图图查看哈密尔顿回路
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
              className="mb-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border-2 border-emerald-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🔄</span>
                <div>
                  <h4 className="font-bold text-emerald-800 mb-2">哈密尔顿问题</h4>
                  <ul className="text-sm text-emerald-700 space-y-1">
                    <li>• <strong>哈密尔顿路径：</strong>经过每个节点恰好一次</li>
                    <li>• <strong>哈密尔顿回路：</strong>路径起点和终点相同</li>
                    <li>• <strong>NP完全问题：</strong>无多项式时间算法</li>
                    <li>• <strong>柏拉图图：</strong>都存在哈密尔顿回路</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {graphType === 'tetrahedron' ? '正四面体图' :
               graphType === 'cube' ? '正六面体图' :
               graphType === 'octahedron' ? '正八面体图' :
               graphType === 'dodecahedron' ? '正十二面体图' : '正二十面体图'}
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={graphType}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderGraph(graphType)}
                </motion.g>
              </AnimatePresence>
            </svg>

            <div className="mt-4 text-center">
              <div className="text-sm text-slate-600 mb-2">哈密尔顿回路</div>
              <div className="text-xs text-emerald-700 font-mono">
                经过所有节点，回到起点
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
            <h4 className="font-semibold text-emerald-800 mb-4">柏拉图图</h4>

            <div className="space-y-2">
              {[
                { value: 'tetrahedron', label: '正四面体图', nodes: 4, icon: '🔺' },
                { value: 'cube', label: '正六面体图', nodes: 8, icon: '🧊' },
                { value: 'octahedron', label: '正八面体图', nodes: 6, icon: '💎' }
              ].map(graph => (
                <motion.button
                  key={graph.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setGraphType(graph.value as GraphType)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                    graphType === graph.value
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{graph.icon}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{graph.label}</div>
                      <div className={`text-xs ${graphType === graph.value ? 'text-emerald-100' : 'text-slate-500'}`}>
                        {graph.nodes}个节点
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-lg p-4 border border-emerald-200">
              <div className="text-sm font-semibold text-emerald-700 mb-3">问题难度</div>
              <div className="text-sm text-slate-700 space-y-2">
                <div>• <strong>判定问题：</strong>NP完全</div>
                <div>• <strong>构造问题：</strong>NP困难</div>
                <div>• <strong>计数问题：</strong>#P完全</div>
                <div className="pt-2 text-xs text-slate-500">
                  没有已知的多项式时间算法
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-4 border border-teal-200">
              <div className="text-sm font-semibold text-teal-700 mb-2">💻 NetworkX</div>
              <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs">
                # 判断是否为哈密尔顿图较困难<br/>
                # NetworkX没有直接函数<br/>
                # 需要回溯算法求解
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 对比欧拉路径</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>欧拉：</strong>经过所有<strong>边</strong></div>
              <div>• <strong>哈密尔顿：</strong>经过所有<strong>节点</strong></div>
              <div>• <strong>欧拉：</strong>有高效判定算法</div>
              <div>• <strong>哈密尔顿：</strong>NP完全问题</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📊 柏拉图图特性</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• 所有柏拉图图都是<strong>哈密尔顿图</strong></div>
              <div>• 高度对称的结构</div>
              <div>• 都是平面图</div>
              <div>• 都是正则图</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔗 实际应用</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>DNA测序：</strong>片段组装</div>
              <div>• <strong>芯片设计：</strong>布线优化</div>
              <div>• <strong>游戏设计：</strong>关卡遍历</div>
              <div>• <strong>TSP：</strong>旅行商问题基础</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-2xl">⚠️</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">哈密尔顿问题的难度</div>
              <div className="text-sm text-yellow-800 space-y-1">
                <p>
                  判断一个图是否存在哈密尔顿路径或回路是<strong>NP完全问题</strong>。
                  这意味着目前没有已知的高效算法可以在多项式时间内解决这个问题。
                  与欧拉路径（可以通过检查节点度数在O(V+E)时间内判断）不同，
                  哈密尔顿问题通常需要指数级时间复杂度的回溯或动态规划算法。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
