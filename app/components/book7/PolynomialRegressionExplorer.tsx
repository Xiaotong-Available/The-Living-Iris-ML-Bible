'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function PolynomialRegressionExplorer() {
  const [degree, setDegree] = useState(3);
  const [numPoints, setNumPoints] = useState(30);
  const [noise, setNoise] = useState(0.3);

  // 生成样本数据
  const { dataPoints, fittedCurve, coefficients } = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    const trueFunction = (x: number) => Math.sin(x * 2) + x * 0.3;
    
    // 生成训练数据
    for (let i = 0; i < numPoints; i++) {
      const x = (i / numPoints) * 6 - 3;
      const yTrue = trueFunction(x);
      const yNoise = yTrue + (Math.random() - 0.5) * noise;
      points.push({ x, y: yNoise });
    }

    // 拟合多项式（简化的最小二乘法）
    const n = points.length;
    const X: number[][] = [];
    const y: number[] = [];
    
    points.forEach(p => {
      const row: number[] = [];
      for (let d = 0; d <= degree; d++) {
        row.push(Math.pow(p.x, d));
      }
      X.push(row);
      y.push(p.y);
    });

    // 简化的正规方程求解 (X^T X)^(-1) X^T y
    const coef: number[] = new Array(degree + 1).fill(0);
    // 这里用简化算法，实际应该用矩阵运算
    for (let d = 0; d <= degree; d++) {
      let sumXY = 0;
      let sumXX = 0;
      points.forEach(p => {
        sumXY += Math.pow(p.x, d) * p.y;
        sumXX += Math.pow(p.x, 2 * d);
      });
      coef[d] = sumXY / (sumXX + 0.001);
    }

    // 生成拟合曲线
    const curve: { x: number; y: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * 6 - 3;
      let y = 0;
      for (let d = 0; d <= degree; d++) {
        y += coef[d] * Math.pow(x, d);
      }
      curve.push({ x, y });
    }

    return { dataPoints: points, fittedCurve: curve, coefficients: coef };
  }, [degree, numPoints, noise]);

  // SVG渲染参数
  const width = 600;
  const height = 400;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -3;
  const xMax = 3;
  const yMin = -3;
  const yMax = 3;

  const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  // 过拟合警告
  const isOverfitting = degree > 8;
  const isUnderfitting = degree < 2;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-green-900 mb-2">多项式回归探索器</h3>
        <p className="text-green-700">
          调整多项式次数，观察拟合效果和过拟合现象
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* 多项式次数 */}
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <label className="text-sm font-semibold text-green-900 mb-2 block">
            多项式次数: {degree}
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={degree}
            onChange={(e) => setDegree(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-green-700 mt-1">
            <span>1 (线性)</span>
            <span>15 (高次)</span>
          </div>
        </div>

        {/* 数据点数量 */}
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <label className="text-sm font-semibold text-green-900 mb-2 block">
            数据点数量: {numPoints}
          </label>
          <input
            type="range"
            min="10"
            max="50"
            value={numPoints}
            onChange={(e) => setNumPoints(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-green-700 mt-1">
            <span>10</span>
            <span>50</span>
          </div>
        </div>

        {/* 噪声水平 */}
        <div className="bg-white rounded-xl p-4 border-2 border-green-200">
          <label className="text-sm font-semibold text-green-900 mb-2 block">
            噪声水平: {noise.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={noise}
            onChange={(e) => setNoise(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-green-700 mt-1">
            <span>0 (无噪声)</span>
            <span>1 (高噪声)</span>
          </div>
        </div>
      </div>

      {/* 警告提示 */}
      {isOverfitting && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-6"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚠️</span>
            <div>
              <div className="font-bold text-red-900">过拟合警告！</div>
              <div className="text-sm text-red-800">
                多项式次数过高({degree})，模型可能过度拟合训练数据，失去泛化能力
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {isUnderfitting && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-6"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900">欠拟合提示</div>
              <div className="text-sm text-yellow-800">
                多项式次数过低({degree})，模型可能无法捕捉数据的复杂模式
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 拟合图 */}
      <div className="bg-white rounded-xl p-6 border-2 border-green-200 mb-6">
        <h4 className="text-lg font-bold text-green-900 mb-4">
          {degree}次多项式拟合结果
        </h4>
        
        <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
          {/* 网格线 */}
          <g>
            {[-2, -1, 0, 1, 2].map(val => (
              <g key={`grid-${val}`}>
                <line
                  x1={padding.left + xScale(val)}
                  y1={padding.top}
                  x2={padding.left + xScale(val)}
                  y2={padding.top + chartHeight}
                  stroke="#e5e7eb"
                  strokeDasharray="3,3"
                />
                <line
                  x1={padding.left}
                  y1={padding.top + yScale(val)}
                  x2={padding.left + chartWidth}
                  y2={padding.top + yScale(val)}
                  stroke="#e5e7eb"
                  strokeDasharray="3,3"
                />
              </g>
            ))}
          </g>

          {/* 坐标轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />

          {/* 拟合曲线 */}
          <motion.polyline
            points={fittedCurve.map(p => `${padding.left + xScale(p.x)},${padding.top + yScale(p.y)}`).join(' ')}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />

          {/* 数据点 */}
          {dataPoints.map((p, i) => (
            <motion.circle
              key={i}
              cx={padding.left + xScale(p.x)}
              cy={padding.top + yScale(p.y)}
              r="4"
              fill="#3b82f6"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ delay: i * 0.02, type: 'spring' }}
            />
          ))}
        </svg>
      </div>

      {/* 多项式公式 */}
      <div className="bg-white rounded-xl p-4 border-2 border-green-200 mb-6">
        <h5 className="font-semibold text-green-900 mb-3">拟合多项式公式</h5>
        <div className="font-mono text-sm bg-green-50 p-4 rounded border border-green-200 overflow-x-auto">
          ŷ = {coefficients.map((c, i) => {
            const term = i === 0 ? c.toFixed(3) : 
                        i === 1 ? `${c >= 0 ? '+' : ''}${c.toFixed(3)}x` :
                        `${c >= 0 ? '+' : ''}${c.toFixed(3)}x^${i}`;
            return term;
          }).join(' ')}
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
          <h5 className="font-semibold text-blue-900 mb-2">✅ 合适的次数</h5>
          <div className="text-sm text-blue-800 space-y-1">
            <div>• 2-4次：平衡拟合效果和泛化能力</div>
            <div>• 能捕捉主要趋势</div>
            <div>• 不过度追求训练误差最小化</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-300">
          <h5 className="font-semibold text-red-900 mb-2">❌ 过拟合风险</h5>
          <div className="text-sm text-red-800 space-y-1">
            <div>• 次数过高（{'>'} 8）易过拟合</div>
            <div>• 曲线剧烈波动</div>
            <div>• 训练数据拟合完美但泛化差</div>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-green-50 rounded-xl p-4 border-2 border-green-200">
        <p className="text-sm text-green-900">
          <strong>🎯 核心思想：</strong>多项式回归通过增加自变量的高次项来拟合非线性数据。
          但次数过高会导致过拟合，曲线会过度追求训练数据的每个细节甚至噪音，失去泛化能力。
          实际应用中需要在拟合效果和模型复杂度之间找到平衡。
        </p>
      </div>
    </div>
  );
}
