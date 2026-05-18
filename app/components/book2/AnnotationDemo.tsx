'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const AnnotationDemo = () => {
  const [config, setConfig] = useState({
    xLabelPosition: 'center',
    yLabelPosition: 'center',
    titlePosition: 'center',
    xLabelOnTop: false,
    showTitle: true,
    showXLabel: true,
    showYLabel: true,
    showLegend: true,
    legendPosition: 'best',
    multilineTitle: false,
  });

  const generateData = () => {
    const x: number[] = [];
    const y1: number[] = [];
    const y2: number[] = [];
    for (let i = -4; i <= 4; i += 0.1) {
      x.push(i);
      y1.push(i * Math.exp(-i * i));
      y2.push(Math.exp(-i * i) / 2);
    }
    return { x, y1, y2 };
  };

  const { x, y1, y2 } = generateData();
  const width = 450;
  const height = 350;
  const padding = 60;

  const xScale = (val: number) => padding + ((val + 4) / 8) * (width - 2 * padding);
  const yScale = (val: number) => height - padding - ((val + 0.5) / 1) * (height - 2 * padding);

  const path1 = x.map((xi, i) => `${i === 0 ? 'M' : 'L'} ${xScale(xi)} ${yScale(y1[i])}`).join(' ');
  const path2 = x.map((xi, i) => `${i === 0 ? 'M' : 'L'} ${xScale(xi)} ${yScale(y2[i])}`).join(' ');

  const getLabelX = (position: string) => {
    if (position === 'left') return padding + 10;
    if (position === 'right') return width - padding - 10;
    return width / 2;
  };

  const getLabelY = (position: string, isTop: boolean = false) => {
    if (isTop) {
      if (position === 'top') return padding - 25;
      if (position === 'bottom') return height - padding + 5;
      return padding - 10;
    }
    if (position === 'top') return padding + 10;
    if (position === 'bottom') return height - padding - 10;
    return height / 2;
  };

  const getTitleY = () => {
    if (config.multilineTitle) return padding - 35;
    return padding - 20;
  };

  const legendItems = [
    { color: '#3b82f6', label: 'Function A' },
    { color: '#f97316', label: 'Function B' },
  ];

  const getLegendPosition = () => {
    const positions = {
      'upper right': { x: width - padding - 10, y: padding + 10, anchor: 'end' },
      'upper left': { x: padding + 10, y: padding + 10, anchor: 'start' },
      'lower left': { x: padding + 10, y: height - padding - 50, anchor: 'start' },
      'lower right': { x: width - padding - 10, y: height - padding - 50, anchor: 'end' },
      'center': { x: width / 2, y: height / 2, anchor: 'middle' },
      'best': { x: width - padding - 10, y: padding + 10, anchor: 'end' },
    };
    return positions[config.legendPosition as keyof typeof positions];
  };

  const legendPos = getLegendPosition();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.5 标注演示</CardTitle>
        <p className="text-sm text-slate-600">
          自定义轴标签、标题和图例的位置
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
              {/* 网格 */}
              <defs>
                <pattern id="grid-annotation" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid-annotation)" />

              {/* 曲线 */}
              <path d={path1} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
              <path d={path2} fill="none" stroke="#f97316" strokeWidth="2.5" />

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

              {/* 标题 */}
              {config.showTitle && (
                <>
                  <text
                    x={config.titlePosition === 'left' ? padding : config.titlePosition === 'right' ? width - padding : width / 2}
                    y={getTitleY()}
                    textAnchor={config.titlePosition === 'left' ? 'start' : config.titlePosition === 'right' ? 'end' : 'middle'}
                    fontSize="14"
                    fontWeight="bold"
                    fill="#000"
                  >
                    {config.multilineTitle ? 'Multi-line Title' : 'This is the Title'}
                  </text>
                  {config.multilineTitle && (
                    <text
                      x={config.titlePosition === 'left' ? padding : config.titlePosition === 'right' ? width - padding : width / 2}
                      y={getTitleY() + 15}
                      textAnchor={config.titlePosition === 'left' ? 'start' : config.titlePosition === 'right' ? 'end' : 'middle'}
                      fontSize="12"
                      fill="#666"
                    >
                      With subtitle line
                    </text>
                  )}
                </>
              )}

              {/* X轴标签 */}
              {config.showXLabel && (
                <text
                  x={getLabelX(config.xLabelPosition)}
                  y={config.xLabelOnTop ? padding - 10 : height - padding + 35}
                  textAnchor={config.xLabelPosition === 'left' ? 'start' : config.xLabelPosition === 'right' ? 'end' : 'middle'}
                  fontSize="12"
                  fontWeight="600"
                  fill="#444"
                >
                  X Axis Label
                </text>
              )}

              {/* Y轴标签 */}
              {config.showYLabel && (
                <text
                  x={padding - 40}
                  y={getLabelY(config.yLabelPosition)}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#444"
                  transform={`rotate(-90, ${padding - 40}, ${getLabelY(config.yLabelPosition)})`}
                >
                  Y Axis Label
                </text>
              )}

              {/* 图例 */}
              {config.showLegend && (
                <g>
                  <rect
                    x={legendPos.anchor === 'end' ? legendPos.x - 110 : legendPos.anchor === 'start' ? legendPos.x : legendPos.x - 55}
                    y={legendPos.y}
                    width="110"
                    height="50"
                    fill="white"
                    stroke="#ddd"
                    strokeWidth="1"
                    rx="4"
                  />
                  {legendItems.map((item, i) => (
                    <g key={i}>
                      <line
                        x1={legendPos.anchor === 'end' ? legendPos.x - 95 : legendPos.anchor === 'start' ? legendPos.x + 15 : legendPos.x - 40}
                        y1={legendPos.y + 15 + i * 20}
                        x2={legendPos.anchor === 'end' ? legendPos.x - 75 : legendPos.anchor === 'start' ? legendPos.x + 35 : legendPos.x - 20}
                        y2={legendPos.y + 15 + i * 20}
                        stroke={item.color}
                        strokeWidth="3"
                      />
                      <text
                        x={legendPos.anchor === 'end' ? legendPos.x - 70 : legendPos.anchor === 'start' ? legendPos.x + 40 : legendPos.x - 15}
                        y={legendPos.y + 15 + i * 20}
                        textAnchor="start"
                        alignmentBaseline="middle"
                        fontSize="11"
                        fill="#333"
                      >
                        {item.label}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 显示控制 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">显示元素</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showTitle}
                    onChange={(e) => setConfig({ ...config, showTitle: e.target.checked })}
                    className="rounded"
                  />
                  显示标题
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showXLabel}
                    onChange={(e) => setConfig({ ...config, showXLabel: e.target.checked })}
                    className="rounded"
                  />
                  显示X轴标签
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showYLabel}
                    onChange={(e) => setConfig({ ...config, showYLabel: e.target.checked })}
                    className="rounded"
                  />
                  显示Y轴标签
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showLegend}
                    onChange={(e) => setConfig({ ...config, showLegend: e.target.checked })}
                    className="rounded"
                  />
                  显示图例
                </label>
              </div>
            </div>

            {/* 标题设置 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">标题设置</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">位置</label>
                  <select
                    value={config.titlePosition}
                    onChange={(e) => setConfig({ ...config, titlePosition: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="left">左对齐</option>
                    <option value="center">居中</option>
                    <option value="right">右对齐</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.multilineTitle}
                    onChange={(e) => setConfig({ ...config, multilineTitle: e.target.checked })}
                    className="rounded"
                  />
                  多行标题
                </label>
              </div>
            </div>

            {/* X轴标签设置 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">X轴标签</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">位置</label>
                  <select
                    value={config.xLabelPosition}
                    onChange={(e) => setConfig({ ...config, xLabelPosition: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="left">左</option>
                    <option value="center">中</option>
                    <option value="right">右</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.xLabelOnTop}
                    onChange={(e) => setConfig({ ...config, xLabelOnTop: e.target.checked })}
                    className="rounded"
                  />
                  放置在顶部
                </label>
              </div>
            </div>

            {/* Y轴标签设置 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Y轴标签</h4>
              <div>
                <label className="text-xs text-slate-600">位置</label>
                <select
                  value={config.yLabelPosition}
                  onChange={(e) => setConfig({ ...config, yLabelPosition: e.target.value })}
                  className="w-full mt-1 px-2 py-1 text-sm border rounded"
                >
                  <option value="top">顶部</option>
                  <option value="center">居中</option>
                  <option value="bottom">底部</option>
                </select>
              </div>
            </div>

            {/* 图例设置 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">图例位置</h4>
              <select
                value={config.legendPosition}
                onChange={(e) => setConfig({ ...config, legendPosition: e.target.value })}
                className="w-full px-2 py-1 text-sm border rounded"
              >
                <option value="best">最佳位置</option>
                <option value="upper right">右上</option>
                <option value="upper left">左上</option>
                <option value="lower left">左下</option>
                <option value="lower right">右下</option>
                <option value="center">中心</option>
              </select>
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-pink-50 rounded-lg text-sm">
          <h4 className="font-semibold text-pink-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-pink-800">
            <li>• <strong>轴标签</strong>：ax.set_xlabel(&apos;X Axis&apos;, loc=&apos;left&apos;/&apos;center&apos;/&apos;right&apos;)</li>
            <li>• <strong>标题</strong>：ax.set_title(&apos;Title&apos;, loc=&apos;left&apos;/&apos;center&apos;/&apos;right&apos;)</li>
            <li>• <strong>标签位置</strong>：ax.xaxis.set_label_position(&apos;top&apos;)</li>
            <li>• <strong>图例</strong>：plt.legend(loc=&apos;upper right&apos;/&apos;best&apos;)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default AnnotationDemo;
