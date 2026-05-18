'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type Point = { x: number; y: number };

export default function GaussianProcessExplorer() {
  const [samplePoints, setSamplePoints] = useState<Point[]>([
    { x: -4, y: -2 },
    { x: -1, y: 2 },
    { x: 3, y: 1 },
    { x: 5, y: -1 },
    { x: 7, y: 1 }
  ]);
  const [lengthScale, setLengthScale] = useState(1);
  const [variance, setVariance] = useState(1);
  const [noise, setNoise] = useState(0.1);
  const [showPrior, setShowPrior] = useState(false);

  const xRange = { min: -8, max: 8 };
  const numPredPoints = 100;

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const rbfKernel = (x1: number, x2: number) => {
    return variance * Math.exp(-0.5 * Math.pow((x1 - x2) / lengthScale, 2));
  };

  const predictionData = useMemo(() => {
    const xPred = Array.from({ length: numPredPoints }, (_, i) => 
      xRange.min + (i / (numPredPoints - 1)) * (xRange.max - xRange.min)
    );

    const x1 = samplePoints.map(p => p.x);
    const y1 = samplePoints.map(p => p.y);

    const K11 = x1.map(xi => x1.map(xj => rbfKernel(xi, xj) + (xi === xj ? noise ** 2 : 0)));
    const K22 = xPred.map(xi => xPred.map(xj => rbfKernel(xi, xj)));
    const K12 = x1.map(xi => xPred.map(xj => rbfKernel(xi, xj)));
    const K21 = K12[0].map((_, colIndex) => K12.map(row => row[colIndex]));

    const K11_inv = invertMatrix(K11);
    
    const mean = K21.map(row => 
      row.reduce((sum, val, idx) => sum + val * K11_inv[idx].reduce((s, v, j) => s + v * y1[j], 0), 0)
    );

    const covMatrix = K22.map((row, i) => 
      row.map((val, j) => {
        let sum = 0;
        for (let k = 0; k < K21[i].length; k++) {
          for (let l = 0; l < K12.length; l++) {
            sum += K21[i][k] * K11_inv[k][l] * K12[l][j];
          }
        }
        return val - sum;
      })
    );

    const std = covMatrix.map((row, i) => Math.sqrt(Math.max(row[i], 0)));

    const priorSamples = showPrior ? Array.from({ length: 5 }, () => {
      const z = xPred.map(() => randomNormal());
      return xPred.map((_, i) => {
        let sum = 0;
        for (let j = 0; j <= i; j++) {
          sum += Math.sqrt(Math.max(K22[i][j], 0)) * z[j];
        }
        return sum;
      });
    }) : [];

    return { xPred, mean, std, priorSamples };
  }, [samplePoints, lengthScale, variance, noise, showPrior]);

  function invertMatrix(matrix: number[][]): number[][] {
    const n = matrix.length;
    const augmented = matrix.map((row, i) => 
      [...row, ...Array(n).fill(0).map((_, j) => i === j ? 1 : 0)]
    );

    for (let i = 0; i < n; i++) {
      let maxRow = i;
      for (let k = i + 1; k < n; k++) {
        if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
          maxRow = k;
        }
      }
      [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];

      const pivot = augmented[i][i];
      if (Math.abs(pivot) < 1e-10) continue;
      
      for (let j = 0; j < 2 * n; j++) {
        augmented[i][j] /= pivot;
      }

      for (let k = 0; k < n; k++) {
        if (k !== i) {
          const factor = augmented[k][i];
          for (let j = 0; j < 2 * n; j++) {
            augmented[k][j] -= factor * augmented[i][j];
          }
        }
      }
    }

    return augmented.map(row => row.slice(n));
  }

  const width = 1000;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = -4;
  const yMax = 4;

  const xScale = (x: number) => padding.left + ((x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left - padding.left) / chartWidth) * (xRange.max - xRange.min) + xRange.min;
    const y = yMax - ((e.clientY - rect.top - padding.top) / chartHeight) * (yMax - yMin);
    
    if (x >= xRange.min && x <= xRange.max && y >= yMin && y <= yMax) {
      setSamplePoints([...samplePoints, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }]);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              高斯过程回归：从先验到后验
            </h3>
            <p className="text-purple-100 text-sm">
              点击图表添加样本点，观察不确定性如何减少
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>样本点: {samplePoints.length}</div>
              <div>l = {lengthScale.toFixed(1)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Length Scale l = {lengthScale.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={lengthScale}
              onChange={(e) => setLengthScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5 (不平滑)</span>
              <span>5.0 (平滑)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Variance σ² = {variance.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={variance}
              onChange={(e) => setVariance(parseFloat(e.target.value))}
              className="w-full h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>2.0</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Noise σ_ε = {noise.toFixed(2)}
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="0.5"
              step="0.05"
              value={noise}
              onChange={(e) => setNoise(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0 (无噪音)</span>
              <span>0.5</span>
            </div>
          </div>
        </div>

        <div className="mb-6 flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showPrior}
              onChange={(e) => setShowPrior(e.target.checked)}
              className="w-4 h-4 accent-purple-500"
            />
            显示先验采样（无数据时的预测）
          </label>
          <button
            onClick={() => setSamplePoints([])}
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
          >
            清除所有样本点
          </button>
        </div>

        <div className="flex justify-center mb-6">
          <svg 
            width={width} 
            height={height} 
            className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-white to-slate-50 cursor-crosshair"
            onClick={handleClick}
          >
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {showPrior ? '先验：无数据时的不确定性' : '后验：数据如何减少不确定性'}
            </text>

            <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {[-4, -2, 0, 2, 4].map((y) => (
              <g key={y}>
                <line x1={padding.left} y1={yScale(y)} x2={padding.left + chartWidth} y2={yScale(y)} stroke="#e5e7eb" strokeWidth={1} strokeDasharray="2,2" />
                <text x={padding.left - 10} y={yScale(y) + 4} textAnchor="end" className="text-xs fill-slate-600">
                  {y}
                </text>
              </g>
            ))}

            {!showPrior && (
              <>
                <motion.path
                  d={predictionData.xPred.map((x, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(predictionData.mean[i] + 2 * predictionData.std[i])}`
                  ).join(' ') + ' L ' + predictionData.xPred.slice().reverse().map((x, i) => 
                    `${xScale(x)} ${yScale(predictionData.mean[predictionData.xPred.length - 1 - i] - 2 * predictionData.std[predictionData.xPred.length - 1 - i])}`
                  ).join(' L ') + ' Z'}
                  fill="#a78bfa"
                  fillOpacity={0.15}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                <motion.path
                  d={predictionData.xPred.map((x, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(predictionData.mean[i] + predictionData.std[i])}`
                  ).join(' ') + ' L ' + predictionData.xPred.slice().reverse().map((x, i) => 
                    `${xScale(x)} ${yScale(predictionData.mean[predictionData.xPred.length - 1 - i] - predictionData.std[predictionData.xPred.length - 1 - i])}`
                  ).join(' L ') + ' Z'}
                  fill="#a78bfa"
                  fillOpacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                <motion.path
                  d={predictionData.xPred.map((x, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(predictionData.mean[i])}`
                  ).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5 }}
                />
              </>
            )}

            {showPrior && predictionData.priorSamples.map((sample, idx) => (
              <motion.path
                key={idx}
                d={predictionData.xPred.map((x, i) => 
                  `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(sample[i])}`
                ).join(' ')}
                fill="none"
                stroke="#a78bfa"
                strokeWidth={1.5}
                opacity={0.4}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              />
            ))}

            {samplePoints.map((point, idx) => (
              <motion.g key={idx}>
                <motion.circle
                  cx={xScale(point.x)}
                  cy={yScale(point.y)}
                  r={6}
                  fill="#ef4444"
                  stroke="#fff"
                  strokeWidth={2}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
                <motion.line
                  x1={xScale(point.x)}
                  y1={padding.top}
                  x2={xScale(point.x)}
                  y2={padding.top + chartHeight}
                  stroke="#ef4444"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.g>
            ))}

            <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
              输入 x
            </text>
            <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
              输出 y = GP(x)
            </text>

            <g transform={`translate(${padding.left + chartWidth - 120}, ${padding.top + 10})`}>
              <rect x={0} y={0} width={115} height={showPrior ? 80 : 100} fill="white" fillOpacity={0.95} stroke="#cbd5e1" strokeWidth={1} rx={4} />
              <text x={8} y={18} className="text-xs fill-slate-700 font-semibold">图例</text>
              {!showPrior && (
                <>
                  <line x1={8} y1={33} x2={28} y2={33} stroke="#8b5cf6" strokeWidth={3} />
                  <text x={35} y={37} className="text-xs fill-slate-600">后验均值</text>
                  <rect x={8} y={43} width={20} height={10} fill="#a78bfa" fillOpacity={0.3} />
                  <text x={35} y={51} className="text-xs fill-slate-600">±1σ</text>
                  <rect x={8} y={58} width={20} height={10} fill="#a78bfa" fillOpacity={0.15} />
                  <text x={35} y={66} className="text-xs fill-slate-600">±2σ</text>
                  <circle cx={18} cy={80} r={4} fill="#ef4444" stroke="#fff" strokeWidth={1} />
                  <text x={35} y={84} className="text-xs fill-slate-600">样本点</text>
                </>
              )}
              {showPrior && (
                <>
                  <line x1={8} y1={33} x2={28} y2={33} stroke="#a78bfa" strokeWidth={1.5} opacity={0.6} />
                  <text x={35} y={37} className="text-xs fill-slate-600">先验采样</text>
                  <text x={8} y={55} className="text-[10px] fill-slate-500">多条可能的</text>
                  <text x={8} y={68} className="text-[10px] fill-slate-500">函数轨迹</text>
                </>
              )}
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🎯 核心概念</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>先验：</strong>无数据时，预测可以是任何平滑函数</div>
              <div>• <strong>后验：</strong>引入数据后，不确定性大幅降低</div>
              <div>• <strong>核函数：</strong>RBF核定义点之间的相似性</div>
              <div>• <strong>Length Scale l：</strong>控制平滑度，l越大越平滑</div>
              <div>• <strong>不确定性带：</strong>远离数据点的位置不确定性增大</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📐 贝叶斯更新公式</h4>
            <div className="bg-white rounded-lg p-4 mb-3">
              <div className="text-xs text-slate-600 mb-2">后验均值：</div>
              <div className="font-mono text-xs text-center">
                μ<sub>post</sub> = K<sub>21</sub>K<sub>11</sub><sup>-1</sup>(y<sub>1</sub> - μ<sub>1</sub>) + μ<sub>2</sub>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-xs text-slate-600 mb-2">后验协方差：</div>
              <div className="font-mono text-xs text-center">
                Σ<sub>post</sub> = K<sub>22</sub> - K<sub>21</sub>K<sub>11</sub><sup>-1</sup>K<sub>12</sub>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">交互提示</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• 点击图表任意位置添加样本点，观察"丝带收紧"效果</div>
                <div>• 勾选"显示先验采样"，看无数据时的不确定性</div>
                <div>• 调大Length Scale，曲线变得更平滑</div>
                <div>• 增加噪音参数，样本点处不确定性不再降为0</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
