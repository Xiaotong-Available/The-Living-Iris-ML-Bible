'use client';

import React, { useState } from 'react';

interface Triad {
  name: string;
  edges: Array<[number, number]>;
  description: string;
}

const triads: Triad[] = [
  { name: '003', edges: [], description: '无边：3个孤立节点' },
  { name: '012', edges: [[0, 1]], description: '单边：1条有向边' },
  { name: '102', edges: [[0, 1], [1, 0]], description: '互惠：双向边' },
  { name: '021D', edges: [[2, 0], [2, 1]], description: '下行：1个发出者' },
  { name: '021U', edges: [[0, 2], [1, 2]], description: '上行：1个接收者' },
  { name: '021C', edges: [[0, 2], [2, 1]], description: '循环：链式传递' },
  { name: '111D', edges: [[0, 1], [1, 0], [2, 0]], description: '下行+互惠' },
  { name: '111U', edges: [[0, 1], [1, 0], [0, 2]], description: '上行+互惠' },
  { name: '030T', edges: [[0, 1], [2, 1], [0, 2]], description: '传递三角' },
  { name: '030C', edges: [[0, 2], [2, 1], [1, 0]], description: '循环三角' },
  { name: '201', edges: [[0, 1], [1, 0], [2, 0], [0, 2]], description: '2组互惠' },
  { name: '120D', edges: [[0, 1], [1, 0], [2, 0], [2, 1]], description: '下行完全' },
  { name: '120U', edges: [[0, 1], [1, 0], [0, 2], [1, 2]], description: '上行完全' },
  { name: '120C', edges: [[0, 1], [1, 0], [0, 2], [2, 1]], description: '循环完全' },
  { name: '210', edges: [[0, 1], [1, 0], [0, 2], [2, 1], [1, 2]], description: '几乎完全' },
  { name: '300', edges: [[0, 1], [1, 0], [1, 2], [2, 1], [0, 2], [2, 0]], description: '完全互惠' },
];

export default function TriadTypesDemo() {
  const [selectedTriad, setSelectedTriad] = useState<number | null>(null);

  // 节点位置（等边三角形）
  const nodePositions = [
    { x: 50, y: 15 },  // 顶部
    { x: 20, y: 75 },  // 左下
    { x: 80, y: 75 },  // 右下
  ];

  // 绘制箭头
  const renderArrow = (from: number, to: number, key: string, highlighted: boolean) => {
    const start = nodePositions[from];
    const end = nodePositions[to];
    
    // 计算方向向量
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / len;
    const uy = dy / len;
    
    // 缩短线段（避免和节点重叠）
    const offset = 12;
    const x1 = start.x + ux * offset;
    const y1 = start.y + uy * offset;
    const x2 = end.x - ux * offset;
    const y2 = end.y - uy * offset;

    // 箭头
    const arrowSize = 6;
    const angle = Math.atan2(dy, dx);
    const arrowX1 = x2 - arrowSize * Math.cos(angle - Math.PI / 6);
    const arrowY1 = y2 - arrowSize * Math.sin(angle - Math.PI / 6);
    const arrowX2 = x2 - arrowSize * Math.cos(angle + Math.PI / 6);
    const arrowY2 = y2 - arrowSize * Math.sin(angle + Math.PI / 6);

    const color = highlighted ? '#2563eb' : '#64748b';

    return (
      <g key={key}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth={highlighted ? 2 : 1.5}
        />
        <polygon
          points={`${x2},${y2} ${arrowX1},${arrowY1} ${arrowX2},${arrowY2}`}
          fill={color}
        />
      </g>
    );
  };

  // 渲染单个三元组
  const renderTriad = (triad: Triad, index: number, size: number = 100, highlighted: boolean = false) => {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        {/* 边 */}
        {triad.edges.map(([from, to], i) => 
          renderArrow(from, to, `edge-${i}`, highlighted)
        )}
        {/* 节点 */}
        {nodePositions.map((pos, i) => (
          <circle
            key={i}
            cx={pos.x}
            cy={pos.y}
            r={8}
            fill={highlighted ? '#3b82f6' : '#22c55e'}
            stroke="#fff"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-green-800 mb-2">
          🔺 三元组类型
        </h3>
        <p className="text-sm text-green-600">
          Triad Types - 有向网络中的16种三节点结构
        </p>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-6">
        {triads.map((triad, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedTriad(selectedTriad === idx ? null : idx)}
            className={`p-2 rounded-lg border-2 transition-all ${
              selectedTriad === idx
                ? 'border-green-500 bg-white shadow-lg'
                : 'border-transparent bg-white/50 hover:bg-white hover:border-green-200'
            }`}
          >
            {renderTriad(triad, idx, 60, selectedTriad === idx)}
            <div className="text-xs font-semibold text-green-800 mt-1">{triad.name}</div>
          </button>
        ))}
      </div>

      {selectedTriad !== null && (
        <div className="mb-6 p-4 bg-white rounded-lg border-2 border-green-300">
          <div className="flex items-center gap-6">
            <div>
              {renderTriad(triads[selectedTriad], selectedTriad, 120, true)}
            </div>
            <div>
              <h4 className="text-xl font-bold text-green-900 mb-2">
                {triads[selectedTriad].name}
              </h4>
              <p className="text-green-700 mb-2">{triads[selectedTriad].description}</p>
              <p className="text-sm text-green-600">
                边数：{triads[selectedTriad].edges.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="p-4 bg-white rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">📊 命名规则</h4>
          <p className="text-xs text-green-700">
            <strong>3位数字</strong>：互惠对数、非对称对数、空对数<br/>
            <strong>字母后缀</strong>：<br/>
            U=上行(Up)、D=下行(Down)<br/>
            C=循环(Cyclic)、T=传递(Transitive)
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">🔬 社会网络分析</h4>
          <p className="text-xs text-green-700">
            三元组是分析社会结构的基本单位。<br/>
            <strong>300</strong>：完全互惠群体<br/>
            <strong>030T</strong>：传递性（朋友的朋友）<br/>
            <strong>030C</strong>：循环性（层级结构）
          </p>
        </div>
      </div>

      <div className="p-4 bg-green-100 rounded-lg">
        <p className="text-sm text-green-900">
          <strong>💡 三元组普查：</strong>
          通过统计网络中各类三元组的数量，可以揭示网络的结构特征。
          例如，传递三角(030T)多表示"朋友的朋友也是朋友"的社交特性，
          而循环三角(030C)多则暗示层级或竞争关系。
        </p>
      </div>
    </div>
  );
}
