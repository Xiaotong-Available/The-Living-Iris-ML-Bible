'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const DirichletDistributionVisualizer: React.FC = () => {
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(2);
  const [alpha3, setAlpha3] = useState(2);
  const [showMeshOnly, setShowMeshOnly] = useState(false);
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(30);

  // Gamma function approximation
  const gammaLn = (z: number): number => {
    const coef = [
      76.18009172947146, -86.50532032941677,
      24.01409824083091, -1.231739572450155,
      0.001208650973866179, -0.000005395239384953
    ];
    
    let tmp = z + 5.5;
    tmp -= (z + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    
    for (let i = 0; i < 6; i++) {
      ser += coef[i] / (z + i + 1);
    }
    
    return -tmp + Math.log(2.5066282746310005 * ser / z);
  };

  const gamma = (z: number): number => Math.exp(gammaLn(z));

  // Dirichlet PDF
  const dirichletPDF = (theta1: number, theta2: number, theta3: number): number => {
    if (theta1 <= 0 || theta2 <= 0 || theta3 <= 0) return 0;
    if (Math.abs(theta1 + theta2 + theta3 - 1) > 0.01) return 0;
    
    const alphaSum = alpha1 + alpha2 + alpha3;
    const B = (gamma(alpha1) * gamma(alpha2) * gamma(alpha3)) / gamma(alphaSum);
    
    const pdf = (theta1 ** (alpha1 - 1)) * (theta2 ** (alpha2 - 1)) * (theta3 ** (alpha3 - 1)) / B;
    
    return pdf;
  };

  const generateSimplexData = () => {
    const resolution = 50;
    const points: Array<{ theta1: number; theta2: number; theta3: number; pdf: number }> = [];
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution - i; j++) {
        const theta1 = i / resolution;
        const theta2 = j / resolution;
        const theta3 = 1 - theta1 - theta2;
        
        if (theta3 >= 0.005 && theta3 <= 1) {
          const pdf = dirichletPDF(theta1, theta2, theta3);
          points.push({ theta1, theta2, theta3, pdf });
        }
      }
    }
    
    return points;
  };

  const project3DTo2D = (x: number, y: number, z: number) => {
    const azimRad = (azimuth * Math.PI) / 180;
    const elevRad = (elevation * Math.PI) / 180;
    
    const cosAz = Math.cos(azimRad);
    const sinAz = Math.sin(azimRad);
    const cosEl = Math.cos(elevRad);
    const sinEl = Math.sin(elevRad);
    
    const x2 = -sinAz * x + cosAz * y;
    const y2 = -cosAz * sinEl * x - sinAz * sinEl * y + cosEl * z;
    
    return { x: x2, y: y2 };
  };

  const simplexData = generateSimplexData();
  const maxPDF = Math.max(...simplexData.map(p => p.pdf));

  return (
    <Card className="w-full shadow-xl border-2 border-fuchsia-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-fuchsia-900 mb-2">
            🔺 Dirichlet分布可视化器
          </h3>
          <p className="text-fuchsia-700 text-sm">
            在单纯形上展示Dirichlet概率密度 · 调整α参数观察分布变化
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-200 -150 400 300">
                {/* 绘制单纯形三角形边界 */}
                {(() => {
                  const corner1 = project3DTo2D(0, 0, 1);
                  const corner2 = project3DTo2D(1, 0, 0);
                  const corner3 = project3DTo2D(0, 1, 0);
                  
                  return (
                    <path
                      d={`M ${corner1.x * 150} ${-corner1.y * 150} L ${corner2.x * 150} ${-corner2.y * 150} L ${corner3.x * 150} ${-corner3.y * 150} Z`}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2"
                    />
                  );
                })()}
                
                {/* 绘制Dirichlet分布 */}
                {simplexData.map((point, idx) => {
                  const proj = project3DTo2D(point.theta1, point.theta2, point.theta3);
                  const intensity = point.pdf / maxPDF;
                  const color = showMeshOnly 
                    ? `rgba(139, 92, 246, 0.3)`
                    : `hsl(${280 - intensity * 60}, 70%, ${50 + intensity * 20}%)`;
                  
                  return (
                    <circle
                      key={idx}
                      cx={proj.x * 150}
                      cy={-proj.y * 150}
                      r={showMeshOnly ? "1" : "2"}
                      fill={color}
                      opacity={showMeshOnly ? "0.5" : "0.8"}
                    />
                  );
                })}
                
                {/* 坐标轴标签 */}
                <text x="0" y="-140" fontSize="14" fill="#64748b" fontWeight="bold" textAnchor="middle">
                  θ₃
                </text>
                <text x="150" y="0" fontSize="14" fill="#64748b" fontWeight="bold">
                  θ₁
                </text>
                <text x="-150" y="0" fontSize="14" fill="#64748b" fontWeight="bold" textAnchor="end">
                  θ₂
                </text>
              </svg>
              
              <div className="mt-3 text-center text-xs text-slate-600">
                约束条件: θ₁ + θ₂ + θ₃ = 1, θᵢ ≥ 0
              </div>
            </div>

            {/* 显示模式切换 */}
            <div className="mt-4">
              <button
                onClick={() => setShowMeshOnly(!showMeshOnly)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showMeshOnly ? 'bg-slate-200 hover:bg-slate-300' : 'bg-fuchsia-500 text-white'
                }`}
              >
                {showMeshOnly ? '○ 仅显示网格' : '✓ 显示概率密度'}
              </button>
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* Alpha参数 */}
            <div className="p-4 bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-xl border-2 border-fuchsia-300">
              <h4 className="font-bold text-fuchsia-900 mb-3">🎛️ Alpha参数</h4>
              
              <div className="space-y-3">
                <div className="p-2 bg-red-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>α₁</span>
                    <span className="font-mono">{alpha1}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha1}
                    onChange={(e) => setAlpha1(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="p-2 bg-green-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>α₂</span>
                    <span className="font-mono">{alpha2}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha2}
                    onChange={(e) => setAlpha2(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="p-2 bg-blue-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>α₃</span>
                    <span className="font-mono">{alpha3}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha3}
                    onChange={(e) => setAlpha3(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* 预设配置 */}
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🎯 预设配置</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: '均匀', values: [2, 2, 2] },
                  { label: '偏向θ₁', values: [4, 1, 1] },
                  { label: '偏向θ₂', values: [1, 4, 1] },
                  { label: '偏向θ₃', values: [1, 1, 4] }
                ].map(preset => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      setAlpha1(preset.values[0]);
                      setAlpha2(preset.values[1]);
                      setAlpha3(preset.values[2]);
                    }}
                    className="px-2 py-1 bg-white hover:bg-purple-100 rounded text-xs font-semibold transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>仰角</span>
                  <span className="font-mono">{elevation}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={elevation}
                  onChange={(e) => setElevation(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-indigo-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>方位角</span>
                  <span className="font-mono">{azimuth}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="15"
                  value={azimuth}
                  onChange={(e) => setAzimuth(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Dirichlet公式 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 Dirichlet公式</h4>
              <div className="text-xs text-amber-800 space-y-2 bg-white p-3 rounded font-mono">
                <div>f(θ₁,θ₂,θ₃) = </div>
                <div className="ml-2">[Γ(Σαᵢ) / ∏Γ(αᵢ)]</div>
                <div className="ml-2">× ∏θᵢ^(αᵢ-1)</div>
                <div className="mt-2 font-sans">
                  约束: Σθᵢ = 1, θᵢ ≥ 0
                </div>
              </div>
            </div>

            {/* 参数影响 */}
            <div className="p-4 bg-cyan-50 rounded-lg">
              <h4 className="font-semibold text-cyan-900 mb-2">💡 参数影响</h4>
              <ul className="text-xs text-cyan-800 space-y-1">
                <li>• α = (1,1,1)：均匀分布</li>
                <li>• α &gt; 1：集中在中心</li>
                <li>• α &lt; 1：集中在边角</li>
                <li>• 某个α大：偏向对应θ</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`from scipy.stats import dirichlet
import numpy as np
import matplotlib.pyplot as plt

# Alpha参数
alpha_array = [${alpha1}, ${alpha2}, ${alpha3}]

# 生成单纯形网格
theta_1_array = np.linspace(0, 1, 401)
theta_2_array = np.linspace(0, 1, 401)
tt1, tt2 = np.meshgrid(theta_1_array, theta_2_array)
tt3 = 1 - tt1 - tt2  # 约束条件

# 计算PDF
PDF_array = []
for t_1_idx, t_2_idx in zip(tt1.ravel(), tt2.ravel()):
    t_3_idx = 1 - t_1_idx - t_2_idx
    if t_3_idx < 0.005:
        PDF_idx = np.nan
    else:
        PDF_idx = dirichlet.pdf([t_1_idx, t_2_idx, t_3_idx], alpha_array)
    PDF_array.append(PDF_idx)

PDF_FF = np.reshape(PDF_array, tt1.shape)

# 绘制三维单纯形
fig, ax = plt.subplots(subplot_kw={'projection': '3d'})
norm_plt = plt.Normalize(np.nanmin(PDF_FF), np.nanmax(PDF_FF))
colors = cm.RdYlBu_r(norm_plt(PDF_FF))

surf = ax.plot_surface(tt1, tt2, tt3,
                       facecolors=colors,
                       cstride=10, rstride=10)

${showMeshOnly ? 'surf.set_facecolor((0, 0, 0, 0))  # 仅显示网格' : '# 显示概率密度颜色'}

ax.view_init(azim=${azimuth}, elev=${elevation})
ax.set_proj_type('ortho')
plt.show()

# 💡 应用：
# - LDA主题模型中的先验分布
# - 贝叶斯统计中的共轭先验
# - 多分类问题的概率建模`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default DirichletDistributionVisualizer;
