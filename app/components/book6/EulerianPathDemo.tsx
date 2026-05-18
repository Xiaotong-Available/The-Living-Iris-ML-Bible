'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DemoMode = 'path' | 'circuit' | 'cube';

export default function EulerianPathDemo() {
  const [mode, setMode] = useState<DemoMode>('path');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const cubeNodes: Record<number, { x: number; y: number }> = {
    0: { x: 150, y: 100 }, 1: { x: 350, y: 100 },
    2: { x: 350, y: 250 }, 3: { x: 150, y: 250 },
    4: { x: 200, y: 175 }, 5: { x: 400, y: 175 },
    6: { x: 400, y: 325 }, 7: { x: 200, y: 325 }
  };

  const simpleNodes: Record<string, { x: number; y: number }> = {
    a: { x: 150, y: 150 }, b: { x: 300, y: 100 },
    c: { x: 450, y: 150 }, d: { x: 400, y: 300 },
    e: { x: 200, y: 300 }
  };

  const demos = {
    path: {
      title: '欧拉路径 Eulerian Path',
      desc: '经过每条边恰好一次，起点≠终点',
      nodes: simpleNodes,
      sequence: ['a', 'b', 'c', 'd', 'e', 'a', 'c', 'e'],
      edges: [['a','b'],['b','c'],['c','d'],['d','e'],['e','a'],['a','c'],['c','e']] as [string,string][],
      color: '#3b82f6',
      isClosed: false
    },
    circuit: {
      title: '欧拉回路 Eulerian Circuit',
      desc: '经过每条边恰好一次，起点=终点',
      nodes: simpleNodes,
      sequence: ['a', 'b', 'c', 'd', 'e', 'c', 'a', 'e', 'a'],
      edges: [['a','b'],['b','c'],['c','d'],['d','e'],['e','c'],['c','a'],['a','e'],['e','a']] as [string,string][],
      color: '#10b981',
      isClosed: true
    },
    cube: {
      title: '六面体图的欧拉回路',
      desc: '正方体展开图，五个柏拉图图之一',
      nodes: cubeNodes,
      sequence: [0,1,2,3,0,4,5,1,5,6,2,6,7,3,7,4,0] as any,
      edges: [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,1],[5,6],[6,2],[6,7],[7,3],[7,4],[4,0]] as [any,any][],
      color: '#8b5cf6',
      isClosed: true
    }
  };

  const demo = demos[mode];

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [mode]);

  useEffect(() => {
    if (!isPlaying || currentStep >= demo.sequence.length - 1) {
      if (currentStep >= demo.sequence.length - 1) setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 600);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep]);

  const getNodeDegree = (node: any) => {
    return demo.edges.filter(([a, b]) => a === node || b === node).length;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">欧拉路径与回路</h3>
        <p className="text-blue-100 text-sm">经过每条边恰好一次的路径</p>
      </div>

      <div className="p-6">
        <div className="mb-4 flex gap-2">
          {(['path', 'circuit', 'cube'] as DemoMode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-4 py-3 rounded-lg font-semibold ${
                mode === m ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
              {m === 'path' ? '欧拉路径' : m === 'circuit' ? '欧拉回路' : '六面体图'}
            </button>
          ))}
        </div>

        <div className="mb-4 bg-blue-50 rounded-xl p-4">
          <h4 className="font-bold mb-1">{demo.title}</h4>
          <p className="text-sm text-slate-600 mb-2">{demo.desc}</p>
          <div className="text-xs text-slate-500">
            {demo.isClosed ? '✅ 闭合路径（起点=终点）' : '🔓 开放路径（起点≠终点）'}
          </div>
        </div>

        <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h5 className="font-bold text-sm text-yellow-800 mb-2">🎯 欧拉路径判定法则</h5>
          <ul className="text-xs text-yellow-700 space-y-1">
            <li>• <strong>欧拉路径</strong>存在 ⟺ 恰有0或2个奇度节点</li>
            <li>• <strong>欧拉回路</strong>存在 ⟺ 所有节点度数为偶数</li>
            <li>• 如果有2个奇度节点，它们必是起点和终点</li>
          </ul>
        </div>

        <svg width="600" height="400" viewBox="0 0 600 400" className="w-full mb-4">
          {demo.edges.map(([from, to], i) => {
            const fromPos = demo.nodes[from];
            const toPos = demo.nodes[to];
            const isVisited = i < currentStep;
            const isActive = i === currentStep - 1;
            return (
              <motion.line key={i}
                x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
                stroke={isVisited ? demo.color : '#cbd5e1'}
                strokeWidth={isActive ? 6 : isVisited ? 4 : 2}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: isVisited ? 1 : 0.3 }}
              />
            );
          })}

          {Object.entries(demo.nodes).map(([node, pos]) => {
            const idx = demo.sequence.indexOf(mode === 'cube' ? parseInt(node) : node);
            const isCurrent = demo.sequence[currentStep] === (mode === 'cube' ? parseInt(node) : node);
            const isVisited = idx !== -1 && idx <= currentStep;
            const degree = getNodeDegree(mode === 'cube' ? parseInt(node) : node);
            const isOdd = degree % 2 === 1;
            return (
              <g key={node}>
                <motion.circle
                  cx={pos.x} cy={pos.y} r={isCurrent ? 28 : 22}
                  fill={isVisited ? demo.color : '#f1f5f9'}
                  stroke={isOdd ? '#ef4444' : '#94a3b8'}
                  strokeWidth={isCurrent ? 3 : 2}
                  strokeDasharray={isOdd ? '4,2' : '0'}
                />
                <text x={pos.x} y={pos.y + 5} className="text-sm font-bold"
                  fill={isVisited ? 'white' : '#475569'} textAnchor="middle">
                  {node}
                </text>
                <text x={pos.x + 20} y={pos.y - 18} className="text-xs font-bold"
                  fill={isOdd ? '#ef4444' : '#64748b'}>
                  d={degree}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mb-4 text-sm">
          <div className="font-semibold mb-1">边的访问顺序:</div>
          <div className="text-slate-700">
            {demo.edges.map((edge, i) => (
              <span key={i} className={i < currentStep ? 'text-blue-600 font-bold' : 'text-slate-400'}>
                {i > 0 && ' → '}
                {edge[0]}-{edge[1]}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= demo.sequence.length - 1}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg disabled:opacity-50">
            {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
          </button>
          <button onClick={() => { setCurrentStep(0); setIsPlaying(false); }}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg">
            🔄 重置
          </button>
          <div className="flex-1" />
          <div className="text-sm text-slate-600 self-center">
            边: {currentStep} / {demo.edges.length}
          </div>
        </div>
      </div>
    </div>
  );
}
