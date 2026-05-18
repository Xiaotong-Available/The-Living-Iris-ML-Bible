'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DatasetType = 'linear' | 'moons' | 'circles';
type SurfaceType = 'valley' | 'hyperbolic' | 'elliptic';

const QuadraticKernelDemo: React.FC = () => {
  const [selectedDataset, setSelectedDataset] = useState<DatasetType>('linear');
  const [showContour, setShowContour] = useState(true);
  const [show3D, setShow3D] = useState(true);
  const [activeSurface, setActiveSurface] = useState<SurfaceType>('valley');

  const generateDataset = (type: DatasetType) => {
    const points: Array<{ x: number; y: number; label: number }> = [];
    const n = 60;

    if (type === 'linear') {
      for (let i = 0; i < n; i++) {
        const x = Math.random() * 8 - 4;
        const y = Math.random() * 8 - 4;
        const label = x + y > 0 ? 1 : -1;
        points.push({ x, y, label });
      }
    } else if (type === 'moons') {
      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI;
        const r = 3 + Math.random() * 0.5;
        if (i < n / 2) {
          points.push({
            x: r * Math.cos(angle) - 1,
            y: r * Math.sin(angle) - 1,
            label: 1
          });
        } else {
          points.push({
            x: -r * Math.cos(angle) + 1,
            y: -r * Math.sin(angle) + 1,
            label: -1
          });
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = i < n / 2 ? Math.random() * 1.5 : 2.5 + Math.random() * 1.5;
        points.push({
          x: r * Math.cos(angle),
          y: r * Math.sin(angle),
          label: i < n / 2 ? 1 : -1
        });
      }
    }
    return points;
  };

  const dataset = useMemo(() => generateDataset(selectedDataset), [selectedDataset]);

  const quadraticDecision = (x: number, y: number, type: DatasetType): number => {
    if (type === 'linear') {
      return x + y;
    } else if (type === 'moons') {
      return (x + 1) * (x + 1) + (y + 1) * (y + 1) - 9 - (x - 1) * (x - 1) - (y - 1) * (y - 1) + 9;
    } else {
      return 6.25 - x * x - y * y;
    }
  };

  const renderContourPlot = () => {
    const size = 400;
    const range = 5;
    const step = 0.2;
    const contours: React.ReactElement[] = [];

    for (let level = -10; level <= 10; level += 0.5) {
      const path: string[] = [];
      for (let i = 0; i <= size; i += 5) {
        for (let j = 0; j <= size; j += 5) {
          const x = (i / size) * range * 2 - range;
          const y = (j / size) * range * 2 - range;
          const val = quadraticDecision(x, y, selectedDataset);
          if (Math.abs(val - level) < 0.3) {
            const px = (x + range) * (size / (range * 2));
            const py = size - (y + range) * (size / (range * 2));
            if (path.length === 0) {
              path.push(`M ${px} ${py}`);
            } else {
              path.push(`L ${px} ${py}`);
            }
          }
        }
      }
      if (path.length > 0) {
        const color = level === 0 ? '#000' : (level > 0 ? '#ff6b6b' : '#4dabf7');
        const width = level === 0 ? 2.5 : 0.8;
        const opacity = level === 0 ? 0.9 : 0.3;
        contours.push(
          <path
            key={`contour-${level}`}
            d={path.join(' ')}
            fill="none"
            stroke={color}
            strokeWidth={width}
            opacity={opacity}
          />
        );
      }
    }

    return contours;
  };

  const render3DSurface = () => {
    const gridSize = 30;
    const range = 5;
    const surfaces: React.ReactElement[] = [];

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = (i / gridSize) * range * 2 - range;
        const y1 = (j / gridSize) * range * 2 - range;
        const x2 = ((i + 1) / gridSize) * range * 2 - range;
        const y2 = ((j + 1) / gridSize) * range * 2 - range;

        const z1 = quadraticDecision(x1, y1, selectedDataset);
        const z2 = quadraticDecision(x2, y1, selectedDataset);
        const z3 = quadraticDecision(x2, y2, selectedDataset);
        const z4 = quadraticDecision(x1, y2, selectedDataset);

        const zAvg = (z1 + z2 + z3 + z4) / 4;
        const color = zAvg > 0 ? `rgba(255, 107, 107, ${0.3 + Math.min(zAvg / 20, 0.5)})` 
                                : `rgba(77, 171, 247, ${0.3 + Math.min(Math.abs(zAvg) / 20, 0.5)})`;

        const px1 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py1 = 350 - ((y1 + range) / (range * 2)) * 250 - z1 * 5;
        const px2 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py2 = 350 - ((y1 + range) / (range * 2)) * 250 - z2 * 5;
        const px3 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py3 = 350 - ((y2 + range) / (range * 2)) * 250 - z3 * 5;
        const px4 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py4 = 350 - ((y2 + range) / (range * 2)) * 250 - z4 * 5;

        surfaces.push(
          <path
            key={`surface-${i}-${j}`}
            d={`M ${px1} ${py1} L ${px2} ${py2} L ${px3} ${py3} L ${px4} ${py4} Z`}
            fill={color}
            stroke="#334155"
            strokeWidth={0.3}
            opacity={0.8}
          />
        );
      }
    }

    return surfaces;
  };

  const surfaceDescriptions: Record<SurfaceType, { name: string; formula: string; desc: string; example: string }> = {
    valley: {
      name: '山谷面',
      formula: 'f(x) = ax₁ + bx₂',
      desc: '线性决策边界形成的山谷状曲面',
      example: '适用于线性可分数据'
    },
    hyperbolic: {
      name: '双曲抛物面',
      formula: 'f(x) = a(x₁²-x₂²) + bx₁x₂',
      desc: '马鞍形曲面，有正负曲率区域',
      example: '适用于月牙形数据'
    },
    elliptic: {
      name: '椭圆抛物面',
      formula: 'f(x) = a(x₁²+x₂²) + c',
      desc: '碗状或倒碗状曲面',
      example: '适用于环形数据'
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      {/* 标题 */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">d=2</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">二次核：二次曲面</h3>
            <p className="text-slate-500">Quadratic Kernel • 公式44 • 图15-17</p>
          </div>
        </div>
      </div>

      {/* 公式44 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 mb-8 border-2 border-purple-200"
      >
        <div className="text-center">
          <div className="text-sm font-semibold text-purple-700 mb-2">公式 44</div>
          <div className="text-2xl font-serif text-slate-800">
            K<sub>poly(d)</sub>(x, q) = (γx·q + r)<sup>2</sup> = (γ⟨x, q⟩ + r)<sup>2</sup>
          </div>
          <div className="mt-4 text-slate-600">
            d = 2 时的二次核函数，决策边界为<strong>二次曲线/曲面</strong>
          </div>
        </div>
      </motion.div>

      {/* 曲面类型说明 */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-slate-800 mb-4">🎨 二次曲面的三种典型形态</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.keys(surfaceDescriptions) as SurfaceType[]).map((type) => {
            const info = surfaceDescriptions[type];
            const isActive = activeSurface === type;
            return (
              <motion.button
                key={type}
                onClick={() => setActiveSurface(type)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  isActive
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-slate-200 bg-white hover:border-purple-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="font-bold text-slate-800 mb-1">{info.name}</div>
                <div className="text-sm font-mono text-purple-600 mb-2">{info.formula}</div>
                <div className="text-xs text-slate-600 mb-1">{info.desc}</div>
                <div className="text-xs text-slate-500 italic">{info.example}</div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 数据集选择 */}
      <div className="mb-6">
        <h4 className="text-lg font-bold text-slate-800 mb-3">选择数据集</h4>
        <div className="flex gap-3">
          {[
            { value: 'linear' as DatasetType, label: '线性可分', desc: '山谷面', icon: '📐' },
            { value: 'moons' as DatasetType, label: '月牙形', desc: '双曲抛物面', icon: '🌙' },
            { value: 'circles' as DatasetType, label: '环形', desc: '椭圆抛物面', icon: '⭕' }
          ].map(({ value, label, desc, icon }) => (
            <motion.button
              key={value}
              onClick={() => setSelectedDataset(value)}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                selectedDataset === value
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : 'border-slate-200 bg-white hover:border-purple-300'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-2xl mb-1">{icon}</div>
              <div className="font-bold text-slate-800">{label}</div>
              <div className="text-xs text-slate-500">{desc}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 可视化控制 */}
      <div className="flex gap-4 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showContour}
            onChange={(e) => setShowContour(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示决策边界等高线</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={show3D}
            onChange={(e) => setShow3D(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-slate-700">显示3D决策曲面</span>
        </label>
      </div>

      {/* 可视化区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* (a) 决策边界等高线 */}
        <AnimatePresence>
          {showContour && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-50 rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="font-semibold text-slate-700">(a) 决策边界</span>
              </div>
              <svg width="400" height="400" className="mx-auto">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid)" />
                
                {renderContourPlot()}

                {dataset.map((point, idx) => {
                  const px = ((point.x + 5) / 10) * 400;
                  const py = 400 - ((point.y + 5) / 10) * 400;
                  return (
                    <circle
                      key={idx}
                      cx={px}
                      cy={py}
                      r={5}
                      fill={point.label === 1 ? '#ff6b6b' : '#4dabf7'}
                      stroke="#1e293b"
                      strokeWidth={1.5}
                      opacity={0.8}
                    />
                  );
                })}

                <text x="200" y="20" textAnchor="middle" className="text-sm font-semibold fill-slate-600">
                  x₂
                </text>
                <text x="380" y="210" textAnchor="middle" className="text-sm font-semibold fill-slate-600">
                  x₁
                </text>
              </svg>
              <div className="text-center mt-2 text-xs text-slate-600">
                图15-17 (a): 二次核决策边界等高线
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* (b) 3D决策曲面 */}
        <AnimatePresence>
          {show3D && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-50 rounded-xl p-4"
            >
              <div className="text-center mb-2">
                <span className="font-semibold text-slate-700">(b) 决策函数曲面 f(x)</span>
              </div>
              <svg width="400" height="400" className="mx-auto">
                <defs>
                  <linearGradient id="surfaceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fef3c7" />
                    <stop offset="50%" stopColor="#dbeafe" />
                    <stop offset="100%" stopColor="#ddd6fe" />
                  </linearGradient>
                </defs>

                <rect x="0" y="250" width="400" height="150" fill="#f1f5f9" opacity="0.5" />
                
                {render3DSurface()}

                <line x1="50" y1="350" x2="350" y2="350" stroke="#64748b" strokeWidth="2" />
                <line x1="50" y1="350" x2="50" y2="100" stroke="#64748b" strokeWidth="2" />
                <text x="360" y="355" className="text-sm fill-slate-600">x₁</text>
                <text x="30" y="95" className="text-sm fill-slate-600">x₂</text>
                <text x="370" y="200" className="text-sm fill-slate-600">f(x)</text>

                <polygon
                  points="345,345 355,340 355,350"
                  fill="#64748b"
                />
                <polygon
                  points="45,95 50,85 55,95"
                  fill="#64748b"
                />
              </svg>
              <div className="text-center mt-2 text-xs text-slate-600">
                图15-17 (b): 二次核决策曲面 (3D视角)
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500">
          <div className="font-bold text-blue-900 mb-2">✅ 二次核优势</div>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 适用范围广，比线性核灵活</li>
            <li>• 计算复杂度适中</li>
            <li>• 能拟合圆形、椭圆等边界</li>
            <li>• 三种曲面类型应对不同分布</li>
          </ul>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
          <div className="font-bold text-amber-900 mb-2">⚠️ 使用注意</div>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• 不适合过于复杂的非线性问题</li>
            <li>• 对噪声较为敏感</li>
            <li>• 需要适当选择γ和r参数</li>
            <li>• 比三次核更稳定，更不易过拟合</li>
          </ul>
        </div>
      </div>

      {/* 应用建议 */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="font-bold text-purple-900 mb-3">💡 实践建议</div>
        <div className="text-sm text-purple-800 space-y-2">
          <p>
            <strong>推荐场景：</strong>当线性核效果不佳，但数据分布不是特别复杂时，
            二次核通常是<strong>首选的非线性核函数</strong>。
          </p>
          <p>
            <strong>参数设置：</strong>通常设置 <code className="bg-white px-1 rounded">r=0</code> 或 <code className="bg-white px-1 rounded">r=1</code>，
            γ通过交叉验证确定。经验值：<code className="bg-white px-1 rounded">γ ≈ 1/n_features</code>。
          </p>
          <p>
            <strong>对比三次核：</strong>二次核更稳定，三次核更灵活但易过拟合。
            实际应用中，<strong>优先尝试二次核</strong>，不行再考虑三次或RBF核。
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuadraticKernelDemo;
