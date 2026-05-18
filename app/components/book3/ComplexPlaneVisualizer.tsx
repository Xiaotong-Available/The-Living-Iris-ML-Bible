'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ComplexPlaneVisualizer: React.FC = () => {
  const [real, setReal] = useState(3);
  const [imag, setImag] = useState(4);

  const modulus = Math.sqrt(real * real + imag * imag);
  const angle = Math.atan2(imag, real) * (180 / Math.PI);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">ℂ</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">复平面可视化</h3>
            <p className="text-slate-500">交互式探索复数的几何表示</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
            <h4 className="text-lg font-semibold text-purple-900 mb-4">复数参数</h4>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">实部 (a)</label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded">{real.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={real}
                  onChange={(e) => setReal(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">虚部 (b)</label>
                  <span className="text-sm font-mono bg-white px-2 py-1 rounded">{imag.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={imag}
                  onChange={(e) => setImag(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">复数表示</h4>
            <div className="space-y-3 text-sm">
              <div className="bg-purple-50 p-3 rounded">
                <strong className="text-purple-700">代数形式:</strong>
                <div className="text-lg font-mono mt-1">
                  z = {real.toFixed(1)} {imag >= 0 ? '+' : ''} {imag.toFixed(1)}i
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded">
                <strong className="text-blue-700">模（长度）:</strong>
                <div className="text-lg font-mono mt-1">
                  |z| = {modulus.toFixed(2)}
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded">
                <strong className="text-green-700">辐角（角度）:</strong>
                <div className="text-lg font-mono mt-1">
                  arg(z) = {angle.toFixed(1)}°
                </div>
              </div>
              <div className="bg-pink-50 p-3 rounded">
                <strong className="text-pink-700">极坐标形式:</strong>
                <div className="text-lg font-mono mt-1">
                  z = {modulus.toFixed(2)}(cos {angle.toFixed(1)}° + i sin {angle.toFixed(1)}°)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">复平面</h4>
          <svg width="100%" height="500" viewBox="-250 -250 500 500" className="bg-slate-50 rounded-lg">
            <defs>
              <marker id="arrowhead-complex" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
              </marker>
            </defs>

            {/* Grid */}
            {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                <line x1={i * 40} y1="-200" x2={i * 40} y2="200" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="-200" y1={-i * 40} x2="200" y2={-i * 40} stroke="#e2e8f0" strokeWidth="1" />
              </g>
            ))}

            {/* Axes */}
            <line x1="-200" y1="0" x2="200" y2="0" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead-complex)" />
            <line x1="0" y1="200" x2="0" y2="-200" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead-complex)" />
            
            <text x="210" y="5" fill="#475569" fontSize="14" fontWeight="bold">Re</text>
            <text x="5" y="-210" fill="#475569" fontSize="14" fontWeight="bold">Im</text>

            {/* Unit circle */}
            <circle cx="0" cy="0" r="40" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,3" />

            {/* Complex number vector */}
            <motion.line
              x1="0"
              y1="0"
              x2={real * 40}
              y2={-imag * 40}
              stroke="url(#gradient-vector)"
              strokeWidth="3"
              markerEnd="url(#arrowhead-vector)"
              initial={false}
              animate={{ x2: real * 40, y2: -imag * 40 }}
              transition={{ type: "spring", stiffness: 100 }}
            />

            {/* Point */}
            <motion.circle
              cx={real * 40}
              cy={-imag * 40}
              r="8"
              fill="#a855f7"
              stroke="white"
              strokeWidth="2"
              initial={false}
              animate={{ cx: real * 40, cy: -imag * 40 }}
              transition={{ type: "spring", stiffness: 100 }}
            />

            {/* Angle arc */}
            {modulus > 0 && (
              <path
                d={`M ${Math.cos(0) * 30} ${-Math.sin(0) * 30} A 30 30 0 ${Math.abs(angle) > 180 ? 1 : 0} ${angle > 0 ? 0 : 1} ${Math.cos(angle * Math.PI / 180) * 30} ${-Math.sin(angle * Math.PI / 180) * 30}`}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
            )}

            {/* Dashed lines to axes */}
            <line x1={real * 40} y1="0" x2={real * 40} y2={-imag * 40} stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
            <line x1="0" y1={-imag * 40} x2={real * 40} y2={-imag * 40} stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />

            <defs>
              <linearGradient id="gradient-vector" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <marker id="arrowhead-vector" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#ec4899" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h5 className="text-sm font-semibold text-purple-900 mb-2">🎨 几何意义</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 复数对应平面上的点</div>
            <div>• 模表示到原点的距离</div>
            <div>• 辐角表示与正实轴的夹角</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h5 className="text-sm font-semibold text-blue-900 mb-2">➕ 运算意义</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 加法：向量平移</div>
            <div>• 乘法：旋转+伸缩</div>
            <div>• 共轭：关于实轴对称</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
          <h5 className="text-sm font-semibold text-green-900 mb-2">💡 应用</h5>
          <div className="text-xs text-slate-700 space-y-1">
            <div>• 电路分析（阻抗）</div>
            <div>• 信号处理（频域）</div>
            <div>• 量子力学（波函数）</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplexPlaneVisualizer;
