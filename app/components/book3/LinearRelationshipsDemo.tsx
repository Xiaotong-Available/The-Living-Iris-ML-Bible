'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type RelationType = 'orthogonal' | 'parallel' | 'horizontal' | 'vertical';

const LinearRelationshipsDemo = () => {
  const [relationType, setRelationType] = useState<RelationType>('orthogonal');
  const [showInfo, setShowInfo] = useState(true);

  const xArray = Array.from({ length: 100 }, (_, i) => -8 + (16 * i) / 99);

  const getLines = () => {
    switch (relationType) {
      case 'orthogonal':
        return {
          line1: { m: 0.5, b: 2, color: '#3b82f6', label: 'y = 0.5x + 2' },
          line2: { m: -2, b: -1, color: '#22c55e', label: 'y = -2x - 1' },
          description: '两条直线正交（垂直），斜率乘积 = -1',
          formula: 'k₁ × k₂ = 0.5 × (-2) = -1'
        };
      case 'parallel':
        return {
          line1: { m: 0.5, b: 2, color: '#3b82f6', label: 'y = 0.5x + 2' },
          line2: { m: 0.5, b: -4, color: '#22c55e', label: 'y = 0.5x - 4' },
          description: '两条直线平行，斜率相同',
          formula: 'k₁ = k₂ = 0.5'
        };
      case 'horizontal':
        return {
          line1: { m: 0, b: 2, color: '#3b82f6', label: 'y = 2' },
          line2: { m: 0, b: -4, color: '#22c55e', label: 'y = -4' },
          description: '两条水平线，平行于x轴',
          formula: 'k = 0，与x轴平行'
        };
      case 'vertical':
        return {
          vertical1: 2,
          vertical2: -4,
          color1: '#3b82f6',
          color2: '#22c55e',
          label1: 'x = 2',
          label2: 'x = -4',
          description: '两条垂直线，平行于y轴',
          formula: 'k = ∞（斜率不存在），与y轴平行'
        };
    }
  };

  const lineData = getLines();

  // SVG参数
  const width = 500;
  const height = 500;
  const padding = 40;
  const scale = (width - 2 * padding) / 16;

  const toSvgX = (x: number) => padding + (x + 8) * scale;
  const toSvgY = (y: number) => height - padding - (y + 8) * scale;

  const getY = (x: number, m: number, b: number) => {
    const y = m * x + b;
    return y >= -8 && y <= 8 ? y : null;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          平面直线关系
        </h3>
        <p className="text-slate-600">
          探索直线之间的几何关系：正交、平行、水平和垂直
        </p>
      </div>

      {/* 类型选择 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => setRelationType('orthogonal')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            relationType === 'orthogonal'
              ? 'bg-purple-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          正交线 ⊥
        </button>
        <button
          onClick={() => setRelationType('parallel')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            relationType === 'parallel'
              ? 'bg-blue-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          平行线 ∥
        </button>
        <button
          onClick={() => setRelationType('horizontal')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            relationType === 'horizontal'
              ? 'bg-green-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          水平线 —
        </button>
        <button
          onClick={() => setRelationType('vertical')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            relationType === 'vertical'
              ? 'bg-orange-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          垂直线 |
        </button>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="ml-auto px-4 py-2 bg-slate-600 text-white rounded-lg"
        >
          {showInfo ? '隐藏信息' : '显示信息'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 图形显示 */}
        <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
          <svg width={width} height={height} className="border border-slate-200 rounded">
            {/* 网格 */}
            {Array.from({ length: 17 }, (_, i) => i - 8).map(val => (
              <g key={`grid-${val}`}>
                <line
                  x1={toSvgX(val)}
                  y1={padding}
                  x2={toSvgX(val)}
                  y2={height - padding}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <line
                  x1={padding}
                  y1={toSvgY(val)}
                  x2={width - padding}
                  y2={toSvgY(val)}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              </g>
            ))}

            {/* 坐标轴 */}
            <line
              x1={toSvgX(0)}
              y1={padding}
              x2={toSvgX(0)}
              y2={height - padding}
              stroke="#1e293b"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={toSvgY(0)}
              x2={width - padding}
              y2={toSvgY(0)}
              stroke="#1e293b"
              strokeWidth="2"
            />

            {/* 绘制直线 */}
            {relationType !== 'vertical' && 'line1' in lineData && 'line2' in lineData && (
              <>
                <motion.path
                  d={`M ${xArray.map(x => {
                    const y = getY(x, lineData.line1.m, lineData.line1.b);
                    return y !== null ? `${toSvgX(x)},${toSvgY(y)}` : null;
                  }).filter(p => p).join(' L ')}`}
                  stroke={lineData.line1.color}
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1 }}
                />
                <motion.path
                  d={`M ${xArray.map(x => {
                    const y = getY(x, lineData.line2.m, lineData.line2.b);
                    return y !== null ? `${toSvgX(x)},${toSvgY(y)}` : null;
                  }).filter(p => p).join(' L ')}`}
                  stroke={lineData.line2.color}
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </>
            )}

            {relationType === 'vertical' && 'vertical1' in lineData && 'vertical2' in lineData && (
              <>
                <motion.line
                  x1={toSvgX(lineData.vertical1)}
                  y1={padding}
                  x2={toSvgX(lineData.vertical1)}
                  y2={height - padding}
                  stroke={lineData.color1}
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1 }}
                />
                <motion.line
                  x1={toSvgX(lineData.vertical2)}
                  y1={padding}
                  x2={toSvgX(lineData.vertical2)}
                  y2={height - padding}
                  stroke={lineData.color2}
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </>
            )}

            {/* 轴标签 */}
            <text x={width - padding + 10} y={toSvgY(0) + 4} fontSize="14" fill="#1e293b" fontWeight="bold">
              x
            </text>
            <text x={toSvgX(0) + 4} y={padding - 10} fontSize="14" fill="#1e293b" fontWeight="bold">
              y
            </text>
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">
              {relationType === 'orthogonal' && '正交线（垂直）'}
              {relationType === 'parallel' && '平行线'}
              {relationType === 'horizontal' && '水平线'}
              {relationType === 'vertical' && '垂直线'}
            </h4>
            <p className="text-sm text-slate-700 mb-3">{lineData.description}</p>
            <div className="bg-white p-3 rounded font-mono text-sm">
              {lineData.formula}
            </div>
          </div>

          {showInfo && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="text-sm font-semibold text-purple-900 mb-3">直线方程</h4>
              <div className="space-y-2">
                <div className="bg-white p-3 rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded" style={{ 
                      backgroundColor: relationType === 'vertical' ? lineData.color1 : 'line1' in lineData ? lineData.line1.color : '' 
                    }}></div>
                    <span className="font-mono text-sm">
                      {relationType === 'vertical' && 'label1' in lineData ? lineData.label1 : 'line1' in lineData ? lineData.line1.label : ''}
                    </span>
                  </div>
                  {relationType !== 'vertical' && 'line1' in lineData && (
                    <div className="text-xs text-slate-600">
                      斜率 k = {lineData.line1.m}, 截距 b = {lineData.line1.b}
                    </div>
                  )}
                </div>
                <div className="bg-white p-3 rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded" style={{ 
                      backgroundColor: relationType === 'vertical' ? lineData.color2 : 'line2' in lineData ? lineData.line2.color : '' 
                    }}></div>
                    <span className="font-mono text-sm">
                      {relationType === 'vertical' && 'label2' in lineData ? lineData.label2 : 'line2' in lineData ? lineData.line2.label : ''}
                    </span>
                  </div>
                  {relationType !== 'vertical' && 'line2' in lineData && (
                    <div className="text-xs text-slate-600">
                      斜率 k = {lineData.line2.m}, 截距 b = {lineData.line2.b}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">关键特征</h4>
            <div className="space-y-2 text-sm">
              {relationType === 'orthogonal' && (
                <>
                  <div className="bg-white p-2 rounded">
                    <strong>正交条件：</strong> k₁ × k₂ = -1
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>几何意义：</strong> 两直线夹角为90°
                  </div>
                </>
              )}
              {relationType === 'parallel' && (
                <>
                  <div className="bg-white p-2 rounded">
                    <strong>平行条件：</strong> k₁ = k₂
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>几何意义：</strong> 两直线永不相交
                  </div>
                </>
              )}
              {relationType === 'horizontal' && (
                <>
                  <div className="bg-white p-2 rounded">
                    <strong>方程形式：</strong> y = c (常数)
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>几何意义：</strong> 斜率为0，平行于x轴
                  </div>
                </>
              )}
              {relationType === 'vertical' && (
                <>
                  <div className="bg-white p-2 rounded">
                    <strong>方程形式：</strong> x = c (常数)
                  </div>
                  <div className="bg-white p-2 rounded">
                    <strong>几何意义：</strong> 斜率不存在，平行于y轴
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-orange-900 mb-2">一般形式</h4>
            <div className="bg-white p-3 rounded text-sm font-mono">
              Ax + By + C = 0
            </div>
            <div className="text-xs text-orange-800 mt-2">
              A、B不同时为0
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 直线关系：</strong>
        直线的位置关系由斜率决定。正交（垂直）需要斜率乘积为-1，
        平行需要斜率相等。水平线斜率为0，垂直线斜率不存在。
      </div>
    </div>
  );
};

export default LinearRelationshipsDemo;
