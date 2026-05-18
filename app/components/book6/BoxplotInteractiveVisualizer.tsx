'use client';
import React, { useState, useMemo } from 'react';

export default function BoxplotInteractiveVisualizer() {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [showOutliers, setShowOutliers] = useState(true);
  const [iqrMultiplier, setIqrMultiplier] = useState(1.5);

  // 模拟鸢尾花数据
  const irisData = useMemo(() => ({
    features: ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'],
    data: [
      // 花萼长度 - 添加一些离群值
      [...Array.from({ length: 145 }, (_, i) => 4.3 + Math.random() * 3.2 + (i % 3) * 0.5), 2.5, 8.2, 8.5],
      // 花萼宽度
      [...Array.from({ length: 147 }, (_, i) => 2.0 + Math.random() * 2.0 + (i % 3) * 0.3), 1.0, 4.8, 5.0],
      // 花瓣长度
      [...Array.from({ length: 146 }, (_, i) => 1.0 + Math.random() * 5.2 + (i % 3) * 1.2), 0.5, 7.5, 7.8],
      // 花瓣宽度
      [...Array.from({ length: 147 }, (_, i) => 0.1 + Math.random() * 2.2 + (i % 3) * 0.6), 0.05, 3.2, 3.5],
    ]
  }), []);

  const currentData = irisData.data[selectedFeature];

  // 计算箱型图统计量
  const boxplotStats = useMemo(() => {
    const sorted = [...currentData].sort((a, b) => a - b);
    const n = sorted.length;
    
    const getPercentile = (p: number) => {
      const index = (p / 100) * (n - 1);
      const lower = Math.floor(index);
      const upper = Math.ceil(index);
      const weight = index - lower;
      return sorted[lower] * (1 - weight) + sorted[upper] * weight;
    };

    const q1 = getPercentile(25);
    const q2 = getPercentile(50);
    const q3 = getPercentile(75);
    const iqr = q3 - q1;
    
    const lowerBound = q1 - iqrMultiplier * iqr;
    const upperBound = q3 + iqrMultiplier * iqr;
    
    // 找到在边界内的最小和最大值（whiskers的实际位置）
    const lowerWhisker = sorted.find(v => v >= lowerBound) || q1;
    const upperWhisker = sorted.reverse().find(v => v <= upperBound) || q3;
    sorted.reverse(); // 恢复顺序
    
    const outliers = sorted.filter(v => v < lowerBound || v > upperBound);
    
    return {
      min: sorted[0],
      max: sorted[n - 1],
      q1,
      q2,
      q3,
      iqr,
      lowerBound,
      upperBound,
      lowerWhisker,
      upperWhisker,
      outliers,
    };
  }, [currentData, iqrMultiplier]);

  const svgHeight = 400;
  const svgWidth = 600;
  const padding = { left: 80, right: 60, top: 60, bottom: 80 };
  const plotHeight = svgHeight - padding.top - padding.bottom;
  
  const dataMin = Math.min(...currentData);
  const dataMax = Math.max(...currentData);
  const dataRange = dataMax - dataMin;
  
  const scaleY = (val: number) => {
    return padding.top + plotHeight - ((val - dataMin) / dataRange) * plotHeight;
  };

  const boxCenterX = svgWidth / 2;
  const boxWidth = 80;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📦</span>
        <div>
          <h3 className="text-xl font-bold text-purple-800">交互式箱型图可视化器</h3>
          <p className="text-sm text-purple-600">探索IQR和离群值检测边界</p>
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
                      ? 'bg-purple-500 text-white'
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
              IQR倍数：{iqrMultiplier.toFixed(1)}×
            </label>
            <input
              type="range"
              min="1.0"
              max="3.0"
              step="0.1"
              value={iqrMultiplier}
              onChange={(e) => setIqrMultiplier(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1.0× (宽松)</span>
              <span>1.5× (标准)</span>
              <span>3.0× (严格)</span>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={showOutliers}
            onChange={(e) => setShowOutliers(e.target.checked)}
          />
          <span className="font-semibold text-slate-700">显示离群点</span>
        </label>
      </div>

      {/* SVG箱型图 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <svg width={svgWidth} height={svgHeight} className="mx-auto">
          <defs>
            <linearGradient id="boxGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6"/>
            </linearGradient>
          </defs>

          {/* Y轴 */}
          <line 
            x1={padding.left} 
            y1={padding.top} 
            x2={padding.left} 
            y2={svgHeight - padding.bottom} 
            stroke="#94a3b8" 
            strokeWidth="2" 
          />

          {/* 边界虚线 */}
          <line
            x1={boxCenterX - boxWidth}
            y1={scaleY(boxplotStats.lowerBound)}
            x2={boxCenterX + boxWidth}
            y2={scaleY(boxplotStats.lowerBound)}
            stroke="#ef4444"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <line
            x1={boxCenterX - boxWidth}
            y1={scaleY(boxplotStats.upperBound)}
            x2={boxCenterX + boxWidth}
            y2={scaleY(boxplotStats.upperBound)}
            stroke="#ef4444"
            strokeWidth="2"
            strokeDasharray="4,4"
          />

          {/* 下须 */}
          <line
            x1={boxCenterX}
            y1={scaleY(boxplotStats.q1)}
            x2={boxCenterX}
            y2={scaleY(boxplotStats.lowerWhisker)}
            stroke="#6b21a8"
            strokeWidth="2"
          />
          <line
            x1={boxCenterX - 20}
            y1={scaleY(boxplotStats.lowerWhisker)}
            x2={boxCenterX + 20}
            y2={scaleY(boxplotStats.lowerWhisker)}
            stroke="#6b21a8"
            strokeWidth="2"
          />

          {/* 箱体 */}
          <rect
            x={boxCenterX - boxWidth / 2}
            y={scaleY(boxplotStats.q3)}
            width={boxWidth}
            height={scaleY(boxplotStats.q1) - scaleY(boxplotStats.q3)}
            fill="url(#boxGradient)"
            stroke="#6b21a8"
            strokeWidth="3"
            rx="4"
          />

          {/* IQR标注 */}
          <line
            x1={boxCenterX + boxWidth / 2 + 10}
            y1={scaleY(boxplotStats.q1)}
            x2={boxCenterX + boxWidth / 2 + 10}
            y2={scaleY(boxplotStats.q3)}
            stroke="#8b5cf6"
            strokeWidth="2"
          />
          <text
            x={boxCenterX + boxWidth / 2 + 20}
            y={(scaleY(boxplotStats.q1) + scaleY(boxplotStats.q3)) / 2}
            className="text-xs fill-purple-700 font-bold"
          >
            IQR
          </text>

          {/* 中位数线 */}
          <line
            x1={boxCenterX - boxWidth / 2}
            y1={scaleY(boxplotStats.q2)}
            x2={boxCenterX + boxWidth / 2}
            y2={scaleY(boxplotStats.q2)}
            stroke="#1e293b"
            strokeWidth="3"
          />

          {/* 上须 */}
          <line
            x1={boxCenterX}
            y1={scaleY(boxplotStats.q3)}
            x2={boxCenterX}
            y2={scaleY(boxplotStats.upperWhisker)}
            stroke="#6b21a8"
            strokeWidth="2"
          />
          <line
            x1={boxCenterX - 20}
            y1={scaleY(boxplotStats.upperWhisker)}
            x2={boxCenterX + 20}
            y2={scaleY(boxplotStats.upperWhisker)}
            stroke="#6b21a8"
            strokeWidth="2"
          />

          {/* 离群点 */}
          {showOutliers && boxplotStats.outliers.map((val, i) => (
            <circle
              key={i}
              cx={boxCenterX + (Math.random() - 0.5) * 40}
              cy={scaleY(val)}
              r="5"
              fill="#ef4444"
              stroke="#991b1b"
              strokeWidth="2"
            />
          ))}

          {/* 标签 */}
          {[
            { val: boxplotStats.q1, label: 'Q1 (25%)', color: '#8b5cf6' },
            { val: boxplotStats.q2, label: 'Q2 (50%)', color: '#1e293b' },
            { val: boxplotStats.q3, label: 'Q3 (75%)', color: '#8b5cf6' },
          ].map(({ val, label, color }) => (
            <g key={label}>
              <line
                x1={padding.left - 10}
                y1={scaleY(val)}
                x2={padding.left}
                y2={scaleY(val)}
                stroke={color}
                strokeWidth="2"
              />
              <text
                x={padding.left - 15}
                y={scaleY(val) + 4}
                textAnchor="end"
                className="text-xs font-semibold"
                fill={color}
              >
                {label}
              </text>
            </g>
          ))}

          {/* 边界标签 */}
          <text
            x={boxCenterX + boxWidth + 10}
            y={scaleY(boxplotStats.lowerBound) + 4}
            className="text-xs fill-red-600 font-semibold"
          >
            下界 = Q1 - {iqrMultiplier}×IQR
          </text>
          <text
            x={boxCenterX + boxWidth + 10}
            y={scaleY(boxplotStats.upperBound) + 4}
            className="text-xs fill-red-600 font-semibold"
          >
            上界 = Q3 + {iqrMultiplier}×IQR
          </text>

          {/* Y轴刻度 */}
          {[dataMin, boxplotStats.q1, boxplotStats.q2, boxplotStats.q3, dataMax].map((val, i) => (
            <text
              key={i}
              x={padding.left - 5}
              y={scaleY(val) + 4}
              textAnchor="end"
              className="text-xs fill-slate-500"
            >
              {val.toFixed(1)}
            </text>
          ))}

          {/* 标题 */}
          <text
            x={svgWidth / 2}
            y={30}
            textAnchor="middle"
            className="text-lg fill-purple-800 font-bold"
          >
            {irisData.features[selectedFeature]}
          </text>
        </svg>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border-2 border-purple-200">
          <div className="text-xs text-purple-600 mb-1">IQR</div>
          <div className="text-xl font-bold text-purple-800">{boxplotStats.iqr.toFixed(2)}</div>
          <div className="text-xs text-slate-500">Q3 - Q1</div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-blue-200">
          <div className="text-xs text-blue-600 mb-1">中位数</div>
          <div className="text-xl font-bold text-blue-800">{boxplotStats.q2.toFixed(2)}</div>
          <div className="text-xs text-slate-500">Q2 (50%)</div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-red-200">
          <div className="text-xs text-red-600 mb-1">离群点数量</div>
          <div className="text-xl font-bold text-red-800">{boxplotStats.outliers.length}</div>
          <div className="text-xs text-slate-500">
            {((boxplotStats.outliers.length / currentData.length) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-slate-200">
          <div className="text-xs text-slate-600 mb-1">数据范围</div>
          <div className="text-xl font-bold text-slate-800">{(boxplotStats.max - boxplotStats.min).toFixed(2)}</div>
          <div className="text-xs text-slate-500">Max - Min</div>
        </div>
      </div>

      {/* 公式详解 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 mb-4 border border-purple-200">
        <h4 className="font-bold text-purple-800 mb-3">📐 箱型图公式详解</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-purple-700 mb-2">基础定义</div>
            <div className="space-y-2 text-sm text-slate-700">
              <div>• <strong>IQR</strong> = Q3 - Q1 = {boxplotStats.iqr.toFixed(2)}</div>
              <div>• <strong>Q1</strong> (25%分位) = {boxplotStats.q1.toFixed(2)}</div>
              <div>• <strong>Q2</strong> (中位数) = {boxplotStats.q2.toFixed(2)}</div>
              <div>• <strong>Q3</strong> (75%分位) = {boxplotStats.q3.toFixed(2)}</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="font-semibold text-red-700 mb-2">离群值边界</div>
            <div className="space-y-2 text-sm text-slate-700">
              <div>• <strong>下界</strong> = Q1 - {iqrMultiplier}×IQR</div>
              <div className="ml-4 text-purple-700">= {boxplotStats.lowerBound.toFixed(2)}</div>
              <div>• <strong>上界</strong> = Q3 + {iqrMultiplier}×IQR</div>
              <div className="ml-4 text-purple-700">= {boxplotStats.upperBound.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* IQR倍数影响说明 */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 mb-4 border-l-4 border-amber-500">
        <h4 className="font-bold text-amber-800 mb-2">🎚️ IQR倍数的影响</h4>
        <div className="text-sm text-amber-700 space-y-1">
          <div>• <strong>1.0×IQR：</strong>宽松标准，检出更多离群点（适合探索性分析）</div>
          <div>• <strong>1.5×IQR：</strong>标准Tukey方法，平衡准确率和召回率</div>
          <div>• <strong>3.0×IQR：</strong>严格标准，只标记极端离群点（减少误报）</div>
          <div className="pt-2 border-t border-amber-200 mt-2">
            💡 当前设置：{iqrMultiplier}×IQR，检出 {boxplotStats.outliers.length} 个离群点
          </div>
        </div>
      </div>

      {/* Whiskers说明 */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 border-l-4 border-purple-500">
        <h4 className="font-bold text-purple-800 mb-2">📏 Whiskers（须）的真实含义</h4>
        <div className="text-sm text-purple-700 space-y-1">
          <div>• <strong>下须：</strong>不是下界，而是<strong>大于等于下界的最小值</strong></div>
          <div className="ml-4">= {boxplotStats.lowerWhisker.toFixed(2)}</div>
          <div>• <strong>上须：</strong>不是上界，而是<strong>小于等于上界的最大值</strong></div>
          <div className="ml-4">= {boxplotStats.upperWhisker.toFixed(2)}</div>
          <div className="pt-2 border-t border-purple-200 mt-2 text-xs">
            这就是为什么左右须长度不对称的原因！
          </div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 border-l-4 border-purple-500 mt-4">
        <div className="text-sm font-bold text-purple-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-purple-700 space-y-1">
          <li>• 拖动IQR倍数滑块，观察离群点数量如何变化</li>
          <li>• 切换不同特征，观察哪个特征离群点最多</li>
          <li>• 注意whiskers的位置不是边界，而是边界内的极值</li>
          <li>• 对比花萼长度和花瓣长度，理解为什么后者离群点更多（多品种混合）</li>
        </ul>
      </div>
    </div>
  );
}
