'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PolynomialRootsVisualizer = () => {
  const [selectedPoly, setSelectedPoly] = useState(0);

  // 预定义的多项式及其根
  const polynomials = [
    {
      name: 'x³ + 2x² - x - 2',
      coeffs: [1, 2, -1, -2],
      roots: [-2, -1, 1],
      factored: '(x + 2)(x + 1)(x - 1)',
      description: '三次多项式，三个实根'
    },
    {
      name: '-x³ + x',
      coeffs: [-1, 0, 1, 0],
      roots: [-1, 0, 1],
      factored: '-x(x + 1)(x - 1)',
      description: '三次多项式，对称的三个实根'
    },
    {
      name: 'x² - 4',
      coeffs: [1, 0, -4],
      roots: [-2, 2],
      factored: '(x + 2)(x - 2)',
      description: '二次多项式，两个实根'
    },
    {
      name: 'x² + 1',
      coeffs: [1, 0, 1],
      roots: [],
      complexRoots: [{ real: 0, imag: 1 }, { real: 0, imag: -1 }],
      factored: '(x - i)(x + i)',
      description: '二次多项式，两个纯虚根'
    }
  ];

  const poly = polynomials[selectedPoly];

  // 计算多项式在x处的值
  const evaluatePolynomial = (x: number, coeffs: number[]): number => {
    let result = 0;
    const n = coeffs.length - 1;
    for (let i = 0; i <= n; i++) {
      result += coeffs[i] * Math.pow(x, n - i);
    }
    return result;
  };

  // 生成曲线数据
  const generateCurve = () => {
    const points: { x: number; y: number }[] = [];
    const xMin = -3;
    const xMax = 3;
    const step = 0.1;
    
    for (let x = xMin; x <= xMax; x += step) {
      const y = evaluatePolynomial(x, poly.coeffs);
      points.push({ x, y });
    }
    return points;
  };

  const curvePoints = generateCurve();
  
  // SVG参数
  const width = 500;
  const height = 300;
  const padding = 40;
  const xMin = -3;
  const xMax = 3;
  const yMin = Math.min(...curvePoints.map(p => p.y), -5);
  const yMax = Math.max(...curvePoints.map(p => p.y), 5);

  const xScale = (x: number) => padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const yScale = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);

  const pathD = curvePoints.map((p, i) => 
    `${i === 0 ? 'M' : 'L'} ${xScale(p.x)} ${yScale(p.y)}`
  ).join(' ');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          多项式求根可视化
        </h3>
        <p className="text-slate-600">
          观察多项式函数的图像与根的关系
        </p>
      </div>

      {/* 多项式选择 */}
      <div className="mb-6 p-4 bg-slate-50 rounded-lg">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">选择多项式</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {polynomials.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedPoly(idx)}
              className={`p-3 rounded-lg text-left transition-all ${
                selectedPoly === idx
                  ? 'bg-blue-600 text-white scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
              }`}
            >
              <div className="font-mono text-xs mb-1">{p.name}</div>
              <div className="text-xs opacity-80">{p.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 函数图像 */}
        <div className="bg-slate-50 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-slate-700 mb-3">函数图像</h4>
          <svg width={width} height={height} className="w-full h-auto">
            {/* 坐标轴 */}
            <line
              x1={padding}
              y1={yScale(0)}
              x2={width - padding}
              y2={yScale(0)}
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1={xScale(0)}
              y1={padding}
              x2={xScale(0)}
              y2={height - padding}
              stroke="#94a3b8"
              strokeWidth="2"
            />

            {/* 网格线 */}
            {[-2, -1, 1, 2].map(x => (
              <line
                key={`vgrid-${x}`}
                x1={xScale(x)}
                y1={padding}
                x2={xScale(x)}
                y2={height - padding}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}

            {/* 函数曲线 */}
            <motion.path
              d={pathD}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {/* 根标记 */}
            {poly.roots && poly.roots.map((root, idx) => (
              <motion.g key={idx}>
                <motion.circle
                  cx={xScale(root)}
                  cy={yScale(0)}
                  r="6"
                  fill="#ef4444"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + idx * 0.2 }}
                />
                <motion.line
                  x1={xScale(root)}
                  y1={yScale(0)}
                  x2={xScale(root)}
                  y2={height - padding + 20}
                  stroke="#ef4444"
                  strokeWidth="1"
                  strokeDasharray="4 2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + idx * 0.2 }}
                />
                <text
                  x={xScale(root)}
                  y={height - padding + 30}
                  fontSize="12"
                  fill="#ef4444"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  x={root}
                </text>
              </motion.g>
            ))}

            {/* 坐标轴标签 */}
            <text x={width / 2} y={height - 5} fontSize="12" fill="#64748b" textAnchor="middle">
              x
            </text>
            <text x={15} y={height / 2} fontSize="12" fill="#64748b" textAnchor="middle">
              y
            </text>

            {/* 刻度 */}
            {[-2, -1, 1, 2].map(x => (
              <text
                key={`xlabel-${x}`}
                x={xScale(x)}
                y={yScale(0) + 15}
                fontSize="10"
                fill="#64748b"
                textAnchor="middle"
              >
                {x}
              </text>
            ))}
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-blue-900 mb-3">多项式表达式</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-mono text-lg text-center text-blue-700 mb-2">
                f(x) = {poly.name}
              </div>
              <div className="text-xs text-slate-600 text-center">
                次数: {poly.coeffs.length - 1}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">因式分解</h4>
            <div className="bg-white p-3 rounded font-mono text-center text-purple-700">
              {poly.factored}
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-red-900 mb-3">根 (Roots)</h4>
            {poly.roots && poly.roots.length > 0 ? (
              <div className="space-y-2">
                {poly.roots.map((root, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-white p-3 rounded flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <span className="text-sm text-slate-600">x<sub>{idx + 1}</sub> =</span>
                    <span className="font-mono text-lg font-bold text-red-700">{root}</span>
                    <div className="text-xs text-slate-500">
                      f({root}) = 0
                    </div>
                  </motion.div>
                ))}
                <div className="text-xs text-slate-600 mt-2">
                  共 {poly.roots.length} 个实根
                </div>
              </div>
            ) : poly.complexRoots ? (
              <div className="space-y-2">
                {poly.complexRoots.map((root, idx) => (
                  <div key={idx} className="bg-white p-3 rounded">
                    <div className="font-mono text-sm text-center">
                      x<sub>{idx + 1}</sub> = {root.real === 0 ? '' : root.real}
                      {root.imag > 0 ? '+' : ''}{root.imag}i
                    </div>
                  </div>
                ))}
                <div className="text-xs text-orange-600 mt-2">
                  ⚠️ 复数根（在实数轴上无交点）
                </div>
              </div>
            ) : (
              <div className="text-sm text-slate-500">无根</div>
            )}
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">系数列表</h4>
            <div className="bg-white p-3 rounded">
              <div className="font-mono text-xs">
                {poly.coeffs.map((c, i) => {
                  const power = poly.coeffs.length - 1 - i;
                  return (
                    <span key={i}>
                      {c > 0 && i > 0 && '+ '}
                      {c < 0 && '- '}
                      {Math.abs(c) !== 1 || power === 0 ? Math.abs(c) : ''}
                      {power > 0 && 'x'}
                      {power > 1 && <sup>{power}</sup>}
                      {i < poly.coeffs.length - 1 && ' '}
                    </span>
                  );
                })}
              </div>
              <div className="text-xs text-slate-600 mt-2">
                系数数组: [{poly.coeffs.join(', ')}]
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-yellow-900 mb-2">求根方法</h4>
            <div className="text-xs space-y-1 text-yellow-800">
              <div>• 符号法：sympy.solve()</div>
              <div>• 数值法：numpy.roots()</div>
              <div>• 因式分解法：手动分解</div>
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 多项式根的几何意义：</strong>
        多项式的根就是函数图像与x轴的交点。实根对应图像与x轴的实际交点，
        复根则表示函数在实数范围内不与x轴相交。根的个数等于多项式的次数（代数基本定理）。
      </div>
    </div>
  );
};

export default PolynomialRootsVisualizer;
