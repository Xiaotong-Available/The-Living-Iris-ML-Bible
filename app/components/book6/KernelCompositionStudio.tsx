'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

type KernelType = 'gaussian' | 'linear' | 'periodic';
type CompositionType = 'multiply' | 'add';

export default function KernelCompositionStudio() {
  const [kernel1, setKernel1] = useState<KernelType>('gaussian');
  const [kernel2, setKernel2] = useState<KernelType>('linear');
  const [composition, setComposition] = useState<CompositionType>('multiply');
  const [lengthScale, setLengthScale] = useState(1);
  const [period, setPeriod] = useState(4);

  const xRange = { min: -8, max: 8 };
  const numPoints = 50;

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const getKernel = (type: KernelType) => {
    return (x1: number, x2: number) => {
      switch (type) {
        case 'gaussian':
          return Math.exp(-0.5 * Math.pow((x1 - x2) / lengthScale, 2));
        case 'linear':
          return (x1 - 0) * (x2 - 0);
        case 'periodic':
          return Math.exp(-2 * Math.pow(Math.sin(Math.PI * Math.abs(x1 - x2) / period), 2) / (lengthScale ** 2));
      }
    };
  };

  const { covMatrix1, covMatrix2, covMatrixComposed, xPoints, samples } = useMemo(() => {
    const xPoints = Array.from({ length: numPoints }, (_, i) => 
      xRange.min + (i / (numPoints - 1)) * (xRange.max - xRange.min)
    );

    const k1 = getKernel(kernel1);
    const k2 = getKernel(kernel2);

    const covMatrix1 = xPoints.map(xi => xPoints.map(xj => k1(xi, xj)));
    const covMatrix2 = xPoints.map(xi => xPoints.map(xj => k2(xi, xj)));
    
    const covMatrixComposed = xPoints.map((xi, i) => 
      xPoints.map((xj, j) => {
        if (composition === 'multiply') {
          return covMatrix1[i][j] * covMatrix2[i][j];
        } else {
          return covMatrix1[i][j] + covMatrix2[i][j];
        }
      })
    );

    const samples = Array.from({ length: 5 }, () => {
      const z = xPoints.map(() => randomNormal());
      return xPoints.map((_, i) => {
        let sum = 0;
        for (let j = 0; j <= i; j++) {
          sum += Math.sqrt(Math.max(covMatrixComposed[i][j], 0)) * z[j];
        }
        return sum;
      });
    });

    return { covMatrix1, covMatrix2, covMatrixComposed, xPoints, samples };
  }, [kernel1, kernel2, composition, lengthScale, period]);

  const width = 1000;
  const height = 600;
  const padding = { top: 40, right: 20, bottom: 60, left: 60 };

  const heatmapSize = 200;
  const gap = 20;
  const chartHeight = height - padding.top - padding.bottom;

  const cellSize = (heatmapSize - 20) / numPoints;

  const yMin = Math.min(...samples.flat());
  const yMax = Math.max(...samples.flat());

  const xScale = (x: number) => padding.left + ((x - xRange.min) / (xRange.max - xRange.min)) * (width - padding.left - padding.right);
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const getKernelColor = (type: KernelType) => {
    switch (type) {
      case 'gaussian': return '#8b5cf6';
      case 'linear': return '#3b82f6';
      case 'periodic': return '#10b981';
    }
  };

  const getKernelName = (type: KernelType) => {
    switch (type) {
      case 'gaussian': return '高斯核';
      case 'linear': return '线性核';
      case 'periodic': return '周期核';
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              核函数组合工作室：构建复杂模式
            </h3>
            <p className="text-orange-100 text-sm">
              通过{composition === 'multiply' ? '乘法' : '加法'}组合核函数，建模更复杂的数据结构
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>{getKernelName(kernel1)} {composition === 'multiply' ? '×' : '+'} {getKernelName(kernel2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
            <h4 className="font-bold text-blue-800 mb-3">选择核函数 1</h4>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setKernel1('gaussian')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel1 === 'gaussian'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-purple-50'
                }`}
              >
                🔵 高斯核
              </button>
              <button
                onClick={() => setKernel1('linear')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel1 === 'linear'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-blue-50'
                }`}
              >
                📈 线性核
              </button>
              <button
                onClick={() => setKernel1('periodic')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel1 === 'periodic'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-green-50'
                }`}
              >
                🔄 周期核
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
            <h4 className="font-bold text-pink-800 mb-3">选择核函数 2</h4>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setKernel2('gaussian')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel2 === 'gaussian'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-purple-50'
                }`}
              >
                🔵 高斯核
              </button>
              <button
                onClick={() => setKernel2('linear')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel2 === 'linear'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-blue-50'
                }`}
              >
                📈 线性核
              </button>
              <button
                onClick={() => setKernel2('periodic')}
                className={`p-3 rounded-lg text-sm font-semibold transition-all ${
                  kernel2 === 'periodic'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-green-50'
                }`}
              >
                🔄 周期核
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 border border-orange-200">
          <h4 className="font-bold text-orange-800 mb-3">组合方式</h4>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setComposition('multiply')}
              className={`p-4 rounded-xl border-2 transition-all ${
                composition === 'multiply'
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white border-orange-500 shadow-lg'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
              }`}
            >
              <div className="font-bold mb-2">✖️ 乘法组合</div>
              <div className="text-xs opacity-90">k(x,x') = k₁(x,x') × k₂(x,x')</div>
              <div className="text-xs mt-2 opacity-80">结合两个核的特性</div>
            </button>
            <button
              onClick={() => setComposition('add')}
              className={`p-4 rounded-xl border-2 transition-all ${
                composition === 'add'
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white border-orange-500 shadow-lg'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
              }`}
            >
              <div className="font-bold mb-2">➕ 加法组合</div>
              <div className="text-xs opacity-90">k(x,x') = k₁(x,x') + k₂(x,x')</div>
              <div className="text-xs mt-2 opacity-80">叠加两个核的特性</div>
            </button>
          </div>
        </div>

        <div className="mb-6 grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                Length Scale l = {lengthScale.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.5"
              value={lengthScale}
              onChange={(e) => setLengthScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>3.0</span>
            </div>
          </div>

          {(kernel1 === 'periodic' || kernel2 === 'periodic') && (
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
              核函数组合过程可视化
            </text>

            <g transform={`translate(${padding.left + 10}, ${padding.top + 30})`}>
              {covMatrix1.map((row, i) => (
                row.map((value, j) => {
                  const maxVal = Math.max(...covMatrix1.flat());
                  const intensity = Math.abs(value) / maxVal;
                  return (
                    <rect
                      key={`k1-${i}-${j}`}
                      x={j * cellSize}
                      y={i * cellSize}
                      width={cellSize - 0.5}
                      height={cellSize - 0.5}
                      fill={`rgba(${kernel1 === 'gaussian' ? '139, 92, 246' : kernel1 === 'linear' ? '59, 130, 246' : '16, 185, 129'}, ${intensity})`}
                      stroke="#fff"
                      strokeWidth={0.3}
                    />
                  );
                })
              ))}
              <text x={heatmapSize / 2} y={-10} textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                K₁ ({getKernelName(kernel1)})
              </text>
            </g>

            <text x={padding.left + heatmapSize + gap + 30} y={padding.top + 30 + heatmapSize / 2} textAnchor="middle" className="text-2xl fill-slate-700">
              {composition === 'multiply' ? '×' : '+'}
            </text>

            <g transform={`translate(${padding.left + heatmapSize + gap + 70}, ${padding.top + 30})`}>
              {covMatrix2.map((row, i) => (
                row.map((value, j) => {
                  const maxVal = Math.max(...covMatrix2.flat());
                  const intensity = Math.abs(value) / maxVal;
                  return (
                    <rect
                      key={`k2-${i}-${j}`}
                      x={j * cellSize}
                      y={i * cellSize}
                      width={cellSize - 0.5}
                      height={cellSize - 0.5}
                      fill={`rgba(${kernel2 === 'gaussian' ? '139, 92, 246' : kernel2 === 'linear' ? '59, 130, 246' : '16, 185, 129'}, ${intensity})`}
                      stroke="#fff"
                      strokeWidth={0.3}
                    />
                  );
                })
              ))}
              <text x={heatmapSize / 2} y={-10} textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                K₂ ({getKernelName(kernel2)})
              </text>
            </g>

            <text x={padding.left + heatmapSize * 2 + gap * 2 + 100} y={padding.top + 30 + heatmapSize / 2} textAnchor="middle" className="text-2xl fill-slate-700">
              =
            </text>

            <g transform={`translate(${padding.left + heatmapSize * 2 + gap * 2 + 140}, ${padding.top + 30})`}>
              {covMatrixComposed.map((row, i) => (
                row.map((value, j) => {
                  const maxVal = Math.max(...covMatrixComposed.flat());
                  const intensity = Math.abs(value) / maxVal;
                  return (
                    <motion.rect
                      key={`composed-${i}-${j}`}
                      x={j * cellSize}
                      y={i * cellSize}
                      width={cellSize - 0.5}
                      height={cellSize - 0.5}
                      fill={`rgba(251, 146, 60, ${intensity})`}
                      stroke="#fff"
                      strokeWidth={0.3}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: (i + j) * 0.001 }}
                    />
                  );
                })
              ))}
              <text x={heatmapSize / 2} y={-10} textAnchor="middle" className="text-xs fill-orange-700 font-bold">
                组合结果
              </text>
            </g>

            <g transform={`translate(0, ${padding.top + 50 + heatmapSize})`}>
              <line x1={padding.left} y1={yScale(0)} x2={width - padding.right} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
              <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight - heatmapSize - 50} stroke="#94a3b8" strokeWidth={2} />
              <line x1={padding.left} y1={padding.top + chartHeight - heatmapSize - 50} x2={width - padding.right} y2={padding.top + chartHeight - heatmapSize - 50} stroke="#94a3b8" strokeWidth={2} />

              {samples.map((sample, idx) => (
                <motion.path
                  key={idx}
                  d={xPoints.map((x, i) => 
                    `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${yScale(sample[i])}`
                  ).join(' ')}
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth={2}
                  opacity={0.6}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              ))}

              <text x={(padding.left + width - padding.right) / 2} y={padding.top + chartHeight - heatmapSize - 30} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                输入 x
              </text>
              <text x={20} y={padding.top + (chartHeight - heatmapSize - 50) / 2} textAnchor="middle" transform={`rotate(-90, 20, ${padding.top + (chartHeight - heatmapSize - 50) / 2})`} className="text-xs fill-slate-600 font-medium">
                输出 y
              </text>

              <text x={(padding.left + width - padding.right) / 2} y={padding.top - 10} textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                组合核的采样曲线
              </text>
            </g>
          </svg>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200">
            <h4 className="font-bold text-orange-800 mb-4">✖️ 乘法组合应用</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>高斯核 × 线性核：</strong>局部非线性 + 全局趋势</div>
              <div>• <strong>高斯核 × 周期核：</strong>局部平滑 + 周期性</div>
              <div>• <strong>线性核 × 周期核：</strong>周期 + 线性增长</div>
              <div>• <strong>特点：</strong>结合两个核的优势，建模复杂模式</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-6 border border-yellow-200">
            <h4 className="font-bold text-yellow-800 mb-4">➕ 加法组合应用</h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div>• <strong>线性 + 高斯：</strong>长期趋势 + 局部波动</div>
              <div>• <strong>周期 + 高斯：</strong>季节性 + 噪声</div>
              <div>• <strong>多个高斯核：</strong>多尺度特征捕捉</div>
              <div>• <strong>特点：</strong>叠加不同特性，建模多层次结构</div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-600 text-xl">💡</span>
            <div>
              <div className="font-bold text-cyan-900 mb-2">组合策略建议</div>
              <div className="text-xs text-cyan-800 space-y-1">
                <div>• <strong>时间序列：</strong>周期核 + 高斯核，捕捉季节性和短期波动</div>
                <div>• <strong>增长数据：</strong>线性核 × 高斯核，建模随时间增长的非线性模式</div>
                <div>• <strong>复杂模式：</strong>尝试多种组合，使用交叉验证选择最佳</div>
                <div>• <strong>可解释性：</strong>乘法组合更易解释，加法组合更灵活</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
