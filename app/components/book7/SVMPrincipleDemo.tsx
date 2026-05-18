'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SVMPrincipleDemo() {
  const [selectedPath, setSelectedPath] = useState<'narrow' | 'optimal'>('optimal');
  const [showSupportVectors, setShowSupportVectors] = useState(true);
  const [showMargin, setShowMargin] = useState(true);

  const generatePoints = (centerX: number, centerY: number, count: number, spread: number, className: string) => {
    return Array.from({ length: count }, (_, i) => ({
      x: centerX + (Math.random() - 0.5) * spread,
      y: centerY + (Math.random() - 0.5) * spread,
      id: `${className}-${i}`,
      className
    }));
  };

  const class1Points = generatePoints(2, 3, 12, 3, 'C1');
  const class2Points = generatePoints(6, 2, 12, 3, 'C2');

  const toSVG = (x: number, y: number) => {
    const scale = 60;
    const offsetX = 50;
    const offsetY = 50;
    return {
      x: offsetX + x * scale,
      y: 450 - offsetY - y * scale
    };
  };

  const narrowPath = {
    angle: 30,
    intercept: 1.2,
    supportVectors: [
      { x: 3.2, y: 3.8, class: 'C1' },
      { x: 4.8, y: 0.8, class: 'C2' }
    ]
  };

  const optimalPath = {
    angle: 45,
    intercept: 0.5,
    supportVectors: [
      { x: 1.5, y: 2.2, class: 'C1' },
      { x: 2.8, y: 4.5, class: 'C1' },
      { x: 5.2, y: 0.8, class: 'C2' },
      { x: 6.5, y: 2.2, class: 'C2' },
      { x: 4.2, y: 0.2, class: 'C2' }
    ]
  };

  const currentPath = selectedPath === 'narrow' ? narrowPath : optimalPath;
  const slope = Math.tan((currentPath.angle * Math.PI) / 180);

  const getLineY = (x: number) => slope * (x - 4) + currentPath.intercept + 2.5;

  const marginWidth = selectedPath === 'narrow' ? 0.8 : 1.4;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setSelectedPath('narrow')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              selectedPath === 'narrow'
                ? 'bg-orange-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ❌ 路径A：窄水道
          </button>
          <button
            onClick={() => setSelectedPath('optimal')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              selectedPath === 'optimal'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ✓ 路径B：最优水道（间隔最大）
          </button>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showSupportVectors}
              onChange={(e) => setShowSupportVectors(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示支持向量</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showMargin}
              onChange={(e) => setShowMargin(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示间隔</span>
          </label>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPath}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h5 className="text-lg font-bold text-blue-900">
              {selectedPath === 'narrow' ? '路径A：窄水道' : '路径B：最优水道'}
            </h5>
            <div className="text-sm font-semibold px-3 py-1 rounded-lg bg-white text-slate-700">
              间隔宽度：{marginWidth.toFixed(2)} 单位
            </div>
          </div>

          <svg width="600" height="450" viewBox="0 0 600 450" className="bg-blue-100 rounded-lg">
            <defs>
              <marker id="boat-arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
              </marker>
            </defs>

            {/* 水面纹理 */}
            <rect width="600" height="450" fill="url(#water-gradient)" />
            <defs>
              <linearGradient id="water-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bfdbfe" />
                <stop offset="100%" stopColor="#93c5fd" />
              </linearGradient>
            </defs>

            {/* 礁石（数据点） */}
            {class1Points.map((point) => {
              const svg = toSVG(point.x, point.y);
              const isSupport = showSupportVectors && currentPath.supportVectors.some(
                sv => Math.abs(sv.x - point.x) < 0.3 && Math.abs(sv.y - point.y) < 0.3 && sv.class === 'C1'
              );
              return (
                <g key={point.id}>
                  <circle
                    cx={svg.x}
                    cy={svg.y}
                    r={isSupport ? 10 : 8}
                    fill="#ef4444"
                    stroke={isSupport ? '#1e293b' : 'white'}
                    strokeWidth={isSupport ? 3 : 2}
                  />
                  {isSupport && (
                    <circle
                      cx={svg.x}
                      cy={svg.y}
                      r="14"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="2"
                      strokeDasharray="3,3"
                    />
                  )}
                </g>
              );
            })}

            {class2Points.map((point) => {
              const svg = toSVG(point.x, point.y);
              const isSupport = showSupportVectors && currentPath.supportVectors.some(
                sv => Math.abs(sv.x - point.x) < 0.3 && Math.abs(sv.y - point.y) < 0.3 && sv.class === 'C2'
              );
              return (
                <g key={point.id}>
                  <circle
                    cx={svg.x}
                    cy={svg.y}
                    r={isSupport ? 10 : 8}
                    fill="#3b82f6"
                    stroke={isSupport ? '#1e293b' : 'white'}
                    strokeWidth={isSupport ? 3 : 2}
                  />
                  {isSupport && (
                    <circle
                      cx={svg.x}
                      cy={svg.y}
                      r="14"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="2"
                      strokeDasharray="3,3"
                    />
                  )}
                </g>
              );
            })}

            {/* 间隔（虚线） */}
            {showMargin && (
              <>
                <line
                  {...toSVG(0, getLineY(0) + marginWidth / 2)}
                  {...toSVG(8, getLineY(8) + marginWidth / 2)}
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <line
                  {...toSVG(0, getLineY(0) - marginWidth / 2)}
                  {...toSVG(8, getLineY(8) - marginWidth / 2)}
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </>
            )}

            {/* 决策边界（皮划艇路径） */}
            <line
              {...toSVG(0, getLineY(0))}
              {...toSVG(8, getLineY(8))}
              stroke="#10b981"
              strokeWidth="4"
              markerEnd="url(#boat-arrow)"
            />

            {/* 皮划艇图标 */}
            <g transform={`translate(${toSVG(6, getLineY(6)).x}, ${toSVG(6, getLineY(6)).y})`}>
              <ellipse rx="25" ry="12" fill="#10b981" opacity="0.7" />
              <text x="0" y="5" fontSize="20" textAnchor="middle" fill="white">🚣</text>
            </g>

            {/* 图例 */}
            <g transform="translate(450, 30)">
              <rect width="140" height="90" fill="white" rx="8" opacity="0.9" />
              <circle cx="20" cy="20" r="6" fill="#ef4444" />
              <text x="35" y="25" fontSize="12" fill="#1e293b">类别1（红）</text>
              <circle cx="20" cy="45" r="6" fill="#3b82f6" />
              <text x="35" y="50" fontSize="12" fill="#1e293b">类别2（蓝）</text>
              <line x1="10" y1="70" x2="30" y2="70" stroke="#10b981" strokeWidth="3" />
              <text x="35" y="75" fontSize="12" fill="#1e293b">决策边界</text>
            </g>
          </svg>

          <div className="mt-4 bg-white rounded-lg p-4 border border-blue-200">
            <div className="text-sm text-slate-700 space-y-2">
              {selectedPath === 'narrow' ? (
                <>
                  <div className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">❌</span>
                    <div>
                      <strong>路径A问题：</strong>
                      <div className="mt-1 text-xs">
                        • 间隔宽度：{marginWidth.toFixed(2)} 单位（较窄）<br/>
                        • 支持向量：{narrowPath.supportVectors.length} 个<br/>
                        • 决策边界过于靠近某些数据点<br/>
                        • 对新数据的泛化能力较差<br/>
                        • 容易受噪声干扰
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <div>
                      <strong>路径B优势：</strong>
                      <div className="mt-1 text-xs">
                        • 间隔宽度：{marginWidth.toFixed(2)} 单位（最大）<br/>
                        • 支持向量：{optimalPath.supportVectors.length} 个<br/>
                        • 决策边界位于两类数据的"正中间"<br/>
                        • 最大化间隔 → 最优分类性能<br/>
                        • 泛化能力强，鲁棒性好
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <h5 className="text-md font-bold text-purple-900 mb-3">🎯 SVM核心思想</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">支持向量</div>
            <div className="text-slate-700">
              离决策边界最近的数据点<br/>
              用黑圈标注<br/>
              决定决策边界位置<br/>
              其他点不影响结果
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">决策边界</div>
            <div className="text-slate-700">
              分离两类数据的超平面<br/>
              wᵀx + b = 0<br/>
              由支持向量确定<br/>
              用于预测新数据类别
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-purple-900 mb-1">间隔最大化</div>
            <div className="text-slate-700">
              两条虚线之间的宽度<br/>
              SVM优化目标<br/>
              间隔越大越好<br/>
              泛化能力强
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
