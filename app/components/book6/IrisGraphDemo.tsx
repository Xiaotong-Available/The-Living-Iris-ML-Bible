'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'all' | 'filtered' | 'matrix' | 'histogram';

export default function IrisGraphDemo() {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [showGuide, setShowGuide] = useState(false);

  const generateIrisData = () => {
    const data: Array<{ x: number; y: number; label: number }> = [];
    
    for (let i = 0; i < 50; i++) {
      data.push({ 
        x: 100 + Math.random() * 100, 
        y: 100 + Math.random() * 100, 
        label: 0 
      });
    }
    for (let i = 0; i < 50; i++) {
      data.push({ 
        x: 250 + Math.random() * 100, 
        y: 200 + Math.random() * 100, 
        label: 1 
      });
    }
    for (let i = 0; i < 50; i++) {
      data.push({ 
        x: 350 + Math.random() * 100, 
        y: 100 + Math.random() * 100, 
        label: 2 
      });
    }
    
    return data;
  };

  const irisData = useMemo(() => generateIrisData(), []);
  
  const { allEdges, filteredEdges } = useMemo(() => {
    const all: Array<[number, number, number]> = [];
    const filtered: Array<[number, number, number]> = [];
    
    irisData.forEach((p1, i) => {
      irisData.forEach((p2, j) => {
        if (i < j) {
          const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
          all.push([i, j, dist]);
          if (dist < 80) {
            filtered.push([i, j, dist]);
          }
        }
      });
    });
    return { allEdges: all, filteredEdges: filtered };
  }, [irisData]);

  const distanceHistogram = useMemo(() => {
    const distances = allEdges.map(([, , dist]) => dist);
    const bins = 15;
    const max = Math.max(...distances);
    const binWidth = max / bins;
    const histogram = new Array(bins).fill(0);
    
    distances.forEach(d => {
      const binIndex = Math.min(Math.floor(d / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    return histogram.map((count, i) => ({
      x: i * binWidth,
      count,
      normalized: count / distances.length
    }));
  }, [allEdges]);

  const colorMapping = {
    0: '#3b82f6',
    1: '#ef4444',
    2: '#10b981'
  };

  const getEdgeColor = (dist: number) => {
    const hue = (1 - dist / 500) * 240;
    return `hsl(${hue}, 70%, 60%)`;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-teal-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          鸢尾花数据欧氏距离图
        </h3>
        <p className="text-cyan-100 text-sm">
          基于欧氏距离矩阵构造图
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的可视化模式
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
              className="mb-6 bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-5 border-2 border-cyan-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🌸
                </motion.span>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-2">图就是矩阵，矩阵就是图</h4>
                  <ul className="text-sm text-cyan-700 space-y-1">
                    <li>• <strong>欧氏距离矩阵：</strong>计算150个样本两两之间的距离</li>
                    <li>• <strong>构造图：</strong>用距离矩阵创建无向图</li>
                    <li>• <strong>边过滤：</strong>只保留距离小于阈值的边</li>
                    <li>• <strong>颜色编码：</strong>边的颜色反映距离大小</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {viewMode === 'all' ? '图8(a)：所有边' :
               viewMode === 'filtered' ? '图8(b)：过滤后的边' :
               viewMode === 'matrix' ? '图9(a)：欧氏距离矩阵' : '图9(b)：距离直方图'}
            </h4>
            
            {(viewMode === 'all' || viewMode === 'filtered') && (
              <svg width="500" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
                {(viewMode === 'all' ? allEdges : filteredEdges).map(([i, j, dist], idx) => {
                  const p1 = irisData[i];
                  const p2 = irisData[j];
                  
                  return (
                    <line
                      key={`edge-${i}-${j}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={getEdgeColor(dist)}
                      strokeWidth={0.3}
                      opacity={0.4}
                    />
                  );
                })}

                {irisData.map((point, idx) => (
                  <circle
                    key={`node-${idx}`}
                    cx={point.x}
                    cy={point.y}
                    r={2.5}
                    fill={colorMapping[point.label as keyof typeof colorMapping]}
                  />
                ))}
              </svg>
            )}

            {viewMode === 'matrix' && (
              <div className="mx-auto" style={{ width: 400, height: 400 }}>
                <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
                  {irisData.map((p1, i) => 
                    irisData.map((p2, j) => {
                      const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
                      const color = getEdgeColor(dist);
                      const size = 400 / 150;
                      
                      return (
                        <rect
                          key={`cell-${i}-${j}`}
                          x={j * size}
                          y={i * size}
                          width={size}
                          height={size}
                          fill={color}
                        />
                      );
                    })
                  )}
                  
                  {[0, 50, 100, 150].map(i => (
                    <line
                      key={`h-${i}`}
                      x1={0}
                      y1={i * 400 / 150}
                      x2={400}
                      y2={i * 400 / 150}
                      stroke="white"
                      strokeWidth={1}
                    />
                  ))}
                  {[0, 50, 100, 150].map(i => (
                    <line
                      key={`v-${i}`}
                      x1={i * 400 / 150}
                      y1={0}
                      x2={i * 400 / 150}
                      y2={400}
                      stroke="white"
                      strokeWidth={1}
                    />
                  ))}
                </svg>
                <div className="text-xs text-center text-slate-600 mt-2">
                  150×150 距离矩阵，三个品种各50个样本
                </div>
              </div>
            )}

            {viewMode === 'histogram' && (
              <div className="mx-auto" style={{ width: 450, height: 350 }}>
                <svg width="450" height="350" className="mx-auto bg-white rounded-lg border border-slate-200">
                  <text x="225" y="25" textAnchor="middle" className="text-sm font-semibold fill-slate-700">
                    11135个欧氏距离的分布
                  </text>
                  
                  {distanceHistogram.map((bin, i) => {
                    const barWidth = 380 / distanceHistogram.length;
                    const barHeight = bin.normalized * 300;
                    
                    return (
                      <g key={`bar-${i}`}>
                        <rect
                          x={35 + i * barWidth}
                          y={320 - barHeight}
                          width={barWidth - 2}
                          height={barHeight}
                          fill="#3b82f6"
                          opacity={0.8}
                        />
                        <text
                          x={35 + i * barWidth + barWidth / 2}
                          y={335}
                          textAnchor="middle"
                          className="text-xs fill-slate-600"
                        >
                          {i % 3 === 0 ? Math.round(bin.x) : ''}
                        </text>
                      </g>
                    );
                  })}
                  
                  <text x="225" y="345" textAnchor="middle" className="text-xs fill-slate-600">
                    欧氏距离 (像素单位)
                  </text>
                  
                  <text x="15" y="30" className="text-xs fill-slate-600">PDF</text>
                </svg>
                <div className="text-xs text-center text-slate-600 mt-2">
                  150 × 149 / 2 = 11135 个距离值
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-xl p-6 border border-cyan-200">
            <h4 className="font-semibold text-cyan-800 mb-4">可视化模式</h4>

            <div className="space-y-3 mb-6">
              {[
                { value: 'all', label: '📊 所有边', desc: '图8(a)：显示所有22500个连接' },
                { value: 'filtered', label: '🔍 过滤边', desc: '图8(b)：只保留距离<80的边' },
                { value: 'matrix', label: '🔥 距离矩阵', desc: '图9(a)：150×150热力图' },
                { value: 'histogram', label: '📈 距离分布', desc: '图9(b)：11135个距离的直方图' }
              ].map(mode => (
                <motion.button
                  key={mode.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setViewMode(mode.value as ViewMode)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    viewMode === mode.value
                      ? 'bg-cyan-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  <div className="font-semibold">{mode.label}</div>
                  <div className={`text-xs mt-1 ${
                    viewMode === mode.value ? 'text-cyan-100' : 'text-slate-500'
                  }`}>
                    {mode.desc}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <div className="text-sm font-semibold text-cyan-700 mb-2">统计信息</div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">样本数：</span>
                  <span className="font-bold text-cyan-700">150</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">总边数：</span>
                  <span className="font-bold text-cyan-700">{allEdges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">过滤后边数：</span>
                  <span className="font-bold text-cyan-700">{filteredEdges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">距离矩阵：</span>
                  <span className="font-bold text-cyan-700">150×150</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 NetworkX 代码</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-blue-200 font-mono text-xs">
                from sklearn.datasets import load_iris
              </div>
              <div className="bg-white rounded p-2 border border-cyan-200 font-mono text-xs">
                from sklearn.metrics.pairwise import euclidean_distances
              </div>
              <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                D = euclidean_distances(data)
              </div>
              <div className="bg-white rounded p-2 border border-blue-200 font-mono text-xs">
                G = nx.Graph(D, nodetype=int)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🔍 边的过滤</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-green-200 font-mono text-xs">
                edge_kept = [(u, v) for (u, v, d) in G.edges(data=True) if d["weight"] &lt;= 0.5]
              </div>
              <p className="mt-2 text-xs">
                使用列表生成式过滤边，只保留距离小于阈值的边，可以减少噪声，突出局部结构。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">📐 矩阵分析</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>对角线：</strong>150个零（自己到自己）</div>
              <div>• <strong>对称性：</strong>距离矩阵是对称的</div>
              <div>• <strong>有效值：</strong>上三角11135个</div>
              <div>• <strong>公式：</strong>150 × 149 / 2</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">图就是矩阵，矩阵就是图</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>欧氏距离矩阵</strong>可以直接用于创建图：每个样本是节点，距离是边权重</div>
                <div>• <strong>邻接矩阵</strong>反映图的连接关系：A[i,j]=1表示节点i和j相连</div>
                <div>• <strong>度矩阵</strong>记录每个节点的度数：D[i,i]=deg(i)</div>
                <div>• <strong>拉普拉斯矩阵</strong>用于图的谱分析：L = D - A</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
