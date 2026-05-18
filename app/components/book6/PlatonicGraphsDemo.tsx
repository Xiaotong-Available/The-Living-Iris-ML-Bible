'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type PlatonicType = 'tetrahedron' | 'cube' | 'octahedron' | 'dodecahedron' | 'icosahedron';

export default function PlatonicGraphsDemo() {
  const [graphType, setGraphType] = useState<PlatonicType>('tetrahedron');
  const [showGuide, setShowGuide] = useState(false);

  const platonicInfo = {
    tetrahedron: { name: '正四面体图', nodes: 4, edges: 6, func: 'tetrahedral_graph()' },
    cube: { name: '正六面体图', nodes: 8, edges: 12, func: 'cubical_graph()' },
    octahedron: { name: '正八面体图', nodes: 6, edges: 12, func: 'octahedral_graph()' },
    dodecahedron: { name: '正十二面体图', nodes: 20, edges: 30, func: 'dodecahedral_graph()' },
    icosahedron: { name: '正二十面体图', nodes: 12, edges: 30, func: 'icosahedral_graph()' }
  };

  const renderGraph = (type: PlatonicType) => {
    switch (type) {
      case 'tetrahedron':
        return (
          <>
            {[[0,1], [0,2], [0,3], [1,2], [1,3], [2,3]].map(([i,j]) => {
              const positions = [
                {x:200, y:100}, {x:150, y:250}, {x:250, y:250}, {x:200, y:200}
              ];
              return (
                <line
                  key={`${i}-${j}`}
                  x1={positions[i].x}
                  y1={positions[i].y}
                  x2={positions[j].x}
                  y2={positions[j].y}
                  stroke="#ef4444"
                  strokeWidth={2}
                />
              );
            })}
            {[{x:200, y:100}, {x:150, y:250}, {x:250, y:250}, {x:200, y:200}].map((pos, i) => (
              <circle key={i} cx={pos.x} cy={pos.y} r={8} fill="#ef4444" />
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
              return (
                <line
                  key={`${i}-${j}`}
                  x1={positions[i].x}
                  y1={positions[i].y}
                  x2={positions[j].x}
                  y2={positions[j].y}
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
              );
            })}
            {[
              {x:140,y:140}, {x:260,y:140}, {x:260,y:260}, {x:140,y:260},
              {x:180,y:100}, {x:300,y:100}, {x:300,y:220}, {x:180,y:220}
            ].map((pos, i) => (
              <circle key={i} cx={pos.x} cy={pos.y} r={6} fill="#3b82f6" />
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
                    <line x1={positions.x} y1={positions.y} x2={nextPos.x} y2={nextPos.y} stroke="#10b981" strokeWidth={2} />
                    <line x1={200} y1={120} x2={positions.x} y2={positions.y} stroke="#10b981" strokeWidth={2} />
                    <line x1={200} y1={280} x2={positions.x} y2={positions.y} stroke="#10b981" strokeWidth={2} />
                  </g>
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
                />
              );
            })}
            <circle cx={200} cy={120} r={6} fill="#10b981" />
            <circle cx={200} cy={280} r={6} fill="#10b981" />
          </>
        );
      case 'dodecahedron':
        return (
          <>
            {Array.from({ length: 20 }, (_, i) => {
              const angle = (i / 20) * 2 * Math.PI;
              const radius = i % 2 === 0 ? 120 : 80;
              return (
                <circle
                  key={i}
                  cx={200 + radius * Math.cos(angle)}
                  cy={200 + radius * Math.sin(angle)}
                  r={4}
                  fill="#f59e0b"
                />
              );
            })}
            {Array.from({ length: 20 }, (_, i) => {
              const angle1 = (i / 20) * 2 * Math.PI;
              const angle2 = ((i + 1) / 20) * 2 * Math.PI;
              const r1 = i % 2 === 0 ? 120 : 80;
              const r2 = (i + 1) % 2 === 0 ? 120 : 80;
              return (
                <line
                  key={`edge-${i}`}
                  x1={200 + r1 * Math.cos(angle1)}
                  y1={200 + r1 * Math.sin(angle1)}
                  x2={200 + r2 * Math.cos(angle2)}
                  y2={200 + r2 * Math.sin(angle2)}
                  stroke="#f59e0b"
                  strokeWidth={1}
                />
              );
            })}
          </>
        );
      case 'icosahedron':
        return (
          <>
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i / 12) * 2 * Math.PI;
              const radius = 100;
              return (
                <circle
                  key={i}
                  cx={200 + radius * Math.cos(angle)}
                  cy={200 + radius * Math.sin(angle)}
                  r={5}
                  fill="#8b5cf6"
                />
              );
            })}
            {Array.from({ length: 12 }, (_, i) => {
              const angle1 = (i / 12) * 2 * Math.PI;
              const angle2 = ((i + 1) / 12) * 2 * Math.PI;
              const angle3 = ((i + 2) / 12) * 2 * Math.PI;
              return (
                <g key={`edges-${i}`}>
                  <line
                    x1={200 + 100 * Math.cos(angle1)}
                    y1={200 + 100 * Math.sin(angle1)}
                    x2={200 + 100 * Math.cos(angle2)}
                    y2={200 + 100 * Math.sin(angle2)}
                    stroke="#8b5cf6"
                    strokeWidth={1}
                  />
                  <line
                    x1={200 + 100 * Math.cos(angle1)}
                    y1={200 + 100 * Math.sin(angle1)}
                    x2={200 + 100 * Math.cos(angle3)}
                    y2={200 + 100 * Math.sin(angle3)}
                    stroke="#8b5cf6"
                    strokeWidth={1}
                  />
                </g>
              );
            })}
          </>
        );
      default:
        return null;
    }
  };

  const info = platonicInfo[graphType];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          柏拉图图
        </h3>
        <p className="text-indigo-100 text-sm">
          基于五个正多面体的图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的柏拉图图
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
              className="mb-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border-2 border-indigo-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">🔷</span>
                <div>
                  <h4 className="font-bold text-indigo-800 mb-2">柏拉图图的来源</h4>
                  <p className="text-sm text-indigo-700">
                    柏拉图图基于五个正多面体（柏拉图立体）的骨架。
                    这些正多面体的每个面全等，均为正多边形。
                    柏拉图图都是平面图，可以在平面上绘制而边不交叉。
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {info.name}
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

            <div className="mt-4 bg-gradient-to-r from-slate-50 to-white rounded-lg p-3 border">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-slate-600">节点数：</div>
                <div className="font-bold text-slate-800">{info.nodes}</div>
                <div className="text-slate-600">边数：</div>
                <div className="font-bold text-slate-800">{info.edges}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
            <h4 className="font-semibold text-indigo-800 mb-4">柏拉图图</h4>

            <div className="space-y-2">
              {[
                { value: 'tetrahedron', label: '正四面体', icon: '🔺' },
                { value: 'cube', label: '正六面体（立方体）', icon: '🧊' },
                { value: 'octahedron', label: '正八面体', icon: '💎' },
                { value: 'dodecahedron', label: '正十二面体', icon: '⚽' },
                { value: 'icosahedron', label: '正二十面体', icon: '🌐' }
              ].map(graph => (
                <motion.button
                  key={graph.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setGraphType(graph.value as PlatonicType)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                    graphType === graph.value
                      ? 'bg-indigo-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{graph.icon}</span>
                    <span className="font-semibold text-sm">{graph.label}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-lg p-4 border border-indigo-200">
              <div className="text-sm font-semibold text-indigo-700 mb-2">💻 NetworkX代码</div>
              <div className="bg-slate-900 rounded p-3 text-green-400 font-mono text-xs">
                nx.{info.func}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 柏拉图图统计</h4>
            <div className="text-xs text-slate-700">
              <table className="w-full">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="p-2 text-left">图</th>
                    <th className="p-2 text-center">节点</th>
                    <th className="p-2 text-center">边</th>
                  </tr>
                </thead>
                <tbody className="text-xs">
                  {Object.entries(platonicInfo).map(([key, value]) => (
                    <tr key={key} className="border-b">
                      <td className="p-2">{value.name}</td>
                      <td className="p-2 text-center">{value.nodes}</td>
                      <td className="p-2 text-center">{value.edges}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🔷 正多面体</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>定义：</strong>每个面都是全等的正多边形</div>
              <div>• <strong>数量：</strong>只有5种正多面体</div>
              <div>• <strong>对称性：</strong>高度对称的几何体</div>
              <div>• <strong>平面性：</strong>都可平面化</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 平面图</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>定义：</strong>边不交叉的图</div>
              <div>• <strong>判断：</strong>nx.is_planar(G)</div>
              <div>• <strong>平面化：</strong>nx.planar_layout(G)</div>
              <div>• 所有柏拉图图都是平面图</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
