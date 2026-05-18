'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type VisMode = 'separate' | 'iris' | 'directed' | 'degree' | 'colorbar' | 'labels';

export default function AdvancedVisualizationDemo() {
  const [visMode, setVisMode] = useState<VisMode>('separate');
  const [showGuide, setShowGuide] = useState(false);

  const generateIrisData = () => {
    const data: Array<{ x: number; y: number; label: number }> = [];
    
    for (let i = 0; i < 15; i++) {
      data.push({ 
        x: 100 + Math.random() * 80, 
        y: 100 + Math.random() * 80, 
        label: 0 
      });
    }
    for (let i = 0; i < 15; i++) {
      data.push({ 
        x: 200 + Math.random() * 80, 
        y: 150 + Math.random() * 80, 
        label: 1 
      });
    }
    for (let i = 0; i < 15; i++) {
      data.push({ 
        x: 280 + Math.random() * 80, 
        y: 100 + Math.random() * 80, 
        label: 2 
      });
    }
    
    return data;
  };

  const irisData = useMemo(() => generateIrisData(), []);
  
  const irisEdges = useMemo(() => {
    const edges: Array<[number, number, number]> = [];
    irisData.forEach((p1, i) => {
      irisData.forEach((p2, j) => {
        if (i < j) {
          const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
          if (dist < 50) {
            edges.push([i, j, dist]);
          }
        }
      });
    });
    return edges;
  }, [irisData]);

  const separateNodes = [
    { id: 'a', x: 150, y: 150 },
    { id: 'b', x: 100, y: 250 },
    { id: 'c', x: 200, y: 250 },
    { id: 'd', x: 300, y: 250 },
    { id: 'e', x: 250, y: 150 },
    { id: 'f', x: 350, y: 150 }
  ];

  const separateEdges = [
    { from: 'a', to: 'b', weight: 0.6, large: true },
    { from: 'a', to: 'c', weight: 0.2, large: false },
    { from: 'c', to: 'd', weight: 0.1, large: false },
    { from: 'c', to: 'e', weight: 0.7, large: true },
    { from: 'c', to: 'f', weight: 0.9, large: true },
    { from: 'a', to: 'd', weight: 0.3, large: false }
  ];

  const degreeNodes = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: 200 + (Math.random() - 0.5) * 300,
      y: 200 + (Math.random() - 0.5) * 300,
      degree: Math.floor(Math.random() * 5) + 1
    })), []
  );

  const degreeEdges = useMemo(() => {
    const edges: Array<[number, number]> = [];
    degreeNodes.forEach((n1, i) => {
      degreeNodes.forEach((n2, j) => {
        if (i < j && Math.random() > 0.9) {
          edges.push([i, j]);
        }
      });
    });
    return edges;
  }, [degreeNodes]);

  const colorMapping = {
    0: '#3b82f6',
    1: '#ef4444',
    2: '#10b981'
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          分别绘制节点和边
        </h3>
        <p className="text-orange-100 text-sm">
          更精细的可视化控制
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            选择不同的高级可视化模式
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
              className="mb-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300"
            >
              <div className="flex items-start gap-3">
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎨
                </motion.span>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">分别绘制的优势</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• <strong>精细控制：</strong>独立控制节点和边的样式</li>
                    <li>• <strong>分层渲染：</strong>先画边再画节点，避免遮挡</li>
                    <li>• <strong>选择性显示：</strong>只显示特定节点或边</li>
                    <li>• <strong>复杂场景：</strong>适合多类型节点和边的图</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              {visMode === 'separate' ? '按权重分组绘制' :
               visMode === 'iris' ? '鸢尾花数据图' :
               visMode === 'directed' ? '有向图' :
               visMode === 'colorbar' ? '有向图（图12）' :
               visMode === 'labels' ? '节点标签（图13）' : '按度数渲染（图14）'}
            </h4>
            
            <svg width="400" height="400" className="mx-auto bg-white rounded-lg border border-slate-200">
              {visMode === 'separate' && (
                <>
                  {separateEdges.filter(e => e.large).map((edge, idx) => {
                    const fromNode = separateNodes.find(n => n.id === edge.from)!;
                    const toNode = separateNodes.find(n => n.id === edge.to)!;
                    
                    return (
                      <motion.line
                        key={`large-${edge.from}-${edge.to}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#1e293b"
                        strokeWidth={2}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                      />
                    );
                  })}
                  
                  {separateEdges.filter(e => !e.large).map((edge, idx) => {
                    const fromNode = separateNodes.find(n => n.id === edge.from)!;
                    const toNode = separateNodes.find(n => n.id === edge.to)!;
                    
                    return (
                      <motion.line
                        key={`small-${edge.from}-${edge.to}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#3b82f6"
                        strokeWidth={1}
                        strokeDasharray="5,5"
                        opacity={0.5}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                      />
                    );
                  })}

                  {separateNodes.map((node, idx) => (
                    <motion.g
                      key={node.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 + idx * 0.05, type: 'spring' }}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={18}
                        fill="#fef3c7"
                        stroke="#f59e0b"
                        strokeWidth={2}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        className="text-sm font-bold fill-amber-800"
                      >
                        {node.id}
                      </text>
                    </motion.g>
                  ))}
                </>
              )}

              {visMode === 'iris' && (
                <>
                  {irisEdges.map(([i, j, dist], idx) => {
                    const p1 = irisData[i];
                    const p2 = irisData[j];
                    
                    return (
                      <line
                        key={`iris-edge-${i}-${j}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="#cbd5e1"
                        strokeWidth={0.5}
                        opacity={0.3}
                      />
                    );
                  })}

                  {irisData.map((point, idx) => (
                    <motion.circle
                      key={`iris-${idx}`}
                      cx={point.x}
                      cy={point.y}
                      r={3}
                      fill={colorMapping[point.label as keyof typeof colorMapping]}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.01 }}
                    />
                  ))}
                </>
              )}

              {visMode === 'directed' && (
                <>
                  {separateEdges.map((edge, idx) => {
                    const fromNode = separateNodes.find(n => n.id === edge.from)!;
                    const toNode = separateNodes.find(n => n.id === edge.to)!;
                    
                    const dx = toNode.x - fromNode.x;
                    const dy = toNode.y - fromNode.y;
                    const angle = Math.atan2(dy, dx);
                    const arrowSize = 10;
                    const nodeRadius = 18;
                    
                    const endX = toNode.x - Math.cos(angle) * nodeRadius;
                    const endY = toNode.y - Math.sin(angle) * nodeRadius;
                    
                    const arrowPoints = `
                      ${endX},${endY}
                      ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
                      ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
                    `;
                    
                    return (
                      <g key={`dir-${edge.from}-${edge.to}`}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={endX}
                          y2={endY}
                          stroke="#64748b"
                          strokeWidth={1.5}
                        />
                        <polygon
                          points={arrowPoints}
                          fill="#64748b"
                        />
                      </g>
                    );
                  })}

                  {separateNodes.map((node, idx) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={18}
                        fill="#dbeafe"
                        stroke="#3b82f6"
                        strokeWidth={2}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        className="text-sm font-bold fill-blue-700"
                      >
                        {node.id}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {visMode === 'colorbar' && (
                <>
                  {separateEdges.map((edge, idx) => {
                    const fromNode = separateNodes.find(n => n.id === edge.from)!;
                    const toNode = separateNodes.find(n => n.id === edge.to)!;
                    
                    const dx = toNode.x - fromNode.x;
                    const dy = toNode.y - fromNode.y;
                    const angle = Math.atan2(dy, dx);
                    const arrowSize = 8;
                    const nodeRadius = 18;
                    
                    const endX = toNode.x - Math.cos(angle) * nodeRadius;
                    const endY = toNode.y - Math.sin(angle) * nodeRadius;
                    
                    const arrowPoints = `
                      ${endX},${endY}
                      ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
                      ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
                    `;
                    
                    const hue = (1 - edge.weight) * 280;
                    const edgeColor = `hsl(${hue}, 70%, 50%)`;
                    
                    return (
                      <g key={`colorbar-${edge.from}-${edge.to}`}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={endX}
                          y2={endY}
                          stroke={edgeColor}
                          strokeWidth={1.5}
                        />
                        <polygon
                          points={arrowPoints}
                          fill={edgeColor}
                        />
                      </g>
                    );
                  })}

                  {separateNodes.map((node, idx) => {
                    const degreeValue = 5 + idx * 4;
                    const hue = (degreeValue / 30) * 280;
                    const nodeColor = `hsl(${hue}, 70%, 60%)`;
                    
                    return (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={18}
                          fill={nodeColor}
                          stroke="white"
                          strokeWidth={2}
                        />
                      </g>
                    );
                  })}
                </>
              )}

              {visMode === 'labels' && (
                <>
                  {[
                    { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 },
                    { from: 1, to: 4 }, { from: 2, to: 4 }, { from: 3, to: 4 },
                    { from: 4, to: 5 }, { from: 1, to: 5 }
                  ].map((edge, idx) => {
                    const fromX = 100 + (edge.from % 3) * 100;
                    const fromY = 100 + Math.floor(edge.from / 3) * 100;
                    const toX = 100 + (edge.to % 3) * 100;
                    const toY = 100 + Math.floor(edge.to / 3) * 100;
                    
                    return (
                      <line
                        key={`label-edge-${idx}`}
                        x1={fromX}
                        y1={fromY}
                        x2={toX}
                        y2={toY}
                        stroke="#94a3b8"
                        strokeWidth={2}
                      />
                    );
                  })}

                  {[
                    { id: 'a', label: 'Alice', color: '#ef4444', x: 100, y: 100 },
                    { id: 'β', label: 'Bob', color: '#3b82f6', x: 200, y: 100 },
                    { id: 'c', label: 'Carol', color: '#ef4444', x: 300, y: 100 },
                    { id: 'δ', label: 'David', color: '#3b82f6', x: 100, y: 200 },
                    { id: 'b', label: 'Beth', color: '#ef4444', x: 200, y: 200 },
                    { id: 'v', label: 'Victor', color: '#3b82f6', x: 300, y: 200 }
                  ].map((node, idx) => (
                    <g key={`label-node-${idx}`}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={22}
                        fill={node.color}
                        stroke="white"
                        strokeWidth={2}
                      />
                      <text
                        x={node.x}
                        y={node.y + 6}
                        textAnchor="middle"
                        className="text-base font-bold fill-white"
                      >
                        {node.id}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {visMode === 'degree' && (
                <>
                  {degreeEdges.map(([i, j]) => {
                    const n1 = degreeNodes[i];
                    const n2 = degreeNodes[j];
                    
                    return (
                      <line
                        key={`deg-edge-${i}-${j}`}
                        x1={n1.x}
                        y1={n1.y}
                        x2={n2.x}
                        y2={n2.y}
                        stroke="#e2e8f0"
                        strokeWidth={0.5}
                      />
                    );
                  })}

                  {degreeNodes.map((node, idx) => {
                    const hue = (node.degree / 5) * 280;
                    const color = `hsl(${hue}, 70%, 60%)`;
                    
                    return (
                      <motion.circle
                        key={`deg-${node.id}`}
                        cx={node.x}
                        cy={node.y}
                        r={node.degree * 3}
                        fill={color}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.02 }}
                      />
                    );
                  })}
                </>
              )}
            </svg>

            {visMode === 'colorbar' && (
              <div className="mt-4">
                <div className="text-xs text-center text-slate-600 mb-2">节点度数颜色映射</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">5</span>
                  <div className="flex-1 h-6 rounded-full" style={{
                    background: 'linear-gradient(to right, hsl(0, 70%, 60%), hsl(70, 70%, 60%), hsl(140, 70%, 60%), hsl(210, 70%, 60%), hsl(280, 70%, 60%))'
                  }}></div>
                  <span className="text-xs text-slate-500">30</span>
                </div>
              </div>
            )}

            {visMode === 'degree' && (
              <div className="mt-4">
                <div className="text-xs text-center text-slate-600 mb-2">度数颜色映射</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">1</span>
                  <div className="flex-1 h-6 rounded-full" style={{
                    background: 'linear-gradient(to right, hsl(0, 70%, 60%), hsl(70, 70%, 60%), hsl(140, 70%, 60%), hsl(210, 70%, 60%), hsl(280, 70%, 60%))'
                  }}></div>
                  <span className="text-xs text-slate-500">5</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-semibold text-orange-800 mb-4">可视化模式</h4>

            <div className="space-y-3">
              {[
                { value: 'separate', label: '🎯 分组绘制', desc: '权重>0.5黑色实线，≤0.5蓝色虚线' },
                { value: 'iris', label: '🌸 鸢尾花数据', desc: '展示分类标签，过滤远距离边' },
                { value: 'directed', label: '➡️ 有向图', desc: '分别绘制边和节点' },
                { value: 'colorbar', label: '🌈 颜色条', desc: '有向图带颜色映射和颜色条' },
                { value: 'labels', label: '🏷️ 节点标签', desc: '自定义节点标签' },
                { value: 'degree', label: '📊 度数渲染', desc: '节点大小和颜色反映度数' }
              ].map(mode => (
                <motion.button
                  key={mode.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setVisMode(mode.value as VisMode)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    visMode === mode.value
                      ? 'bg-orange-500 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-orange-300'
                  }`}
                >
                  <div className="font-semibold">{mode.label}</div>
                  <div className={`text-xs mt-1 ${
                    visMode === mode.value ? 'text-orange-100' : 'text-slate-500'
                  }`}>
                    {mode.desc}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">💻 分别绘制函数</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-blue-200 font-mono text-xs">
                nx.draw_networkx_edges()
              </div>
              <div className="text-slate-500">绘制边</div>

              <div className="bg-white rounded p-2 border border-cyan-200 font-mono text-xs">
                nx.draw_networkx_nodes()
              </div>
              <div className="text-slate-500">绘制节点</div>

              <div className="bg-white rounded p-2 border border-teal-200 font-mono text-xs">
                nx.draw_networkx_labels()
              </div>
              <div className="text-slate-500">添加节点标签</div>

              <div className="bg-white rounded p-2 border border-blue-200 font-mono text-xs">
                nx.draw_networkx_edge_labels()
              </div>
              <div className="text-slate-500">添加边标签</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🎯 鸢尾花示例</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>欧氏距离矩阵：</strong>计算样本间距离</div>
              <div>• <strong>图的创建：</strong>距离矩阵构造图</div>
              <div>• <strong>边过滤：</strong>保留距离≤0.5的边</div>
              <div>• <strong>分类可视化：</strong>不同颜色表示类别</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">📐 图就是矩阵</h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div>• <strong>邻接矩阵：</strong>表示节点间连接</div>
              <div>• <strong>距离矩阵：</strong>可构造带权图</div>
              <div>• <strong>矩阵运算：</strong>路径、中心性分析</div>
              <div>• <strong>谱分析：</strong>特征值和特征向量</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">高级可视化技巧</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>渲染顺序：</strong>先绘制边，再绘制节点，避免边覆盖节点</div>
                <div>• <strong>分组绘制：</strong>不同类型的边和节点分别绘制，便于控制样式</div>
                <div>• <strong>数据驱动：</strong>基于数据矩阵（如距离矩阵）构造图</div>
                <div>• <strong>交互探索：</strong>支持动态调整阈值和样式参数</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
