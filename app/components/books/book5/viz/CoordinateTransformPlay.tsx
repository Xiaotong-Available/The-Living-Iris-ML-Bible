'use client';
import React, { useState, useMemo } from 'react';

export default function CoordinateTransformPlay() {
  const [showOriginal, setShowOriginal] = useState(true);
  const [showTransformed, setShowTransformed] = useState(true);
  const [angle, setAngle] = useState(30);

  // 生成原始数据（相关数据）
  const originalData = useMemo(() => {
    const points = [];
    const n = 60;
    for (let i = 0; i < n; i++) {
      const t = (Math.random() - 0.5) * 6;
      const noise = (Math.random() - 0.5) * 1.5;
      const x = t;
      const y = 0.7 * t + noise;
      points.push({ x, y });
    }
    return points;
  }, []);

  // 计算变换后的数据（旋转）
  const transformedData = useMemo(() => {
    const theta = -angle * Math.PI / 180;
    return originalData.map(p => ({
      x: p.x * Math.cos(theta) - p.y * Math.sin(theta),
      y: p.x * Math.sin(theta) + p.y * Math.cos(theta)
    }));
  }, [originalData, angle]);

  // 计算数据统计
  const statistics = useMemo(() => {
    const calcStats = (data: Array<{ x: number; y: number }>) => {
      const xVals = data.map(p => p.x);
      const yVals = data.map(p => p.y);
      
      const xMean = xVals.reduce((a, b) => a + b, 0) / xVals.length;
      const yMean = yVals.reduce((a, b) => a + b, 0) / yVals.length;
      
      const xVar = xVals.reduce((sum, x) => sum + Math.pow(x - xMean, 2), 0) / (xVals.length - 1);
      const yVar = yVals.reduce((sum, y) => sum + Math.pow(y - yMean, 2), 0) / (yVals.length - 1);
      
      const xStd = Math.sqrt(xVar);
      const yStd = Math.sqrt(yVar);
      
      return { xStd, yStd };
    };
    
    return {
      original: calcStats(originalData),
      transformed: calcStats(transformedData)
    };
  }, [originalData, transformedData]);

  // SVG配置
  const width = 350;
  const height = 350;
  const scale = 25;
  const centerX = width / 2;
  const centerY = height / 2;

  const projectX = (x: number) => centerX + x * scale;
  const projectY = (y: number) => centerY - y * scale;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🔄 坐标系变换：两个角度看数据
        </h3>
        <p className="text-sm text-slate-600">
          主成分分析就是在不同坐标系中观察同一组数据
        </p>
      </div>

      {/* 角度控制 */}
      <div className="mb-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
        <label className="text-sm font-medium text-slate-700 mb-2 block">
          旋转角度（坐标系变换）
        </label>
        <input
          type="range"
          min="0"
          max="90"
          step="5"
          value={angle}
          onChange={(e) => setAngle(parseInt(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-lg"
        />
        <div className="text-center mt-2 font-bold text-blue-600">
          θ = {angle}°
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">原始坐标系</div>
          <div className="text-sm text-slate-700 mt-1">
            <div>σ_x = {statistics.original.xStd.toFixed(2)}</div>
            <div>σ_y = {statistics.original.yStd.toFixed(2)}</div>
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">主成分坐标系</div>
          <div className="text-sm text-slate-700 mt-1">
            <div>σ_z₁ = {statistics.transformed.xStd.toFixed(2)}</div>
            <div>σ_z₂ = {statistics.transformed.yStd.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* 双视图 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {/* 原始坐标系 */}
        <div>
          <div className="text-center text-sm font-bold text-purple-600 mb-2">
            (a) 原始坐标系
          </div>
          <svg width={width} height={height} className="border-2 border-purple-200 rounded-lg bg-gradient-to-br from-purple-50 to-white">
            {/* 网格 */}
            {[-4, -2, 0, 2, 4].map(val => (
              <g key={val} opacity="0.3">
                <line
                  x1={projectX(val)}
                  y1={projectY(-5)}
                  x2={projectX(val)}
                  y2={projectY(5)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <line
                  x1={projectX(-5)}
                  y1={projectY(val)}
                  x2={projectX(5)}
                  y2={projectY(val)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 坐标轴 */}
            <line
              x1={projectX(-5)}
              y1={projectY(0)}
              x2={projectX(5)}
              y2={projectY(0)}
              stroke="#8b5cf6"
              strokeWidth="2"
            />
            <line
              x1={projectX(0)}
              y1={projectY(-5)}
              x2={projectX(0)}
              y2={projectY(5)}
              stroke="#8b5cf6"
              strokeWidth="2"
            />

            {/* 数据点 */}
            {showOriginal && originalData.map((p, i) => (
              <circle
                key={i}
                cx={projectX(p.x)}
                cy={projectY(p.y)}
                r="3"
                fill="#8b5cf6"
                opacity="0.6"
              />
            ))}

            {/* 标签 */}
            <text x={projectX(4.5)} y={projectY(0) + 20} className="text-xs fill-purple-600 font-medium">
              x₁
            </text>
            <text x={projectX(0) - 20} y={projectY(4.5)} className="text-xs fill-purple-600 font-medium">
              x₂
            </text>
          </svg>
        </div>

        {/* 主成分坐标系 */}
        <div>
          <div className="text-center text-sm font-bold text-blue-600 mb-2">
            (b) 主成分坐标系
          </div>
          <svg width={width} height={height} className="border-2 border-blue-200 rounded-lg bg-gradient-to-br from-blue-50 to-white">
            {/* 网格 */}
            {[-4, -2, 0, 2, 4].map(val => (
              <g key={val} opacity="0.3">
                <line
                  x1={projectX(val)}
                  y1={projectY(-5)}
                  x2={projectX(val)}
                  y2={projectY(5)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <line
                  x1={projectX(-5)}
                  y1={projectY(val)}
                  x2={projectX(5)}
                  y2={projectY(val)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 坐标轴 */}
            <line
              x1={projectX(-5)}
              y1={projectY(0)}
              x2={projectX(5)}
              y2={projectY(0)}
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <line
              x1={projectX(0)}
              y1={projectY(-5)}
              x2={projectX(0)}
              y2={projectY(5)}
              stroke="#3b82f6"
              strokeWidth="2"
            />

            {/* 数据点 */}
            {showTransformed && transformedData.map((p, i) => (
              <circle
                key={i}
                cx={projectX(p.x)}
                cy={projectY(p.y)}
                r="3"
                fill="#3b82f6"
                opacity="0.6"
              />
            ))}

            {/* 标签 */}
            <text x={projectX(4.5)} y={projectY(0) + 20} className="text-xs fill-blue-600 font-medium">
              z₁ (PC1)
            </text>
            <text x={projectX(0) - 30} y={projectY(4.5)} className="text-xs fill-blue-600 font-medium">
              z₂ (PC2)
            </text>
          </svg>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showOriginal ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showOriginal ? '✓' : '○'} 显示原始数据
        </button>
        <button
          onClick={() => setShowTransformed(!showTransformed)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showTransformed ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showTransformed ? '✓' : '○'} 显示变换数据
        </button>
      </div>

      {/* 解释说明 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">📊 原始坐标系 (x₁, x₂)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 数据呈<strong>倾斜</strong>分布</li>
            <li>• 两个方向的标准差<strong>相近</strong></li>
            <li>• x₁和x₂之间存在<strong>相关性</strong></li>
            <li>• 难以直观判断主要变化方向</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">🎯 主成分坐标系 (z₁, z₂)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 数据沿<strong>坐标轴</strong>对齐</li>
            <li>• z₁方向标准差<strong>最大</strong></li>
            <li>• z₂方向标准差<strong>最小</strong></li>
            <li>• z₁和z₂<strong>不相关</strong>（独立）</li>
          </ul>
        </div>
      </div>

      {/* 关键洞察 */}
      <div className="mt-4 bg-gradient-to-r from-green-50 to-teal-50 border-l-4 border-green-500 p-4 rounded-r-lg">
        <h4 className="font-bold text-green-800 mb-2">💡 核心洞察</h4>
        <p className="text-sm text-slate-700">
          主成分分析本质上是<strong>坐标系旋转</strong>。在原始坐标系中，数据看起来很复杂；但在主成分坐标系中，数据的主要变化方向变得清晰：
        </p>
        <ul className="text-sm text-slate-700 space-y-1 mt-2 ml-4">
          <li>• <strong>z₁方向</strong>：数据变化最大，保留最多信息</li>
          <li>• <strong>z₂方向</strong>：数据变化最小，可以舍弃</li>
          <li>• 同样的数据，<strong>不同的角度</strong>，不同的理解！</li>
        </ul>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>使用提示</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>调整旋转角度，观察数据在两个坐标系中的分布</li>
          <li>注意标准差的变化：原始坐标系中相近，主成分坐标系中差异大</li>
          <li>当角度约等于数据的倾斜角度时，变换效果最明显</li>
        </ul>
      </div>
    </div>
  );
}
