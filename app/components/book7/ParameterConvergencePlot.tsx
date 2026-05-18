'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ParameterConvergencePlot: React.FC = () => {
  const [selectedPlot, setSelectedPlot] = useState<'loglikelihood' | 'alpha' | 'mu' | 'sigma'>('loglikelihood');
  const [currentIteration, setCurrentIteration] = useState(36);
  const [is2D, setIs2D] = useState(false);

  const generate1DData = (maxIter: number) => {
    const iterations = Array.from({ length: maxIter + 1 }, (_, i) => i);
    const t = iterations.map(i => Math.min(i / maxIter, 1));
    
    const logLikelihood = t.map(v => -2.5 + 0.7768 * (1 - Math.pow(1 - v, 2)));
    const alpha1 = t.map(v => 0.5 + (-0.09) * (1 - Math.pow(1 - v, 3)));
    const alpha2 = t.map(v => 0.5 + 0.09 * (1 - Math.pow(1 - v, 3)));
    const mu1 = t.map(v => -1 + (-0.325) * (1 - Math.pow(1 - v, 2)));
    const mu2 = t.map(v => 1 + 0.493 * (1 - Math.pow(1 - v, 2)));
    const sigma1 = t.map(v => 0.05 + 1.279 * (1 - Math.pow(1 - v, 2.5)));
    const sigma2 = t.map(v => 0.05 + 0.314 * (1 - Math.pow(1 - v, 2.5)));

    return { iterations, logLikelihood, alpha1, alpha2, mu1, mu2, sigma1, sigma2 };
  };

  const generate2DData = (maxIter: number) => {
    const iterations = Array.from({ length: maxIter + 1 }, (_, i) => i);
    const t = iterations.map(i => Math.min(i / maxIter, 1));
    
    const logLikelihood = t.map(v => -3.213 + 0.103 * (1 - Math.pow(1 - v, 2)));
    const alpha1 = t.map(v => 0.56 + 0.015 * (1 - Math.pow(1 - v, 2)));
    const alpha2 = t.map(v => 0.44 - 0.015 * (1 - Math.pow(1 - v, 2)));

    return { iterations, logLikelihood, alpha1, alpha2 };
  };

  const maxIter = is2D ? 11 : 36;
  const data1D = generate1DData(36);
  const data2D = generate2DData(11);
  const data = is2D ? data2D : data1D;

  const getPlotData = () => {
    switch (selectedPlot) {
      case 'loglikelihood':
        return {
          title: '对数似然L(θ)收敛',
          yLabel: 'L(θ)',
          series: [{ name: 'L(θ)', data: data.logLikelihood, color: '#8b5cf6' }],
          range: is2D ? [-3.22, -3.10] : [-2.5, -1.7]
        };
      case 'alpha':
        return {
          title: '先验概率αₖ收敛',
          yLabel: 'α',
          series: [
            { name: 'α₁', data: data.alpha1, color: '#3b82f6' },
            { name: 'α₂', data: data.alpha2, color: '#10b981' }
          ],
          range: [0.38, 0.62]
        };
      case 'mu':
        return {
          title: '均值参数μₖ收敛',
          yLabel: 'μ',
          series: is2D ? [] : [
            { name: 'μ₁', data: data1D.mu1, color: '#3b82f6' },
            { name: 'μ₂', data: data1D.mu2, color: '#10b981' }
          ],
          range: [-1.5, 2]
        };
      case 'sigma':
        return {
          title: '标准差σₖ收敛',
          yLabel: 'σ',
          series: is2D ? [] : [
            { name: 'σ₁', data: data1D.sigma1, color: '#3b82f6' },
            { name: 'σ₂', data: data1D.sigma2, color: '#10b981' }
          ],
          range: [0, 3]
        };
    }
  };

  const plotData = getPlotData();
  
  const visibleIterations = Math.min(currentIteration, data.iterations.length - 1);

  const toSVGPath = (values: number[], range: [number, number]) => {
    const [yMin, yMax] = range;
    const scaleX = 480 / maxIter;
    const scaleY = 280 / (yMax - yMin);
    
    return values
      .slice(0, visibleIterations + 1)
      .map((val, i) => {
        const x = 60 + i * scaleX;
        const y = 320 - (val - yMin) * scaleY;
        return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
      })
      .join(' ');
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">📈</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">参数收敛可视化</h3>
            <p className="text-slate-500">观察参数在EM迭代过程中如何演化和收敛</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-purple-900 mb-2 block">
              数据维度：
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => { setIs2D(false); setCurrentIteration(36); }}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  !is2D
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                    : 'bg-white text-slate-700 border-2 border-slate-300'
                }`}
              >
                1D (36 iter)
              </button>
              <button
                onClick={() => { setIs2D(true); setCurrentIteration(11); }}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  is2D
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-white text-slate-700 border-2 border-slate-300'
                }`}
              >
                2D (11 iter)
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-purple-900 mb-2 block">
              图表类型：
            </label>
            <select
              value={selectedPlot}
              onChange={(e) => setSelectedPlot(e.target.value as any)}
              className="w-full px-4 py-2 rounded-lg border-2 border-slate-300 bg-white font-semibold"
            >
              <option value="loglikelihood">对数似然 L(θ)</option>
              <option value="alpha">先验 αₖ</option>
              {!is2D && <option value="mu">均值 μₖ</option>}
              {!is2D && <option value="sigma">标准差 σₖ</option>}
            </select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-purple-900">
              显示迭代：{visibleIterations} / {maxIter}
            </label>
            <button
              onClick={() => setCurrentIteration(maxIter)}
              className="text-xs px-3 py-1 bg-purple-600 text-white rounded-full hover:bg-purple-700"
            >
              显示全部
            </button>
          </div>
          <input
            type="range"
            min="1"
            max={maxIter}
            value={currentIteration}
            onChange={(e) => setCurrentIteration(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>迭代 0</span>
            <span>迭代 {maxIter}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h4 className="text-lg font-bold text-slate-800 mb-4">{plotData.title}</h4>
        
        <svg width="100%" height="400" viewBox="0 0 600 400">
          <defs>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="600" height="400" fill="url(#gridGradient)" />

          {[...Array(6)].map((_, i) => (
            <g key={i}>
              <line
                x1="60"
                y1={40 + i * 56}
                x2="540"
                y2={40 + i * 56}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <text
                x="50"
                y={40 + i * 56 + 4}
                textAnchor="end"
                className="text-xs fill-slate-600"
              >
                {(plotData.range[1] - (i / 5) * (plotData.range[1] - plotData.range[0])).toFixed(2)}
              </text>
            </g>
          ))}

          {[0, maxIter / 4, maxIter / 2, (3 * maxIter) / 4, maxIter].map((iter) => (
            <g key={iter}>
              <line
                x1={60 + (iter / maxIter) * 480}
                y1="320"
                x2={60 + (iter / maxIter) * 480}
                y2="325"
                stroke="#cbd5e1"
                strokeWidth="2"
              />
              <text
                x={60 + (iter / maxIter) * 480}
                y="345"
                textAnchor="middle"
                className="text-xs fill-slate-600"
              >
                {Math.round(iter)}
              </text>
            </g>
          ))}

          <line x1="60" y1="320" x2="540" y2="320" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="40" x2="60" y2="320" stroke="#94a3b8" strokeWidth="2" />

          {plotData.series.map((series, idx) => (
            <g key={series.name}>
              <motion.path
                d={toSVGPath(series.data, plotData.range)}
                fill="none"
                stroke={series.color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeInOut' }}
              />
              
              {series.data.slice(0, visibleIterations + 1).map((val, i) => {
                const [yMin, yMax] = plotData.range;
                const scaleX = 480 / maxIter;
                const scaleY = 280 / (yMax - yMin);
                const x = 60 + i * scaleX;
                const y = 320 - (val - yMin) * scaleY;
                
                if (i === visibleIterations) {
                  return (
                    <motion.g key={i}>
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="6"
                        fill={series.color}
                        stroke="white"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="10"
                        fill={series.color}
                        opacity="0.3"
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    </motion.g>
                  );
                }
                return null;
              })}
            </g>
          ))}

          <text x="300" y="380" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            迭代次数
          </text>
          <text
            x="20"
            y="180"
            textAnchor="middle"
            className="text-sm fill-slate-700 font-semibold"
            transform="rotate(-90 20 180)"
          >
            {plotData.yLabel}
          </text>
        </svg>

        <div className="mt-4 flex flex-wrap gap-4">
          {plotData.series.map((series) => (
            <div key={series.name} className="flex items-center gap-2">
              <div className="w-6 h-1 rounded" style={{ backgroundColor: series.color }}></div>
              <span className="text-sm font-semibold text-slate-700">{series.name}</span>
              {series.data[visibleIterations] !== undefined && (
                <span className="text-sm text-slate-500">
                  = {series.data[visibleIterations].toFixed(3)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div className="font-semibold text-blue-900 mb-2">📊 收敛准则</div>
          <div className="text-sm text-blue-800">
            EM停止条件：<br/>
            • |L(θ⁽ⁱ⁺¹⁾) - L(θ⁽ⁱ⁾)| &lt; ε（例如，ε = 10⁻⁵）<br/>
            • 或达到最大迭代次数（例如，50或100）<br/>
            <span className="text-blue-700 mt-2 block">
              L(θ)单调递增，由EM理论保证。
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div className="font-semibold text-purple-900 mb-2">🎯 收敛速度</div>
          <div className="text-sm text-purple-800">
            • L(θ)收敛最快（接近尾部的迭代大多是平的）<br/>
            • 即使L(θ)稳定，参数仍在继续调整<br/>
            • 分离良好的簇收敛更快<br/>
            <span className="text-purple-700 mt-2 block">
              2D情况在11次迭代中收敛，而1D需要36次（更好的初始化）。
            </span>
          </div>
        </div>
      </div>

      {selectedPlot === 'loglikelihood' && (
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
          <p className="text-sm text-purple-900">
            <strong>🔄 为什么L(θ)总是增加：</strong>
            每次EM迭代都保证不会降低对数似然函数L(θ)。
            E步骤计算Q(θ|θ⁽ⁱ⁾)，M步骤选择θ⁽ⁱ⁺¹⁾以最大化Q。
            根据Jensen不等式，这确保了L(θ⁽ⁱ⁺¹⁾) ≥ L(θ⁽ⁱ⁾)。
            曲线在接近局部最大值时变平（收敛）。
          </p>
        </div>
      )}

      {selectedPlot === 'alpha' && (
        <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-4 rounded-r-lg">
          <p className="text-sm text-green-900">
            <strong>🎲 先验概率αₖ：</strong>
            先验α₁和α₂表示混合系数，指示属于每个簇的数据点的比例。
            它们必须求和为1：α₁ + α₂ = 1。
            随着EM迭代，它们收敛以反映数据中真实的簇比例。
            初始猜测通常是均匀的(0.5, 0.5)，但最终值取决于实际数据分布。
          </p>
        </div>
      )}
    </div>
  );
};

export default ParameterConvergencePlot;
