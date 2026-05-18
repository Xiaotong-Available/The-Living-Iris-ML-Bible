'use client';

import React, { useState } from 'react';

export default function GradientFieldDemo() {
  const [functionType, setFunctionType] = useState<'quadratic' | 'saddle' | 'exponential'>('quadratic');
  const [showContour, setShowContour] = useState(true);
  const [gridDensity, setGridDensity] = useState(15);

  // 定义不同的函数
  const getFunction = (x: number, y: number) => {
    if (functionType === 'quadratic') {
      return x * x + y * y;
    } else if (functionType === 'saddle') {
      return x * x - y * y;
    } else {
      return x * Math.exp(-(x * x + y * y));
    }
  };

  // 计算梯度
  const getGradient = (x: number, y: number) => {
    const h = 0.01;
    const fx = getFunction(x, y);
    const fx_plus_h = getFunction(x + h, y);
    const fy_plus_h = getFunction(x, y + h);
    
    return {
      dx: (fx_plus_h - fx) / h,
      dy: (fy_plus_h - fx) / h
    };
  };

  // 生成向量场数据
  const generateVectorField = () => {
    const vectors = [];
    const step = 8 / gridDensity;
    
    for (let i = 0; i < gridDensity; i++) {
      for (let j = 0; j < gridDensity; j++) {
        const x = -4 + i * step;
        const y = -4 + j * step;
        const grad = getGradient(x, y);
        vectors.push({ x, y, dx: grad.dx, dy: grad.dy });
      }
    }
    
    return vectors;
  };

  // 生成等高线数据
  const generateContours = () => {
    const contours = [];
    const resolution = 100;
    const step = 8 / resolution;
    
    // 计算函数值范围
    let minVal = Infinity;
    let maxVal = -Infinity;
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = -4 + i * step;
        const y = -4 + j * step;
        const val = getFunction(x, y);
        minVal = Math.min(minVal, val);
        maxVal = Math.max(maxVal, val);
      }
    }
    
    // 生成等高线层次
    const levels = 8;
    for (let level = 0; level < levels; level++) {
      const targetValue = minVal + (maxVal - minVal) * (level / (levels - 1));
      contours.push(targetValue);
    }
    
    return contours;
  };

  const vectors = generateVectorField();
  const contours = generateContours();

  // 转换坐标
  const toSVG = (x: number, y: number) => ({
    x: 250 + x * 50,
    y: 250 - y * 50
  });

  return (
    <div className="w-full bg-gradient-to-br from-lime-50 to-green-50 rounded-2xl p-6 border-2 border-lime-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-lime-800 mb-2">
          17.5 梯度向量场：函数的增长方向
        </h3>
        <p className="text-sm text-lime-600">梯度垂直于等高线，指向函数增长最快的方向</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">函数类型</label>
          <div className="grid grid-cols-3 gap-2">
            {(['quadratic', 'saddle', 'exponential'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFunctionType(type)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                  functionType === type
                    ? 'bg-lime-500 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'quadratic' ? 'x²+y²' : type === 'saddle' ? 'x²-y²' : 'x·e^(-x²-y²)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              向量密度：{gridDensity}
            </label>
            <input
              type="range"
              min="8"
              max="20"
              value={gridDensity}
              onChange={(e) => setGridDensity(Number(e.target.value))}
              className="w-full h-2 bg-lime-200 rounded-lg"
            />
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showContour}
                onChange={(e) => setShowContour(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-semibold text-slate-700">显示等高线</span>
            </label>
          </div>
        </div>
      </div>

      {/* 梯度场可视化 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="520" viewBox="0 0 500 520" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="0" y1="250" x2="500" y2="250" stroke="#94a3b8" strokeWidth="1" />
          <line x1="250" y1="0" x2="250" y2="500" stroke="#94a3b8" strokeWidth="1" />

          {/* 等高线（简化版） */}
          {showContour && (
            <g opacity="0.3">
              {contours.map((level, i) => {
                const resolution = 80;
                const step = 8 / resolution;
                const points: string[] = [];
                
                for (let j = 0; j <= resolution; j++) {
                  const x = -4 + j * step;
                  let foundY = null;
                  
                  for (let k = 0; k <= resolution; k++) {
                    const y = -4 + k * step;
                    const val = getFunction(x, y);
                    
                    if (Math.abs(val - level) < 0.5) {
                      foundY = y;
                      break;
                    }
                  }
                  
                  if (foundY !== null) {
                    const svg = toSVG(x, foundY);
                    points.push(`${svg.x},${svg.y}`);
                  }
                }
                
                if (points.length > 2) {
                  return (
                    <polyline
                      key={i}
                      points={points.join(' ')}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="1"
                    />
                  );
                }
                return null;
              })}
            </g>
          )}

          {/* 梯度向量 */}
          {vectors.map((v, i) => {
            const start = toSVG(v.x, v.y);
            const magnitude = Math.sqrt(v.dx * v.dx + v.dy * v.dy);
            const scale = magnitude > 0 ? Math.min(0.4 / magnitude, 0.8) : 0;
            const end = toSVG(v.x + v.dx * scale, v.y + v.dy * scale);
            
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const angle = Math.atan2(dy, dx);
            const arrowSize = 6;
            
            return (
              <g key={i}>
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#10b981"
                  strokeWidth="2"
                />
                <polygon
                  points={`${end.x},${end.y} ${end.x - arrowSize * Math.cos(angle - Math.PI / 6)},${end.y - arrowSize * Math.sin(angle - Math.PI / 6)} ${end.x - arrowSize * Math.cos(angle + Math.PI / 6)},${end.y - arrowSize * Math.sin(angle + Math.PI / 6)}`}
                  fill="#10b981"
                />
              </g>
            );
          })}

          {/* 坐标轴标签 */}
          {[-4, -2, 0, 2, 4].map((val) => (
            <g key={`label-${val}`}>
              <text x={250 + val * 50} y="270" textAnchor="middle" className="text-xs fill-slate-600">{val}</text>
              <text x="230" y={250 - val * 50 + 4} textAnchor="end" className="text-xs fill-slate-600">{val}</text>
            </g>
          ))}
        </svg>

        {/* 函数公式 */}
        <div className="mt-4 p-4 bg-lime-50 rounded-lg text-center">
          <div className="font-semibold text-lime-900 mb-2">函数与梯度：</div>
          <div className="font-mono text-lg">
            {functionType === 'quadratic' && (
              <>
                <div>f(x, y) = x² + y²</div>
                <div className="text-sm text-lime-700 mt-1">∇f = [2x, 2y]</div>
              </>
            )}
            {functionType === 'saddle' && (
              <>
                <div>f(x, y) = x² - y²</div>
                <div className="text-sm text-lime-700 mt-1">∇f = [2x, -2y]</div>
              </>
            )}
            {functionType === 'exponential' && (
              <>
                <div>f(x, y) = x·e^(-x²-y²)</div>
                <div className="text-sm text-lime-700 mt-1">∇f = [e^(-x²-y²)·(1-2x²), -2xy·e^(-x²-y²)]</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import numpy as np
import matplotlib.pyplot as plt

# 定义函数
def f(x, y):
    ${functionType === 'quadratic' ? 'return x**2 + y**2' : 
      functionType === 'saddle' ? 'return x**2 - y**2' :
      'return x * np.exp(-(x**2 + y**2))'}

# 计算梯度
x = np.linspace(-4, 4, ${gridDensity})
y = np.linspace(-4, 4, ${gridDensity})
X, Y = np.meshgrid(x, y)

# 数值梯度
U, V = np.gradient(f(X, Y))

# 绘制向量场和等高线
fig, ax = plt.subplots(figsize=(10, 10))
${showContour ? 'ax.contour(X, Y, f(X, Y), levels=8, colors=\'gray\', alpha=0.5)' : ''}
ax.quiver(X, Y, U, V, color='green')
ax.set_xlabel('x')
ax.set_ylabel('y')
ax.set_title('Gradient Field')
plt.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-lime-50 border-l-4 border-lime-400 rounded-r-lg p-3">
        <div className="text-sm text-lime-800">
          <strong>💡 梯度向量场的意义：</strong><br/>
          • <strong>梯度方向</strong>：函数增长最快的方向<br/>
          • <strong>梯度大小</strong>：增长速率（箭头长度）<br/>
          • <strong>垂直于等高线</strong>：梯度总是指向等高线法线方向<br/>
          • <strong>优化应用</strong>：梯度下降沿负梯度方向寻找最小值<br/>
          • 调整函数类型和密度，观察不同梯度场的特征
        </div>
      </div>
    </div>
  );
}
