'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type KernelType = 'gaussian' | 'linear' | 'periodic';

export default function KernelComparison() {
  const [kernelType, setKernelType] = useState<KernelType>('gaussian');
  const [lengthScale, setLengthScale] = useState(1);
  const [variance, setVariance] = useState(1);
  const [period, setPeriod] = useState(4);

  const xRange = { min: -8, max: 8 };
  const numPoints = 50;

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const kernelFunction = (x1: number, x2: number) => {
    switch (kernelType) {
      case 'gaussian':
        return variance * Math.exp(-0.5 * Math.pow((x1 - x2) / lengthScale, 2));
      case 'linear':
        return variance * (x1 - 0) * (x2 - 0);
      case 'periodic':
        return variance * Math.exp(-2 * Math.pow(Math.sin(Math.PI * Math.abs(x1 - x2) / period), 2) / (lengthScale ** 2));
      default:
        return 0;
    }
  };

  const { covMatrix, xPoints, samples } = useMemo(() => {
    const xPoints = Array.from({ length: numPoints }, (_, i) => 
      xRange.min + (i / (numPoints - 1)) * (xRange.max - xRange.min)
    );

    const covMatrix = xPoints.map(xi => 
      xPoints.map(xj => kernelFunction(xi, xj))
    );

    const samples = Array.from({ length: 5 }, () => {
      const z = xPoints.map(() => randomNormal());
      return xPoints.map((_, i) => {
        let sum = 0;
        for (let j = 0; j <= i; j++) {
          sum += Math.sqrt(Math.max(covMatrix[i][j], 0)) * z[j];
        }
        return sum;
      });
    });

    return { covMatrix, xPoints, samples };
  }, [kernelType, lengthScale, variance, period]);

  const width = 1000;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };

  const heatmapSize = 350;
  const chartWidth = width - heatmapSize - padding.left - padding.right - 40;
  const chartHeight = height - padding.top - padding.bottom;

  const cellSize = (heatmapSize - 40) / numPoints;

  const yMin = Math.min(...samples.flat());
  const yMax = Math.max(...samples.flat());

  const xScale = (x: number) => padding.left + ((x - xRange.min) / (xRange.max - xRange.min)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const getKernelInfo = () => {
    switch (kernelType) {
      case 'gaussian':
        return {
          name: '高斯核（RBF）',
          formula: 'k(xᵢ, xⱼ) = σ² exp(-|xᵢ - xⱼ|²/(2l²))',
          desc: '平滑、无限可微，适合建模复杂非线性函数',
          color: 'from-purple-500 to-pink-500'
        };
      case 'linear':
        return {
          name: '线性核',
          formula: 'k(xᵢ, xⱼ) = σ²(xᵢ - c)(xⱼ - c)',
          desc: '适合线性关系数据，方差随距离增长',
          color: 'from-blue-500 to-cyan-500'
        };
      case 'periodic':
        return {
          name: '周期核',
          formula: 'k(xᵢ, xⱼ) = σ² exp(-2sin²(π|xᵢ - xⱼ|/p)/l²)',
          desc: '捕捉周期性模式，适合季节性数据',
          color: 'from-green-500 to-teal-500'
        };
    }
  };

  const info = getKernelInfo();

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className={`bg-gradient-to-r ${info.color} px-6 py-4`}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold text-white">
              核函数对比：形状如何影响预测
            </h3>
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-white/90 text-sm flex-1">
              {info.name} - {info.desc}
            </p>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 shrink-0">
              <div className="text-white text-xs font-mono whitespace-nowrap">
                {info.formula}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-3 gap-4">
          <button
            onClick={() => setKernelType('gaussian')}
            className={`p-4 rounded-xl border-2 transition-all ${
              kernelType === 'gaussian'
                ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-400 shadow-lg'
                : 'bg-white border-slate-200 hover:border-purple-300'
            }`}
          >
            <div className="font-bold text-slate-800 mb-2">🔵 高斯核（RBF）</div>
            <div className="text-xs text-slate-600">平滑、连续可微</div>
          </button>

          <button
            onClick={() => setKernelType('linear')}
            className={`p-4 rounded-xl border-2 transition-all ${
              kernelType === 'linear'
                ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-400 shadow-lg'
                : 'bg-white border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="font-bold text-slate-800 mb-2">📈 线性核</div>
            <div className="text-xs text-slate-600">线性趋势增长</div>
          </button>

          <button
            onClick={() => setKernelType('periodic')}
            className={`p-4 rounded-xl border-2 transition-all ${
              kernelType === 'periodic'
                ? 'bg-gradient-to-br from-green-50 to-teal-50 border-green-400 shadow-lg'
                : 'bg-white border-slate-200 hover:border-green-300'
            }`}
          >
            <div className="font-bold text-slate-800 mb-2">🔄 周期核</div>
            <div className="text-xs text-slate-600">捕捉周期模式</div>
          </button>
        </div>

        <div className="mb-6 grid md:grid-cols-3 gap-6">
          {kernelType !== 'linear' && (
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
                className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.5</span>
                <span>5.0</span>
              </div>
            </div>
          )}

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

          {kernelType === 'periodic' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  Period p = {period.toFixed(0)}
                </label>
              </div>
              <input
                type="range"
                min="2"
                max="8"
                step="1"
                value={period}
                onChange={(e) => setPeriod(parseFloat(e.target.value))}
                className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>2</span>
                <span>8</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              协方差矩阵 → 采样曲线
            </text>

            <g>
              {covMatrix.map((row, i) => (
                row.map((value, j) => {
                  const maxVal = Math.max(...covMatrix.flat());
                  const intensity = value / maxVal;
                  const color = `rgba(99, 102, 241, ${intensity})`;
                  
                  return (
                    <motion.rect
                      key={`${i}-${j}`}
                      x={padding.left + chartWidth + 40 + j * cellSize}
                      y={padding.top + i * cellSize}
                      width={cellSize - 1}
                      height={cellSize - 1}
                      fill={color}
                      stroke="#fff"
                      strokeWidth={0.5}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: (i + j) * 0.002 }}
                    />
                  );
                })
              ))}

              <text
                x={padding.left + chartWidth + 40 + heatmapSize / 2}
                y={padding.top - 10}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-semibold"
              >
                协方差矩阵 K
              </text>
            </g>

            <g>
              <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
              <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
              <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

              {samples.map((sample, idx) => (
                <motion.path
                  key={idx}
                  d={xPoints.map((x, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(sample[i])}`
                  ).join(' ')}
                  fill="none"
                  stroke={kernelType === 'gaussian' ? '#8b5cf6' : kernelType === 'linear' ? '#3b82f6' : '#10b981'}
                  strokeWidth={2}
                  opacity={0.6}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              ))}

              <text x={padding.left + chartWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                输入 x
              </text>
              <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                输出 y = GP(x)
              </text>

              <text
                x={padding.left + chartWidth / 2}
                y={padding.top - 10}
                textAnchor="middle"
                className="text-xs fill-slate-700 font-semibold"
              >
                先验采样曲线
              </text>
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
            <h4 className="font-bold text-purple-800 mb-4">🔵 高斯核特点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>平滑性：</strong>无限可微，曲线非常平滑</div>
              <div>• <strong>局部性：</strong>距离越远，相关性越弱</div>
              <div>• <strong>参数l：</strong>控制"影响范围"</div>
              <div>• <strong>应用：</strong>大多数非线性回归问题</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-4">📈 线性核特点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>趋势性：</strong>捕捉线性增长趋势</div>
              <div>• <strong>方差增长：</strong>离中心越远方差越大</div>
              <div>• <strong>非对称：</strong>协方差矩阵非对称分布</div>
              <div>• <strong>应用：</strong>线性回归、线性+非线性组合</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-4">🔄 周期核特点</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>周期性：</strong>捕捉重复模式</div>
              <div>• <strong>参数p：</strong>控制周期长度</div>
              <div>• <strong>周期协方差：</strong>矩阵呈现周期条纹</div>
              <div>• <strong>应用：</strong>季节性数据、周期信号</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-cyan-900 mb-2">核函数选择指南</div>
              <div className="text-xs text-cyan-800 space-y-1">
                <div>• <strong>不知道数据模式？</strong>首选高斯核（RBF），适应性最强</div>
                <div>• <strong>数据呈线性趋势？</strong>尝试线性核，或线性核+高斯核组合</div>
                <div>• <strong>数据有周期性？</strong>使用周期核，或周期核×高斯核</div>
                <div>• <strong>Length Scale的作用：</strong>l越大，相邻点相关性越强，曲线越平滑</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
