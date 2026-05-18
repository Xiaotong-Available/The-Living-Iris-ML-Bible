'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PolynomialKernelDemo() {
  const [degree, setDegree] = useState<2 | 3>(2);
  const [activeDataset, setActiveDataset] = useState<'linear' | 'moons' | 'circles'>('linear');
  const [showHypersurfaces, setShowHypersurfaces] = useState(false);
  const [showMappingDerivation, setShowMappingDerivation] = useState(false);

  // 生成数据集
  const generateLinearData = () => {
    const data: { x: number[]; y: number }[] = [];
    for (let i = 0; i < 30; i++) {
      const x1 = Math.random() * 4 + 1;
      const x2 = Math.random() * 4 + 1;
      const y = x1 + x2 > 6 ? 1 : -1;
      data.push({ x: [x1, x2], y });
    }
    return data;
  };

  const generateMoonsData = () => {
    const data: { x: number[]; y: number }[] = [];
    for (let i = 0; i < 50; i++) {
      const angle = (Math.PI * i) / 50;
      if (i < 25) {
        const x1 = 3 + 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.5;
        const x2 = 3 + 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.5;
        data.push({ x: [x1, x2], y: 1 });
      } else {
        const x1 = 5 + 2 * Math.cos(angle) + (Math.random() - 0.5) * 0.5;
        const x2 = 1 + 2 * Math.sin(angle) + (Math.random() - 0.5) * 0.5;
        data.push({ x: [x1, x2], y: -1 });
      }
    }
    return data;
  };

  const generateCirclesData = () => {
    const data: { x: number[]; y: number }[] = [];
    for (let i = 0; i < 60; i++) {
      const angle = (2 * Math.PI * i) / 60;
      if (i < 30) {
        const r = 1.5 + (Math.random() - 0.5) * 0.3;
        data.push({
          x: [4 + r * Math.cos(angle), 4 + r * Math.sin(angle)],
          y: 1,
        });
      } else {
        const r = 3 + (Math.random() - 0.5) * 0.3;
        data.push({
          x: [4 + r * Math.cos(angle), 4 + r * Math.sin(angle)],
          y: -1,
        });
      }
    }
    return data;
  };

  const datasets = useMemo(
    () => ({
      linear: generateLinearData(),
      moons: generateMoonsData(),
      circles: generateCirclesData(),
    }),
    []
  );

  const currentData = datasets[activeDataset];

  // 多项式核函数
  const polynomialKernel = (x1: number[], x2: number[], d: number, gamma = 1, r = 0) => {
    const dot = x1[0] * x2[0] + x1[1] * x2[1];
    return Math.pow(gamma * dot + r, d);
  };

  // 计算决策函数（简化版）
  const decisionFunction = (x: number[]) => {
    let sum = 0;
    const supportVectors = currentData.filter((_, i) => i % 5 === 0).slice(0, 6);
    
    for (const sv of supportVectors) {
      const kernel = polynomialKernel(x, sv.x, degree);
      sum += sv.y * kernel * 0.3;
    }
    
    return sum;
  };

  // 生成决策边界数据
  const generateDecisionBoundary = () => {
    const boundary: { x: number; y: number; z: number }[] = [];
    for (let x = 0; x <= 8; x += 0.3) {
      for (let y = 0; y <= 8; y += 0.3) {
        const z = decisionFunction([x, y]);
        boundary.push({ x, y, z });
      }
    }
    return boundary;
  };

  const boundaryData = useMemo(() => generateDecisionBoundary(), [degree, activeDataset]);

  return (
    <div className="space-y-6">
      {/* 多项式核定义 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <h5 className="text-lg font-bold text-purple-900 mb-4">📐 多项式核定义</h5>
        
        <div className="bg-white rounded-lg p-5">
          <div className="text-center mb-4">
            <div className="text-xl font-mono text-slate-900">
              K<sub>poly(d)</sub>(x, q) = (γx · q + r)<sup>d</sup> = (γ⟨x, q⟩ + r)<sup>d</sup>
            </div>
            <div className="text-sm text-slate-600 mt-2">公式31</div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="font-semibold text-purple-900 mb-1">参数 γ (gamma)</div>
              <div className="text-slate-700 text-xs">
                系数，控制核函数的尺度
              </div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <div className="font-semibold text-pink-900 mb-1">参数 d (degree)</div>
              <div className="text-slate-700 text-xs">
                多项式次数<br/>
                d=1: 线性核<br/>
                d=2: 二次核<br/>
                d=3: 三次核
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="font-semibold text-blue-900 mb-1">参数 r (constant)</div>
              <div className="text-slate-700 text-xs">
                常数项，通常为0或1
              </div>
            </div>
          </div>

          <div className="mt-4 bg-amber-50 rounded-lg p-3 text-sm text-amber-900">
            💡 <strong>关键洞察</strong>：(31)中d主导多项式核形态，因此最为重要。
            线性核是多项式核特例，即次数 d = 1。
          </div>
        </div>
      </div>

      {/* 映射函数推导 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-lg font-bold text-slate-900">
            🧮 二次核映射函数推导（公式32-37）
          </h5>
          <button
            onClick={() => setShowMappingDerivation(!showMappingDerivation)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showMappingDerivation
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showMappingDerivation ? '隐藏' : '展示'}推导过程
          </button>
        </div>

        <AnimatePresence>
          {showMappingDerivation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4"
            >
              {/* 例1：r=0的二次核 */}
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="font-semibold text-blue-900 mb-3">
                  例1：γ=1, r=0, d=2（公式32-34）
                </div>
                
                <div className="space-y-3 text-sm font-mono">
                  <div className="bg-white rounded p-3">
                    <div className="text-blue-900 mb-1">步骤1：核函数形式</div>
                    <div className="text-center text-slate-900">
                      K<sub>poly(2)</sub>(x, q) = (x · q)<sup>2</sup>
                    </div>
                  </div>

                  <div className="bg-white rounded p-3">
                    <div className="text-blue-900 mb-1">步骤2：设定向量</div>
                    <div className="text-center text-slate-900">
                      x = [x₁, x₂]<sup>T</sup> , q = [q₁, q₂]<sup>T</sup>
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式33</div>
                  </div>

                  <div className="bg-white rounded p-3">
                    <div className="text-blue-900 mb-1">步骤3：展开内积平方</div>
                    <div className="text-slate-900 leading-relaxed">
                      K<sub>poly(2)</sub>(x, q) = (x · q)<sup>2</sup> = (x₁q₁ + x₂q₂)<sup>2</sup>
                      <br />
                      = x₁²q₁² + x₂²q₂² + 2x₁x₂q₁q₂
                      <br />
                      = x₁² · q₁² + x₂² · q₂² + √2x₁x₂ · √2q₁q₂
                      <br />
                      = φ(x) · φ(q)
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式34</div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded p-3 border border-purple-200">
                    <div className="text-purple-900 mb-1 font-semibold">步骤4：映射函数</div>
                    <div className="text-slate-900 text-center">
                      φ(x) = [x₁², x₂², √2x₁x₂]<sup>T</sup>
                      <br />
                      φ(q) = [q₁², q₂², √2q₁q₂]<sup>T</sup>
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式35</div>
                    <div className="text-xs text-purple-800 mt-2 text-center">
                      ✨ 2维原始空间 → 3维特征空间
                    </div>
                  </div>
                </div>
              </div>

              {/* 例2：r=1的二次核 */}
              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="font-semibold text-green-900 mb-3">
                  例2：γ=1, r=1, d=2（公式38-40）
                </div>
                
                <div className="space-y-3 text-sm font-mono">
                  <div className="bg-white rounded p-3">
                    <div className="text-green-900 mb-1">核函数形式</div>
                    <div className="text-center text-slate-900">
                      K<sub>poly(2)</sub>(x, q) = (x · q + 1)<sup>2</sup>
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式38</div>
                  </div>

                  <div className="bg-white rounded p-3">
                    <div className="text-green-900 mb-1">展开</div>
                    <div className="text-slate-900 leading-relaxed">
                      = (x₁q₁ + x₂q₂ + 1)<sup>2</sup>
                      <br />
                      = 1 + 2x₁q₁ + 2x₂q₂ + x₁²q₁² + x₂²q₂² + 2x₁x₂q₁q₂
                      <br />
                      = 1 + √2x₁ · √2q₁ + √2x₂ · √2q₂ + x₁² · q₁² + x₂² · q₂² + √2x₁x₂ · √2q₁q₂
                      <br />
                      = φ(x) · φ(q)
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式39</div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded p-3 border border-green-200">
                    <div className="text-green-900 mb-1 font-semibold">映射函数（更完整）</div>
                    <div className="text-slate-900 text-center">
                      φ(x) = [1, √2x₁, √2x₂, x₁², x₂², √2x₁x₂]<sup>T</sup>
                      <br />
                      φ(q) = [1, √2q₁, √2q₂, q₁², q₂², √2q₁q₂]<sup>T</sup>
                    </div>
                    <div className="text-xs text-slate-600 text-center mt-1">公式40</div>
                    <div className="text-xs text-green-800 mt-2 text-center">
                      ✨ 2维原始空间 → 6维特征空间（包含常数项和交叉项）
                    </div>
                  </div>
                </div>
              </div>

              {/* 核技巧原理图13 */}
              <div className="bg-slate-50 rounded-lg p-4 border-2 border-slate-200">
                <div className="font-semibold text-slate-900 mb-3 text-center">
                  图13. 核技巧原理示意图
                </div>
                <svg width="100%" height="200" viewBox="0 0 700 200">
                  {/* 原始数据 */}
                  <g transform="translate(50, 100)">
                    <text x="0" y="-60" fontSize="12" fill="#64748b" fontWeight="bold">
                      Original data
                    </text>
                    <rect x="-20" y="-40" width="40" height="100" fill="#3b82f6" opacity="0.2" rx="4" />
                    {[0, 1, 2].map((i) => (
                      <rect
                        key={i}
                        x="-12"
                        y={-20 + i * 20}
                        width="24"
                        height="15"
                        fill="#3b82f6"
                        rx="2"
                      />
                    ))}
                    <text x="0" y="80" fontSize="11" fill="#64748b" textAnchor="middle">
                      x
                    </text>
                  </g>

                  {/* 箭头1：显式映射φ(x) */}
                  <path
                    d="M 100 80 Q 180 50 260 80"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    markerEnd="url(#arrowgray)"
                  />
                  <text x="180" y="50" fontSize="11" fill="#94a3b8" textAnchor="middle">
                    φ(x)
                  </text>
                  <circle cx="160" cy="35" r="20" fill="none" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="150" y1="45" x2="170" y2="25" stroke="#94a3b8" strokeWidth="2" />
                  <text x="180" y="30" fontSize="10" fill="#94a3b8">
                    慢
                  </text>

                  {/* 高维空间 */}
                  <g transform="translate(300, 100)">
                    <ellipse cx="0" cy="-10" rx="60" ry="80" fill="#ec4899" opacity="0.1" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <rect
                        key={i}
                        x="-12"
                        y={-50 + i * 18}
                        width="24"
                        height="13"
                        fill="#ec4899"
                        rx="2"
                      />
                    ))}
                    <text x="0" y="80" fontSize="11" fill="#64748b" textAnchor="middle">
                      φ(x)
                    </text>
                    <text x="0" y="-90" fontSize="12" fill="#64748b" fontWeight="bold">
                      High-dim
                    </text>
                  </g>

                  {/* 箭头2：内积计算 */}
                  <path
                    d="M 360 80 Q 440 50 520 80"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    markerEnd="url(#arrowgray)"
                  />
                  <text x="440" y="50" fontSize="11" fill="#94a3b8" textAnchor="middle">
                    ⟨φ(x), φ(x′)⟩
                  </text>

                  {/* 核函数结果 */}
                  <g transform="translate(570, 100)">
                    <rect x="-35" y="-25" width="70" height="50" fill="#10b981" opacity="0.2" rx="4" />
                    <text x="0" y="5" fontSize="14" fill="#10b981" fontWeight="bold" textAnchor="middle">
                      K(φ(x), φ(x′))
                    </text>
                    <text x="0" y="80" fontSize="12" fill="#64748b" fontWeight="bold" textAnchor="middle">
                      Kernel result
                    </text>
                  </g>

                  {/* 核技巧快捷方式 */}
                  <path
                    d="M 100 120 Q 335 170 570 120"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    markerEnd="url(#arrowgreen)"
                  />
                  <text x="335" y="185" fontSize="13" fill="#10b981" fontWeight="bold" textAnchor="middle">
                    κ(φ(x), φ(x′)) = 核技巧（快速）
                  </text>

                  <defs>
                    <marker
                      id="arrowgray"
                      markerWidth="10"
                      markerHeight="10"
                      refX="9"
                      refY="3"
                      orient="auto"
                      markerUnits="strokeWidth"
                    >
                      <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8" />
                    </marker>
                    <marker
                      id="arrowgreen"
                      markerWidth="10"
                      markerHeight="10"
                      refX="9"
                      refY="3"
                      orient="auto"
                      markerUnits="strokeWidth"
                    >
                      <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
                    </marker>
                  </defs>
                </svg>
                <div className="text-xs text-slate-600 text-center mt-2">
                  核技巧关键：φ(x)的具体形式并不重要，只需计算内积⟨φ(x), φ(q)⟩ = K(x,q)
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 决策边界解析 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-900 mb-4">
          📊 决策边界解析式（公式41-43）
        </h5>

        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="font-semibold text-blue-900 mb-2">决策函数（公式41）</div>
            <div className="text-center font-mono text-sm text-slate-900 bg-white p-3 rounded">
              f(x) = Σ<sub>i=1</sub><sup>n</sup> (λ<sub>i</sub>y<sup>(i)</sup>(γx<sup>(i)</sup>·x + r)<sup>d</sup>) + b = 0
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <div className="font-semibold text-purple-900 mb-2">超曲面叠加形式（公式42）</div>
            <div className="text-center font-mono text-sm text-slate-900 bg-white p-3 rounded">
              f(x) = Σ<sub>i=1</sub><sup>n</sup> f<sub>i</sub>(x) + b = 0
            </div>
            <div className="text-xs text-purple-800 mt-2">
              类似(29)，可以用 n 个 f<sub>i</sub>(x) 函数构造决策边界解析式
            </div>
          </div>

          <div className="bg-pink-50 rounded-lg p-4">
            <div className="font-semibold text-pink-900 mb-2">单个超曲面（公式43）</div>
            <div className="text-center font-mono text-sm text-slate-900 bg-white p-3 rounded">
              f<sub>i</sub>(x) = λ<sub>i</sub>y<sup>(i)</sup>(γx<sup>(i)</sup>·x + r)<sup>d</sup>
            </div>
            <div className="text-xs text-pink-800 mt-2">
              每个支持向量x<sup>(i)</sup>对应一个超曲面
            </div>
          </div>
        </div>
      </div>

      {/* 超曲面叠加可视化（图14） */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-lg font-bold text-slate-900">
            🎨 图14. 超曲面叠加原理
          </h5>
          <button
            onClick={() => setShowHypersurfaces(!showHypersurfaces)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showHypersurfaces
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showHypersurfaces ? '隐藏' : '显示'}超曲面分解
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-6">
          <svg width="100%" height="180" viewBox="0 0 900 180">
            {/* n个超曲面 */}
            {showHypersurfaces && [0, 1, 2, 3, 4, 5].map((i) => {
              const offset = i * 130;
              const surfaces = [
                { color: '#ef4444', type: 'wave' },
                { color: '#f59e0b', type: 'flat' },
                { color: '#84cc16', type: 'curve' },
                { color: '#06b6d4', type: 'peak' },
                { color: '#3b82f6', type: 'flat' },
                { color: '#8b5cf6', type: 'wave' },
              ];

              return (
                <g key={i}>
                  <motion.rect
                    x={offset + 20}
                    y="40"
                    width="90"
                    height="100"
                    fill={surfaces[i].color}
                    opacity="0.15"
                    rx="8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 0.15, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                  />
                  
                  {/* 简化的3D曲面表示 */}
                  <motion.path
                    d={
                      surfaces[i].type === 'wave'
                        ? `M ${offset + 30} 90 Q ${offset + 55} 60 ${offset + 100} 90`
                        : surfaces[i].type === 'curve'
                        ? `M ${offset + 30} 110 Q ${offset + 65} 70 ${offset + 100} 110`
                        : surfaces[i].type === 'peak'
                        ? `M ${offset + 30} 120 L ${offset + 65} 60 L ${offset + 100} 120`
                        : `M ${offset + 30} 90 L ${offset + 100} 90`
                    }
                    fill="none"
                    stroke={surfaces[i].color}
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                  />

                  <text
                    x={offset + 65}
                    y="160"
                    fontSize="13"
                    fontWeight="bold"
                    fill={surfaces[i].color}
                    textAnchor="middle"
                  >
                    f<tspan fontSize="10" baselineShift="sub">{i + 1}</tspan>(x)
                  </text>
                  
                  {i < 5 && (
                    <text x={offset + 115} y="95" fontSize="20" fill="#64748b" fontWeight="bold">
                      +
                    </text>
                  )}
                </g>
              );
            })}

            {/* 等号和结果 */}
            {showHypersurfaces && (
              <>
                <text x="810" y="95" fontSize="22" fill="#64748b" fontWeight="bold">
                  =
                </text>
                <motion.rect
                  x="830"
                  y="40"
                  width="60"
                  height="100"
                  fill="#1e293b"
                  opacity="0.2"
                  rx="8"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2 }}
                />
                <motion.path
                  d="M 840 90 Q 860 65 880 90"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.4 }}
                />
                <text x="860" y="160" fontSize="14" fontWeight="bold" fill="#1e293b" textAnchor="middle">
                  f(x)
                </text>
              </>
            )}
          </svg>
          
          <div className="text-center text-sm text-slate-600 mt-3">
            n个<strong>超曲面</strong>（由支持向量决定）叠加形成最终决策超曲面 • 
            多项式核的决策边界比线性核更复杂
          </div>
        </div>
      </div>

      {/* 多项式核次数选择 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-900 mb-4">
          🎯 多项式次数d对决策边界的影响
        </h5>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setDegree(2)}
            className={`p-4 rounded-lg border-2 transition-all ${
              degree === 2
                ? 'bg-blue-100 border-blue-500 shadow-lg'
                : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold text-slate-900 text-lg">二次核 (d=2)</div>
            <div className="text-xs text-slate-600 mt-1 font-mono">
              K(x,q) = (x·q)<sup>2</sup>
            </div>
            <div className="text-xs text-slate-500 mt-2">决策边界：二次曲线</div>
          </button>

          <button
            onClick={() => setDegree(3)}
            className={`p-4 rounded-lg border-2 transition-all ${
              degree === 3
                ? 'bg-purple-100 border-purple-500 shadow-lg'
                : 'bg-slate-50 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold text-slate-900 text-lg">三次核 (d=3)</div>
            <div className="text-xs text-slate-600 mt-1 font-mono">
              K(x,q) = (x·q)<sup>3</sup>
            </div>
            <div className="text-xs text-slate-500 mt-2">决策边界：三次曲线</div>
          </button>
        </div>

        {/* 数据集选择 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveDataset('linear')}
            className={`p-3 rounded-lg border-2 transition-all text-sm ${
              activeDataset === 'linear'
                ? 'bg-blue-50 border-blue-400'
                : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold">线性可分</div>
          </button>
          <button
            onClick={() => setActiveDataset('moons')}
            className={`p-3 rounded-lg border-2 transition-all text-sm ${
              activeDataset === 'moons'
                ? 'bg-green-50 border-green-400'
                : 'bg-slate-50 border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-semibold">月牙形</div>
          </button>
          <button
            onClick={() => setActiveDataset('circles')}
            className={`p-3 rounded-lg border-2 transition-all text-sm ${
              activeDataset === 'circles'
                ? 'bg-purple-50 border-purple-400'
                : 'bg-slate-50 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-semibold">环形</div>
          </button>
        </div>

        {/* 可视化 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* 决策边界 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              决策边界（{degree === 2 ? '二次' : '三次'}曲线）
            </div>
            <svg width="100%" height="320" viewBox="0 0 320 320" className="bg-slate-50 rounded-lg">
              {/* 决策边界等高线 */}
              {boundaryData.filter((_, i) => i % 10 === 0).map((point, i) => {
                const x = 20 + point.x * 37.5;
                const y = 300 - point.y * 37.5;
                const color = point.z > 0 ? '#ef4444' : '#3b82f6';
                const radius = Math.abs(point.z) < 0.5 ? 4 : 2;
                
                if (x < 20 || x > 320 || y < 20 || y > 300) return null;

                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={radius}
                    fill={color}
                    opacity={Math.abs(point.z) < 0.5 ? 0.8 : 0.2}
                  />
                );
              })}

              {/* 坐标轴 */}
              <line x1="20" y1="300" x2="320" y2="300" stroke="#94a3b8" strokeWidth="2" />
              <line x1="20" y1="20" x2="20" y2="300" stroke="#94a3b8" strokeWidth="2" />

              {/* 数据点 */}
              <AnimatePresence mode="wait">
                {currentData.map((point, idx) => {
                  const x = 20 + point.x[0] * 37.5;
                  const y = 300 - point.x[1] * 37.5;

                  return (
                    <motion.circle
                      key={`${activeDataset}-${degree}-${idx}`}
                      cx={x}
                      cy={y}
                      r="4"
                      fill={point.y === 1 ? '#ef4444' : '#3b82f6'}
                      stroke="white"
                      strokeWidth="1.5"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.01 }}
                    />
                  );
                })}
              </AnimatePresence>
            </svg>
          </div>

          {/* 特征空间说明 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              特征空间维度
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 h-[320px] flex flex-col justify-center">
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                  <div className="text-sm text-purple-900 font-semibold mb-2">
                    原始空间
                  </div>
                  <div className="text-2xl font-bold text-slate-900 text-center">
                    2维
                  </div>
                  <div className="text-xs text-slate-600 text-center mt-1">
                    [x₁, x₂]
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="text-3xl text-purple-600">↓</div>
                </div>

                <div className="bg-white rounded-lg p-4 border-2 border-pink-200">
                  <div className="text-sm text-pink-900 font-semibold mb-2">
                    {degree === 2 ? '二次核' : '三次核'}特征空间
                  </div>
                  <div className="text-2xl font-bold text-slate-900 text-center">
                    {degree === 2 ? '6维' : '10维'}
                  </div>
                  <div className="text-xs text-slate-600 text-center mt-1">
                    {degree === 2 
                      ? '[1, √2x₁, √2x₂, x₁², x₂², √2x₁x₂]'
                      : '包含更多交叉项和高次项'
                    }
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-3 border border-amber-200 text-xs text-amber-900">
                  💡 <strong>维度诅咒</strong>：d越大，特征空间维度越高，
                  计算复杂度增加，但核技巧避免了显式计算！
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 总结 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">
          📝 多项式核特点总结
        </h5>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-900 mb-2">✅ 优势</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 决策边界为<strong>d次曲线/曲面</strong></div>
              <div>• 比线性核更灵活</div>
              <div>• 适合有多项式关系的数据</div>
              <div>• 可调节次数d控制复杂度</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-2">⚠️ 注意</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• d过大容易<strong>过拟合</strong></div>
              <div>• 特征空间维度快速增长</div>
              <div>• 需要调节γ和r参数</div>
              <div>• 对环形数据效果有限</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-blue-900 mb-2">💡 建议</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 通常选择<strong>d=2或3</strong></div>
              <div>• γ通常设为1/n_features</div>
              <div>• r通常为0或1</div>
              <div>• 用交叉验证选择最优参数</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
