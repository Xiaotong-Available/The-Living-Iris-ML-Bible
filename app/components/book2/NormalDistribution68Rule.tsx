'use client';

import React, { useState } from 'react';

export default function NormalDistribution68Rule() {
  const [sampleSize, setSampleSize] = useState(500);
  const [showRings, setShowRings] = useState(true);

  // 生成正态分布随机数（Box-Muller变换）
  const generateNormalData = (count: number) => {
    const points: { x: number; y: number; distance: number }[] = [];
    for (let i = 0; i < count; i++) {
      const u1 = Math.random();
      const u2 = Math.random();
      const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const z2 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
      
      const distance = Math.sqrt(z1 * z1 + z2 * z2);
      points.push({ x: z1, y: z2, distance });
    }
    return points;
  };

  const [data] = useState(() => generateNormalData(sampleSize));

  // 计算各个区间的点数
  const within1Sigma = data.filter(p => p.distance <= 1).length;
  const within2Sigma = data.filter(p => p.distance <= 2).length;
  const within3Sigma = data.filter(p => p.distance <= 3).length;

  const percent1 = ((within1Sigma / data.length) * 100).toFixed(1);
  const percent2 = ((within2Sigma / data.length) * 100).toFixed(1);
  const percent3 = ((within3Sigma / data.length) * 100).toFixed(1);

  const toSVG = (point: { x: number; y: number }) => ({
    x: point.x * 60 + 250,
    y: 250 - point.y * 60
  });

  const getColor = (distance: number) => {
    if (distance <= 1) return '#3b82f6'; // 蓝色：1σ内
    if (distance <= 2) return '#10b981'; // 绿色：1-2σ
    if (distance <= 3) return '#f59e0b'; // 橙色：2-3σ
    return '#ef4444'; // 红色：3σ外
  };

  return (
    <div className="w-full bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border-2 border-orange-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-orange-800 mb-2">
          7.6 正态分布68-95-99.7法则
        </h3>
        <p className="text-sm text-orange-600">散点验证正态分布的统计规律</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              样本数：{sampleSize}
            </label>
            <input
              type="range"
              min="100"
              max="1000"
              step="100"
              value={sampleSize}
              onChange={(e) => setSampleSize(Number(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>100</span>
              <span>1000</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showRings}
                onChange={(e) => setShowRings(e.target.checked)}
                className="w-4 h-4 text-orange-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示标准差圈</span>
            </label>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              🔄 重新生成
            </button>
          </div>
        </div>
      </div>

      {/* 散点图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 500 500" className="border border-slate-200 rounded-lg">
          {/* 标准差圈 */}
          {showRings && (
            <>
              {/* 3σ */}
              <circle cx="250" cy="250" r="180" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" opacity="0.3" />
              <text x="430" y="255" className="text-xs fill-red-600 font-semibold">3σ</text>
              
              {/* 2σ */}
              <circle cx="250" cy="250" r="120" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,5" opacity="0.4" />
              <text x="370" y="255" className="text-xs fill-orange-600 font-semibold">2σ</text>
              
              {/* 1σ */}
              <circle cx="250" cy="250" r="60" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
              <text x="310" y="255" className="text-xs fill-blue-600 font-semibold">1σ</text>
            </>
          )}

          {/* 坐标轴 */}
          <line x1="50" y1="250" x2="450" y2="250" stroke="#94a3b8" strokeWidth="1" />
          <line x1="250" y1="50" x2="250" y2="450" stroke="#94a3b8" strokeWidth="1" />

          {/* 散点 */}
          {data.map((point, idx) => {
            const svgPoint = toSVG(point);
            // 只绘制在可视范围内的点
            if (svgPoint.x < 50 || svgPoint.x > 450 || svgPoint.y < 50 || svgPoint.y > 450) {
              return null;
            }
            return (
              <circle
                key={idx}
                cx={svgPoint.x}
                cy={svgPoint.y}
                r="2.5"
                fill={getColor(point.distance)}
                opacity="0.6"
              >
                <title>{`距离原点: ${point.distance.toFixed(2)}σ`}</title>
              </circle>
            );
          })}

          {/* 中心点 */}
          <circle cx="250" cy="250" r="5" fill="#dc2626" stroke="white" strokeWidth="2" />
          <text x="260" y="245" className="text-xs fill-red-600 font-semibold">μ</text>
        </svg>
      </div>

      {/* 统计结果 */}
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-2 border-blue-300">
          <div className="text-sm text-blue-700 font-semibold mb-2">1σ 内（±1个标准差）</div>
          <div className="text-3xl font-bold text-blue-800">{percent1}%</div>
          <div className="text-xs text-blue-600 mt-1">理论值：68.27%</div>
          <div className="text-xs text-blue-600">{within1Sigma} / {data.length} 个点</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-300">
          <div className="text-sm text-green-700 font-semibold mb-2">2σ 内（±2个标准差）</div>
          <div className="text-3xl font-bold text-green-800">{percent2}%</div>
          <div className="text-xs text-green-600 mt-1">理论值：95.45%</div>
          <div className="text-xs text-green-600">{within2Sigma} / {data.length} 个点</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border-2 border-orange-300">
          <div className="text-sm text-orange-700 font-semibold mb-2">3σ 内（±3个标准差）</div>
          <div className="text-3xl font-bold text-orange-800">{percent3}%</div>
          <div className="text-xs text-orange-600 mt-1">理论值：99.73%</div>
          <div className="text-xs text-orange-600">{within3Sigma} / {data.length} 个点</div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

# 生成二元正态分布数据
n = ${sampleSize}
data = np.random.randn(n, 2)  # 标准正态分布
distance = np.sqrt(data[:, 0]**2 + data[:, 1]**2)

# 计算各区间比例
within_1sigma = np.sum(distance <= 1) / n * 100
within_2sigma = np.sum(distance <= 2) / n * 100
within_3sigma = np.sum(distance <= 3) / n * 100

print(f"1σ内: {within_1sigma:.1f}% (理论68.27%)")
print(f"2σ内: {within_2sigma:.1f}% (理论95.45%)")
print(f"3σ内: {within_3sigma:.1f}% (理论99.73%)")

# 绘制散点图
plt.scatter(data[:, 0], data[:, 1], 
            c=distance, cmap='RdYlBu_r', alpha=0.6)
plt.colorbar(label='Distance from origin (σ)')
plt.title('68-95-99.7 Rule Visualization')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-orange-50 border-l-4 border-orange-400 rounded-r-lg p-3">
        <div className="text-sm text-orange-800">
          <strong>💡 68-95-99.7法则：</strong><br/>
          • <span className="text-blue-600">■</span> <strong>蓝色点</strong>：在1个标准差内（约68%的数据）<br/>
          • <span className="text-green-600">■</span> <strong>绿色点</strong>：在1-2个标准差之间（约27%的数据）<br/>
          • <span className="text-orange-600">■</span> <strong>橙色点</strong>：在2-3个标准差之间（约4%的数据）<br/>
          • <span className="text-red-600">■</span> <strong>红色点</strong>：在3个标准差之外（约0.3%的数据）<br/>
          • 增加样本数可以看到实际分布更接近理论值
        </div>
      </div>
    </div>
  );
}
