'use client';
import React, { useState, useMemo } from 'react';

export default function BoxCoxTransformVisualizer() {
  const [lambda, setLambda] = useState(0);
  const [sampleSize, setSampleSize] = useState(1000);

  // 生成指数分布数据
  const originalData = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < sampleSize; i++) {
      // 指数分布：-ln(1-U)，U是[0,1]均匀分布
      data.push(-Math.log(1 - Math.random()));
    }
    return data.sort((a, b) => a - b);
  }, [sampleSize]);

  // Box-Cox转换
  const transformedData = useMemo(() => {
    return originalData.map(x => {
      if (Math.abs(lambda) < 0.001) {
        return Math.log(x);
      } else {
        return (Math.pow(x, lambda) - 1) / lambda;
      }
    });
  }, [originalData, lambda]);

  // 计算直方图
  const histogram = (data: number[], bins: number = 30) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const counts = new Array(bins).fill(0);
    
    data.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      counts[binIndex]++;
    });
    
    return {
      bins: counts.map((count, i) => ({
        x: min + i * binWidth,
        width: binWidth,
        height: count / data.length / binWidth,
      })),
      min,
      max,
    };
  };

  const originalHist = useMemo(() => histogram(originalData), [originalData]);
  const transformedHist = useMemo(() => histogram(transformedData), [transformedData]);

  // 计算正态分布曲线
  const normalCurve = (data: number[]) => {
    const mean = data.reduce((s, v) => s + v, 0) / data.length;
    const variance = data.reduce((s, v) => s + (v - mean) ** 2, 0) / data.length;
    const std = Math.sqrt(variance);
    
    const min = Math.min(...data);
    const max = Math.max(...data);
    const points = 100;
    
    return Array.from({ length: points }, (_, i) => {
      const x = min + (max - min) * i / (points - 1);
      const y = Math.exp(-0.5 * Math.pow((x - mean) / std, 2)) / (std * Math.sqrt(2 * Math.PI));
      return { x, y };
    });
  };

  const svgWidth = 300;
  const svgHeight = 250;
  const padding = { left: 50, right: 20, top: 30, bottom: 40 };

  const renderHistogram = (hist: ReturnType<typeof histogram>, data: number[], title: string) => {
    const plotWidth = svgWidth - padding.left - padding.right;
    const plotHeight = svgHeight - padding.top - padding.bottom;
    const maxHeight = Math.max(...hist.bins.map(b => b.height));
    
    const scaleX = (x: number) => padding.left + ((x - hist.min) / (hist.max - hist.min)) * plotWidth;
    const scaleY = (y: number) => padding.top + plotHeight - (y / maxHeight) * plotHeight * 0.9;
    
    const normalPoints = normalCurve(data);
    const normalPath = normalPoints.map((p, i) => 
      `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
    ).join(' ');

    return (
      <svg width={svgWidth} height={svgHeight}>
        <text x={svgWidth / 2} y={20} textAnchor="middle" className="text-sm font-semibold fill-slate-700">
          {title}
        </text>
        
        {/* 坐标轴 */}
        <line x1={padding.left} y1={padding.top + plotHeight} x2={svgWidth - padding.right} y2={padding.top + plotHeight} stroke="#94a3b8" strokeWidth="1" />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + plotHeight} stroke="#94a3b8" strokeWidth="1" />
        
        {/* 直方图 */}
        {hist.bins.map((bin, i) => (
          <rect
            key={i}
            x={scaleX(bin.x)}
            y={scaleY(bin.height)}
            width={scaleX(bin.x + bin.width) - scaleX(bin.x)}
            height={padding.top + plotHeight - scaleY(bin.height)}
            fill="#60a5fa"
            opacity="0.6"
            stroke="#3b82f6"
            strokeWidth="0.5"
          />
        ))}
        
        {/* 正态曲线 */}
        <path d={normalPath} fill="none" stroke="#ef4444" strokeWidth="2" />
        
        {/* 图例 */}
        <line x1={svgWidth - 100} y1={padding.top + 10} x2={svgWidth - 80} y2={padding.top + 10} stroke="#ef4444" strokeWidth="2" />
        <text x={svgWidth - 75} y={padding.top + 14} className="text-xs fill-slate-600">Normal fit</text>
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border-2 border-orange-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📊</span>
        <div>
          <h3 className="text-xl font-bold text-orange-800">Box-Cox转换可视化器</h3>
          <p className="text-sm text-orange-600">将偏斜分布转换为正态分布</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div>
          <label className="text-sm font-semibold text-slate-700 mb-2 block">
            λ参数：{lambda.toFixed(2)}
          </label>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={lambda}
            onChange={(e) => setLambda(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>-2.0 (倒数²)</span>
            <span>-1.0 (倒数)</span>
            <span>0.0 (对数)</span>
            <span>0.5 (平方根)</span>
            <span>2.0 (平方)</span>
          </div>
        </div>
      </div>

      {/* 公式说明 */}
      <div className="bg-white rounded-xl p-4 mb-4 border-2 border-orange-200">
        <h4 className="font-bold text-orange-800 mb-2">Box-Cox转换公式</h4>
        <div className="bg-orange-50 rounded-lg p-3 space-y-2">
          <div className="font-mono text-sm text-center">
            {Math.abs(lambda) < 0.1 ? (
              <span>x(λ) = ln(x) （λ = 0）</span>
            ) : (
              <span>x(λ) = (x^λ - 1) / λ （λ ≠ 0）</span>
            )}
          </div>
          <div className="text-xs text-slate-600 text-center">
            当前λ = {lambda.toFixed(2)}
          </div>
        </div>
      </div>

      {/* 直方图对比 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-xl p-3 border border-slate-200">
          {renderHistogram(originalHist, originalData, '原始数据（指数分布）')}
        </div>
        <div className="bg-white rounded-xl p-3 border border-slate-200">
          {renderHistogram(transformedHist, transformedData, '转换后数据')}
        </div>
      </div>

      {/* 特殊λ值说明 */}
      <div className="grid md:grid-cols-3 gap-3 mb-4">
        {[
          { lambda: -1, name: '倒数转换', formula: 'y = -1/x' },
          { lambda: 0, name: '对数转换', formula: 'y = ln(x)' },
          { lambda: 0.5, name: '平方根转换', formula: 'y = √x' },
        ].map(({ lambda: l, name, formula }) => (
          <button
            key={l}
            onClick={() => setLambda(l)}
            className={`p-3 rounded-lg border-2 transition-all ${
              Math.abs(lambda - l) < 0.1
                ? 'bg-orange-100 border-orange-400'
                : 'bg-white border-slate-200 hover:border-orange-200'
            }`}
          >
            <div className="font-semibold text-orange-800 text-sm">{name}</div>
            <div className="text-xs text-slate-600 font-mono mt-1">{formula}</div>
          </button>
        ))}
      </div>

      {/* 正态性指标 */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
        <h4 className="font-bold text-orange-800 mb-2">💡 关键概念</h4>
        <div className="text-sm text-orange-700 space-y-1">
          <div>• <strong>目标：</strong>通过调节λ，使数据更接近正态分布</div>
          <div>• <strong>限制：</strong>要求原始数据必须为正数（x {'>'} 0）</div>
          <div>• <strong>应用：</strong>回归分析、方差分析等假设正态性的方法</div>
          <div>• <strong>自动选择：</strong>可用最大似然估计自动找到最优λ</div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4 border-l-4 border-orange-500 mt-4">
        <div className="text-sm font-bold text-orange-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-orange-700 space-y-1">
          <li>• 拖动λ滑块，观察直方图形状如何变化</li>
          <li>• 当λ接近0时，转换效果接近对数转换</li>
          <li>• 红色曲线是拟合的正态分布，越贴合说明正态性越好</li>
          <li>• 对于负偏斜数据，尝试λ {'>'} 1；正偏斜数据尝试λ {'<'} 1</li>
        </ul>
      </div>
    </div>
  );
}
