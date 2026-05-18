'use client';

import React, { useState, useMemo } from 'react';

type MatrixType = 'positive-definite' | 'indefinite' | 'semi-positive';
type ViewMode = 'sphere-to-plane' | 'plane-heatmap' | 'plane-contour';

export default function SphereUnfoldingDemo() {
  const [matrixType, setMatrixType] = useState<MatrixType>('indefinite');
  const [viewMode, setViewMode] = useState<ViewMode>('plane-heatmap');

  const Q = useMemo(() => {
    switch (matrixType) {
      case 'positive-definite':
        return [[1, 0, 0], [0, 2, 0], [0, 0, 3]];
      case 'semi-positive':
        return [[1, 0, 0], [0, 0, 0], [0, 0, 3]];
      case 'indefinite':
      default:
        return [[1, 0, 0], [0, 2, 0], [0, 0, -1]];
    }
  }, [matrixType]);

  // 生成球面网格数据
  const sphereData = useMemo(() => {
    const thetaSteps = 40;
    const phiSteps = 80;
    const data: Array<{ theta: number; phi: number; value: number; thetaDeg: number; phiDeg: number }> = [];

    for (let i = 0; i <= thetaSteps; i++) {
      for (let j = 0; j <= phiSteps; j++) {
        const theta = (Math.PI * i) / thetaSteps;
        const phi = (2 * Math.PI * j) / phiSteps;
        
        const x = Math.sin(theta) * Math.cos(phi);
        const y = Math.sin(theta) * Math.sin(phi);
        const z = Math.cos(theta);
        
        // 计算瑞利商 x^T Q x
        const value = x * (Q[0][0] * x + Q[0][1] * y + Q[0][2] * z) +
                     y * (Q[1][0] * x + Q[1][1] * y + Q[1][2] * z) +
                     z * (Q[2][0] * x + Q[2][1] * y + Q[2][2] * z);
        
        data.push({
          theta,
          phi,
          value,
          thetaDeg: (theta * 180) / Math.PI,
          phiDeg: (phi * 180) / Math.PI
        });
      }
    }
    
    return data;
  }, [Q]);

  const { minValue, maxValue } = useMemo(() => {
    const values = sphereData.map(d => d.value);
    return {
      minValue: Math.min(...values),
      maxValue: Math.max(...values)
    };
  }, [sphereData]);

  // 颜色映射函数（RdYlBu）
  const getColor = (value: number): string => {
    const t = (value - minValue) / (maxValue - minValue);
    
    if (t < 0.25) {
      const s = t / 0.25;
      return `rgb(${Math.round(69 + (49 - 69) * s)}, ${Math.round(117 + (130 - 117) * s)}, ${Math.round(180 + (189 - 180) * s)})`;
    } else if (t < 0.5) {
      const s = (t - 0.25) / 0.25;
      return `rgb(${Math.round(49 + (171 - 49) * s)}, ${Math.round(130 + (221 - 130) * s)}, ${Math.round(189 + (164 - 189) * s)})`;
    } else if (t < 0.75) {
      const s = (t - 0.5) / 0.25;
      return `rgb(${Math.round(171 + (254 - 171) * s)}, ${Math.round(221 + (224 - 221) * s)}, ${Math.round(164 + (144 - 164) * s)})`;
    } else {
      const s = (t - 0.75) / 0.25;
      return `rgb(${Math.round(254 + (215 - 254) * s)}, ${Math.round(224 + (48 - 224) * s)}, ${Math.round(144 + (39 - 144) * s)})`;
    }
  };

  // 计算等高线级别
  const contourLevels = useMemo(() => {
    const levels: number[] = [];
    const numLevels = 12;
    for (let i = 0; i <= numLevels; i++) {
      levels.push(minValue + (maxValue - minValue) * i / numLevels);
    }
    return levels;
  }, [minValue, maxValue]);

  return (
    <div className="w-full bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-teal-800 mb-2">
          29.5 平面上看三元瑞利商（球面展开）
        </h3>
        <p className="text-sm text-teal-600">将球面x₁²+x₂²+x₃²=1展开到(θ,φ)矩形平面</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">矩阵类型</label>
          <div className="space-y-2">
            {[
              { key: 'positive-definite', label: '正定矩阵 Q₁', desc: 'diag(1,2,3)' },
              { key: 'semi-positive', label: '半正定矩阵 Q₂', desc: 'diag(1,0,3)' },
              { key: 'indefinite', label: '不定矩阵 Q₆', desc: 'diag(1,2,-1)' },
            ].map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setMatrixType(key as MatrixType)}
                className={`w-full px-3 py-2 rounded-lg font-semibold text-sm transition-all text-left ${
                  matrixType === key
                    ? 'bg-teal-500 text-white shadow-lg'
                    : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                }`}
              >
                <div>{label}</div>
                <div className="text-xs opacity-75">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-3">可视化模式</label>
          <div className="space-y-2">
            {[
              { key: 'sphere-to-plane', label: '球面→平面映射', desc: '展示展开过程' },
              { key: 'plane-heatmap', label: '平面热力图', desc: 'θ-φ网格着色' },
              { key: 'plane-contour', label: '平面等高线', desc: '等值线分布' },
            ].map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setViewMode(key as ViewMode)}
                className={`w-full px-3 py-2 rounded-lg font-semibold text-sm transition-all text-left ${
                  viewMode === key
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200'
                }`}
              >
                <div>{label}</div>
                <div className="text-xs opacity-75">{desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 mb-6">
        <div className="flex justify-center">
          <svg width="700" height="400" viewBox="0 0 700 400" className="border-2 border-teal-200 rounded-lg">
            {viewMode === 'sphere-to-plane' && (
              <g>
                {/* 左侧：球面示意 */}
                <circle cx="120" cy="200" r="80" fill="none" stroke="#0891b2" strokeWidth="2" />
                <line x1="120" y1="120" x2="120" y2="280" stroke="#0891b2" strokeWidth="1" />
                <line x1="40" y1="200" x2="200" y2="200" stroke="#0891b2" strokeWidth="1" />
                <ellipse cx="120" cy="200" rx="80" ry="30" fill="none" stroke="#0891b2" strokeWidth="1" strokeDasharray="4" />
                <text x="120" y="100" textAnchor="middle" className="text-xs fill-teal-700">球面</text>
                
                {/* 箭头 */}
                <path d="M 220 200 L 280 200" stroke="#0891b2" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <text x="250" y="190" textAnchor="middle" className="text-xs fill-teal-700">展开</text>
                
                {/* 右侧：平面网格 */}
                <rect x="320" y="100" width="350" height="200" fill="#f0fdfa" stroke="#0891b2" strokeWidth="2" />
                <text x="495" y="90" textAnchor="middle" className="text-xs fill-teal-700">θ-φ平面</text>
                <text x="310" y="205" textAnchor="end" className="text-xs fill-teal-700">θ</text>
                <text x="495" y="320" textAnchor="middle" className="text-xs fill-teal-700">φ</text>
                
                {/* 坐标标注 */}
                <text x="320" y="115" className="text-[10px] fill-teal-600">0°</text>
                <text x="320" y="305" className="text-[10px] fill-teal-600">180°</text>
                <text x="315" y="205" className="text-[10px] fill-teal-600">90°</text>
                <text x="320" y="325" className="text-[10px] fill-teal-600">0°</text>
                <text x="405" y="325" className="text-[10px] fill-teal-600">90°</text>
                <text x="495" y="325" className="text-[10px] fill-teal-600">180°</text>
                <text x="580" y="325" className="text-[10px] fill-teal-600">270°</text>
                <text x="665" y="325" className="text-[10px] fill-teal-600">360°</text>

                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="#0891b2" />
                  </marker>
                </defs>
              </g>
            )}

            {viewMode === 'plane-heatmap' && (
              <g>
                {/* 绘制热力图 */}
                {sphereData.map((d, idx) => {
                  const x = 350 * d.phi / (2 * Math.PI);
                  const y = 200 * d.theta / Math.PI;
                  const color = getColor(d.value);
                  
                  return (
                    <rect
                      key={idx}
                      x={x}
                      y={y + 100}
                      width={350 / 80}
                      height={200 / 40}
                      fill={color}
                      stroke="none"
                    />
                  );
                })}
                
                {/* 坐标轴 */}
                <text x="175" y="90" textAnchor="middle" className="text-sm fill-teal-800 font-bold">θ-φ平面热力图</text>
                <text x="10" y="205" className="text-xs fill-teal-700">θ</text>
                <text x="175" y="320" className="text-xs fill-teal-700">φ</text>
                
                {/* 刻度 */}
                <text x="5" y="115" className="text-[10px] fill-teal-600">0°</text>
                <text x="5" y="205" className="text-[10px] fill-teal-600">90°</text>
                <text x="5" y="305" className="text-[10px] fill-teal-600">180°</text>
                <text x="10" y="325" className="text-[10px] fill-teal-600">0°</text>
                <text x="95" y="325" className="text-[10px] fill-teal-600">90°</text>
                <text x="175" y="325" className="text-[10px] fill-teal-600">180°</text>
                <text x="260" y="325" className="text-[10px] fill-teal-600">270°</text>
                <text x="340" y="325" className="text-[10px] fill-teal-600">360°</text>

                {/* 色标 */}
                <g transform="translate(400, 120)">
                  <text x="0" y="-10" className="text-xs fill-teal-800 font-semibold">瑞利商值</text>
                  <defs>
                    <linearGradient id="colorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgb(215,48,39)" />
                      <stop offset="33%" stopColor="rgb(254,224,144)" />
                      <stop offset="67%" stopColor="rgb(171,221,164)" />
                      <stop offset="100%" stopColor="rgb(69,117,180)" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="30" height="160" fill="url(#colorGradient)" stroke="#0891b2" strokeWidth="1" />
                  <text x="35" y="10" className="text-[10px] fill-teal-700">{maxValue.toFixed(2)}</text>
                  <text x="35" y="85" className="text-[10px] fill-teal-700">{((maxValue + minValue) / 2).toFixed(2)}</text>
                  <text x="35" y="165" className="text-[10px] fill-teal-700">{minValue.toFixed(2)}</text>
                </g>
              </g>
            )}

            {viewMode === 'plane-contour' && (
              <g>
                {/* 绘制填充背景 */}
                {sphereData.map((d, idx) => {
                  const x = 350 * d.phi / (2 * Math.PI);
                  const y = 200 * d.theta / Math.PI;
                  const color = getColor(d.value);
                  
                  return (
                    <rect
                      key={idx}
                      x={x}
                      y={y + 100}
                      width={350 / 80}
                      height={200 / 40}
                      fill={color}
                      fillOpacity="0.3"
                      stroke="none"
                    />
                  );
                })}
                
                {/* 绘制等高线（简化版） */}
                {contourLevels.map((level, idx) => {
                  const color = getColor(level);
                  const points = sphereData.filter(d => Math.abs(d.value - level) < (maxValue - minValue) / 24);
                  
                  return points.map((d, i) => (
                    <circle
                      key={`${idx}-${i}`}
                      cx={350 * d.phi / (2 * Math.PI)}
                      cy={200 * d.theta / Math.PI + 100}
                      r="1.5"
                      fill={color}
                      opacity="0.8"
                    />
                  ));
                })}
                
                {/* 坐标轴 */}
                <text x="175" y="90" textAnchor="middle" className="text-sm fill-teal-800 font-bold">θ-φ平面等高线</text>
                <text x="10" y="205" className="text-xs fill-teal-700">θ</text>
                <text x="175" y="320" className="text-xs fill-teal-700">φ</text>
              </g>
            )}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-teal-800 mb-2">🗺️ 球面展开原理</h4>
          <p className="text-xs text-teal-700">
            球坐标(θ,φ)自然映射到矩形：<br/>
            • 横轴φ: 方位角 [0, 2π] → [0°, 360°]<br/>
            • 纵轴θ: 极角 [0, π] → [0°, 180°]<br/>
            • 类似地图的圆柱形投影
          </p>
        </div>
        
        <div className="bg-white rounded-lg p-4">
          <h4 className="text-sm font-bold text-teal-800 mb-2">📊 可视化优势</h4>
          <p className="text-xs text-teal-700">
            • 平面展示便于识别周期性模式<br/>
            • 等高线清晰显示极值位置<br/>
            • 可以精确测量角度关系<br/>
            • 补充3D球面的信息
          </p>
        </div>
      </div>

      <div className="mt-4 bg-teal-600 text-white rounded-lg p-4">
        <div className="text-xs font-mono">
          <div><strong>Python核心代码：</strong></div>
          <pre className="mt-2 text-green-300">{`# 球面网格
theta = np.linspace(0, np.pi, 101)
phi = np.linspace(0, 2*np.pi, 101)
Theta, Phi = np.meshgrid(theta, phi)

# 计算瑞利商
X = np.sin(Theta) * np.cos(Phi)
Y = np.sin(Theta) * np.sin(Phi)
Z = np.cos(Theta)
R = X*(Q[0,0]*X + Q[0,1]*Y + Q[0,2]*Z) + ...

# 平面展开图
plt.pcolormesh(Phi, Theta, R, cmap='RdYlBu_r')
plt.contour(Phi, Theta, R, levels=12, colors='white')`}</pre>
        </div>
      </div>
    </div>
  );
}
