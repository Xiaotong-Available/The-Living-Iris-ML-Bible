'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const SpineCustomizer = () => {
  const [config, setConfig] = useState({
    topVisible: true,
    rightVisible: true,
    bottomVisible: true,
    leftVisible: true,
    bottomPosition: 'default',
    leftPosition: 'default',
    topColor: '#000000',
    rightColor: '#000000',
    bottomColor: '#000000',
    leftColor: '#000000',
    topAlpha: 1,
    rightAlpha: 1,
    bottomAlpha: 1,
    leftAlpha: 1,
    lineStyle: 'solid',
    lineWidth: 2,
  });

  const generateData = () => {
    const x: number[] = [];
    const y: number[] = [];
    for (let i = -4; i <= 4; i += 0.1) {
      x.push(i);
      y.push(i * Math.exp(-i * i));
    }
    return { x, y };
  };

  const { x, y } = generateData();
  const width = 400;
  const height = 300;
  const padding = 40;

  const xScale = (val: number) => padding + ((val + 4) / 8) * (width - 2 * padding);
  const yScale = (val: number) => height - padding - ((val + 0.5) / 1) * (height - 2 * padding);

  const getSpinePosition = (spine: string) => {
    if (spine === 'bottom') {
      if (config.bottomPosition === 'center') return yScale(0);
      if (config.bottomPosition === 'top') return padding;
      return height - padding;
    }
    if (spine === 'left') {
      if (config.leftPosition === 'center') return xScale(0);
      if (config.leftPosition === 'right') return width - padding;
      return padding;
    }
    return 0;
  };

  const pathData = x.map((xi, i) => `${i === 0 ? 'M' : 'L'} ${xScale(xi)} ${yScale(y[i])}`).join(' ');

  const presets = [
    { name: '默认', config: { topVisible: true, rightVisible: true, bottomVisible: true, leftVisible: true, bottomPosition: 'default', leftPosition: 'default' } },
    { name: '移除上右', config: { topVisible: false, rightVisible: false, bottomVisible: true, leftVisible: true, bottomPosition: 'default', leftPosition: 'default' } },
    { name: '中心坐标轴', config: { topVisible: false, rightVisible: false, bottomVisible: true, leftVisible: true, bottomPosition: 'center', leftPosition: 'center' } },
    { name: '仅左', config: { topVisible: false, rightVisible: false, bottomVisible: false, leftVisible: true, bottomPosition: 'default', leftPosition: 'default' } },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.1 图脊自定义器</CardTitle>
        <p className="text-sm text-slate-600">
          实时调整图脊（spines）的可见性、位置、颜色和样式
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
              {/* 网格 */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width={width} height={height} fill="url(#grid)" />

              {/* 曲线 */}
              <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="2.5" />

              {/* 图脊 */}
              {config.topVisible && (
                <line
                  x1={padding}
                  y1={padding}
                  x2={width - padding}
                  y2={padding}
                  stroke={config.topColor}
                  strokeWidth={config.lineWidth}
                  strokeDasharray={config.lineStyle === 'dashed' ? '5,5' : config.lineStyle === 'dotted' ? '2,2' : '0'}
                  opacity={config.topAlpha}
                />
              )}
              {config.rightVisible && (
                <line
                  x1={width - padding}
                  y1={padding}
                  x2={width - padding}
                  y2={height - padding}
                  stroke={config.rightColor}
                  strokeWidth={config.lineWidth}
                  strokeDasharray={config.lineStyle === 'dashed' ? '5,5' : config.lineStyle === 'dotted' ? '2,2' : '0'}
                  opacity={config.rightAlpha}
                />
              )}
              {config.bottomVisible && (
                <line
                  x1={padding}
                  y1={getSpinePosition('bottom')}
                  x2={width - padding}
                  y2={getSpinePosition('bottom')}
                  stroke={config.bottomColor}
                  strokeWidth={config.lineWidth}
                  strokeDasharray={config.lineStyle === 'dashed' ? '5,5' : config.lineStyle === 'dotted' ? '2,2' : '0'}
                  opacity={config.bottomAlpha}
                />
              )}
              {config.leftVisible && (
                <line
                  x1={getSpinePosition('left')}
                  y1={padding}
                  x2={getSpinePosition('left')}
                  y2={height - padding}
                  stroke={config.leftColor}
                  strokeWidth={config.lineWidth}
                  strokeDasharray={config.lineStyle === 'dashed' ? '5,5' : config.lineStyle === 'dotted' ? '2,2' : '0'}
                  opacity={config.leftAlpha}
                />
              )}
            </svg>

            {/* 预设按钮 */}
            <div className="mt-4 flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setConfig({ ...config, ...preset.config })}
                  className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 可见性控制 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">图脊可见性</h4>
              <div className="grid grid-cols-2 gap-2">
                {(['top', 'right', 'bottom', 'left'] as const).map((spine) => (
                  <label key={spine} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={config[`${spine}Visible` as keyof typeof config] as boolean}
                      onChange={(e) => setConfig({ ...config, [`${spine}Visible`]: e.target.checked })}
                      className="rounded"
                    />
                    <span className="capitalize">{spine}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 位置控制 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">图脊位置</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">底部图脊</label>
                  <select
                    value={config.bottomPosition}
                    onChange={(e) => setConfig({ ...config, bottomPosition: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="default">默认（下）</option>
                    <option value="center">中心（y=0）</option>
                    <option value="top">顶部</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-600">左侧图脊</label>
                  <select
                    value={config.leftPosition}
                    onChange={(e) => setConfig({ ...config, leftPosition: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="default">默认（左）</option>
                    <option value="center">中心（x=0）</option>
                    <option value="right">右侧</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 样式控制 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">线条样式</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">线型</label>
                  <select
                    value={config.lineStyle}
                    onChange={(e) => setConfig({ ...config, lineStyle: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="solid">实线</option>
                    <option value="dashed">虚线</option>
                    <option value="dotted">点线</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-600">线宽: {config.lineWidth}px</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    value={config.lineWidth}
                    onChange={(e) => setConfig({ ...config, lineWidth: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 颜色控制 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">图脊颜色</h4>
              <div className="grid grid-cols-2 gap-2">
                {(['top', 'right', 'bottom', 'left'] as const).map((spine) => (
                  <div key={spine}>
                    <label className="text-xs text-slate-600 capitalize">{spine}</label>
                    <input
                      type="color"
                      value={config[`${spine}Color` as keyof typeof config] as string}
                      onChange={(e) => setConfig({ ...config, [`${spine}Color`]: e.target.value })}
                      className="w-full h-8 rounded"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm">
          <h4 className="font-semibold text-blue-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-blue-800">
            <li>• <strong>图脊（Spines）</strong>：图表边框的四条线</li>
            <li>• <strong>位置设定</strong>：可将坐标轴移至中心形成笛卡尔坐标系</li>
            <li>• <strong>可见性控制</strong>：ax.spines[&apos;top&apos;].set_visible(False)</li>
            <li>• <strong>位置控制</strong>：set_position((&apos;data&apos;, 0)) 移至数据坐标0处</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpineCustomizer;
