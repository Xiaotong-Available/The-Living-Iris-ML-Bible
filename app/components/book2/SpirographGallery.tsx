'use client';

import React, { useState, useMemo } from 'react';

type CurveType = 'hypo' | 'epi';

interface GalleryItem {
  R: number;
  r: number;
  d: number;
}

export default function SpirographGallery() {
  const [curveType, setCurveType] = useState<CurveType>('hypo');
  const [colorMode, setColorMode] = useState(true);

  // 计算最小公倍数
  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  const lcm = (a: number, b: number): number => {
    return (a * b) / gcd(a, b);
  };

  // 生成曲线点
  const generateCurve = (R: number, r: number, d: number, type: CurveType) => {
    const num = lcm(R, r) / R;
    const numPoints = 500;
    const points: Array<{ x: number; y: number; t: number }> = [];
    
    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * num * 2 * Math.PI;
      let x, y;
      
      if (type === 'hypo') {
        x = (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t);
        y = (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t);
      } else {
        x = (R + r) * Math.cos(t) - d * Math.cos((R + r) / r * t);
        y = (R + r) * Math.sin(t) - d * Math.sin((R + r) / r * t);
      }
      
      points.push({ x, y, t });
    }
    
    return points;
  };

  // 画廊数据 - 基于截图的参数
  const galleryConfig = useMemo(() => {
    const dValues = [0, 0.5, 1, 2];
    const RValues = curveType === 'hypo' ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
    const r = 1;
    
    const items: GalleryItem[][] = [];
    RValues.forEach(R => {
      const row: GalleryItem[] = [];
      dValues.forEach(d => {
        row.push({ R, r, d });
      });
      items.push(row);
    });
    
    return { items, dValues, RValues, r };
  }, [curveType]);

  // 获取颜色
  const getColor = (t: number, maxT: number): string => {
    if (!colorMode) return '#000';
    const hue = (t / maxT) * 360;
    return `hsl(${hue}, 80%, 50%)`;
  };

  // 渲染单个图
  const renderCurve = (item: GalleryItem, size: number = 80) => {
    const points = generateCurve(item.R, item.r, item.d, curveType);
    const viewRange = item.R + item.r + item.d + 1;
    const scale = (size / 2 - 5) / viewRange;

    // 生成大圆和小圆
    const bigCircle: Array<{ x: number; y: number }> = [];
    const smallCircle: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 60; i++) {
      const angle = (i / 60) * 2 * Math.PI;
      bigCircle.push({ x: item.R * Math.cos(angle), y: item.R * Math.sin(angle) });
      const cx = curveType === 'hypo' ? item.R - item.r : item.R + item.r;
      smallCircle.push({ x: cx + item.r * Math.cos(angle), y: item.r * Math.sin(angle) });
    }

    return (
      <svg width={size} height={size} viewBox={`${-size/2} ${-size/2} ${size} ${size}`} className="bg-slate-100 rounded">
        {/* 大圆 */}
        <polyline
          points={bigCircle.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="0.5"
          opacity="0.4"
        />
        {/* 小圆 */}
        <polyline
          points={smallCircle.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="0.5"
          opacity="0.4"
        />
        {/* 曲线 */}
        {colorMode ? (
          points.slice(0, -1).map((point, i) => {
            const next = points[i + 1];
            const maxT = points[points.length - 1].t;
            return (
              <line
                key={i}
                x1={point.x * scale}
                y1={-point.y * scale}
                x2={next.x * scale}
                y2={-next.y * scale}
                stroke={getColor(point.t, maxT)}
                strokeWidth="1"
              />
            );
          })
        ) : (
          <polyline
            points={points.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
            fill="none"
            stroke="#000"
            strokeWidth="1"
          />
        )}
        {/* 圆心标记 */}
        <line x1="-3" y1="0" x2="3" y2="0" stroke="#666" strokeWidth="0.5" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke="#666" strokeWidth="0.5" />
      </svg>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-pink-800 mb-2">
          🌸 繁花曲线画廊
        </h3>
        <p className="text-sm text-pink-600">
          {curveType === 'hypo' ? '内旋轮线 Hypotrochoid' : '外旋轮线 Epitrochoid'} - r = 1, 不同 R 和 d 值的组合
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setCurveType('hypo')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            curveType === 'hypo'
              ? 'bg-blue-500 text-white'
              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          }`}
        >
          内旋轮线
        </button>
        <button
          onClick={() => setCurveType('epi')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            curveType === 'epi'
              ? 'bg-purple-500 text-white'
              : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
          }`}
        >
          外旋轮线
        </button>
        <button
          onClick={() => setColorMode(!colorMode)}
          className={`px-4 py-2 rounded-lg font-semibold ${
            colorMode
              ? 'bg-pink-500 text-white'
              : 'bg-slate-200 text-slate-700'
          }`}
        >
          {colorMode ? '🎨 彩色' : '⚫ 黑白'}
        </button>
      </div>

      {/* 表头 */}
      <div className="flex justify-center mb-2">
        <div className="w-16"></div>
        {galleryConfig.dValues.map(d => (
          <div key={d} className="w-20 text-center text-xs font-semibold text-pink-700">
            d = {d}
          </div>
        ))}
      </div>

      {/* 画廊网格 */}
      <div className="flex flex-col items-center gap-2">
        {galleryConfig.items.map((row, rowIdx) => (
          <div key={rowIdx} className="flex items-center gap-2">
            <div className="w-16 text-right text-xs font-semibold text-pink-700 pr-2">
              R = {galleryConfig.RValues[rowIdx]}
            </div>
            {row.map((item, colIdx) => (
              <div key={colIdx} className="flex justify-center">
                {renderCurve(item, 80)}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-4 gap-3 mt-6">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-pink-900 text-sm mb-1">d = 0</h4>
          <p className="text-xs text-pink-700">
            P点在圆心<br/>
            轨迹是圆
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-pink-900 text-sm mb-1">0 &lt; d &lt; r</h4>
          <p className="text-xs text-pink-700">
            P点在圆内<br/>
            平滑曲线
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-pink-900 text-sm mb-1">d = r</h4>
          <p className="text-xs text-pink-700">
            P点在圆周上<br/>
            标准摆线（尖点）
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-pink-900 text-sm mb-1">d &gt; r</h4>
          <p className="text-xs text-pink-700">
            P点在圆外<br/>
            有环状结构
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-pink-100 rounded-lg">
        <p className="text-sm text-pink-900">
          <strong>💡 观察规律：</strong>
          R/r 决定花瓣数量（{curveType === 'hypo' ? 'R-r' : 'R+r'}/r），d 决定曲线的"丰满程度"。
          当 d=r 时出现尖点（cusp），当 d&gt;r 时曲线出现环（loop）。
          彩色模式展示曲线的绘制顺序——从红色开始，经过黄、绿、蓝，最后回到红色。
        </p>
      </div>
    </div>
  );
}
