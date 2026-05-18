'use client';

import React, { useState, useMemo } from 'react';

type PresetType = 'gallery' | 'single';

export default function DirichletPlaneContour() {
  const [mode, setMode] = useState<PresetType>('gallery');
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(4);
  const [alpha3, setAlpha3] = useState(8);

  // 预设的6组参数（对应教材图9）
  const galleryPresets = [
    { alpha: [1, 2, 4], label: 'α₁=1, α₂=2, α₃=4' },
    { alpha: [2, 4, 8], label: 'α₁=2, α₂=4, α₃=8' },
    { alpha: [4, 1, 2], label: 'α₁=4, α₂=1, α₃=2' },
    { alpha: [4, 8, 2], label: 'α₁=4, α₂=8, α₃=2' },
    { alpha: [2, 4, 1], label: 'α₁=2, α₂=4, α₃=1' },
    { alpha: [8, 2, 4], label: 'α₁=8, α₂=2, α₃=4' },
  ];

  // 计算Dirichlet PDF在θ₁-θ₂平面上的值
  const computePDF = (a1: number, a2: number, a3: number, gridSize: number = 50) => {
    const pdf: Array<{ x: number; y: number; value: number }> = [];
    let maxVal = 0;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const theta1 = i / (gridSize - 1);
        const theta2 = j / (gridSize - 1);
        const theta3 = 1 - theta1 - theta2;

        // 只在单纯形内部计算
        if (theta3 > 0.001 && theta3 < 0.999 && theta1 > 0.001 && theta2 > 0.001) {
          const value = Math.pow(theta1, a1 - 1) * 
                       Math.pow(theta2, a2 - 1) * 
                       Math.pow(theta3, a3 - 1);
          if (isFinite(value) && value > 0) {
            pdf.push({ x: theta1, y: theta2, value });
            maxVal = Math.max(maxVal, value);
          }
        }
      }
    }

    return { pdf, maxVal };
  };

  // 颜色映射（模拟等高线效果）
  const getColor = (value: number, maxVal: number): string => {
    const normalized = Math.min(1, value / maxVal);
    
    // 蓝-白-红色谱
    if (normalized < 0.3) {
      const t = normalized / 0.3;
      return `rgb(${Math.round(69 + 120 * t)}, ${Math.round(117 + 100 * t)}, ${Math.round(180 + 20 * t)})`;
    } else if (normalized < 0.6) {
      const t = (normalized - 0.3) / 0.3;
      return `rgb(${Math.round(189 + 66 * t)}, ${Math.round(217 + 38 * t)}, ${Math.round(200 - 56 * t)})`;
    } else {
      const t = (normalized - 0.6) / 0.4;
      return `rgb(${Math.round(255)}, ${Math.round(255 - 107 * t)}, ${Math.round(144 - 105 * t)})`;
    }
  };

  // 单个图的PDF数据
  const singleData = useMemo(() => {
    return computePDF(alpha1, alpha2, alpha3, 60);
  }, [alpha1, alpha2, alpha3]);

  // 画廊模式的PDF数据
  const galleryData = useMemo(() => {
    return galleryPresets.map(preset => ({
      ...preset,
      ...computePDF(preset.alpha[0], preset.alpha[1], preset.alpha[2], 40)
    }));
  }, []);

  // 渲染单个等高线图
  const renderPlot = (data: Array<{ x: number; y: number; value: number }>, maxVal: number, size: number) => {
    const scale = size;
    const margin = 30;
    
    return (
      <svg width={size + margin * 2} height={size + margin * 2} viewBox={`0 0 ${size + margin * 2} ${size + margin * 2}`}>
        {/* 背景 */}
        <rect x={margin} y={margin} width={size} height={size} fill="#f8fafc" />
        
        {/* 单纯形约束线 θ₁ + θ₂ = 1 */}
        <line 
          x1={margin} y1={margin + size} 
          x2={margin + size} y2={margin} 
          stroke="#000" strokeWidth="1.5" 
        />
        
        {/* 数据点 */}
        {data.map((d, idx) => (
          <circle
            key={idx}
            cx={margin + d.x * scale}
            cy={margin + size - d.y * scale}
            r={size > 150 ? 3 : 2}
            fill={getColor(d.value, maxVal)}
            opacity="0.7"
          />
        ))}
        
        {/* 坐标轴 */}
        <line x1={margin} y1={margin + size} x2={margin + size} y2={margin + size} stroke="#666" strokeWidth="1" />
        <line x1={margin} y1={margin} x2={margin} y2={margin + size} stroke="#666" strokeWidth="1" />
        
        {/* 轴标签 */}
        <text x={margin + size / 2} y={margin + size + 20} textAnchor="middle" fontSize="12" fill="#333">θ₁</text>
        <text x={margin - 15} y={margin + size / 2} textAnchor="middle" fontSize="12" fill="#333" transform={`rotate(-90, ${margin - 15}, ${margin + size / 2})`}>θ₂</text>
        
        {/* 刻度 */}
        {[0, 0.5, 1].map(tick => (
          <g key={tick}>
            <text x={margin + tick * scale} y={margin + size + 12} textAnchor="middle" fontSize="9" fill="#666">{tick}</text>
            <text x={margin - 8} y={margin + size - tick * scale + 3} textAnchor="end" fontSize="9" fill="#666">{tick}</text>
          </g>
        ))}
      </svg>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-blue-800 mb-2">
          θ₁-θ₂平面上的Dirichlet分布
        </h3>
        <p className="text-sm text-blue-600">在直角坐标平面上可视化，θ₃ = 1 - θ₁ - θ₂（斜线约束）</p>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setMode('gallery')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            mode === 'gallery'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          }`}
        >
          📊 画廊模式（6种参数对比）
        </button>
        <button
          onClick={() => setMode('single')}
          className={`px-4 py-2 rounded-lg font-semibold ${
            mode === 'single'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
          }`}
        >
          🎛️ 单图模式（自定义参数）
        </button>
      </div>

      {mode === 'gallery' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {galleryData.map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg p-3 shadow">
              <div className="text-center mb-2">
                <span className="text-xs font-semibold text-blue-800">{item.label}</span>
              </div>
              <div className="flex justify-center">
                {renderPlot(item.pdf, item.maxVal, 150)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4 bg-white rounded-lg p-4">
            <h4 className="font-semibold text-slate-800">调整参数</h4>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                α₁ = {alpha1.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={alpha1}
                onChange={(e) => setAlpha1(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                α₂ = {alpha2.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={alpha2}
                onChange={(e) => setAlpha2(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                α₃ = {alpha3.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={alpha3}
                onChange={(e) => setAlpha3(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {galleryPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAlpha1(preset.alpha[0]);
                    setAlpha2(preset.alpha[1]);
                    setAlpha3(preset.alpha[2]);
                  }}
                  className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-700 hover:bg-blue-200"
                >
                  [{preset.alpha.join(',')}]
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 flex justify-center items-center">
            {renderPlot(singleData.pdf, singleData.maxVal, 280)}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">📐 平面投影</h4>
          <p className="text-xs text-blue-800">
            在θ₁-θ₂平面上，θ₃ = 1 - θ₁ - θ₂<br/>
            斜线θ₁+θ₂=1是单纯形边界<br/>
            三角形区域是有效定义域
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎨 颜色映射</h4>
          <p className="text-xs text-blue-800">
            蓝色：低PDF值<br/>
            白色：中等PDF值<br/>
            红色：高PDF值（峰值）
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔍 参数影响</h4>
          <p className="text-xs text-blue-800">
            αᵢ大 → 向θᵢ方向偏移<br/>
            所有α相等 → 对称分布<br/>
            α越大 → 分布越集中
          </p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-100 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 观察要点：</strong>
          等高线的形状和位置反映了Dirichlet分布的特性。
          参数α的相对大小决定了峰值位置，参数的绝对大小决定了分布的集中程度。
          对比6种不同参数，观察峰值如何在三角形区域内移动。
        </p>
      </div>
    </div>
  );
}
