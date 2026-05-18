'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type ExampleType = 'degree' | 'betweenness' | 'closeness';

export default function CentralityExamplesDemo() {
  const [selectedExample, setSelectedExample] = useState<ExampleType>('degree');

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          中心性计算示例
        </h3>
        <p className="text-purple-100 text-sm">
          使用链图演示计算过程
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {(['degree', 'betweenness', 'closeness'] as ExampleType[]).map(type => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedExample(type)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedExample === type
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {type === 'degree' && '度中心性'}
              {type === 'betweenness' && '介数中心性'}
              {type === 'closeness' && '紧密中心性'}
            </motion.button>
          ))}
        </div>

        {selectedExample === 'degree' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">图19: 计算链图度中心性</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <svg width="400" height="200" className="bg-slate-50 rounded-lg border border-slate-200">
                  <g transform="translate(50, 100)">
                    {/* 绘制链图 */}
                    <line x1="0" y1="0" x2="80" y2="0" stroke="#64748b" strokeWidth="2" />
                    <line x1="80" y1="0" x2="160" y2="0" stroke="#64748b" strokeWidth="2" />
                    <line x1="160" y1="0" x2="240" y2="0" stroke="#64748b" strokeWidth="2" />
                    <line x1="240" y1="0" x2="320" y2="0" stroke="#64748b" strokeWidth="2" />

                    {/* 节点 */}
                    {['a', 'b', 'c', 'd', 'e'].map((label, idx) => (
                      <g key={label}>
                        <circle
                          cx={idx * 80}
                          cy="0"
                          r="20"
                          fill="#3b82f6"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <text
                          x={idx * 80}
                          y="5"
                          textAnchor="middle"
                          className="text-lg font-bold fill-white"
                        >
                          {label}
                        </text>
                        <text
                          x={idx * 80}
                          y="45"
                          textAnchor="middle"
                          className="text-sm fill-slate-600"
                        >
                          Degree: {idx === 0 || idx === 4 ? 1 : 2}
                        </text>
                      </g>
                    ))}
                  </g>
                </svg>

                <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">度数统计</h4>
                  <div className="space-y-2 text-sm">
                    {[
                      { node: 'a', degree: 1, normalized: '0.25' },
                      { node: 'b', degree: 2, normalized: '0.5' },
                      { node: 'c', degree: 2, normalized: '0.5' },
                      { node: 'd', degree: 2, normalized: '0.5' },
                      { node: 'e', degree: 1, normalized: '0.25' },
                    ].map(item => (
                      <div key={item.node} className="flex justify-between p-2 bg-white rounded border">
                        <span className="font-semibold">节点 {item.node}</span>
                        <div className="text-xs text-slate-600">
                          度数 = {item.degree}, 归一化 = {item.normalized}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                <h4 className="font-bold text-purple-800 mb-4">计算公式</h4>
                <div className="space-y-4 text-sm text-slate-700">
                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-purple-700 mb-2">归一化度中心性</div>
                    <div className="text-center text-lg font-mono my-3">
                      deg(a) / (n-1)
                    </div>
                    <div className="text-xs space-y-1">
                      <div>• deg(a)：节点a的度数</div>
                      <div>• n：图的节点总数（这里n=5）</div>
                      <div>• n-1：最大可能度数（4）</div>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-blue-700 mb-2">示例计算</div>
                    <div className="text-xs space-y-2">
                      <div className="p-2 bg-blue-50 rounded">
                        节点a: deg(a) = 1<br/>
                        归一化 = 1/(5-1) = 1/4 = <strong>0.25</strong>
                      </div>
                      <div className="p-2 bg-green-50 rounded">
                        节点b: deg(b) = 2<br/>
                        归一化 = 2/(5-1) = 2/4 = <strong>0.5</strong>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded border">
                    <div className="font-semibold text-green-700 mb-2">NetworkX</div>
                    <div className="text-xs font-mono">
                      nx.degree_centrality(G)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedExample === 'betweenness' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">图21: 链图所有最短路径（s ≠ t）</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                  <h5 className="font-semibold text-slate-800 mb-3">所有节点对的最短路径</h5>
                  
                  {[
                    { path: 'a → b', nodes: ['a', 'b'], via: [] },
                    { path: 'a → b → c', nodes: ['a', 'b', 'c'], via: ['b'] },
                    { path: 'a → b → c → d', nodes: ['a', 'b', 'c', 'd'], via: ['b', 'c'] },
                    { path: 'b → c', nodes: ['b', 'c'], via: [] },
                    { path: 'b → c → d', nodes: ['b', 'c', 'd'], via: ['c'] },
                    { path: 'b → c → d → e', nodes: ['b', 'c', 'd', 'e'], via: ['c', 'd'] },
                    { path: 'c → d', nodes: ['c', 'd'], via: [] },
                    { path: 'c → d → e', nodes: ['c', 'd', 'e'], via: ['d'] },
                    { path: 'd → e', nodes: ['d', 'e'], via: [] },
                  ].map((item, idx) => (
                    <div key={idx} className="mb-3">
                      <svg width="360" height="60" className="bg-white rounded border">
                        <g transform="translate(20, 30)">
                          {/* 路径线 */}
                          {item.nodes.map((_, i) => {
                            if (i < item.nodes.length - 1) {
                              return (
                                <line
                                  key={i}
                                  x1={i * 80}
                                  y1="0"
                                  x2={(i + 1) * 80}
                                  y2="0"
                                  stroke="#64748b"
                                  strokeWidth="2"
                                />
                              );
                            }
                            return null;
                          })}
                          
                          {/* 节点 */}
                          {item.nodes.map((node, i) => {
                            const isVia = item.via.includes(node);
                            return (
                              <g key={i}>
                                <circle
                                  cx={i * 80}
                                  cy="0"
                                  r="15"
                                  fill={isVia ? '#10b981' : '#3b82f6'}
                                  stroke="white"
                                  strokeWidth="2"
                                />
                                <text
                                  x={i * 80}
                                  y="5"
                                  textAnchor="middle"
                                  className="text-sm font-bold fill-white"
                                >
                                  {node}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      </svg>
                      <div className="text-xs text-slate-600 mt-1 ml-2">
                        {item.path}
                        {item.via.length > 0 && (
                          <span className="text-green-600 font-semibold">
                            {' '}(经过: {item.via.join(', ')})
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <h4 className="font-bold text-green-800 mb-4">介数中心性统计</h4>
                  <div className="space-y-2 text-sm">
                    {[
                      { node: 'a', count: 0, normalized: '0' },
                      { node: 'b', count: 3, normalized: '0.5' },
                      { node: 'c', count: 4, normalized: '2/3' },
                      { node: 'd', count: 3, normalized: '0.5' },
                      { node: 'e', count: 0, normalized: '0' },
                    ].map(item => (
                      <div key={item.node} className="p-3 bg-white rounded border">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold">节点 {item.node}</span>
                          <span className="text-lg font-bold text-green-600">{item.count}</span>
                        </div>
                        <div className="text-xs text-slate-600">
                          出现在最短路径中次数: {item.count}<br/>
                          归一化介数: {item.normalized}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-4">计算说明</h4>
                  <div className="text-sm text-slate-700 space-y-3">
                    <div className="p-3 bg-white rounded border">
                      <div className="font-semibold text-blue-700 mb-2">归一化乘数</div>
                      <div className="text-xs">
                        对于无向图: 2 / [(n-1)(n-2)]<br/>
                        n=5时: 2 / (4×3) = 2/12 = 1/6
                      </div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="font-semibold text-green-700 mb-2">节点c示例</div>
                      <div className="text-xs">
                        • 未归一化: 4<br/>
                        • 归一化: 4 × (1/6) = 4/6 = 2/3 ≈ 0.667
                      </div>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <div className="font-semibold text-purple-700 mb-2">NetworkX</div>
                      <div className="text-xs font-mono">
                        nx.betweenness_centrality(G)<br/>
                        <span className="text-slate-500"># normalized=True by default</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedExample === 'closeness' && (
          <div>
            <h4 className="font-semibold text-slate-800 mb-4">图24-25: 计算链图紧密中心性</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 mb-4">
                  <h5 className="font-semibold text-slate-800 mb-3">节点a的紧密中心性</h5>
                  
                  <svg width="400" height="150" className="bg-white rounded border mb-3">
                    <g transform="translate(50, 75)">
                      {/* 路径 */}
                      {[
                        { from: 0, to: 1, label: 'd(a,b)=1' },
                        { from: 1, to: 2, label: 'd(a,c)=2' },
                        { from: 2, to: 3, label: 'd(a,d)=3' },
                        { from: 3, to: 4, label: 'd(a,e)=4' },
                      ].map((edge, idx) => (
                        <g key={idx}>
                          <line
                            x1={edge.from * 80}
                            y1="0"
                            x2={edge.to * 80}
                            y2="0"
                            stroke="#3b82f6"
                            strokeWidth="2"
                          />
                          <text
                            x={(edge.from * 80 + edge.to * 80) / 2}
                            y="-10"
                            textAnchor="middle"
                            className="text-xs fill-blue-600 font-semibold"
                          >
                            {edge.label}
                          </text>
                        </g>
                      ))}

                      {/* 节点 */}
                      {['a', 'b', 'c', 'd', 'e'].map((label, idx) => (
                        <g key={label}>
                          <circle
                            cx={idx * 80}
                            cy="0"
                            r="18"
                            fill={idx === 0 ? '#ef4444' : '#3b82f6'}
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={idx * 80}
                            y="5"
                            textAnchor="middle"
                            className="text-base font-bold fill-white"
                          >
                            {label}
                          </text>
                        </g>
                      ))}
                    </g>
                  </svg>

                  <div className="p-3 bg-blue-50 rounded">
                    <div className="text-sm font-semibold text-blue-800 mb-2">计算步骤</div>
                    <div className="text-xs space-y-1">
                      <div>1. 可达节点数 k = 5（包含自身）</div>
                      <div>2. 距离之和 = 0+1+2+3+4 = 10</div>
                      <div>3. 紧密中心性 = (k-1) / 距离之和</div>
                      <div className="font-mono text-green-600">= (5-1) / 10 = 4/10 = <strong>0.4</strong></div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                  <h5 className="font-semibold text-slate-800 mb-3">节点b的紧密中心性</h5>
                  
                  <svg width="400" height="150" className="bg-white rounded border mb-3">
                    <g transform="translate(50, 75)">
                      {/* 路径 */}
                      {[
                        { from: 0, to: 1, label: 'd(b,a)=1' },
                        { from: 1, to: 2, label: 'd(b,c)=1' },
                        { from: 2, to: 3, label: 'd(b,d)=2' },
                        { from: 3, to: 4, label: 'd(b,e)=3' },
                      ].map((edge, idx) => (
                        <g key={idx}>
                          <line
                            x1={edge.from * 80}
                            y1="0"
                            x2={edge.to * 80}
                            y2="0"
                            stroke="#10b981"
                            strokeWidth="2"
                          />
                          <text
                            x={(edge.from * 80 + edge.to * 80) / 2}
                            y="-10"
                            textAnchor="middle"
                            className="text-xs fill-green-600 font-semibold"
                          >
                            {edge.label}
                          </text>
                        </g>
                      ))}

                      {/* 节点 */}
                      {['a', 'b', 'c', 'd', 'e'].map((label, idx) => (
                        <g key={label}>
                          <circle
                            cx={idx * 80}
                            cy="0"
                            r="18"
                            fill={idx === 1 ? '#ef4444' : '#10b981'}
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={idx * 80}
                            y="5"
                            textAnchor="middle"
                            className="text-base font-bold fill-white"
                          >
                            {label}
                          </text>
                        </g>
                      ))}
                    </g>
                  </svg>

                  <div className="p-3 bg-green-50 rounded">
                    <div className="text-sm font-semibold text-green-800 mb-2">计算步骤</div>
                    <div className="text-xs space-y-1">
                      <div>1. 可达节点数 k = 5</div>
                      <div>2. 距离之和 = 1+0+1+2+3 = 7</div>
                      <div>3. 紧密中心性 = (k-1) / 距离之和</div>
                      <div className="font-mono text-green-600">= (5-1) / 7 = 4/7 ≈ <strong>0.571</strong></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
                  <h4 className="font-bold text-orange-800 mb-4">所有节点紧密中心性</h4>
                  <div className="space-y-2 text-sm">
                    {[
                      { node: 'a', distSum: 10, closeness: '0.400' },
                      { node: 'b', distSum: 7, closeness: '0.571' },
                      { node: 'c', distSum: 6, closeness: '0.667' },
                      { node: 'd', distSum: 7, closeness: '0.571' },
                      { node: 'e', distSum: 10, closeness: '0.400' },
                    ].map(item => (
                      <div key={item.node} className="p-3 bg-white rounded border">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold">节点 {item.node}</span>
                          <span className="text-lg font-bold text-orange-600">{item.closeness}</span>
                        </div>
                        <div className="text-xs text-slate-600">
                          距离之和: {item.distSum}, (k-1)/{item.distSum} = {item.closeness}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-white rounded border">
                    <div className="text-xs text-slate-700">
                      <div className="font-semibold text-orange-700 mb-2">观察</div>
                      <div>• 节点c的紧密中心性最高（0.667）</div>
                      <div>• 位于中心的节点到其他节点平均距离最小</div>
                      <div>• 两端节点a、e的紧密中心性最低（0.400）</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-4">计算公式</h4>
                  <div className="space-y-3 text-sm text-slate-700">
                    <div className="p-4 bg-white rounded border">
                      <div className="font-semibold text-purple-700 mb-2">紧密中心性</div>
                      <div className="text-center text-lg font-mono my-3">
                        (k-1) / Σd(a,v)
                      </div>
                      <div className="text-xs space-y-1">
                        <div>• k：可达节点数（包含自身）</div>
                        <div>• d(a,v)：节点a到节点v的距离</div>
                        <div>• Σd(a,v)：所有距离之和</div>
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded border">
                      <div className="font-semibold text-blue-700 mb-2">等价形式</div>
                      <div className="text-center text-sm font-mono my-2">
                        1 / [平均最短距离]
                      </div>
                      <div className="text-xs">
                        平均距离越小，紧密中心性越大
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded border">
                      <div className="font-semibold text-green-700 mb-2">NetworkX</div>
                      <div className="text-xs font-mono">
                        nx.closeness_centrality(G)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
