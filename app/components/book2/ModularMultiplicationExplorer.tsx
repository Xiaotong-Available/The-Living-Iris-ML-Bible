'use client';

import React, { useState, useMemo } from 'react';

type ShapeType = 'circle' | 'square' | 'triangle';

export default function ModularMultiplicationExplorer() {
  const [shape, setShape] = useState<ShapeType>('circle');
  const [k, setK] = useState(2);
  const [N, setN] = useState(360);

  // 生成不同形状上的点
  const points = useMemo(() => {
    const pts: Array<[number, number]> = [];
    
    if (shape === 'circle') {
      // 圆形：均匀分布在单位圆上
      for (let i = 0; i <= N; i++) {
        const theta = (2 * Math.PI * i) / N;
        pts.push([Math.cos(theta), Math.sin(theta)]);
      }
    } else if (shape === 'square') {
      // 正方形：四条边均匀分布
      const pointsPerSide = Math.floor(N / 4);
      
      // AB边：(0,0) → (1,0)
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([t, 0]);
      }
      // BC边：(1,0) → (1,1)
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([1, t]);
      }
      // CD边：(1,1) → (0,1)
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([1 - t, 1]);
      }
      // DA边：(0,1) → (0,0)
      for (let i = 0; i <= pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([0, 1 - t]);
      }
    } else {
      // 等边三角形：三条边均匀分布
      const pointsPerSide = Math.floor(N / 3);
      const A: [number, number] = [0, 0];
      const B: [number, number] = [1, 0];
      const C: [number, number] = [0.5, Math.sqrt(3) / 2];
      
      // AB边
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]);
      }
      // BC边
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])]);
      }
      // CA边
      for (let i = 0; i <= pointsPerSide; i++) {
        const t = i / pointsPerSide;
        pts.push([C[0] + t * (A[0] - C[0]), C[1] + t * (A[1] - C[1])]);
      }
    }
    
    return pts;
  }, [shape, N]);

  // HSV转RGB（必须在使用前定义）
  const hsvToRgb = (h: number, s: number, v: number): [number, number, number] => {
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    
    let r = 0, g = 0, b = 0;
    switch (i % 6) {
      case 0: r = v; g = t; b = p; break;
      case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break;
      case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break;
      case 5: r = v; g = p; b = q; break;
    }
    
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  };

  // 坐标转换（映射到SVG空间）
  const toSVG = (p: [number, number]): [number, number] => {
    if (shape === 'circle') {
      return [p[0] * 180 + 200, -p[1] * 180 + 200];
    } else {
      return [p[0] * 320 + 40, -p[1] * 320 + 360];
    }
  };

  // 生成连接线
  const lines = useMemo(() => {
    const connections: Array<{
      from: [number, number];
      to: [number, number];
      color: string;
    }> = [];
    
    for (let i = 0; i < N; i++) {
      const j = (i * k) % N;
      if (i < points.length && j < points.length) {
        // HSV色谱转RGB
        const hue = i / N;
        const rgb = hsvToRgb(hue, 1, 1);
        connections.push({
          from: points[i],
          to: points[j],
          color: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
        });
      }
    }
    
    return connections;
  }, [points, k, N]);

  const presetK = shape === 'circle' 
    ? [2, 90, 206, 310, 321, 358]
    : shape === 'square'
    ? [2, 188, 241, 270, 358]
    : [7, 188, 241, 270];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌀 模数乘法可视化</h3>
        <p className="text-slate-600 text-sm">
          在闭合曲线上均匀分布N个点，连接点i到点(i×k) mod N，观察美妙的几何图案
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">形状</label>
            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => setShape('circle')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  shape === 'circle' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                ⭕ 圆形
              </button>
              <button 
                onClick={() => setShape('square')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  shape === 'square' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                ⬜ 正方形
              </button>
              <button 
                onClick={() => setShape('triangle')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  shape === 'triangle' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                🔺 三角形
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              点数量 N = {N}
            </label>
            <input
              type="range"
              min="60"
              max="720"
              step="60"
              value={N}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>60</span>
              <span>360</span>
              <span>720</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              乘法因子 k = {k}
            </label>
            <input
              type="range"
              min="1"
              max={N - 1}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1</span>
              <span>{Math.floor(N/2)}</span>
              <span>{N-1}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">预设值</label>
            <div className="grid grid-cols-3 gap-2">
              {presetK.map(preset => (
                <button
                  key={preset}
                  onClick={() => setK(preset)}
                  className={`px-3 py-1.5 rounded text-xs ${
                    k === preset 
                      ? 'bg-indigo-500 text-white' 
                      : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}
                >
                  k={preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">当前参数</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>形状:</strong> {
              shape === 'circle' ? '圆形（心形线家族）' : 
              shape === 'square' ? '正方形' : 
              '等边三角形'
            }</p>
            <p><strong>点数量 N:</strong> {N}</p>
            <p><strong>乘法因子 k:</strong> {k}</p>
            <p><strong>连接规则:</strong> 点 i → 点 (i×{k}) mod {N}</p>
            <p className="mt-2 text-blue-600">
              {k === 2 && shape === 'circle' && '🌟 经典心形线（Cardioid）'}
              {k === N - 2 && '🌟 近似圆环'}
              {N % k === 0 && k !== 1 && '🌟 对称星形图案'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 400 400" className="border border-slate-300 rounded-lg bg-white">
          {/* 绘制所有连接线 */}
          {lines.map((line, idx) => {
            const [x1, y1] = toSVG(line.from);
            const [x2, y2] = toSVG(line.to);
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={line.color}
                strokeWidth="0.5"
                opacity="0.6"
              />
            );
          })}
        </svg>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg">
          <h4 className="font-semibold text-red-900 mb-2">🎨 彩虹色谱</h4>
          <p className="text-sm text-red-800">
            使用HSV色谱，每条弦根据起点索引着色，
            形成红→橙→黄→绿→青→蓝→紫的渐变。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔢 模运算</h4>
          <p className="text-sm text-blue-800">
            点j = (i×k) mod N 确保索引始终在[0, N-1]范围内。
            不同k值产生完全不同的连接模式。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">⚙️ 数学性质</h4>
          <p className="text-sm text-purple-800">
            当gcd(k,N)=1（互质）时，所有点都会被访问。
            k=2时形成心形线，k接近N时形成圆环。
          </p>
        </div>
      </div>
    </div>
  );
}
