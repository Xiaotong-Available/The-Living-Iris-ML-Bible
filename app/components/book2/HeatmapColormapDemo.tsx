'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const HeatmapColormapDemo = () => {
  const [colormapType, setColormapType] = useState<'continuous_even' | 'continuous_uneven' | 'discrete'>('continuous_even');
  
  // 生成随机数据（标准正态分布）
  const data = useMemo(() => {
    const size = 20;
    const matrix = [];
    for (let i = 0; i < size; i++) {
      const row = [];
      for (let j = 0; j < size; j++) {
        // 简化的Box-Muller变换生成正态分布
        const u1 = Math.random();
        const u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        row.push(z);
      }
      matrix.push(row);
    }
    return matrix;
  }, []);

  const min = -3;
  const max = 3;

  const getColor = (value: number, type: typeof colormapType) => {
    const normalized = (value - min) / (max - min);
    
    if (type === 'continuous_even') {
      // 均匀节点：darkblue-skyblue-white-pink-magenta
      const colors = ['#00008b', '#87ceeb', '#ffffff', '#ffc0cb', '#ff00ff'];
      const steps = colors.length - 1;
      const step = Math.floor(normalized * steps);
      const localT = (normalized * steps) - step;
      const idx1 = Math.max(0, Math.min(step, steps - 1));
      const idx2 = Math.max(0, Math.min(step + 1, steps));
      return interpolateColor(colors[idx1], colors[idx2], localT);
    } else if (type === 'continuous_uneven') {
      // 不均匀节点：0.0->darkblue, 0.1->skyblue, 0.5->white, 0.9->pink, 1.0->magenta
      const nodes = [
        { pos: 0.0, color: '#00008b' },
        { pos: 0.1, color: '#87ceeb' },
        { pos: 0.5, color: '#ffffff' },
        { pos: 0.9, color: '#ffc0cb' },
        { pos: 1.0, color: '#ff00ff' },
      ];
      
      for (let i = 0; i < nodes.length - 1; i++) {
        if (normalized >= nodes[i].pos && normalized <= nodes[i + 1].pos) {
          const localT = (normalized - nodes[i].pos) / (nodes[i + 1].pos - nodes[i].pos);
          return interpolateColor(nodes[i].color, nodes[i + 1].color, localT);
        }
      }
      return nodes[nodes.length - 1].color;
    } else {
      // 离散色谱：6个颜色段
      const ranges = [
        { min: -3, max: -2, color: '#00008b' }, // darkblue
        { min: -2, max: -1, color: '#87ceeb' }, // skyblue
        { min: -1, max: 1, color: '#ffffff' },  // white
        { min: 1, max: 1, color: '#ffffff' },   // white
        { min: 1, max: 2, color: '#ffc0cb' },   // pink
        { min: 2, max: 3, color: '#ff00ff' },   // magenta
      ];
      
      for (const range of ranges) {
        if (value >= range.min && value < range.max) {
          return range.color;
        }
      }
      return '#ff00ff';
    }
  };

  const interpolateColor = (color1: string, color2: string, t: number) => {
    const r1 = parseInt(color1.slice(1, 3), 16);
    const g1 = parseInt(color1.slice(3, 5), 16);
    const b1 = parseInt(color1.slice(5, 7), 16);
    const r2 = parseInt(color2.slice(1, 3), 16);
    const g2 = parseInt(color2.slice(3, 5), 16);
    const b2 = parseInt(color2.slice(5, 7), 16);
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  };

  const cellSize = 20;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.7 热图色谱应用（Heatmap with Custom Colormap）</CardTitle>
        <p className="text-sm text-slate-600">
          使用自定义色谱绘制热图，展示标准正态分布随机数
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 热图可视化 */}
          <div className="space-y-4">
            <svg 
              width={data[0].length * cellSize} 
              height={data.length * cellSize} 
              className="border border-slate-200 rounded-lg"
            >
              {data.map((row, i) =>
                row.map((value, j) => (
                  <rect
                    key={`${i}-${j}`}
                    x={j * cellSize}
                    y={i * cellSize}
                    width={cellSize}
                    height={cellSize}
                    fill={getColor(value, colormapType)}
                    stroke="#e5e7eb"
                    strokeWidth={0.5}
                  />
                ))
              )}
            </svg>

            {/* 色谱条 */}
            <div className="space-y-2">
              <div className="text-sm font-semibold">色谱范围：[-3, 3]</div>
              <div className="flex items-center gap-2">
                <span className="text-xs">-3</span>
                <div 
                  className="flex-1 h-8 rounded"
                  style={{
                    background: colormapType === 'discrete'
                      ? 'linear-gradient(to right, #00008b 16.67%, #87ceeb 16.67%, #87ceeb 33.33%, #ffffff 33.33%, #ffffff 66.67%, #ffc0cb 66.67%, #ffc0cb 83.33%, #ff00ff 83.33%)'
                      : `linear-gradient(to right, ${Array.from({ length: 100 }, (_, i) => {
                          const val = min + (max - min) * (i / 99);
                          return getColor(val, colormapType);
                        }).join(', ')})`
                  }}
                />
                <span className="text-xs">+3</span>
              </div>
            </div>
          </div>

          {/* 控制面板 */}
          <div className="space-y-4">
            {/* 色谱类型选择 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">色谱类型</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setColormapType('continuous_even')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                    colormapType === 'continuous_even'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-semibold">连续色谱（均匀节点）</div>
                  <div className={`text-xs ${colormapType === 'continuous_even' ? 'text-blue-100' : 'text-slate-500'}`}>
                    5个颜色均匀分布
                  </div>
                </button>

                <button
                  onClick={() => setColormapType('continuous_uneven')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                    colormapType === 'continuous_uneven'
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-semibold">连续色谱（不均匀节点）</div>
                  <div className={`text-xs ${colormapType === 'continuous_uneven' ? 'text-purple-100' : 'text-slate-500'}`}>
                    强调两端（离群值检测）
                  </div>
                </button>

                <button
                  onClick={() => setColormapType('discrete')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                    colormapType === 'discrete'
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <div className="font-semibold">离散色谱</div>
                  <div className={`text-xs ${colormapType === 'discrete' ? 'text-green-100' : 'text-slate-500'}`}>
                    6个离散颜色段
                  </div>
                </button>
              </div>
            </div>

            {/* 数据统计 */}
            <div className="p-4 bg-slate-50 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-2">📊 数据统计</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="text-xs text-slate-600">矩阵大小</div>
                  <div className="font-semibold">{data.length} × {data[0].length}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">数据类型</div>
                  <div className="font-semibold">标准正态</div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">范围</div>
                  <div className="font-semibold">[-3σ, +3σ]</div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">对称中心</div>
                  <div className="font-semibold">0（白色）</div>
                </div>
              </div>
            </div>

            {/* 色谱特点 */}
            <div className="p-4 bg-amber-50 rounded-lg text-sm">
              <h4 className="font-semibold text-amber-900 mb-2">💡 设计要点</h4>
              {colormapType === 'continuous_even' && (
                <ul className="space-y-1 text-amber-800 text-xs">
                  <li>• 5个颜色均匀分布在[0, 1]</li>
                  <li>• 白色位于中心（0.5），对应数值0</li>
                  <li>• 适合对称数据可视化</li>
                </ul>
              )}
              {colormapType === 'continuous_uneven' && (
                <ul className="space-y-1 text-amber-800 text-xs">
                  <li>• 深色集中在两端（0-0.1, 0.9-1.0）</li>
                  <li>• 白色占据中间40%（0.1-0.5, 0.5-0.9）</li>
                  <li>• <strong>更容易发现离群值</strong></li>
                </ul>
              )}
              {colormapType === 'discrete' && (
                <ul className="space-y-1 text-amber-800 text-xs">
                  <li>• 6个离散颜色段</li>
                  <li>• 白色段最宽（-1到+1）</li>
                  <li>• 适合区间分类可视化</li>
                </ul>
              )}
            </div>

            {/* Python代码 */}
            <div className="p-3 bg-slate-800 text-green-400 rounded text-xs overflow-x-auto">
              <div className="font-bold mb-1 text-white">Seaborn Heatmap</div>
              <pre>
{`sns.heatmap(data, 
    vmin=-3, vmax=3,
    cmap=custom_cmap,
    linewidths=0.1)`}
              </pre>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HeatmapColormapDemo;
