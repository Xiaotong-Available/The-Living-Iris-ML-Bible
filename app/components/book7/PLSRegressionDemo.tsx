'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type PLSView = 'overview' | 'iteration' | 'step_by_step' | 'comparison';

const PLSRegressionDemo: React.FC = () => {
  const [viewMode, setViewMode] = useState<PLSView>('overview');
  const [currentIteration, setCurrentIteration] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const views = [
    { id: 'overview' as PLSView, name: 'PLSR概述', icon: '🎯', desc: '算法流程图' },
    { id: 'iteration' as PLSView, name: '迭代过程', icon: '🔄', desc: '完整迭代循环' },
    { id: 'step_by_step' as PLSView, name: '分步演示', icon: '📝', desc: '7步详解' },
    { id: 'comparison' as PLSView, name: 'PCR对比', icon: '⚖️', desc: 'PLSR vs PCR' }
  ];

  const steps = [
    { id: 1, name: '中心化', desc: '获得X⁽⁰⁾和y⁽⁰⁾', formula: 'X⁽⁰⁾ = X - mean(X)', color: '#3b82f6' },
    { id: 2, name: '计算权重w₁', desc: 'y和X列向量相关性', formula: 'w₁ = (X⁽⁰⁾)ᵀy⁽⁰⁾', color: '#10b981' },
    { id: 3, name: '构造主元z₁', desc: 'X加权组合', formula: 'z₁ = X⁽⁰⁾w₁', color: '#f59e0b' },
    { id: 4, name: 'X投影得v₁', desc: 'X在z₁上投影系数', formula: 'v₁ = (X⁽⁰⁾)ᵀz₁/(z₁ᵀz₁)', color: '#8b5cf6' },
    { id: 5, name: '计算X残差', desc: '更新X⁽¹⁾', formula: 'X⁽¹⁾ = X⁽⁰⁾ - z₁v₁ᵀ', color: '#ec4899' },
    { id: 6, name: 'y投影得b₁', desc: 'y在z₁上投影系数', formula: 'b₁ = z₁ᵀy⁽⁰⁾/(z₁ᵀz₁)', color: '#ef4444' },
    { id: 7, name: '计算y残差', desc: '更新y⁽¹⁾', formula: 'y⁽¹⁾ = y⁽⁰⁾ - b₁z₁', color: '#06b6d4' }
  ];

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentStep < steps.length - 1) {
      timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 2000);
    } else if (isPlaying && currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length]);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">偏最小二乘回归 PLSR</h3>
            <p className="text-slate-500">Partial Least Squares Regression</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setViewMode(view.id)}
            className={`px-3 py-3 rounded-lg text-left transition-all ${
              viewMode === view.id
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{view.icon}</span>
              <span className="font-semibold text-sm">{view.name}</span>
            </div>
            <div className="text-xs opacity-80">{view.desc}</div>
          </button>
        ))}
      </div>

      {viewMode === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
            <h4 className="text-lg font-bold text-indigo-800 mb-4 text-center">PLSR迭代算法流程</h4>
            
            <svg width="100%" height="600" viewBox="0 0 700 600" className="mx-auto bg-white rounded-lg">
              <defs>
                <marker id="arrow-pls" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#6366f1" />
                </marker>
              </defs>

              <rect x="250" y="30" width="200" height="60" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
              <text x="350" y="55" textAnchor="middle" className="text-sm font-bold fill-blue-700">步骤1: 中心化</text>
              <text x="350" y="75" textAnchor="middle" className="text-xs fill-slate-600">X⁽⁰⁾, y⁽⁰⁾</text>

              <path d="M 350 90 L 350 120" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="550" y="120" width="120" height="380" rx="8" fill="#f0fdf4" stroke="#10b981" strokeWidth="2" opacity="0.3" />
              <text x="610" y="150" textAnchor="middle" className="text-sm font-bold fill-green-700">迭代循环</text>
              <text x="610" y="490" textAnchor="middle" className="text-xs fill-slate-600">步骤2-7</text>

              <rect x="250" y="130" width="200" height="50" rx="8" fill="#dcfce7" stroke="#10b981" strokeWidth="2" />
              <text x="350" y="152" textAnchor="middle" className="text-sm font-bold fill-green-700">步骤2: 计算w</text>
              <text x="350" y="168" textAnchor="middle" className="text-xs fill-slate-600">w = (X⁽ⁱ⁾)ᵀy⁽ⁱ⁾</text>

              <path d="M 350 180 L 350 200" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="250" y="210" width="200" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="350" y="232" textAnchor="middle" className="text-sm font-bold fill-amber-700">步骤3: 构造z</text>
              <text x="350" y="248" textAnchor="middle" className="text-xs fill-slate-600">z = X⁽ⁱ⁾w</text>

              <path d="M 350 260 L 350 280" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="250" y="290" width="200" height="50" rx="8" fill="#f3e8ff" stroke="#8b5cf6" strokeWidth="2" />
              <text x="350" y="312" textAnchor="middle" className="text-sm font-bold fill-purple-700">步骤4: X投影</text>
              <text x="350" y="328" textAnchor="middle" className="text-xs fill-slate-600">v = (X⁽ⁱ⁾)ᵀz/(zᵀz)</text>

              <path d="M 350 340 L 350 360" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="250" y="370" width="200" height="50" rx="8" fill="#fce7f3" stroke="#ec4899" strokeWidth="2" />
              <text x="350" y="392" textAnchor="middle" className="text-sm font-bold fill-pink-700">步骤5: 更新X</text>
              <text x="350" y="408" textAnchor="middle" className="text-xs fill-slate-600">X⁽ⁱ⁺¹⁾ = X⁽ⁱ⁾ - zvᵀ</text>

              <path d="M 250 395 L 150 395 L 150 155 L 250 155" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" strokeDasharray="5,5" />
              <text x="150" y="270" textAnchor="middle" className="text-xs fill-indigo-700" transform="rotate(-90 150 270)">迭代X</text>

              <path d="M 350 420 L 350 440" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="250" y="450" width="200" height="50" rx="8" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
              <text x="350" y="472" textAnchor="middle" className="text-sm font-bold fill-red-700">步骤6: y投影</text>
              <text x="350" y="488" textAnchor="middle" className="text-xs fill-slate-600">b = zᵀy/(zᵀz)</text>

              <path d="M 350 500 L 350 520" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" />

              <rect x="250" y="530" width="200" height="50" rx="8" fill="#cffafe" stroke="#06b6d4" strokeWidth="2" />
              <text x="350" y="552" textAnchor="middle" className="text-sm font-bold fill-cyan-700">步骤7: 更新y</text>
              <text x="350" y="568" textAnchor="middle" className="text-xs fill-slate-600">y⁽ⁱ⁺¹⁾ = y⁽ⁱ⁾ - bz</text>

              <path d="M 450 555 L 520 555 L 520 155 L 450 155" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrow-pls)" strokeDasharray="5,5" />
              <text x="520" y="355" textAnchor="middle" className="text-xs fill-indigo-700" transform="rotate(90 520 355)">迭代y</text>

              <circle cx="50" y="300" r="30" fill="#fef2f2" stroke="#f87171" strokeWidth="2" />
              <text x="50" y="300" textAnchor="middle" className="text-lg font-bold fill-red-700">y</text>
              <text x="50" y="318" textAnchor="middle" className="text-xs fill-slate-600">参与</text>

              <path d="M 80 300 L 240 155" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M 80 300 L 240 475" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border-2 border-indigo-200">
              <div className="text-sm font-semibold text-indigo-700 mb-2">🔑 核心特点</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• y参与权重计算</div>
                <div>• 迭代算法（步骤2-7循环）</div>
                <div>• 同时考虑X和y的方差</div>
                <div>• 每次迭代生成一个主元</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">📊 权重w计算</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• w = (X⁽ⁱ⁾)ᵀy⁽ⁱ⁾</div>
                <div>• 衡量y与X列向量相关性</div>
                <div>• 相关性高的列权重大</div>
                <div>• 单位化处理</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
              <div className="text-sm font-semibold text-purple-700 mb-2">🎯 主元z构造</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• z = X⁽ⁱ⁾w</div>
                <div>• X列向量加权组合</div>
                <div>• 等价于投影过程</div>
                <div>• 包含X和y的信息</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'iteration' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-green-50 to-cyan-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="text-lg font-bold text-green-800 mb-4 text-center">图42-48：迭代过程可视化</h4>
            
            <div className="bg-white rounded-lg p-4 mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                迭代次数：{currentIteration + 1}
              </label>
              <input
                type="range"
                min="0"
                max="3"
                value={currentIteration}
                onChange={(e) => setCurrentIteration(parseInt(e.target.value))}
                className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>迭代1</span>
                <span>迭代2</span>
                <span>迭代3</span>
                <span>迭代4</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3 text-center">
                  X数据分解：X⁽⁰⁾ = [z₁,...,z{currentIteration + 1}][v₁,...,v{currentIteration + 1}]ᵀ + X⁽{currentIteration + 1}⁾
                </div>
                <svg width="100%" height="250" viewBox="0 0 500 250">
                  <rect x="50" y="80" width="100" height="100" rx="4" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
                  <text x="100" y="125" textAnchor="middle" className="text-sm font-bold fill-blue-700">X⁽⁰⁾</text>
                  <text x="100" y="145" textAnchor="middle" className="text-xs fill-slate-600">原始</text>

                  <text x="170" y="130" textAnchor="middle" className="text-xl">=</text>

                  {[...Array(currentIteration + 1)].map((_, i) => (
                    <g key={i}>
                      <motion.rect
                        x={200 + i * 35}
                        y={80}
                        width="30"
                        height="100"
                        rx="4"
                        fill="#10b981"
                        opacity={0.7}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: i * 0.2 }}
                      />
                      <text x={215 + i * 35} y="200" textAnchor="middle" className="text-xs fill-green-700">
                        z{i + 1}
                      </text>
                    </g>
                  ))}

                  <text x={220 + (currentIteration + 1) * 35} y="130" textAnchor="middle" className="text-xl">+</text>

                  <rect
                    x={240 + (currentIteration + 1) * 35}
                    y="80"
                    width="60"
                    height="100"
                    rx="4"
                    fill="#f1f5f9"
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  <text x={270 + (currentIteration + 1) * 35} y="125" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    X⁽{currentIteration + 1}⁾
                  </text>
                  <text x={270 + (currentIteration + 1) * 35} y="145" textAnchor="middle" className="text-xs fill-slate-600">
                    残差
                  </text>
                </svg>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3 text-center">
                  y数据分解：y⁽⁰⁾ = [b₁,...,b{currentIteration + 1}]ᵀ[z₁,...,z{currentIteration + 1}] + y⁽{currentIteration + 1}⁾
                </div>
                <svg width="100%" height="250" viewBox="0 0 500 250">
                  <rect x="50" y="80" width="100" height="100" rx="4" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                  <text x="100" y="125" textAnchor="middle" className="text-sm font-bold fill-red-700">y⁽⁰⁾</text>
                  <text x="100" y="145" textAnchor="middle" className="text-xs fill-slate-600">原始</text>

                  <text x="170" y="130" textAnchor="middle" className="text-xl">=</text>

                  {[...Array(currentIteration + 1)].map((_, i) => (
                    <g key={i}>
                      <motion.rect
                        x={200 + i * 35}
                        y={80}
                        width="30"
                        height="100"
                        rx="4"
                        fill="#f59e0b"
                        opacity={0.7}
                        initial={{ height: 0, y: 180 }}
                        animate={{ height: 100, y: 80 }}
                        transition={{ delay: i * 0.2 }}
                      />
                      <text x={215 + i * 35} y="200" textAnchor="middle" className="text-xs fill-amber-700">
                        b{i + 1}z{i + 1}
                      </text>
                    </g>
                  ))}

                  <text x={220 + (currentIteration + 1) * 35} y="130" textAnchor="middle" className="text-xl">+</text>

                  <rect
                    x={240 + (currentIteration + 1) * 35}
                    y="80"
                    width="60"
                    height="100"
                    rx="4"
                    fill="#f1f5f9"
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  <text x={270 + (currentIteration + 1) * 35} y="125" textAnchor="middle" className="text-sm font-bold fill-slate-700">
                    y⁽{currentIteration + 1}⁾
                  </text>
                  <text x={270 + (currentIteration + 1) * 35} y="145" textAnchor="middle" className="text-xs fill-slate-600">
                    残差
                  </text>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="text-sm font-semibold text-slate-700 mb-3 text-center">方差解释率变化</div>
              <svg width="100%" height="200" viewBox="0 0 500 200">
                <line x1="50" y1="150" x2="450" y2="150" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="50" y1="20" x2="50" y2="150" stroke="#cbd5e1" strokeWidth="2" />

                {[...Array(4)].map((_, i) => {
                  const x = 100 + i * 100;
                  const varX = 60 + i * 8;
                  const varY = 50 + i * 10;
                  const isActive = i <= currentIteration;
                  return (
                    <g key={i}>
                      <motion.rect
                        x={x - 35}
                        y={150 - varX}
                        width="30"
                        height={varX}
                        fill="#10b981"
                        opacity={isActive ? 0.8 : 0.3}
                        initial={{ height: 0 }}
                        animate={{ height: varX }}
                      />
                      <motion.rect
                        x={x + 5}
                        y={150 - varY}
                        width="30"
                        height={varY}
                        fill="#f59e0b"
                        opacity={isActive ? 0.8 : 0.3}
                        initial={{ height: 0 }}
                        animate={{ height: varY }}
                      />
                      <text x={x} y="170" textAnchor="middle" className="text-xs fill-slate-600">
                        iter {i + 1}
                      </text>
                    </g>
                  );
                })}

                <rect x="350" y="30" width="20" height="15" fill="#10b981" opacity="0.8" />
                <text x="375" y="42" className="text-xs fill-slate-700">X方差</text>
                <rect x="350" y="50" width="20" height="15" fill="#f59e0b" opacity="0.8" />
                <text x="375" y="62" className="text-xs fill-slate-700">y方差</text>
              </svg>
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'step_by_step' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="text-lg font-bold text-purple-800 mb-4 text-center">7步详细演示</h4>
            
            <div className="bg-white rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold text-slate-700">
                  当前步骤：{currentStep + 1} / {steps.length}
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
                    disabled={currentStep === 0}
                  >
                    ← 上一步
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm"
                  >
                    {isPlaying ? '⏸ 暂停' : '▶ 播放'}
                  </button>
                  <button
                    onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
                    disabled={currentStep === steps.length - 1}
                  >
                    下一步 →
                  </button>
                  <button
                    onClick={() => setCurrentStep(0)}
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
                  >
                    🔄 重置
                  </button>
                </div>
              </div>
              
              <div className="flex gap-2">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-2 rounded-full transition-all ${
                      i <= currentStep ? step.color.replace('#', 'bg-[#') + ']' : 'bg-slate-200'
                    }`}
                    style={{ backgroundColor: i <= currentStep ? step.color : undefined }}
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-lg p-6 mb-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                    style={{ backgroundColor: steps[currentStep].color }}
                  >
                    {currentStep + 1}
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-800">{steps[currentStep].name}</div>
                    <div className="text-sm text-slate-600">{steps[currentStep].desc}</div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <div className="text-sm font-semibold text-slate-700 mb-2">公式：</div>
                  <div className="font-mono text-lg text-slate-800">{steps[currentStep].formula}</div>
                </div>

                {currentStep === 0 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 将X和y都进行中心化处理，减去各自的均值</p>
                    <p>• 得到X⁽⁰⁾和y⁽⁰⁾作为迭代的初始输入</p>
                    <p>• 上标(0)表示第0次迭代（初始状态）</p>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 计算y⁽ⁱ⁾与X⁽ⁱ⁾每一列的相关性（协方差）</p>
                    <p>• 相关性构成权重向量w，每个元素表示对应列与y的相关程度</p>
                    <p>• 将w单位化：w = w / ||w||</p>
                    <p><strong>💡 这是PLSR的核心：y参与权重计算</strong></p>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 用权重w对X⁽ⁱ⁾的列进行加权组合，构造主元z</p>
                    <p>• 相关性高的列在z中权重大，贡献大</p>
                    <p>• 等价于将X⁽ⁱ⁾投影到w方向</p>
                    <p>• z同时包含了X和y的信息</p>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 将X⁽ⁱ⁾的每一列投影到主元z上</p>
                    <p>• 使用OLS原理：v = (X⁽ⁱ⁾)ᵀz / (zᵀz)</p>
                    <p>• v的每个元素是对应列在z上的投影系数</p>
                    <p>• 残差ε垂直于z方向</p>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 计算X的拟合值：X̂⁽ⁱ⁾ = zvᵀ</p>
                    <p>• 计算残差：X⁽ⁱ⁺¹⁾ = X⁽ⁱ⁾ - zvᵀ</p>
                    <p>• X⁽ⁱ⁺¹⁾是X⁽ⁱ⁾中无法被z解释的部分</p>
                    <p>• X⁽ⁱ⁺¹⁾将作为下一次迭代的输入</p>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>• 将y⁽ⁱ⁾投影到主元z上</p>
                    <p>• 使用OLS原理：b = zᵀy / (zᵀz)</p>
                    <p>• b是y在z方向上的投影系数</p>
                    <p>• 这是回归系数的一个分量</p>
                  </div>
                )}

                {currentStep === 6 && (
                  <div className="space-y-3 text-slate-700">
                    <p>• 计算y的拟合值：ŷ⁽ⁱ⁾ = bz</p>
                    <p>• 计算残差：y⁽ⁱ⁺¹⁾ = y⁽ⁱ⁾ - bz</p>
                    <p>• y⁽ⁱ⁺¹⁾是y⁽ⁱ⁾中无法被z解释的部分</p>
                    <p>• y⁽ⁱ⁺¹⁾将作为下一次迭代的输入</p>
                    <p><strong>🔄 返回步骤2，开始下一次迭代</strong></p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="grid md:grid-cols-7 gap-2">
              {steps.map((step, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentStep(i)}
                  className={`p-3 rounded-lg text-center transition-all ${
                    currentStep === i
                      ? 'shadow-lg scale-105'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: currentStep === i ? step.color : `${step.color}40`,
                    color: currentStep === i ? 'white' : step.color
                  }}
                >
                  <div className="text-xs font-semibold">{step.name}</div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {viewMode === 'comparison' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
            <h4 className="text-lg font-bold text-amber-800 mb-4 text-center">PLSR vs PCR 对比分析</h4>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-lg p-6 border-2 border-purple-200">
                <div className="text-center mb-4">
                  <div className="text-xl font-bold text-purple-700">PCR</div>
                  <div className="text-xs text-slate-500">主成分回归</div>
                </div>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">①</span>
                    <span>仅对X进行PCA分解</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">②</span>
                    <span>y <strong>不参与</strong>PCA</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">③</span>
                    <span>选择前P个主成分</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">④</span>
                    <span>在主成分空间用OLS回归</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-600">⑤</span>
                    <span>一次性完成，非迭代</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-2 border-indigo-200">
                <div className="text-center mb-4">
                  <div className="text-xl font-bold text-indigo-700">PLSR</div>
                  <div className="text-xs text-slate-500">偏最小二乘回归</div>
                </div>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600">①</span>
                    <span>X和y同时参与分解</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600">②</span>
                    <span>y <strong>参与</strong>权重计算</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600">③</span>
                    <span>考虑X和y的协方差</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600">④</span>
                    <span>每步都用OLS投影</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600">⑤</span>
                    <span>迭代算法（7步循环）</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                <div className="text-sm font-semibold text-green-700 mb-2">✅ PCR优势</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 算法简单直观</div>
                  <div>• 计算效率高</div>
                  <div>• 主成分正交</div>
                  <div>• 消除多重共线性</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-2">✅ PLSR优势</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 考虑y的信息</div>
                  <div>• 预测性能更好</div>
                  <div>• 高维数据适用</div>
                  <div>• 多重共线性鲁棒</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
                <div className="text-sm font-semibold text-orange-700 mb-2">🎯 选择建议</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• PCR：解释性重要时</div>
                  <div>• PLSR：预测性能重要时</div>
                  <div>• PLSR：高维稀疏数据</div>
                  <div>• 都需要交叉验证</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🔑 PLSR核心要点：</strong>
          (1) y参与权重w计算；
          (2) 迭代算法，每次生成一个主元；
          (3) 同时考虑X的方差和X-y的协方差；
          (4) 主元z包含X和y的信息；
          (5) 适合高维、多重共线性数据。
        </p>
      </div>
    </div>
  );
};

export default PLSRegressionDemo;
