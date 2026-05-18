'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const AxisCustomizer = () => {
  const [config, setConfig] = useState({
    showXAxis: true,
    showYAxis: true,
    showXTicks: true,
    showYTicks: true,
    showXLabels: true,
    showYLabels: true,
    xTickDirection: 'out',
    yTickDirection: 'out',
    xTickColor: '#000000',
    yTickColor: '#000000',
    xTickLength: 5,
    yTickLength: 5,
    xLabelRotation: 0,
    yLabelRotation: 0,
    tickPosition: 'default',
    labelFormat: 'decimal',
  });

  const generateData = () => {
    const x: number[] = [];
    const y: number[] = [];
    for (let i = -15; i <= 15; i += 0.5) {
      x.push(i);
      y.push(Math.sin(i));
    }
    return { x, y };
  };

  const { x, y } = generateData();
  const width = 450;
  const height = 300;
  const padding = 50;

  const xScale = (val: number) => padding + ((val + 15) / 30) * (width - 2 * padding);
  const yScale = (val: number) => height - padding - ((val + 1.5) / 3) * (height - 2 * padding);

  const pathData = x.map((xi, i) => `${i === 0 ? 'M' : 'L'} ${xScale(xi)} ${yScale(y[i])}`).join(' ');

  const xTicks = [-15, -10, -5, 0, 5, 10, 15];
  const yTicks = [-1, -0.5, 0, 0.5, 1];

  const formatLabel = (val: number) => {
    if (config.labelFormat === 'decimal') return val.toFixed(1);
    if (config.labelFormat === 'pi' && Math.abs(val % (Math.PI)) < 0.1) {
      const factor = Math.round(val / Math.PI);
      if (factor === 0) return '0';
      if (factor === 1) return 'π';
      if (factor === -1) return '-π';
      return `${factor}π`;
    }
    return val.toFixed(2);
  };

  const getTickY = () => {
    if (config.tickPosition === 'top') return padding;
    if (config.tickPosition === 'both') return null;
    return height - padding;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.3 图轴自定义器</CardTitle>
        <p className="text-sm text-slate-600">
          自定义刻度、标签、方向和格式
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
              {/* 网格 */}
              <defs>
                <pattern id="grid-axis" width="40" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-axis)" />

              {/* 曲线 */}
              <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="2.5" />

              {/* 图脊 */}
              <rect
                x={padding}
                y={padding}
                width={width - 2 * padding}
                height={height - 2 * padding}
                fill="none"
                stroke="#000"
                strokeWidth="2"
              />

              {/* X轴刻度和标签 */}
              {config.showXTicks && xTicks.map((tick) => {
                const tickY = getTickY();
                const isBottom = tickY === height - padding;
                const isTop = tickY === padding;
                const isBoth = tickY === null;

                return (
                  <g key={`x-${tick}`}>
                    {/* 底部刻度 */}
                    {(isBottom || isBoth) && (
                      <line
                        x1={xScale(tick)}
                        y1={height - padding}
                        x2={xScale(tick)}
                        y2={
                          height - padding +
                          (config.xTickDirection === 'in' ? -config.xTickLength :
                           config.xTickDirection === 'inout' ? -config.xTickLength / 2 : config.xTickLength)
                        }
                        stroke={config.xTickColor}
                        strokeWidth="2"
                      />
                    )}
                    {/* 顶部刻度 */}
                    {(isTop || isBoth) && (
                      <line
                        x1={xScale(tick)}
                        y1={padding}
                        x2={xScale(tick)}
                        y2={
                          padding +
                          (config.xTickDirection === 'in' ? config.xTickLength :
                           config.xTickDirection === 'inout' ? config.xTickLength / 2 : -config.xTickLength)
                        }
                        stroke={config.xTickColor}
                        strokeWidth="2"
                      />
                    )}
                    {/* 标签 */}
                    {config.showXLabels && (
                      <text
                        x={xScale(tick)}
                        y={config.tickPosition === 'top' ? padding - 10 : height - padding + 20}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#000"
                        transform={`rotate(${config.xLabelRotation}, ${xScale(tick)}, ${config.tickPosition === 'top' ? padding - 10 : height - padding + 20})`}
                      >
                        {formatLabel(tick)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Y轴刻度和标签 */}
              {config.showYTicks && yTicks.map((tick) => (
                <g key={`y-${tick}`}>
                  <line
                    x1={padding}
                    y1={yScale(tick)}
                    x2={
                      padding +
                      (config.yTickDirection === 'in' ? config.yTickLength :
                       config.yTickDirection === 'inout' ? config.yTickLength / 2 : -config.yTickLength)
                    }
                    y2={yScale(tick)}
                    stroke={config.yTickColor}
                    strokeWidth="2"
                  />
                  {config.showYLabels && (
                    <text
                      x={padding - 10}
                      y={yScale(tick)}
                      textAnchor="end"
                      alignmentBaseline="middle"
                      fontSize="11"
                      fill="#000"
                      transform={`rotate(${config.yLabelRotation}, ${padding - 10}, ${yScale(tick)})`}
                    >
                      {formatLabel(tick)}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 可见性 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">轴显示</h4>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showXTicks}
                    onChange={(e) => setConfig({ ...config, showXTicks: e.target.checked })}
                    className="rounded"
                  />
                  X轴刻度
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showYTicks}
                    onChange={(e) => setConfig({ ...config, showYTicks: e.target.checked })}
                    className="rounded"
                  />
                  Y轴刻度
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showXLabels}
                    onChange={(e) => setConfig({ ...config, showXLabels: e.target.checked })}
                    className="rounded"
                  />
                  X轴标签
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showYLabels}
                    onChange={(e) => setConfig({ ...config, showYLabels: e.target.checked })}
                    className="rounded"
                  />
                  Y轴标签
                </label>
              </div>
            </div>

            {/* 刻度位置 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">刻度位置</h4>
              <select
                value={config.tickPosition}
                onChange={(e) => setConfig({ ...config, tickPosition: e.target.value })}
                className="w-full px-2 py-1 text-sm border rounded"
              >
                <option value="default">默认（下/左）</option>
                <option value="top">顶部/右侧</option>
                <option value="both">两侧</option>
              </select>
            </div>

            {/* 刻度方向 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">刻度方向</h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-600">X轴</label>
                  <select
                    value={config.xTickDirection}
                    onChange={(e) => setConfig({ ...config, xTickDirection: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="out">向外</option>
                    <option value="in">向内</option>
                    <option value="inout">双向</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-600">Y轴</label>
                  <select
                    value={config.yTickDirection}
                    onChange={(e) => setConfig({ ...config, yTickDirection: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="out">向外</option>
                    <option value="in">向内</option>
                    <option value="inout">双向</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 刻度长度 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">刻度长度</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">X轴: {config.xTickLength}px</label>
                  <input
                    type="range"
                    min="2"
                    max="15"
                    value={config.xTickLength}
                    onChange={(e) => setConfig({ ...config, xTickLength: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">Y轴: {config.yTickLength}px</label>
                  <input
                    type="range"
                    min="2"
                    max="15"
                    value={config.yTickLength}
                    onChange={(e) => setConfig({ ...config, yTickLength: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 标签旋转 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">标签旋转</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">X轴: {config.xLabelRotation}°</label>
                  <input
                    type="range"
                    min="-90"
                    max="90"
                    value={config.xLabelRotation}
                    onChange={(e) => setConfig({ ...config, xLabelRotation: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">Y轴: {config.yLabelRotation}°</label>
                  <input
                    type="range"
                    min="-90"
                    max="90"
                    value={config.yLabelRotation}
                    onChange={(e) => setConfig({ ...config, yLabelRotation: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 标签格式 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">标签格式</h4>
              <select
                value={config.labelFormat}
                onChange={(e) => setConfig({ ...config, labelFormat: e.target.value })}
                className="w-full px-2 py-1 text-sm border rounded"
              >
                <option value="decimal">小数</option>
                <option value="pi">π倍数</option>
              </select>
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-purple-50 rounded-lg text-sm">
          <h4 className="font-semibold text-purple-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-purple-800">
            <li>• <strong>刻度位置</strong>：ax.tick_params(bottom=True, top=False)</li>
            <li>• <strong>刻度方向</strong>：direction=&apos;in&apos; | &apos;out&apos; | &apos;inout&apos;</li>
            <li>• <strong>标签旋转</strong>：ax.tick_params(axis=&apos;x&apos;, rotation=45)</li>
            <li>• <strong>格式化器</strong>：ax.xaxis.set_major_formatter(FormatStrFormatter(&apos;%.2f&apos;))</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default AxisCustomizer;
