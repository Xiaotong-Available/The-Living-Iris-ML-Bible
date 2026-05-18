'use client';
import React from 'react';

export default function BasicConnectivityExamples() {
  const connectedGraphs = [
    { name: 'K₂', nodes: [{x:50,y:50},{x:150,y:50}], edges: [[0,1]] },
    { name: 'K₃', nodes: [{x:100,y:30},{x:50,y:130},{x:150,y:130}], edges: [[0,1],[1,2],[2,0]] },
    { name: 'P₄', nodes: [{x:30,y:80},{x:70,y:80},{x:110,y:80},{x:150,y:80}], edges: [[0,1],[1,2],[2,3]] },
    { name: 'C₄', nodes: [{x:50,y:50},{x:150,y:50},{x:150,y:130},{x:50,y:130}], edges: [[0,1],[1,2],[2,3],[3,0]] }
  ];

  const disconnectedGraphs = [
    { name: '2K₂', nodes: [{x:40,y:80},{x:80,y:80},{x:120,y:80},{x:160,y:80}], edges: [[0,1],[2,3]] },
    { name: 'K₃+K₁', nodes: [{x:100,y:40},{x:60,y:110},{x:140,y:110},{x:180,y:140}], edges: [[0,1],[1,2],[2,0]] },
    { name: 'P₂+P₂', nodes: [{x:50,y:60},{x:90,y:60},{x:130,y:100},{x:170,y:100}], edges: [[0,1],[2,3]] },
    { name: '孤立点', nodes: [{x:50,y:80},{x:100,y:40},{x:150,y:120},{x:100,y:140}], edges: [] }
  ];

  const renderMiniGraph = (graph: any, isConnected: boolean) => (
    <div className="bg-white rounded-lg p-4 border-2" style={{borderColor: isConnected ? '#10b981' : '#ef4444'}}>
      <div className="text-center mb-2">
        <div className="font-bold text-sm" style={{color: isConnected ? '#059669' : '#dc2626'}}>
          {graph.name}
        </div>
      </div>
      <svg width="200" height="160" className="bg-slate-50 rounded">
        {graph.edges.map((edge: number[], i: number) => {
          const [from, to] = edge;
          const fromPos = graph.nodes[from];
          const toPos = graph.nodes[to];
          return (
            <line key={i} x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
              stroke="#64748b" strokeWidth={2} />
          );
        })}
        {graph.nodes.map((node: any, i: number) => (
          <g key={i}>
            <circle cx={node.x} cy={node.y} r={12}
              fill={isConnected ? '#10b981' : '#ef4444'}
              stroke="white" strokeWidth={2} />
          </g>
        ))}
      </svg>
    </div>
  );

  return (
    <div className="w-full space-y-8">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
        <h4 className="font-bold text-green-800 mb-4">✅ 连通图示例（图4-5）</h4>
        <p className="text-sm text-slate-600 mb-4">
          任意两个节点都可达，只有1个连通分量
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {connectedGraphs.map(graph => renderMiniGraph(graph, true))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
        <h4 className="font-bold text-red-800 mb-4">❌ 非连通图示例（图6）</h4>
        <p className="text-sm text-slate-600 mb-4">
          存在至少一对节点不可达，有多个连通分量或孤立节点
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {disconnectedGraphs.map(graph => renderMiniGraph(graph, false))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
        <h4 className="font-bold text-purple-800 mb-4">📚 最多6个节点的所有连通图（图7）</h4>
        <div className="text-sm text-slate-700 space-y-2">
          <p>NetworkX提供了图集（Graph Atlas），包含最多6个节点的所有非同构连通图：</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700">1-3节点</div>
              <div className="text-xs text-slate-600">1种+1种+2种 = 4种</div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700">4-5节点</div>
              <div className="text-xs text-slate-600">6种+21种 = 27种</div>
            </div>
            <div className="p-3 bg-white rounded border">
              <div className="font-semibold text-purple-700">6节点</div>
              <div className="text-xs text-slate-600">112种连通图</div>
            </div>
          </div>
          <div className="mt-3 p-3 bg-white rounded border">
            <div className="text-xs text-purple-600">
              🔗 参考：<span className="font-mono">networkx.org/documentation/stable/auto_examples/graphviz_layout/plot_atlas.html</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
