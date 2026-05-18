'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SVDGeometricView: React.FC = () => {
  const [currentView, setCurrentView] = useState<'matrix' | 'transform' | 'decompose'>('matrix');
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  React.useEffect(() => {
    if (!isPlaying || currentView !== 'decompose') return;

    const timer = setTimeout(() => {
      setAnimationStep(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isPlaying, animationStep, currentView]);

  const handlePlayDecompose = () => {
    setCurrentView('decompose');
    setIsPlaying(true);
    setAnimationStep(0);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">几何视角看奇异值分解</h3>
            <p className="text-slate-500">Geometric View • 15.1节 • 旋转→缩放→旋转三步变换</p>
          </div>
        </div>
      </div>

      {/* 视图切换 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button
          onClick={() => {
            setCurrentView('matrix');
            setIsPlaying(false);
          }}
          className={`px-4 py-3 rounded-xl transition-all ${
            currentView === 'matrix'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">矩阵形式</div>
          <div className="text-xs opacity-80">A = USV<sup>T</sup></div>
        </button>
        <button
          onClick={() => {
            setCurrentView('transform');
            setIsPlaying(false);
          }}
          className={`px-4 py-3 rounded-xl transition-all ${
            currentView === 'transform'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">线性变换</div>
          <div className="text-xs opacity-80">Ax = y</div>
        </button>
        <button
          onClick={handlePlayDecompose}
          className={`px-4 py-3 rounded-xl transition-all ${
            currentView === 'decompose'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <div className="font-bold mb-1">几何分解</div>
          <div className="text-xs opacity-80">V<sup>T</sup>→S→U</div>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* 视图1: 矩阵形式 */}
        {currentView === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="font-bold text-blue-900 mb-3">📐 图1：完全型SVD分解结构</div>
              <div className="text-sm text-blue-800 mb-4">
                对3×2矩阵A进行完全型SVD分解，得到A = U @ S @ V<sup>T</sup>
              </div>

              <svg width="100%" height="200" viewBox="0 0 900 200" className="mx-auto">
                {/* A矩阵 */}
                <g>
                  <rect x="50" y="60" width="60" height="80" fill="#3b82f6" opacity="0.3" stroke="#3b82f6" strokeWidth="2" rx="4" />
                  <text x="80" y="50" textAnchor="middle" className="text-lg font-bold fill-slate-700">A</text>
                  <text x="80" y="155" textAnchor="middle" className="text-sm fill-slate-600">3×2</text>
                </g>

                {/* = */}
                <text x="140" y="105" textAnchor="middle" className="text-3xl font-bold fill-slate-700">=</text>

                {/* U矩阵 */}
                <g>
                  <rect x="180" y="60" width="80" height="80" fill="#10b981" opacity="0.3" stroke="#10b981" strokeWidth="2" rx="4" />
                  <text x="220" y="50" textAnchor="middle" className="text-lg font-bold fill-slate-700">U</text>
                  <text x="220" y="155" textAnchor="middle" className="text-sm fill-slate-600">3×3</text>
                  <text x="220" y="170" textAnchor="middle" className="text-xs fill-green-700">正交方阵</text>
                </g>

                {/* @ */}
                <text x="290" y="105" textAnchor="middle" className="text-2xl font-bold fill-slate-500">@</text>

                {/* S矩阵 */}
                <g>
                  <rect x="330" y="60" width="60" height="80" fill="#f59e0b" opacity="0.3" stroke="#f59e0b" strokeWidth="2" rx="4" />
                  <line x1="335" y1="65" x2="385" y2="135" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 2" />
                  <text x="360" y="50" textAnchor="middle" className="text-lg font-bold fill-slate-700">S</text>
                  <text x="360" y="155" textAnchor="middle" className="text-sm fill-slate-600">3×2</text>
                  <text x="360" y="170" textAnchor="middle" className="text-xs fill-amber-700">对角阵</text>
                </g>

                {/* @ */}
                <text x="420" y="105" textAnchor="middle" className="text-2xl font-bold fill-slate-500">@</text>

                {/* V^T矩阵 */}
                <g>
                  <rect x="460" y="80" width="60" height="40" fill="#8b5cf6" opacity="0.3" stroke="#8b5cf6" strokeWidth="2" rx="4" />
                  <text x="490" y="70" textAnchor="middle" className="text-lg font-bold fill-slate-700">
                    V<tspan fontSize="12" dy="-5">T</tspan>
                  </text>
                  <text x="490" y="140" textAnchor="middle" className="text-sm fill-slate-600">2×2</text>
                  <text x="490" y="155" textAnchor="middle" className="text-xs fill-purple-700">正交方阵</text>
                </g>

                {/* 标注 */}
                <g>
                  <rect x="580" y="40" width="280" height="120" fill="#fef3c7" rx="8" />
                  <text x="590" y="60" className="text-sm font-semibold fill-amber-900">关键特征：</text>
                  <text x="590" y="80" className="text-xs fill-amber-800">• U: 3×3左奇异向量，正交方阵</text>
                  <text x="590" y="100" className="text-xs fill-amber-800">• S: 3×2奇异值，对角元素递减</text>
                  <text x="590" y="120" className="text-xs fill-amber-800">• V: 2×2右奇异向量，正交方阵</text>
                  <text x="590" y="140" className="text-xs fill-amber-800">• s₁ ≥ s₂ ≥ 0</text>
                </g>
              </svg>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
              <div className="font-bold text-slate-700 mb-3">完全型SVD示例（公式1-2）</div>
              <div className="bg-slate-50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <div className="mb-3 text-center">
                  A = [0 1; 1 1; 1 0] 的完全型SVD分解：
                </div>
                <div className="grid grid-cols-5 gap-2 items-center justify-items-center">
                  <div>
                    <div className="font-semibold mb-1">U =</div>
                    <div className="text-xs">1/√6 √2/2 √3/3</div>
                    <div className="text-xs">2/√6 0 -√3/3</div>
                    <div className="text-xs">1/√6 -√2/2 √3/3</div>
                  </div>
                  <div className="text-lg">@</div>
                  <div>
                    <div className="font-semibold mb-1">S =</div>
                    <div className="text-xs">[√3 0]</div>
                    <div className="text-xs">[0 1]</div>
                    <div className="text-xs">[0 0]</div>
                  </div>
                  <div className="text-lg">@</div>
                  <div>
                    <div className="font-semibold mb-1">V<sup>T</sup> =</div>
                    <div className="text-xs">√2/2 √2/2</div>
                    <div className="text-xs">-√2/2 √2/2</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 视图2: 线性变换 */}
        {currentView === 'transform' && (
          <motion.div
            key="transform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="font-bold text-green-900 mb-3">📐 图2：线性变换Ax = y</div>
              <div className="text-sm text-green-800 mb-4">
                矩阵A将向量x变换为向量y，从几何角度看是旋转、缩放的组合
              </div>

              <svg width="100%" height="300" viewBox="0 0 600 300" className="mx-auto">
                {/* 左侧：输入空间 */}
                <g>
                  <text x="150" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">
                    输入向量 x ∈ ℝ²
                  </text>
                  <line x1="50" y1="150" x2="250" y2="150" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-x)" />
                  <line x1="150" y1="50" x2="150" y2="250" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-y)" />
                  
                  {/* 单位圆 */}
                  <circle cx="150" cy="150" r="60" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
                  
                  {/* 输入向量 */}
                  <motion.line
                    x1="150"
                    y1="150"
                    x2="200"
                    y2="110"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    markerEnd="url(#arrow-blue)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <text x="210" y="105" className="text-sm font-bold fill-blue-700">x</text>
                </g>

                {/* 变换符号 */}
                <g>
                  <rect x="270" y="120" width="60" height="60" fill="#10b981" opacity="0.2" rx="8" />
                  <text x="300" y="155" textAnchor="middle" className="text-2xl font-bold fill-green-700">A</text>
                </g>

                {/* 右侧：输出空间 */}
                <g>
                  <text x="450" y="30" textAnchor="middle" className="text-base font-bold fill-slate-700">
                    输出向量 y ∈ ℝ³
                  </text>
                  <line x1="350" y1="150" x2="550" y2="150" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-x)" />
                  <line x1="450" y1="50" x2="450" y2="250" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-y)" />
                  
                  {/* 输出向量 */}
                  <motion.line
                    x1="450"
                    y1="150"
                    x2="520"
                    y2="90"
                    stroke="#ef4444"
                    strokeWidth="4"
                    markerEnd="url(#arrow-red)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  />
                  <text x="530" y="85" className="text-sm font-bold fill-red-700">y = Ax</text>
                </g>

                {/* 箭头定义 */}
                <defs>
                  <marker id="arrow-x" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
                  </marker>
                  <marker id="arrow-y" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
                  </marker>
                  <marker id="arrow-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                  </marker>
                  <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
              <div className="font-bold text-slate-700 mb-3">线性变换的几何解释</div>
              <div className="text-slate-600 text-sm space-y-2">
                <p>• 矩阵A的每一列代表标准基向量在变换后的位置</p>
                <p>• 从几何角度，Ax = y 完成空间变换：旋转、缩放、投影</p>
                <p>• SVD揭示了这个变换的内在结构：V<sup>T</sup>(旋转) → S(缩放) → U(旋转)</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 视图3: 几何分解 */}
        {currentView === 'decompose' && (
          <motion.div
            key="decompose"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="flex items-center justify-between mb-4">
                <div className="font-bold text-purple-900">📐 图3：完全型SVD的几何视角</div>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    isPlaying
                      ? 'bg-red-500 text-white'
                      : 'bg-purple-600 text-white hover:bg-purple-700'
                  }`}
                >
                  {isPlaying ? '⏸ 暂停' : '▶ 播放'}
                </button>
              </div>
              <div className="text-sm text-purple-800 mb-4">
                A的几何变换可分解为三步：V<sup>T</sup>(2D旋转) → S(缩放+升维) → U(3D旋转)
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                {['原始数据', 'V^T旋转', 'S缩放', 'U旋转'].map((label, idx) => (
                  <div
                    key={idx}
                    className={`text-center py-2 rounded-lg font-semibold transition-all ${
                      animationStep === idx
                        ? 'bg-purple-600 text-white scale-105'
                        : animationStep > idx
                        ? 'bg-purple-200 text-purple-800'
                        : 'bg-white text-slate-400 border-2 border-slate-200'
                    }`}
                  >
                    步骤{idx + 1}: {label}
                  </div>
                ))}
              </div>

              <svg width="100%" height="400" viewBox="0 0 1000 400" className="mx-auto bg-white rounded-lg">
                {/* 步骤0: 原始数据点云 */}
                <g opacity={animationStep >= 0 ? 1 : 0.3}>
                  <text x="120" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    原始数据 (ℝ²)
                  </text>
                  <line x1="40" y1="200" x2="200" y2="200" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="120" y1="120" x2="120" y2="280" stroke="#cbd5e1" strokeWidth="1" />
                  
                  {/* 数据点 */}
                  {Array.from({ length: 40 }, (_, i) => {
                    const angle = (i / 40) * Math.PI * 2;
                    const r = 40 + Math.random() * 10;
                    return (
                      <motion.circle
                        key={i}
                        cx={120 + r * Math.cos(angle)}
                        cy={200 + r * Math.sin(angle) * 0.5}
                        r="3"
                        fill={i < 20 ? '#3b82f6' : '#f59e0b'}
                        opacity="0.6"
                        initial={{ scale: 0 }}
                        animate={{ scale: animationStep >= 0 ? 1 : 0.3 }}
                        transition={{ delay: i * 0.01 }}
                      />
                    );
                  })}
                </g>

                {/* 箭头 */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: animationStep >= 1 ? 1 : 0.3 }}
                >
                  <path d="M 210 200 Q 240 200 270 200" stroke="#8b5cf6" strokeWidth="3" fill="none" markerEnd="url(#arrow-purple)" />
                  <text x="240" y="190" textAnchor="middle" className="text-xs font-bold fill-purple-700">V<sup>T</sup></text>
                </motion.g>

                {/* 步骤1: V^T旋转 */}
                <g opacity={animationStep >= 1 ? 1 : 0.3}>
                  <text x="370" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    2D旋转 (ℝ²)
                  </text>
                  <line x1="290" y1="200" x2="450" y2="200" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="370" y1="120" x2="370" y2="280" stroke="#cbd5e1" strokeWidth="1" />
                  
                  {Array.from({ length: 40 }, (_, i) => {
                    const angle = (i / 40) * Math.PI * 2 + Math.PI / 4;
                    const r = 40 + Math.random() * 10;
                    return (
                      <motion.circle
                        key={i}
                        cx={370 + r * Math.cos(angle)}
                        cy={200 + r * Math.sin(angle) * 0.5}
                        r="3"
                        fill={i < 20 ? '#3b82f6' : '#f59e0b'}
                        opacity="0.6"
                        initial={{ scale: 0 }}
                        animate={{ scale: animationStep >= 1 ? 1 : 0 }}
                        transition={{ delay: i * 0.01 }}
                      />
                    );
                  })}
                </g>

                {/* 箭头 */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: animationStep >= 2 ? 1 : 0.3 }}
                >
                  <path d="M 460 200 Q 490 200 520 200" stroke="#f59e0b" strokeWidth="3" fill="none" markerEnd="url(#arrow-orange)" />
                  <text x="490" y="190" textAnchor="middle" className="text-xs font-bold fill-amber-700">S</text>
                </motion.g>

                {/* 步骤2: S缩放 */}
                <g opacity={animationStep >= 2 ? 1 : 0.3}>
                  <text x="620" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    缩放+升维 (ℝ³)
                  </text>
                  <line x1="540" y1="200" x2="700" y2="200" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="620" y1="120" x2="620" y2="280" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="580" y1="160" x2="660" y2="240" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
                  
                  {Array.from({ length: 40 }, (_, i) => {
                    const angle = (i / 40) * Math.PI * 2 + Math.PI / 4;
                    const r = (40 + Math.random() * 10) * 1.5;
                    const z = Math.sin(angle * 2) * 20;
                    return (
                      <motion.circle
                        key={i}
                        cx={620 + r * Math.cos(angle) + z * 0.5}
                        cy={200 + r * Math.sin(angle) * 0.5 + z * 0.3}
                        r="3"
                        fill={i < 20 ? '#3b82f6' : '#f59e0b'}
                        opacity="0.6"
                        initial={{ scale: 0 }}
                        animate={{ scale: animationStep >= 2 ? 1 : 0 }}
                        transition={{ delay: i * 0.01 }}
                      />
                    );
                  })}
                </g>

                {/* 箭头 */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: animationStep >= 3 ? 1 : 0.3 }}
                >
                  <path d="M 710 200 Q 740 200 770 200" stroke="#10b981" strokeWidth="3" fill="none" markerEnd="url(#arrow-green)" />
                  <text x="740" y="190" textAnchor="middle" className="text-xs font-bold fill-green-700">U</text>
                </motion.g>

                {/* 步骤3: U旋转 */}
                <g opacity={animationStep >= 3 ? 1 : 0.3}>
                  <text x="870" y="30" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    3D旋转 (ℝ³)
                  </text>
                  <line x1="790" y1="200" x2="950" y2="200" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="870" y1="120" x2="870" y2="280" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="830" y1="160" x2="910" y2="240" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
                  
                  {Array.from({ length: 40 }, (_, i) => {
                    const angle = (i / 40) * Math.PI * 2 + Math.PI / 3;
                    const r = (40 + Math.random() * 10) * 1.5;
                    const z = Math.sin(angle * 2 + 1) * 25;
                    return (
                      <motion.circle
                        key={i}
                        cx={870 + r * Math.cos(angle) + z * 0.5}
                        cy={200 + r * Math.sin(angle) * 0.5 + z * 0.3}
                        r="3"
                        fill={i < 20 ? '#3b82f6' : '#f59e0b'}
                        opacity="0.6"
                        initial={{ scale: 0 }}
                        animate={{ scale: animationStep >= 3 ? 1 : 0 }}
                        transition={{ delay: i * 0.01 }}
                      />
                    );
                  })}
                </g>

                {/* 箭头定义 */}
                <defs>
                  <marker id="arrow-purple" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                  </marker>
                  <marker id="arrow-orange" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
                  </marker>
                  <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 border-2 border-purple-300">
                <div className="font-bold text-purple-700 mb-2">1️⃣ V<sup>T</sup>旋转</div>
                <div className="text-sm text-slate-600">
                  在ℝ²中旋转，将数据对齐到主方向
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 border-2 border-amber-300">
                <div className="font-bold text-amber-700 mb-2">2️⃣ S缩放</div>
                <div className="text-sm text-slate-600">
                  缩放+升维到ℝ³，奇异值决定缩放比例
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 border-2 border-green-300">
                <div className="font-bold text-green-700 mb-2">3️⃣ U旋转</div>
                <div className="text-sm text-slate-600">
                  在ℝ³中旋转，得到最终输出
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 底部说明 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-blue-900 font-semibold mb-2">💡 几何直觉</div>
        <div className="text-sm text-blue-800">
          SVD将任意矩阵变换分解为<strong>旋转→缩放→旋转</strong>三步。这揭示了线性变换的内在几何结构，
          是理解PCA、LSA、推荐系统等应用的数学基础。
        </div>
      </div>
    </div>
  );
};

export default SVDGeometricView;
