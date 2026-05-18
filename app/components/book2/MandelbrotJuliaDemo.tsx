'use client';

import React, { useState, useMemo, useCallback } from 'react';

type FractalType = 'mandelbrot' | 'julia';

export default function MandelbrotJuliaDemo() {
  const [fractalType, setFractalType] = useState<FractalType>('mandelbrot');
  const [maxIter, setMaxIter] = useState(50);
  const [juliaC, setJuliaC] = useState({ real: -0.7, imag: 0.27 });

  const size = 200;

  // 计算分形数据
  const fractalData = useMemo(() => {
    const data: number[][] = [];
    
    for (let j = 0; j < size; j++) {
      const row: number[] = [];
      for (let i = 0; i < size; i++) {
        let iter = 0;

        if (fractalType === 'mandelbrot') {
          // Mandelbrot: z = z² + c, c是当前点
          const cReal = (i - size / 2) * 3 / size - 0.5;
          const cImag = (j - size / 2) * 3 / size;
          let zReal = 0, zImag = 0;

          while (iter < maxIter && zReal * zReal + zImag * zImag < 4) {
            const newReal = zReal * zReal - zImag * zImag + cReal;
            const newImag = 2 * zReal * zImag + cImag;
            zReal = newReal;
            zImag = newImag;
            iter++;
          }
        } else {
          // Julia: z = z² + c, c是固定的复数
          let zReal = (i - size / 2) * 3 / size;
          let zImag = (j - size / 2) * 3 / size;

          while (iter < maxIter && zReal * zReal + zImag * zImag < 4) {
            const newReal = zReal * zReal - zImag * zImag + juliaC.real;
            const newImag = 2 * zReal * zImag + juliaC.imag;
            zReal = newReal;
            zImag = newImag;
            iter++;
          }
        }

        row.push(iter);
      }
      data.push(row);
    }

    return data;
  }, [fractalType, maxIter, juliaC]);

  // 颜色映射
  const getColor = useCallback((iter: number): string => {
    if (iter === maxIter) return '#000';
    const t = iter / maxIter;
    // RdYlBu_r 风格
    const r = Math.round(255 * Math.min(1, 2 - 2 * t));
    const g = Math.round(255 * Math.min(1, 2 * t, 2 - 2 * t));
    const b = Math.round(255 * Math.min(1, 2 * t));
    return `rgb(${r}, ${g}, ${b})`;
  }, [maxIter]);

  // Julia集预设
  const juliaPresets = [
    { real: -0.7, imag: 0.27, name: '经典' },
    { real: 0.285, imag: 0.01, name: '羽毛' },
    { real: -0.4, imag: 0.6, name: '螺旋' },
    { real: -0.835, imag: -0.2321, name: '海星' },
    { real: -0.7269, imag: -0.1889, name: '闪电' },
    { real: 0.355, imag: 0.355, name: '树枝' },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-purple-800 mb-2">
          🌀 Mandelbrot & Julia 集合
        </h3>
        <p className="text-sm text-purple-600">
          复数迭代 z → z² + c 产生的神奇分形
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFractalType('mandelbrot')}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${
                fractalType === 'mandelbrot'
                  ? 'bg-purple-500 text-white'
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            >
              Mandelbrot
            </button>
            <button
              onClick={() => setFractalType('julia')}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold ${
                fractalType === 'julia'
                  ? 'bg-purple-500 text-white'
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            >
              Julia
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              最大迭代：{maxIter}
            </label>
            <input
              type="range"
              min="20"
              max="200"
              step="10"
              value={maxIter}
              onChange={(e) => setMaxIter(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {fractalType === 'julia' && (
            <div className="space-y-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  c = {juliaC.real.toFixed(3)} + {juliaC.imag.toFixed(3)}i
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="range"
                    min="-1"
                    max="1"
                    step="0.01"
                    value={juliaC.real}
                    onChange={(e) => setJuliaC(prev => ({ ...prev, real: Number(e.target.value) }))}
                    className="w-full"
                  />
                  <input
                    type="range"
                    min="-1"
                    max="1"
                    step="0.01"
                    value={juliaC.imag}
                    onChange={(e) => setJuliaC(prev => ({ ...prev, imag: Number(e.target.value) }))}
                    className="w-full"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {juliaPresets.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => setJuliaC({ real: preset.real, imag: preset.imag })}
                    className="px-2 py-1 rounded text-xs bg-purple-100 text-purple-700 hover:bg-purple-200"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 bg-white rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">📐 迭代公式</h4>
            <p className="text-xs text-purple-700 font-mono mb-2">
              z_{'{'}n+1{'}'} = z_n² + c
            </p>
            <p className="text-xs text-purple-700">
              <strong>Mandelbrot</strong>：z₀=0，c是平面上的点<br/>
              <strong>Julia</strong>：z₀是平面上的点，c是常数
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="bg-black rounded-lg overflow-hidden">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
              {fractalData.map((row, j) =>
                row.map((iter, i) => (
                  <rect
                    key={`${i}-${j}`}
                    x={i}
                    y={j}
                    width={1}
                    height={1}
                    fill={getColor(iter)}
                  />
                ))
              )}
            </svg>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🖤 Mandelbrot集</h4>
          <p className="text-xs text-purple-700">
            黑色区域是"不发散"的c值集合，是所有Julia集的"目录"
          </p>
        </div>
        <div className="p-3 bg-white rounded-lg">
          <h4 className="font-semibold text-purple-900 text-sm mb-1">🌈 Julia集</h4>
          <p className="text-xs text-purple-700">
            每个c值对应一个Julia集，c在Mandelbrot内部→连通，外部→碎片
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-purple-100 rounded-lg">
        <p className="text-sm text-purple-900">
          <strong>💡 深刻联系：</strong>
          Mandelbrot集是所有Julia集的"参数空间"——每个点对应一个Julia集。
          当c在Mandelbrot集内部时，对应的Julia集是连通的；在外部时则是不连通的碎片。
          这种"元分形"关系是分形几何最深刻的发现之一。
        </p>
      </div>
    </div>
  );
}
