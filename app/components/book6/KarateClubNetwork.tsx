'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function KarateClubNetwork() {
  const [layout, setLayout] = useState<'force' | 'centrality'>('force');

  const karateClubEdges = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,10],[0,11],[0,12],[0,13],[0,17],[0,19],[0,21],[0,31],
    [1,2],[1,3],[1,7],[1,13],[1,17],[1,19],[1,21],[1,30],
    [2,3],[2,7],[2,8],[2,9],[2,13],[2,27],[2,28],[2,32],
    [3,7],[3,12],[3,13],
    [4,6],[4,10],
    [5,6],[5,10],[5,16],
    [6,16],
    [8,30],[8,32],[8,33],
    [9,33],
    [13,33],
    [14,32],[14,33],
    [15,32],[15,33],
    [18,32],[18,33],
    [19,33],
    [20,32],[20,33],
    [22,32],[22,33],
    [23,25],[23,27],[23,29],[23,32],[23,33],
    [24,25],[24,27],[24,31],
    [25,31],
    [26,29],[26,33],
    [27,33],
    [28,31],[28,33],
    [29,32],[29,33],
    [30,32],[30,33],
    [31,32],[31,33],
    [32,33]
  ];

  const nodePositions = useMemo(() => {
    if (layout === 'centrality') {
      const centerX = 500;
      const centerY = 300;
      
      const degrees = Array(34).fill(0);
      karateClubEdges.forEach(([a, b]) => {
        degrees[a]++;
        degrees[b]++;
      });
      
      const maxDegree = Math.max(...degrees);
      
      return Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * 2 * Math.PI;
        const radius = 250 - (degrees[i] / maxDegree) * 150;
        return {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle),
          degree: degrees[i]
        };
      });
    } else {
      const centerX = 500;
      const centerY = 300;
      
      return [
        { x: centerX, y: centerY - 200, degree: 16 },
        { x: centerX - 80, y: centerY - 150, degree: 9 },
        { x: centerX + 80, y: centerY - 150, degree: 10 },
        { x: centerX - 150, y: centerY - 100, degree: 6 },
        { x: centerX + 150, y: centerY - 100, degree: 3 },
        { x: centerX - 200, y: centerY - 50, degree: 4 },
        { x: centerX + 200, y: centerY - 50, degree: 4 },
        { x: centerX - 100, y: centerY, degree: 4 },
        { x: centerX + 100, y: centerY, degree: 4 },
        { x: centerX - 180, y: centerY + 50, degree: 2 },
        { x: centerX + 180, y: centerY + 50, degree: 3 },
        { x: centerX - 120, y: centerY + 80, degree: 3 },
        { x: centerX + 120, y: centerY + 80, degree: 2 },
        { x: centerX, y: centerY + 100, degree: 6 },
        { x: centerX - 220, y: centerY + 120, degree: 2 },
        { x: centerX + 220, y: centerY + 120, degree: 2 },
        { x: centerX - 160, y: centerY + 140, degree: 2 },
        { x: centerX + 160, y: centerY + 140, degree: 2 },
        { x: centerX - 100, y: centerY + 160, degree: 2 },
        { x: centerX + 100, y: centerY + 160, degree: 3 },
        { x: centerX - 200, y: centerY + 180, degree: 2 },
        { x: centerX + 200, y: centerY + 180, degree: 2 },
        { x: centerX - 140, y: centerY + 200, degree: 2 },
        { x: centerX + 140, y: centerY + 200, degree: 5 },
        { x: centerX - 80, y: centerY + 220, degree: 3 },
        { x: centerX + 80, y: centerY + 220, degree: 3 },
        { x: centerX - 180, y: centerY + 240, degree: 2 },
        { x: centerX + 180, y: centerY + 240, degree: 4 },
        { x: centerX - 120, y: centerY + 260, degree: 3 },
        { x: centerX + 120, y: centerY + 260, degree: 4 },
        { x: centerX - 60, y: centerY + 280, degree: 4 },
        { x: centerX + 60, y: centerY + 280, degree: 6 },
        { x: centerX - 100, y: centerY + 300, degree: 12 },
        { x: centerX + 100, y: centerY + 300, degree: 17 }
      ];
    }
  }, [layout]);

  const getNodeColor = (degree: number) => {
    if (degree >= 15) return '#ef4444';
    if (degree >= 10) return '#f97316';
    if (degree >= 6) return '#fbbf24';
    if (degree >= 4) return '#a3e635';
    return '#60a5fa';
  };

  const getNodeSize = (degree: number) => {
    return 5 + degree * 1.5;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          社交网络分析：发现中心节点
        </h3>
        <p className="text-orange-100 text-sm">
          空手道俱乐部34名成员的关系网络（经典数据集）
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setLayout('force')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              layout === 'force'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-orange-300'
            }`}
          >
            🌐 力导向布局
          </button>
          <button
            onClick={() => setLayout('centrality')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              layout === 'centrality'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-orange-300'
            }`}
          >
            📊 中心性布局
          </button>
        </div>

        <div className="mb-6">
          <svg width="1000" height="600" className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50">
            <text x="500" y="25" textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {layout === 'force' ? '力导向布局：节点0和33是中心人物' : '中心性布局：越靠近中心，度数越大'}
            </text>

            {karateClubEdges.map(([a, b], idx) => (
              <line
                key={idx}
                x1={nodePositions[a].x}
                y1={nodePositions[a].y}
                x2={nodePositions[b].x}
                y2={nodePositions[b].y}
                stroke="#cbd5e1"
                strokeWidth={1}
                opacity={0.4}
              />
            ))}

            {nodePositions.map((pos, idx) => (
              <motion.g
                key={idx}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.01, type: 'spring', stiffness: 300 }}
              >
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={getNodeSize(pos.degree)}
                  fill={getNodeColor(pos.degree)}
                  stroke="white"
                  strokeWidth={2}
                />
                <text
                  x={pos.x}
                  y={pos.y + 3}
                  textAnchor="middle"
                  className="text-[8px] font-bold fill-white"
                >
                  {idx}
                </text>
              </motion.g>
            ))}

            <g transform="translate(850, 80)">
              <rect x="0" y="0" width="140" height="180" fill="white" fillOpacity="0.95" stroke="#cbd5e1" strokeWidth="1" rx="4" />
              <text x="70" y="20" textAnchor="middle" className="text-xs fill-slate-700 font-semibold">节点颜色编码</text>
              
              <circle cx="20" cy="40" r="8" fill="#ef4444" />
              <text x="35" y="44" className="text-xs fill-slate-600">度数 ≥ 15</text>
              
              <circle cx="20" cy="65" r="7" fill="#f97316" />
              <text x="35" y="69" className="text-xs fill-slate-600">度数 10-14</text>
              
              <circle cx="20" cy="90" r="6" fill="#fbbf24" />
              <text x="35" y="94" className="text-xs fill-slate-600">度数 6-9</text>
              
              <circle cx="20" cy="115" r="5" fill="#a3e635" />
              <text x="35" y="119" className="text-xs fill-slate-600">度数 4-5</text>
              
              <circle cx="20" cy="140" r="4" fill="#60a5fa" />
              <text x="35" y="144" className="text-xs fill-slate-600">度数 ≤ 3</text>
              
              <text x="70" y="165" textAnchor="middle" className="text-[10px] fill-slate-500">节点大小 = f(度数)</text>
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
            <h4 className="font-bold text-red-800 mb-4">🎯 关键发现</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>节点0：</strong>度数16，最中心</div>
              <div>• <strong>节点33：</strong>度数17，最中心</div>
              <div>• <strong>历史事实：</strong>俱乐部因0和33矛盾分裂</div>
              <div>• <strong>图论验证：</strong>中心性分析预测了分裂</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 度数（Degree）</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>定义：</strong>连接该节点的边的数量</div>
              <div>• <strong>物理意义：</strong>节点的"朋友数"</div>
              <div>• <strong>中心性指标：</strong>度数越大越中心</div>
              <div>• <strong>计算：</strong>邻接矩阵行和/列和</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🌐 社交网络分析</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>中心性度量：</strong>度数、介数、特征向量中心性</div>
              <div>• <strong>社区发现：</strong>识别紧密连接的群体</div>
              <div>• <strong>影响力传播：</strong>信息如何在网络中扩散</div>
              <div>• <strong>应用：</strong>社交媒体、推荐系统</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h4 className="font-bold text-slate-800 mb-4">📊 空手道俱乐部数据集</h4>
          <div className="text-sm text-slate-700 space-y-3">
            <p>
              <strong>背景：</strong>这是图论和社交网络分析中的经典数据集，由Wayne Zachary在1977年收集。数据记录了一个大学空手道俱乐部34名成员之间的社交关系。
            </p>
            <p>
              <strong>历史事件：</strong>在研究期间，俱乐部因为管理员（节点0）和教练（节点33）之间的分歧而分裂成两个独立的组织。通过网络分析，可以预测哪些成员会跟随哪一方。
            </p>
            <p>
              <strong>图论洞察：</strong>节点0和33的高度数（分别为16和17）表明他们是网络中的"枢纽"节点，这解释了为什么他们的矛盾会导致整个俱乐部的分裂。
            </p>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">图论在社交网络中的应用</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>可视化关系：</strong>将抽象的社交关系转化为直观的网络图</div>
                <div>• <strong>量化中心性：</strong>用度数、介数等指标衡量节点重要性</div>
                <div>• <strong>预测行为：</strong>通过网络结构预测信息传播、群体分化</div>
                <div>• <strong>优化决策：</strong>识别关键人物、设计营销策略</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
