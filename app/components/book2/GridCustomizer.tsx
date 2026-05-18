'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const GridCustomizer = () => {
  const [config, setConfig] = useState({
    showGrid: true,
    showMinorGrid: false,
    majorColor: '#999999',
    minorColor: '#cccccc',
    majorLineWidth: 0.5,
    minorLineWidth: 0.3,
    majorLineStyle: 'solid',
    minorLineStyle: 'dotted',
    backgroundColor: '#ffffff',
    gridBelow: true,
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

  const pathData = x.map((xi, i) => `${i === 0 ? 'M' : 'L'} ${xScale(xi)} ${yScale(y[i])}`).join(' ');

  const majorTicks = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const minorTicks = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>4.2 网格自定义器</CardTitle>
        <p className="text-sm text-slate-600">
          控制网格的显示、样式和层级关系
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={width} height={height} className="border border-slate-200 rounded-lg">
              <defs>
                <pattern id="minorGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke={config.minorColor}
                    strokeWidth={config.minorLineWidth}
                    strokeDasharray={config.minorLineStyle === 'dotted' ? '2,2' : '0'}
                  />
                </pattern>
              </defs>

              {/* 背景 */}
              <rect width={width} height={height} fill={config.backgroundColor} />

              {/* 网格层（根据 gridBelow 决定顺序） */}
              {config.gridBelow && (
                <>
                  {/* 次网格 */}
                  {config.showMinorGrid && (
                    <>
                      {minorTicks.map((tick) => (
                        <React.Fragment key={`minor-${tick}`}>
                          <line
                            x1={xScale(tick)}
                            y1={padding}
                            x2={xScale(tick)}
                            y2={height - padding}
                            stroke={config.minorColor}
                            strokeWidth={config.minorLineWidth}
                            strokeDasharray={config.minorLineStyle === 'dotted' ? '2,2' : '0'}
                          />
                          <line
                            x1={padding}
                            y1={yScale(tick / 8)}
                            x2={width - padding}
                            y2={yScale(tick / 8)}
                            stroke={config.minorColor}
                            strokeWidth={config.minorLineWidth}
                            strokeDasharray={config.minorLineStyle === 'dotted' ? '2,2' : '0'}
                          />
                        </React.Fragment>
                      ))}
                    </>
                  )}

                  {/* 主网格 */}
                  {config.showGrid && (
                    <>
                      {majorTicks.map((tick) => (
                        <React.Fragment key={`major-${tick}`}>
                          <line
                            x1={xScale(tick)}
                            y1={padding}
                            x2={xScale(tick)}
                            y2={height - padding}
                            stroke={config.majorColor}
                            strokeWidth={config.majorLineWidth}
                            strokeDasharray={config.majorLineStyle === 'dashed' ? '5,5' : '0'}
                          />
                          <line
                            x1={padding}
                            y1={yScale(tick / 8)}
                            x2={width - padding}
                            y2={yScale(tick / 8)}
                            stroke={config.majorColor}
                            strokeWidth={config.majorLineWidth}
                            strokeDasharray={config.majorLineStyle === 'dashed' ? '5,5' : '0'}
                          />
                        </React.Fragment>
                      ))}
                    </>
                  )}
                </>
              )}

              {/* 曲线 */}
              <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="2.5" />

              {/* 网格在曲线上方 */}
              {!config.gridBelow && (
                <>
                  {config.showMinorGrid && (
                    <>
                      {minorTicks.map((tick) => (
                        <React.Fragment key={`minor-above-${tick}`}>
                          <line
                            x1={xScale(tick)}
                            y1={padding}
                            x2={xScale(tick)}
                            y2={height - padding}
                            stroke={config.minorColor}
                            strokeWidth={config.minorLineWidth}
                            strokeDasharray={config.minorLineStyle === 'dotted' ? '2,2' : '0'}
                            opacity={0.5}
                          />
                        </React.Fragment>
                      ))}
                    </>
                  )}
                  {config.showGrid && (
                    <>
                      {majorTicks.map((tick) => (
                        <React.Fragment key={`major-above-${tick}`}>
                          <line
                            x1={xScale(tick)}
                            y1={padding}
                            x2={xScale(tick)}
                            y2={height - padding}
                            stroke={config.majorColor}
                            strokeWidth={config.majorLineWidth}
                            strokeDasharray={config.majorLineStyle === 'dashed' ? '5,5' : '0'}
                            opacity={0.5}
                          />
                        </React.Fragment>
                      ))}
                    </>
                  )}
                </>
              )}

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
            </svg>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 网格显示 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">网格显示</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showGrid}
                    onChange={(e) => setConfig({ ...config, showGrid: e.target.checked })}
                    className="rounded"
                  />
                  显示主网格
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.showMinorGrid}
                    onChange={(e) => setConfig({ ...config, showMinorGrid: e.target.checked })}
                    className="rounded"
                  />
                  显示次网格
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={config.gridBelow}
                    onChange={(e) => setConfig({ ...config, gridBelow: e.target.checked })}
                    className="rounded"
                  />
                  网格在曲线下方
                </label>
              </div>
            </div>

            {/* 主网格样式 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">主网格样式</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">颜色</label>
                  <input
                    type="color"
                    value={config.majorColor}
                    onChange={(e) => setConfig({ ...config, majorColor: e.target.value })}
                    className="w-full h-8 rounded mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">线宽: {config.majorLineWidth}px</label>
                  <input
                    type="range"
                    min="0.1"
                    max="2"
                    step="0.1"
                    value={config.majorLineWidth}
                    onChange={(e) => setConfig({ ...config, majorLineWidth: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">线型</label>
                  <select
                    value={config.majorLineStyle}
                    onChange={(e) => setConfig({ ...config, majorLineStyle: e.target.value })}
                    className="w-full mt-1 px-2 py-1 text-sm border rounded"
                  >
                    <option value="solid">实线</option>
                    <option value="dashed">虚线</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 次网格样式 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">次网格样式</h4>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-slate-600">颜色</label>
                  <input
                    type="color"
                    value={config.minorColor}
                    onChange={(e) => setConfig({ ...config, minorColor: e.target.value })}
                    className="w-full h-8 rounded mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">线宽: {config.minorLineWidth}px</label>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={config.minorLineWidth}
                    onChange={(e) => setConfig({ ...config, minorLineWidth: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 背景颜色 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">背景颜色</h4>
              <input
                type="color"
                value={config.backgroundColor}
                onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                className="w-full h-8 rounded"
              />
            </div>
          </div>
        </div>

        {/* 说明 */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg text-sm">
          <h4 className="font-semibold text-green-900 mb-2">💡 关键概念</h4>
          <ul className="space-y-1 text-green-800">
            <li>• <strong>主网格</strong>：对应主刻度线，ax.grid(which=&apos;major&apos;)</li>
            <li>• <strong>次网格</strong>：对应次刻度线，ax.grid(which=&apos;minor&apos;)</li>
            <li>• <strong>层级关系</strong>：ax.set_axisbelow(True) 将网格置于曲线下方</li>
            <li>• <strong>背景色</strong>：ax.set_facecolor(&apos;#DBEEF8&apos;)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default GridCustomizer;
