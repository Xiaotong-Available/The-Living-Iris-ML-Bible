'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DatasetType = 'linear' | 'moons' | 'circles';

const SigmoidKernelDemo: React.FC = () => {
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

  const sigmoidKernel = (x1: number, y1: number, x2: number, y2: number): number => {
    const dotProduct = x1 * x2 + y1 * y2;
    return Math.tanh(gamma * dotProduct);
  };

  const sigmoidDecision = (x: number, y: number): number => {
    let sum = 0;
    const supportVectors = dataset.filter((_, i) => i % 10 === 0).slice(0, 6);
    
    supportVectors.forEach((sv) => {
      const lambda = sv.label;
      const kernel = sigmoidKernel(x, y, sv.x, sv.y);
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
        const y = Math.tanh(g * x);
        const px = padding + ((x + 3) / 6) * (width - 2 * padding);
        const py = height / 2 - y * (height / 2 - padding);
        points.push(i === 0 ? `M ${px} ${py}` : `L ${px} ${py}`);
      }
      return { path: points.join(' '), gamma: g };
    });

    const colors = ['#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#dc2626'];

    return (
      <svg width={width} height={height} className="mx-auto">
        <defs>
          <pattern id="grid-sigmoid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid-sigmoid)" />
        
        <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} 
              stroke="#64748b" strokeWidth={2} />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} 
              stroke="#64748b" strokeWidth={2} />
        
        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-sm fill-slate-600">x</text>
        <text x={15} y={padding} textAnchor="middle" className="text-sm fill-slate-600">
          tanh(γx)
        </text>

        <line x1={padding} y1={height / 2 - 80} x2={width - padding} y2={height / 2 - 80}
              stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 2" opacity={0.5} />
        <text x={width - padding + 20} y={height / 2 - 75} className="text-xs fill-slate-500">y=1</text>
        
        <line x1={padding} y1={height / 2 + 80} x2={width - padding} y2={height / 2 + 80}
              stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 2" opacity={0.5} />
        <text x={width - padding + 20} y={height / 2 + 85} className="text-xs fill-slate-500">y=-1</text>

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
          const val = sigmoidDecision(x, y);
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
        const color = level === 0 ? '#000' : (level > 0 ? '#f97316' : '#06b6d4');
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

        const z1 = sigmoidDecision(x1, y1);
        const z2 = sigmoidDecision(x2, y1);
        const z3 = sigmoidDecision(x2, y2);
        const z4 = sigmoidDecision(x1, y2);

        const zAvg = (z1 + z2 + z3 + z4) / 4;
        const color = zAvg > 0 
          ? `rgba(249, 115, 22, ${0.3 + Math.min(Math.abs(zAvg) * 0.5, 0.6)})` 
          : `rgba(6, 182, 212, ${0.3 + Math.min(Math.abs(zAvg) * 0.5, 0.6)})`;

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

  const renderSigmoidCurves = () => {
    const supportVectors = dataset.filter((_, i) => i % 10 === 0).slice(0, 6);
    const colors = ['#f97316', '#fb923c', '#fdba74', '#06b6d4', '#22d3ee', '#67e8f9'];
    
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
              f<sub>{idx + 1}</sub>(x) - 第{idx + 1}个sigmoid曲面
            </div>
            <svg width="120" height="100" className="mx-auto">
              <defs>
                <linearGradient id={`sigmoid-grad-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={colors[idx]} stopOpacity={0.8} />
                  <stop offset="100%" stopColor={colors[idx]} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              
              {Array.from({ length: 20 }).map((_, i) => {
                const points: string[] = [];
                const level = (i - 10) * 0.15;
                for (let j = 0; j <= 40; j++) {
                  const x = (j / 40) * 4 - 2;
                  const y = Math.tanh(gamma * x) - level;
                  const px = 10 + (j / 40) * 100;
                  const py = 50 - y * 30;
                  points.push(j === 0 ? `M ${px} ${py}` : `L ${px} ${py}`);
                }
                return (
                  <path
                    key={i}
                    d={points.join(' ')}
                    fill="none"
                    stroke={colors[idx]}
                    strokeWidth={0.5}
                    opacity={0.3}
                  />
                );
              })}
              
              <rect x={10} y={20} width={100} height={60} fill={`url(#sigmoid-grad-${idx})`} opacity={0.3} />
              <text x={60} y={90} textAnchor="middle" className="text-xs fill-slate-600">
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
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">S</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Sigmoid核</h3>
            <p className="text-slate-500">Sigmoid Kernel / S形核 • 公式57-61 • 图27-31</p>
          </div>
        </div>
      </div>

      {/* 公式57 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-orange-50 to-cyan-50 rounded-xl p-6 mb-8 border-2 border-orange-200"
      >
        <div className="text-center">
          <div className="text-sm font-semibold text-orange-700 mb-2">公式 57</div>
          <div className="text-2xl font-serif text-slate-800">
            K<sub>Sigmoid</sub>(x, q) = tanh(γx·q + r)
          </div>
          <div className="mt-4 text-slate-600">
            其中，tanh() 为<strong>双曲正切函数(hyperbolic tangent)</strong>，也叫<strong>S形核</strong>
          </div>
        </div>
      </motion.div>

      {/* 图27: γ参数效应 */}
      <div className="mb-8 bg-slate-50 rounded-xl p-6">
        <h4 className="text-lg font-bold text-slate-800 mb-4">图27. γ影响双曲正切函数形状</h4>
        <div className="mb-4">
          <div className="text-sm text-slate-600 mb-2">
            对于单特征(D=1)且q=1, r=0时，公式58: K<sub>Sigmoid</sub>(x, 1) = tanh(γx)
          </div>
          <div className="text-xs text-slate-500 mb-2">
            从书第一本数学部分介绍双曲正切函数。图27给出γ如何影响sigmoid核曲线。
            tanh()是机器学习的常客，比如在神经网络中tanh()是常用的<strong>激励函数</strong>之一。
          </div>
        </div>
        {renderGammaEffect()}
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <div className="font-bold text-blue-900 mb-1">γ 值较小 (0.25-0.75)</div>
            <div className="text-blue-800 text-xs">曲线平缓，接近线性，模型简单</div>
          </div>
          <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
            <div className="font-bold text-orange-900 mb-1">γ 值较大 (1.5-2.0)</div>
            <div className="text-orange-800 text-xs">曲线陡峭，快速从-1跳到+1</div>
          </div>
        </div>
      </div>

      {/* 公式59-61: 决策边界解析式 */}
      <div className="mb-8">
        <h4 className="text-lg font-bold text-slate-800 mb-4">🎯 决策边界解析式</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <div className="text-sm font-semibold text-orange-900 mb-2">公式59-60</div>
            <div className="text-xs text-slate-700 mb-2">
              Sigmoid核SVM决策边界解析式如下：
            </div>
            <div className="bg-white rounded p-2 font-mono text-xs overflow-x-auto">
              f(x) = Σ (λ<sub>i</sub>y<sup>(i)</sup> tanh(γx<sup>(i)</sup>·x + r)) + b = 0
            </div>
            <div className="mt-2 text-xs text-slate-600">
              和前文一样，f(x) 可以由 n 个 f<sub>i</sub>(x) 构造
            </div>
          </div>
          <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
            <div className="text-sm font-semibold text-cyan-900 mb-2">公式61</div>
            <div className="text-xs text-slate-700 mb-2">
              单个sigmoid曲面：
            </div>
            <div className="bg-white rounded p-2 font-mono text-xs overflow-x-auto">
              f<sub>i</sub>(x) = λ<sub>i</sub>y<sup>(i)</sup> tanh(γx<sup>(i)</sup>·x + r)
            </div>
            <div className="mt-2 text-xs text-slate-600">
              如图28所示，sigmoid核曲面可以由若干sigmoid曲面构造得到
            </div>
          </div>
        </div>
      </div>

      {/* 图28: sigmoid曲面叠加 */}
      {showHypersurf && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border-2 border-amber-200"
        >
          <h4 className="text-lg font-bold text-slate-800 mb-4">
            图28. Sigmoid核曲面可以由若干sigmoid曲面构造得到
          </h4>
          <div className="text-sm text-slate-700 mb-4">
            每个支持向量对应一个<strong>sigmoid曲面</strong> f<sub>i</sub>(x)。
            与高斯核类似，sigmoid核能够构造复杂的曲面形状。
          </div>
          {renderSigmoidCurves()}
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
          <h4 className="text-lg font-bold text-slate-800">图29-31. 分类结果</h4>
          <button
            onClick={() => setShowHypersurf(!showHypersurf)}
            className="px-4 py-2 bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition-colors text-sm font-medium"
          >
            {showHypersurf ? '隐藏' : '显示'}sigmoid曲面分解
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
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-slate-200 bg-white hover:border-orange-300'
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
                  <pattern id="grid-sigmoid-vis" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid-sigmoid-vis)" />
                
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
                      fill={point.label === 1 ? '#f97316' : '#06b6d4'}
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
                {selectedDataset === 'linear' && '图29 (a): 线性可分数据，sigmoid核SVM'}
                {selectedDataset === 'moons' && '图30 (a): 月牙形数据，sigmoid核SVM'}
                {selectedDataset === 'circles' && '图31 (a): 环形数据，sigmoid核SVM'}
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
                {selectedDataset === 'linear' && '图29 (b): sigmoid核决策曲面'}
                {selectedDataset === 'moons' && '图30 (b): sigmoid核决策曲面'}
                {selectedDataset === 'circles' && '图31 (b): sigmoid核决策曲面'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 关键洞察 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500">
          <div className="font-bold text-blue-900 mb-2">✅ Sigmoid核特点</div>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• 来源于神经网络的激励函数</li>
            <li>• 决策边界类似神经网络的非线性</li>
            <li>• 能够构造比较复杂的曲面形状</li>
            <li>• 与tanh()激励函数关系密切</li>
          </ul>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border-l-4 border-amber-500">
          <div className="font-bold text-amber-900 mb-2">⚠️ 使用限制</div>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• 不总是满足Mercer条件(正定性)</li>
            <li>• 某些参数下不是有效核函数</li>
            <li>• 实际应用较少，多为理论研究</li>
            <li>• 通常RBF核效果更好</li>
          </ul>
        </div>
      </div>

      {/* 实践建议 */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="font-bold text-purple-900 mb-3">💡 实践建议与核函数总结</div>
        <div className="text-sm text-purple-900 space-y-3">
          <div>
            <strong>Sigmoid核的特殊性：</strong>
            <div className="mt-1 ml-4 text-xs space-y-1">
              <p>• 图29、图30和图31展示为sigmoid核SVM解决三组样本数据分类结果。</p>
              <p>• 类似高斯核，sigmoid核能够构造比较复杂的曲面形状。</p>
            </div>
          </div>
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-purple-200">
            <strong>核函数选择总结：</strong>
            <ol className="mt-2 ml-4 space-y-1 text-xs">
              <li>1. <strong>线性核</strong>：首选，适合线性可分或高维数据</li>
              <li>2. <strong>RBF核</strong>：非线性问题的首选，适用范围最广</li>
              <li>3. <strong>多项式核(d=2,3)</strong>：特定问题可尝试，需防止过拟合</li>
              <li>4. <strong>Sigmoid核</strong>：神经网络相关任务，实际应用较少</li>
            </ol>
          </div>
          <div className="bg-white bg-opacity-50 rounded-lg p-3 border border-purple-200">
            <strong>代码实践提示：</strong>
            <div className="mt-2 text-xs">
              代码 Bk7_Ch12_01.ipynb 可以获得本章线性可分、月牙形和环形数据，
              并且利用线性核、多项式核、高斯核和sigmoid核求解这三类数据分类。
              下面聊聊其中关键词句。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SigmoidKernelDemo;
