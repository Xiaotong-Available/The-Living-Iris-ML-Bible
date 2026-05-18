'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LinearKernelDemo() {
  const [activeDataset, setActiveDataset] = useState<'linear' | 'moons' | 'circles'>('linear');
  const [showHyperplanes, setShowHyperplanes] = useState(false);

  // 生成线性可分数据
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

  // 生成月牙形数据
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

  // 生成环形数据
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

  // 线性核决策边界（简化计算）
  const getDecisionBoundary = () => {
    if (activeDataset === 'linear') {
      return { w: [1, 1], b: -6 }; // x1 + x2 - 6 = 0
    } else if (activeDataset === 'moons') {
      return { w: [0.8, -1], b: 1 }; // 近似边界
    } else {
      return { w: [1, 0], b: -4 }; // 垂直线无法完美分类
    }
  };

  const { w, b } = getDecisionBoundary();

  // 计算决策函数值
  const decisionFunction = (x1: number, x2: number) => {
    return w[0] * x1 + w[1] * x2 + b;
  };

  // 生成3D决策函数曲面数据
  const generate3DSurface = () => {
    const surface: { x: number; y: number; z: number }[] = [];
    for (let x = 0; x <= 8; x += 0.5) {
      for (let y = 0; y <= 8; y += 0.5) {
        const z = decisionFunction(x, y);
        surface.push({ x, y, z });
      }
    }
    return surface;
  };

  const surfaceData = useMemo(() => generate3DSurface(), [activeDataset]);

  // 3D投影
  const project3D = (x: number, y: number, z: number) => {
    const scale = 25;
    const zScale = 3;
    const angle = Math.PI / 6;
    const px = 150 + (x - y * Math.cos(angle)) * scale;
    const py = 200 - (z * zScale + y * Math.sin(angle) * scale);
    return { px, py };
  };

  // 支持向量（带圈的点）
  const getSupportVectors = () => {
    return currentData
      .map((point, idx) => {
        const f = decisionFunction(point.x[0], point.x[1]);
        const margin = Math.abs(f);
        return { ...point, idx, margin };
      })
      .filter((p) => p.margin < 1.5)
      .slice(0, 8);
  };

  const supportVectors = getSupportVectors();

  return (
    <div className="space-y-6">
      {/* 理论部分 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
        <h5 className="text-lg font-bold text-blue-900 mb-4">📐 线性核：最基本的核函数</h5>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-blue-900 mb-3">核函数定义（公式27）</div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-lg font-mono text-slate-900">
                K(x, q) = x · q = ⟨x, q⟩
              </div>
              <div className="text-sm text-slate-600 mt-2">
                线性核就是向量内积
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-700 space-y-1">
              <div>• x, q 是输入空间的向量</div>
              <div>• 线性核无需映射到高维空间</div>
              <div>• 决策边界为超平面</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-blue-900 mb-3">决策函数（公式28）</div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-base font-mono text-slate-900">
                f(x) = Σ λᵢy⁽ⁱ⁾x⁽ⁱ⁾ · x + b = 0
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-700 space-y-1">
              <div>• λᵢ：拉格朗日乘子（权重）</div>
              <div>• y⁽ⁱ⁾：样本标签 (+1 或 -1)</div>
              <div>• x⁽ⁱ⁾：支持向量（数据点）</div>
              <div>• b：偏置项</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-white rounded-lg p-4">
          <div className="font-semibold text-blue-900 mb-3">超平面叠加（公式29-30）</div>
          <div className="text-sm text-slate-700 space-y-2">
            <div>
              对于样本数据 (x⁽ⁱ⁾, y⁽ⁱ⁾)，观察（29）给定样本数据，优化得到的拉格朗日乘子 λᵢ 相当于权重。
            </div>
            <div className="bg-amber-50 rounded p-3 border border-amber-200">
              <div className="font-mono text-sm text-center text-slate-900">
                fᵢ(x) = λᵢy⁽ⁱ⁾x⁽ⁱ⁾ · x （公式29）
              </div>
              <div className="text-xs text-center text-slate-600 mt-2">
                每个支持向量对应一个超平面
              </div>
            </div>
            <div>
              因此，(28) 可以记做：<strong>f(x) = Σfᵢ(x) + b = 0</strong>（公式30）
            </div>
            <div className="text-amber-800 font-semibold">
              💡 关键洞察：线性核 SVM 决策边界由 n 个<strong>超平面叠加</strong>而成（如图9所示）
            </div>
          </div>
        </div>
      </div>

      {/* 超平面叠加可视化 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-lg font-bold text-slate-900">
            🎨 图9. 超平面叠加原理
          </h5>
          <button
            onClick={() => setShowHyperplanes(!showHyperplanes)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              showHyperplanes
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showHyperplanes ? '隐藏' : '显示'}个体超平面
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-6">
          <svg width="100%" height="200" viewBox="0 0 800 200">
            {/* n个超平面 */}
            {showHyperplanes && [0, 1, 2, 3, 4, 5].map((i) => {
              const offset = i * 120;
              const colors = ['#ef4444', '#f59e0b', '#84cc16', '#06b6d4', '#3b82f6', '#8b5cf6'];
              
              return (
                <g key={i}>
                  <motion.rect
                    x={offset + 20}
                    y="50"
                    width="80"
                    height="100"
                    fill={colors[i]}
                    opacity="0.3"
                    rx="8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 0.3, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  />
                  <text
                    x={offset + 60}
                    y="105"
                    fontSize="14"
                    fontWeight="bold"
                    fill={colors[i]}
                    textAnchor="middle"
                  >
                    f_{i + 1}(x)
                  </text>
                  
                  {i < 5 && (
                    <text x={offset + 105} y="105" fontSize="20" fill="#64748b">
                      +
                    </text>
                  )}
                </g>
              );
            })}

            {/* 等号和结果 */}
            {showHyperplanes && (
              <>
                <text x="730" y="105" fontSize="20" fill="#64748b">
                  =
                </text>
                <motion.rect
                  x="750"
                  y="50"
                  width="40"
                  height="100"
                  fill="#1e293b"
                  opacity="0.8"
                  rx="8"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8 }}
                />
                <text x="770" y="105" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">
                  f(x)
                </text>
              </>
            )}
          </svg>
          
          <div className="text-center text-sm text-slate-600 mt-2">
            n个超平面（由支持向量决定）叠加形成最终决策超平面
          </div>
        </div>
      </div>

      {/* 数据集选择 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-900 mb-4">
          🎯 决策边界：三种数据集上的线性核SVM
        </h5>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveDataset('linear')}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeDataset === 'linear'
                ? 'bg-blue-100 border-blue-500 shadow-lg'
                : 'bg-slate-50 border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold text-slate-900">线性可分数据</div>
            <div className="text-xs text-slate-600 mt-1">图10 • 完美分类</div>
          </button>

          <button
            onClick={() => setActiveDataset('moons')}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeDataset === 'moons'
                ? 'bg-green-100 border-green-500 shadow-lg'
                : 'bg-slate-50 border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-bold text-slate-900">月牙形数据</div>
            <div className="text-xs text-slate-600 mt-1">图11 • 线性核不适用</div>
          </button>

          <button
            onClick={() => setActiveDataset('circles')}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeDataset === 'circles'
                ? 'bg-purple-100 border-purple-500 shadow-lg'
                : 'bg-slate-50 border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold text-slate-900">环形数据</div>
            <div className="text-xs text-slate-600 mt-1">图12 • 线性核无效</div>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* (a) 2D决策边界 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              (a) 决策边界和支持向量
            </div>
            <svg width="100%" height="350" viewBox="0 0 350 350" className="bg-slate-50 rounded-lg">
              {/* 背景等高线 */}
              <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fee2e2" />
                  <stop offset="50%" stopColor="#fef3c7" />
                  <stop offset="100%" stopColor="#dbeafe" />
                </linearGradient>
              </defs>

              {/* 等高线（决策函数值） */}
              {[-3, -2, -1, 0, 1, 2, 3].map((level) => {
                const x1Start = 0;
                const x1End = 8;
                
                // 从 w[0]*x1 + w[1]*x2 + b = level 解出 x2
                const x2Start = w[1] !== 0 ? (level - w[0] * x1Start - b) / w[1] : 4;
                const x2End = w[1] !== 0 ? (level - w[0] * x1End - b) / w[1] : 4;

                const y1 = 325 - x2Start * 37.5;
                const y2 = 325 - x2End * 37.5;

                const color = level === 0 ? '#1e293b' : level > 0 ? '#ef4444' : '#3b82f6';
                const width = level === 0 ? 3 : 1;
                const opacity = level === 0 ? 1 : 0.3;

                return (
                  <line
                    key={level}
                    x1="25"
                    y1={Math.max(25, Math.min(325, y1))}
                    x2="325"
                    y2={Math.max(25, Math.min(325, y2))}
                    stroke={color}
                    strokeWidth={width}
                    opacity={opacity}
                    strokeDasharray={level === 0 ? '0' : '3,3'}
                  />
                );
              })}

              {/* 坐标轴 */}
              <line x1="25" y1="325" x2="325" y2="325" stroke="#94a3b8" strokeWidth="2" />
              <line x1="25" y1="25" x2="25" y2="325" stroke="#94a3b8" strokeWidth="2" />
              <text x="330" y="330" fontSize="12" fill="#64748b">x₁</text>
              <text x="20" y="20" fontSize="12" fill="#64748b">x₂</text>

              {/* 数据点 */}
              <AnimatePresence mode="wait">
                {currentData.map((point, idx) => {
                  const x = 25 + point.x[0] * 37.5;
                  const y = 325 - point.x[1] * 37.5;
                  const isSV = supportVectors.some((sv) => sv.idx === idx);

                  return (
                    <motion.g
                      key={`${activeDataset}-${idx}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ delay: idx * 0.01 }}
                    >
                      {/* 支持向量标记 */}
                      {isSV && (
                        <circle
                          cx={x}
                          cy={y}
                          r="12"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="3"
                        />
                      )}
                      
                      {/* 数据点 */}
                      <circle
                        cx={x}
                        cy={y}
                        r="5"
                        fill={point.y === 1 ? '#ef4444' : '#3b82f6'}
                        stroke="white"
                        strokeWidth="1.5"
                      />
                    </motion.g>
                  );
                })}
              </AnimatePresence>

              {/* 图例 */}
              <g transform="translate(250, 30)">
                <circle cx="0" cy="0" r="5" fill="#ef4444" stroke="white" strokeWidth="1.5" />
                <text x="10" y="4" fontSize="10" fill="#64748b">+1</text>
                <circle cx="0" cy="20" r="5" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
                <text x="10" y="24" fontSize="10" fill="#64748b">-1</text>
                <circle cx="0" cy="40" r="12" fill="none" stroke="#fbbf24" strokeWidth="3" />
                <circle cx="0" cy="40" r="5" fill="#64748b" />
                <text x="10" y="44" fontSize="10" fill="#64748b">SV</text>
              </g>
            </svg>

            <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded p-3">
              <div className="font-semibold mb-1">图示说明：</div>
              <div>• <strong>实线</strong>：决策边界 f(x)=0</div>
              <div>• <strong>虚线</strong>：等高线（决策函数值）</div>
              <div>• <strong>金色圈</strong>：支持向量（影响决策边界的点）</div>
              <div>• 红色=+1类，蓝色=-1类</div>
            </div>
          </div>

          {/* (b) 3D决策函数曲面 */}
          <div>
            <div className="font-semibold text-slate-700 mb-3 text-center">
              (b) 决策函数曲面 f(x)
            </div>
            <svg width="100%" height="350" viewBox="0 0 350 350" className="bg-slate-50 rounded-lg">
              {/* 3D曲面（简化为网格） */}
              {surfaceData
                .filter((_, i) => i % 3 === 0)
                .map((point, i) => {
                  const { px, py } = project3D(point.x, point.y, point.z);
                  const color = point.z > 0 ? '#ef4444' : '#3b82f6';
                  const opacity = 0.1 + Math.min(Math.abs(point.z) / 10, 0.6);

                  if (px < 0 || px > 350 || py < 0 || py > 350) return null;

                  return (
                    <motion.circle
                      key={i}
                      cx={px}
                      cy={py}
                      r="2"
                      fill={color}
                      opacity={opacity}
                      initial={{ opacity: 0 }}
                      animate={{ opacity }}
                      transition={{ delay: i * 0.002 }}
                    />
                  );
                })}

              {/* 决策平面 f(x)=0 */}
              <motion.line
                x1="50"
                y1="180"
                x2="280"
                y2="220"
                stroke="#1e293b"
                strokeWidth="4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />

              {/* 坐标轴标注 */}
              <text x="290" y="230" fontSize="12" fill="#64748b">x₁</text>
              <text x="40" y="180" fontSize="12" fill="#64748b">x₂</text>
              <text x="150" y="80" fontSize="12" fill="#64748b">f(x)</text>

              {/* 分类区域标注 */}
              <text x="80" y="130" fontSize="14" fill="#ef4444" fontWeight="bold">
                f(x) &gt; 0
              </text>
              <text x="80" y="145" fontSize="11" fill="#ef4444">
                预测为 +1
              </text>
              
              <text x="220" y="260" fontSize="14" fill="#3b82f6" fontWeight="bold">
                f(x) &lt; 0
              </text>
              <text x="220" y="275" fontSize="11" fill="#3b82f6">
                预测为 -1
              </text>
            </svg>

            <div className="mt-3 text-xs text-slate-600 bg-slate-50 rounded p-3">
              <div className="font-semibold mb-1">3D曲面解释：</div>
              <div>• 高度 = 决策函数值 f(x)</div>
              <div>• 黑色线：决策平面 f(x)=0</div>
              <div>• 红色区域：f(x)&gt;0，预测为+1类</div>
              <div>• 蓝色区域：f(x)&lt;0，预测为-1类</div>
            </div>
          </div>
        </div>
      </div>

      {/* 结论 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">
          📝 线性核适用性分析
        </h5>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <div className={`bg-white rounded-lg p-3 ${activeDataset === 'linear' ? 'ring-2 ring-blue-400' : ''}`}>
            <div className="font-semibold text-green-900 mb-2">✅ 图10：线性可分数据</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 决策边界为<strong>直线</strong></div>
              <div>• 完美分类，无错误</div>
              <div>• <strong>线性核最适合</strong></div>
            </div>
          </div>

          <div className={`bg-white rounded-lg p-3 ${activeDataset === 'moons' ? 'ring-2 ring-green-400' : ''}`}>
            <div className="font-semibold text-amber-900 mb-2">⚠️ 图11：月牙形数据</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 线性边界无法完美分类</div>
              <div>• 存在较多误分类</div>
              <div>• 需要<strong>非线性核</strong></div>
            </div>
          </div>

          <div className={`bg-white rounded-lg p-3 ${activeDataset === 'circles' ? 'ring-2 ring-purple-400' : ''}`}>
            <div className="font-semibold text-red-900 mb-2">❌ 图12：环形数据</div>
            <div className="text-slate-700 space-y-1 text-xs">
              <div>• 线性核显力不从心</div>
              <div>• 无法捕捉环形结构</div>
              <div>• 必须用<strong>RBF核</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
