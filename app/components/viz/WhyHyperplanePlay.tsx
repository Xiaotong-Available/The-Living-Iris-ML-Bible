'use client';
import { useState, useRef } from 'react';

export default function WhyHyperplanePlay() {
  const [mode, setMode] = useState<'separate' | 'distance'>('separate');
  const [lineAngle, setLineAngle] = useState(45);
  const [lineOffset, setLineOffset] = useState(0);
  const [testPoint, setTestPoint] = useState({ x: 1.5, y: 0.5 });
  const svgRef = useRef<SVGSVGElement>(null);

  // Two classes of points
  const classA = [
    { x: -1.2, y: 0.8 }, { x: -0.8, y: 1.2 }, { x: -1.5, y: 0.3 },
    { x: -0.5, y: 0.9 }, { x: -1.0, y: 0.5 }, { x: -0.7, y: 1.5 }
  ];
  const classB = [
    { x: 1.2, y: -0.3 }, { x: 0.8, y: -0.8 }, { x: 1.5, y: 0.2 },
    { x: 0.6, y: -0.5 }, { x: 1.0, y: -1.0 }, { x: 1.3, y: -0.6 }
  ];

  // Line: w·x + b = 0, where w = [cos(θ), sin(θ)]
  const rad = (lineAngle * Math.PI) / 180;
  const w = { x: Math.cos(rad), y: Math.sin(rad) };
  const b = -lineOffset;

  // Check which side a point is on
  const classify = (p: { x: number; y: number }) => {
    return w.x * p.x + w.y * p.y + b;
  };

  // Distance from point to line
  const distance = (p: { x: number; y: number }) => {
    return Math.abs(w.x * p.x + w.y * p.y + b);
  };

  // Check if all points are correctly separated
  const allANegative = classA.every(p => classify(p) < 0);
  const allBPositive = classB.every(p => classify(p) > 0);
  const isSeparated = allANegative && allBPositive;

  const scale = 60;
  const cx = 150, cy = 150;

  // Calculate line endpoints
  const lineLength = 200;
  const perpX = -w.y, perpY = w.x;
  const lineX1 = cx + lineOffset * w.x * scale - perpX * lineLength;
  const lineY1 = cy - lineOffset * w.y * scale + perpY * lineLength;
  const lineX2 = cx + lineOffset * w.x * scale + perpX * lineLength;
  const lineY2 = cy - lineOffset * w.y * scale - perpY * lineLength;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || mode !== 'distance') return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 300 - cx) / scale;
    const y = -(((e.clientY - rect.top) / rect.height * 300 - cy) / scale);
    setTestPoint({ x, y });
  };

  const testDist = distance(testPoint);
  const testSide = classify(testPoint);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-teal-500/20 rounded-full text-teal-300 text-sm mb-2">
          🎮 超平面：分类的决策边界
        </div>
        <h3 className="text-xl font-bold">一刀切开两类数据</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('separate')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'separate' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ✂️ 线性分类
        </button>
        <button onClick={() => setMode('distance')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'distance' ? 'bg-teal-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📏 点到直线距离
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg ref={svgRef} viewBox="0 0 300 300" className="w-full cursor-crosshair" onClick={handleSvgClick}>
            {/* Background with half-spaces */}
            <rect x="0" y="0" width="300" height="300" fill="#1e293b" rx="8" />
            
            {/* Half-space coloring */}
            <clipPath id="positiveHalf">
              <polygon points={`${lineX1},${lineY1} ${lineX2},${lineY2} ${lineX2 + w.x * 300},${lineY2 - w.y * 300} ${lineX1 + w.x * 300},${lineY1 - w.y * 300}`} />
            </clipPath>
            <rect x="0" y="0" width="300" height="300" fill="#10b98120" clipPath="url(#positiveHalf)" />

            {/* Grid */}
            {[-2,-1,0,1,2].map(i => (
              <g key={i}>
                <line x1={cx + i * scale} y1="30" x2={cx + i * scale} y2="270" stroke="#334155" strokeWidth="0.5" />
                <line x1="30" y1={cy - i * scale} x2="270" y2={cy - i * scale} stroke="#334155" strokeWidth="0.5" />
              </g>
            ))}

            {/* Axes */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="#475569" strokeWidth="1" />
            <line x1={cx} y1="30" x2={cx} y2="270" stroke="#475569" strokeWidth="1" />

            {/* Decision boundary (hyperplane) */}
            <line x1={lineX1} y1={lineY1} x2={lineX2} y2={lineY2}
              stroke={isSeparated ? '#10b981' : '#f59e0b'} strokeWidth="3" />

            {/* Normal vector */}
            <line x1={cx + lineOffset * w.x * scale} y1={cy - lineOffset * w.y * scale}
              x2={cx + lineOffset * w.x * scale + w.x * 40} 
              y2={cy - lineOffset * w.y * scale - w.y * 40}
              stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowHP)" />
            <text x={cx + lineOffset * w.x * scale + w.x * 45} 
              y={cy - lineOffset * w.y * scale - w.y * 45}
              fontSize="10" fill="#f59e0b">w</text>

            {/* Class A points (blue) */}
            {classA.map((p, i) => (
              <circle key={`a${i}`} cx={cx + p.x * scale} cy={cy - p.y * scale}
                r="8" fill="#3b82f6" stroke="white" strokeWidth="1" />
            ))}

            {/* Class B points (red) */}
            {classB.map((p, i) => (
              <circle key={`b${i}`} cx={cx + p.x * scale} cy={cy - p.y * scale}
                r="8" fill="#ef4444" stroke="white" strokeWidth="1" />
            ))}

            {/* Test point and distance line (distance mode) */}
            {mode === 'distance' && (
              <>
                {/* Perpendicular line to hyperplane */}
                <line 
                  x1={cx + testPoint.x * scale} y1={cy - testPoint.y * scale}
                  x2={cx + (testPoint.x - testSide * w.x) * scale} 
                  y2={cy - (testPoint.y - testSide * w.y) * scale}
                  stroke="#fbbf24" strokeWidth="2" strokeDasharray="4" />
                
                {/* Test point */}
                <circle cx={cx + testPoint.x * scale} cy={cy - testPoint.y * scale}
                  r="10" fill="#fbbf24" stroke="white" strokeWidth="2" />
                <text x={cx + testPoint.x * scale + 12} y={cy - testPoint.y * scale}
                  fontSize="10" fill="#fbbf24">测试点</text>
              </>
            )}

            <defs>
              <marker id="arrowHP" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Labels */}
            <text x="20" y="25" fontSize="10" fill="#94a3b8">wᵀx + b = 0</text>
            <text x="20" y="40" fontSize="9" fill="#10b981">绿色区域: wᵀx + b {'>'} 0</text>
          </svg>
        </div>

        {/* Right: Controls */}
        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-xl p-4">
            <div className="text-amber-300 font-bold mb-3">🎛️ 调整分类边界</div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>法向量角度 θ</span>
                  <span className="font-mono">{lineAngle}°</span>
                </div>
                <input type="range" min="0" max="180" value={lineAngle}
                  onChange={e => setLineAngle(Number(e.target.value))}
                  className="w-full accent-teal-500" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>偏移量 b</span>
                  <span className="font-mono">{lineOffset.toFixed(1)}</span>
                </div>
                <input type="range" min="-1.5" max="1.5" step="0.1" value={lineOffset}
                  onChange={e => setLineOffset(Number(e.target.value))}
                  className="w-full accent-teal-500" />
              </div>
            </div>
          </div>

          {mode === 'separate' ? (
            <div className={`rounded-xl p-4 ${isSeparated ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-amber-500/20 border border-amber-500/30'}`}>
              <div className="font-bold mb-2">
                {isSeparated ? '✅ 完美分离！' : '⚠️ 还有混淆'}
              </div>
              <p className="text-sm text-slate-300">
                {isSeparated 
                  ? '所有蓝点在负半空间，红点在正半空间。数据线性可分！'
                  : '调整角度和偏移，让直线把两类点完全分开。'}
              </p>
            </div>
          ) : (
            <div className="bg-slate-700/50 rounded-xl p-4">
              <div className="text-amber-300 font-bold mb-2">📏 点到超平面距离</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-2 bg-slate-800 rounded-lg">
                  <div className="text-xs text-slate-400">测试点</div>
                  <div className="font-mono text-amber-400">
                    ({testPoint.x.toFixed(1)}, {testPoint.y.toFixed(1)})
                  </div>
                </div>
                <div className="text-center p-2 bg-slate-800 rounded-lg">
                  <div className="text-xs text-slate-400">距离</div>
                  <div className="font-mono text-cyan-400">{testDist.toFixed(2)}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">点击图中任意位置设置测试点</p>
            </div>
          )}

          <div className="bg-teal-500/20 border border-teal-500/30 rounded-xl p-4">
            <div className="font-bold text-teal-300 mb-2">💡 核心公式</div>
            <div className="text-sm text-slate-300 space-y-1 font-mono">
              <div>超平面: wᵀx + b = 0</div>
              <div>距离: d = |wᵀx + b| / ‖w‖</div>
              <div>分类: sign(wᵀx + b)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-teal-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">✂️</div>
          <div className="font-bold text-teal-300">决策边界</div>
          <div className="text-xs text-slate-400">wᵀx + b = 0</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📏</div>
          <div className="font-bold text-amber-300">点到面距离</div>
          <div className="text-xs text-slate-400">|wᵀx + b| / ‖w‖</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎯</div>
          <div className="font-bold text-emerald-300">SVM 间隔</div>
          <div className="text-xs text-slate-400">最大化 2/‖w‖</div>
        </div>
      </div>
    </div>
  );
}
