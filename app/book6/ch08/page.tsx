'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const BrownianMotionSimulator = dynamic(() => import('@/components/book6/BrownianMotionSimulator'), { ssr: false });
const DriftComparisonExplorer = dynamic(() => import('@/components/book6/DriftComparisonExplorer'), { ssr: false });
const GBMStockSimulator = dynamic(() => import('@/components/book6/GBMStockSimulator'), { ssr: false });
const CorrelatedBrownianExplorer = dynamic(() => import('@/components/book6/CorrelatedBrownianExplorer'), { ssr: false });
const CorrelatedStockSimulator = dynamic(() => import('@/components/book6/CorrelatedStockSimulator'), { ssr: false });

export default function Chapter08() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter 08: 随机过程入门</h1>
          <p className="text-xl text-purple-100 mb-6">
            Fundamentals of Stochastic Processes - 分析和模拟随时间变化的随机现象
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">布朗运动</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">维纳过程</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">漂移</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">几何布朗运动</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">蒙特卡洛模拟</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <section className="mb-16">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 mb-8">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🎲</span>
              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-4">随机过程：时间中的随机性</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  1827年，英国植物学家罗伯特·布朗通过显微镜观察悬浮于水中的花粉，发现微粒呈现出<strong>不规则的运动</strong>。这种现象后来被称作<strong>布朗运动</strong>（Brownian Motion），成为随机过程理论的基石。
                </p>
                <p className="text-slate-700 leading-relaxed">
                  本章将介绍<strong>布朗运动、维纳过程、漂移布朗运动、几何布朗运动</strong>等核心概念，并深入理解如何用<strong>蒙特卡洛模拟</strong>预测未来股价走势。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>🎯</span>
              <span>本章学习目标</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-purple-500 text-xl">1</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">理解布朗运动本质</div>
                  <div className="text-slate-600">粒子随机游走，整体服从正态分布</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-pink-500 text-xl">2</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">掌握漂移概念</div>
                  <div className="text-slate-600">确定性趋势 + 随机波动</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-500 text-xl">3</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">理解几何布朗运动</div>
                  <div className="text-slate-600">股价建模，ln(S)服从正态分布</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-orange-500 text-xl">4</span>
                <div className="text-sm text-slate-700">
                  <div className="font-semibold mb-1">应用蒙特卡洛模拟</div>
                  <div className="text-slate-600">预测未来价格分布</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-700 rounded-xl font-bold text-lg">
              8.1
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">布朗运动与维纳过程</h2>
              <p className="text-slate-500">来自花粉颗粒的无规则运动</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              <strong>布朗运动</strong>是随机过程的经典模型。如果一个过程X(t)满足：(1) 初始值X(0) = 0；(2) 几乎处处连续；(3) 平稳独立增量，则称X(t)为布朗运动。对于t &gt; 0，X(t)是均值为0、方差为σ²t的正态随机变量。
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              特别地，当σ = 1时，称为<strong>标准布朗运动</strong>或<strong>维纳过程</strong>（Wiener Process），记作B(t)。维纳过程得名于美国数学家诺伯特·维纳。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 核心公式</h4>
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="font-semibold text-blue-800 mb-2">布朗运动定义</div>
                <div className="font-mono text-center text-lg mb-2">
                  X(t) - X(s) ~ N(0, σ²(t - s))
                </div>
                <div className="text-xs text-slate-600 text-center">
                  对于0 ≤ s &lt; t，增量服从正态分布
                </div>
              </div>

              <div className="bg-cyan-50 rounded-xl p-4">
                <div className="font-semibold text-cyan-800 mb-2">维纳过程 (σ = 1)</div>
                <div className="font-mono text-center text-lg mb-2">
                  B(t) ~ N(0, t)
                </div>
                <div className="text-xs text-slate-600 text-center">
                  标准差随√t增长：std(B(t)) = √t
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-2">概率密度函数</div>
                <div className="font-mono text-center text-sm mb-2">
                  f<sub>B(t)</sub>(x) = (1/√(2πt)) exp(-x²/(2t))
                </div>
                <div className="text-xs text-slate-600 text-center">
                  随时间t演化，分布不断扩散
                </div>
              </div>
            </div>
          </div>

          <BrownianMotionSimulator />

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span>🔬</span>
                <span>历史背景</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>1827年：</strong>罗伯特·布朗观察花粉微粒运动</div>
                <div>• <strong>1905年：</strong>爱因斯坦理论解释布朗运动</div>
                <div>• <strong>1920年代：</strong>诺伯特·维纳数学建模</div>
                <div>• <strong>应用：</strong>物理、金融、生物、信号处理</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                <span>📊</span>
                <span>关键性质</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>连续性：</strong>路径连续但处处不可微</div>
                <div>• <strong>独立增量：</strong>不相交时间段增量独立</div>
                <div>• <strong>平稳增量：</strong>增量分布只依赖时间间隔</div>
                <div>• <strong>正态分布：</strong>任意时刻服从正态分布</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-cyan-100 text-cyan-700 rounded-xl font-bold text-lg">
              8.2
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">无漂移布朗运动</h2>
              <p className="text-slate-500">从单粒子到多粒子的统计涌现</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              无漂移布朗运动和标准布朗运动的关系为<strong>X(t) = σB(t)</strong>。ΔX为X在小段时间Δt内位置变化：<strong>ΔX = σ√Δt · ε</strong>，其中随机数ε服从标准正态分布N(0, 1)。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">🎲 一维无漂移布朗运动</h4>
            
            <div className="bg-cyan-50 rounded-xl p-6 mb-6">
              <div className="font-semibold text-cyan-800 mb-3 text-center">累加形式</div>
              <div className="font-mono text-center text-lg mb-4">
                X(t<sub>n</sub>) = X(t<sub>n-1</sub>) + εσ√Δt
              </div>
              <div className="font-mono text-center text-sm mb-2">
                = ε<sub>1</sub>σ√Δt + ε<sub>2</sub>σ√Δt + ... + ε<sub>n</sub>σ√Δt
              </div>
              <div className="font-mono text-center text-sm">
                = σ√Δt Σε<sub>i</sub>
              </div>
              <div className="text-xs text-slate-600 text-center mt-3">
                在t<sub>0</sub> = 0时刻，微粒位移X(t<sub>0</sub>) = 0。通过逐步累加，得到完整轨迹。
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <div className="font-semibold text-blue-800 mb-2">关键性质</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• <strong>期望值：</strong>E[X(t)] = 0（无趋势）</div>
                <div>• <strong>方差：</strong>Var[X(t)] = σ²t（随时间线性增长）</div>
                <div>• <strong>标准差：</strong>std[X(t)] = σ√t（随√t增长）</div>
                <div>• <strong>分布：</strong>X(t) ~ N(0, σ²t)</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200 mb-6">
            <div className="flex gap-3">
              <span className="text-cyan-600 text-xl">📊</span>
              <div>
                <div className="font-bold text-cyan-900 mb-2">图7-8说明</div>
                <div className="text-xs text-cyan-800 space-y-1">
                  <div>• <strong>图7：</strong>100个微粒200步无漂移布朗运动轨迹，右侧为t=200时刻位置分布</div>
                  <div>• <strong>特点：</strong>每个微粒路径不同（概率几乎为0相同），但整体服从N(0, σ²t)</div>
                  <div>• <strong>±σ√t和±2σ√t曲线：</strong>标注68-95-99.7法则的理论边界</div>
                  <div>• <strong>图8：</strong>微粒在不同时刻（n=40, 80, 120, 160, 200）位置分布快照</div>
                  <div>• <strong>演化：</strong>分布宽度随√t增长，始终以x=0为中心对称</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-6">
            <h4 className="font-bold text-slate-800 mb-4">🎨 二维无漂移布朗运动</h4>
            
            <div className="bg-purple-50 rounded-xl p-4 mb-4">
              <div className="font-semibold text-purple-800 mb-2">二维平面公式（图9）</div>
              <div className="font-mono text-center text-sm mb-2">
                X(t<sub>n</sub>) = σ√Δt Σε<sub>i</sub>
              </div>
              <div className="font-mono text-center text-sm">
                Y(t<sub>n</sub>) = σ√Δt Σε<sub>j</sub>
              </div>
              <div className="text-xs text-slate-600 text-center mt-2">
                X和Y方向独立，ε<sub>i</sub>和ε<sub>j</sub>都服从N(0, 1)
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4">
                <div className="font-semibold text-cyan-800 mb-2">一维特点</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 沿x轴左右游走</div>
                  <div>• 分布扩散呈带状</div>
                  <div>• 轨迹为曲线</div>
                  <div>• 直观理解容易</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                <div className="font-semibold text-purple-800 mb-2">二维特点</div>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>• 平面内四处游走</div>
                  <div>• 分布扩散呈圆形</div>
                  <div>• 轨迹更"浑浑噩噩"</div>
                  <div>• 更接近实际花粉运动</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div className="flex gap-3">
              <span className="text-green-600 text-xl">💡</span>
              <div>
                <div className="font-bold text-green-900 mb-2">核心洞察</div>
                <div className="text-xs text-green-800 space-y-1">
                  <div>• <strong>单vs多：</strong>单个粒子路径混乱不可预测，多个粒子涌现统计规律</div>
                  <div>• <strong>随机→确定：</strong>随机游走→确定的正态分布</div>
                  <div>• <strong>68-95-99.7：</strong>约68%在±σ√t，95%在±2σ√t，99.7%在±3σ√t</div>
                  <div>• <strong>时间演化：</strong>分布宽度∝√t，扩散速度递减</div>
                  <div>• <strong>Python：</strong>Bk6_Ch8_02.ipynb绘制图7-8，Bk6_Ch8_03.ipynb绘制图9</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg">
              8.3
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">漂移布朗运动</h2>
              <p className="text-slate-500">确定性趋势 + 随机波动</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              前面介绍的无漂移布朗运动只有<strong>随机成分</strong>，没有<strong>确定成分</strong>。如果在零漂移布朗运动基础上引入确定成分，我们得到<strong>漂移布朗运动</strong>（Brownian Motion with Drift）。其中µ为<strong>漂移率</strong>，代表确定的趋势；σB(t)为随机波动，代表不确定性。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 漂移布朗运动公式</h4>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
              <div className="font-mono text-center text-2xl mb-4">
                X(t) = µt + σB(t)
              </div>
              <div className="text-center text-sm text-slate-600 mb-4">
                X(t) ~ N(µt, σ²t)
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-green-700 mb-2">确定项 µt</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>• 线性增长/下降趋势</div>
                    <div>• 可预测的"历史进程"</div>
                    <div>• µ &gt; 0向上，µ &lt; 0向下</div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-cyan-700 mb-2">随机项 σB(t)</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>• 标准差随√t增长</div>
                    <div>• 不可预测的"生活细节"</div>
                    <div>• σ控制波动幅度</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-blue-50 rounded-xl p-4">
              <div className="font-semibold text-blue-800 mb-2">离散化形式（蒙特卡洛模拟）</div>
              <div className="font-mono text-center text-sm mb-2">
                ΔX = µΔt + σ√Δt · ε
              </div>
              <div className="text-xs text-slate-600 text-center">
                其中 ε ~ N(0, 1)，累加得到完整路径
              </div>
            </div>
          </div>

          <DriftComparisonExplorer />

          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200 mt-6">
            <div className="flex gap-3">
              <span className="text-orange-500 text-xl">💡</span>
              <div>
                <div className="font-bold text-orange-800 mb-2">哲学理解</div>
                <div className="text-xs text-orange-700 space-y-1">
                  <div>• <strong>µt：</strong>浩浩汤汤的历史进程，大势所趋</div>
                  <div>• <strong>σB(t)：</strong>时时刻刻的生活细节，琐碎繁杂</div>
                  <div>• <strong>叠加：</strong>人生轨迹 = 时代潮流 + 个人选择</div>
                  <div>• <strong>应用：</strong>股票价格、物体运动、信号+噪音</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl font-bold text-lg">
              8.4
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">具有一定相关性布朗运动</h2>
              <p className="text-slate-500">多资产联动建模</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              上一章介绍了如何产生具有一定相关性的随机数。本节介绍如何据此产生<strong>满足一定相关性的布朗运动</strong>。给定固定时间间隔Δt，<strong>ΔX(t)</strong>为在Δt满足一定相关性布朗运动分步步长构成的矩阵。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 相关性布朗运动公式体系</h4>
            
            <div className="bg-indigo-50 rounded-xl p-6 mb-6">
              <div className="font-semibold text-indigo-800 mb-3 text-center">核心公式</div>
              <div className="font-mono text-center text-lg mb-4">
                ΔX(t) = E(X)Δt + ZR√Δt
              </div>
              <div className="text-xs text-slate-600 text-center mb-3">
                也就是说，X(t) ~ N(E(X)t, Σt)
              </div>
              <div className="text-xs text-slate-600 text-center">
                R是Σ的Cholesky分解的三角矩阵，Z为随机数矩阵，服从N(0, I)
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-purple-50 rounded-xl p-4">
                <div className="font-semibold text-purple-800 mb-2">协方差矩阵Σ</div>
                <div className="font-mono text-xs text-center mb-2">
                  Σ = [σ₁², ρσ₁σ₂]
                </div>
                <div className="font-mono text-xs text-center mb-3">
                  &nbsp;&nbsp;&nbsp;&nbsp;[ρσ₁σ₂, σ₂²]
                </div>
                <div className="text-xs text-slate-600">
                  ρ为相关系数，-1 ≤ ρ ≤ 1
                </div>
              </div>

              <div className="bg-pink-50 rounded-xl p-4">
                <div className="font-semibold text-pink-800 mb-2">Cholesky分解</div>
                <div className="font-mono text-xs text-center mb-2">
                  Σ = LLᵀ = RᵀR
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  • L₁₁ = σ₁
                </div>
                <div className="text-xs text-slate-600">
                  • L₂₁ = ρσ₂
                </div>
                <div className="text-xs text-slate-600">
                  • L₂₂ = σ₂√(1-ρ²)
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200 mb-6">
            <div className="flex gap-3">
              <span className="text-indigo-600 text-xl">📊</span>
              <div>
                <div className="font-bold text-indigo-900 mb-2">图17-20说明</div>
                <div className="text-xs text-indigo-800 space-y-1">
                  <div>• <strong>图16：</strong>矩阵运算过程示意图，E(X)Δt + Z @ R√Δt = ΔX</div>
                  <div>• <strong>图17：</strong>分步步长散点图（ρ=0.8正相关），呈正斜率椭圆分布</div>
                  <div>• <strong>图18：</strong>两条具有正相关的行走轨迹，X₁和X₂同向运动</div>
                  <div>• <strong>图19：</strong>分步步长散点图（ρ=-0.8负相关），呈负斜率椭圆分布</div>
                  <div>• <strong>图20：</strong>两条具有负相关的行走轨迹，X₁和X₂反向运动</div>
                </div>
              </div>
            </div>
          </div>

          <CorrelatedBrownianExplorer />

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h5 className="font-bold text-slate-800 mb-4">🔗 应用场景</h5>
              <div className="space-y-3 text-sm text-slate-700">
                <div>
                  <div className="font-semibold text-blue-700 mb-1">金融市场</div>
                  <div className="text-xs">• 多资产价格联动建模</div>
                  <div className="text-xs">• 股票组合风险评估</div>
                  <div className="text-xs">• 配对交易策略设计</div>
                </div>
                <div>
                  <div className="font-semibold text-green-700 mb-1">风险管理</div>
                  <div className="text-xs">• 组合VaR计算</div>
                  <div className="text-xs">• 相关性风险监控</div>
                  <div className="text-xs">• 压力测试情景模拟</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h5 className="font-bold text-slate-800 mb-4">⚙️ 技术要点</h5>
              <div className="space-y-3 text-sm text-slate-700">
                <div>
                  <div className="font-semibold text-purple-700 mb-1">Cholesky分解</div>
                  <div className="text-xs">• 协方差矩阵必须正定</div>
                  <div className="text-xs">• 矩阵过大时可能不稳定</div>
                  <div className="text-xs">• 替代方案：Benson-Zangari法</div>
                </div>
                <div>
                  <div className="font-semibold text-orange-700 mb-1">Python实现</div>
                  <div className="text-xs">• np.linalg.cholesky(Σ)</div>
                  <div className="text-xs">• Bk6_Ch8_05.ipynb</div>
                  <div className="text-xs">• 矩阵形状：(L × n × n)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300 mt-6">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">💡</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">核心洞察</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>相关≠因果：</strong>正相关不代表一个引起另一个，可能有共同驱动因素</div>
                  <div>• <strong>动态相关性：</strong>实际市场相关性随时间变化（考虑DCC-GARCH）</div>
                  <div>• <strong>分散投资：</strong>负相关或低相关资产可降低组合风险</div>
                  <div>• <strong>极端事件：</strong>危机时相关性趋近1（都下跌），分散效果失效</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-xl font-bold text-lg">
              8.5
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">几何布朗运动</h2>
              <p className="text-slate-500">金融市场的数学模型</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              <strong>几何布朗运动</strong>（Geometric Brownian Motion, GBM）是金融数学中最重要的随机过程模型。与普通布朗运动不同，GBM的关键特性是：<strong>股价S(t)始终为正</strong>，且<strong>ln(S(t))服从正态分布</strong>。这使得GBM成为股票价格建模的理想工具。
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              GBM广泛应用于<strong>Black-Scholes期权定价模型</strong>、<strong>风险价值VaR计算</strong>、<strong>投资组合模拟</strong>等金融领域。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 几何布朗运动公式体系</h4>
            
            <div className="space-y-4">
              <div className="bg-purple-50 rounded-xl p-4">
                <div className="font-semibold text-purple-800 mb-2">随机微分方程（SDE）</div>
                <div className="font-mono text-center text-lg mb-2">
                  dS<sub>t</sub> = µS<sub>t</sub>dt + σS<sub>t</sub>dB<sub>t</sub>
                </div>
                <div className="text-xs text-slate-600 text-center">
                  漂移项和波动项都与当前价格S<sub>t</sub>成正比
                </div>
              </div>

              <div className="bg-pink-50 rounded-xl p-4">
                <div className="font-semibold text-pink-800 mb-2">解析解（伊藤引理）</div>
                <div className="font-mono text-center text-lg mb-2">
                  S(t) = S₀ exp((µ - σ²/2)t + σB(t))
                </div>
                <div className="text-xs text-slate-600 text-center">
                  S(t)始终为正，期望值E[S(t)] = S₀e^(µt)
                </div>
              </div>

              <div className="bg-cyan-50 rounded-xl p-4">
                <div className="font-semibold text-cyan-800 mb-2">对数形式（关键洞察）</div>
                <div className="font-mono text-center text-lg mb-2">
                  ln(S(t)) = ln(S₀) + (µ - σ²/2)t + σB(t)
                </div>
                <div className="text-xs text-slate-600 text-center">
                  ln(S(t))是布朗运动！服从正态分布
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-2">离散化（蒙特卡洛模拟）</div>
                <div className="font-mono text-center text-sm mb-2">
                  ln(S<sub>t+Δt</sub>) - ln(S<sub>t</sub>) = (µ - σ²/2)Δt + σ√Δt · ε
                </div>
                <div className="text-xs text-slate-600 text-center">
                  对数收益率服从正态分布，ε ~ N(0, 1)
                </div>
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
                <h5 className="font-bold text-blue-800 mb-3">参数含义</h5>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>
                    <strong className="text-blue-700">µ (mu)：</strong>年化期望收益率
                    <div className="text-slate-600 ml-2">• 决定长期趋势</div>
                  </div>
                  <div>
                    <strong className="text-cyan-700">σ (sigma)：</strong>年化波动率
                    <div className="text-slate-600 ml-2">• 决定风险/不确定性</div>
                  </div>
                  <div>
                    <strong className="text-green-700">S₀：</strong>初始价格
                    <div className="text-slate-600 ml-2">• 模拟起点</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                <h5 className="font-bold text-purple-800 mb-3">关键性质</h5>
                <div className="text-xs text-slate-700 space-y-1">
                  <div>✓ S(t) &gt; 0（股价不会为负）</div>
                  <div>✓ ln(S(t))服从正态分布</div>
                  <div>✓ 收益率服从正态分布</div>
                  <div>✓ 期望值指数增长</div>
                  <div>✓ 方差随时间增长</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300 mt-6">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">📚</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">Python实现参考</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>Bk6_Ch8_06.ipynb：</strong>几何布朗运动轨迹生成（图21-22）</div>
                  <div>• <strong>关键函数：</strong>np.random.normal(), np.cumsum(), np.exp()</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-pink-100 text-pink-700 rounded-xl font-bold text-lg">
              8.6
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">股价模拟</h2>
              <p className="text-slate-500">从历史数据到未来预测</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              实践中，几何布朗运动常用来<strong>模拟股票股价走势</strong>。如图23所示，长期观察股票股价，可以发现走势，而且<strong>股价不能为负值</strong>。更重要的是，<strong>股价收益率分布可以用高斯分布来描述</strong>。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📊 股价模拟完整流程（图24）</h4>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">📈</span>
                </div>
                <div className="font-bold text-blue-800 text-center mb-2 text-sm">步骤1：历史数据</div>
                <div className="text-xs text-slate-600">
                  • 收集S&P 500价格
                  <br/>• 计算日收益率
                  <br/>• 图25-26
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">🎯</span>
                </div>
                <div className="font-bold text-green-800 text-center mb-2 text-sm">步骤2：参数校准</div>
                <div className="text-xs text-slate-600">
                  • 计算µ<sub>daily</sub>和σ<sub>daily</sub>
                  <br/>• 收益率分布拟合
                  <br/>• 图27
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">🎲</span>
                </div>
                <div className="font-bold text-purple-800 text-center mb-2 text-sm">步骤3：蒙特卡洛</div>
                <div className="text-xs text-slate-600">
                  • 生成100-1000条路径
                  <br/>• 使用校准参数
                  <br/>• 图28左侧
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">📊</span>
                </div>
                <div className="font-bold text-orange-800 text-center mb-2 text-sm">步骤4：未来分布</div>
                <div className="text-xs text-slate-600">
                  • 终点价格分布
                  <br/>• 置信区间
                  <br/>• 图28右侧
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <div className="font-semibold text-blue-800 mb-2">GBM股价模拟公式（再现）</div>
              <div className="font-mono text-center text-sm mb-2">
                dS<sub>t</sub> = µS<sub>t</sub>dt + σS<sub>t</sub>dW<sub>t</sub>
              </div>
              <div className="font-mono text-center text-sm mb-2">
                离散化：S(t+Δt) = S(t) · exp((µ - σ²/2)Δt + σ√Δt · ε)
              </div>
              <div className="text-xs text-slate-600 text-center mt-2">
                其中Δt = 1/252（每个交易日），ε ~ N(0, 1)
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200 mb-6">
            <div className="flex gap-3">
              <span className="text-cyan-600 text-xl">📊</span>
              <div>
                <div className="font-bold text-cyan-900 mb-2">图25-28详细说明</div>
                <div className="text-xs text-cyan-800 space-y-1">
                  <div>• <strong>图25：</strong>S&P 500历史价格水平（Adjusted Closing Price）</div>
                  <div>• <strong>图26：</strong>S&P 500日对数回报率时间序列</div>
                  <div>• <strong>图27：</strong>日对数回报率分布直方图，计算得µ<sub>daily</sub>=0.001，σ<sub>daily</sub>=0.013</div>
                  <div>• <strong>图28：</strong>蒙特卡洛模拟结果（左：多条路径，右：50天后价格分布PDF）</div>
                  <div>• <strong>图29：</strong>二叉树随机路径模拟股价（本书不展开）</div>
                </div>
              </div>
            </div>
          </div>

          <GBMStockSimulator />

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <h5 className="font-bold text-green-800 mb-4">✅ 模型优势</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>理论支撑：</strong>基于Black-Scholes框架</div>
                <div>• <strong>实现简单：</strong>仅需µ和σ两个参数</div>
                <div>• <strong>解析解：</strong>有明确数学形式</div>
                <div>• <strong>正值保证：</strong>股价S(t) &gt; 0</div>
                <div>• <strong>广泛应用：</strong>期权定价、风险管理</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200">
              <h5 className="font-bold text-red-800 mb-4">⚠️ 模型局限（图27黑天鹅）</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>历史≠未来：</strong>参数估计基于历史数据</div>
                <div>• <strong>正态假设：</strong>实际分布有厚尾（黑天鹅）</div>
                <div>• <strong>恒定参数：</strong>µ和σ实际随时间变化</div>
                <div>• <strong>无跳跃：</strong>忽略突发新闻导致的跳跃</div>
                <div>• <strong>独立增量：</strong>忽略自相关和波动率聚集</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300 mt-6">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">📚</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">Python实现参考</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>Bk6_Ch8_07.ipynb：</strong>S&P 500股价模拟完整流程（图25-28）</div>
                  <div>• <strong>数据获取：</strong>yfinance库或pandas_datareader</div>
                  <div>• <strong>参数估计：</strong>np.mean(), np.std()计算日收益率均值和标准差</div>
                  <div>• <strong>模拟：</strong>np.random.randn()生成随机数，np.exp()计算指数</div>
                  <div>• <strong>可视化：</strong>matplotlib绘制路径和分布</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 bg-teal-100 text-teal-700 rounded-xl font-bold text-lg">
              8.7
            </span>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">相关股价模拟</h2>
              <p className="text-slate-500">多资产组合的蒙特卡洛模拟</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none mb-8">
            <p className="text-lg text-slate-600 leading-relaxed">
              当时间戳为列方向时，下式为<strong>几何布朗过程计算对数回报率矩阵X的矩阵运算式</strong>。µ为股价<strong>年化期望收益率行向量</strong>，Σ为<strong>年化方差协方差矩阵</strong>，Z是由随机数发生器产生的服从标准正态分布的线性无关随机数，上三角矩阵R来自<strong>Cholesky分解</strong>Σ得到。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
            <h4 className="font-bold text-slate-800 mb-4">📐 相关股价模拟矩阵公式</h4>
            
            <div className="bg-teal-50 rounded-xl p-6 mb-6">
              <div className="font-semibold text-teal-800 mb-3 text-center">列方向矩阵运算（图30）</div>
              <div className="font-mono text-center text-lg mb-4">
                X = µΔt - (diag(Σ)ᵀ/2)Δt + ZR√Δt
              </div>
              <div className="text-xs text-slate-600 text-center mb-3">
                X(t) ~ N(E(X)t, Σt)，R是Σ的Cholesky分解的三角矩阵
              </div>
              <div className="text-xs text-slate-600 text-center">
                Δt设定为1/252（每个交易日）
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
                <div className="font-semibold text-green-800 mb-2">µ 期望收益率向量</div>
                <div className="text-xs text-slate-600">
                  • 1 × D行向量
                  <br/>• 每只股票的年化收益率
                  <br/>• 从历史数据估计
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                <div className="font-semibold text-purple-800 mb-2">Σ 协方差矩阵</div>
                <div className="text-xs text-slate-600">
                  • D × D对称矩阵
                  <br/>• 对角线：各股票方差
                  <br/>• 非对角：股票间协方差
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4">
                <div className="font-semibold text-cyan-800 mb-2">Z 随机数矩阵</div>
                <div className="text-xs text-slate-600">
                  • n × D矩阵
                  <br/>• 服从N(0, I)
                  <br/>• 线性无关
                </div>
              </div>
            </div>
          </div>

          <CorrelatedStockSimulator />

          <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-6 mt-6">
            <h4 className="font-bold text-slate-800 mb-4">🔄 多路径模拟流程（图30-31）</h4>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">📈</span>
                </div>
                <div className="font-bold text-blue-800 text-center mb-2 text-sm">步骤1：数据准备</div>
                <div className="text-xs text-slate-600">
                  • 收集D只股票价格
                  <br/>• 计算日收益率
                  <br/>• 图32
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">🎯</span>
                </div>
                <div className="font-bold text-purple-800 text-center mb-2 text-sm">步骤2：协方差估计</div>
                <div className="text-xs text-slate-600">
                  • 计算µ向量和Σ矩阵
                  <br/>• 绘制热图
                  <br/>• 图33
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">🔢</span>
                </div>
                <div className="font-bold text-green-800 text-center mb-2 text-sm">步骤3：Cholesky分解</div>
                <div className="text-xs text-slate-600">
                  • Σ = L @ Lᵀ
                  <br/>• 上三角矩阵R
                  <br/>• 图34
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
                <div className="text-center mb-2">
                  <span className="text-3xl">🎲</span>
                </div>
                <div className="font-bold text-orange-800 text-center mb-2 text-sm">步骤4：蒙特卡洛</div>
                <div className="text-xs text-slate-600">
                  • 生成n<sub>paths</sub>条路径
                  <br/>• 矩阵形状n×D×n<sub>paths</sub>
                  <br/>• 图31、35
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
              <div className="font-semibold text-blue-800 mb-2">矩阵维度说明</div>
              <div className="grid md:grid-cols-2 gap-3 text-xs text-slate-700">
                <div>
                  • <strong>n：</strong>时间步数（如252个交易日）
                </div>
                <div>
                  • <strong>D：</strong>股票数量（如9只股票）
                </div>
                <div>
                  • <strong>n<sub>paths</sub>：</strong>蒙特卡洛模拟路径数
                </div>
                <div>
                  • <strong>X矩阵：</strong>n × D × n<sub>paths</sub>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <h5 className="font-bold text-green-800 mb-4">✅ 相关性建模优势</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>真实反映市场：</strong>股票间存在相关性</div>
                <div>• <strong>组合风险评估：</strong>考虑分散化效应</div>
                <div>• <strong>配对交易：</strong>识别相关/反相关资产</div>
                <div>• <strong>风险管理：</strong>更准确的VaR计算</div>
                <div>• <strong>压力测试：</strong>模拟市场联动情景</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200">
              <h5 className="font-bold text-red-800 mb-4">⚠️ 方法局限性</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>Cholesky分解：</strong>大矩阵可能不稳定</div>
                <div>• <strong>正定要求：</strong>协方差矩阵必须正定</div>
                <div>• <strong>恒定相关性：</strong>实际相关性随时间变化</div>
                <div>• <strong>计算复杂度：</strong>O(D³)，D较大时昂贵</div>
                <div>• <strong>替代方案：</strong>Benson-Zangari法避免分解</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300 mb-6">
            <div className="flex gap-3">
              <span className="text-yellow-600 text-xl">📚</span>
              <div>
                <div className="font-bold text-yellow-900 mb-2">Python实现参考</div>
                <div className="text-xs text-yellow-800 space-y-1">
                  <div>• <strong>Bk6_Ch8_08.ipynb：</strong>相关性股价蒙特卡洛模拟完整流程（图30-35）</div>
                  <div>• <strong>数据获取：</strong>yfinance库获取多只股票数据</div>
                  <div>• <strong>协方差计算：</strong>df.cov()计算协方差矩阵</div>
                  <div>• <strong>Cholesky分解：</strong>np.linalg.cholesky(Σ)得到下三角矩阵L</div>
                  <div>• <strong>矩阵运算：</strong>numpy广播和einsum高效计算</div>
                  <div>• <strong>可视化：</strong>seaborn.heatmap()绘制协方差矩阵热图</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 border border-cyan-200">
            <div className="flex gap-3">
              <span className="text-cyan-600 text-xl">💡</span>
              <div>
                <div className="font-bold text-cyan-900 mb-2">核心洞察与应用</div>
                <div className="text-xs text-cyan-800 space-y-1">
                  <div>• <strong>相关性≠因果：</strong>正相关不代表一个引起另一个</div>
                  <div>• <strong>分散投资：</strong>负相关或低相关资产降低组合风险</div>
                  <div>• <strong>极端事件：</strong>危机时相关性趋近1（系统性风险）</div>
                  <div>• <strong>动态相关性：</strong>考虑DCC-GARCH等模型</div>
                  <div>• <strong>应用场景：</strong>投资组合优化、风险对冲、配对交易、压力测试</div>
                  <div>• <strong>实际考虑：</strong>交易成本、流动性、市场冲击、税收等</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 my-12">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <span className="text-slate-400">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border-2 border-blue-300">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span>
              本章核心要点
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <span>🔍</span>
                  布朗运动本质
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>随机游走：</strong>粒子无规则运动</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>统计规律：</strong>整体服从N(0, σ²t)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>标准差：</strong>随√t增长</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span><strong>维纳过程：</strong>σ=1的标准布朗运动</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                  <span>📊</span>
                  漂移vs无漂移
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>无漂移：</strong>X(t) = σB(t)，纯随机</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>有漂移：</strong>X(t) = µt + σB(t)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>确定+随机：</strong>趋势叠加波动</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span><strong>期望值：</strong>E[X(t)] = µt</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span>📈</span>
                  几何布朗运动
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>股价建模：</strong>S(t) &gt; 0始终为正</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>对数正态：</strong>ln(S(t))服从正态分布</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>期望值：</strong>E[S(t)] = S₀e^(µt)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500">•</span>
                    <span><strong>应用：</strong>Black-Scholes期权定价</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-5">
                <h3 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                  <span>🎲</span>
                  蒙特卡洛模拟
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>基本思想：</strong>大量随机路径模拟</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>参数校准：</strong>用历史数据估计µ、σ</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>未来预测：</strong>生成价格分布</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span><strong>置信区间：</strong>5%-95%分位数</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">🎓 核心公式总结</div>
              <div className="text-sm text-blue-700 space-y-2">
                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">维纳过程：</div>
                  <div className="font-mono text-xs">B(t) ~ N(0, t)，std = √t</div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">漂移布朗运动：</div>
                  <div className="font-mono text-xs">X(t) = µt + σB(t) ~ N(µt, σ²t)</div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">几何布朗运动：</div>
                  <div className="font-mono text-xs">dS<sub>t</sub> = µS<sub>t</sub>dt + σS<sub>t</sub>dB<sub>t</sub></div>
                  <div className="font-mono text-xs mt-1">S(t) = S₀ exp((µ - σ²/2)t + σB(t))</div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="font-semibold mb-1">蒙特卡洛离散化：</div>
                  <div className="font-mono text-xs">ΔX = µΔt + σ√Δt · ε, ε ~ N(0,1)</div>
                </div>
              </div>

              <div className="font-bold text-blue-800 mb-2 mt-4">🚀 进阶学习建议</div>
              <div className="text-sm text-blue-700 space-y-1">
                <div>• <strong>伊藤引理：</strong>随机微分方程求解工具</div>
                <div>• <strong>Black-Scholes模型：</strong>期权定价理论</div>
                <div>• <strong>随机波动率：</strong>Heston模型，GARCH族</div>
                <div>• <strong>跳跃扩散：</strong>考虑突发事件（Merton模型）</div>
                <div>• <strong>相关布朗运动：</strong>多资产组合模拟（Cholesky分解）</div>
                <div>• <strong>参考：</strong>《统计至简》第18章，《编程不难》时间序列</div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <Link 
            href="/book6/ch07"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>←</span>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book6"
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
          >
            返回目录
          </Link>
          <Link 
            href="/book6/ch09"
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <span>下一章</span>
            <span>→</span>
          </Link>
        </div>
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 mt-20 py-8">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-600 text-sm">
          <p>Book 6《数据有道》 | 鸢尾花书：从加减乘除到机器学习</p>
          <p className="mt-2">
            <a href="https://github.com/Visualize-ML" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
              GitHub: Visualize-ML
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
