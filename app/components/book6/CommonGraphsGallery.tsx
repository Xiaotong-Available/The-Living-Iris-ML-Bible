'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type GraphType = 'barbell' | 'wheel' | 'star' | 'complete' | 'bipartite' | 'cycle' | 'path' | 'lollipop' | 'ladder';

export default function CommonGraphsGallery() {
  const [selectedGraph, setSelectedGraph] = useState<GraphType>('complete');
  const [showGuide, setShowGuide] = useState(false);

  const graphs = [
    { type: 'barbell', name: '哑铃图', func: 'barbell_graph()', icon: '🏋️' },
    { type: 'wheel', name: '轮图', func: 'wheel_graph()', icon: '🎡' },
    { type: 'star', name: '星图', func: 'star_graph()', icon: '⭐' },
    { type: 'complete', name: '完全图', func: 'complete_graph()', icon: '🔷' },
    { type: 'bipartite', name: '二分图', func: 'complete_bipartite_graph()', icon: '🔲' },
    { type: 'cycle', name: '循环图', func: 'cycle_graph()', icon: '🔄' },
    { type: 'path', name: '路径图', func: 'path_graph()', icon: '➡️' },
    { type: 'lollipop', name: '棒棒糖图', func: 'lollipop_graph()', icon: '🍭' },
    { type: 'ladder', name: '梯子图', func: 'ladder_graph()', icon: '🪜' }
  ];

  const renderGraph = (type: GraphType) => {
    switch (type) {
      case 'barbell':
        return (
          <>
            {/* Left complete graph */}
            {[0, 1, 2, 3].map((i) =>
              [0, 1, 2, 3].map((j) => {
                if (i < j) {
                  const angle1 = (i / 4) * 2 * Math.PI;
                  const angle2 = (j / 4) * 2 * Math.PI;
                  return (
                    <line
                      key={`left-${i}-${j}`}
                      x1={100 + 40 * Math.cos(angle1)}
                      y1={200 + 40 * Math.sin(angle1)}
                      x2={100 + 40 * Math.cos(angle2)}
                      y2={200 + 40 * Math.sin(angle2)}
                      stroke="#3b82f6"
                      strokeWidth={1.5}
                    />
                  );
                }
                return null;
              })
            )}
            {/* Bridge */}
            <line x1={140} y1={200} x2={260} y2={200} stroke="#3b82f6" strokeWidth={1.5} />
            {/* Right complete graph */}
            {[0, 1, 2, 3].map((i) =>
              [0, 1, 2, 3].map((j) => {
                if (i < j) {
                  const angle1 = (i / 4) * 2 * Math.PI;
                  const angle2 = (j / 4) * 2 * Math.PI;
                  return (
                    <line
                      key={`right-${i}-${j}`}
                      x1={300 + 40 * Math.cos(angle1)}
                      y1={200 + 40 * Math.sin(angle1)}
                      x2={300 + 40 * Math.cos(angle2)}
                      y2={200 + 40 * Math.sin(angle2)}
                      stroke="#3b82f6"
                      strokeWidth={1.5}
                    />
                  );
                }
                return null;
              })
            )}
            {/* Nodes */}
            {[0, 1, 2, 3].map((i) => {
              const angle = (i / 4) * 2 * Math.PI;
              return (
                <React.Fragment key={`nodes-${i}`}>
                  <circle cx={100 + 40 * Math.cos(angle)} cy={200 + 40 * Math.sin(angle)} r={6} fill="#3b82f6" />
                  <circle cx={300 + 40 * Math.cos(angle)} cy={200 + 40 * Math.sin(angle)} r={6} fill="#3b82f6" />
                </React.Fragment>
              );
            })}
          </>
        );
      case 'wheel':
        return (
          <>
            {/* Center to rim */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const angle = (i / 6) * 2 * Math.PI;
              return (
                <line
                  key={`spoke-${i}`}
                  x1={200}
                  y1={200}
                  x2={200 + 80 * Math.cos(angle)}
                  y2={200 + 80 * Math.sin(angle)}
                  stroke="#10b981"
                  strokeWidth={1.5}
                />
              );
            })}
            {/* Rim */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const angle1 = (i / 6) * 2 * Math.PI;
              const angle2 = ((i + 1) / 6) * 2 * Math.PI;
              return (
                <line
                  key={`rim-${i}`}
                  x1={200 + 80 * Math.cos(angle1)}
                  y1={200 + 80 * Math.sin(angle1)}
                  x2={200 + 80 * Math.cos(angle2)}
                  y2={200 + 80 * Math.sin(angle2)}
                  stroke="#10b981"
                  strokeWidth={1.5}
                />
              );
            })}
            {/* Nodes */}
            <circle cx={200} cy={200} r={8} fill="#ef4444" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const angle = (i / 6) * 2 * Math.PI;
              return (
                <circle
                  key={`node-${i}`}
                  cx={200 + 80 * Math.cos(angle)}
                  cy={200 + 80 * Math.sin(angle)}
                  r={6}
                  fill="#10b981"
                />
              );
            })}
          </>
        );
      case 'star':
        return (
          <>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const angle = (i / 7) * 2 * Math.PI;
              return (
                <line
                  key={`star-${i}`}
                  x1={200}
                  y1={200}
                  x2={200 + 100 * Math.cos(angle)}
                  y2={200 + 100 * Math.sin(angle)}
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                />
              );
            })}
            <circle cx={200} cy={200} r={10} fill="#ef4444" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const angle = (i / 7) * 2 * Math.PI;
              return (
                <circle
                  key={`node-${i}`}
                  cx={200 + 100 * Math.cos(angle)}
                  cy={200 + 100 * Math.sin(angle)}
                  r={6}
                  fill="#f59e0b"
                />
              );
            })}
          </>
        );
      case 'complete':
        return (
          <>
            {[0, 1, 2, 3, 4, 5].map((i) =>
              [0, 1, 2, 3, 4, 5].map((j) => {
                if (i < j) {
                  const angle1 = (i / 6) * 2 * Math.PI;
                  const angle2 = (j / 6) * 2 * Math.PI;
                  return (
                    <line
                      key={`${i}-${j}`}
                      x1={200 + 100 * Math.cos(angle1)}
                      y1={200 + 100 * Math.sin(angle1)}
                      x2={200 + 100 * Math.cos(angle2)}
                      y2={200 + 100 * Math.sin(angle2)}
                      stroke="#8b5cf6"
                      strokeWidth={1}
                    />
                  );
                }
                return null;
              })
            )}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const angle = (i / 6) * 2 * Math.PI;
              return (
                <circle
                  key={`node-${i}`}
                  cx={200 + 100 * Math.cos(angle)}
                  cy={200 + 100 * Math.sin(angle)}
                  r={6}
                  fill="#8b5cf6"
                />
              );
            })}
          </>
        );
      case 'bipartite':
        return (
          <>
            {[0, 1, 2].map((i) =>
              [0, 1, 2, 3].map((j) => (
                <line
                  key={`${i}-${j}`}
                  x1={120}
                  y1={100 + i * 70}
                  x2={280}
                  y2={80 + j * 60}
                  stroke="#ec4899"
                  strokeWidth={1.5}
                />
              ))
            )}
            {[0, 1, 2].map((i) => (
              <circle key={`left-${i}`} cx={120} cy={100 + i * 70} r={8} fill="#3b82f6" />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <circle key={`right-${i}`} cx={280} cy={80 + i * 60} r={8} fill="#f59e0b" />
            ))}
          </>
        );
      case 'cycle':
        return (
          <>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const angle1 = (i / 7) * 2 * Math.PI;
              const angle2 = ((i + 1) / 7) * 2 * Math.PI;
              return (
                <line
                  key={`edge-${i}`}
                  x1={200 + 100 * Math.cos(angle1)}
                  y1={200 + 100 * Math.sin(angle1)}
                  x2={200 + 100 * Math.cos(angle2)}
                  y2={200 + 100 * Math.sin(angle2)}
                  stroke="#06b6d4"
                  strokeWidth={2}
                />
              );
            })}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const angle = (i / 7) * 2 * Math.PI;
              return (
                <circle
                  key={`node-${i}`}
                  cx={200 + 100 * Math.cos(angle)}
                  cy={200 + 100 * Math.sin(angle)}
                  r={6}
                  fill="#06b6d4"
                />
              );
            })}
          </>
        );
      case 'path':
        return (
          <>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              if (i < 6) {
                return (
                  <line
                    key={`edge-${i}`}
                    x1={80 + i * 40}
                    y1={200}
                    x2={120 + i * 40}
                    y2={200}
                    stroke="#14b8a6"
                    strokeWidth={2}
                  />
                );
              }
              return null;
            })}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle key={`node-${i}`} cx={80 + i * 40} cy={200} r={6} fill="#14b8a6" />
            ))}
          </>
        );
      case 'lollipop':
        return (
          <>
            {/* Complete graph part */}
            {[0, 1, 2, 3].map((i) =>
              [0, 1, 2, 3].map((j) => {
                if (i < j) {
                  const angle1 = (i / 4) * 2 * Math.PI;
                  const angle2 = (j / 4) * 2 * Math.PI;
                  return (
                    <line
                      key={`complete-${i}-${j}`}
                      x1={130 + 50 * Math.cos(angle1)}
                      y1={200 + 50 * Math.sin(angle1)}
                      x2={130 + 50 * Math.cos(angle2)}
                      y2={200 + 50 * Math.sin(angle2)}
                      stroke="#a855f7"
                      strokeWidth={1.5}
                    />
                  );
                }
                return null;
              })
            )}
            {/* Stick */}
            <line x1={180} y1={200} x2={240} y2={200} stroke="#a855f7" strokeWidth={2} />
            <line x1={240} y1={200} x2={270} y2={200} stroke="#a855f7" strokeWidth={2} />
            {/* Nodes */}
            {[0, 1, 2, 3].map((i) => {
              const angle = (i / 4) * 2 * Math.PI;
              return (
                <circle
                  key={`node-${i}`}
                  cx={130 + 50 * Math.cos(angle)}
                  cy={200 + 50 * Math.sin(angle)}
                  r={6}
                  fill="#a855f7"
                />
              );
            })}
            <circle cx={240} cy={200} r={6} fill="#a855f7" />
            <circle cx={270} cy={200} r={6} fill="#a855f7" />
          </>
        );
      case 'ladder':
        return (
          <>
            {/* Horizontal rungs */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={`rung-${i}`}
                x1={80 + i * 50}
                y1={150}
                x2={80 + i * 50}
                y2={250}
                stroke="#ef4444"
                strokeWidth={2}
              />
            ))}
            {/* Top rail */}
            {[0, 1, 2, 3].map((i) => (
              <line
                key={`top-${i}`}
                x1={80 + i * 50}
                y1={150}
                x2={130 + i * 50}
                y2={150}
                stroke="#ef4444"
                strokeWidth={2}
              />
            ))}
            {/* Bottom rail */}
            {[0, 1, 2, 3].map((i) => (
              <line
                key={`bottom-${i}`}
                x1={80 + i * 50}
                y1={250}
                x2={130 + i * 50}
                y2={250}
                stroke="#ef4444"
                strokeWidth={2}
              />
            ))}
            {/* Nodes */}
            {[0, 1, 2, 3, 4].map((i) => (
              <React.Fragment key={`nodes-${i}`}>
                <circle cx={80 + i * 50} cy={150} r={6} fill="#ef4444" />
                <circle cx={80 + i * 50} cy={250} r={6} fill="#ef4444" />
              </React.Fragment>
            ))}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          常见图类型
        </h3>
        <p className="text-purple-100 text-sm">
          NetworkX中的常见图结构
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的图类型查看结构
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
                <span className="text-3xl">📊</span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">图的分类</h4>
                  <p className="text-sm text-purple-700">
                    NetworkX提供了丰富的图类型，每种图都有独特的结构和应用场景。
                    通过可视化这些图，可以更好地理解它们的特性和用途。
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {graphs.find(g => g.type === selectedGraph)?.name}
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              <AnimatePresence mode="wait">
                <motion.g
                  key={selectedGraph}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderGraph(selectedGraph)}
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4">图类型</h4>

            <div className="grid grid-cols-3 gap-2">
              {graphs.map(graph => (
                <motion.button
                  key={graph.type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedGraph(graph.type as GraphType)}
                  className={`px-3 py-3 rounded-lg text-sm transition-all ${
                    selectedGraph === graph.type
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{graph.icon}</div>
                  <div className="font-semibold text-xs">{graph.name}</div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-lg p-4 border border-purple-200">
              <div className="text-sm font-semibold text-purple-700 mb-2">NetworkX函数</div>
              <div className="font-mono text-xs bg-slate-900 text-green-400 p-3 rounded">
                nx.{graphs.find(g => g.type === selectedGraph)?.func}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🎯 应用场景</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>完全图：</strong>全连接网络</div>
              <div>• <strong>星图：</strong>中心化网络、服务器架构</div>
              <div>• <strong>循环图：</strong>环形拓扑</div>
              <div>• <strong>树：</strong>层次结构、决策树</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">📊 图的特性</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>节点数：</strong>图的阶</div>
              <div>• <strong>边数：</strong>图的大小</div>
              <div>• <strong>度：</strong>节点连接数</div>
              <div>• <strong>连通性：</strong>节点可达性</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🔗 特殊结构</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>哑铃图：</strong>两个完全图+桥</div>
              <div>• <strong>轮图：</strong>中心+循环</div>
              <div>• <strong>棒棒糖图：</strong>完全图+路径</div>
              <div>• <strong>梯子图：</strong>两条平行路径</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
