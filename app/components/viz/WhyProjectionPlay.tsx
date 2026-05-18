'use client';
import { useState, useEffect, useRef } from 'react';

export default function WhyProjectionPlay() {
  const [mode, setMode] = useState<'shadow' | 'gps' | 'regression'>('shadow');
  const [sunAngle, setSunAngle] = useState(60);
  const [carPos, setCarPos] = useState({ x: 80, y: 120 });
  const [isDragging, setIsDragging] = useState(false);
  const [dataPoints] = useState([
    { x: 30, y: 160 }, { x: 60, y: 130 }, { x: 90, y: 110 },
    { x: 120, y: 90 }, { x: 150, y: 100 }, { x: 180, y: 70 },
    { x: 210, y: 50 }, { x: 240, y: 60 }
  ]);
  
  const svgRef = useRef<SVGSVGElement>(null);

  // Shadow mode calculations
  const personHeight = 60;
  const personX = 150;
  const personY = 180;
  const shadowLength = personHeight / Math.tan(sunAngle * Math.PI / 180);
  const shadowEndX = personX + shadowLength;

  // GPS mode - road line
  const roadStart = { x: 20, y: 200 };
  const roadEnd = { x: 280, y: 80 };
  const roadVec = { x: roadEnd.x - roadStart.x, y: roadEnd.y - roadStart.y };
  const roadLen = Math.sqrt(roadVec.x ** 2 + roadVec.y ** 2);
  const roadUnit = { x: roadVec.x / roadLen, y: roadVec.y / roadLen };
  
  // Project car onto road
  const carToRoad = { x: carPos.x - roadStart.x, y: carPos.y - roadStart.y };
  const projScalar = carToRoad.x * roadUnit.x + carToRoad.y * roadUnit.y;
  const projPoint = {
    x: roadStart.x + projScalar * roadUnit.x,
    y: roadStart.y + projScalar * roadUnit.y
  };
  const distance = Math.sqrt((carPos.x - projPoint.x) ** 2 + (carPos.y - projPoint.y) ** 2);

  // Regression mode - least squares line
  const n = dataPoints.length;
  const sumX = dataPoints.reduce((s, p) => s + p.x, 0);
  const sumY = dataPoints.reduce((s, p) => s + p.y, 0);
  const sumXY = dataPoints.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = dataPoints.reduce((s, p) => s + p.x * p.x, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const regLineY = (x: number) => slope * x + intercept;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || mode !== 'gps' || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 300;
    const y = ((e.clientY - rect.top) / rect.height) * 220;
    setCarPos({ x: Math.max(20, Math.min(280, x)), y: Math.max(20, Math.min(200, y)) });
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-amber-500/20 rounded-full text-amber-300 text-sm mb-2">
          🎮 投影：找最近点的艺术
        </div>
        <h3 className="text-xl font-bold">投影无处不在</h3>
      </div>

      {/* Mode selector */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('shadow')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'shadow' ? 'bg-amber-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          ☀️ 影子
        </button>
        <button onClick={() => setMode('gps')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'gps' ? 'bg-amber-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📍 导航
        </button>
        <button onClick={() => setMode('regression')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'regression' ? 'bg-amber-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          📈 回归
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          <svg ref={svgRef} viewBox="0 0 300 220" className="w-full cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}>
            
            {mode === 'shadow' && (
              <>
                {/* Sky gradient */}
                <defs>
                  <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a5f" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="300" height="180" fill="url(#skyGrad)" />
                
                {/* Ground */}
                <rect x="0" y="180" width="300" height="40" fill="#4ade80" />
                
                {/* Sun */}
                <circle cx={50 + (90 - sunAngle) * 2} cy={20 + (90 - sunAngle)} r="20" fill="#fbbf24" />
                
                {/* Sun rays */}
                <line x1={50 + (90 - sunAngle) * 2} y1={40 + (90 - sunAngle)} 
                  x2={personX} y2={personY - personHeight}
                  stroke="#fbbf24" strokeWidth="1" strokeDasharray="4" opacity="0.5" />
                
                {/* Person */}
                <circle cx={personX} cy={personY - personHeight - 8} r="8" fill="#fef3c7" />
                <line x1={personX} y1={personY - personHeight} x2={personX} y2={personY}
                  stroke="#fef3c7" strokeWidth="4" strokeLinecap="round" />
                <line x1={personX - 15} y1={personY - 40} x2={personX + 15} y2={personY - 40}
                  stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
                <line x1={personX} y1={personY} x2={personX - 10} y2={personY + 15}
                  stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
                <line x1={personX} y1={personY} x2={personX + 10} y2={personY + 15}
                  stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
                
                {/* Shadow (projection!) */}
                <ellipse cx={(personX + shadowEndX) / 2} cy={195}
                  rx={shadowLength / 2} ry="5" fill="#00000050" />
                
                {/* Projection indicator */}
                <line x1={personX} y1={personY} x2={shadowEndX} y2={195}
                  stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
                <text x={shadowEndX + 10} y={200} fontSize="10" fill="#f59e0b">
                  投影长度: {shadowLength.toFixed(0)}
                </text>
              </>
            )}

            {mode === 'gps' && (
              <>
                {/* Background */}
                <rect x="0" y="0" width="300" height="220" fill="#1a365d" />
                
                {/* Road */}
                <line x1={roadStart.x} y1={roadStart.y} x2={roadEnd.x} y2={roadEnd.y}
                  stroke="#4a5568" strokeWidth="20" strokeLinecap="round" />
                <line x1={roadStart.x} y1={roadStart.y} x2={roadEnd.x} y2={roadEnd.y}
                  stroke="#fbbf24" strokeWidth="2" strokeDasharray="10 10" />
                
                {/* Projection line */}
                <line x1={carPos.x} y1={carPos.y} x2={projPoint.x} y2={projPoint.y}
                  stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />
                
                {/* Projection point on road */}
                <circle cx={projPoint.x} cy={projPoint.y} r="6" fill="#10b981" stroke="white" strokeWidth="2" />
                
                {/* Car (draggable) */}
                <g transform={`translate(${carPos.x}, ${carPos.y})`}
                  onMouseDown={() => setIsDragging(true)}
                  style={{ cursor: 'grab' }}>
                  <rect x="-12" y="-8" width="24" height="16" rx="4" fill="#3b82f6" />
                  <circle cx="-6" cy="8" r="4" fill="#1e293b" />
                  <circle cx="6" cy="8" r="4" fill="#1e293b" />
                  <text x="0" y="-15" fontSize="14" textAnchor="middle">🚗</text>
                </g>
                
                {/* Distance label */}
                <text x={(carPos.x + projPoint.x) / 2 + 10} y={(carPos.y + projPoint.y) / 2}
                  fontSize="11" fill="#ef4444" fontWeight="bold">
                  {distance.toFixed(0)}m
                </text>
                
                {/* Instructions */}
                <text x="150" y="20" fontSize="10" fill="#94a3b8" textAnchor="middle">
                  拖动汽车 🚗，观察到道路的最近点
                </text>
              </>
            )}

            {mode === 'regression' && (
              <>
                {/* Background */}
                <rect x="0" y="0" width="300" height="220" fill="#1e293b" />
                
                {/* Axes */}
                <line x1="20" y1="200" x2="280" y2="200" stroke="#64748b" strokeWidth="1" />
                <line x1="20" y1="200" x2="20" y2="20" stroke="#64748b" strokeWidth="1" />
                
                {/* Regression line */}
                <line x1="20" y1={regLineY(20)} x2="280" y2={regLineY(280)}
                  stroke="#10b981" strokeWidth="2" />
                
                {/* Data points and projections */}
                {dataPoints.map((p, i) => {
                  const projY = regLineY(p.x);
                  return (
                    <g key={i}>
                      {/* Vertical projection line */}
                      <line x1={p.x} y1={p.y} x2={p.x} y2={projY}
                        stroke="#ef4444" strokeWidth="1" strokeDasharray="3" />
                      {/* Data point */}
                      <circle cx={p.x} cy={p.y} r="5" fill="#3b82f6" />
                      {/* Projection point */}
                      <circle cx={p.x} cy={projY} r="3" fill="#10b981" />
                    </g>
                  );
                })}
                
                {/* Labels */}
                <text x="150" y="215" fontSize="10" fill="#64748b" textAnchor="middle">x</text>
                <text x="10" y="110" fontSize="10" fill="#64748b">y</text>
                <text x="250" y={regLineY(250) - 10} fontSize="10" fill="#10b981">ŷ = ax + b</text>
              </>
            )}
          </svg>
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          {mode === 'shadow' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">☀️ 影子就是投影！</div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>太阳高度角</span>
                    <span className="font-mono">{sunAngle}°</span>
                  </div>
                  <input type="range" min="15" max="85" value={sunAngle}
                    onChange={e => setSunAngle(Number(e.target.value))}
                    className="w-full accent-amber-500" />
                </div>
                <div className="text-sm text-slate-300">
                  人站在地上，太阳光把人「投影」到地面上形成影子。<br/>
                  <strong>投影方向</strong> = 光线方向<br/>
                  <strong>投影长度</strong> = 高度 / tan(角度)
                </div>
              </div>
              <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-4">
                <div className="font-bold text-amber-300 mb-2">💡 数学本质</div>
                <p className="text-sm text-slate-300">
                  影子 = 三维物体在二维平面上的<strong>投影</strong>！<br/>
                  proj = (v · u / ‖u‖²) × u
                </p>
              </div>
            </>
          )}

          {mode === 'gps' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">📍 GPS 导航的秘密</div>
                <div className="text-sm text-slate-300 space-y-2">
                  <p>你在野外（蓝点），GPS 要把你导航到道路上。</p>
                  <p><strong>问题</strong>：道路上哪个点离你最近？</p>
                  <p><strong>答案</strong>：你到道路的<strong>垂直投影点</strong>！</p>
                </div>
              </div>
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4">
                <div className="font-bold text-emerald-300 mb-2">💡 投影 = 最近点</div>
                <p className="text-sm text-slate-300">
                  投影点是「约束空间内离原点最近的点」。<br/>
                  误差向量（红色虚线）⊥ 道路方向！
                </p>
              </div>
            </>
          )}

          {mode === 'regression' && (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">📈 最小二乘回归</div>
                <div className="text-sm text-slate-300 space-y-2">
                  <p>蓝点是数据，绿线是拟合直线。</p>
                  <p>红色虚线 = 每个点到直线的<strong>垂直距离</strong>（误差）</p>
                  <p>最小二乘 = 最小化所有误差的平方和！</p>
                </div>
              </div>
              <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
                <div className="font-bold text-blue-300 mb-2">💡 回归 = 投影到列空间</div>
                <p className="text-sm text-slate-300">
                  y 投影到 X 的列空间，得到 ŷ = Xβ̂<br/>
                  β̂ = (XᵀX)⁻¹Xᵀy
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">☀️</div>
          <div className="font-bold text-amber-300">影子</div>
          <div className="text-xs text-slate-400">3D → 2D 投影</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📍</div>
          <div className="font-bold text-emerald-300">导航</div>
          <div className="text-xs text-slate-400">找最近点</div>
        </div>
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📈</div>
          <div className="font-bold text-blue-300">回归</div>
          <div className="text-xs text-slate-400">投影到列空间</div>
        </div>
      </div>
    </div>
  );
}
