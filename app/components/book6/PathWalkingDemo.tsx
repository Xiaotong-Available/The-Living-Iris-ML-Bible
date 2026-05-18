'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ConceptType = 'walk' | 'trail' | 'path' | 'circuit' | 'cycle';

interface PathConfig {
  name: string;
  description: string;
  sequence: string[];
  allowDupNode: boolean;
  allowDupEdge: boolean;
  closed: boolean;
  color: string;
}

export default function PathWalkingDemo() {
  const [concept, setConcept] = useState<ConceptType>('walk');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [visitedNodes, setVisitedNodes] = useState<Map<string, number>>(new Map());
  const [visitedEdges, setVisitedEdges] = useState<Map<string, number>>(new Map());
  const [showAlert, setShowAlert] = useState<{ type: 'node' | 'edge'; name: string } | null>(null);

  const paths: Record<ConceptType, PathConfig> = {
    walk: {
      name: '通道 Walk',
      description: '允许重复节点和重复边',
      sequence: ['a', 'b', 'c', 'a', 'c', 'd'],
      allowDupNode: true,
      allowDupEdge: true,
      closed: false,
      color: '#3b82f6'
    },
    trail: {
      name: '迹 Trail',
      description: '允许重复节点，不允许重复边',
      sequence: ['a', 'b', 'd', 'a', 'c'],
      allowDupNode: true,
      allowDupEdge: false,
      closed: false,
      color: '#10b981'
    },
    path: {
      name: '路径 Path',
      description: '不允许重复节点和重复边',
      sequence: ['a', 'b', 'c', 'd'],
      allowDupNode: false,
      allowDupEdge: false,
      closed: false,
      color: '#8b5cf6'
    },
    circuit: {
      name: '回路 Circuit',
      description: '允许重复节点，不允许重复边，首尾闭合',
      sequence: ['a', 'd', 'c', 'a', 'b', 'a'],
      allowDupNode: true,
      allowDupEdge: false,
      closed: true,
      color: '#f59e0b'
    },
    cycle: {
      name: '环 Cycle',
      description: '不允许重复节点（除首尾），不允许重复边，首尾闭合',
      sequence: ['a', 'd', 'c', 'b', 'a'],
      allowDupNode: false,
      allowDupEdge: false,
      closed: true,
      color: '#ef4444'
    }
  };

  const nodePositions: Record<string, { x: number; y: number }> = {
    a: { x: 150, y: 100 },
    b: { x: 450, y: 100 },
    c: { x: 450, y: 300 },
    d: { x: 150, y: 300 }
  };

  const currentPath = paths[concept];

  const getEdgeKey = (from: string, to: string) => {
    return [from, to].sort().join('-');
  };

  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setVisitedNodes(new Map());
    setVisitedEdges(new Map());
    setShowAlert(null);
  };

  useEffect(() => {
    reset();
  }, [concept]);

  useEffect(() => {
    if (!isPlaying || currentStep >= currentPath.sequence.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      const nextStep = currentStep + 1;
      const currentNode = currentPath.sequence[nextStep];
      const prevNode = currentPath.sequence[nextStep - 1];
      const edgeKey = getEdgeKey(prevNode, currentNode);

      const newVisitedNodes = new Map(visitedNodes);
      const nodeVisitCount = (newVisitedNodes.get(currentNode) || 0) + 1;
      
      if (nodeVisitCount > 1 && !currentPath.allowDupNode && nextStep !== currentPath.sequence.length - 1) {
        setShowAlert({ type: 'node', name: currentNode });
        setTimeout(() => setShowAlert(null), 1500);
      }
      newVisitedNodes.set(currentNode, nodeVisitCount);
      setVisitedNodes(newVisitedNodes);

      const newVisitedEdges = new Map(visitedEdges);
      const edgeVisitCount = (newVisitedEdges.get(edgeKey) || 0) + 1;
      
      if (edgeVisitCount > 1 && !currentPath.allowDupEdge) {
        setShowAlert({ type: 'edge', name: `${prevNode}-${currentNode}` });
        setTimeout(() => setShowAlert(null), 1500);
      }
      newVisitedEdges.set(edgeKey, edgeVisitCount);
      setVisitedEdges(newVisitedEdges);

      setCurrentStep(nextStep);
    }, 1000 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, speed, concept]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          路径行走动画
        </h3>
        <p className="text-blue-100 text-sm">
          观察路径如何逐步行走，理解不同概念的规则差异
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-5 gap-2">
          {(Object.keys(paths) as ConceptType[]).map((key) => (
            <button
              key={key}
              onClick={() => setConcept(key)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                concept === key
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {paths[key].name.split(' ')[1]}
            </button>
          ))}
        </div>

        <div className="mb-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-4 border border-slate-200">
          <div className="flex items-start gap-3 mb-3">
            <div className="text-2xl">🎯</div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-800 mb-1">{currentPath.name}</h4>
              <p className="text-sm text-slate-600">{currentPath.description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span>{currentPath.allowDupNode ? '✅' : '❌'}</span>
              <span className="text-slate-600">重复节点</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{currentPath.allowDupEdge ? '✅' : '❌'}</span>
              <span className="text-slate-600">重复边</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{currentPath.closed ? '✅' : '❌'}</span>
              <span className="text-slate-600">首尾闭合</span>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showAlert && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <p className="font-bold text-yellow-800">
                    检测到重复{showAlert.type === 'node' ? '节点' : '边'}
                  </p>
                  <p className="text-sm text-yellow-700">
                    {showAlert.name} - {showAlert.type === 'node' ? '节点' : '边'}被多次访问
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <svg width="600" height="400" viewBox="0 0 600 400" className="w-full">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill={currentPath.color} />
              </marker>
            </defs>

            {currentPath.sequence.slice(0, currentStep + 1).map((node, i) => {
              if (i === 0) return null;
              const prevNode = currentPath.sequence[i - 1];
              const fromPos = nodePositions[prevNode];
              const toPos = nodePositions[node];
              const edgeKey = getEdgeKey(prevNode, node);
              const visitCount = visitedEdges.get(edgeKey) || 0;
              const isActive = i === currentStep;

              return (
                <g key={`edge-${i}`}>
                  <motion.line
                    x1={fromPos.x}
                    y1={fromPos.y}
                    x2={toPos.x}
                    y2={toPos.y}
                    stroke={currentPath.color}
                    strokeWidth={isActive ? 6 : 4}
                    strokeDasharray={visitCount > 1 ? '8,4' : '0'}
                    initial={{ pathLength: 0, opacity: 0.5 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  {isActive && (
                    <motion.circle
                      r="8"
                      fill={currentPath.color}
                      initial={{ cx: fromPos.x, cy: fromPos.y }}
                      animate={{ cx: toPos.x, cy: toPos.y }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                  
                  {visitCount > 1 && (
                    <text
                      x={(fromPos.x + toPos.x) / 2}
                      y={(fromPos.y + toPos.y) / 2 - 10}
                      className="text-xs font-bold fill-red-600"
                      textAnchor="middle"
                    >
                      ×{visitCount}
                    </text>
                  )}
                </g>
              );
            })}

            {Object.entries(nodePositions).map(([node, pos]) => {
              const visitCount = visitedNodes.get(node) || 0;
              const isCurrent = currentPath.sequence[currentStep] === node;
              const isVisited = visitCount > 0;

              return (
                <g key={`node-${node}`}>
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isCurrent ? 35 : 25}
                    fill={isVisited ? currentPath.color : '#e2e8f0'}
                    stroke={isCurrent ? '#fbbf24' : '#64748b'}
                    strokeWidth={isCurrent ? 4 : 2}
                    animate={{ r: isCurrent ? 35 : 25 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    className="text-lg font-bold fill-white"
                    textAnchor="middle"
                  >
                    {node.toUpperCase()}
                  </text>
                  
                  {visitCount > 1 && (
                    <motion.circle
                      cx={pos.x + 20}
                      cy={pos.y - 20}
                      r="12"
                      fill="#ef4444"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <animate
                        attributeName="opacity"
                        values="1;0.5;1"
                        dur="1s"
                        repeatCount="indefinite"
                      />
                    </motion.circle>
                  )}
                  
                  {visitCount > 1 && (
                    <text
                      x={pos.x + 20}
                      y={pos.y - 16}
                      className="text-xs font-bold fill-white"
                      textAnchor="middle"
                    >
                      {visitCount}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mb-6 bg-slate-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-slate-600">
              路径序列: <span className="font-mono font-bold text-slate-800">
                {currentPath.sequence.map((n, i) => (
                  <span key={i} className={i <= currentStep ? 'text-blue-600' : 'text-slate-400'}>
                    {i > 0 && ' → '}{n.toUpperCase()}
                  </span>
                ))}
              </span>
            </div>
            <div className="text-sm font-semibold text-slate-700">
              步骤: {currentStep + 1} / {currentPath.sequence.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= currentPath.sequence.length - 1}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
          </button>
          
          <button
            onClick={reset}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors"
          >
            🔄 重置
          </button>

          <div className="flex-1"></div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">速度:</span>
            {[0.5, 1, 2, 3].map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                  speed === s
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
