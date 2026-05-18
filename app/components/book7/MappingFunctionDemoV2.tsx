'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MappingFunctionDemoV2() {
  const [selectedExample, setSelectedExample] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mappedPoints, setMappedPoints] = useState<number[]>([]);

  const examples = [
    {
      id: 0,
      title: '映射原理（图1）',
      description: '理解升维映射的核心概念',
      formula: 'x → φ(x)',
      isConceptual: true,
    },
    {
      id: 1,
      title: '例1：二次函数映射（图2）',
      description: '单特征数据，左右4点、中间9点线性不可分',
      formula: 'φ(x₁) = [x₁, x₁²]ᵀ',
      originalData: [
        { x: -4, label: 0 },
        { x: -3, label: 0 },
        { x: -2, label: 0 },
        { x: -1, label: 0 },
        { x: -0.5, label: 1 },
        { x: 0, label: 1 },
        { x: 0.5, label: 1 },
        { x: 1, label: 1 },
        { x: 1.5, label: 1 },
        { x: 2, label: 1 },
        { x: 2.5, label: 1 },
        { x: 3, label: 1 },
        { x: 3.5, label: 1 },
        { x: 4, label: 0 },
        { x: 4.5, label: 0 },
        { x: 5, label: 0 },
      ],
      mapFunction: (x: number) => ({ x1: x, x2: x * x }),
    },
    {
      id: 2,
      title: '例2：正弦函数映射（图3）',
      description: '标签交替出现，采用sin函数映射',
      formula: 'φ(x₁) = [x₁, sin(x₁)]ᵀ',
      originalData: [
        { x: -3, label: 0 },
        { x: -2.5, label: 1 },
        { x: -2, label: 0 },
        { x: -1.5, label: 1 },
        { x: -1, label: 0 },
        { x: -0.5, label: 1 },
        { x: 0, label: 0 },
        { x: 0.5, label: 1 },
        { x: 1, label: 0 },
        { x: 1.5, label: 1 },
        { x: 2, label: 0 },
        { x: 2.5, label: 1 },
        { x: 3, label: 0 },
      ],
      mapFunction: (x: number) => ({ x1: x, x2: Math.sin(x * 1.5) }),
    },
    {
      id: 3,
      title: '例3：XOR映射（图4-5）',
      description: '2特征数据，XOR函数映射到3D空间',
      formula: 'φ([x₁, x₂]ᵀ) = [x₁, x₂, XOR(x₁, x₂)]ᵀ',
      originalData: [
        { x: 0, y: 0, label: 0 },
        { x: 0, y: 1, label: 1 },
        { x: 1, y: 0, label: 1 },
        { x: 1, y: 1, label: 0 },
      ],
      mapFunction: (x: number, y: number) => ({
        x1: x,
        x2: y,
        x3: (x > 0.5 ? 1 : 0) ^ (y > 0.5 ? 1 : 0),
      }),
      showTruthTable: true,
    },
    {
      id: 4,
      title: '例4：环形数据映射（图6）',
      description: '环形分布线性不可分，映射到3D后可分',
      formula: 'φ([x₁, x₂]ᵀ) = [x₁², x₂², √2x₁x₂]ᵀ',
      originalData: Array.from({ length: 60 }, (_, i) => {
        const angle = (i / 60) * 2 * Math.PI;
        const radius = i < 30 ? 1.5 : 2.5;
        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          label: i < 30 ? 0 : 1,
        };
      }),
      mapFunction: (x: number, y: number) => ({
        x1: x * x,
        x2: y * y,
        x3: Math.sqrt(2) * x * y,
      }),
    },
  ];

  const current = examples[selectedExample];

  // 动画控制
  useEffect(() => {
    if (isAnimating && current.originalData) {
      setMappedPoints([]);
      const totalPoints = current.originalData.length;
      let currentPoint = 0;

      const interval = setInterval(() => {
        if (currentPoint < totalPoints) {
          setMappedPoints(prev => [...prev, currentPoint]);
          currentPoint++;
        } else {
          setIsAnimating(false);
          clearInterval(interval);
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isAnimating, current]);

  return (
    <div className="space-y-6">
      {/* 示例选择器 */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🎯 映射函数示例选择</h5>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {examples.map((ex) => (
            <button
              key={ex.id}
              onClick={() => {
                setSelectedExample(ex.id);
                setIsAnimating(false);
                setMappedPoints([]);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedExample === ex.id
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-white text-purple-600 hover:bg-purple-50'
              }`}
            >
              {ex.id === 0 ? '概念图' : `例${ex.id}`}
            </button>
          ))}
        </div>
      </div>

      {/* 当前示例详情 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedExample}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-white rounded-xl p-6 border-2 border-slate-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h5 className="text-lg font-bold text-slate-900">{current.title}</h5>
              <p className="text-sm text-slate-600 mt-1">{current.description}</p>
            </div>
          </div>

          {current.formula && (
            <div className="bg-indigo-50 rounded-lg p-4 mb-4">
              <div className="font-semibold text-indigo-900 mb-2">映射函数</div>
              <div className="font-mono text-sm text-indigo-800">{current.formula}</div>
            </div>
          )}

          {/* 可视化区域 */}
          {current.isConceptual ? (
            renderConceptualVisualization()
          ) : (
            <div className="space-y-4">
              {/* 动画控制 */}
              {current.originalData && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsAnimating(true);
                      setMappedPoints([]);
                    }}
                    disabled={isAnimating}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg disabled:opacity-50 hover:bg-purple-700 transition-all font-semibold"
                  >
                    {isAnimating ? '映射中...' : '▶ 播放映射动画'}
                  </button>
                  <button
                    onClick={() => {
                      setIsAnimating(false);
                      setMappedPoints(current.originalData!.map((_, i) => i));
                    }}
                    className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all"
                  >
                    显示全部
                  </button>
                  <button
                    onClick={() => {
                      setIsAnimating(false);
                      setMappedPoints([]);
                    }}
                    className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all"
                  >
                    重置
                  </button>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                {/* 原始数据空间 */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="font-semibold text-slate-900 mb-3 text-center">
                    Original data（原始数据）
                  </div>
                  {renderOriginalSpace(current, mappedPoints)}
                </div>

                {/* 映射后数据空间 */}
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="font-semibold text-slate-900 mb-3 text-center flex items-center justify-center gap-2">
                    Mapped data（映射后数据）
                    {mappedPoints.length === current.originalData?.length && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-2xl"
                      >
                        ✂️
                      </motion.span>
                    )}
                  </div>
                  {renderMappedSpace(current, mappedPoints)}
                </div>
              </div>

              {/* XOR真值表 */}
              {current.showTruthTable && renderXORTruthTable()}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 核心洞察 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">💡 映射函数的作用</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">升维转换</div>
            <div className="text-slate-700">
              将低维空间中线性不可分的数据映射到高维空间，使其变得线性可分（看到✂️剪刀标识）
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">核技巧优势</div>
            <div className="text-slate-700">
              无需显式计算高维映射φ(x)，只需计算核函数K(x,q) = ⟨φ(x), φ(q)⟩
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">降维 vs 升维</div>
            <div className="text-slate-700">
              本书前文一再提及降维，核技巧则采用升维解决分类问题，听起来不可思议但非常有效
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function renderConceptualVisualization() {
    return (
      <svg width="100%" height="300" viewBox="0 0 800 300" className="bg-white rounded-lg">
        {/* Original data */}
        <g>
          <rect x="50" y="80" width="180" height="140" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" rx="8" />
          <circle cx="100" cy="120" r="4" fill="#ef4444" />
          <circle cx="120" cy="140" r="4" fill="#ef4444" />
          <circle cx="140" cy="130" r="4" fill="#3b82f6" />
          <circle cx="160" cy="160" r="4" fill="#3b82f6" />
          <circle cx="180" cy="150" r="4" fill="#3b82f6" />
          <text x="140" y="240" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Original data
          </text>
          <text x="140" y="260" fontSize="12" fill="#64748b" textAnchor="middle">
            原始数据（线性不可分）
          </text>
        </g>

        {/* φ() arrow */}
        <defs>
          <marker id="arrowhead-green" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
          </marker>
        </defs>
        <line x1="240" y1="150" x2="320" y2="150" stroke="#10b981" strokeWidth="4" markerEnd="url(#arrowhead-green)" />
        <text x="280" y="135" fontSize="18" fill="#10b981" textAnchor="middle" fontWeight="bold">φ()</text>
        <text x="280" y="175" fontSize="12" fill="#10b981" textAnchor="middle">映射函数</text>

        {/* Mapped data */}
        <g>
          <rect x="340" y="50" width="200" height="200" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" rx="8" />
          <circle cx="380" cy="90" r="4" fill="#ef4444" />
          <circle cx="410" cy="110" r="4" fill="#ef4444" />
          <circle cx="440" cy="180" r="4" fill="#3b82f6" />
          <circle cx="470" cy="200" r="4" fill="#3b82f6" />
          <circle cx="500" cy="190" r="4" fill="#3b82f6" />
          {/* 决策边界 */}
          <line x1="370" y1="140" x2="520" y2="170" stroke="#10b981" strokeWidth="3" strokeDasharray="5,5" />
          <text x="440" y="270" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Mapped data
          </text>
          <text x="440" y="290" fontSize="12" fill="#64748b" textAnchor="middle">
            映射后数据（线性可分）
          </text>
        </g>

        {/* 剪刀图标 */}
        <text x="560" y="160" fontSize="40">✂️</text>
        <text x="610" y="155" fontSize="14" fill="#10b981" fontWeight="bold">线性可分！</text>
        <text x="610" y="175" fontSize="11" fill="#64748b">可用直线/平面分离</text>

        {/* 说明文字 */}
        <text x="400" y="30" fontSize="16" fill="#64748b" textAnchor="middle" fontWeight="bold">
          图1. 映射原理示意图
        </text>
      </svg>
    );
  }

  function renderOriginalSpace(example: typeof examples[0], animated: number[]) {
    if (example.id === 1 || example.id === 2) {
      // 1D数据
      return (
        <svg width="100%" height="200" viewBox="0 0 400 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="380" y2="100" stroke="#cbd5e1" strokeWidth="2" />
          {example.originalData?.map((point: any, i) => {
            const x = 200 + point.x * 35;
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={100}
                r="6"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: isVisible ? 1 : 0,
                  opacity: isVisible ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
            );
          })}
          <text x="200" y="30" fontSize="12" fill="#64748b" textAnchor="middle">
            x₁轴（1维空间）
          </text>
          <text x="200" y="180" fontSize="11" fill="#f59e0b" textAnchor="middle" fontWeight="bold">
            {animated.length === 0 && '点击"播放映射动画"查看映射过程'}
            {animated.length > 0 && animated.length < (example.originalData?.length || 0) && `映射中... ${animated.length}/${example.originalData?.length}`}
            {animated.length === example.originalData?.length && '✓ 所有点已映射'}
          </text>
        </svg>
      );
    } else if (example.id === 3) {
      // XOR 2D数据
      return (
        <svg width="100%" height="250" viewBox="0 0 200 250" className="bg-white rounded">
          <line x1="20" y1="120" x2="180" y2="120" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="40" x2="100" y2="200" stroke="#cbd5e1" strokeWidth="1" />
          {example.originalData?.map((point: any, i) => {
            const x = 60 + point.x * 80;
            const y = 160 - point.y * 80;
            const isVisible = animated.includes(i);
            return (
              <motion.g key={i}>
                <motion.circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                  stroke="white"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: isVisible ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                <text x={x} y={y + 5} fontSize="10" fill="white" textAnchor="middle" fontWeight="bold">
                  ({point.x},{point.y})
                </text>
              </motion.g>
            );
          })}
          <text x="100" y="25" fontSize="12" fill="#64748b" textAnchor="middle">
            2D空间（XOR不可分）
          </text>
          <text x="100" y="230" fontSize="10" fill="#64748b" textAnchor="middle">
            红蓝交叉分布，无法用直线分离
          </text>
        </svg>
      );
    } else {
      // 环形数据
      return (
        <svg width="100%" height="250" viewBox="0 0 200 250" className="bg-white rounded">
          <line x1="20" y1="125" x2="180" y2="125" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="25" x2="100" y2="225" stroke="#cbd5e1" strokeWidth="1" />
          {example.originalData?.map((point: any, i) => {
            const x = 100 + point.x * 25;
            const y = 125 - point.y * 25;
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={point.label === 0 ? '#ef4444' : '#3b82f6'}
                stroke="white"
                strokeWidth="1"
                initial={{ scale: 0 }}
                animate={{ scale: isVisible ? 1 : 0 }}
                transition={{ duration: 0.1 }}
              />
            );
          })}
          <text x="100" y="20" fontSize="11" fill="#64748b" textAnchor="middle">
            环形数据（2D）
          </text>
        </svg>
      );
    }
  }

  function renderMappedSpace(example: typeof examples[0], animated: number[]) {
    if (example.id === 1) {
      // 二次函数映射
      const mapped = example.originalData?.map((p: any) => example.mapFunction!(p.x)) || [];
      return (
        <svg width="100%" height="250" viewBox="0 0 400 250" className="bg-white rounded">
          <line x1="20" y1="125" x2="380" y2="125" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="230" stroke="#cbd5e1" strokeWidth="1" />
          
          {/* 决策边界（水平线） */}
          {animated.length === example.originalData?.length && (
            <motion.line
              x1="50"
              y1="125"
              x2="350"
              y2="125"
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          )}

          {mapped.map((point, i) => {
            const x = 200 + point.x1 * 35;
            const y = 200 - point.x2 * 1.2;
            const label = example.originalData![i].label;
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="6"
                fill={label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: isVisible ? 1 : 0,
                  opacity: isVisible ? 1 : 0,
                }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              />
            );
          })}
          <text x="200" y="20" fontSize="11" fill="#64748b" textAnchor="middle">
            2D空间 [x₁, x₁²]
          </text>
          {animated.length === example.originalData?.length && (
            <motion.text
              x="200"
              y="245"
              fontSize="12"
              fill="#10b981"
              textAnchor="middle"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              ✓ 绿色虚线可分离两类点
            </motion.text>
          )}
        </svg>
      );
    } else if (example.id === 2) {
      // 正弦映射
      const mapped = example.originalData?.map((p: any) => example.mapFunction!(p.x)) || [];
      return (
        <svg width="100%" height="250" viewBox="0 0 400 250" className="bg-white rounded">
          <line x1="20" y1="125" x2="380" y2="125" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="230" stroke="#cbd5e1" strokeWidth="1" />

          {/* 决策边界 */}
          {animated.length === example.originalData?.length && (
            <motion.line
              x1="50"
              y1="125"
              x2="350"
              y2="125"
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          )}

          {mapped.map((point, i) => {
            const x = 200 + point.x1 * 50;
            const y = 125 - point.x2 * 80;
            const label = example.originalData![i].label;
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="6"
                fill={label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: isVisible ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            );
          })}
          <text x="200" y="20" fontSize="11" fill="#64748b" textAnchor="middle">
            2D空间 [x₁, sin(x₁)]
          </text>
        </svg>
      );
    } else if (example.id === 3) {
      // XOR 3D投影
      return (
        <svg width="100%" height="250" viewBox="0 0 200 250" className="bg-white rounded">
          <line x1="20" y1="120" x2="180" y2="120" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="40" x2="100" y2="200" stroke="#cbd5e1" strokeWidth="1" />

          {/* 决策边界（水平线） */}
          {animated.length === example.originalData?.length && (
            <motion.line
              x1="40"
              y1="120"
              x2="160"
              y2="120"
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
          )}

          {example.originalData?.map((point: any, i) => {
            const mapped = example.mapFunction!(point.x, point.y);
            const x = 60 + mapped.x1 * 80;
            const y = 160 - (mapped.x2 * 40 + (mapped.x3 || 0) * 40);
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="12"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: isVisible ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            );
          })}
          <text x="100" y="25" fontSize="11" fill="#64748b" textAnchor="middle">
            3D空间（投影视图）
          </text>
          {animated.length === example.originalData?.length && (
            <motion.text
              x="100"
              y="235"
              fontSize="11"
              fill="#10b981"
              textAnchor="middle"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              ✓ 水平线可分离
            </motion.text>
          )}
        </svg>
      );
    } else {
      // 环形数据3D
      return (
        <svg width="100%" height="250" viewBox="0 0 200 250" className="bg-white rounded">
          {/* 决策边界（竖直线） */}
          {animated.length === example.originalData?.length && (
            <motion.line
              x1="100"
              y1="40"
              x2="100"
              y2="210"
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          )}

          {example.originalData?.map((point: any, i) => {
            const mapped = example.mapFunction!(point.x, point.y);
            const x = 100 + mapped.x1 * 15;
            const y = 125 - mapped.x2 * 15;
            const isVisible = animated.includes(i);
            return (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={point.label === 0 ? '#ef4444' : '#3b82f6'}
                stroke="white"
                strokeWidth="1"
                initial={{ scale: 0 }}
                animate={{ scale: isVisible ? 1 : 0 }}
                transition={{ duration: 0.1 }}
              />
            );
          })}
          <text x="100" y="25" fontSize="11" fill="#64748b" textAnchor="middle">
            3D空间（线性可分）
          </text>
          {animated.length === example.originalData?.length && (
            <motion.text
              x="100"
              y="240"
              fontSize="11"
              fill="#10b981"
              textAnchor="middle"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              ✓ 竖直线可分离
            </motion.text>
          )}
        </svg>
      );
    }
  }

  function renderXORTruthTable() {
    return (
      <div className="mt-6 bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
        <h5 className="text-md font-bold text-blue-900 mb-3 text-center">图5. XOR逻辑异或真值表</h5>
        <div className="flex justify-center">
          <table className="border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-blue-100">
                <th className="border border-blue-300 px-6 py-3 text-blue-900">A</th>
                <th className="border border-blue-300 px-6 py-3 text-blue-900">B</th>
                <th className="border border-blue-300 px-6 py-3 text-blue-900">XOR(A, B)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { a: 0, b: 0, result: 0, color: '#3b82f6' },
                { a: 0, b: 1, result: 1, color: '#ef4444' },
                { a: 1, b: 0, result: 1, color: '#ef4444' },
                { a: 1, b: 1, result: 0, color: '#3b82f6' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-blue-50">
                  <td className="border border-blue-200 px-6 py-3 text-center text-slate-700">{row.a}</td>
                  <td className="border border-blue-200 px-6 py-3 text-center text-slate-700">{row.b}</td>
                  <td
                    className="border border-blue-200 px-6 py-3 text-center font-bold"
                    style={{ color: row.color }}
                  >
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-center text-sm text-blue-700 mt-3">
          XOR(0,0)=0, XOR(0,1)=1, XOR(1,0)=1, XOR(1,1)=0
        </div>
      </div>
    );
  }
}
