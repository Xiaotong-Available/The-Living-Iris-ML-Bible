'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewType = 'communities' | 'influence';

export default function SocialNetworkDemo() {
  const [activeView, setActiveView] = useState<ViewType>('communities');
  const [showGuide, setShowGuide] = useState(false);

  const communityNodes = [
    { x: 100, y: 100, cluster: 0, size: 8 },
    { x: 130, y: 90, cluster: 0, size: 6 },
    { x: 80, y: 130, cluster: 0, size: 7 },
    { x: 120, y: 140, cluster: 0, size: 6 },
    { x: 150, y: 120, cluster: 0, size: 5 },

    { x: 250, y: 80, cluster: 1, size: 7 },
    { x: 280, y: 100, cluster: 1, size: 6 },
    { x: 230, y: 120, cluster: 1, size: 8 },
    { x: 270, y: 130, cluster: 1, size: 6 },
    { x: 300, y: 110, cluster: 1, size: 5 },

    { x: 170, y: 220, cluster: 2, size: 6 },
    { x: 200, y: 240, cluster: 2, size: 7 },
    { x: 140, y: 250, cluster: 2, size: 6 },
    { x: 190, y: 270, cluster: 2, size: 8 },
    { x: 220, y: 250, cluster: 2, size: 5 }
  ];

  const communityEdges = [
    [0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[3,4],
    [5,6],[5,7],[5,8],[6,8],[6,9],[7,8],[8,9],
    [10,11],[10,12],[10,13],[11,13],[11,14],[12,13],[13,14],
    [3,7],[4,9],[8,10]
  ];

  const influenceNodes = [
    { x: 300, y: 200, id: 0, degree: 25, label: 'A' },
    { x: 250, y: 150, id: 1, degree: 8, label: 'B' },
    { x: 350, y: 150, id: 2, degree: 6, label: 'C' },
    { x: 200, y: 200, id: 3, degree: 12, label: 'D' },
    { x: 400, y: 200, id: 4, degree: 10, label: 'E' },
    { x: 280, y: 250, id: 5, degree: 15, label: 'F' },
    { x: 320, y: 250, id: 6, degree: 14, label: 'G' },
    { x: 150, y: 150, id: 7, degree: 5, label: 'H' },
    { x: 450, y: 150, id: 8, degree: 4, label: 'I' },
    { x: 180, y: 280, id: 9, degree: 7, label: 'J' },
    { x: 420, y: 280, id: 10, degree: 6, label: 'K' }
  ];

  const influenceEdges = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
    [1,3],[1,5],[2,4],[2,6],
    [3,5],[3,7],[3,9],
    [4,6],[4,8],[4,10],
    [5,6],[5,9],[6,10],
    [7,9],[8,10]
  ];

  const getClusterColor = (cluster: number) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b'];
    return colors[cluster];
  };

  const getInfluenceColor = (degree: number) => {
    if (degree >= 20) return '#ef4444';
    if (degree >= 14) return '#f97316';
    if (degree >= 10) return '#fbbf24';
    if (degree >= 6) return '#a3e635';
    return '#60a5fa';
  };

  const getNodeSize = (degree: number) => {
    return 8 + degree * 0.8;
  };

  const renderCommunities = () => {
    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">
          社交网络中的社区发现
        </div>
        <svg width="400" height="350" className="mx-auto bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded">
          {communityEdges.map(([i, j], idx) => (
            <line
              key={idx}
              x1={communityNodes[i].x}
              y1={communityNodes[i].y}
              x2={communityNodes[j].x}
              y2={communityNodes[j].y}
              stroke={communityNodes[i].cluster === communityNodes[j].cluster ? '#94a3b8' : '#cbd5e1'}
              strokeWidth={communityNodes[i].cluster === communityNodes[j].cluster ? 2 : 1}
              opacity={0.6}
            />
          ))}

          <ellipse 
            cx="115" cy="115" rx="60" ry="60" 
            fill="none" 
            stroke={getClusterColor(0)} 
            strokeWidth="2" 
            strokeDasharray="5,5"
            opacity="0.5"
          />
          <ellipse 
            cx="265" cy="108" rx="55" ry="55" 
            fill="none" 
            stroke={getClusterColor(1)} 
            strokeWidth="2" 
            strokeDasharray="5,5"
            opacity="0.5"
          />
          <ellipse 
            cx="185" cy="245" rx="55" ry="55" 
            fill="none" 
            stroke={getClusterColor(2)} 
            strokeWidth="2" 
            strokeDasharray="5,5"
            opacity="0.5"
          />

          {communityNodes.map((node, idx) => (
            <motion.circle
              key={idx}
              cx={node.x}
              cy={node.y}
              r={node.size}
              fill={getClusterColor(node.cluster)}
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.03, type: 'spring', stiffness: 300 }}
            />
          ))}

          <text x="115" y="40" textAnchor="middle" className="text-sm font-bold fill-blue-600">社区 A</text>
          <text x="265" y="40" textAnchor="middle" className="text-sm font-bold fill-green-600">社区 B</text>
          <text x="185" y="330" textAnchor="middle" className="text-sm font-bold fill-orange-600">社区 C</text>
        </svg>

        <div className="mt-4 text-xs text-slate-600 space-y-1">
          <div>• <strong>社区定义：</strong>内部连接紧密，外部连接稀疏的节点群</div>
          <div>• <strong>识别方法：</strong>Louvain算法、模块度优化、谱聚类</div>
          <div>• <strong>应用：</strong>好友推荐、内容分发、群体分析</div>
        </div>
      </div>
    );
  };

  const renderInfluence = () => {
    const maxDegree = Math.max(...influenceNodes.map(n => n.degree));
    
    return (
      <div>
        <div className="text-sm font-semibold text-slate-700 mb-3 text-center">
          社交网络影响力分析
        </div>
        <svg width="600" height="400" className="mx-auto bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded">
          {influenceEdges.map(([i, j], idx) => (
            <line
              key={idx}
              x1={influenceNodes[i].x}
              y1={influenceNodes[i].y}
              x2={influenceNodes[j].x}
              y2={influenceNodes[j].y}
              stroke="#cbd5e1"
              strokeWidth="1.5"
              opacity="0.4"
            />
          ))}

          {influenceNodes.map((node, idx) => (
            <g key={idx}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={getNodeSize(node.degree)}
                fill={getInfluenceColor(node.degree)}
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.05, type: 'spring', stiffness: 300 }}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                className="text-xs font-bold fill-white"
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + getNodeSize(node.degree) + 15}
                textAnchor="middle"
                className="text-[10px] fill-slate-600"
              >
                {node.degree}
              </text>
            </g>
          ))}

          <g transform="translate(480, 50)">
            <text x="0" y="0" className="text-xs fill-slate-700 font-semibold">影响力</text>
            <text x="0" y="15" className="text-[10px] fill-slate-600">（度数）</text>
            
            <circle cx="10" cy="35" r="10" fill="#ef4444" />
            <text x="25" y="39" className="text-[10px] fill-slate-600">≥ 20</text>
            
            <circle cx="10" cy="55" r="9" fill="#f97316" />
            <text x="25" y="59" className="text-[10px] fill-slate-600">14-19</text>
            
            <circle cx="10" cy="75" r="8" fill="#fbbf24" />
            <text x="25" y="79" className="text-[10px] fill-slate-600">10-13</text>
            
            <circle cx="10" cy="95" r="7" fill="#a3e635" />
            <text x="25" y="99" className="text-[10px] fill-slate-600">6-9</text>
            
            <circle cx="10" cy="115" r="6" fill="#60a5fa" />
            <text x="25" y="119" className="text-[10px] fill-slate-600">≤ 5</text>
          </g>
        </svg>

        <div className="mt-4 text-xs text-slate-600 space-y-1">
          <div>• <strong>度中心性：</strong>节点A度数最高（25），影响力最大</div>
          <div>• <strong>关键节点：</strong>节点A、F、G是信息传播的关键枢纽</div>
          <div>• <strong>应用：</strong>意见领袖识别、病毒营销、信息扩散建模</div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          社交网络分析：社区与影响力
        </h3>
        <p className="text-purple-100 text-sm">
          发现隐藏的组织结构和影响力较大的节点
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-4 items-center justify-between">
          <div className="flex gap-4 flex-1">
            <button
            onClick={() => setActiveView('communities')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all ${
              activeView === 'communities'
                ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold mb-1">🏘️ 社区发现</div>
            <div className="text-xs opacity-90">Community Detection</div>
          </button>

          <button
            onClick={() => setActiveView('influence')}
            className={`flex-1 p-4 rounded-xl border-2 transition-all ${
              activeView === 'influence'
                ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white border-orange-500 shadow-lg'
                : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
            }`}
          >
            <div className="font-bold mb-1">⭐ 影响力分析</div>
            <div className="text-xs opacity-90">Influence Analysis</div>
          </button>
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
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  🎯
                </motion.span>
                <div>
                  <h4 className="font-bold text-purple-800 mb-2">社交网络分析</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• <strong>社区发现：</strong>识别紧密连接的节点群体</li>
                    <li>• <strong>影响力分析：</strong>度中心性=节点连接数</li>
                    <li>• <strong>应用场景：</strong>推荐系统、舆情监控、组织优化</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              {activeView === 'communities' && renderCommunities()}
              {activeView === 'influence' && renderInfluence()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">🏘️ 社区发现</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>社区定义：</strong>节点内部连接密集，外部连接稀疏</div>
              <div>• <strong>Louvain算法：</strong>基于模块度优化的贪心算法</div>
              <div>• <strong>谱聚类：</strong>拉普拉斯矩阵特征分解</div>
              <div>• <strong>应用：</strong>社交群组、推荐系统、网络优化</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">⭐ 中心性度量</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>度中心性：</strong>连接数量，反映直接影响力</div>
              <div>• <strong>介数中心性：</strong>经过该节点的最短路径数</div>
              <div>• <strong>特征向量中心性：</strong>PageRank的基础</div>
              <div>• <strong>应用：</strong>意见领袖、信息传播、营销策略</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">社交网络分析洞察</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>人以类聚：</strong>相似的人倾向于聚集成社区</div>
                <div>• <strong>关键节点：</strong>少数节点掌握大部分连接（幂律分布）</div>
                <div>• <strong>信息传播：</strong>通过影响力节点可以快速扩散信息</div>
                <div>• <strong>实际应用：</strong>营销、舆情监控、组织优化、病毒传播建模</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
