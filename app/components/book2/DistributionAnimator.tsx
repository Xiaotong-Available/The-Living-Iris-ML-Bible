'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type DistMode = 'multinomial' | 'gaussian' | 'dirichlet';

const DistributionAnimator = () => {
  const [distMode, setDistMode] = useState<DistMode>('gaussian');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [samples, setSamples] = useState<{ x: number; y: number; z: number }[]>([]);
  const [totalSteps] = useState(100);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 多元高斯参数
  const [mu1, setMu1] = useState(0);
  const [mu2, setMu2] = useState(0);
  const [sigma, setSigma] = useState(1);

  // Dirichlet参数
  const [alpha1, setAlpha1] = useState(2);
  const [alpha2, setAlpha2] = useState(2);
  const [alpha3, setAlpha3] = useState(2);

  // 生成多元高斯样本
  const generateGaussianSample = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    
    return {
      x: mu1 + sigma * z0,
      y: mu2 + sigma * z1,
      z: Math.exp(-0.5 * ((z0 ** 2 + z1 ** 2) / (sigma ** 2))) / (2 * Math.PI * sigma ** 2)
    };
  };

  // 生成Dirichlet样本
  const generateDirichletSample = () => {
    // 使用Gamma分布生成Dirichlet样本
    const gamma1 = Math.pow(Math.random(), 1 / alpha1);
    const gamma2 = Math.pow(Math.random(), 1 / alpha2);
    const gamma3 = Math.pow(Math.random(), 1 / alpha3);
    const sum = gamma1 + gamma2 + gamma3;
    
    return {
      x: gamma1 / sum,
      y: gamma2 / sum,
      z: gamma3 / sum
    };
  };

  // 播放动画
  useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          const next = prev + 1;
          if (next <= totalSteps) {
            // 添加新样本
            const newSample = distMode === 'gaussian' 
              ? generateGaussianSample() 
              : generateDirichletSample();
            setSamples(prev => [...prev, newSample]);
          }
          return next;
        });
      }, 50 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, distMode, speed, totalSteps, mu1, mu2, sigma, alpha1, alpha2, alpha3]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setSamples([]);
  };

  const handlePlay = () => {
    if (currentStep >= totalSteps) {
      handleReset();
    }
    setIsPlaying(true);
  };

  const handleModeChange = (newMode: DistMode) => {
    setDistMode(newMode);
    handleReset();
  };

  // 三维到二维投影（用于Dirichlet的三角形单纯形）
  const toSimplex = (x: number, y: number, z: number) => {
    // 三角形单纯形坐标
    const height = Math.sqrt(3) / 2;
    return {
      x: 100 + (y + z / 2) * 200,
      y: 300 - z * height * 200
    };
  };

  // 高斯投影
  const toGaussian = (x: number, y: number) => {
    return {
      x: 200 + x * 60,
      y: 200 - y * 60
    };
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>📊 概率分布动画器（Distribution Animator）</CardTitle>
        <p className="text-sm text-slate-600">
          观察概率分布的样本逐步生成过程
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 动画可视化区域 */}
          <div className="space-y-4">
            <div className="relative">
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-white">
                {distMode === 'gaussian' && (
                  <>
                    {/* 坐标轴 */}
                    <line x1={200} y1={0} x2={200} y2={400} stroke="#cbd5e1" strokeWidth={1} />
                    <line x1={0} y1={200} x2={400} y2={200} stroke="#cbd5e1" strokeWidth={1} />
                    
                    {/* 样本点 */}
                    {samples.map((sample, i) => {
                      const pos = toGaussian(sample.x, sample.y);
                      const hue = 200 + sample.z * 100;
                      return (
                        <motion.circle
                          key={`gauss-${i}`}
                          cx={pos.x}
                          cy={pos.y}
                          r={3}
                          fill={`hsl(${hue}, 70%, 60%)`}
                          opacity={0.6}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 0.6 }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    
                    <text x={200} y={20} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                      多元高斯分布 (μ₁={mu1}, μ₂={mu2}, σ={sigma})
                    </text>
                  </>
                )}

                {distMode === 'dirichlet' && (
                  <>
                    {/* 单纯形三角形 */}
                    <polygon
                      points="100,300 300,300 200,126.8"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth={2}
                    />
                    
                    {/* 顶点标签 */}
                    <text x={100} y={320} textAnchor="middle" fontSize={12} fill="#ef4444">p₁</text>
                    <text x={300} y={320} textAnchor="middle" fontSize={12} fill="#10b981">p₂</text>
                    <text x={200} y={115} textAnchor="middle" fontSize={12} fill="#3b82f6">p₃</text>
                    
                    {/* 样本点 */}
                    {samples.map((sample, i) => {
                      const pos = toSimplex(sample.x, sample.y, sample.z);
                      return (
                        <motion.circle
                          key={`dirich-${i}`}
                          cx={pos.x}
                          cy={pos.y}
                          r={3}
                          fill="#8b5cf6"
                          opacity={0.5}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 0.5 }}
                          transition={{ duration: 0.3 }}
                        />
                      );
                    })}
                    
                    <text x={200} y={20} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#1e293b">
                      Dirichlet分布 (α₁={alpha1}, α₂={alpha2}, α₃={alpha3})
                    </text>
                  </>
                )}
              </svg>

              {/* 进度指示器 */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-3 py-1 rounded text-sm font-mono">
                {currentStep}/{totalSteps}
              </div>
            </div>

            {/* 控制面板 */}
            <div className="p-4 bg-slate-50 rounded-lg space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={handlePlay}
                  disabled={isPlaying && currentStep < totalSteps}
                  className="flex-1 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
                >
                  {currentStep >= totalSteps ? '🔄 重新开始' : isPlaying ? '⏸ 采样中...' : '▶️ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
                >
                  🔄 重置
                </button>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>速度</span>
                  <span>{speed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 观察要点 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">👀 观察要点</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                {distMode === 'gaussian' && (
                  <>
                    <li>• 样本点聚集在均值(μ₁, μ₂)周围</li>
                    <li>• 标准差σ控制分散程度</li>
                    <li>• 颜色编码概率密度</li>
                  </>
                )}
                {distMode === 'dirichlet' && (
                  <>
                    <li>• 样本点在三角形单纯形内</li>
                    <li>• 满足约束：p₁ + p₂ + p₃ = 1</li>
                    <li>• α参数控制分布集中度</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* 参数和分析 */}
          <div className="space-y-4">
            {/* 分布类型选择 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-300">
              <h4 className="font-bold text-indigo-900 mb-3 text-lg">📈 分布类型</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'gaussian', label: '🔔 多元高斯', desc: '连续分布' },
                  { value: 'dirichlet', label: '🎨 Dirichlet', desc: '单纯形分布' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => handleModeChange(mode.value as DistMode)}
                    disabled={isPlaying}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      distMode === mode.value
                        ? 'bg-indigo-500 text-white shadow-lg'
                        : 'bg-white hover:bg-indigo-50 disabled:opacity-50'
                    }`}
                  >
                    <div className="font-semibold">{mode.label}</div>
                    <div className="text-xs opacity-75 mt-1">{mode.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数控制 */}
            {distMode === 'gaussian' && (
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>均值 μ₁</span>
                    <span className="font-mono">{mu1.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.5"
                    value={mu1}
                    onChange={(e) => setMu1(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>均值 μ₂</span>
                    <span className="font-mono">{mu2.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.5"
                    value={mu2}
                    onChange={(e) => setMu2(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>标准差 σ</span>
                    <span className="font-mono">{sigma.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.25"
                    value={sigma}
                    onChange={(e) => setSigma(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>
              </div>
            )}

            {distMode === 'dirichlet' && (
              <div className="space-y-3">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>参数 α₁</span>
                    <span className="font-mono">{alpha1.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha1}
                    onChange={(e) => setAlpha1(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>参数 α₂</span>
                    <span className="font-mono">{alpha2.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha2}
                    onChange={(e) => setAlpha2(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>

                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>参数 α₃</span>
                    <span className="font-mono">{alpha3.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={alpha3}
                    onChange={(e) => setAlpha3(parseFloat(e.target.value))}
                    disabled={isPlaying}
                    className="w-full"
                  />
                </div>
              </div>
            )}

            {/* 统计信息 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">📊 统计信息</h4>
              <div className="text-sm text-green-800 space-y-1">
                <div className="flex justify-between">
                  <span>样本数:</span>
                  <span className="font-mono">{samples.length}</span>
                </div>
                {samples.length > 0 && distMode === 'gaussian' && (
                  <>
                    <div className="flex justify-between">
                      <span>样本均值 x̄:</span>
                      <span className="font-mono">
                        {(samples.reduce((s, p) => s + p.x, 0) / samples.length).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>样本均值 ȳ:</span>
                      <span className="font-mono">
                        {(samples.reduce((s, p) => s + p.y, 0) / samples.length).toFixed(2)}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* 分布说明 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📚 分布特性</h4>
              <div className="text-sm text-amber-800">
                {distMode === 'gaussian' && (
                  <div className="space-y-1 text-xs">
                    <div><strong>多元高斯分布</strong></div>
                    <div>• 由均值向量μ和协方差矩阵Σ确定</div>
                    <div>• 等高线为椭圆形</div>
                    <div>• 中心极限定理的基础</div>
                  </div>
                )}
                {distMode === 'dirichlet' && (
                  <div className="space-y-1 text-xs">
                    <div><strong>Dirichlet分布</strong></div>
                    <div>• 定义在单纯形上: Σpᵢ = 1</div>
                    <div>• α &gt; 1: 聚集，α &lt; 1: 稀疏</div>
                    <div>• LDA主题模型的先验分布</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-semibold text-slate-800 mb-4 text-lg">🎓 概率分布理论</h4>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🔔</div>
              <div className="font-semibold text-slate-800 mb-1">多元高斯分布</div>
              <div className="text-sm text-slate-600 text-xs">
                概率密度函数呈钟形曲面，由均值向量μ和协方差矩阵Σ完全确定。
                广泛应用于统计推断、机器学习、信号处理等领域。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-slate-800 mb-1">Dirichlet分布</div>
              <div className="text-sm text-slate-600 text-xs">
                单纯形上的分布，是多项分布的共轭先验。
                在贝叶斯统计和主题模型（LDA）中起核心作用。
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-50 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过观察样本逐步生成，理解概率分布的随机性和规律性。
            调整参数观察分布形态变化，建立参数与分布的直觉联系。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch13原文）</div>
          <pre>{`# ===== 示例1：多项式分布可视化 =====
from scipy.stats import multinomial
import numpy as np
import matplotlib.pyplot as plt

def visualize_multinomial(p_array, num=20):
    # 生成网格
    x1_array = np.arange(num + 1)
    x2_array = np.arange(num + 1)
    xx1, xx2 = np.meshgrid(x1_array, x2_array)
    
    # 计算第三维（x1 + x2 + x3 = num）
    xx3 = num - xx1 - xx2
    xx3 = np.where(xx3 >= 0.0, xx3, np.nan)
    
    # 计算PMF
    PMF_ff = multinomial.pmf(
        x=np.array(([xx1.ravel(), xx2.ravel(), xx3.ravel()])).T,
        n=num, p=p_array
    )
    PMF_ff = np.where(PMF_ff > 0.0, PMF_ff, np.nan)
    PMF_ff = np.reshape(PMF_ff, xx1.shape)
    
    # 三维散点图
    fig = plt.figure(figsize=(5, 5))
    ax = plt.axes(projection="3d")
    
    scatter_plot = ax.scatter3D(
        xx1.ravel(), xx2.ravel(), xx3.ravel(),
        s=50, marker='.',
        alpha=1,
        c=PMF_ff.ravel(),
        cmap='RdYlBu_r'
    )
    
    ax.set_proj_type('ortho')
    ax.set_xlabel('$x_1$')
    ax.set_ylabel('$x_2$')
    ax.set_zlabel('$x_3$')
    ax.set_xlim(0, num)
    ax.set_ylim(0, num)
    ax.set_zlim3d(0, num)
    ax.view_init(azim=30, elev=30)
    ax.grid()
    plt.show()

# 示例：均匀概率
p_array = [1/3, 1/3, 1/3]
visualize_multinomial(p_array)

# 示例：不均匀概率
p_array = [0.2, 0.2, 0.6]
visualize_multinomial(p_array)


# ===== 示例2：三维高斯分布概率密度 =====
def Mahal_d(Mu, Sigma, x):
    # 计算马哈距离
    x_demeaned = x - Mu  # 中心化
    inv_covmat = np.linalg.inv(Sigma)  # 协方差矩阵求逆
    mahal_sq = x_demeaned @ inv_covmat @ x_demeaned.T
    mahal_sq = np.diag(mahal_sq)  # 对角线元素
    mahal_d = np.sqrt(mahal_sq)  # 开平方
    return mahal_d

def Mahal_d_2_pdf(d, Sigma):
    # 将马氏距离转化为概率密度
    scale_1 = np.sqrt(np.linalg.det(Sigma))
    scale_2 = (2*np.pi)**(3/2)
    gaussian = np.exp(-d**2/2)
    pdf = gaussian/scale_1/scale_2
    return pdf

# 生成三维网格
x1 = np.linspace(-2, 2, 31)
x2 = np.linspace(-2, 2, 31)
x3 = np.linspace(-2, 2, 31)
xxx1, xxx2, xxx3 = np.meshgrid(x1, x2, x3)

# 定义参数
Mu = np.array([[0, 0, 0]])
Sigma = np.array([[1, 0.6, -0.4],
                  [0.6, 1.5, 1],
                  [-0.4, 1, 2]])

x_array = np.vstack([xxx1.ravel(), xxx2.ravel(), xxx3.ravel()]).T

# 计算马氏距离和概率密度
d_array = Mahal_d(Mu, Sigma, x_array)
d_array = d_array.reshape(xxx1.shape)
pdf_zz = Mahal_d_2_pdf(d_array, Sigma)

# 可视化切片（沿x3轴）
fig = plt.figure(figsize=(6, 6))
ax = fig.add_subplot(projection='3d')

x3_slice_idx = 15  # 选择x3 = 0的切片
ax.scatter(xxx1[:, :, x3_slice_idx].ravel(),
          xxx2[:, :, x3_slice_idx].ravel(),
          xxx3[:, :, x3_slice_idx].ravel(),
          c=pdf_zz[:, :, x3_slice_idx].ravel(),
          cmap='turbo', s=4)

ax.view_init(azim=-120, elev=30)
ax.set_proj_type('ortho')
ax.set_xlabel('$x_1$')
ax.set_ylabel('$x_2$')
ax.set_zlabel('$x_3$')
plt.show()


# 💡 关键学习点：
# 1. multinomial.pmf()：计算多项式分布概率
# 2. x1 + x2 + x3 = n：多项式分布约束
# 3. 马哈距离：考虑协方差的距离度量
# 4. 三维散点图：c参数映射颜色
# 5. 切片可视化：观察高维分布的局部结构`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default DistributionAnimator;
