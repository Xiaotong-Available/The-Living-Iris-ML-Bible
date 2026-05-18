'use client';
import React, { useState, useMemo } from 'react';

export default function QQPlotVisualizer() {
  const [selectedFeature, setSelectedFeature] = useState(0);

  const irisData = useMemo(() => {
    const features = [
      { data: [] as number[], name: 'Sepal length', mean: 5.84, std: 0.83 },
      { data: [] as number[], name: 'Sepal width', mean: 3.06, std: 0.44 },
      { data: [] as number[], name: 'Petal length', mean: 3.76, std: 1.77 },
      { data: [] as number[], name: 'Petal width', mean: 1.20, std: 0.76 },
    ];

    for (let i = 0; i < 150; i++) {
      const species = i < 50 ? 0 : i < 100 ? 1 : 2;
      
      if (species === 0) {
        features[0].data.push(5.0 + (Math.random() - 0.5) * 0.7);
        features[1].data.push(3.4 + (Math.random() - 0.5) * 0.7);
        features[2].data.push(1.5 + (Math.random() - 0.5) * 0.4);
        features[3].data.push(0.2 + (Math.random() - 0.5) * 0.2);
      } else if (species === 1) {
        features[0].data.push(5.9 + (Math.random() - 0.5) * 1.0);
        features[1].data.push(2.8 + (Math.random() - 0.5) * 0.7);
        features[2].data.push(4.3 + (Math.random() - 0.5) * 1.0);
        features[3].data.push(1.3 + (Math.random() - 0.5) * 0.4);
      } else {
        features[0].data.push(6.5 + (Math.random() - 0.5) * 1.2);
        features[1].data.push(3.0 + (Math.random() - 0.5) * 0.6);
        features[2].data.push(5.5 + (Math.random() - 0.5) * 1.2);
        features[3].data.push(2.0 + (Math.random() - 0.5) * 0.6);
      }
    }

    return features;
  }, []);

  const currentFeature = irisData[selectedFeature];

  const { histogram, qqData, stats } = useMemo(() => {
    const sorted = [...currentFeature.data].sort((a, b) => a - b);
    const n = sorted.length;
    
    const mean = sorted.reduce((sum, v) => sum + v, 0) / n;
    const variance = sorted.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / (n - 1);
    const std = Math.sqrt(variance);

    const bins = 20;
    const min = Math.min(...sorted);
    const max = Math.max(...sorted);
    const binWidth = (max - min) / bins;
    
    const hist = Array(bins).fill(0).map((_, i) => ({
      bin: min + i * binWidth,
      count: 0,
    }));
    
    sorted.forEach(v => {
      const binIndex = Math.min(Math.floor((v - min) / binWidth), bins - 1);
      hist[binIndex].count++;
    });

    const normalInverse = (p: number): number => {
      const a1 = -3.969683028665376e+01;
      const a2 = 2.209460984245205e+02;
      const a3 = -2.759285104469687e+02;
      const a4 = 1.383577518672690e+02;
      const a5 = -3.066479806614716e+01;
      const a6 = 2.506628277459239e+00;
      
      const b1 = -5.447609879822406e+01;
      const b2 = 1.615858368580409e+02;
      const b3 = -1.556989798598866e+02;
      const b4 = 6.680131188771972e+01;
      const b5 = -1.328068155288572e+01;
      
      const c1 = -7.784894002430293e-03;
      const c2 = -3.223964580411365e-01;
      const c3 = -2.400758277161838e+00;
      const c4 = -2.549732539343734e+00;
      const c5 = 4.374664141464968e+00;
      const c6 = 2.938163982698783e+00;
      
      const d1 = 7.784695709041462e-03;
      const d2 = 3.224671290700398e-01;
      const d3 = 2.445134137142996e+00;
      const d4 = 3.754408661907416e+00;
      
      const pLow = 0.02425;
      const pHigh = 1 - pLow;
      
      if (p < pLow) {
        const q = Math.sqrt(-2 * Math.log(p));
        return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
               ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
      } else if (p <= pHigh) {
        const q = p - 0.5;
        const r = q * q;
        return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q /
               (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
      } else {
        const q = Math.sqrt(-2 * Math.log(1 - p));
        return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
                ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
      }
    };

    const qq: Array<{ theoretical: number; empirical: number }> = [];
    for (let i = 0; i < n; i++) {
      const p = (i + 0.5) / n;
      const theoreticalZ = normalInverse(p);
      qq.push({
        theoretical: theoreticalZ,
        empirical: sorted[i],
      });
    }

    return {
      histogram: hist,
      qqData: qq,
      stats: { mean, std, min, max },
    };
  }, [currentFeature]);

  const renderHistogram = () => {
    const maxCount = Math.max(...histogram.map(h => h.count));
    const width = 350;
    const height = 200;
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    return (
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={15} textAnchor="middle" className="text-xs font-semibold fill-slate-700">
          直方图
        </text>
        
        {histogram.map((h, i) => {
          const barHeight = (h.count / maxCount) * chartHeight;
          const x = padding.left + (i / histogram.length) * chartWidth;
          const barWidth = chartWidth / histogram.length - 1;
          const y = padding.top + chartHeight - barHeight;
          
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill="#3b82f6"
              opacity={0.7}
            />
          );
        })}
        
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={padding.top + chartHeight}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          {currentFeature.name}
        </text>
        <text x={5} y={height / 2} transform={`rotate(-90, 5, ${height / 2})`} textAnchor="middle" className="text-xs fill-slate-600">
          Count
        </text>
      </svg>
    );
  };

  const renderQQPlot = () => {
    const width = 350;
    const height = 200;
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const theoreticalMin = Math.min(...qqData.map(d => d.theoretical));
    const theoreticalMax = Math.max(...qqData.map(d => d.theoretical));
    const empiricalMin = Math.min(...qqData.map(d => d.empirical));
    const empiricalMax = Math.max(...qqData.map(d => d.empirical));

    const xScale = (value: number) => 
      padding.left + ((value - theoreticalMin) / (theoreticalMax - theoreticalMin)) * chartWidth;
    const yScale = (value: number) => 
      padding.top + chartHeight - ((value - empiricalMin) / (empiricalMax - empiricalMin)) * chartHeight;

    const refLineStart = { x: theoreticalMin, y: empiricalMin };
    const refLineEnd = { x: theoreticalMax, y: empiricalMax };

    return (
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={15} textAnchor="middle" className="text-xs font-semibold fill-slate-700">
          Q-Q图
        </text>
        
        <line
          x1={xScale(refLineStart.x)}
          y1={yScale(refLineStart.y)}
          x2={xScale(refLineEnd.x)}
          y2={yScale(refLineEnd.y)}
          stroke="#ef4444"
          strokeWidth={2}
          strokeDasharray="4,2"
        />
        
        {qqData.map((d, i) => (
          <circle
            key={i}
            cx={xScale(d.theoretical)}
            cy={yScale(d.empirical)}
            r={2}
            fill="#3b82f6"
            opacity={0.6}
          />
        ))}
        
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={padding.top + chartHeight}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          Normal distribution
        </text>
        <text x={5} y={height / 2} transform={`rotate(-90, 5, ${height / 2})`} textAnchor="middle" className="text-xs fill-slate-600">
          Empirical distribution
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              QQ图（Quantile-Quantile Plot）
            </h3>
            <p className="text-cyan-100 text-sm">
              通过分位数对比检验数据是否服从正态分布
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs font-mono">n = 150</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {irisData.map((feature, i) => (
            <button
              key={i}
              onClick={() => setSelectedFeature(i)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedFeature === i
                  ? 'bg-cyan-100 text-cyan-700 border-2 border-cyan-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {feature.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col items-center">
            {renderHistogram()}
            <div className="mt-3 bg-blue-50 rounded-lg p-3 w-full">
              <div className="text-xs text-blue-800 space-y-1">
                <div className="flex justify-between">
                  <span>均值 (μ):</span>
                  <span className="font-mono font-bold">{stats.mean.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span>标准差 (σ):</span>
                  <span className="font-mono font-bold">{stats.std.toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {renderQQPlot()}
            <div className="mt-3 bg-cyan-50 rounded-lg p-3 w-full">
              <div className="text-xs text-cyan-800 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-red-500"></div>
                  <span>参考线（完美正态）</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>实际数据点</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-200 mb-4">
          <h4 className="font-bold text-cyan-800 mb-4">📐 QQ图原理</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-2 text-sm">分位数计算</h5>
              <div className="text-xs text-slate-600 space-y-1">
                <div>1. <strong>经验分位数</strong>：将数据从小到大排序</div>
                <div>2. <strong>理论分位数</strong>：从标准正态分布计算对应分位数</div>
                <div>3. 第i个点位置：p = (i + 0.5) / n</div>
                <div>4. 理论值：z = Φ⁻¹(p)</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-cyan-700 mb-2 text-sm">判读规则</h5>
              <div className="text-xs text-slate-600 space-y-1">
                <div>✓ <strong>沿参考线</strong>：数据服从正态分布</div>
                <div>✗ <strong>S型曲线</strong>：分布偏斜（左偏或右偏）</div>
                <div>✗ <strong>两端偏离</strong>：尾部比正态分布更重或更轻</div>
                <div>✗ <strong>阶跃状</strong>：数据存在离群值簇</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>✓</span>
              <span>QQ图的优势</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>直观展示数据分布特征</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>识别偏度和峰度问题</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>发现尾部离群值</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span>《统计至简》第9章详细介绍</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>🎯</span>
              <span>典型分布模式</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-slate-400"></div>
                <span><strong>直线：</strong>正态分布</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-slate-400" style={{ transform: 'rotate(10deg)' }}></div>
                <span><strong>上凸：</strong>左偏分布</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-slate-400" style={{ transform: 'rotate(-10deg)' }}></div>
                <span><strong>下凸：</strong>右偏分布</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-3 h-0.5 bg-slate-400"></div>
                  <div className="w-3 h-0.5 bg-slate-400"></div>
                </div>
                <span><strong>两端翘起：</strong>重尾分布</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-cyan-800 mb-2">关键洞察</div>
              <div className="text-xs text-cyan-700 space-y-1">
                <div>• <strong>花萼长度：</strong>接近正态分布，点基本沿参考线分布</div>
                <div>• <strong>花瓣长度：</strong>明显偏离，呈现多峰特征（三品种混合）</div>
                <div>• <strong>离群值检测：</strong>两端明显偏离参考线的点可能是离群值</div>
                <div>• <strong>正态性检验：</strong>可结合Shapiro-Wilk或Kolmogorov-Smirnov检验定量判断</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
