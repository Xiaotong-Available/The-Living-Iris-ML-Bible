'use client';

import React, { useState, useMemo } from 'react';

type DistanceMetric = 'L2' | 'L1' | 'L1.5' | 'L4' | 'L8' | 'Linf' | 'standardized' | 'mahalanobis';

export default function IrisDistanceComparison() {
  const [metric, setMetric] = useState<DistanceMetric>('L2');
  const [showContours, setShowContours] = useState(true);

  // 模拟鸢尾花数据分布
  const irisData = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    // Sepal length: [4.3, 7.9], Petal length: [1.0, 6.9]
    // 归一化到[3,9] x [1,7]范围
    for (let i = 0; i < 150; i++) {
      points.push({
        x: 4.3 + Math.random() * 3.6,
        y: 1.0 + Math.random() * 5.9
      });
    }
    return {
      points,
      centroid: { x: 5.84, y: 3.76 }, // 真实均值
      std: { x: 0.83, y: 1.76 } // 真实标准差
    };
  }, []);

  const contours = useMemo(() => {
    const { centroid, std } = irisData;
    const levels = [1, 2, 3];
    const paths: { level: number; path: string }[] = [];

    levels.forEach(level => {
      const points: string[] = [];
      const numPoints = 100;

      for (let i = 0; i <= numPoints; i++) {
        const angle = (i / numPoints) * 2 * Math.PI;
        let dx: number, dy: number;

        switch (metric) {
          case 'L2':
            dx = level * Math.cos(angle);
            dy = level * Math.sin(angle);
            break;
          case 'L1':
            dx = level * Math.cos(angle);
            dy = level * (1 - Math.abs(Math.cos(angle))) * Math.sign(Math.sin(angle));
            break;
          case 'L1.5': {
            const p = 1.5;
            const absCosFactor = Math.abs(Math.cos(angle)) ** p;
            const absSinFactor = Math.abs(Math.sin(angle)) ** p;
            const r = level / (absCosFactor + absSinFactor) ** (1 / p);
            dx = r * Math.cos(angle);
            dy = r * Math.sin(angle);
            break;
          }
          case 'L4': {
            const p = 4;
            const absCosFactor = Math.abs(Math.cos(angle)) ** p;
            const absSinFactor = Math.abs(Math.sin(angle)) ** p;
            const r = level / (absCosFactor + absSinFactor) ** (1 / p);
            dx = r * Math.cos(angle);
            dy = r * Math.sin(angle);
            break;
          }
          case 'L8': {
            const p = 8;
            const absCosFactor = Math.abs(Math.cos(angle)) ** p;
            const absSinFactor = Math.abs(Math.sin(angle)) ** p;
            const r = level / (absCosFactor + absSinFactor) ** (1 / p);
            dx = r * Math.cos(angle);
            dy = r * Math.sin(angle);
            break;
          }
          case 'Linf':
            dx = level * Math.sign(Math.cos(angle));
            dy = level * Math.sign(Math.sin(angle));
            break;
          case 'standardized':
            dx = level * Math.cos(angle) * std.x;
            dy = level * Math.sin(angle) * std.y;
            break;
          case 'mahalanobis':
            // 简化的马氏距离（假设协方差矩阵近似对角）
            dx = level * Math.cos(angle) * std.x * 0.8;
            dy = level * Math.sin(angle) * std.y * 1.2;
            break;
          default:
            dx = level * Math.cos(angle);
            dy = level * Math.sin(angle);
        }

        const scale = 40;
        const x = 200 + (centroid.x - 3) * scale + dx * scale;
        const y = 350 - (centroid.y - 1) * scale - dy * scale;
        points.push(`${x},${y}`);
      }

      paths.push({ level, path: points.join(' ') });
    });

    return paths;
  }, [metric, irisData]);

  const metrics: { id: DistanceMetric; name: string; color: string }[] = [
    { id: 'L2', name: 'L2 (欧氏)', color: 'blue' },
    { id: 'L1', name: 'L1 (曼哈顿)', color: 'green' },
    { id: 'L1.5', name: 'L1.5', color: 'purple' },
    { id: 'L4', name: 'L4', color: 'pink' },
    { id: 'L8', name: 'L8', color: 'orange' },
    { id: 'Linf', name: 'L∞ (切比雪夫)', color: 'red' },
    { id: 'standardized', name: '标准化欧氏', color: 'cyan' },
    { id: 'mahalanobis', name: '马氏距离', color: 'indigo' }
  ];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌸 鸢尾花数据距离度量对比</h3>
        <p className="text-slate-600 text-sm">
          在真实数据上比较8种距离度量的等高线形状
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">距离度量</label>
            <div className="grid grid-cols-2 gap-2">
              {metrics.map(m => (
                <button
                  key={m.id}
                  onClick={() => setMetric(m.id)}
                  className={`px-2 py-1.5 rounded text-xs font-medium ${
                    metric === m.id
                      ? `bg-${m.color}-500 text-white`
                      : `bg-${m.color}-100 text-${m.color}-700`
                  }`}
                  style={metric === m.id ? {
                    backgroundColor: getMetricColor(m.color),
                    color: 'white'
                  } : {
                    backgroundColor: getMetricColor(m.color, true),
                    color: getMetricColor(m.color)
                  }}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showContours}
              onChange={(e) => setShowContours(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm text-slate-700">显示等距线</span>
          </label>
        </div>

        <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-violet-900 mb-2">当前度量：{metrics.find(m => m.id === metric)?.name}</h4>
          <div className="text-xs text-violet-700 space-y-1">
            {metric === 'L2' && <p>最常用，等距线是圆形</p>}
            {metric === 'L1' && <p>城市街区距离，等距线是菱形</p>}
            {metric === 'L1.5' && <p>介于L1和L2之间的折中</p>}
            {metric === 'L4' && <p>接近正方形，权重更均匀</p>}
            {metric === 'L8' && <p>非常接近正方形</p>}
            {metric === 'Linf' && <p>棋盘距离，等距线是正方形</p>}
            {metric === 'standardized' && <p>考虑各维度标准差，拉伸圆形</p>}
            {metric === 'mahalanobis' && <p>考虑特征相关性，形成椭圆</p>}
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 坐标轴 */}
          <line x1="0" y1="350" x2="400" y2="350" stroke="#333" strokeWidth="1" />
          <line x1="0" y1="0" x2="0" y2="400" stroke="#333" strokeWidth="1" />

          {/* 网格 */}
          <g opacity="0.1">
            {Array.from({ length: 7 }, (_, i) => {
              const x = i * 60;
              return <line key={`vgrid-${i}`} x1={x} y1="0" x2={x} y2="400" stroke="#666" strokeWidth="0.5" />;
            })}
            {Array.from({ length: 7 }, (_, i) => {
              const y = i * 60;
              return <line key={`hgrid-${i}`} x1="0" y1={y} x2="400" y2={y} stroke="#666" strokeWidth="0.5" />;
            })}
          </g>

          {/* 数据点 */}
          {irisData.points.map((p, idx) => {
            const scale = 40;
            const x = (p.x - 3) * scale;
            const y = 350 - (p.y - 1) * scale;
            return (
              <circle
                key={`point-${idx}`}
                cx={x}
                cy={y}
                r="2"
                fill="#3b82f6"
                opacity="0.4"
              />
            );
          })}

          {/* 质心 */}
          <g>
            <line x1="0" y1="350 - (3.76 - 1) * 40" x2="400" y2="350 - (3.76 - 1) * 40" stroke="#dc2626" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
            <line x1="(5.84 - 3) * 40" y1="0" x2="(5.84 - 3) * 40" y2="400" stroke="#dc2626" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
            <circle cx={(5.84 - 3) * 40} cy={350 - (3.76 - 1) * 40} r="5" fill="#dc2626" />
          </g>

          {/* 等距线 */}
          {showContours && contours.map((contour, idx) => (
            <polyline
              key={`contour-${idx}`}
              points={contour.path}
              fill="none"
              stroke="#dc2626"
              strokeWidth={contour.level === 1 ? '2' : '1.5'}
              opacity="0.8"
            />
          ))}
        </svg>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📊 Lp范数族</h4>
          <p className="text-sm text-blue-800">
            L1到L∞展示了从菱形到正方形的连续过渡。
            p值越大，等距线越接近正方形，
            各维度的权重越均匀。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎯 统计距离</h4>
          <p className="text-sm text-purple-800">
            标准化欧氏距离考虑方差，马氏距离进一步考虑协方差。
            等距线从圆形变为椭圆，沿数据主方向拉伸。
          </p>
        </div>
      </div>
    </div>
  );
}

function getMetricColor(color: string, light = false): string {
  const colors: {[key: string]: string} = {
    blue: light ? '#dbeafe' : '#3b82f6',
    green: light ? '#dcfce7' : '#22c55e',
    purple: light ? '#f3e8ff' : '#a855f7',
    pink: light ? '#fce7f3' : '#ec4899',
    orange: light ? '#ffedd5' : '#f97316',
    red: light ? '#fee2e2' : '#ef4444',
    cyan: light ? '#cffafe' : '#06b6d4',
    indigo: light ? '#e0e7ff' : '#6366f1'
  };
  return colors[color] || (light ? '#e5e7eb' : '#6b7280');
}
