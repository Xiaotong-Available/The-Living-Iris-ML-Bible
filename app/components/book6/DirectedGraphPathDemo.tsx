'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DemoMode = 'paths_0_3' | 'paths_3_0' | 'cycles';

export default function DirectedGraphPathDemo() {
  const [mode, setMode] = useState<DemoMode>('paths_0_3');
  const [selectedPath, setSelectedPath] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const nodePositions: Record<number, { x: number; y: number }> = {
    0: { x: 300, y: 80 },
    1: { x: 150, y: 200 },
    2: { x: 450, y: 200 },
    3: { x: 100, y: 350 },
    4: { x: 500, y: 350 }
  };

  const directedEdges: [number, number][] = [
    [0, 1], [1, 3], [0, 2], [2, 4], [4, 3], 
    [1, 0], [3, 2], [2, 1], [4, 2]
  ];

  const pathsData = {
    paths_0_3: {
      title: '节点 0 → 3 的路径',
      paths: [
        { nodes: [0, 1, 3], edges: [[0, 1], [1, 3]] as [number, number][] },
        { nodes: [0, 2, 4, 3], edges: [[0, 2], [2, 4], [4, 3]] as [number, number][] }
      ],
      color: '#3b82f6'
    },
    paths_3_0: {
      title: '节点 3 → 0 的路径',
      paths: [
        { nodes: [3, 2, 1, 0], edges: [[3, 2], [2, 1], [1, 0]] as [number, number][] }
      ],
      color: '#10b981'
    },
    cycles: {
      title: '有向图中的环',
      paths: [
        { nodes: [0, 1, 0], edges: [[0, 1], [1, 0]] as [number, number][] },
        { nodes: [1, 3, 2, 1], edges: [[1, 3], [3, 2], [2, 1]] as [number, number][] },
        { nodes: [2, 4, 2], edges: [[2, 4], [4, 2]] as [number, number][] }
      ],
      color: '#ef4444'
    }
  };

  const currentModeData = pathsData[mode];
  const currentPath = currentModeData.paths[selectedPath];

  useEffect(() => {
    setIsAnimating(false);
    setCurrentStep(0);
    setSelectedPath(0);
  }, [mode]);

  useEffect(() => {
    setIsAnimating(false);
    setCurrentStep(0);
  }, [selectedPath]);

  useEffect(() => {
    if (!isAnimating || currentStep >= currentPath.nodes.length - 1) {
      if (currentStep >= currentPath.nodes.length - 1) setIsAnimating(false);
      return;
    }
    const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 800);
    return () => clearTimeout(timer);
  }, [isAnimating, currentStep]);

  const isEdgeInPath = (from: number, to: number) => {
    return currentPath.edges.some(([f, t]) => f === from && t === to);
  };

  const isEdgeActive = (from: number, to: number) => {
    if (currentStep === 0) return false;
    const edge = currentPath.edges[currentStep - 1];
    return edge && edge[0] === from && edge[1] === to;
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200">
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">有向图路径与环</h3>
        <p className="text-purple-100 text-sm">探索有向图中的路径方向约束和环检测</p>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {(['paths_0_3', 'paths_3_0', 'cycles'] as DemoMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                mode === m ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {m === 'paths_0_3' ? '0→3' : m === 'paths_3_0' ? '3→0' : '环'}
            </button>
          ))}
        </div>

        <div className="mb-4 bg-purple-50 rounded-xl p-4">
          <h4 className="font-bold mb-2">{currentModeData.title}</h4>
          <div className="flex gap-2">
            {currentModeData.paths.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPath(idx)}
                className={`px-3 py-2 rounded-lg ${
                  selectedPath === idx ? 'bg-purple-500 text-white' : 'bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <svg width="600" height="450" viewBox="0 0 600 450" className="w-full mb-4">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
            </marker>
            <marker id="arrow-path" markerWidth="12" markerHeight="12" refX="10" refY="3" orient="auto">
              <polygon points="0 0, 12 3, 0 6" fill={currentModeData.color} />
            </marker>
          </defs>

          {directedEdges.map(([from, to], idx) => {
            const fromPos = nodePositions[from];
            const toPos = nodePositions[to];
            const inPath = isEdgeInPath(from, to);
            const active = isEdgeActive(from, to);
            const dx = toPos.x - fromPos.x;
            const dy = toPos.y - fromPos.y;
            const len = Math.sqrt(dx * dx + dy * dy);
            const offset = 28;
            const sx = fromPos.x + (dx / len) * offset;
            const sy = fromPos.y + (dy / len) * offset;
            const ex = toPos.x - (dx / len) * offset;
            const ey = toPos.y - (dy / len) * offset;

            return (
              <g key={idx}>
                <motion.line
                  x1={sx} y1={sy} x2={ex} y2={ey}
                  stroke={active ? '#fbbf24' : inPath ? currentModeData.color : '#cbd5e1'}
                  strokeWidth={active ? 5 : inPath ? 3 : 2}
                  markerEnd={`url(#${inPath ? 'arrow-path' : 'arrow'})`}
                  animate={{ opacity: inPath ? 1 : 0.3 }}
                />
                {active && (
                  <motion.circle r="6" fill="#fbbf24"
                    initial={{ cx: sx, cy: sy }}
                    animate={{ cx: ex, cy: ey }}
                    transition={{ duration: 0.8 }}
                  />
                )}
              </g>
            );
          })}

          {Object.entries(nodePositions).map(([node, pos]) => {
            const n = parseInt(node);
            const idx = currentPath.nodes.indexOf(n);
            const isCurrent = currentPath.nodes[currentStep] === n;
            const isVisited = idx !== -1 && idx <= currentStep;
            return (
              <g key={node}>
                <motion.circle
                  cx={pos.x} cy={pos.y} r={isCurrent ? 32 : 25}
                  fill={isVisited ? currentModeData.color : '#f1f5f9'}
                  stroke={isCurrent ? '#fbbf24' : '#94a3b8'}
                  strokeWidth={isCurrent ? 3 : 2}
                />
                <text x={pos.x} y={pos.y + 5} className="text-lg font-bold" fill={isVisited ? 'white' : '#475569'} textAnchor="middle">{node}</text>
              </g>
            );
          })}
        </svg>

        <div className="flex gap-4">
          <button onClick={() => setIsAnimating(!isAnimating)}
            disabled={currentStep >= currentPath.nodes.length - 1}
            className="px-6 py-3 bg-purple-500 text-white rounded-lg disabled:opacity-50">
            {isAnimating ? '⏸️ 暂停' : '▶️ 播放'}
          </button>
          <button onClick={() => { setCurrentStep(0); setIsAnimating(false); }}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg">
            🔄 重置
          </button>
          <div className="flex-1" />
          <div className="text-sm text-slate-600 self-center">
            步骤: {currentStep + 1} / {currentPath.nodes.length}
          </div>
        </div>
      </div>
    </div>
  );
}
