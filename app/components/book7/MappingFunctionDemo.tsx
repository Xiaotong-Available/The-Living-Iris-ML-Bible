'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MappingFunctionDemo() {
  const [selectedExample, setSelectedExample] = useState(0);

  const examples = [
    {
      id: 0,
      title: '例1：二次函数映射',
      description: '单特征数据，通过二次函数映射到2D空间',
      formula: 'φ(x₁) = [x₁, x₁²]ᵀ',
      figNum: '(图2)',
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
        { x: 3, label: 0 },
        { x: 3.5, label: 0 },
        { x: 4, label: 0 },
      ],
      mapFunction: (x: number, y?: number) => ({ x1: x, x2: x * x }),
    },
    {
      id: 1,
      title: '例2：正弦函数映射',
      description: '交替标签数据，通过sin函数映射到2D空间',
      formula: 'φ(x₁) = [x₁, sin(x₁)]ᵀ',
      figNum: '(图3)',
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
      mapFunction: (x: number, y?: number) => ({ x1: x, x2: Math.sin(x * 1.5) }),
    },
    {
      id: 2,
      title: '例3：XOR映射',
      description: '2特征数据，通过XOR函数映射',
      formula: 'φ([x₁, x₂]ᵀ) = [x₁, x₂, XOR(x₁, x₂)]ᵀ',
      figNum: '(图4)',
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
    },
    {
      id: 3,
      title: '例4：环形数据映射',
      description: '环形分布数据映射到3D空间',
      formula: 'φ([x₁, x₂]ᵀ) = [x₁², x₂², √2x₁x₂]ᵀ',
      figNum: '(图6)',
      originalData: Array.from({ length: 40 }, (_, i) => {
        const angle = (i / 40) * 2 * Math.PI;
        const radius = i < 20 ? 1 : 2;
        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          label: i < 20 ? 0 : 1,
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

  return (
    <div className="space-y-6">
      {/* 示例选择器 */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🎯 映射函数示例选择</h5>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {examples.map((ex) => (
            <button
              key={ex.id}
              onClick={() => setSelectedExample(ex.id)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                selectedExample === ex.id
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-white text-purple-600 hover:bg-purple-50'
              }`}
            >
              例{ex.id + 1}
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
            <span className="text-xs font-mono text-slate-500">{current.figNum}</span>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 mb-4">
            <div className="font-semibold text-indigo-900 mb-2">映射函数</div>
            <div className="font-mono text-sm text-indigo-800">{current.formula}</div>
          </div>

          {/* 可视化区域 */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* 原始数据 */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-semibold text-slate-900 mb-3 text-center">
                原始数据空间
              </div>
              {renderOriginalSpace(current)}
            </div>

            {/* 映射后数据 */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-semibold text-slate-900 mb-3 text-center">
                映射后特征空间
              </div>
              {renderMappedSpace(current)}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 核心洞察 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border-2 border-amber-200">
        <h5 className="text-md font-bold text-amber-900 mb-3">💡 映射函数的作用</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">升维转换</div>
            <div className="text-slate-700">
              将低维空间中线性不可分的数据映射到高维空间，使其变得线性可分
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">核技巧优势</div>
            <div className="text-slate-700">
              无需显式计算高维映射φ(x)，只需计算核函数K(x,q) = ⟨φ(x), φ(q)⟩
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-amber-900 mb-1">映射多样性</div>
            <div className="text-slate-700">
              不同映射函数φ()可以构造不同的特征空间，适应不同的分类问题
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function renderOriginalSpace(example: typeof examples[0]) {
    if (example.id < 2) {
      // 1D数据
      return (
        <svg width="100%" height="150" viewBox="0 0 400 150" className="bg-white rounded">
          <line x1="20" y1="75" x2="380" y2="75" stroke="#cbd5e1" strokeWidth="2" />
          {example.originalData.map((point, i) => {
            const x = 200 + point.x * 40;
            return (
              <circle
                key={i}
                cx={x}
                cy={75}
                r="6"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          <text x="200" y="20" fontSize="12" fill="#64748b" textAnchor="middle">
            x₁轴（1维）
          </text>
        </svg>
      );
    } else if (example.id === 2) {
      // 2D XOR数据
      return (
        <svg width="100%" height="200" viewBox="0 0 200 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="180" y2="100" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="#cbd5e1" strokeWidth="1" />
          {example.originalData.map((point: any, i) => {
            const x = 60 + point.x * 80;
            const y = 140 - point.y * 80;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="12"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          <text x="100" y="15" fontSize="11" fill="#64748b" textAnchor="middle">
            2D空间
          </text>
        </svg>
      );
    } else {
      // 环形数据
      return (
        <svg width="100%" height="200" viewBox="0 0 200 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="180" y2="100" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="#cbd5e1" strokeWidth="1" />
          {example.originalData.map((point: any, i) => {
            const x = 100 + point.x * 30;
            const y = 100 - point.y * 30;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="1"
              />
            );
          })}
          <text x="100" y="15" fontSize="11" fill="#64748b" textAnchor="middle">
            环形数据（2D）
          </text>
        </svg>
      );
    }
  }

  function renderMappedSpace(example: typeof examples[0]) {
    if (example.id === 0) {
      // 二次函数映射
      const mapped = example.originalData.map((p) => example.mapFunction(p.x));
      return (
        <svg width="100%" height="200" viewBox="0 0 300 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="280" y2="100" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="150" y1="20" x2="150" y2="180" stroke="#cbd5e1" strokeWidth="1" />
          {mapped.map((point, i) => {
            const x = 150 + point.x1 * 30;
            const y = 160 - point.x2 * 8;
            const label = example.originalData[i].label;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="5"
                fill={label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          <text x="150" y="15" fontSize="11" fill="#64748b" textAnchor="middle">
            2D空间 [x₁, x₁²]
          </text>
          <line
            x1="50"
            y1="100"
            x2="250"
            y2="100"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <text x="150" y="110" fontSize="10" fill="#10b981" textAnchor="middle">
            决策边界
          </text>
        </svg>
      );
    } else if (example.id === 1) {
      // 正弦映射
      const mapped = example.originalData.map((p) => example.mapFunction(p.x));
      return (
        <svg width="100%" height="200" viewBox="0 0 300 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="280" y2="100" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="150" y1="20" x2="150" y2="180" stroke="#cbd5e1" strokeWidth="1" />
          {mapped.map((point, i) => {
            const x = 150 + point.x1 * 40;
            const y = 100 - point.x2 * 60;
            const label = example.originalData[i].label;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="5"
                fill={label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          <text x="150" y="15" fontSize="11" fill="#64748b" textAnchor="middle">
            2D空间 [x₁, sin(x₁)]
          </text>
        </svg>
      );
    } else if (example.id === 2) {
      // XOR 3D映射（投影到2D显示）
      return (
        <svg width="100%" height="200" viewBox="0 0 200 200" className="bg-white rounded">
          <line x1="20" y1="100" x2="180" y2="100" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="#cbd5e1" strokeWidth="1" />
          {example.originalData.map((point: any, i) => {
            const mapped = example.mapFunction(point.x, point.y);
            const x = 60 + mapped.x1 * 80;
            const y = 140 - (mapped.x2 * 40 + (mapped.x3 || 0) * 40);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="12"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          <line
            x1="20"
            y1="100"
            x2="180"
            y2="100"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <text x="100" y="15" fontSize="10" fill="#64748b" textAnchor="middle">
            3D空间（投影）
          </text>
        </svg>
      );
    } else {
      // 环形数据3D映射
      return (
        <svg width="100%" height="200" viewBox="0 0 200 200" className="bg-white rounded">
          {example.originalData.map((point: any, i) => {
            const mapped = example.mapFunction(point.x, point.y);
            const x = 100 + mapped.x1 * 15;
            const y = 100 - mapped.x2 * 15;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill={point.label === 0 ? '#3b82f6' : '#ef4444'}
                stroke="white"
                strokeWidth="1"
              />
            );
          })}
          <line
            x1="100"
            y1="20"
            x2="100"
            y2="180"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <text x="100" y="15" fontSize="10" fill="#64748b" textAnchor="middle">
            3D空间（线性可分）
          </text>
        </svg>
      );
    }
  }
}
