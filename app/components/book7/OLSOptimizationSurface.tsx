'use client';
import React, { useState } from 'react';

export default function OLSOptimizationSurface() {
  const [b1, setB1] = useState(0.5);
  const [b2, setB2] = useState(0.5);
  const [showGradient, setShowGradient] = useState(true);

  // 椭圆抛物面函数 f(b1, b2)
  const calculateF = (b1Val: number, b2Val: number) => {
    // 简化的二次函数形式
    return 2 * b1Val * b1Val + 3 * b2Val * b2Val + b1Val * b2Val - b1Val - 2 * b2Val + 5;
  };

  const currentF = calculateF(b1, b2);
  
  // 梯度计算
  const gradB1 = 4 * b1 + b2 - 1;
  const gradB2 = 6 * b2 + b1 - 2;
  const gradNorm = Math.sqrt(gradB1 * gradB1 + gradB2 * gradB2);

  // 最优解（梯度为0的点）
  const optB1 = 0.23;
  const optB2 = 0.31;
  const minF = calculateF(optB1, optB2);

  // 生成等高线
  const generateContours = () => {
    const levels = [5, 6, 7, 8, 10, 12, 15, 20];
    const contours: Array<{ level: number; points: Array<{ x: number; y: number }> }> = [];
    
    for (let level of levels) {
      const points: Array<{ x: number; y: number }> = [];
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        const radius = Math.sqrt((level - minF) / 2);
        const x = optB1 + radius * Math.cos(angle) * 0.4;
        const y = optB2 + radius * Math.sin(angle) * 0.3;
        points.push({ x, y });
      }
      contours.push({ level, points });
    }
    return contours;
  };

  const contours = generateContours();

  // 坐标转换
  const toSVG = (x: number, y: number) => ({
    x: 50 + x * 400,
    y: 450 - y * 400
  });

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-purple-900 mb-2">OLS优化曲面：f(b) 的几何形状</h3>
        <p className="text-purple-700 text-sm">
          调整系数b₁和b₂，观察目标函数f(b)的变化。梯度下降沿着最陡方向移动到最小值点
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-900 mb-4">等高线图</h4>
          <svg viewBox="0 0 500 500" className="w-full border border-purple-200 rounded bg-gradient-to-br from-purple-50 to-white">
            {/* 坐标轴 */}
            <line x1="50" y1="450" x2="450" y2="450" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="450" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2" />
            
            {/* 轴标签 */}
            <text x="250" y="485" className="text-xs" fill="#64748b" textAnchor="middle">b₁</text>
            <text x="20" y="250" className="text-xs" fill="#64748b" textAnchor="middle">b₂</text>
            
            {/* 刻度 */}
            {[0, 0.25, 0.5, 0.75, 1].map((val, i) => {
              const pos = toSVG(val, 0);
              return (
                <g key={`x-${i}`}>
                  <line x1={pos.x} y1="450" x2={pos.x} y2="455" stroke="#94a3b8" strokeWidth="1" />
                  <text x={pos.x} y="470" className="text-xs" fill="#64748b" textAnchor="middle">{val}</text>
                </g>
              );
            })}
            
            {[0, 0.25, 0.5, 0.75, 1].map((val, i) => {
              const pos = toSVG(0, val);
              return (
                <g key={`y-${i}`}>
                  <line x1="45" y1={pos.y} x2="50" y2={pos.y} stroke="#94a3b8" strokeWidth="1" />
                  <text x="35" y={pos.y + 4} className="text-xs" fill="#64748b" textAnchor="end">{val}</text>
                </g>
              );
            })}

            {/* 等高线 */}
            {contours.map((contour, idx) => {
              const pathData = contour.points
                .map((p, i) => {
                  const svg = toSVG(p.x, p.y);
                  return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                })
                .join(' ') + ' Z';
              
              const color = `hsl(${280 - idx * 10}, 70%, ${85 - idx * 3}%)`;
              return (
                <path
                  key={idx}
                  d={pathData}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  opacity="0.6"
                />
              );
            })}

            {/* 最优点 */}
            <circle
              cx={toSVG(optB1, optB2).x}
              cy={toSVG(optB1, optB2).y}
              r="6"
              fill="#10b981"
              stroke="white"
              strokeWidth="2"
            />
            <text
              x={toSVG(optB1, optB2).x + 15}
              y={toSVG(optB1, optB2).y - 10}
              className="text-xs font-semibold"
              fill="#10b981"
            >
              最优解
            </text>

            {/* 当前点 */}
            <circle
              cx={toSVG(b1, b2).x}
              cy={toSVG(b1, b2).y}
              r="8"
              fill="#f59e0b"
              stroke="white"
              strokeWidth="2"
              className="animate-pulse"
            />

            {/* 梯度向量 */}
            {showGradient && gradNorm > 0.01 && (
              <g>
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill="#ef4444" />
                  </marker>
                </defs>
                <line
                  x1={toSVG(b1, b2).x}
                  y1={toSVG(b1, b2).y}
                  x2={toSVG(b1, b2).x - gradB1 * 30}
                  y2={toSVG(b1, b2).y + gradB2 * 30}
                  stroke="#ef4444"
                  strokeWidth="3"
                  markerEnd="url(#arrowhead)"
                />
                <text
                  x={toSVG(b1, b2).x - gradB1 * 40}
                  y={toSVG(b1, b2).y + gradB2 * 40}
                  className="text-xs font-semibold"
                  fill="#ef4444"
                >
                  -∇f
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h5 className="font-semibold text-purple-900 mb-3">调整系数</h5>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-purple-900">b₁ = {b1.toFixed(2)}</label>
                  <span className="text-xs text-purple-600">梯度: {gradB1.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={b1}
                  onChange={(e) => setB1(parseFloat(e.target.value))}
                  className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-purple-900">b₂ = {b2.toFixed(2)}</label>
                  <span className="text-xs text-purple-600">梯度: {gradB2.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={b2}
                  onChange={(e) => setB2(parseFloat(e.target.value))}
                  className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
            <h5 className="font-semibold text-amber-900 mb-2">目标函数值</h5>
            <div className="text-3xl font-bold text-amber-700 mb-2">
              f(b) = {currentF.toFixed(3)}
            </div>
            <div className="text-sm text-amber-800">
              <div>最小值: {minF.toFixed(3)}</div>
              <div>梯度范数: {gradNorm.toFixed(3)}</div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <h5 className="font-semibold text-green-900 mb-2">最优解</h5>
            <div className="font-mono text-sm text-green-800">
              <div>b₁* = {optB1.toFixed(3)}</div>
              <div>b₂* = {optB2.toFixed(3)}</div>
              <div className="mt-2 text-xs">当∇f(b) = 0时取得最小值</div>
            </div>
          </div>

          <button
            onClick={() => setShowGradient(!showGradient)}
            className={`w-full px-4 py-2 rounded-lg font-semibold transition-all ${
              showGradient
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            {showGradient ? '隐藏梯度向量' : '显示梯度向量'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
          <h5 className="font-semibold text-purple-900 mb-2">二次型</h5>
          <div className="font-mono text-xs bg-purple-50 p-3 rounded">
            f(b) = b<sup>T</sup>X<sup>T</sup>Xb - 2b<sup>T</sup>X<sup>T</sup>y + y<sup>T</sup>y
          </div>
          <p className="text-xs text-purple-700 mt-2">
            包含二次项、一次项和常数项
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
          <h5 className="font-semibold text-purple-900 mb-2">梯度</h5>
          <div className="font-mono text-xs bg-purple-50 p-3 rounded">
            ∇f(b) = 2X<sup>T</sup>Xb - 2X<sup>T</sup>y
          </div>
          <p className="text-xs text-purple-700 mt-2">
            指向函数增长最快的方向
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
          <h5 className="font-semibold text-purple-900 mb-2">黑塞矩阵</h5>
          <div className="font-mono text-xs bg-purple-50 p-3 rounded">
            H = ∇²f(b) = 2X<sup>T</sup>X
          </div>
          <p className="text-xs text-purple-700 mt-2">
            正定矩阵 → 极值点为最小值
          </p>
        </div>
      </div>

      <div className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-500">
        <p className="text-sm text-pink-900">
          <strong>💡 探索提示：</strong>拖动滑块改变b₁和b₂，观察目标函数f(b)和梯度的变化。
          等高线越密集的地方，函数变化越快。梯度向量（红色箭头）始终指向函数下降最快的方向。
        </p>
      </div>
    </div>
  );
}
