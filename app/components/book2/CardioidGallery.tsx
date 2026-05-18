'use client';

import React, { useState, useMemo } from 'react';

type ShapeType = 'circle' | 'square' | 'triangle';

export default function CardioidGallery() {
  const [shape, setShape] = useState<ShapeType>('circle');
  const [N, setN] = useState(360);
  const [gallerySet, setGallerySet] = useState(1);

  // 不同的k值预设组
  const kSets = {
    1: [2, 3, 4, 5, 6, 7], // 基础序列
    2: [0, 60, 72, 90, 120, 180], // 对称性
    3: [37, 61, 73, 91, 121, 321], // 复杂图案
    4: [122, 123, 182, 183, 185, 206], // 高级图案
  };

  const currentKValues = kSets[gallerySet as keyof typeof kSets];

  // 生成单个k值的图案
  const generatePattern = (k: number) => {
    const points: Array<[number, number]> = [];
    
    if (shape === 'circle') {
      for (let i = 0; i <= N; i++) {
        const theta = (2 * Math.PI * i) / N;
        points.push([Math.cos(theta), Math.sin(theta)]);
      }
    } else if (shape === 'square') {
      const pointsPerSide = Math.floor(N / 4);
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([t, 0]);
      }
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([1, t]);
      }
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([1 - t, 1]);
      }
      for (let i = 0; i <= pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([0, 1 - t]);
      }
    } else {
      const pointsPerSide = Math.floor(N / 3);
      const A: [number, number] = [0, 0];
      const B: [number, number] = [1, 0];
      const C: [number, number] = [0.5, Math.sqrt(3) / 2];
      
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]);
      }
      for (let i = 0; i < pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])]);
      }
      for (let i = 0; i <= pointsPerSide; i++) {
        const t = i / pointsPerSide;
        points.push([C[0] + t * (A[0] - C[0]), C[1] + t * (A[1] - C[1])]);
      }
    }
    
    const lines: Array<{from: [number, number]; to: [number, number]; color: string}> = [];
    for (let i = 0; i < N; i++) {
      const j = (i * k) % N;
      if (i < points.length && j < points.length) {
        const hue = i / N;
        const rgb = hsvToRgb(hue, 1, 1);
        lines.push({
          from: points[i],
          to: points[j],
          color: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
        });
      }
    }
    
    return lines;
  };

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

  const toSVG = (p: [number, number]): [number, number] => {
    if (shape === 'circle') {
      return [p[0] * 70 + 80, -p[1] * 70 + 80];
    } else {
      return [p[0] * 130 + 15, -p[1] * 130 + 145];
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 border-2 border-purple-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-purple-800 mb-2">🎨 模数乘法图案画廊</h3>
        <p className="text-purple-600 text-sm">
          同时展示多个k值的图案，直观对比不同乘法因子的效果
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">形状</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'circle', label: '⭕ 圆形', color: 'blue' },
                { key: 'square', label: '⬜ 正方形', color: 'green' },
                { key: 'triangle', label: '🔺 三角形', color: 'purple' },
              ].map(({ key, label, color }) => (
                <button
                  key={key}
                  onClick={() => setShape(key as ShapeType)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    shape === key
                      ? `bg-${color}-500 text-white`
                      : `bg-${color}-100 text-${color}-700 hover:bg-${color}-200`
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              点数量 N = {N}
            </label>
            <input
              type="range"
              min="180"
              max="720"
              step="60"
              value={N}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>180</span>
              <span>360</span>
              <span>720</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">图案组</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 1, label: '第1组：基础', desc: 'k=2~7' },
                { id: 2, label: '第2组：对称', desc: 'k=60~180' },
                { id: 3, label: '第3组：复杂', desc: 'k=37~321' },
                { id: 4, label: '第4组：高级', desc: 'k=122~206' },
              ].map(({ id, label, desc }) => (
                <button
                  key={id}
                  onClick={() => setGallerySet(id)}
                  className={`px-3 py-2 rounded-lg text-sm text-left ${
                    gallerySet === id
                      ? 'bg-indigo-500 text-white'
                      : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}
                >
                  <div className="font-semibold">{label}</div>
                  <div className="text-xs opacity-75">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {currentKValues.map((k) => {
          const lines = generatePattern(k);
          return (
            <div key={k} className="bg-white rounded-lg p-3 shadow">
              <div className="text-center mb-2">
                <span className="text-sm font-bold text-purple-800">k = {k}</span>
              </div>
              <svg width="160" height="160" viewBox="0 0 160 160" className="border border-purple-200 rounded">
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
                      strokeWidth="0.3"
                      opacity="0.6"
                    />
                  );
                })}
              </svg>
              <div className="text-center mt-2">
                <span className="text-xs text-slate-600">
                  {k === 2 && shape === 'circle' && '心形线'}
                  {k === 0 && '全零'}
                  {N % k === 0 && k !== 0 && k !== 1 && '对称星形'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-4 gap-3">
        <div className="p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg">
          <h4 className="font-semibold text-red-900 text-sm mb-1">第1组</h4>
          <p className="text-xs text-red-800">
            k=2~7，展示基础序列的渐变效果
          </p>
        </div>
        <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 text-sm mb-1">第2组</h4>
          <p className="text-xs text-blue-800">
            k为N的因数，展示对称性和旋转不变性
          </p>
        </div>
        <div className="p-3 bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">第3组</h4>
          <p className="text-xs text-purple-800">
            复杂图案，展示模运算的丰富性
          </p>
        </div>
        <div className="p-3 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg">
          <h4 className="font-semibold text-pink-900 text-sm mb-1">第4组</h4>
          <p className="text-xs text-pink-800">
            高级图案，k接近N时的特殊效果
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-purple-100 rounded-lg border-l-4 border-purple-500">
        <p className="text-sm text-purple-900">
          <strong>💡 观察要点：</strong>
          对比不同k值，观察图案的对称性、复杂度和美感。
          当k是N的因数时，图案具有特殊的旋转对称性。
          k=2时，圆形产生经典的心形线（Cardioid）。
          k接近N时，图案趋向于圆环或闭合曲线。
        </p>
      </div>
    </div>
  );
}
