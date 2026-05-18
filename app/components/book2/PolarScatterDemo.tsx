'use client';

import React, { useState } from 'react';

export default function PolarScatterDemo() {
  const [dataPattern, setDataPattern] = useState<'random' | 'spiral' | 'cluster'>('random');
  const [pointCount, setPointCount] = useState(100);

  // 生成不同模式的数据
  const generateData = () => {
    const points: { theta: number; r: number }[] = [];
    
    if (dataPattern === 'random') {
      for (let i = 0; i < pointCount; i++) {
        points.push({
          theta: Math.random() * 2 * Math.PI,
          r: Math.random() * 100 + 20
        });
      }
    } else if (dataPattern === 'spiral') {
      for (let i = 0; i < pointCount; i++) {
        const theta = (i / pointCount) * 4 * Math.PI;
        const r = 30 + (i / pointCount) * 90;
        points.push({ theta, r });
      }
    } else {
      // 聚类模式：3个聚类
      const clusters = [
        { theta: 0, r: 80 },
        { theta: 2 * Math.PI / 3, r: 70 },
        { theta: 4 * Math.PI / 3, r: 90 }
      ];
      clusters.forEach(center => {
        for (let i = 0; i < pointCount / 3; i++) {
          points.push({
            theta: center.theta + (Math.random() - 0.5) * 0.8,
            r: center.r + (Math.random() - 0.5) * 30
          });
        }
      });
    }
    
    return points;
  };

  const data = generateData();

  // 极坐标转笛卡尔坐标
  const polarToCartesian = (theta: number, r: number) => ({
    x: 250 + r * Math.cos(theta),
    y: 250 - r * Math.sin(theta)
  });

  return (
    <div className="w-full bg-gradient-to-br from-fuchsia-50 to-purple-50 rounded-2xl p-6 border-2 border-fuchsia-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-fuchsia-800 mb-2">
          9.3 极坐标散点图：展示角度-半径分布
        </h3>
        <p className="text-sm text-fuchsia-600">在极坐标系中可视化离散数据点</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">数据模式</label>
            <div className="grid grid-cols-3 gap-2">
              {(['random', 'spiral', 'cluster'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setDataPattern(mode)}
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                    dataPattern === mode
                      ? 'bg-fuchsia-500 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {mode === 'random' ? '随机' : mode === 'spiral' ? '螺旋' : '聚类'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              点数：{pointCount}
            </label>
            <input
              type="range"
              min="20"
              max="200"
              step="10"
              value={pointCount}
              onChange={(e) => setPointCount(Number(e.target.value))}
              className="w-full h-2 bg-fuchsia-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>20</span>
              <span>200</span>
            </div>
          </div>
        </div>
      </div>

      {/* 极坐标散点图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="520" viewBox="0 0 500 520" className="border border-slate-200 rounded-lg">
          {/* 同心圆网格 */}
          {[20, 40, 60, 80, 100, 120].map((r) => (
            <circle
              key={r}
              cx="250"
              cy="250"
              r={r}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          ))}

          {/* 径向线（12个方向） */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x2 = 250 + 120 * Math.cos(angle);
            const y2 = 250 - 120 * Math.sin(angle);
            return (
              <line
                key={i}
                x1="250"
                y1="250"
                x2={x2}
                y2={y2}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            );
          })}

          {/* 角度标签 */}
          {[0, 90, 180, 270].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = 250 + 135 * Math.cos(rad);
            const y = 250 - 135 * Math.sin(rad);
            return (
              <text
                key={deg}
                x={x}
                y={y}
                textAnchor="middle"
                className="text-xs fill-slate-600 font-semibold"
              >
                {deg}°
              </text>
            );
          })}

          {/* 半径标签 */}
          {[40, 80, 120].map((r) => (
            <text
              key={r}
              x="255"
              y={250 - r}
              className="text-[10px] fill-slate-500"
            >
              r={r}
            </text>
          ))}

          {/* 散点 */}
          {data.map((point, i) => {
            const { x, y } = polarToCartesian(point.theta, point.r);
            const color = dataPattern === 'spiral' 
              ? `hsl(${(i / data.length) * 360}, 70%, 50%)`
              : dataPattern === 'cluster'
              ? ['#ef4444', '#3b82f6', '#10b981'][Math.floor(i / (data.length / 3))]
              : '#a855f7';
            
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={color}
                opacity="0.7"
              >
                <title>θ: {(point.theta * 180 / Math.PI).toFixed(0)}°, r: {point.r.toFixed(1)}</title>
              </circle>
            );
          })}

          {/* 中心点 */}
          <circle cx="250" cy="250" r="4" fill="#0f172a" />
        </svg>
      </div>

      {/* 统计信息 */}
      <div className="mt-6 grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-3 border-2 border-fuchsia-200">
          <div className="text-xs text-fuchsia-600 mb-1">总点数</div>
          <div className="text-xl font-bold text-fuchsia-700">{data.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-purple-200">
          <div className="text-xs text-purple-600 mb-1">平均半径</div>
          <div className="text-xl font-bold text-purple-700">
            {(data.reduce((sum, p) => sum + p.r, 0) / data.length).toFixed(1)}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-pink-200">
          <div className="text-xs text-pink-600 mb-1">最大半径</div>
          <div className="text-xl font-bold text-pink-700">
            {Math.max(...data.map(p => p.r)).toFixed(1)}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border-2 border-violet-200">
          <div className="text-xs text-violet-600 mb-1">最小半径</div>
          <div className="text-xl font-bold text-violet-700">
            {Math.min(...data.map(p => p.r)).toFixed(1)}
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import matplotlib.pyplot as plt
import numpy as np

# 生成数据
${dataPattern === 'random' 
  ? `theta = np.random.rand(${pointCount}) * 2 * np.pi
r = np.random.rand(${pointCount}) * 100 + 20` 
  : dataPattern === 'spiral'
  ? `theta = np.linspace(0, 4*np.pi, ${pointCount})
r = 30 + np.linspace(0, 90, ${pointCount})`
  : `# 3个聚类中心
centers = [(0, 80), (2*np.pi/3, 70), (4*np.pi/3, 90)]
theta, r = [], []
for center_theta, center_r in centers:
    theta.extend(center_theta + (np.random.rand(${Math.floor(pointCount/3)}) - 0.5) * 0.8)
    r.extend(center_r + (np.random.rand(${Math.floor(pointCount/3)}) - 0.5) * 30)
theta = np.array(theta)
r = np.array(r)`}

# 创建极坐标散点图
fig, ax = plt.subplots(subplot_kw={'projection': 'polar'})
ax.scatter(theta, r, c='purple', alpha=0.7, s=30)
ax.set_title('Polar Scatter Plot - ${dataPattern}')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-fuchsia-50 border-l-4 border-fuchsia-400 rounded-r-lg p-3">
        <div className="text-sm text-fuchsia-800">
          <strong>💡 极坐标散点图的应用：</strong><br/>
          • <strong>方向性数据</strong>：风向、运动轨迹、天线辐射<br/>
          • <strong>周期性数据</strong>：24小时行为模式、季节变化<br/>
          • <strong>角度分布</strong>：地震方位、星体位置、信号相位<br/>
          • 相比笛卡尔坐标，极坐标更适合展示旋转对称的数据
        </div>
      </div>
    </div>
  );
}
