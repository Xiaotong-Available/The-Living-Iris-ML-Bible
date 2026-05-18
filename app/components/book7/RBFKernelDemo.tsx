'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DatasetType = 'linear' | 'moons' | 'circles';

const RBFKernelDemo: React.FC = () => {
  const [selectedDataset, setSelectedDataset] = useState<DatasetType>('linear');
  const [gamma, setGamma] = useState(1.0);
  const [showContour, setShowContour] = useState(true);
  const [show3D, setShow3D] = useState(true);
  const [showHypersurf, setShowHypersurf] = useState(false);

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

  const rbfKernel = (x1: number, y1: number, x2: number, y2: number): number => {
    const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
    return Math.exp(-gamma * dist * dist);
  };

  const rbfDecision = (x: number, y: number): number => {
    let sum = 0;
    const supportVectors = dataset.filter((_, i) => i % 10 === 0).slice(0, 6);
    
    supportVectors.forEach((sv, i) => {
      const lambda = sv.label;
      const kernel = rbfKernel(x, y, sv.x, sv.y);
      sum += lambda * kernel;
    });
    
    return sum;
  };

  const renderGammaEffect = () => {
    const gammaValues = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
    const width = 600;
    const height = 300;
    const padding = 40;
    
    const paths = gammaValues.map(g => {
      const points: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const x = (i / 100) * 6 - 3;
        const y = Math.exp(-g * x * x);
        const px = padding + ((x + 3) / 6) * (width - 2 * padding);
        const py = height - padding - y * (height - 2 * padding);
        points.push(i === 0 ? `M ${px} ${py}` : `L ${px} ${py}`);
      }
      return { path: points.join(' '), gamma: g };
    });

    const colors = ['#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#dc2626'];

    return (
      <svg width={width} height={height} className="mx-auto">
        <defs>
          <pattern id="grid-rbf" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid-rbf)" />
        
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} 
              stroke="#64748b" strokeWidth={2} />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} 
              stroke="#64748b" strokeWidth={2} />
        
        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-sm fill-slate-600">x</text>
        <text x={15} y={padding} textAnchor="middle" className="text-sm fill-slate-600">
          exp(-γx²)
        </text>

        {paths.map((p, i) => (
          <path
            key={i}
            d={p.path}
            fill="none"
            stroke={colors[i]}
            strokeWidth={2.5}
            opacity={0.8}
          />
        ))}

        <g transform={`translate(${width - 120}, ${padding + 20})`}>
          {gammaValues.map((g, i) => (
            <g key={i} transform={`translate(0, ${i * 20})`}>
              <line x1={0} y1={0} x2={20} y2={0} stroke={colors[i]} strokeWidth={2.5} />
              <text x={25} y={4} className="text-xs fill-slate-700">γ = {g}</text>
            </g>
          ))}
        </g>
      </svg>
    );
  };

  const renderContourPlot = () => {
    const size = 400;
    const range = 5;
    const contours: React.ReactElement[] = [];

    for (let level = -2; level <= 2; level += 0.2) {
      const path: string[] = [];
      for (let i = 0; i <= size; i += 5) {
        for (let j = 0; j <= size; j += 5) {
          const x = (i / size) * range * 2 - range;
          const y = (j / size) * range * 2 - range;
          const val = rbfDecision(x, y);
          if (Math.abs(val - level) < 0.15) {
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
        const color = level === 0 ? '#000' : (level > 0 ? '#ef4444' : '#3b82f6');
        const width = level === 0 ? 3 : 0.8;
        const opacity = level === 0 ? 1 : 0.4;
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

        const z1 = rbfDecision(x1, y1);
        const z2 = rbfDecision(x2, y1);
        const z3 = rbfDecision(x2, y2);
        const z4 = rbfDecision(x1, y2);

        const zAvg = (z1 + z2 + z3 + z4) / 4;
        const color = zAvg > 0 
          ? `rgba(239, 68, 68, ${0.3 + Math.min(Math.abs(zAvg) * 0.5, 0.6)})` 
          : `rgba(59, 130, 246, ${0.3 + Math.min(Math.abs(zAvg) * 0.5, 0.6)})`;

        const scale = 25;
        const px1 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py1 = 350 - ((y1 + range) / (range * 2)) * 250 - z1 * scale;
        const px2 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py2 = 350 - ((y1 + range) / (range * 2)) * 250 - z2 * scale;
        const px3 = ((x2 + range) / (range * 2)) * 300 + 50;
        const py3 = 350 - ((y2 + range) / (range * 2)) * 250 - z3 * scale;
        const px4 = ((x1 + range) / (range * 2)) * 300 + 50;
        const py4 = 350 - ((y2 + range) / (range * 2)) * 250 - z4 * scale;

        surfaces.push(
          <path
            key={`surface-${i}-${j}`}
            d={`M ${px1} ${py1} L ${px2} ${py2} L ${px3} ${py3} L ${px4} ${py4} Z`}
            fill={color}
            stroke="#334155"
            strokeWidth={0.2}
            opacity={0.7}
          />
        );
      }
    }

    return surfaces;
  };

  const renderGaussianBumps = () => {
    const supportVectors = dataset.filter((_, i) => i % 10 === 0).slice(0, 6);
    const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
    
    return (
      <div className="grid grid-cols-3 gap-4">
        {supportVectors.map((sv, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-slate-50 rounded-lg p-3"
          >
            <div className="text-xs font-semibold text-slate-700 mb-2 text-center">
              f<sub>{idx + 1}</sub>(x) - 第{idx + 1}个高斯钟
            </div>
            <svg width="120" height="100" className="mx-auto">
              <defs>
                <radialGradient id={`bump-${idx}`}>
                  <stop offset="0%" stopColor={colors[idx]} stopOpacity={0.8} />
                  <stop offset="100%" stopColor={colors[idx]} stopOpacity={0.1} />
                </radialGradient>
              </defs>
              
              {Array.from({ length: 15 }).map((_, i) => {
                const r = (i + 1) * 4;
                return (
                  <circle
                    key={i}
                    cx={60}
                    cy={50}
                    r={r}
                    fill="none"
                    stroke={colors[idx]}
                    strokeWidth={0.5}
                    opacity={0.3}
                  />
                );
              })}
              
              <circle cx={60} cy={50} r={20} fill={`url(#bump-${idx})`} />
              <text x={60} y={85} textAnchor="middle" className="text-xs fill-slate-600">
                中心: ({sv.x.toFixed(1)}, {sv.y.toFixed(1)})
              </text>
            </svg>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      {/* 标题 */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">RBF</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">高斯核：基于径向基函数</h3>
            <p className="text-slate-500">Gaussian Kernel / RBF Kernel • 公式46-56 • 图21-26</p>
          </div>
        </div>
      </div>

      {/* 公式46 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 mb-8 border-2 border-red-200"
      >
        <div className="text-center">
          <div className="text-sm font-semibold text-red-700 mb-2">公式 46</div>
          <div className="text-2xl font-serif text-slate-800">
            K<sub>RBF</sub>(x, q) = exp(-γ||x - q||<sup>2</sup>)
          </div>
          <div className="mt-4 text-slate-600">
            γ {'>'} 0 决定高斯核函数曲面的开口大小，也称<strong>径向基函数核(RBF kernel)</strong>
          </div>
        </div>
      </motion.div>

      {/* 图21: γ参数效应 */}
      <div className="mb-8 bg-slate-50 rounded-xl p-6">
        <h4 className="text-lg font-bold text-slate-800 mb-4">图21. γ决定高斯核函数曲面的开口大小</h4>
        <div className="mb-4">
          <div className="text-sm text-slate-600 mb-2">
            对于单特征(D=1)且q=0时，公式47: K<sub>RBF</sub>(x, 0) = exp(-γx²)
          </div>
        </div>
        {renderGammaEffect()}
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <div className="font-bold text-blue-900 mb-1">γ 值较小 (0.25-0.75)</div>
            <div className="text-blue-800 text-xs">曲线平缓，影响范围广，模型简单</div>
          </div>
          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
            <div className="font-bold text-red-900 mb-1">γ 值较大 (1.5-2.0)</div>
            <div className="text-red-800 text-xs">曲线陡峭，影响范围窄，模型复杂</div>
          </div>
        </div>
      </div>

      {/* 公式48-52: 映射函数推导 */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-slate-800 mb-4">📐 试着找到映射函数</h4>
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
          <div className="space-y-4 text-sm text-slate-700">
            <div>
              <div className="font-semibold text-purple-900 mb-2">当 γ = 1/2 时 (公式48):</div>
              <div className="bg-white rounded-lg p-3 font-mono text-xs overflow-x-auto">
                K<sub>RBF</sub>(x,q) = exp(-½||x-q||²) = exp(-½(||x||² + ||q||² - 2x·q))
              </div>
            </div>
            <div>
              <div className="font-semibold text-purple-900 mb-2">对 exp(x·q) 泰勒展开 (公式49):</div>
              <div className="bg-white rounded-lg p-3 font-mono text-xs">
                exp(x·q) = Σ (x·q)<sup>j</sup>/j! = 1 + x·q + (x·q)²/2 + ...
              </div>
              <div className="mt-2 text-xs text-slate-600">
                可以发现 exp(x·q) 展开得到<strong>无限项</strong>
              </div>
            </div>
            <div>
              <div className="font-semibold text-purple-900 mb-2">结论 (公式51-52):</div>
              <div className="bg-white rounded-lg p-3 text-xs">
                高斯核经过泰勒展开后，实际上映射函数<strong>有无穷项</strong>。
                本书后文还会用到核技巧，两个映射函数可以记做：
                <div className="mt-2 font-mono">
                  φ(x) = exp(-½||x||²)[1, x₁, x₂, x₁²/√2, x₂²/√2, x₁x₂, ...]
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 公式53-56: 决策边界解析式 */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-slate-800 mb-4">🎯 决策边界解析式</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="text-sm font-semibold text-blue-900 mb-2">公式53-54</div>
            <div className="text-xs text-slate-700 mb-2">
              高斯核SVM的决策边界解析式：
            </div>
            <div className="bg-white rounded p-2 font-mono text-xs overflow-x-auto">
              f(x) = Σ λ<sub>i</sub>y<sup>(i)</sup> exp(-γ||x<sup>(i)</sup> - x||²) + b = 0
            </div>
            <div className="mt-2 text-xs text-slate-600">
              用 n 个 f<sub>i</sub>(x) 函数构造 f(x)
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-sm font-semibold text-green-900 mb-2">公式55-56</div>
            <div className="text-xs text-slate-700 mb-2">
              单个高斯钟形曲面：
            </div>
            <div className="bg-white rounded p-2 font-mono text-xs overflow-x-auto">
              f<sub>i</sub>(x) = λ<sub>i</sub>y<sup>(i)</sup> exp(-γ||x<sup>(i)</sup> - x||²)
            </div>
            <div className="mt-2 text-xs text-slate-600">
              对于D=2，f<sub>i</sub>(x) = λ<sub>i</sub>y<sup>(i)</sup> exp(-γ((x₁-x<sub>i,1</sub>)² + (x₂-x<sub>i,2</sub>)²))
            </div>
          </div>
        </div>
      </div>

      {/* 图22: 高斯钟形曲面叠加 */}
      {showHypersurf && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border-2 border-amber-200"
        >
          <h4 className="text-lg font-bold text-slate-800 mb-4">
            图22. 高斯核SVM决策曲面由n个"高斯钟形曲面"构造
          </h4>
          <div className="text-sm text-slate-700 mb-4">
            每个支持向量对应一个<strong>高斯钟形曲面</strong> f<sub>i</sub>(x)，
            (x<sub>i,1</sub>, x<sub>i,2</sub>) 决定曲面中心位置，
            γ 决定曲面"陡度"，λ<sub>i</sub>y<sup>(i)</sup> 决定曲面高矮。
          </div>
          {renderGaussianBumps()}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-2 border border-amber-300">
              <span className="text-sm font-semibold text-slate-700">
                f₁(x) + f₂(x) + f₃(x) + f₄(x) + f₅(x) + f₆(x) = f(x)
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* 控制选项 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-slate-800">图23-25. 分类结果</h4>
          <button
            onClick={() => setShowHypersurf(!showHypersurf)}
            className="px-4 py-2 bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition-colors text-sm font-medium"
          >
            {showHypersurf ? '隐藏' : '显示'}高斯钟形曲面分解
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              γ 参数: {gamma.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={gamma}
              onChange={(e) => setGamma(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1 (平缓)</span>
              <span>3.0 (陡峭)</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">数据集选择</label>
            <div className="flex gap-2">
              {[
                { value: 'linear' as DatasetType, label: '线性', icon: '📐' },
                { value: 'moons' as DatasetType, label: '月牙', icon: '🌙' },
                { value: 'circles' as DatasetType, label: '环形', icon: '⭕' }
              ].map(({ value, label, icon }) => (
                <button
                  key={value}
                  onClick={() => setSelectedDataset(value)}
                  className={`flex-1 p-2 rounded-lg border-2 transition-all ${
                    selectedDataset === value
                      ? 'border-red-500 bg-red-50'
                      : 'border-slate-200 bg-white hover:border-red-300'
                  }`}
                >
                  <div className="text-xl">{icon}</div>
                  <div className="text-xs font-semibold">{label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showContour}
              onChange={(e) => setShowContour(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示决策边界 (a)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={show3D}
              onChange={(e) => setShow3D(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-slate-700">显示3D曲面 (b)</span>
          </label>
        </div>
      </div>

      {/* 可视化区域 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* (a) 决策边界 */}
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
                  <pattern id="grid-rbf-vis" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid-rbf-vis)" />
                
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
                      fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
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
                {selectedDataset === 'linear' && '图23 (a): 线性可分数据，高斯核SVM'}
                {selectedDataset === 'moons' && '图24 (a): 月牙形数据，高斯核SVM'}
                {selectedDataset === 'circles' && '图25 (a): 环形数据，高斯核SVM'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* (b) 3D曲面 */}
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
                <rect x="0" y="250" width="400" height="150" fill="#f1f5f9" opacity="0.5" />
                
                {render3DSurface()}

                <line x1="50" y1="350" x2="350" y2="350" stroke="#64748b" strokeWidth={2} />
                <line x1="50" y1="350" x2="50" y2="100" stroke="#64748b" strokeWidth={2} />
                <text x="360" y="355" className="text-sm fill-slate-600">x₁</text>
                <text x="30" y="95" className="text-sm fill-slate-600">x₂</text>
                <text x="370" y="200" className="text-sm fill-slate-600">f(x)</text>

                <polygon points="345,345 355,340 355,350" fill="#64748b" />
                <polygon points="45,95 50,85 55,95" fill="#64748b" />
              </svg>
              <div className="text-center mt-2 text-xs text-slate-600">
                {selectedDataset === 'linear' && '图23 (b): 高斯核决策曲面'}
                {selectedDataset === 'moons' && '图24 (b): 高斯核决策曲面'}
                {selectedDataset === 'circles' && '图25 (b): 高斯核决策曲面'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
          <div className="font-bold text-green-900 mb-2">✅ RBF核优势</div>
          <ul className="text-sm text-green-800 space-y-1">
            <li>• <strong>首选非线性核</strong>：适用大多数问题</li>
            <li>• 参数少：只有γ需要调优</li>
            <li>• 决策边界光滑：相比多项式核更稳定</li>
            <li>• 无限维映射：理论表达能力强</li>
          </ul>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
          <div className="font-bold text-amber-900 mb-2">⚙️ γ参数选择</div>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• γ太小：欠拟合，决策边界过于平滑</li>
            <li>• γ太大：过拟合，对噪声过度敏感</li>
            <li>• 经验值：γ ≈ 1/n_features</li>
            <li>• 建议：通过交叉验证选择最优γ</li>
          </ul>
        </div>
      </div>

      {/* 实践建议 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="font-bold text-blue-900 mb-3">💡 实践建议：为何RBF核是首选？</div>
        <div className="text-sm text-blue-900 space-y-3">
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-blue-200">
            <strong>对于刚接触SVM的读者：</strong>高斯核是<strong>迷样的存在</strong>。
            它既简单又那么神秘。本节就帮助大家揭开高斯核的面纱一角。
          </div>
          <div>
            <strong>核函数选择流程：</strong>
            <ol className="mt-2 ml-4 space-y-1">
              <li>1. <strong>先试线性核</strong>：快速验证数据是否线性可分</li>
              <li>2. <strong>若效果不佳，首选RBF核</strong>：适用范围最广</li>
              <li>3. 多项式核：仅在特定领域知识提示时使用</li>
              <li>4. Sigmoid核：神经网络相关任务可尝试</li>
            </ol>
          </div>
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-blue-200">
            <strong>图26提示：</strong>可以发现高斯核SVM得到的决策边界异常光滑，
            分类效果远远好于前面的二次核和三次核。<strong>分类频频测更好</strong>好于前面介绍的多项式核。
          </div>
        </div>
      </div>
    </div>
  );
};

export default RBFKernelDemo;
