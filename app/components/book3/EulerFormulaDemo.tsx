'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EulerFormulaDemo: React.FC = () => {
  const [theta, setTheta] = useState(Math.PI / 4);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setTheta((prev) => (prev + 0.05) % (2 * Math.PI));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isAnimating]);

  const cosTheta = Math.cos(theta);
  const sinTheta = Math.sin(theta);
  const eulerX = cosTheta;
  const eulerY = sinTheta;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">∑</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">欧拉公式演示</h3>
            <p className="text-slate-500">可视化 e^(iθ) = cos θ + i sin θ</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border-2 border-indigo-200">
            <h4 className="text-lg font-semibold text-indigo-900 mb-4">参数控制</h4>
            
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">角度 θ</label>
                <span className="text-sm font-mono bg-white px-2 py-1 rounded">
                  {(theta * 180 / Math.PI).toFixed(1)}° = {theta.toFixed(3)} rad
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={2 * Math.PI}
                step="0.01"
                value={theta}
                onChange={(e) => setTheta(parseFloat(e.target.value))}
                className="w-full"
                disabled={isAnimating}
              />
            </div>

            <button
              onClick={() => setIsAnimating(!isAnimating)}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                isAnimating
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white'
              }`}
            >
              {isAnimating ? '⏸ 暂停动画' : '▶ 播放动画'}
            </button>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">欧拉公式</h4>
            <div className="space-y-4">
              <div className="bg-indigo-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-indigo-700 mb-2">
                  e^(iθ) = cos θ + i sin θ
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="bg-blue-50 p-3 rounded">
                  <strong className="text-blue-700">实部:</strong>
                  <div className="text-lg font-mono mt-1">cos({(theta * 180 / Math.PI).toFixed(1)}°) = {cosTheta.toFixed(4)}</div>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <strong className="text-green-700">虚部:</strong>
                  <div className="text-lg font-mono mt-1">sin({(theta * 180 / Math.PI).toFixed(1)}°) = {sinTheta.toFixed(4)}</div>
                </div>
                <div className="bg-purple-50 p-3 rounded">
                  <strong className="text-purple-700">复数值:</strong>
                  <div className="text-lg font-mono mt-1">
                    {cosTheta.toFixed(4)} {sinTheta >= 0 ? '+' : ''} {sinTheta.toFixed(4)}i
                  </div>
                </div>
              </div>

              {Math.abs(theta - Math.PI) < 0.01 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg border-2 border-yellow-400"
                >
                  <div className="text-center">
                    <div className="text-sm font-semibold text-amber-900 mb-2">🎉 特殊情况：θ = π</div>
                    <div className="text-xl font-bold text-amber-700">
                      e^(iπ) + 1 = 0
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">单位圆上的点</h4>
          <svg width="100%" height="500" viewBox="-200 -200 400 400" className="bg-slate-50 rounded-lg">
            <defs>
              <marker id="arrowhead-euler" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
              </marker>
            </defs>

            {/* Grid */}
            <circle cx="0" cy="0" r="40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="0" cy="0" r="80" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="0" cy="0" r="120" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="0" cy="0" r="160" fill="none" stroke="#e2e8f0" strokeWidth="1" />

            {/* Unit circle (r=1) */}
            <circle cx="0" cy="0" r="150" fill="none" stroke="#6366f1" strokeWidth="3" />

            {/* Axes */}
            <line x1="-180" y1="0" x2="180" y2="0" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead-euler)" />
            <line x1="0" y1="180" x2="0" y2="-180" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead-euler)" />
            
            <text x="165" y="20" fill="#475569" fontSize="14" fontWeight="bold">Re</text>
            <text x="10" y="-165" fill="#475569" fontSize="14" fontWeight="bold">Im</text>

            {/* Angle arc */}
            <path
              d={`M ${150 * Math.cos(0)} ${-150 * Math.sin(0)} A 150 150 0 ${theta > Math.PI ? 1 : 0} 1 ${150 * eulerX} ${-150 * eulerY}`}
              fill="rgba(99, 102, 241, 0.1)"
              stroke="#6366f1"
              strokeWidth="2"
            />

            {/* Radius vector */}
            <motion.line
              x1="0"
              y1="0"
              x2={150 * eulerX}
              y2={-150 * eulerY}
              stroke="url(#gradient-euler)"
              strokeWidth="4"
              markerEnd="url(#arrowhead-euler-vec)"
              animate={{ x2: 150 * eulerX, y2: -150 * eulerY }}
              transition={{ type: "spring", stiffness: 100 }}
            />

            {/* Point on circle */}
            <motion.circle
              cx={150 * eulerX}
              cy={-150 * eulerY}
              r="10"
              fill="#a855f7"
              stroke="white"
              strokeWidth="3"
              animate={{ cx: 150 * eulerX, cy: -150 * eulerY }}
              transition={{ type: "spring", stiffness: 100 }}
            />

            {/* Projections */}
            <motion.line
              x1={150 * eulerX}
              y1="0"
              x2={150 * eulerX}
              y2={-150 * eulerY}
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="5,5"
              animate={{ x1: 150 * eulerX, x2: 150 * eulerX, y2: -150 * eulerY }}
            />
            <motion.line
              x1="0"
              y1={-150 * eulerY}
              x2={150 * eulerX}
              y2={-150 * eulerY}
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,5"
              animate={{ x2: 150 * eulerX, y1: -150 * eulerY, y2: -150 * eulerY }}
            />

            {/* Labels */}
            <motion.text
              x={150 * eulerX + 15}
              y={5}
              fill="#3b82f6"
              fontSize="14"
              fontWeight="bold"
              animate={{ x: 150 * eulerX + 15 }}
            >
              cos θ
            </motion.text>
            <motion.text
              x={10}
              y={-150 * eulerY - 5}
              fill="#10b981"
              fontSize="14"
              fontWeight="bold"
              animate={{ y: -150 * eulerY - 5 }}
            >
              sin θ
            </motion.text>

            {/* Angle label */}
            <text x="60" y="-20" fill="#6366f1" fontSize="16" fontWeight="bold">θ</text>

            <defs>
              <linearGradient id="gradient-euler" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <marker id="arrowhead-euler-vec" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#a855f7" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg border-l-4 border-indigo-500">
          <h5 className="text-sm font-semibold text-indigo-900 mb-2">🎯 几何意义</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• e^(iθ) 对应单位圆上的点</div>
            <div>• θ 是旋转角度</div>
            <div>• 实部是x坐标（cos θ）</div>
            <div>• 虚部是y坐标（sin θ）</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">✨ 欧拉恒等式</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 当 θ = π 时</div>
            <div>• e^(iπ) = cos π + i sin π = -1</div>
            <div>• 因此 e^(iπ) + 1 = 0</div>
            <div>• 连接5个重要常数</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">💡 应用</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 傅里叶变换</div>
            <div>• 信号的频域表示</div>
            <div>• 量子力学波函数</div>
            <div>• 电路中的相量</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EulerFormulaDemo;
