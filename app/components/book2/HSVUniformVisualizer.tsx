'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const HSVUniformVisualizer = () => {
  const [valueLevel, setValueLevel] = useState(1.0);

  const hsvToRgb = (h: number, s: number, v: number): [number, number, number] => {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;

    let r = 0, g = 0, b = 0;
    if (h >= 0 && h < 60) {
      r = c; g = x; b = 0;
    } else if (h >= 60 && h < 120) {
      r = x; g = c; b = 0;
    } else if (h >= 120 && h < 180) {
      r = 0; g = c; b = x;
    } else if (h >= 180 && h < 240) {
      r = 0; g = x; b = c;
    } else if (h >= 240 && h < 300) {
      r = x; g = 0; b = c;
    } else {
      r = c; g = 0; b = x;
    }

    return [r + m, g + m, b + m];
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const generateUniformPoints = (numR: number = 21, numN: number = 120) => {
    const points: { rho: number; theta: number; h: number; s: number; v: number }[] = [];

    for (let i = 0; i < numR; i++) {
      const rho = i / (numR - 1);
      const n = Math.max(1, Math.round(rho * numN));
      
      for (let j = 0; j < n; j++) {
        const theta = (j / n) * 2 * Math.PI;
        const h = (theta / (2 * Math.PI)) * 360;
        const s = rho;
        const v = valueLevel;
        points.push({ rho, theta, h, s, v });
      }
    }

    return points;
  };

  const points = generateUniformPoints();
  const size = 400;
  const centerX = size / 2;
  const centerY = size / 2;
  const maxRadius = 160;

  const polarToCartesian = (rho: number, theta: number) => {
    return {
      x: centerX + rho * maxRadius * Math.cos(theta),
      y: centerY + rho * maxRadius * Math.sin(theta),
    };
  };

  const valueLevels = [1.0, 0.8, 0.6, 0.4, 0.2, 0.0];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>5.5 HSV均匀散点色盘</CardTitle>
        <p className="text-sm text-slate-600">
          每层散点数与半径成正比，实现视觉上的均匀分布
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="flex flex-col items-center">
            <svg width={size} height={size} className="border border-slate-200 rounded-lg bg-white">
              {/* 极坐标网格 */}
              <defs>
                <marker id="arrowUniform" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#999" />
                </marker>
              </defs>

              {/* 径向网格线 */}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((r) => (
                <circle
                  key={r}
                  cx={centerX}
                  cy={centerY}
                  r={r * maxRadius}
                  fill="none"
                  stroke="#ddd"
                  strokeWidth="0.5"
                />
              ))}

              {/* 角度网格线 */}
              {Array.from({ length: 12 }, (_, i) => i * 30).map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={angle}
                    x1={centerX}
                    y1={centerY}
                    x2={centerX + maxRadius * Math.cos(rad)}
                    y2={centerY + maxRadius * Math.sin(rad)}
                    stroke="#ddd"
                    strokeWidth="0.5"
                  />
                );
              })}

              {/* HSV散点 */}
              {points.map((point, i) => {
                const rgb = hsvToRgb(point.h, point.s, point.v);
                const pos = polarToCartesian(point.rho, point.theta);
                return (
                  <circle
                    key={i}
                    cx={pos.x}
                    cy={pos.y}
                    r={2}
                    fill={rgbToHex(rgb[0], rgb[1], rgb[2])}
                  />
                );
              })}

              {/* 角度标签 */}
              {[
                { angle: 0, label: '0°' },
                { angle: 60, label: '60°' },
                { angle: 120, label: '120°' },
                { angle: 180, label: '180°' },
                { angle: 240, label: '240°' },
                { angle: 300, label: '300°' },
              ].map(({ angle, label }) => {
                const rad = (angle * Math.PI) / 180;
                const x = centerX + (maxRadius + 20) * Math.cos(rad);
                const y = centerY + (maxRadius + 20) * Math.sin(rad);
                return (
                  <text
                    key={angle}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    alignmentBaseline="middle"
                    fontSize="10"
                    fill="#666"
                  >
                    {label}
                  </text>
                );
              })}

              {/* 中心标签 */}
              <text
                x={centerX}
                y={centerY - maxRadius - 30}
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#666"
              >
                HSV均匀散点 (V={valueLevel.toFixed(1)})
              </text>

              {/* 点数标注 */}
              <rect x={size - 110} y="10" width="100" height="50" fill="white" fillOpacity="0.9" stroke="#ddd" rx="4" />
              <text x={size - 90} y="30" fontSize="11" fill="#666">
                总点数: {points.length}
              </text>
              <text x={size - 90} y="48" fontSize="10" fill="#666">
                均匀分布
              </text>
            </svg>

            {/* 所有Value等级预览 */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {valueLevels.map((v) => {
                const previewSize = 100;
                const previewCenter = previewSize / 2;
                const previewRadius = 40;
                const previewPoints = generateUniformPoints(11, 60).map((p) => ({
                  ...p,
                  v: v,
                }));

                return (
                  <div key={v} className="text-center">
                    <svg
                      width={previewSize}
                      height={previewSize}
                      className={`border rounded cursor-pointer transition-all ${
                        Math.abs(valueLevel - v) < 0.01
                          ? 'border-green-500 border-2'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                      onClick={() => setValueLevel(v)}
                    >
                      {previewPoints.map((point, i) => {
                        const rgb = hsvToRgb(point.h, point.s, point.v);
                        const pos = {
                          x: previewCenter + point.rho * previewRadius * Math.cos(point.theta),
                          y: previewCenter + point.rho * previewRadius * Math.sin(point.theta),
                        };
                        return (
                          <circle key={i} cx={pos.x} cy={pos.y} r={1.5} fill={rgbToHex(rgb[0], rgb[1], rgb[2])} />
                        );
                      })}
                    </svg>
                    <div className="text-xs text-slate-600 mt-1">V={v.toFixed(1)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* Value滑块 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">明度 (Value)</h4>
                <span className="text-sm font-mono text-slate-600">V = {valueLevel.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={valueLevel}
                onChange={(e) => setValueLevel(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>0.0 (黑)</span>
                <span>0.5 (中)</span>
                <span>1.0 (亮)</span>
              </div>
            </div>

            {/* 快速选择 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">快速选择Value</h4>
              <div className="grid grid-cols-3 gap-2">
                {valueLevels.map((v) => (
                  <button
                    key={v}
                    onClick={() => setValueLevel(v)}
                    className={`px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
                      Math.abs(valueLevel - v) < 0.01
                        ? 'bg-green-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    V={v.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* 对比说明 */}
            <div className="p-4 bg-amber-50 rounded-lg text-sm">
              <h4 className="font-semibold text-amber-900 mb-2">🔄 与极坐标网格的区别</h4>
              <div className="space-y-2 text-amber-800">
                <div>
                  <strong>极坐标网格（5.4）</strong>
                  <ul className="ml-4 mt-1 space-y-1 text-xs">
                    <li>• 规则矩形网格：rr, tt = meshgrid(r, t)</li>
                    <li>• 每层散点数相同</li>
                    <li>• 中心区域散点密集</li>
                  </ul>
                </div>
                <div>
                  <strong>均匀散点（5.5）</strong>
                  <ul className="ml-4 mt-1 space-y-1 text-xs">
                    <li>• 散点数 ∝ 半径：n = r × num_n</li>
                    <li>• 每层散点数不同</li>
                    <li>• 视觉上更均匀</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 散点分布统计 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">散点分布统计</h4>
              <div className="space-y-1 text-sm">
                {[0.0, 0.2, 0.4, 0.6, 0.8, 1.0].map((r, i) => {
                  const n = Math.max(1, Math.round(r * 120));
                  return (
                    <div key={r} className="flex justify-between text-xs">
                      <span className="text-slate-600">半径 {r.toFixed(1)}:</span>
                      <span className="font-mono text-slate-700">{n} 个点</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HSV参数说明 */}
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="font-semibold text-red-900 text-sm mb-1">色调 (Hue)</div>
                <div className="text-xs text-red-800">
                  极角 θ ∈ [0, 360°]，表示色相环位置
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-900 text-sm mb-1">饱和度 (Saturation)</div>
                <div className="text-xs text-green-800">
                  极径 ρ ∈ [0, 1]，0为中心（无色），1为边缘（纯色）
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-900 text-sm mb-1">明度 (Value)</div>
                <div className="text-xs text-blue-800">
                  V ∈ [0, 1]，控制整体亮度，0为黑色，1为最亮
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm">
          <h4 className="font-semibold text-slate-800 mb-2">💻 实现原理</h4>
          <div className="space-y-2 text-slate-700">
            <div>
              <strong>均匀采样核心：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                n = r * num_n
              </code>
              <span className="ml-2 text-xs">（每层散点数与半径成正比）</span>
            </div>
            <div>
              <strong>for循环生成：</strong>
              <code className="ml-1 bg-slate-200 px-2 py-0.5 rounded text-xs">
                for r_i, n_i in zip(r, n): ...
              </code>
            </div>
            <div>
              <strong>优势：</strong>
              避免中心区域散点过密，边缘区域过疏，实现视觉上的均匀分布
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HSVUniformVisualizer;
