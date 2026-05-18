'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SoftMarginDemo() {
  const [C, setC] = useState(1.0);
  const [showSlackVariables, setShowSlackVariables] = useState(true);

  const hardMarginData = [
    { x: 1, y: 3, label: 1, outlier: false },
    { x: 1.5, y: 2.8, label: 1, outlier: false },
    { x: 2, y: 3.2, label: 1, outlier: false },
    { x: 3.2, y: 1, label: -1, outlier: false },
    { x: 3.5, y: 1.3, label: -1, outlier: false },
    { x: 4, y: 0.9, label: -1, outlier: false },
  ];

  const softMarginData = [
    ...hardMarginData,
    { x: 2.5, y: 1.5, label: 1, outlier: true },
    { x: 2.8, y: 2.8, label: -1, outlier: true },
  ];

  const toSVG = (x: number, y: number) => {
    const scale = 80;
    return {
      x: 50 + x * scale,
      y: 420 - 50 - y * scale
    };
  };

  const w1 = 1;
  const w2 = 1;
  const b = -2.5;

  const getLineY = (x: number, offset: number = 0) => {
    return -(w1 * x + b + offset) / w2;
  };

  const wNorm = Math.sqrt(w1 * w1 + w2 * w2);

  const calculateSlack = (point: { x: number; y: number; label: number }) => {
    const distance = (w1 * point.x + w2 * point.y + b) / wNorm;
    const slack = 1 - point.label * distance;
    return Math.max(0, slack);
  };

  const totalSlack = softMarginData.reduce((sum, point) => sum + calculateSlack(point), 0);
  const penalty = C * totalSlack;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <h5 className="text-md font-bold text-slate-800 mb-4">惩罚因子C（控制软间隔宽松程度）</h5>
        
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-700 mb-2 block">
            C = {C.toFixed(2)} {C < 0.5 ? '(非常宽松)' : C < 1 ? '(宽松)' : C < 2 ? '(适中)' : '(严格)'}
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={C}
            onChange={(e) => setC(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>宽松（允许更多误分类）</span>
            <span>严格（接近硬间隔）</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs mb-3">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="font-semibold text-blue-900 mb-1">松弛变量总和</div>
            <div className="font-mono text-slate-800">
              Σξᵢ = {totalSlack.toFixed(3)}
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-3">
            <div className="font-semibold text-orange-900 mb-1">惩罚项</div>
            <div className="font-mono text-slate-800">
              C·Σξᵢ = {penalty.toFixed(3)}
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">异常点</div>
            <div className="text-slate-800">
              {softMarginData.filter(p => p.outlier).length} 个
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showSlackVariables}
            onChange={(e) => setShowSlackVariables(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示松弛变量 ξ</span>
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 硬间隔（左） */}
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h5 className="text-md font-bold text-blue-900 mb-3">硬间隔（线性可分）</h5>
          
          <svg width="340" height="320" viewBox="0 0 340 320" className="bg-white rounded-lg">
            {/* 坐标轴 */}
            <line x1="50" y1="270" x2="320" y2="270" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="50" y1="50" x2="50" y2="270" stroke="#cbd5e1" strokeWidth="1" />

            {/* 间隔区域 */}
            <path
              d={`
                M ${toSVG(0, getLineY(0, 1)).x} ${toSVG(0, getLineY(0, 1)).y}
                L ${toSVG(5, getLineY(5, 1)).x} ${toSVG(5, getLineY(5, 1)).y}
                L ${toSVG(5, getLineY(5, -1)).x} ${toSVG(5, getLineY(5, -1)).y}
                L ${toSVG(0, getLineY(0, -1)).x} ${toSVG(0, getLineY(0, -1)).y}
                Z
              `}
              fill="#fde68a"
              opacity="0.2"
            />

            {/* 间隔边界 */}
            <line
              {...toSVG(0, getLineY(0, 1))}
              {...toSVG(5, getLineY(5, 1))}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <line
              {...toSVG(0, getLineY(0, -1))}
              {...toSVG(5, getLineY(5, -1))}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* 决策边界 */}
            <line
              {...toSVG(0, getLineY(0))}
              {...toSVG(5, getLineY(5))}
              stroke="#10b981"
              strokeWidth="3"
            />

            {/* 数据点 */}
            {hardMarginData.map((point, idx) => {
              const svg = toSVG(point.x, point.y);
              return (
                <circle
                  key={idx}
                  cx={svg.x}
                  cy={svg.y}
                  r="6"
                  fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                  stroke="white"
                  strokeWidth="2"
                />
              );
            })}

            <text x="170" y="300" fontSize="11" fill="#64748b" textAnchor="middle">
              ✓ 所有点都在间隔外
            </text>
          </svg>
        </motion.div>

        {/* 软间隔（右） */}
        <motion.div
          className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-200"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h5 className="text-md font-bold text-orange-900 mb-3">软间隔（线性不可分）</h5>
          
          <svg width="340" height="320" viewBox="0 0 340 320" className="bg-white rounded-lg">
            {/* 坐标轴 */}
            <line x1="50" y1="270" x2="320" y2="270" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="50" y1="50" x2="50" y2="270" stroke="#cbd5e1" strokeWidth="1" />

            {/* 间隔区域 */}
            <path
              d={`
                M ${toSVG(0, getLineY(0, 1)).x} ${toSVG(0, getLineY(0, 1)).y}
                L ${toSVG(5, getLineY(5, 1)).x} ${toSVG(5, getLineY(5, 1)).y}
                L ${toSVG(5, getLineY(5, -1)).x} ${toSVG(5, getLineY(5, -1)).y}
                L ${toSVG(0, getLineY(0, -1)).x} ${toSVG(0, getLineY(0, -1)).y}
                Z
              `}
              fill="#fde68a"
              opacity="0.3"
            />

            {/* 间隔边界 */}
            <line
              {...toSVG(0, getLineY(0, 1))}
              {...toSVG(5, getLineY(5, 1))}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <line
              {...toSVG(0, getLineY(0, -1))}
              {...toSVG(5, getLineY(5, -1))}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* 决策边界 */}
            <line
              {...toSVG(0, getLineY(0))}
              {...toSVG(5, getLineY(5))}
              stroke="#10b981"
              strokeWidth="3"
            />

            {/* 数据点 + 松弛变量 */}
            {softMarginData.map((point, idx) => {
              const svg = toSVG(point.x, point.y);
              const slack = calculateSlack(point);
              const hasSlack = slack > 0.01;

              return (
                <g key={idx}>
                  {showSlackVariables && hasSlack && (
                    <>
                      <line
                        x1={svg.x}
                        y1={svg.y}
                        x2={svg.x}
                        y2={svg.y - slack * wNorm * 80}
                        stroke="#ef4444"
                        strokeWidth="2"
                        strokeDasharray="2,2"
                      />
                      <text
                        x={svg.x + 8}
                        y={svg.y - slack * wNorm * 40}
                        fontSize="9"
                        fill="#ef4444"
                        fontWeight="bold"
                      >
                        ξ={slack.toFixed(2)}
                      </text>
                    </>
                  )}
                  <circle
                    cx={svg.x}
                    cy={svg.y}
                    r="6"
                    fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                    stroke={point.outlier ? '#fbbf24' : 'white'}
                    strokeWidth={point.outlier ? 3 : 2}
                  />
                  {point.outlier && (
                    <circle
                      cx={svg.x}
                      cy={svg.y}
                      r="10"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2"
                    />
                  )}
                </g>
              );
            })}

            <text x="170" y="300" fontSize="11" fill="#64748b" textAnchor="middle">
              ⚠️ 有点侵入/超越间隔
            </text>
          </svg>
        </motion.div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🎯 软间隔核心概念</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">松弛变量 ξᵢ</div>
            <div className="text-slate-700 space-y-1">
              <div>• ξᵢ ≥ 0 for all i</div>
              <div>• ξᵢ = 0：正确分类且在间隔外</div>
              <div>• 0 {'<'} ξᵢ {'<'} 1：在间隔内但正确分类</div>
              <div>• ξᵢ ≥ 1：误分类</div>
              <div>• 红色虚线显示ξᵢ大小</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">惩罚因子 C</div>
            <div className="text-slate-700 space-y-1">
              <div>• C → ∞：接近硬间隔</div>
              <div>• C → 0：非常宽松</div>
              <div>• C大：更严格，低容错</div>
              <div>• C小：更宽松，高容错</div>
              <div>• 需要交叉验证选择C</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">优化目标</div>
            <div className="text-slate-700 space-y-1">
              <div>• min ½||w||² + C·Σξᵢ</div>
              <div>• 第一项：最大化间隔</div>
              <div>• 第二项：最小化误分类</div>
              <div>• C平衡两个目标</div>
              <div>• 处理线性不可分数据</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
