'use client';
import React, { useState, useMemo } from 'react';

type DataPattern = 'good' | 'nonlinear' | 'heteroscedastic' | 'outliers';

export default function ResidualDiagnosticsPlay() {
  const [pattern, setPattern] = useState<DataPattern>('good');
  const [activeChart, setActiveChart] = useState<'residual' | 'qq' | 'histogram' | 'scale'>('residual');

  // 生成不同模式的数据
  const generateData = useMemo(() => {
    const n = 50;
    const points = [];
    
    for (let i = 0; i < n; i++) {
      const x = (i / n) * 10;
      let y, residual;
      
      switch (pattern) {
        case 'good':
          // 良好的线性关系
          y = 2 * x + 5 + (Math.random() - 0.5) * 2;
          residual = y - (2 * x + 5);
          break;
        case 'nonlinear':
          // 非线性关系
          const yTrue = 0.5 * x * x - 2 * x + 5;
          y = yTrue + (Math.random() - 0.5) * 2;
          residual = y - (2 * x + 5); // 用线性拟合
          break;
        case 'heteroscedastic':
          // 异方差
          const variance = 0.3 + x * 0.3;
          y = 2 * x + 5 + (Math.random() - 0.5) * 2 * variance;
          residual = y - (2 * x + 5);
          break;
        case 'outliers':
          // 有异常值
          y = 2 * x + 5 + (Math.random() - 0.5) * 2;
          // 添加几个异常值
          if (i === 10 || i === 30 || i === 45) {
            y += (Math.random() > 0.5 ? 8 : -8);
          }
          residual = y - (2 * x + 5);
          break;
      }
      
      const fitted = 2 * x + 5;
      points.push({ x, y, fitted, residual });
    }
    
    return points;
  }, [pattern]);

  // 标准化残差
  const standardizedResiduals = useMemo(() => {
    const residuals = generateData.map(p => p.residual);
    const mean = residuals.reduce((a, b) => a + b, 0) / residuals.length;
    const variance = residuals.reduce((a, b) => a + (b - mean) ** 2, 0) / residuals.length;
    const std = Math.sqrt(variance);
    return residuals.map(r => (r - mean) / std);
  }, [generateData]);

  // QQ图理论分位数
  const qqData = useMemo(() => {
    const sorted = [...standardizedResiduals].sort((a, b) => a - b);
    return sorted.map((actual, i) => {
      const theoretical = -3 + (6 * i) / (sorted.length - 1);
      return { theoretical, actual };
    });
  }, [standardizedResiduals]);

  // SVG尺寸
  const width = 350;
  const height = 300;
  const margin = { top: 30, right: 20, bottom: 40, left: 50 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 获取模式描述
  const getPatternInfo = () => {
    switch (pattern) {
      case 'good':
        return {
          name: '✅ 良好模型',
          color: 'green',
          issues: '无明显问题',
          description: '残差随机分布，满足假设'
        };
      case 'nonlinear':
        return {
          name: '📈 非线性',
          color: 'orange',
          issues: '残差呈曲线模式',
          description: '需要添加多项式项或变换'
        };
      case 'heteroscedastic':
        return {
          name: '📊 异方差',
          color: 'red',
          issues: '残差方差随X增大',
          description: '考虑对Y取对数或加权最小二乘'
        };
      case 'outliers':
        return {
          name: '⭐ 异常值',
          color: 'purple',
          issues: '存在极端残差',
          description: '检查数据质量或使用稳健回归'
        };
    }
  };

  const patternInfo = getPatternInfo();

  // 残差vs拟合值图
  const ResidualPlot = () => {
    const xScale = (x: number) => margin.left + (x / 10) * plotWidth;
    const yScale = (y: number) => margin.top + plotHeight / 2 - (y / 10) * (plotHeight / 2);

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 网格 */}
        <g>
          {[-5, 0, 5].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 零线 */}
        <line
          x1={margin.left}
          y1={yScale(0)}
          x2={width - margin.right}
          y2={yScale(0)}
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />

        {/* 坐标轴 */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 数据点 */}
        {generateData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.x)}
            cy={yScale(p.residual)}
            r="4"
            fill="#3b82f6"
            opacity="0.6"
          />
        ))}

        {/* 标签 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          拟合值
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          残差
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          残差 vs 拟合值
        </text>
      </svg>
    );
  };

  // QQ图
  const QQPlot = () => {
    const xScale = (x: number) => margin.left + ((x + 3) / 6) * plotWidth;
    const yScale = (y: number) => height - margin.bottom - ((y + 3) / 6) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 网格 */}
        <g>
          {[-2, 0, 2].map(val => (
            <React.Fragment key={val}>
              <line
                x1={xScale(val)}
                y1={margin.top}
                x2={xScale(val)}
                y2={height - margin.bottom}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
              <line
                x1={margin.left}
                y1={yScale(val)}
                x2={width - margin.right}
                y2={yScale(val)}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
            </React.Fragment>
          ))}
        </g>

        {/* 45度参考线 */}
        <line
          x1={xScale(-3)}
          y1={yScale(-3)}
          x2={xScale(3)}
          y2={yScale(3)}
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />

        {/* 坐标轴 */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 数据点 */}
        {qqData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.theoretical)}
            cy={yScale(p.actual)}
            r="4"
            fill="#8b5cf6"
            opacity="0.6"
          />
        ))}

        {/* 标签 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          理论分位数
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          样本分位数
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          Q-Q图
        </text>
      </svg>
    );
  };

  // 残差直方图
  const HistogramPlot = () => {
    const bins = 10;
    const min = Math.min(...standardizedResiduals);
    const max = Math.max(...standardizedResiduals);
    const binWidth = (max - min) / bins;
    
    const histogram = Array(bins).fill(0);
    standardizedResiduals.forEach(r => {
      const binIndex = Math.min(Math.floor((r - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);
    const xScale = (x: number) => margin.left + ((x - min) / (max - min)) * plotWidth;
    const yScale = (count: number) => height - margin.bottom - (count / maxCount) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 坐标轴 */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 柱状图 */}
        {histogram.map((count, i) => {
          const x1 = xScale(min + i * binWidth);
          const x2 = xScale(min + (i + 1) * binWidth);
          const barHeight = (count / maxCount) * plotHeight;
          
          return (
            <rect
              key={i}
              x={x1}
              y={height - margin.bottom - barHeight}
              width={x2 - x1 - 2}
              height={barHeight}
              fill="#10b981"
              opacity="0.7"
              stroke="#059669"
              strokeWidth="1"
            />
          );
        })}

        {/* 正态曲线（简化） */}
        <path
          d={Array.from({ length: 50 }, (_, i) => {
            const x = min + (i / 49) * (max - min);
            const gaussian = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
            const y = height - margin.bottom - (gaussian * maxCount * 2.5) * (plotHeight / maxCount);
            return `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${y}`;
          }).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
        />

        {/* 标签 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          标准化残差
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          频数
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          残差直方图
        </text>
      </svg>
    );
  };

  // Scale-Location图
  const ScaleLocationPlot = () => {
    const sqrtAbsResiduals = standardizedResiduals.map(r => Math.sqrt(Math.abs(r)));
    const xScale = (x: number) => margin.left + (x / 10) * plotWidth;
    const yScale = (y: number) => height - margin.bottom - (y / 2) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 网格 */}
        <g>
          {[0, 0.5, 1, 1.5].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 坐标轴 */}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 数据点 */}
        {generateData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.x)}
            cy={yScale(sqrtAbsResiduals[i])}
            r="4"
            fill="#f59e0b"
            opacity="0.6"
          />
        ))}

        {/* 标签 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          拟合值
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          √|标准化残差|
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          Scale-Location图
        </text>
      </svg>
    );
  };

  const charts = {
    residual: <ResidualPlot />,
    qq: <QQPlot />,
    histogram: <HistogramPlot />,
    scale: <ScaleLocationPlot />
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔍 残差诊断：4种诊断图
        </h3>
        <p className="text-sm text-slate-600">
          切换不同数据模式，观察残差图如何揭示模型问题
        </p>
      </div>

      {/* 数据模式选择 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {(['good', 'nonlinear', 'heteroscedastic', 'outliers'] as DataPattern[]).map(p => {
          const info = { good: '✅ 良好', nonlinear: '📈 非线性', heteroscedastic: '📊 异方差', outliers: '⭐ 异常值' }[p];
          return (
            <button
              key={p}
              onClick={() => setPattern(p)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                pattern === p
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {info}
            </button>
          );
        })}
      </div>

      {/* 当前模式信息 */}
      <div className={
        pattern === 'good' ? 'bg-green-50 border border-green-200 rounded-lg p-3 mb-4' :
        pattern === 'nonlinear' ? 'bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4' :
        pattern === 'heteroscedastic' ? 'bg-red-50 border border-red-200 rounded-lg p-3 mb-4' :
        'bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4'
      }>
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <div className={
              pattern === 'good' ? 'font-bold text-green-800 mb-1' :
              pattern === 'nonlinear' ? 'font-bold text-orange-800 mb-1' :
              pattern === 'heteroscedastic' ? 'font-bold text-red-800 mb-1' :
              'font-bold text-purple-800 mb-1'
            }>{patternInfo.name}</div>
            <div className={
              pattern === 'good' ? 'text-xs text-green-700' :
              pattern === 'nonlinear' ? 'text-xs text-orange-700' :
              pattern === 'heteroscedastic' ? 'text-xs text-red-700' :
              'text-xs text-purple-700'
            }>
              <strong>问题：</strong>{patternInfo.issues}<br />
              <strong>建议：</strong>{patternInfo.description}
            </div>
          </div>
        </div>
      </div>

      {/* 诊断图选择 */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[
          { key: 'residual', label: '残差vs拟合值', icon: '📉' },
          { key: 'qq', label: 'Q-Q图', icon: '📊' },
          { key: 'histogram', label: '直方图', icon: '📶' },
          { key: 'scale', label: 'Scale-Location', icon: '📏' }
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setActiveChart(key as typeof activeChart)}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeChart === key
                ? 'bg-purple-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {/* 主图表区域 */}
      <div className="flex justify-center mb-4">
        {charts[activeChart]}
      </div>

      {/* 诊断说明 */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="font-bold text-blue-800 text-sm mb-2">✅ 好模式</div>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• <strong>残差图</strong>：随机分布在0附近</li>
            <li>• <strong>Q-Q图</strong>：点在45°线上</li>
            <li>• <strong>直方图</strong>：钟形（正态）</li>
            <li>• <strong>S-L图</strong>：水平无趋势</li>
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="font-bold text-red-800 text-sm mb-2">❌ 坏模式</div>
          <ul className="text-xs text-red-700 space-y-1">
            <li>• <strong>非线性</strong>：残差呈曲线</li>
            <li>• <strong>异方差</strong>：扇形扩散</li>
            <li>• <strong>非正态</strong>：Q-Q图偏离</li>
            <li>• <strong>异常值</strong>：极端点</li>
          </ul>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>使用提示</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>切换数据模式，观察不同问题在4种诊断图中的表现</li>
          <li>良好模型：所有图都显示理想模式</li>
          <li>有问题的模型：至少一种图会显示异常</li>
          <li>实际应用：同时查看多个诊断图，综合判断</li>
        </ul>
      </div>
    </div>
  );
}
