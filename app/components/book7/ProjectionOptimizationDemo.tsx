'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'projection' | 'gram' | 'rayleigh' | 'frobenius' | 'centered';

const ProjectionOptimizationDemo: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('projection');
  const [angle, setAngle] = useState(45);
  const [truncateP, setTruncateP] = useState(2);

  const D = 4;
  const singularValues = [4.228, 0.242, 0.078, 0.023];
  
  const projectionLength = 2 * Math.abs(Math.cos((angle * Math.PI) / 180)) + 1;
  
  const frobeniusLoss = Math.sqrt(
    singularValues.slice(truncateP).reduce((sum, s) => sum + s * s, 0)
  );

  const views = [
    { id: 'projection' as ViewMode, name: '最大投影', icon: '📐', color: '#3b82f6' },
    { id: 'gram' as ViewMode, name: '格拉姆矩阵', icon: '🔷', color: '#10b981' },
    { id: 'rayleigh' as ViewMode, name: '瑞利商', icon: '🌐', color: '#f59e0b' },
    { id: 'frobenius' as ViewMode, name: 'F-范数', icon: '📏', color: '#ef4444' },
    { id: 'centered' as ViewMode, name: '数据中心化', icon: '🎯', color: '#8b5cf6' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">⚡</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">优化视角看截断型SVD</h3>
            <p className="text-slate-500">15.4节 • 四种等价优化形式 • 公式10-19</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id)}
            className={`px-4 py-3 rounded-xl transition-all ${
              viewMode === view.id ? 'scale-105 shadow-lg' : 'hover:scale-102'
            }`}
            style={{
              backgroundColor: viewMode === view.id ? view.color : '#fff',
              color: viewMode === view.id ? '#fff' : view.color,
              border: `2px solid ${view.color}`
            }}
          >
            <div className="text-2xl mb-1">{view.icon}</div>
            <div className="text-xs font-semibold">{view.name}</div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'projection' && (
          <motion.div
            key="projection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">最大L2范数投影</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">公式10：优化问题</div>
                  <div className="bg-blue-50 rounded p-3 font-mono text-center text-sm">
                    arg max<sub>v</sub> ||Xv|| <br/>
                    <span className="text-xs">s.t. ||v|| = 1</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">最优解</div>
                  <div className="bg-blue-50 rounded p-3 text-center text-sm">
                    v* = v<sub>1</sub><br/>
                    <span className="text-xs">最大值 = s<sub>1</sub></span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold">原始数据向v投影（热图）</div>
              <svg width="100%" height="200" viewBox="0 0 600 200" className="mx-auto">
                <g>
                  <text x="80" y="25" textAnchor="middle" className="text-sm font-bold fill-slate-700">X</text>
                  {Array.from({ length: 16 }, (_, i) => (
                    <rect key={i} x={50 + (i % 4) * 15} y={35 + Math.floor(i / 4) * 15} width="14" height="14"
                      fill={`hsl(${200 + i * 10}, 70%, ${50 + Math.random() * 30}%)`} stroke="#fff" />
                  ))}
                  <text x="80" y="115" textAnchor="middle" className="text-xs fill-slate-600">n×D</text>
                </g>
                <text x="140" y="85" textAnchor="middle" className="text-xl font-bold fill-slate-500">@</text>
                <g>
                  <text x="180" y="25" textAnchor="middle" className="text-sm font-bold fill-slate-700">v</text>
                  {[0,1,2,3].map(i => (
                    <rect key={i} x="172" y={35 + i * 15} width="14" height="14" fill="#3b82f6" stroke="#fff" />
                  ))}
                  <text x="180" y="115" textAnchor="middle" className="text-xs fill-slate-600">D×1</text>
                </g>
                <text x="240" y="85" textAnchor="middle" className="text-xl font-bold fill-slate-500">=</text>
                <g>
                  <text x="280" y="25" textAnchor="middle" className="text-sm font-bold fill-slate-700">y</text>
                  {[0,1,2,3].map(i => (
                    <rect key={i} x="272" y={35 + i * 15} width="14" height="14" 
                      fill="#10b981" opacity={0.6 + i * 0.1} stroke="#fff" />
                  ))}
                  <text x="280" y="115" textAnchor="middle" className="text-xs fill-slate-600">n×1</text>
                </g>
              </svg>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold">几何角度投影可视化</div>
              <div className="mb-4">
                <label className="text-sm font-semibold mb-2 block">
                  角度: {angle}° • 投影长度: {projectionLength.toFixed(2)}
                </label>
                <input type="range" min="0" max="360" value={angle}
                  onChange={(e) => setAngle(parseInt(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded-lg" />
              </div>
              <svg width="100%" height="300" viewBox="0 0 500 300" className="bg-slate-50 rounded">
                <line x1="100" y1="250" x2="450" y2="250" stroke="#94a3b8" strokeWidth="2" />
                <line x1="100" y1="50" x2="100" y2="250" stroke="#94a3b8" strokeWidth="2" />
                {Array.from({ length: 40 }, (_, i) => (
                  <circle key={i} cx={200 + Math.random() * 200} cy={120 + Math.random() * 100}
                    r="3" fill={i < 20 ? '#60a5fa' : '#93c5fd'} opacity="0.6" />
                ))}
                <motion.line x1="100" y1="250"
                  x2={100 + 120 * Math.cos((angle * Math.PI) / 180)}
                  y2={250 - 120 * Math.sin((angle * Math.PI) / 180)}
                  stroke="#3b82f6" strokeWidth="4"
                  animate={{ x2: 100 + 120 * Math.cos((angle * Math.PI) / 180),
                    y2: 250 - 120 * Math.sin((angle * Math.PI) / 180) }} />
                <text x={110 + 130 * Math.cos((angle * Math.PI) / 180)}
                  y={245 - 130 * Math.sin((angle * Math.PI) / 180)}
                  className="text-sm font-bold fill-blue-700">v</text>
              </svg>
            </div>
          </motion.div>
        )}

        {viewMode === 'gram' && (
          <motion.div key="gram" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-3">格拉姆矩阵视角</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">公式11-12</div>
                  <div className="bg-green-50 rounded p-2 text-sm mb-2">arg max ||Xv||²</div>
                  <div className="text-center text-xs">⇓</div>
                  <div className="bg-green-50 rounded p-2 text-sm">arg max v<sup>T</sup>Gv</div>
                  <div className="text-xs text-slate-600 mt-2">G = X<sup>T</sup>X</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">关键关系</div>
                  <div className="bg-green-50 rounded p-3 text-center">
                    <div className="text-sm">λ<sub>1</sub> = s<sub>1</sub>²</div>
                    <div className="text-xs text-slate-600 mt-1">最大特征值=奇异值平方</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold">G = X<sup>T</sup>X 热图</div>
              <svg width="100%" height="250" viewBox="0 0 700 250">
                <g>
                  <text x="80" y="25" textAnchor="middle" className="text-sm font-bold">X<tspan fontSize="10" dy="-3">T</tspan></text>
                  {Array.from({ length: 16 }, (_, i) => (
                    <rect key={i} x={50 + Math.floor(i / 4) * 15} y={35 + (i % 4) * 15} width="14" height="14"
                      fill={`hsl(${200 + i * 10}, 70%, ${50 + Math.random() * 30}%)`} stroke="#fff" />
                  ))}
                </g>
                <text x="140" y="85" className="text-xl font-bold fill-slate-500">@</text>
                <g>
                  <text x="200" y="25" textAnchor="middle" className="text-sm font-bold">X</text>
                  {Array.from({ length: 16 }, (_, i) => (
                    <rect key={i} x={170 + (i % 4) * 15} y={35 + Math.floor(i / 4) * 15} width="14" height="14"
                      fill={`hsl(${200 + i * 10}, 70%, ${50 + Math.random() * 30}%)`} stroke="#fff" />
                  ))}
                </g>
                <text x="260" y="85" className="text-xl font-bold fill-slate-500">=</text>
                <g>
                  <text x="310" y="25" textAnchor="middle" className="text-sm font-bold fill-green-700">G</text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const row = Math.floor(i / 4), col = i % 4;
                    return (
                      <rect key={i} x={280 + col * 15} y={35 + row * 15} width="14" height="14"
                        fill={row >= col ? `hsl(${140 + (row + col) * 8}, 65%, ${55 + Math.random() * 20}%)` : '#e5e7eb'}
                        stroke="#fff" />
                    );
                  })}
                  <text x="310" y="115" textAnchor="middle" className="text-xs fill-green-700">对称矩阵</text>
                </g>
                <g>
                  <rect x="400" y="35" width="250" height="80" fill="#f0fdf4" rx="6" />
                  <text x="410" y="55" className="text-xs font-semibold fill-green-900">特征值:</text>
                  {singularValues.slice(0, 3).map((s, i) => (
                    <text key={i} x="410" y={70 + i * 15} className="text-xs fill-green-800">
                      λ<tspan fontSize="8" dy="2">{i + 1}</tspan> = {(s ** 2).toFixed(2)}
                    </text>
                  ))}
                </g>
              </svg>
            </div>
          </motion.div>
        )}

        {viewMode === 'rayleigh' && (
          <motion.div key="rayleigh" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
              <div className="font-bold text-amber-900 mb-3">瑞利商视角</div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold mb-2">公式13</div>
                <div className="bg-amber-50 rounded p-3 text-center font-mono">
                  R(x) = x<sup>T</sup>Gx / x<sup>T</sup>x
                </div>
                <div className="text-xs text-slate-600 text-center mt-2">最大值为λ<sub>1</sub></div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <div className="text-center mb-3 font-semibold">球面视角</div>
                <svg width="100%" height="250" viewBox="0 0 250 250">
                  <defs>
                    <radialGradient id="sphere">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#d97706" />
                    </radialGradient>
                  </defs>
                  <circle cx="125" cy="125" r="80" fill="url(#sphere)" opacity="0.8" />
                  {[0,1,2,3,4,5].map(i => (
                    <ellipse key={i} cx="125" cy="125" rx="80" ry={80 * Math.sin((i * Math.PI) / 6)}
                      fill="none" stroke="#fff" strokeWidth="1" opacity="0.4" />
                  ))}
                  <text x="125" y="35" textAnchor="middle" className="text-xs fill-slate-600">θ</text>
                </svg>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <div className="text-center mb-3 font-semibold">等高线视角</div>
                <svg width="100%" height="250" viewBox="0 0 300 250" className="bg-slate-50">
                  {[0,1,2,3,4,5,6,7].map(i => {
                    const s = 15 + i * 12;
                    return (
                      <ellipse key={i} cx="150" cy="125" rx={s * 1.5} ry={s * 0.8}
                        fill="none" stroke={i < 4 ? '#3b82f6' : '#ef4444'} strokeWidth="2" opacity="0.6" />
                    );
                  })}
                  <line x1="30" y1="125" x2="270" y2="125" stroke="#64748b" />
                  <line x1="150" y1="30" x2="150" y2="220" stroke="#64748b" />
                  <text x="220" y="90" className="text-sm font-semibold fill-red-700">最大</text>
                  <text x="70" y="150" className="text-sm font-semibold fill-blue-700">最小</text>
                </svg>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'frobenius' && (
          <motion.div key="frobenius" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-200">
              <div className="font-bold text-red-900 mb-3">F-范数最小化</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">公式14-18推导</div>
                  <div className="space-y-1 text-xs">
                    <div className="bg-red-50 rounded p-1">14: ||A||<sub>F</sub> = √(ΣΣ|a<sub>ij</sub>|²)</div>
                    <div className="bg-red-50 rounded p-1">15: ||A||<sub>F</sub> = √(Σλ<sub>i</sub>)</div>
                    <div className="bg-red-50 rounded p-1">16-17: = √(Σs<sub>i</sub>²)</div>
                    <div className="bg-red-50 rounded p-1">18: = ||S||<sub>F</sub></div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">公式19：误差</div>
                  <div className="bg-red-50 rounded p-3 text-center text-sm">
                    ||X - X̂||<sub>F</sub> = √(Σ<sub>i=p+1</sub> s<sub>i</sub>²)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="mb-4">
                <label className="text-sm font-semibold mb-2 block">
                  截断 p = {truncateP} • 损失 = {frobeniusLoss.toFixed(3)}
                </label>
                <input type="range" min="1" max={D} value={truncateP}
                  onChange={(e) => setTruncateP(parseInt(e.target.value))}
                  className="w-full h-2 bg-red-200 rounded-lg" />
              </div>

              <svg width="100%" height="300" viewBox="0 0 600 300" className="bg-gradient-to-br from-slate-50 to-red-50 rounded">
                <line x1="100" y1="250" x2="500" y2="250" stroke="#94a3b8" strokeWidth="2" />
                <line x1="100" y1="50" x2="100" y2="250" stroke="#94a3b8" strokeWidth="2" />
                {Array.from({ length: 50 }, (_, i) => (
                  <circle key={i} cx={250 + Math.random() * 200} cy={120 + Math.random() * 100}
                    r="3" fill="#94a3b8" opacity="0.6" />
                ))}
                <line x1="100" y1="250" x2="220" y2="140" stroke="#3b82f6" strokeWidth="4" />
                <text x="230" y="135" className="text-sm font-bold fill-blue-700">v</text>
                {Array.from({ length: 30 }, (_, i) => {
                  const t = (i / 30) * Math.PI * 2;
                  return (
                    <circle key={i} cx={220 + 80 * Math.cos(t) * (truncateP / D)}
                      cy={140 + 40 * Math.sin(t) * (truncateP / D)}
                      r="3" fill="#60a5fa" opacity="0.8" />
                  );
                })}
                <text x="350" y="130" className="text-sm font-bold fill-slate-700">X（原始）</text>
                <text x="180" y="180" className="text-sm font-bold fill-blue-700">X̂（近似）</text>
              </svg>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-3 font-semibold">奇异值分布</div>
              <div className="flex items-end justify-center gap-4 h-40">
                {singularValues.map((s, i) => {
                  const h = (s / singularValues[0]) * 120;
                  const kept = i < truncateP;
                  return (
                    <div key={i} className="flex flex-col items-center">
                      <motion.div className="w-12 rounded-t" animate={{ height: `${h}px` }}
                        style={{ backgroundColor: kept ? '#3b82f6' : '#ef4444', opacity: kept ? 1 : 0.4 }} />
                      <div className="text-xs font-semibold mt-2">s<sub>{i + 1}</sub></div>
                      <div className="text-xs text-slate-500">{s.toFixed(2)}</div>
                      <div className="text-xs font-semibold" style={{ color: kept ? '#3b82f6' : '#ef4444' }}>
                        {kept ? '✓' : '✗'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'centered' && (
          <motion.div key="centered" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }} className="space-y-6">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="font-bold text-purple-900 mb-3">数据中心化与标准化</div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">中心化</div>
                  <div className="bg-purple-50 rounded p-2">X<sub>c</sub> = X - E(X)</div>
                  <div className="text-xs text-slate-600 mt-2">SVD相当于EVD</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">标准化</div>
                  <div className="bg-purple-50 rounded p-2 text-sm">标准化后SVD = 相关系数矩阵EVD</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="text-center mb-4 font-semibold">中心化数据向v投影</div>
              <svg width="100%" height="300" viewBox="0 0 700 300" className="bg-slate-50 rounded">
                <line x1="50" y1="150" x2="650" y2="150" stroke="#94a3b8" strokeWidth="2" />
                <line x1="350" y1="50" x2="350" y2="250" stroke="#94a3b8" strokeWidth="2" />
                <circle cx="350" cy="150" r="5" fill="#64748b" />
                <g opacity="0.3">
                  {Array.from({ length: 30 }, (_, i) => (
                    <circle key={i} cx={500 + Math.random() * 80 - 40} cy={100 + Math.random() * 60 - 30}
                      r="3" fill="#94a3b8" />
                  ))}
                  <text x="530" y="85" className="text-sm fill-slate-500">中心化前</text>
                </g>
                {Array.from({ length: 40 }, (_, i) => {
                  const a = (i / 40) * Math.PI * 2;
                  const r = 60 + Math.random() * 30;
                  return (
                    <circle key={i} cx={350 + r * Math.cos(a)} cy={150 + r * Math.sin(a) * 0.6}
                      r="3" fill={i < 20 ? '#8b5cf6' : '#a78bfa'} opacity="0.8" />
                  );
                })}
                <line x1="350" y1="150" x2="480" y2="110" stroke="#3b82f6" strokeWidth="4" />
                <text x="490" y="105" className="text-sm font-bold fill-blue-700">v</text>
                <line x1="350" y1="150" x2="420" y2="130" stroke="#ef4444" strokeWidth="4" />
                <text x="430" y="125" className="text-sm font-bold fill-red-700">y⁽ⁱ⁾</text>
                <text x="200" y="100" className="text-sm font-bold fill-purple-700">
                  X<tspan fontSize="10" dy="2">c</tspan> = X - E(X)
                </text>
              </svg>
              <div className="text-center mt-4 text-sm text-slate-600">
                中心化后数据围绕原点，SVD等价于协方差矩阵EVD
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border-2 border-cyan-200">
        <div className="text-cyan-900 font-semibold mb-2">四种优化视角总结</div>
        <div className="grid md:grid-cols-4 gap-3 text-xs">
          <div className="bg-white rounded p-2">
            <strong className="text-blue-700">最大投影：</strong> max ||Xv||
          </div>
          <div className="bg-white rounded p-2">
            <strong className="text-green-700">格拉姆：</strong> max v<sup>T</sup>Gv
          </div>
          <div className="bg-white rounded p-2">
            <strong className="text-amber-700">瑞利商：</strong> max R(x)
          </div>
          <div className="bg-white rounded p-2">
            <strong className="text-red-700">F-范数：</strong> min ||X-X̂||<sub>F</sub>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectionOptimizationDemo;
