'use client';

import React, { useState, useMemo } from 'react';

type CurveType = 'hypo' | 'epi';

export default function SpirographExplorer() {
  const [curveType, setCurveType] = useState<CurveType>('hypo');
  const [R, setR] = useState(5);
  const [r, setR_small] = useState(1);
  const [d, setD] = useState(1);
  const [showGuides, setShowGuides] = useState(true);
  const [colorMode, setColorMode] = useState(false);

  // 计算最小公倍数
  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  const lcm = (a: number, b: number): number => {
    return (a * b) / gcd(a, b);
  };

  // 生成曲线点
  const { curve, guides } = useMemo(() => {
    const num = lcm(R, r) / R;
    const numPoints = 2000;
    const points: Array<{ x: number; y: number; t: number }> = [];
    
    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * num * 2 * Math.PI;
      let x, y;
      
      if (curveType === 'hypo') {
        // 内旋轮线
        x = (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t);
        y = (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t);
      } else {
        // 外旋轮线
        x = (R + r) * Math.cos(t) - d * Math.cos((R + r) / r * t);
        y = (R + r) * Math.sin(t) - d * Math.sin((R + r) / r * t);
      }
      
      points.push({ x, y, t });
    }
    
    // 辅助圆
    const circlePoints = 180;
    const bigCircle: Array<{ x: number; y: number }> = [];
    const trackCircle: Array<{ x: number; y: number }> = [];
    const smallCircle: Array<{ x: number; y: number }> = [];
    
    for (let i = 0; i <= circlePoints; i++) {
      const angle = (i / circlePoints) * 2 * Math.PI;
      
      // 大圆
      bigCircle.push({
        x: R * Math.cos(angle),
        y: R * Math.sin(angle)
      });
      
      // 小圆圆心轨迹
      const trackRadius = curveType === 'hypo' ? R - r : R + r;
      trackCircle.push({
        x: trackRadius * Math.cos(angle),
        y: trackRadius * Math.sin(angle)
      });
      
      // 小圆（在初始位置）
      const centerX = curveType === 'hypo' ? R - r : R + r;
      smallCircle.push({
        x: centerX + r * Math.cos(angle),
        y: r * Math.sin(angle)
      });
    }
    
    return {
      curve: points,
      guides: { bigCircle, trackCircle, smallCircle }
    };
  }, [R, r, d, curveType]);

  // 计算视图范围
  const viewRange = R + r + d + 3;
  const scale = 200 / viewRange;

  // 获取颜色
  const getColor = (t: number, maxT: number): string => {
    if (!colorMode) return '#000';
    const hue = (t / maxT) * 360;
    return `hsl(${hue}, 100%, 50%)`;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🎨 旋轮线探索器（Spirograph）</h3>
        <p className="text-slate-600 text-sm">
          调整参数R、r、d，观察内旋轮线和外旋轮线的优美图案变化
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">曲线类型</label>
            <div className="flex gap-2">
              <button
                onClick={() => setCurveType('hypo')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium ${
                  curveType === 'hypo' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                内旋轮线
              </button>
              <button
                onClick={() => setCurveType('epi')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium ${
                  curveType === 'epi' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                外旋轮线
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              大圆半径 R = {R}
            </label>
            <input
              type="range"
              min="2"
              max="10"
              step="1"
              value={R}
              onChange={(e) => setR(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              小圆半径 r = {r}
            </label>
            <input
              type="range"
              min="1"
              max={Math.floor(R * 0.8)}
              step="1"
              value={r}
              onChange={(e) => setR_small(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              追踪点距离 d = {d.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max={r * 2}
              step="0.1"
              value={d}
              onChange={(e) => setD(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowGuides(!showGuides)}
              className={`flex-1 px-3 py-1.5 rounded text-xs ${
                showGuides ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {showGuides ? '✓' : '○'} 辅助圆
            </button>
            <button
              onClick={() => setColorMode(!colorMode)}
              className={`flex-1 px-3 py-1.5 rounded text-xs ${
                colorMode ? 'bg-pink-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {colorMode ? '🎨' : '⚫'} 彩色模式
            </button>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">
            {curveType === 'hypo' ? '内旋轮线公式' : '外旋轮线公式'}
          </h4>
          <div className="text-xs text-blue-700 space-y-1 font-mono">
            {curveType === 'hypo' ? (
              <>
                <p>x = (R-r)·cos(θ) + d·cos((R-r)/r·θ)</p>
                <p>y = (R-r)·sin(θ) - d·sin((R-r)/r·θ)</p>
              </>
            ) : (
              <>
                <p>x = (R+r)·cos(θ) - d·cos((R+r)/r·θ)</p>
                <p>y = (R+r)·sin(θ) - d·sin((R+r)/r·θ)</p>
            </>
            )}
          </div>
          <div className="text-xs text-blue-700 mt-3 space-y-1">
            <p><strong>周期:</strong> {lcm(R, r) / R} × 2π</p>
            <p><strong>瓣数:</strong> {curveType === 'hypo' ? R - r : R + r} / r = {((curveType === 'hypo' ? R - r : R + r) / r).toFixed(1)}</p>
            <p className="mt-2 text-blue-600">
              {d === 0 ? '⭕ 退化为圆（圆心轨迹）' :
               Math.abs(d - r) < 0.1 ? `🎯 标准${curveType === 'hypo' ? '内' : '外'}摆线` :
               d < r ? '📐 曲线在内侧' :
               '🔄 曲线有环或尖点'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg 
          width="400" 
          height="400" 
          viewBox="-200 -200 400 400" 
          className="border-2 border-slate-300 rounded-lg bg-white"
        >
          {/* 坐标原点 */}
          <line x1="-5" y1="0" x2="5" y2="0" stroke="#999" strokeWidth="1" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#999" strokeWidth="1" />

          {/* 辅助圆 */}
          {showGuides && (
            <>
              {/* 大圆 */}
              <polyline
                points={guides.bigCircle.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1"
                strokeDasharray="4 2"
                opacity="0.5"
              />
              
              {/* 小圆圆心轨迹 */}
              <polyline
                points={guides.trackCircle.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
                fill="none"
                stroke="#64748b"
                strokeWidth="1"
                strokeDasharray="2 2"
                opacity="0.3"
              />
              
              {/* 小圆 */}
              <polyline
                points={guides.smallCircle.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
                fill="none"
                stroke="#ef4444"
                strokeWidth="1.5"
                opacity="0.6"
              />
              
              {/* 小圆圆心位置 */}
              <circle
                cx={(curveType === 'hypo' ? R - r : R + r) * scale}
                cy="0"
                r="3"
                fill="#ef4444"
              />
              
              {/* P点位置 */}
              <circle
                cx={(curveType === 'hypo' ? R - r + d : R + r - d) * scale}
                cy="0"
                r="4"
                fill="#000"
              />
            </>
          )}

          {/* 旋轮线曲线 */}
          {colorMode ? (
            // 彩色模式：分段绘制
            curve.slice(0, -1).map((point, i) => {
              const next = curve[i + 1];
              const maxT = curve[curve.length - 1].t;
              return (
                <line
                  key={i}
                  x1={point.x * scale}
                  y1={-point.y * scale}
                  x2={next.x * scale}
                  y2={-next.y * scale}
                  stroke={getColor(point.t, maxT)}
                  strokeWidth="2"
                />
              );
            })
          ) : (
            // 黑色模式：整条线
            <polyline
              points={curve.map(p => `${p.x * scale},${-p.y * scale}`).join(' ')}
              fill="none"
              stroke="#000"
              strokeWidth="2"
            />
          )}
        </svg>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔵 大圆（定圆）</h4>
          <p className="text-sm text-blue-800">
            半径R，固定不动。<br/>
            小圆在其内部或外部滚动。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">🔴 小圆（动圆）</h4>
          <p className="text-sm text-red-800">
            半径r，沿大圆滚动。<br/>
            圆心轨迹是虚线圆。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg">
          <h4 className="font-semibold text-slate-900 mb-2">⚫ 追踪点P</h4>
          <p className="text-sm text-slate-800">
            距小圆圆心距离d。<br/>
            d=r时为标准摆线。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🎨 周期性</h4>
          <p className="text-sm text-purple-800">
            lcm(R,r)/R圈后闭合。<br/>
            形成对称的花瓣图案。
          </p>
        </div>
      </div>
    </div>
  );
}
