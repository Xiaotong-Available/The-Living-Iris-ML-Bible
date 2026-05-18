'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type DemoType = 'circuit' | 'cycle';

export default function CircuitAndCycleDemo() {
  const [demoType, setDemoType] = useState<DemoType>('circuit');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nodePos: Record<string, { x: number; y: number }> = {
    a: { x: 150, y: 100 }, b: { x: 450, y: 100 },
    c: { x: 450, y: 300 }, d: { x: 150, y: 300 }, e: { x: 300, y: 200 }
  };

  const demos = {
    circuit: {
      name: '回路 Circuit',
      desc: '首尾闭合，允许重复节点，不允许重复边',
      seq: ['a', 'd', 'c', 'a', 'b', 'e', 'a'],
      color: '#f59e0b'
    },
    cycle: {
      name: '环 Cycle',
      desc: '首尾闭合，不允许重复节点（除首尾），不允许重复边',
      seq: ['a', 'd', 'c', 'b', 'a'],
      color: '#ef4444'
    }
  };

  const demo = demos[demoType];

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [demoType]);

  useEffect(() => {
    if (!isPlaying || currentStep >= demo.seq.length - 1) {
      if (currentStep >= demo.seq.length - 1) setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 800);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep]);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">回路与环</h3>
        <p className="text-orange-100 text-sm">理解闭合路径的两种形式</p>
      </div>

      <div className="p-6">
        <div className="mb-4 flex gap-2">
          {(['circuit', 'cycle'] as DemoType[]).map((t) => (
            <button key={t} onClick={() => setDemoType(t)}
              className={`px-4 py-3 rounded-lg font-semibold ${
                demoType === t ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
              {demos[t].name}
            </button>
          ))}
        </div>

        <div className="mb-4 bg-orange-50 rounded-xl p-4">
          <h4 className="font-bold mb-1">{demo.name}</h4>
          <p className="text-sm text-slate-600">{demo.desc}</p>
        </div>

        <svg width="600" height="400" viewBox="0 0 600 400" className="w-full mb-4">
          {demo.seq.slice(0, currentStep + 1).map((node, i) => {
            if (i === 0) return null;
            const prev = demo.seq[i - 1];
            const fromPos = nodePos[prev];
            const toPos = nodePos[node];
            return (
              <motion.line key={i}
                x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
                stroke={demo.color} strokeWidth={i === currentStep ? 5 : 3}
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            );
          })}

          {Object.entries(nodePos).map(([node, pos]) => {
            const idx = demo.seq.indexOf(node);
            const isCurrent = demo.seq[currentStep] === node;
            const isVisited = idx !== -1 && idx <= currentStep;
            return (
              <g key={node}>
                <motion.circle
                  cx={pos.x} cy={pos.y} r={isCurrent ? 32 : 25}
                  fill={isVisited ? demo.color : '#f1f5f9'}
                  stroke={isCurrent ? '#fbbf24' : '#94a3b8'}
                  strokeWidth={isCurrent ? 3 : 2}
                />
                <text x={pos.x} y={pos.y + 5} className="text-lg font-bold"
                  fill={isVisited ? 'white' : '#475569'} textAnchor="middle">
                  {node.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mb-4 text-sm text-slate-700">
          序列: {demo.seq.map((n, i) => (
            <span key={i} className={i <= currentStep ? 'text-orange-600 font-bold' : 'text-slate-400'}>
              {i > 0 && ' → '}{n.toUpperCase()}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <button onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= demo.seq.length - 1}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg disabled:opacity-50">
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button onClick={() => { setCurrentStep(0); setIsPlaying(false); }}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg">
            🔄
          </button>
        </div>
      </div>
    </div>
  );
}
