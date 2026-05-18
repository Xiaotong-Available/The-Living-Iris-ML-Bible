'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SceneType = 'basic' | 'shortest' | 'karate';

type SceneConfig = {
  title: string;
  desc: string;
  graph: Record<string, { x: number; y: number }>;
  edges: [string, string][];
  color: string;
  pathSequence?: string[];
  bfsSequence?: Array<{ current: string; queue: string[]; visited: string[]; found?: boolean }>;
  paths?: Array<{ name: string; seq: string[]; color: string }>;
  removedEdge?: [string, string];
};

export default function ConnectivityPathFindingDemo() {
  const [scene, setScene] = useState<SceneType>('basic');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const graphBasic: Record<string, { x: number; y: number }> = {
    a: { x: 100, y: 150 }, b: { x: 180, y: 80 }, c: { x: 260, y: 150 },
    d: { x: 340, y: 80 }, e: { x: 450, y: 200 }, f: { x: 260, y: 280 },
    g: { x: 340, y: 220 }, h: { x: 180, y: 220 }, i: { x: 420, y: 280 },
    j: { x: 100, y: 350 }, k: { x: 200, y: 400 }, l: { x: 300, y: 50 }
  };

  const scenes: Record<SceneType, SceneConfig> = {
    basic: {
      title: '图1：节点连接',
      desc: '从节点a到节点i的BFS路径查找',
      graph: graphBasic,
      edges: [['a','b'],['a','c'],['b','c'],['c','d'],['c','g'],['c','h'],['g','i'],['h','l'],['j','k']] as [string,string][],
      pathSequence: ['a','c','g','i'],
      bfsSequence: [
        { current: 'a', queue: ['a'], visited: ['a'] },
        { current: 'a', queue: ['b','c'], visited: ['a','b','c'] },
        { current: 'b', queue: ['c'], visited: ['a','b','c'] },
        { current: 'c', queue: ['d','g','h'], visited: ['a','b','c','d','g','h'] },
        { current: 'd', queue: ['g','h'], visited: ['a','b','c','d','g','h'] },
        { current: 'g', queue: ['h','i'], visited: ['a','b','c','d','g','h','i'] },
        { current: 'h', queue: ['i','l'], visited: ['a','b','c','d','g','h','i','l'] },
        { current: 'i', queue: [], visited: ['a','b','c','d','g','h','i','l'], found: true }
      ],
      color: '#3b82f6'
    },
    shortest: {
      title: '图2：最短路径对比',
      desc: '3条不同路径：Path 1/2/3',
      graph: { a: {x:100,y:200}, c: {x:250,y:150}, g: {x:400,y:200}, i: {x:550,y:250},
               l: {x:250,y:300}, b: {x:400,y:100}, d: {x:550,y:150}, f: {x:400,y:300}, h: {x:250,y:250} },
      edges: [['a','c'],['c','g'],['g','i'],['a','l'],['l','i'],['a','b'],['b','d'],['d','f'],['f','h'],['h','i']] as [string,string][],
      paths: [
        { name: 'Path 1', seq: ['a','c','g','i'], color: '#10b981' },
        { name: 'Path 2', seq: ['a','l','i'], color: '#f59e0b' },
        { name: 'Path 3', seq: ['a','b','d','f','h','i'], color: '#ef4444' }
      ],
      color: '#10b981'
    },
    karate: {
      title: '图3：空手道俱乐部',
      desc: '节点11→18路径，移除边后不连通',
      graph: { 0:{x:250,y:150}, 11:{x:400,y:150}, 18:{x:550,y:150}, 
               1:{x:200,y:200}, 2:{x:300,y:100}, 3:{x:350,y:250} },
      edges: [['0','1'],['0','2'],['0','11'],['11','18'],['1','2'],['2','3']] as [string,string][],
      pathSequence: ['11','0','2','3'],
      removedEdge: ['0','11'] as [string, string],
      color: '#8b5cf6'
    }
  };

  const currentScene = scenes[scene];
  const maxSteps = scene === 'basic' ? currentScene.bfsSequence!.length : 
                   scene === 'shortest' ? Math.max(...currentScene.paths!.map(p => p.seq.length)) :
                   currentScene.pathSequence!.length + 2;

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [scene]);

  useEffect(() => {
    if (!isPlaying || currentStep >= maxSteps - 1) {
      if (currentStep >= maxSteps - 1) setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setCurrentStep(prev => prev + 1), 800 / speed);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, speed, maxSteps]);

  const renderBasicScene = () => {
    const state = currentScene.bfsSequence![Math.min(currentStep, currentScene.bfsSequence!.length - 1)];
    return (
      <>
        <svg width="600" height="450" className="w-full mb-4">
          {currentScene.edges.map((edge, i) => {
            const [from, to] = edge;
            const fromPos = currentScene.graph[from];
            const toPos = currentScene.graph[to];
            const isInPath = currentScene.pathSequence!.includes(from) && currentScene.pathSequence!.includes(to) &&
              Math.abs(currentScene.pathSequence!.indexOf(from) - currentScene.pathSequence!.indexOf(to)) === 1;
            return (
              <line key={i} x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
                stroke={isInPath ? '#fbbf24' : '#cbd5e1'}
                strokeWidth={isInPath ? 5 : 2} />
            );
          })}

          {Object.entries(currentScene.graph).map(([node, pos]) => {
            const isVisited = state.visited.includes(node);
            const isCurrent = state.current === node;
            const isInQueue = state.queue.includes(node);
            return (
              <g key={node}>
                <motion.circle cx={pos.x} cy={pos.y} r={isCurrent ? 28 : 22}
                  fill={isCurrent ? '#fbbf24' : isVisited ? currentScene.color : '#f1f5f9'}
                  stroke={isInQueue ? '#ef4444' : '#94a3b8'}
                  strokeWidth={isInQueue ? 3 : 2}
                  strokeDasharray={isInQueue ? '4,2' : '0'}
                  animate={{ r: isCurrent ? 28 : 22 }}
                />
                <text x={pos.x} y={pos.y + 5} className="text-sm font-bold"
                  fill={isVisited || isCurrent ? 'white' : '#475569'} textAnchor="middle">
                  {node}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
          <div className="bg-blue-50 rounded-lg p-3 border">
            <div className="font-bold mb-1">队列 Queue</div>
            <div className="text-blue-700">{state.queue.join(' → ') || '空'}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-3 border">
            <div className="font-bold mb-1">已访问 Visited</div>
            <div className="text-green-700">{state.visited.join(', ')}</div>
          </div>
        </div>

        {state.found && (
          <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}}
            className="bg-green-100 border-2 border-green-400 rounded-lg p-4 mb-4">
            ✅ 找到路径: {currentScene.pathSequence!.join(' → ')}
          </motion.div>
        )}
      </>
    );
  };

  const renderShortestScene = () => {
    return (
      <>
        <svg width="700" height="350" className="w-full mb-4">
          {currentScene.edges.map((edge, i) => {
            const [from, to] = edge;
            const fromPos = currentScene.graph[from];
            const toPos = currentScene.graph[to];
            return <line key={i} x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
              stroke="#cbd5e1" strokeWidth={2} />;
          })}

          {currentScene.paths!.map((path, pidx) => {
            const seqToShow = path.seq.slice(0, currentStep + 1);
            return seqToShow.map((node, i) => {
              if (i === 0) return null;
              const prev = seqToShow[i - 1];
              const fromPos = currentScene.graph[prev];
              const toPos = currentScene.graph[node];
              return (
                <motion.line key={`${pidx}-${i}`}
                  x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
                  stroke={path.color} strokeWidth={4}
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              );
            });
          })}

          {Object.entries(currentScene.graph).map(([node, pos]) => (
            <g key={node}>
              <circle cx={pos.x} cy={pos.y} r={20} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={2} />
              <text x={pos.x} y={pos.y + 5} className="text-sm font-bold" fill="#475569" textAnchor="middle">{node}</text>
            </g>
          ))}
        </svg>

        <div className="grid md:grid-cols-3 gap-3 text-sm">
          {currentScene.paths!.map(path => (
            <div key={path.name} className="rounded-lg p-3 border" style={{backgroundColor: `${path.color}15`}}>
              <div className="font-bold mb-1" style={{color: path.color}}>{path.name}</div>
              <div className="text-slate-600">长度: {path.seq.length - 1}</div>
              <div className="text-xs text-slate-500">{path.seq.join(' → ')}</div>
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderKarateScene = () => {
    const edgeRemoved = currentStep >= currentScene.pathSequence!.length;
    return (
      <>
        <svg width="600" height="300" className="w-full mb-4">
          {currentScene.edges.map((edge, i) => {
            const [from, to] = edge;
            const fromPos = currentScene.graph[from];
            const toPos = currentScene.graph[to];
            const isRemoved = edgeRemoved && edge[0] === currentScene.removedEdge![0] && edge[1] === currentScene.removedEdge![1];
            return (
              <line key={i} x1={fromPos.x} y1={fromPos.y} x2={toPos.x} y2={toPos.y}
                stroke={isRemoved ? '#ef4444' : '#94a3b8'}
                strokeWidth={isRemoved ? 3 : 2}
                strokeDasharray={isRemoved ? '5,5' : '0'}
                opacity={isRemoved ? 0.3 : 1} />
            );
          })}

          {Object.entries(currentScene.graph).map(([node, pos]) => {
            const isInPath = currentStep < currentScene.pathSequence!.length && 
                            currentScene.pathSequence!.slice(0, currentStep + 1).includes(node);
            return (
              <g key={node}>
                <circle cx={pos.x} cy={pos.y} r={22}
                  fill={isInPath ? currentScene.color : '#f1f5f9'}
                  stroke="#94a3b8" strokeWidth={2} />
                <text x={pos.x} y={pos.y + 5} className="text-sm font-bold"
                  fill={isInPath ? 'white' : '#475569'} textAnchor="middle">{node}</text>
              </g>
            );
          })}
        </svg>

        {edgeRemoved && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}}
            className="bg-red-100 border-2 border-red-400 rounded-lg p-4">
            ❌ 移除边(0,11)后，节点11和节点18不再连通
          </motion.div>
        )}
      </>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">连通性与路径查找</h3>
        <p className="text-blue-100 text-sm">BFS算法动态演示</p>
      </div>

      <div className="p-6">
        <div className="mb-4 flex gap-2">
          {(['basic', 'shortest', 'karate'] as SceneType[]).map(s => (
            <button key={s} onClick={() => setScene(s)}
              className={`px-4 py-3 rounded-lg font-semibold ${
                scene === s ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
              {scenes[s].title.split('：')[0]}
            </button>
          ))}
        </div>

        <div className="mb-4 bg-blue-50 rounded-xl p-4">
          <h4 className="font-bold mb-1">{currentScene.title}</h4>
          <p className="text-sm text-slate-600">{currentScene.desc}</p>
        </div>

        {scene === 'basic' && renderBasicScene()}
        {scene === 'shortest' && renderShortestScene()}
        {scene === 'karate' && renderKarateScene()}

        <div className="flex items-center gap-4">
          <button onClick={() => setIsPlaying(!isPlaying)}
            disabled={currentStep >= maxSteps - 1}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg disabled:opacity-50">
            {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
          </button>
          <button onClick={() => { setCurrentStep(0); setIsPlaying(false); }}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg">
            🔄 重置
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">速度:</span>
            {[0.5, 1, 2, 3].map(s => (
              <button key={s} onClick={() => setSpeed(s)}
                className={`px-3 py-2 rounded-lg ${speed === s ? 'bg-blue-500 text-white' : 'bg-slate-200'}`}>
                {s}x
              </button>
            ))}
          </div>
          <div className="text-sm text-slate-600">
            步骤: {currentStep + 1} / {maxSteps}
          </div>
        </div>
      </div>
    </div>
  );
}
