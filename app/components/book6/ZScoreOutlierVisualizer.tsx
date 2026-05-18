'use client';
import React, { useState, useMemo } from 'react';

export default function ZScoreOutlierVisualizer() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [zThreshold, setZThreshold] = useState(3.0);
  const [useMedian, setUseMedian] = useState(false);

  // 模拟鸢尾花数据（包含离群值）
  const irisData = useMemo(() => ({
    features: ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'],
    data: [
      [...Array.from({ length: 145 }, (_, i) => 4.3 + Math.random() * 3.2 + (i % 3) * 0.5), 2.2, 8.5, 8.8],
      [...Array.from({ length: 147 }, (_, i) => 2.0 + Math.random() * 2.0 + (i % 3) * 0.3), 0.8, 5.0, 5.2],
      [...Array.from({ length: 146 }, (_, i) => 1.0 + Math.random() * 5.2 + (i % 3) * 1.2), 0.3, 7.8, 8.0],
      [...Array.from({ length: 147 }, (_, i) => 0.1 + Math.random() * 2.2 + (i % 3) * 0.6), 0.02, 3.5, 3.8],
    ]
  }), []);

  const currentData = irisData.data[selectedFeature];

  // 计算Z-score统计量
  const stats = useMemo(() => {
    const sorted = [...currentData].sort((a, b) => a - b);
    const n = currentData.length;
    
    // 均值
    const mean = currentData.reduce((s, v) => s + v, 0) / n;
    
    // 标准差
    const variance = currentData.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
    const std = Math.sqrt(variance);
    
    // 中位数和MAD (Median Absolute Deviation)
    const median = sorted[Math.floor(n / 2)];
    const absDeviations = currentData.map(v => Math.abs(v - median));
    const mad = absDeviations.sort((a, b) => a - b)[Math.floor(n / 2)];
    
    // 计算Z-score
    const zScores = currentData.map(v => ({
      value: v,
      zScore: useMedian 
        ? (v - median) / (mad || 1) // 基于中位数的Z-score
        : (v - mean) / std,         // 标准Z-score
      isOutlier: false
    }));
    
    zScores.forEach(item => {
      item.isOutlier = Math.abs(item.zScore) > zThreshold;
    });
    
    const outliers = zScores.filter(item => item.isOutlier);
    
    return {
      mean,
      std,
      median,
      mad,
      zScores,
      outliers,
      min: Math.min(...currentData),
      max: Math.max(...currentData),
    };
  }, [currentData, zThreshold, useMedian]);

  // 计算正态分布PDF
  const normalPDF = (x: number, mu: number, sigma: number) => {
    return Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
  };

  const svgWidth = 600;
  const svgHeight = 400;
  const padding = { left: 60, right: 40, top: 40, bottom: 80 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  const center = useMedian ? stats.median : stats.mean;
  const scale = useMedian ? (stats.mad || 1) : stats.std;
  
  const xMin = center - 4 * scale;
  const xMax = center + 4 * scale;
  
  const scaleX = (val: number) => padding.left + ((val - xMin) / (xMax - xMin)) * plotWidth;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border-2 border-cyan-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📏</span>
        <div>
          <h3 className="text-xl font-bold text-cyan-800">Z-score离群值检测器</h3>
          <p className="text-sm text-cyan-600">基于标准差的统计检测方法</p>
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
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              Z-score阈值：±{zThreshold.toFixed(1)}
            </label>
            <input
              type="range"
              min="1.5"
              max="4.0"
              step="0.1"
              value={zThreshold}
              onChange={(e) => setZThreshold(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>±1.5 (宽松)</span>
              <span>±2.0 (95%)</span>
              <span>±3.0 (99.7%)</span>
              <span>±4.0 (严格)</span>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={useMedian}
            onChange={(e) => setUseMedian(e.target.checked)}
          />
          <span className="font-semibold text-slate-700">使用中位数和MAD（更稳健）</span>
        </label>
      </div>

      {/* SVG可视化 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <svg width={svgWidth} height={svgHeight}>
          {/* 坐标轴 */}
          <line 
            x1={padding.left} 
            y1={padding.top + plotHeight} 
            x2={padding.left + plotWidth} 
            y2={padding.top + plotHeight} 
            stroke="#94a3b8" 
            strokeWidth="2" 
          />

          {/* 正态分布曲线 */}
          <path
            d={Array.from({ length: 200 }, (_, i) => {
              const x = xMin + (xMax - xMin) * (i / 199);
              const y = normalPDF(x, center, scale);
              const sx = scaleX(x);
              const sy = padding.top + plotHeight - y * plotHeight * 10;
              return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
            }).join(' ')}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
          />

          {/* Z-score阈值区域 */}
          {[-zThreshold, zThreshold].map((z, i) => {
            const x = center + z * scale;
            return (
              <g key={i}>
                <line
                  x1={scaleX(x)}
                  y1={padding.top}
                  x2={scaleX(x)}
                  y2={padding.top + plotHeight}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <rect
                  x={scaleX(x) - 30}
                  y={padding.top - 30}
                  width="60"
                  height="22"
                  fill="#ef4444"
                  rx="4"
                />
                <text
                  x={scaleX(x)}
                  y={padding.top - 14}
                  textAnchor="middle"
                  className="text-xs fill-white font-bold"
                >
                  {z > 0 ? '+' : ''}{z.toFixed(1)}σ
                </text>
              </g>
            );
          })}

          {/* 中心线 */}
          <line
            x1={scaleX(center)}
            y1={padding.top}
            x2={scaleX(center)}
            y2={padding.top + plotHeight}
            stroke="#10b981"
            strokeWidth="2"
          />
          <text
            x={scaleX(center)}
            y={padding.top - 5}
            textAnchor="middle"
            className="text-sm fill-green-700 font-bold"
          >
            {useMedian ? '中位数' : '均值'}
          </text>

          {/* 数据点 */}
          {stats.zScores.map((item, i) => (
            <circle
              key={i}
              cx={scaleX(item.value)}
              cy={padding.top + plotHeight + 20}
              r={item.isOutlier ? 6 : 3}
              fill={item.isOutlier ? '#ef4444' : '#3b82f6'}
              stroke={item.isOutlier ? '#991b1b' : '#1e40af'}
              strokeWidth={item.isOutlier ? 2 : 1}
              opacity={0.6}
            />
          ))}

          {/* X轴标签 */}
          <text
            x={svgWidth / 2}
            y={svgHeight - 10}
            textAnchor="middle"
            className="text-sm fill-slate-600 font-semibold"
          >
            {irisData.features[selectedFeature]}
          </text>

          {/* 标准差标注 */}
          {[-3, -2, -1, 0, 1, 2, 3].map((z) => {
            const x = center + z * scale;
            if (x < xMin || x > xMax) return null;
            return (
              <text
                key={z}
                x={scaleX(x)}
                y={padding.top + plotHeight + 40}
                textAnchor="middle"
                className="text-xs fill-slate-500"
              >
                {z === 0 ? '0' : `${z > 0 ? '+' : ''}${z}σ`}
              </text>
            );
          })}
        </svg>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border-2 border-green-200">
          <div className="text-xs text-green-600 mb-1">{useMedian ? '中位数' : '均值'}</div>
          <div className="text-xl font-bold text-green-800">{center.toFixed(3)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-blue-200">
          <div className="text-xs text-blue-600 mb-1">{useMedian ? 'MAD' : '标准差'}</div>
          <div className="text-xl font-bold text-blue-800">{scale.toFixed(3)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-red-200">
          <div className="text-xs text-red-600 mb-1">离群点</div>
          <div className="text-xl font-bold text-red-800">{stats.outliers.length}</div>
          <div className="text-xs text-slate-500">
            {((stats.outliers.length / currentData.length) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-purple-200">
          <div className="text-xs text-purple-600 mb-1">检测阈值</div>
          <div className="text-xl font-bold text-purple-800">±{zThreshold.toFixed(1)}σ</div>
        </div>
      </div>

      {/* 68-95-99.7法则 */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 mb-4 border border-blue-200">
        <h4 className="font-bold text-blue-800 mb-3">📊 68-95-99.7法则</h4>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { range: '±1σ', percent: '68%', color: 'bg-blue-100', textColor: 'text-blue-700' },
            { range: '±2σ', percent: '95%', color: 'bg-green-100', textColor: 'text-green-700' },
            { range: '±3σ', percent: '99.7%', color: 'bg-purple-100', textColor: 'text-purple-700' },
          ].map(({ range, percent, color, textColor }) => (
            <div key={range} className={`${color} rounded-lg p-3`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`font-bold ${textColor}`}>{range}</span>
                <span className={`text-sm ${textColor}`}>{percent}</span>
              </div>
              <div className="text-xs text-slate-600">
                数据落在此范围内的概率
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 text-xs text-blue-700">
          💡 常用阈值：±2σ对应95%置信度（α=0.05），±3σ对应99.7%置信度（α=0.003）
        </div>
      </div>

      {/* Z-score公式 */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-5 mb-4 border border-slate-300">
        <h4 className="font-bold text-slate-800 mb-3">📐 Z-score计算公式</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-blue-700 mb-2">标准Z-score</div>
            <div className="bg-blue-50 rounded p-3 font-mono text-sm text-center mb-2">
              z = (x - μ) / σ
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• μ：样本均值 = {stats.mean.toFixed(3)}</div>
              <div>• σ：样本标准差 = {stats.std.toFixed(3)}</div>
              <div>• 敏感于极端值</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-green-700 mb-2">稳健Z-score</div>
            <div className="bg-green-50 rounded p-3 font-mono text-sm text-center mb-2">
              z = (x - median) / MAD
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• median：中位数 = {stats.median.toFixed(3)}</div>
              <div>• MAD：绝对中位差 = {stats.mad.toFixed(3)}</div>
              <div>• 对离群值更稳健</div>
            </div>
          </div>
        </div>
      </div>

      {/* 阈值对比 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 mb-4 border-l-4 border-amber-500">
        <h4 className="font-bold text-amber-800 mb-2">🎚️ 不同阈值的trade-off</h4>
        <div className="text-sm text-amber-700 space-y-1">
          <div>• <strong>±1.5σ：</strong>宽松，高召回率，可能误报（假阳性多）</div>
          <div>• <strong>±2.0σ：</strong>95%置信度，平衡准确率和召回率</div>
          <div>• <strong>±3.0σ：</strong>99.7%置信度，Tukey标准，最常用</div>
          <div>• <strong>±4.0σ：</strong>严格，低假阳性，但可能漏检（假阴性多）</div>
        </div>
      </div>

      {/* 均值vs中位数 */}
      <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-xl p-4 border-l-4 border-cyan-500">
        <h4 className="font-bold text-cyan-800 mb-2">⚖️ 均值 vs 中位数：谁更稳健？</h4>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-red-700 mb-2">❌ 均值的问题</div>
            <div className="text-xs text-slate-600 space-y-1">
              <li>被离群值"污染"</li>
              <li>一个极端值可大幅改变均值</li>
              <li>计算Z-score时形成"恶性循环"</li>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-green-700 mb-2">✓ 中位数的优势</div>
            <div className="text-xs text-slate-600 space-y-1">
              <li>不受离群值影响</li>
              <li>MAD比标准差更稳健</li>
              <li>推荐用于离群值检测</li>
            </div>
          </div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg p-4 border-l-4 border-cyan-500 mt-4">
        <div className="text-sm font-bold text-cyan-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-cyan-700 space-y-1">
          <li>• 拖动阈值滑块，观察离群点数量的变化</li>
          <li>• 切换"使用中位数"，对比两种方法的检出结果</li>
          <li>• 观察正态分布曲线，理解±2σ、±3σ的含义</li>
          <li>• 思考：如果数据本身不服从正态分布，Z-score方法是否仍然有效？</li>
        </ul>
      </div>
    </div>
  );
}
