'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const GaussianDistribution3DAnimator: React.FC = () => {
  const [parameterType, setParameterType] = useState<'mu' | 'sigma'>('mu');
  const [muValue, setMuValue] = useState(0);
  const [sigmaValue, setSigmaValue] = useState(1);
  const [elevation, setElevation] = useState(15);
  const [azimuth, setAzimuth] = useState(-145);
  const [showAllCurves, setShowAllCurves] = useState(true);

  const gaussian1D = (x: number, mu: number, sigma: number) => {
    const z = (x - mu) / sigma;
    const factor = 1 / (sigma * Math.sqrt(2 * Math.PI));
    return factor * Math.exp(-z * z / 2);
  };

  const generateGaussianData = () => {
    const xArray = Array.from({ length: 121 }, (_, i) => -8 + i * 16 / 120);
    
    if (parameterType === 'mu') {
      const muArray = Array.from({ length: 9 }, (_, i) => -4 + i);
      return muArray.map((mu, idx) => ({
        mu,
        sigma: 1,
        points: xArray.map(x => ({
          x,
          y: mu,
          z: gaussian1D(x, mu, 1)
        })),
        color: `hsl(${idx * 360 / 9}, 70%, 50%)`
      }));
    } else {
      const sigmaArray = Array.from({ length: 9 }, (_, i) => 1 + i * 4 / 8);
      return sigmaArray.map((sigma, idx) => ({
        mu: 0,
        sigma,
        points: xArray.map(x => ({
          x,
          y: sigma,
          z: gaussian1D(x, 0, sigma)
        })),
        color: `hsl(${idx * 360 / 9}, 70%, 50%)`
      }));
    }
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

  const allCurves = generateGaussianData();
  const currentCurve = parameterType === 'mu' 
    ? allCurves.find(c => c.mu === muValue)
    : allCurves.find(c => Math.abs(c.sigma - sigmaValue) < 0.1);

  return (
    <Card className="w-full shadow-xl border-2 border-sky-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-sky-900 mb-2">
            📊 一元高斯分布参数动画器
          </h3>
          <p className="text-sky-700 text-sm">
            观察正态分布随μ和σ变化的三维展示 · 参数对概率密度曲线的影响
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-200 -150 400 300">
                {/* 坐标轴 */}
                <line x1="-180" y1="0" x2="180" y2="0" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                <line x1="0" y1="-130" x2="0" y2="130" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                
                {/* 坐标轴标签 */}
                <text x="180" y="15" fontSize="12" fill="#64748b">x</text>
                <text x="10" y="-115" fontSize="12" fill="#64748b">
                  {parameterType === 'mu' ? 'μ' : 'σ'}
                </text>
                <text x="-190" y="0" fontSize="12" fill="#64748b">f(x)</text>
                
                {/* 绘制所有曲线或单条曲线 */}
                {(showAllCurves ? allCurves : currentCurve ? [currentCurve] : []).map((curve, curveIdx) => (
                  <g key={curveIdx}>
                    <path
                      d={curve.points.map((point, i) => {
                        const proj = project3DTo2D(point.x, point.y, point.z);
                        const x = proj.x * 20;
                        const y = -proj.y * 200;
                        return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke={curve.color}
                      strokeWidth={showAllCurves ? "1.5" : "3"}
                      opacity={showAllCurves ? "0.7" : "1"}
                    />
                    
                    {/* 标注当前曲线的参数值 */}
                    {!showAllCurves && (
                      <text
                        x="150"
                        y="-100 + curveIdx * 20"
                        fontSize="14"
                        fill={curve.color}
                        fontWeight="bold"
                      >
                        {parameterType === 'mu' 
                          ? `μ = ${curve.mu}` 
                          : `σ = ${curve.sigma.toFixed(1)}`
                        }
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            </div>

            {/* 显示模式切换 */}
            <div className="mt-4">
              <button
                onClick={() => setShowAllCurves(!showAllCurves)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showAllCurves ? 'bg-sky-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showAllCurves ? '✓ 显示所有曲线' : '○ 显示单条曲线'}
              </button>
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* 参数类型 */}
            <div className="p-4 bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl border-2 border-sky-300">
              <h4 className="font-bold text-sky-900 mb-3">📐 变化参数</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'mu', label: '均值 μ', desc: '分布中心位置' },
                  { value: 'sigma', label: '标准差 σ', desc: '分布宽度' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => setParameterType(type.value as 'mu' | 'sigma')}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      parameterType === type.value
                        ? 'bg-sky-500 text-white shadow-lg'
                        : 'bg-white hover:bg-sky-50'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数滑块 */}
            {parameterType === 'mu' ? (
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>均值 μ</span>
                  <span className="font-mono">{muValue}</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={muValue}
                  onChange={(e) => setMuValue(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-blue-700 mt-1">
                  控制分布的中心位置
                </div>
              </div>
            ) : (
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>标准差 σ</span>
                  <span className="font-mono">{sigmaValue.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.5"
                  value={sigmaValue}
                  onChange={(e) => setSigmaValue(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-blue-700 mt-1">
                  控制分布的宽度（离散程度）
                </div>
              </div>
            )}

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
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

              <div className="p-3 bg-purple-50 rounded-lg">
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

            {/* 高斯公式 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 高斯公式</h4>
              <div className="text-xs text-amber-800 space-y-2 bg-white p-3 rounded font-mono">
                <div>f(x) = (1/(σ√(2π))) × exp(-(x-μ)²/(2σ²))</div>
                <div className="font-sans mt-2 space-y-1">
                  <div>• <strong>μ</strong>：均值（峰值位置）</div>
                  <div>• <strong>σ</strong>：标准差（宽度）</div>
                </div>
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">💡 观察要点</h4>
              <ul className="text-xs text-green-800 space-y-1">
                {parameterType === 'mu' ? (
                  <>
                    <li>• μ增大：曲线向右平移</li>
                    <li>• μ减小：曲线向左平移</li>
                    <li>• 曲线形状保持不变</li>
                    <li>• 峰值高度保持不变</li>
                  </>
                ) : (
                  <>
                    <li>• σ增大：曲线变宽变矮</li>
                    <li>• σ减小：曲线变窄变高</li>
                    <li>• 峰值位置保持在μ=0</li>
                    <li>• 曲线下面积始终为1</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`# 一元高斯分布概率密度函数
def gaussian_1D(x_array, mu, sigma):
    z = (x_array - mu) / sigma
    factor = 1 / sigma / np.sqrt(2 * np.pi)
    PDF_array = factor * np.exp(-z**2 / 2)
    return PDF_array

# 创建数据
x_array = np.linspace(-8, 8, 121)
${parameterType === 'mu' 
  ? 'mu_array = np.arange(-4, 5)  # 均值变化\nsigma = 1' 
  : 'sigma_array = np.linspace(1, 5, 9)  # 标准差变化\nmu = 0'
}

# 绘制三维曲线族
fig, ax = plt.subplots(subplot_kw={'projection': '3d'})
colors = cm.rainbow(np.linspace(0, 1, num_lines))

for ${parameterType === 'mu' ? 'mu_idx' : 'sigma_idx'}, color_idx in zip(${parameterType === 'mu' ? 'mu_array' : 'sigma_array'}, colors):
    ax.plot(x_array,
           x_array*0 + ${parameterType === 'mu' ? 'mu_idx' : 'sigma_idx'},
           gaussian_1D(x_array, ${parameterType === 'mu' ? 'mu_idx, 1' : '0, sigma_idx'}),
           color=color_idx)

ax.view_init(azim=${azimuth}, elev=${elevation})
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default GaussianDistribution3DAnimator;
