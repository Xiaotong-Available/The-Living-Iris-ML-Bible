'use client';
import { useState, useMemo } from 'react';

export default function DensityEstimationIntroPlay() {
  const [method, setMethod] = useState<'histogram' | 'gaussian' | 'kde'>('histogram');
  const [binCount, setBinCount] = useState(15);
  const [bandwidth, setBandwidth] = useState(0.3);

  // Simulate iris sepal length data (simplified)
  const irisSepalLength = useMemo(() => {
    const data = [];
    // Simulate setosa (mean ~5.0)
    for (let i = 0; i < 50; i++) {
      data.push(4.5 + Math.random() * 1.0);
    }
    // Simulate versicolor (mean ~5.9)
    for (let i = 0; i < 50; i++) {
      data.push(5.4 + Math.random() * 1.0);
    }
    // Simulate virginica (mean ~6.6)
    for (let i = 0; i < 50; i++) {
      data.push(6.1 + Math.random() * 1.0);
    }
    return data.sort((a, b) => a - b);
  }, []);

  // Calculate statistics
  const mean = irisSepalLength.reduce((a, b) => a + b, 0) / irisSepalLength.length;
  const variance = irisSepalLength.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / irisSepalLength.length;
  const std = Math.sqrt(variance);

  // Generate histogram data
  const histogramData = useMemo(() => {
    const min = Math.min(...irisSepalLength);
    const max = Math.max(...irisSepalLength);
    const binWidth = (max - min) / binCount;
    const bins = Array(binCount).fill(0);
    
    irisSepalLength.forEach(val => {
      const binIndex = Math.min(Math.floor((val - min) / binWidth), binCount - 1);
      bins[binIndex]++;
    });
    
    return bins.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      count,
      density: count / (irisSepalLength.length * binWidth)
    }));
  }, [irisSepalLength, binCount]);

  // Gaussian PDF
  const gaussianPDF = (x: number) => {
    return (1 / (std * Math.sqrt(2 * Math.PI))) * 
           Math.exp(-Math.pow(x - mean, 2) / (2 * std * std));
  };

  // Gaussian kernel
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * u * u);
  };

  // KDE estimation
  const kdeEstimate = (x: number) => {
    let sum = 0;
    for (const xi of irisSepalLength) {
      sum += gaussianKernel(x, xi, bandwidth);
    }
    return sum / irisSepalLength.length;
  };

  // Generate curve points
  const curvePoints = useMemo(() => {
    const points = [];
    const min = 4;
    const max = 8;
    for (let i = 0; i <= 200; i++) {
      const x = min + (i / 200) * (max - min);
      points.push({
        x,
        gaussian: gaussianPDF(x),
        kde: kdeEstimate(x)
      });
    }
    return points;
  }, [irisSepalLength, bandwidth]);

  const maxY = method === 'histogram' 
    ? Math.max(...histogramData.map(d => d.density))
    : Math.max(...curvePoints.map(p => method === 'gaussian' ? p.gaussian : p.kde));

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 概率密度估计方法对比
        </h3>
        <p className="text-sm text-slate-500">Probability Density Estimation Methods</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Method Selection */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">估计方法</h4>
            <div className="space-y-2">
              {[
                { value: 'histogram' as const, label: '直方图', icon: '📊', color: 'blue' },
                { value: 'gaussian' as const, label: '参数估计', icon: '📈', color: 'green' },
                { value: 'kde' as const, label: '核密度估计', icon: '🌊', color: 'purple' }
              ].map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMethod(m.value)}
                  className={`w-full px-3 py-2 rounded text-xs text-left ${
                    method === m.value
                      ? `bg-${m.color}-500 text-white font-semibold`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  style={method === m.value ? {
                    backgroundColor: m.color === 'blue' ? '#3b82f6' : 
                                    m.color === 'green' ? '#22c55e' : '#a855f7'
                  } : {}}
                >
                  {m.icon} {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parameters */}
          {method === 'histogram' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">参数设置</h4>
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  组数 bins = {binCount}
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={binCount}
                  onChange={(e) => setBinCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {method === 'gaussian' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">统计量</h4>
              <div className="space-y-2 text-xs">
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">均值 μ</div>
                  <div className="font-mono font-bold">{mean.toFixed(3)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">标准差 σ</div>
                  <div className="font-mono font-bold">{std.toFixed(3)}</div>
                </div>
              </div>
            </div>
          )}

          {method === 'kde' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">参数设置</h4>
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  带宽 h = {bandwidth.toFixed(2)}
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={bandwidth}
                  onChange={(e) => setBandwidth(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* Method Description */}
          <div className={`rounded-lg p-4 shadow-sm ${
            method === 'histogram' ? 'bg-blue-50' :
            method === 'gaussian' ? 'bg-green-50' : 'bg-purple-50'
          }`}>
            <div className="text-xs space-y-2">
              {method === 'histogram' && (
                <>
                  <div className="font-bold text-blue-800">直方图特点</div>
                  <div className="text-blue-700">
                    • 最常用的密度估计<br/>
                    • 呈现阶梯状<br/>
                    • 不够平滑<br/>
                    • 依赖组距选择
                  </div>
                </>
              )}
              {method === 'gaussian' && (
                <>
                  <div className="font-bold text-green-800">参数估计特点</div>
                  <div className="text-green-700">
                    • 使用μ和σ参数<br/>
                    • 曲线平滑<br/>
                    • 丢失数据细节<br/>
                    • 假设数据正态
                  </div>
                </>
              )}
              {method === 'kde' && (
                <>
                  <div className="font-bold text-purple-800">核密度估计特点</div>
                  <div className="text-purple-700">
                    • 非参数方法<br/>
                    • 曲线平滑<br/>
                    • 保留数据细节<br/>
                    • 需选择带宽h
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Data Info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">数据信息</h4>
            <div className="text-xs text-slate-600">
              • 样本：鸢尾花萼片长度<br/>
              • 样本量：n = {irisSepalLength.length}<br/>
              • 范围：[{Math.min(...irisSepalLength).toFixed(1)}, {Math.max(...irisSepalLength).toFixed(1)}]
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Main Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                {method === 'histogram' && '图1. 直方图估计'}
                {method === 'gaussian' && '图2. 参数估计（高斯分布）'}
                {method === 'kde' && '图3. 核密度估计（KDE）'}
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-density" width="70" height="35" patternUnits="userSpaceOnUse">
                      <path d="M 70 0 L 0 0 0 35" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="350" fill="url(#grid-density)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
                  
                  {/* Histogram */}
                  {method === 'histogram' && histogramData.map((bin, i) => {
                    const barWidth = 580 / binCount;
                    const x = 60 + i * barWidth;
                    const height = (bin.density / maxY) * 250;
                    const y = 300 - height;
                    
                    return (
                      <rect
                        key={i}
                        x={x}
                        y={y}
                        width={barWidth * 0.95}
                        height={height}
                        fill="#3b82f6"
                        opacity="0.7"
                        stroke="#2563eb"
                        strokeWidth="1"
                      />
                    );
                  })}
                  
                  {/* Gaussian curve */}
                  {method === 'gaussian' && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x - 4) / 4) * 600;
                        const y = 300 - (p.gaussian / maxY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="3"
                    />
                  )}
                  
                  {/* KDE curve */}
                  {method === 'kde' && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x - 4) / 4) * 600;
                        const y = 300 - (p.kde / maxY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="3"
                    />
                  )}
                  
                  {/* Data points */}
                  {irisSepalLength.slice(0, 50).map((val, i) => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={315}
                        r="2"
                        fill="#64748b"
                        opacity="0.5"
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="360" y="335" fontSize="12" fill="#64748b" textAnchor="middle">
                    萼片长度 (cm)
                  </text>
                  <text x="30" y="165" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 165)">
                    概率密度
                  </text>
                  
                  {/* X-axis ticks */}
                  {[4, 5, 6, 7, 8].map(val => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <g key={val}>
                        <line x1={x} y1="300" x2={x} y2="305" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="320" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {method === 'histogram' && '阶梯状，不够平滑'}
                {method === 'gaussian' && `N(μ=${mean.toFixed(2)}, σ²=${variance.toFixed(2)})`}
                {method === 'kde' && `高斯核，带宽h=${bandwidth.toFixed(2)}`}
              </div>
            </div>

            {/* Comparison */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="font-bold text-blue-800 mb-2 text-sm">📊 直方图</div>
                <div className="text-xs text-blue-700">
                  <strong>优点：</strong><br/>
                  • 简单直观<br/>
                  • 计算快速<br/>
                  <strong>缺点：</strong><br/>
                  • 不平滑<br/>
                  • 依赖组距
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="font-bold text-green-800 mb-2 text-sm">📈 参数估计</div>
                <div className="text-xs text-green-700">
                  <strong>优点：</strong><br/>
                  • 平滑曲线<br/>
                  • 易于理解<br/>
                  <strong>缺点：</strong><br/>
                  • 丢失细节<br/>
                  • 分布假设
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                <div className="font-bold text-purple-800 mb-2 text-sm">🌊 核密度估计</div>
                <div className="text-xs text-purple-700">
                  <strong>优点：</strong><br/>
                  • 平滑曲线<br/>
                  • 保留细节<br/>
                  <strong>缺点：</strong><br/>
                  • 需选带宽<br/>
                  • 计算较慢
                </div>
              </div>
            </div>

            {/* Formula */}
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border-2 border-teal-300">
              <div className="font-bold text-teal-800 mb-3 text-sm">📐 公式</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-teal-700 space-y-3">
                  {method === 'histogram' && (
                    <div className="font-mono text-center">
                      频数直方图：统计每个bin内的样本数
                    </div>
                  )}
                  {method === 'gaussian' && (
                    <div className="font-mono text-center bg-green-50 rounded p-2">
                      f(x) = (1/(σ√(2π))) exp[-(x-μ)²/(2σ²)]
                    </div>
                  )}
                  {method === 'kde' && (
                    <div className="space-y-2">
                      <div className="font-mono text-center bg-purple-50 rounded p-2">
                        f̂(x) = (1/n)Σᵢ₌₁ⁿ K((x-xᵢ)/h) / h
                      </div>
                      <div className="text-center text-xs">
                        K: 核函数, h: 带宽, n: 样本数
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>直方图</strong> — 最简单但不平滑</li>
          <li><strong>参数估计</strong> — 平滑但可能丢失分布细节</li>
          <li><strong>核密度估计KDE</strong> — 平滑且保留细节，是本章重点</li>
          <li><strong>鸢尾花数据</strong> — 花瓣长度和宽度分布不够正态</li>
          <li><strong>实际应用</strong> — 数据科学、机器学习需要平滑密度曲线</li>
        </ul>
      </div>
    </div>
  );
}
