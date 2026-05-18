'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TriadType {
  code: string;
  edges: Array<{ from: number; to: number }>;
  description: string;
}

const triadTypes: TriadType[] = [
  { code: '003', edges: [], description: '无边' },
  { code: '012', edges: [{ from: 0, to: 1 }], description: '1条单向边' },
  { code: '102', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }], description: '1对双向边' },
  { code: '021D', edges: [{ from: 0, to: 1 }, { from: 0, to: 2 }], description: '2条单向边-向下' },
  { code: '021U', edges: [{ from: 1, to: 0 }, { from: 2, to: 0 }], description: '2条单向边-向上' },
  { code: '021C', edges: [{ from: 0, to: 1 }, { from: 2, to: 0 }], description: '2条单向边-循环' },
  { code: '111D', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 0, to: 2 }], description: '双向+单向-向下' },
  { code: '111U', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 2, to: 0 }], description: '双向+单向-向上' },
  { code: '030T', edges: [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 2 }], description: '3条单向边-传递' },
  { code: '030C', edges: [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 }], description: '3条单向边-循环' },
  { code: '201', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 1, to: 2 }, { from: 2, to: 1 }], description: '2对双向边' },
  { code: '120D', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 0, to: 2 }, { from: 1, to: 2 }], description: '双向+2单向-向下' },
  { code: '120U', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 2, to: 0 }, { from: 2, to: 1 }], description: '双向+2单向-向上' },
  { code: '120C', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 1, to: 2 }, { from: 2, to: 0 }], description: '双向+2单向-循环' },
  { code: '210', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 0, to: 2 }, { from: 2, to: 0 }, { from: 1, to: 2 }], description: '2对双向+1单向' },
  { code: '300', edges: [{ from: 0, to: 1 }, { from: 1, to: 0 }, { from: 0, to: 2 }, { from: 2, to: 0 }, { from: 1, to: 2 }, { from: 2, to: 1 }], description: '3对双向边' }
];

export default function TriadExplorer() {
  const [selectedTriad, setSelectedTriad] = useState<string>('003');
  const [showGuide, setShowGuide] = useState(false);

  const currentTriad = triadTypes.find(t => t.code === selectedTriad)!;

  const nodePositions = [
    { x: 60, y: 20 },
    { x: 20, y: 80 },
    { x: 100, y: 80 }
  ];

  const renderTriad = (triad: TriadType, small: boolean = false) => {
    const scale = small ? 0.6 : 1;
    const size = small ? 120 : 200;
    const nodeRadius = small ? 6 : 10;
    const arrowSize = small ? 4 : 8;

    return (
      <svg width={size} height={size} className="mx-auto">
        {triad.edges.map((edge, idx) => {
          const from = nodePositions[edge.from];
          const to = nodePositions[edge.to];
          
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const angle = Math.atan2(dy, dx);
          const length = Math.sqrt(dx * dx + dy * dy);
          
          const startX = from.x + Math.cos(angle) * nodeRadius;
          const startY = from.y + Math.sin(angle) * nodeRadius;
          const endX = to.x - Math.cos(angle) * nodeRadius;
          const endY = to.y - Math.sin(angle) * nodeRadius;

          const arrowPoints = `
            ${endX},${endY}
            ${endX - arrowSize * Math.cos(angle - Math.PI / 6)},${endY - arrowSize * Math.sin(angle - Math.PI / 6)}
            ${endX - arrowSize * Math.cos(angle + Math.PI / 6)},${endY - arrowSize * Math.sin(angle + Math.PI / 6)}
          `;

          return (
            <g key={idx} transform={`scale(${scale})`}>
              <line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="#3b82f6"
                strokeWidth={small ? 1 : 2}
              />
              <polygon points={arrowPoints} fill="#3b82f6" />
            </g>
          );
        })}

        {nodePositions.map((pos, idx) => (
          <circle
            key={idx}
            cx={pos.x * scale}
            cy={pos.y * scale}
            r={nodeRadius}
            fill="#e0f2fe"
            stroke="#3b82f6"
            strokeWidth={small ? 1 : 2}
          />
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          三元组：三个节点的16种关系
        </h3>
        <p className="text-indigo-100 text-sm">
          社交网络分析的基本单元
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-slate-600">
            点击三元组查看详情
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
                <motion.span
                  className="text-3xl"
                  animate={{ rotate: [0, 120, 240, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🔺
                </motion.span>
                <div>
                  <h4 className="font-bold text-indigo-800 mb-2">三元组分析</h4>
                  <ul className="text-sm text-indigo-700 space-y-1">
                    <li>• <strong>定义：</strong>由三个节点组成的子图</li>
                    <li>• <strong>16种类型：</strong>所有可能的边配置</li>
                    <li>• <strong>编码规则：</strong>前三位=相互、非对称、空值二元组数量</li>
                    <li>• <strong>字母含义：</strong>U(向上)、D(向下)、C(循环)、T(传递)</li>
                    <li>• <strong>应用：</strong>社交网络分析、群体关系研究</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">
              当前三元组：{selectedTriad}
            </h4>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTriad}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                {renderTriad(currentTriad)}
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 bg-indigo-50 rounded-lg p-4 border border-indigo-200">
              <div className="text-sm font-semibold text-indigo-800 mb-2">描述</div>
              <div className="text-sm text-indigo-700">{currentTriad.description}</div>
              <div className="text-xs text-slate-500 mt-2">
                边数：{currentTriad.edges.length}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-4 text-center">三元组类型</h4>
            
            <div className="grid grid-cols-4 gap-3 max-h-[500px] overflow-y-auto">
              {triadTypes.map(triad => (
                <motion.button
                  key={triad.code}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTriad(triad.code)}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    selectedTriad === triad.code
                      ? 'bg-indigo-500 border-indigo-600 shadow-lg'
                      : 'bg-white border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className={`text-xs font-bold mb-1 ${
                    selectedTriad === triad.code ? 'text-white' : 'text-slate-700'
                  }`}>
                    {triad.code}
                  </div>
                  {renderTriad(triad, true)}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📊 编码规则</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-3 border border-blue-200">
                <div className="font-semibold text-blue-700 mb-1">前三位数字：</div>
                <div>• 第1位：相互边数（双向）</div>
                <div>• 第2位：非对称边数（单向）</div>
                <div>• 第3位：空值边数（无连接）</div>
              </div>

              <div className="bg-white rounded p-3 border border-cyan-200">
                <div className="font-semibold text-cyan-700 mb-1">字母含义：</div>
                <div>• U：向上（Up）</div>
                <div>• D：向下（Down）</div>
                <div>• C：循环（Cyclical）</div>
                <div>• T：传递（Transitive）</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🔍 典型三元组</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-green-200">
                <strong>003：</strong>三个孤立节点
              </div>
              <div className="bg-white rounded p-2 border border-emerald-200">
                <strong>102：</strong>一对互相关注
              </div>
              <div className="bg-white rounded p-2 border border-teal-200">
                <strong>030C：</strong>循环关注（A→B→C→A）
              </div>
              <div className="bg-white rounded p-2 border border-green-200">
                <strong>030T：</strong>传递关系（A→B→C，A→C）
              </div>
              <div className="bg-white rounded p-2 border border-emerald-200">
                <strong>300：</strong>完全图（三个两两互关注）
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">🎯 社交网络意义</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="bg-white rounded p-2 border border-orange-200">
                <strong>021D：</strong>意见领袖（一人影响两人）
              </div>
              <div className="bg-white rounded p-2 border border-red-200">
                <strong>021U：</strong>受欢迎者（两人关注一人）
              </div>
              <div className="bg-white rounded p-2 border border-orange-200">
                <strong>030C：</strong>信息循环传播
              </div>
              <div className="bg-white rounded p-2 border border-red-200">
                <strong>120C：</strong>局部社群结构
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 border border-slate-200">
          <h4 className="font-bold text-slate-800 mb-4">💻 NetworkX 三元组分析</h4>
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="bg-white rounded p-3 border border-slate-200">
              <div className="font-mono mb-2">nx.triad_graph('030C')</div>
              <div className="text-slate-600">根据代号创建三元组</div>
            </div>

            <div className="bg-white rounded p-3 border border-slate-200">
              <div className="font-mono mb-2">nx.is_triad(G)</div>
              <div className="text-slate-600">判断是否为三元组</div>
            </div>

            <div className="bg-white rounded p-3 border border-slate-200">
              <div className="font-mono mb-2">nx.all_triads(G)</div>
              <div className="text-slate-600">找出所有三元组子图</div>
            </div>

            <div className="bg-white rounded p-3 border border-slate-200">
              <div className="font-mono mb-2">nx.triad_type(T)</div>
              <div className="text-slate-600">识别三元组类型</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">应用价值</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>社交分析：</strong>识别朋友圈中的群体结构和权力关系</div>
                <div>• <strong>信息传播：</strong>研究消息如何在小群体中流动</div>
                <div>• <strong>组织研究：</strong>分析团队协作模式和领导力分布</div>
                <div>• <strong>推荐系统：</strong>基于三元组模式预测潜在关系</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
