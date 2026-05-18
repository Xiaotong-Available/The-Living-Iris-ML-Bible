'use client';
import React, { useState, useMemo } from 'react';

export default function HistogramPercentileVisualizer() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [showKDE, setShowKDE] = useState(true);
  const [showRug, setShowRug] = useState(true);
  const [percentileMode, setPercentileMode] = useState<'outlier' | 'quartile'>('outlier');

  // 模拟鸢尾花数据
  const irisData = useMemo(() => ({
    features: ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'],
    data: [
      // 花萼长度
      Array.from({ length: 150 }, (_, i) => 4.3 + Math.random() * 3.5 + (i % 3) * 0.5),
      // 花萼宽度  
      Array.from({ length: 150 }, (_, i) => 2.0 + Math.random() * 2.2 + (i % 3) * 0.3),
      // 花瓣长度
      Array.from({ length: 150 }, (_, i) => 1.0 + Math.random() * 5.5 + (i % 3) * 1.2),
      // 花瓣宽度
      Array.from({ length: 150 }, (_, i) => 0.1 + Math.random() * 2.3 + (i % 3) * 0.6),
    ]
  }), []);

  const currentData = irisData.data[selectedFeature];

  // 计算统计量
  const stats = useMemo(() => {
    const sorted = [...currentData].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    
    const percentile = (p: number) => {
      const index = (p / 100) * (sorted.length - 1);
      const lower = Math.floor(index);
      const upper = Math.ceil(index);
      const weight = index - lower;
      return sorted[lower] * (1 - weight) + sorted[upper] * weight;
    };

    return {
      min,
      max,
      p1: percentile(1),
      p25: percentile(25),
      p50: percentile(50),
      p75: percentile(75),
      p99: percentile(99),
      mean: currentData.reduce((a, b) => a + b, 0) / currentData.length,
    };
  }, [currentData]);

  // 计算直方图
  const histogram = useMemo(() => {
    const bins = 20;
    const binWidth = (stats.max - stats.min) / bins;
    const counts = Array(bins).fill(0);
    
    currentData.forEach(val => {
      const binIndex = Math.min(Math.floor((val - stats.min) / binWidth), bins - 1);
      counts[binIndex]++;
    });
    
    return { bins, binWidth, counts, maxCount: Math.max(...counts) };
  }, [currentData, stats]);

  // 简化的KDE
  const kde = useMemo(() => {
    const points = 100;
    const bandwidth = 0.3;
    const xValues: number[] = [];
    const yValues: number[] = [];
    
    for (let i = 0; i <= points; i++) {
      const x = stats.min + (stats.max - stats.min) * (i / points);
      let density = 0;
      
      currentData.forEach(val => {
        const diff = (x - val) / bandwidth;
        density += Math.exp(-0.5 * diff * diff) / (bandwidth * Math.sqrt(2 * Math.PI));
      });
      
      xValues.push(x);
      yValues.push(density / currentData.length);
    }
    
    return { xValues, yValues, maxDensity: Math.max(...yValues) };
  }, [currentData, stats]);

  const svgWidth = 500;
  const svgHeight = 300;
  const padding = { left: 60, right: 40, top: 40, bottom: 60 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const scaleX = (val: number) => padding.left + ((val - stats.min) / (stats.max - stats.min)) * plotWidth;
  const scaleY = (val: number, max: number) => padding.top + plotHeight - (val / max) * plotHeight;

  const percentiles = percentileMode === 'outlier' 
    ? [{ p: 1, val: stats.p1, color: '#ef4444', label: '1%' }, 
       { p: 50, val: stats.p50, color: '#3b82f6', label: '50%' }, 
       { p: 99, val: stats.p99, color: '#ef4444', label: '99%' }]
    : [{ p: 25, val: stats.p25, color: '#10b981', label: '25%' }, 
       { p: 50, val: stats.p50, color: '#3b82f6', label: '50%' }, 
       { p: 75, val: stats.p75, color: '#10b981', label: '75%' }];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📊</span>
        <div>
          <h3 className="text-xl font-bold text-blue-800">直方图百分位可视化器</h3>
          <p className="text-sm text-blue-600">探索数据分布与离群值边界</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">选择特征</label>
            <div className="grid grid-cols-2 gap-2">
              {irisData.features.map((name, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedFeature(i)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    selectedFeature === i
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">百分位模式</label>
            <div className="flex gap-2">
              <button
                onClick={() => setPercentileMode('outlier')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  percentileMode === 'outlier'
                    ? 'bg-red-100 border-2 border-red-500 text-red-800'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                🔴 离群值检测<br/>
                <span className="text-xs">(1%, 50%, 99%)</span>
              </button>
              <button
                onClick={() => setPercentileMode('quartile')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  percentileMode === 'quartile'
                    ? 'bg-green-100 border-2 border-green-500 text-green-800'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                🟢 四分位数<br/>
                <span className="text-xs">(25%, 50%, 75%)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showKDE}
              onChange={(e) => setShowKDE(e.target.checked)}
            />
            <span className="font-semibold text-slate-700">显示KDE曲线</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showRug}
              onChange={(e) => setShowRug(e.target.checked)}
            />
            <span className="font-semibold text-slate-700">显示Rug图</span>
          </label>
        </div>
      </div>

      {/* SVG可视化 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <svg width={svgWidth} height={svgHeight} className="mx-auto">
          <defs>
            <linearGradient id="histGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3"/>
            </linearGradient>
          </defs>

          {/* 坐标轴 */}
          <line 
            x1={padding.left} y1={padding.top + plotHeight} 
            x2={padding.left + plotWidth} y2={padding.top + plotHeight} 
            stroke="#94a3b8" strokeWidth="2" 
          />
          <line 
            x1={padding.left} y1={padding.top} 
            x2={padding.left} y2={padding.top + plotHeight} 
            stroke="#94a3b8" strokeWidth="2" 
          />

          {/* 直方图 */}
          {histogram.counts.map((count, i) => {
            const x = padding.left + (i / histogram.bins) * plotWidth;
            const barWidth = plotWidth / histogram.bins;
            const height = (count / histogram.maxCount) * plotHeight;
            const y = padding.top + plotHeight - height;
            
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={barWidth - 2}
                height={height}
                fill="url(#histGradient)"
                stroke="#2563eb"
                strokeWidth="1"
              />
            );
          })}

          {/* KDE曲线 */}
          {showKDE && (
            <path
              d={kde.xValues.map((x, i) => {
                const sx = scaleX(x);
                const sy = scaleY(kde.yValues[i] * histogram.maxCount * 0.8, histogram.maxCount);
                return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
              }).join(' ')}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
            />
          )}

          {/* 百分位线 */}
          {percentiles.map(({ p, val, color, label }) => (
            <g key={p}>
              <line
                x1={scaleX(val)}
                y1={padding.top}
                x2={scaleX(val)}
                y2={padding.top + plotHeight}
                stroke={color}
                strokeWidth="2"
                strokeDasharray="4,4"
              />
              <rect
                x={scaleX(val) - 25}
                y={padding.top - 25}
                width="50"
                height="20"
                fill={color}
                rx="4"
              />
              <text
                x={scaleX(val)}
                y={padding.top - 11}
                textAnchor="middle"
                className="text-xs fill-white font-bold"
              >
                {label}
              </text>
            </g>
          ))}

          {/* Rug图 */}
          {showRug && currentData.map((val, i) => (
            <line
              key={i}
              x1={scaleX(val)}
              y1={padding.top + plotHeight}
              x2={scaleX(val)}
              y2={padding.top + plotHeight + 10}
              stroke="#1e293b"
              strokeWidth="1"
              opacity="0.4"
            />
          ))}

          {/* 轴标签 */}
          <text
            x={padding.left + plotWidth / 2}
            y={svgHeight - 10}
            textAnchor="middle"
            className="text-sm fill-slate-600 font-semibold"
          >
            {irisData.features[selectedFeature]}
          </text>
          <text
            x={padding.left - 40}
            y={padding.top + plotHeight / 2}
            textAnchor="middle"
            transform={`rotate(-90 ${padding.left - 40} ${padding.top + plotHeight / 2})`}
            className="text-sm fill-slate-600 font-semibold"
          >
            频数
          </text>

          {/* 刻度 */}
          {[stats.min, stats.mean, stats.max].map((val, i) => (
            <text
              key={i}
              x={scaleX(val)}
              y={padding.top + plotHeight + 25}
              textAnchor="middle"
              className="text-xs fill-slate-500"
            >
              {val.toFixed(1)}
            </text>
          ))}
        </svg>

        <div className="flex items-center justify-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500"></div>
            <span className="text-slate-600">直方图</span>
          </div>
          {showKDE && (
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-green-500"></div>
              <span className="text-slate-600">KDE密度</span>
            </div>
          )}
          {percentiles.map(({ p, color, label }) => (
            <div key={p} className="flex items-center gap-2">
              <div className="w-4 h-0.5 border-t-2 border-dashed" style={{ borderColor: color }}></div>
              <span className="text-slate-600">{label}百分位</span>
            </div>
          ))}
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 mb-1">最小值</div>
          <div className="text-lg font-bold text-slate-800">{stats.min.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 mb-1">最大值</div>
          <div className="text-lg font-bold text-slate-800">{stats.max.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-blue-200">
          <div className="text-xs text-blue-600 mb-1">中位数(50%)</div>
          <div className="text-lg font-bold text-blue-800">{stats.p50.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-purple-200">
          <div className="text-xs text-purple-600 mb-1">平均值</div>
          <div className="text-lg font-bold text-purple-800">{stats.mean.toFixed(2)}</div>
        </div>
      </div>

      {/* 百分位详情 */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 mb-4">
        <h4 className="font-bold text-slate-800 mb-3">📈 当前百分位详情</h4>
        <div className="grid md:grid-cols-3 gap-3">
          {percentiles.map(({ p, val, label }) => (
            <div key={p} className="bg-white rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">{label}百分位</span>
                <span className="text-xs text-slate-500">P{p}</span>
              </div>
              <div className="text-2xl font-bold text-slate-800">{val.toFixed(3)}</div>
              <div className="text-xs text-slate-500 mt-1">
                {p === 1 && '左尾离群值阈值'}
                {p === 25 && '第一四分位数(Q1)'}
                {p === 50 && '中位数(Q2)'}
                {p === 75 && '第三四分位数(Q3)'}
                {p === 99 && '右尾离群值阈值'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 离群值说明 */}
      {percentileMode === 'outlier' && (
        <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-xl p-4 mb-4 border-l-4 border-red-500">
          <h4 className="font-bold text-red-800 mb-2">🔴 离群值检测原理</h4>
          <div className="text-sm text-red-700 space-y-1">
            <div>• <strong>左尾（{'<'} 1%）：</strong>低于1%百分位的值为潜在离群值</div>
            <div>• <strong>右尾（{'>'} 99%）：</strong>高于99%百分位的值为潜在离群值</div>
            <div>• <strong>中位数（50%）：</strong>数据的中心位置，不受离群值影响</div>
            <div className="pt-2 border-t border-red-200 mt-2">
              💡 当前数据中，{'<'} {stats.p1.toFixed(2)} 或 {'>'} {stats.p99.toFixed(2)} 的值可能是离群点
            </div>
          </div>
        </div>
      )}

      {/* 四分位数说明 */}
      {percentileMode === 'quartile' && (
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 mb-4 border-l-4 border-green-500">
          <h4 className="font-bold text-green-800 mb-2">🟢 四分位数与箱型图</h4>
          <div className="text-sm text-green-700 space-y-1">
            <div>• <strong>Q1 (25%)：</strong>将最小25%的数据与其余分开</div>
            <div>• <strong>Q2 (50%)：</strong>中位数，将数据分为两半</div>
            <div>• <strong>Q3 (75%)：</strong>将最小75%的数据与其余分开</div>
            <div className="pt-2 border-t border-green-200 mt-2">
              💡 <strong>IQR</strong>（四分位距）= Q3 - Q1 = {(stats.p75 - stats.p25).toFixed(2)}
            </div>
            <div>箱型图将用IQR定义离群值边界：[Q1 - 1.5×IQR, Q3 + 1.5×IQR]</div>
          </div>
        </div>
      )}

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="text-sm font-bold text-blue-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• 切换不同特征，观察各特征的分布形态差异</li>
          <li>• 切换"离群值检测"和"四分位数"模式，理解两种百分位的用途</li>
          <li>• 开启KDE曲线，观察平滑的概率密度分布</li>
          <li>• 观察Rug图底部的小竖线，每条代表一个数据点</li>
          <li>• 注意：花瓣长度/宽度呈双峰分布，因为鸢尾花有3个品种</li>
        </ul>
      </div>
    </div>
  );
}
