'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function PythagoreanTheoremVisualization() {
  const [view3D, setView3D] = useState(false);
  
  const data: DataPoint[] = [
    { x: 1, y: 2.1 }, { x: 2, y: 3.8 }, { x: 3, y: 4.2 },
    { x: 4, y: 6.1 }, { x: 5, y: 7.8 }, { x: 6, y: 8.2 }, { x: 7, y: 9.9 }
  ];
  
  const n = data.length;
  const yMean = data.reduce((sum, p) => sum + p.y, 0) / n;
  const xMean = data.reduce((sum, p) => sum + p.x, 0) / n;
  
  const sumXY = data.reduce((sum, p) => sum + (p.x - xMean) * (p.y - yMean), 0);
  const sumX2 = data.reduce((sum, p) => sum + (p.x - xMean) ** 2, 0);
  const b1 = sumXY / sumX2;
  const b0 = yMean - b1 * xMean;
  
  const yPred = data.map(p => ({ x: p.x, y: b0 + b1 * p.x }));
  const residuals = data.map((p, i) => p.y - yPred[i].y);
  
  const SST = data.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const SSR = yPred.reduce((sum, p) => sum + (p.y - yMean) ** 2, 0);
  const SSE = residuals.reduce((sum, r) => sum + r ** 2, 0);
  
  const normSST = Math.sqrt(SST);
  const normSSR = Math.sqrt(SSR);
  const normSSE = Math.sqrt(SSE);
  
  const theta = Math.acos(normSSR / normSST) * 180 / Math.PI;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          🎯 几何视角：勾股定理
        </h3>
        <p className="text-cyan-100 text-sm">
          向量范数的直角三角形关系 · 四面体可视化
        </p>
      </div>

      <div className="p-6">
        {/* 向量范数公式 */}
        <div className="mb-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
          <h4 className="font-bold text-cyan-900 mb-4 text-lg">📐 一维直角三角形</h4>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <div className="text-sm text-cyan-700 mb-3">三个向量范数关系</div>
              <div className="space-y-2 font-mono text-sm text-cyan-900">
                <div>SST = Σ(y⁽ⁱ⁾ - ȳ)² = ||y - ȳ·1||₂²</div>
                <div>SSR = Σ(ŷ⁽ⁱ⁾ - ȳ)² = ||ŷ - ȳ·1||₂²</div>
                <div>SSE = Σ(y⁽ⁱ⁾ - ŷ⁽ⁱ⁾)² = ||y - ŷ||₂²</div>
              </div>
            </div>
            
            <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-900 mb-2">勾股定理</div>
              <div className="font-mono text-2xl text-center text-blue-900 py-3">
                ||y - ȳ·1||₂² = ||ŷ - ȳ·1||₂² + ||y - ŷ||₂²
              </div>
              <div className="text-center text-blue-800 mt-2">
                SST = SSR + SSE
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            切换视图查看不同的几何表示
          </div>
          <button
            onClick={() => setView3D(!view3D)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              view3D 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {view3D ? '显示2D三角形' : '显示3D四面体'}
          </button>
        </div>

        {!view3D ? (
          <div className="grid md:grid-cols-2 gap-6">
            {/* (a) 向量表示 */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3">(a) 向量直角三角形</h4>
              <svg width="400" height="350" className="bg-white rounded border border-slate-200">
                <defs>
                  <marker id="arrowhead-sst" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                  </marker>
                  <marker id="arrowhead-ssr" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#ec4899" />
                  </marker>
                  <marker id="arrowhead-sse" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                  </marker>
                </defs>
                
                {/* 坐标轴 */}
                <line x1="50" y1="300" x2="350" y2="300" stroke="#94a3b8" strokeWidth="1" />
                
                {/* ŷ - ȳ·1 向量（粉色） */}
                <line
                  x1="50"
                  y1="300"
                  x2="270"
                  y2="300"
                  stroke="#ec4899"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-ssr)"
                />
                <text x="160" y="320" fill="#ec4899" className="text-sm font-bold">ŷ - ȳ·1</text>
                <text x="160" y="335" fill="#ec4899" className="text-xs">√SSR = {normSSR.toFixed(2)}</text>
                
                {/* ε = y - ŷ 向量（黄色） */}
                <line
                  x1="270"
                  y1="300"
                  x2="270"
                  y2="100"
                  stroke="#f59e0b"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-sse)"
                />
                <text x="280" y="200" fill="#f59e0b" className="text-sm font-bold">ε = y - ŷ</text>
                <text x="280" y="215" fill="#f59e0b" className="text-xs">√SSE = {normSSE.toFixed(2)}</text>
                
                {/* y - ȳ·1 向量（红色斜边） */}
                <line
                  x1="50"
                  y1="300"
                  x2="270"
                  y2="100"
                  stroke="#ef4444"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-sst)"
                />
                <text x="130" y="180" fill="#ef4444" className="text-sm font-bold">y - ȳ·1</text>
                <text x="120" y="195" fill="#ef4444" className="text-xs">√SST = {normSST.toFixed(2)}</text>
                
                {/* 直角标记 */}
                <path
                  d="M 270 300 L 270 285 L 255 285"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                
                {/* 角度标记 */}
                <path
                  d="M 90 300 A 40 40 0 0 1 65 280"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <text x="110" y="270" fill="#8b5cf6" className="text-sm font-bold">θ</text>
              </svg>
            </div>

            {/* (b) 范数表示 */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3">(b) 范数直角三角形</h4>
              <svg width="400" height="350" className="bg-white rounded border border-slate-200">
                {/* 坐标轴 */}
                <line x1="50" y1="300" x2="350" y2="300" stroke="#94a3b8" strokeWidth="1" />
                
                {/* √SSR */}
                <line
                  x1="50"
                  y1="300"
                  x2="270"
                  y2="300"
                  stroke="#10b981"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-ssr)"
                />
                <text x="160" y="320" fill="#10b981" className="text-sm font-bold">√SSR</text>
                <text x="160" y="335" fill="#10b981" className="text-xs">{normSSR.toFixed(2)}</text>
                
                {/* √SSE */}
                <line
                  x1="270"
                  y1="300"
                  x2="270"
                  y2="100"
                  stroke="#a855f7"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-sse)"
                />
                <text x="280" y="200" fill="#a855f7" className="text-sm font-bold">√SSE</text>
                <text x="280" y="215" fill="#a855f7" className="text-xs">{normSSE.toFixed(2)}</text>
                
                {/* √SST */}
                <line
                  x1="50"
                  y1="300"
                  x2="270"
                  y2="100"
                  stroke="#ef4444"
                  strokeWidth="4"
                  markerEnd="url(#arrowhead-sst)"
                />
                <text x="130" y="180" fill="#ef4444" className="text-sm font-bold">√SST</text>
                <text x="120" y="195" fill="#ef4444" className="text-xs">{normSST.toFixed(2)}</text>
                
                {/* 直角标记 */}
                <path
                  d="M 270 300 L 270 285 L 255 285"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                
                {/* 角度标记 */}
                <path
                  d="M 90 300 A 40 40 0 0 1 65 280"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <text x="110" y="270" fill="#8b5cf6" className="text-sm font-bold">θ</text>
              </svg>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-4">图12. 四面体的四个直角三角形</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <svg width="500" height="450" className="bg-white rounded border border-slate-200">
                  <defs>
                    <linearGradient id="plane-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* 超平面（蓝色） */}
                  <path
                    d="M 50 350 L 450 350 L 400 150 L 100 150 Z"
                    fill="url(#plane-grad)"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  <text x="250" y="380" fill="#3b82f6" className="text-xs text-center">
                    Hyperplane spanned by column vectors of X
                  </text>
                  
                  {/* Origin标记 */}
                  <circle cx="150" cy="300" r="5" fill="#1e293b" />
                  <text x="160" y="305" className="text-xs" fill="#1e293b">Origin</text>
                  
                  {/* ȳ·1 向量（灰色） */}
                  <line
                    x1="150"
                    y1="300"
                    x2="120"
                    y2="400"
                    stroke="#64748b"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                  <text x="100" y="420" fill="#64748b" className="text-sm">ȳ·1</text>
                  
                  {/* ŷ 向量（紫色，在平面内） */}
                  <line
                    x1="150"
                    y1="300"
                    x2="280"
                    y2="280"
                    stroke="#a855f7"
                    strokeWidth="3"
                  />
                  <text x="290" y="285" fill="#a855f7" className="text-sm font-bold">ŷ</text>
                  
                  {/* y - ȳ·1 向量（青色） */}
                  <line
                    x1="120"
                    y1="400"
                    x2="350"
                    y2="120"
                    stroke="#06b6d4"
                    strokeWidth="3"
                  />
                  <text x="240" y="240" fill="#06b6d4" className="text-sm font-bold">y - ȳ·1</text>
                  
                  {/* ŷ - ȳ·1 向量（粉色，在平面内） */}
                  <line
                    x1="120"
                    y1="400"
                    x2="280"
                    y2="280"
                    stroke="#ec4899"
                    strokeWidth="3"
                  />
                  <text x="200" y="350" fill="#ec4899" className="text-sm">ŷ - ȳ·1</text>
                  
                  {/* y 向量（红色） */}
                  <line
                    x1="150"
                    y1="300"
                    x2="350"
                    y2="120"
                    stroke="#ef4444"
                    strokeWidth="3"
                  />
                  <text x="360" y="115" fill="#ef4444" className="text-sm font-bold">y</text>
                  
                  {/* ε = y - ŷ 向量（黄色，垂直于平面） */}
                  <line
                    x1="280"
                    y1="280"
                    x2="350"
                    y2="120"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />
                  <text x="360" y="180" fill="#f59e0b" className="text-sm font-bold">ε = y - ŷ</text>
                  
                  {/* 直角标记 */}
                  <path
                    d="M 280 280 L 290 270 L 300 280"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                  />
                  
                  {/* 角度θ标记 */}
                  <path
                    d="M 170 380 Q 180 360 200 350"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                  />
                  <text x="180" y="365" fill="#8b5cf6" className="text-sm font-bold">θ</text>
                  
                  {/* 阴影三角形 */}
                  <path
                    d="M 120 400 L 280 280 L 350 120 Z"
                    fill="#9ca3af"
                    opacity="0.2"
                  />
                </svg>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border border-cyan-200">
                  <div className="font-semibold text-cyan-900 mb-2">🔷 关键理解</div>
                  <div className="text-sm text-cyan-800 space-y-2">
                    <div>• <strong>图11的直角三角形是图12这个四面体的一个面</strong>（灰色底色）</div>
                    <div>• 而图12这个四面体的<strong>四个面都是直角三角形</strong></div>
                    <div>• 注意：图11中 <span className="font-mono">y - ȳ·1</span> 和 <span className="font-mono">ŷ - ȳ·1</span> 的起点为 <span className="font-mono">ȳ·1</span> 的终点</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 border border-purple-200">
                  <div className="font-semibold text-purple-900 mb-2">📐 四个直角</div>
                  <div className="text-sm text-purple-800 space-y-1">
                    <div>1️⃣ <span className="font-mono">ȳ·1</span> 与 超平面 垂直</div>
                    <div>2️⃣ <span className="font-mono">y - ŷ</span> 与 <span className="font-mono">ŷ</span> 垂直</div>
                    <div>3️⃣ <span className="font-mono">y - ŷ</span> 与 超平面 垂直</div>
                    <div>4️⃣ <span className="font-mono">y - ŷ</span> 与 <span className="font-mono">ŷ - ȳ·1</span> 垂直</div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
                  <div className="font-semibold text-blue-900 mb-2">💡 几何意义</div>
                  <div className="text-sm text-blue-800">
                    此外，请大家注意图中 θ，θ 是向量 <span className="font-mono">y - ȳ·1</span> 和向量 <span className="font-mono">ŷ - ȳ·1</span> 的夹角。
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 勾股定理验证 */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-5 border-2 border-red-200">
            <div className="text-sm text-red-700 mb-2">SST（总变异）</div>
            <div className="font-mono text-2xl text-red-900">{SST.toFixed(3)}</div>
            <div className="text-xs text-red-600 mt-1">||y - ȳ·1||²</div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
            <div className="text-sm text-green-700 mb-2">SSR + SSE</div>
            <div className="font-mono text-2xl text-green-900">{(SSR + SSE).toFixed(3)}</div>
            <div className="text-xs text-green-600 mt-1">||ŷ - ȳ·1||² + ||y - ŷ||²</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
            <div className="text-sm text-blue-700 mb-2">验证误差</div>
            <div className="font-mono text-2xl text-blue-900">{Math.abs(SST - (SSR + SSE)).toFixed(6)}</div>
            <div className="text-xs text-blue-600 mt-1">|SST - (SSR+SSE)|</div>
          </div>
        </div>

        {/* 角度与R²关系 */}
        <div className="mt-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 border-2 border-violet-200">
          <h4 className="font-bold text-violet-900 mb-4">🎯 角度 θ 与 R² 的关系</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 border border-violet-200">
              <div className="font-semibold text-violet-900 mb-3">角度计算</div>
              <div className="space-y-2 text-sm text-violet-800">
                <div>向量 <span className="font-mono">y - ȳ·1</span> 和 <span className="font-mono">ŷ - ȳ·1</span> 的夹角：</div>
                <div className="font-mono bg-violet-50 p-3 rounded">
                  θ = arccos(√SSR / √SST)
                </div>
                <div className="font-mono bg-violet-50 p-3 rounded">
                  θ = {theta.toFixed(2)}°
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-violet-200">
              <div className="font-semibold text-violet-900 mb-3">R² 关系</div>
              <div className="space-y-2 text-sm text-violet-800">
                <div className="font-mono bg-violet-50 p-3 rounded">
                  R² = SSR / SST = cos²(θ)
                </div>
                <div className="font-mono bg-violet-50 p-3 rounded">
                  R² = {(SSR / SST).toFixed(4)}
                </div>
                <div className="mt-2 text-xs">
                  • θ 越小 → cos(θ) 越接近1 → R² 越大<br/>
                  • θ = 0° 时，R² = 1（完美拟合）<br/>
                  • θ = 90° 时，R² = 0（无相关性）
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 探索提示 */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-1">关键洞察</div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• 三个平方和满足<strong>勾股定理</strong>：SST² = SSR² + SSE²（向量范数平方）</li>
                <li>• 2D视角：三个向量构成直角三角形，直角在预测值ŷ处</li>
                <li>• 3D视角：四面体的四个面都是直角三角形</li>
                <li>• 角度θ几何意义：y与ŷ偏离均值的夹角，反映拟合优度</li>
                <li>• R² = cos²(θ)：角度越小，拟合越好</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
