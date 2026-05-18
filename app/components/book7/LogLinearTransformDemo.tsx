'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function LogLinearTransformDemo() {
  const [transformType, setTransformType] = useState<'log-linear' | 'linear-log' | 'log-log'>('log-linear');

  // 生成示例数据
  const { originalData, transformedData, fittedLine } = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    
    // 根据变换类型生成不同形状的数据
    for (let i = 1; i <= 30; i++) {
      const x = i / 5;
      let y;
      
      if (transformType === 'log-linear') {
        // 指数形状: y = exp(b0 + b1*x)
        y = Math.exp(0.5 + 0.3 * x) + (Math.random() - 0.5) * 50;
      } else if (transformType === 'linear-log') {
        // 对数形状: y = b0 + b1*ln(x)
        y = 2 + 1.5 * Math.log(x) + (Math.random() - 0.5) * 0.5;
      } else {
        // 幂律形状: y = x^b
        y = Math.pow(x, 1.5) + (Math.random() - 0.5) * 0.3;
      }
      
      points.push({ x, y: Math.max(y, 0.01) }); // 确保y>0
    }

    // 变换数据
    const transformed = points.map(p => {
      if (transformType === 'log-linear') {
        return { x: p.x, y: Math.log(p.y) };
      } else if (transformType === 'linear-log') {
        return { x: Math.log(p.x), y: p.y };
      } else {
        return { x: Math.log(p.x), y: Math.log(p.y) };
      }
    });

    // 简单线性拟合
    const n = transformed.length;
    const sumX = transformed.reduce((acc, p) => acc + p.x, 0);
    const sumY = transformed.reduce((acc, p) => acc + p.y, 0);
    const sumXY = transformed.reduce((acc, p) => acc + p.x * p.y, 0);
    const sumXX = transformed.reduce((acc, p) => acc + p.x * p.x, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // 生成拟合线
    const xMin = Math.min(...transformed.map(p => p.x));
    const xMax = Math.max(...transformed.map(p => p.x));
    const fitted: { x: number; y: number }[] = [];
    for (let i = 0; i <= 50; i++) {
      const x = xMin + (xMax - xMin) * (i / 50);
      const y = intercept + slope * x;
      fitted.push({ x, y });
    }

    return {
      originalData: points,
      transformedData: transformed,
      fittedLine: fitted
    };
  }, [transformType]);

  // SVG参数
  const width = 300;
  const height = 250;
  const padding = { top: 15, right: 15, bottom: 30, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const renderChart = (data: { x: number; y: number }[], title: string, showFit: boolean = false) => {
    const xMin = Math.min(...data.map(p => p.x));
    const xMax = Math.max(...data.map(p => p.x));
    const yMin = Math.min(...data.map(p => p.y));
    const yMax = Math.max(...data.map(p => p.y));

    const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
    const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <div className="bg-white rounded-lg p-3 border border-blue-200">
        <div className="text-xs font-semibold text-blue-900 mb-2 text-center">{title}</div>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {/* 坐标轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth="1.5" />
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth="1.5" />

          {/* 拟合线 */}
          {showFit && fittedLine.length > 0 && (
            <polyline
              points={fittedLine.map(p => `${padding.left + xScale(p.x)},${padding.top + yScale(p.y)}`).join(' ')}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
            />
          )}

          {/* 数据点 */}
          {data.map((p, i) => (
            <circle
              key={i}
              cx={padding.left + xScale(p.x)}
              cy={padding.top + yScale(p.y)}
              r="3"
              fill="#3b82f6"
              opacity="0.6"
            />
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-blue-900 mb-2">对数变换回归</h3>
        <p className="text-blue-700">
          通过对数变换将非线性关系转化为线性关系
        </p>
      </div>

      {/* 变换类型选择 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { type: 'log-linear' as const, label: '对数-线性', formula: 'ln(y) = b₀ + b₁x' },
          { type: 'linear-log' as const, label: '线性-对数', formula: 'y = b₀ + b₁ln(x)' },
          { type: 'log-log' as const, label: '双对数', formula: 'ln(y) = b₀ + b₁ln(x)' }
        ].map(item => (
          <button
            key={item.type}
            onClick={() => setTransformType(item.type)}
            className={`p-3 rounded-lg border-2 transition-all ${
              transformType === item.type
                ? 'bg-blue-100 border-blue-400 shadow-md'
                : 'bg-white border-blue-200 hover:border-blue-300'
            }`}
          >
            <div className={`font-semibold mb-1 ${transformType === item.type ? 'text-blue-900' : 'text-gray-700'}`}>
              {item.label}
            </div>
            <div className="text-xs font-mono text-gray-600">{item.formula}</div>
          </button>
        ))}
      </div>

      {/* 变换演示 */}
      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 mb-6">
        <h4 className="text-lg font-bold text-blue-900 mb-4">
          {transformType === 'log-linear' && '对数-线性模型：指数形状数据'}
          {transformType === 'linear-log' && '线性-对数模型：对数形状数据'}
          {transformType === 'log-log' && '双对数模型：幂律形状数据'}
        </h4>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 原始数据 */}
          <div>
            {renderChart(
              originalData,
              transformType === 'log-linear' ? '(a) 原始数据 (指数形状)' :
              transformType === 'linear-log' ? '(a) 原始数据 (对数形状)' :
              '(a) 原始数据 (幂律形状)',
              false
            )}
          </div>

          {/* 变换后数据 */}
          <div>
            {renderChart(
              transformedData,
              transformType === 'log-linear' ? '(b) ln(y) vs x (线性)' :
              transformType === 'linear-log' ? '(b) y vs ln(x) (线性)' :
              '(b) ln(y) vs ln(x) (线性)',
              true
            )}
          </div>
        </div>

        <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="text-sm text-blue-900">
            <strong>变换效果：</strong>
            {transformType === 'log-linear' && '对y取对数后，指数关系变为线性关系'}
            {transformType === 'linear-log' && '对x取对数后，对数关系变为线性关系'}
            {transformType === 'log-log' && '对x和y都取对数后，幂律关系变为线性关系'}
          </div>
        </div>
      </div>

      {/* 模型说明 */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4 border-2 border-orange-300">
          <h5 className="font-semibold text-orange-900 mb-2">对数-线性</h5>
          <div className="text-sm text-orange-800 space-y-1">
            <div className="font-mono text-xs">ln(y) = b₀ + b₁x</div>
            <div className="font-mono text-xs">⇓</div>
            <div className="font-mono text-xs">y = exp(b₀ + b₁x)</div>
            <div className="text-xs mt-2">适用于指数增长数据</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
          <h5 className="font-semibold text-green-900 mb-2">线性-对数</h5>
          <div className="text-sm text-green-800 space-y-1">
            <div className="font-mono text-xs">y = b₀ + b₁ln(x)</div>
            <div className="text-xs mt-2">适用于对数增长数据</div>
            <div className="text-xs">增长速度递减</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
          <h5 className="font-semibold text-purple-900 mb-2">双对数</h5>
          <div className="text-sm text-purple-800 space-y-1">
            <div className="font-mono text-xs">ln(y) = b₀ + b₁ln(x)</div>
            <div className="font-mono text-xs">⇓</div>
            <div className="font-mono text-xs">y = exp(b₀) · x^b₁</div>
            <div className="text-xs mt-2">适用于幂律关系</div>
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>🎯 核心思想：</strong>许多非线性关系可以通过对数变换转化为线性关系。
          变换后可以使用简单的线性回归求解，最后通过反变换得到原始空间的预测结果。
          注意：对数变换要求数据必须大于0。
        </p>
      </div>
    </div>
  );
}
