'use client';
import { useState, useMemo } from 'react';

export default function KDEPrinciplePlay() {
  const [bandwidth, setBandwidth] = useState(1.0);
  const [showIndividual, setShowIndividual] = useState(true);
  const [showCombined, setShowCombined] = useState(true);
  const [dataPoints] = useState([-3, -2, 0, 2, 2.5, 3, 4]);

  // Gaussian kernel function K(x)
  const gaussianKernel = (x: number) => {
    return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
  };

  // Scaled and shifted kernel: (1/h)K((x-xi)/h)
  const scaledKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / h) * gaussianKernel(u);
  };

  // KDE estimate: (1/n)Σ(1/h)K((x-xi)/h)
  const kdeEstimate = (x: number) => {
    let sum = 0;
    for (const xi of dataPoints) {
      sum += scaledKernel(x, xi, bandwidth);
    }
    return sum / dataPoints.length;
  };

  // Generate curve points
  const curvePoints = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 400; i++) {
      const x = -6 + (i / 400) * 12;
      points.push({
        x,
        kde: kdeEstimate(x),
        individual: dataPoints.map(xi => scaledKernel(x, xi, bandwidth))
      });
    }
    return points;
  }, [bandwidth, dataPoints]);

  const maxY = Math.max(...curvePoints.map(p => p.kde)) * 1.2;

  // Calculate area under curve (approximate)
  const areaPerKernel = 1 / dataPoints.length;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🌊 核密度估计原理：若干核函数加权叠合
        </h3>
        <p className="text-sm text-slate-500">KDE Principle: Weighted Sum of Kernel Functions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Bandwidth Control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">带宽 h</h4>
            <div>
              <label className="text-xs text-slate-600 block mb-1">
                h = {bandwidth.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.3"
                max="2.0"
                step="0.1"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.3</span>
                <span>2.0</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-600">
              {bandwidth < 0.7 && '• h小：核函数细高'}
              {bandwidth >= 0.7 && bandwidth <= 1.3 && '• h适中：平衡'}
              {bandwidth > 1.3 && '• h大：核函数矮胖'}
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showIndividual}
                  onChange={(e) => setShowIndividual(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">单个核函数</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCombined}
                  onChange={(e) => setShowCombined(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">合成曲线</span>
              </label>
            </div>
          </div>

          {/* Data Points */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">数据点</h4>
            <div className="text-xs space-y-1">
              <div className="font-mono text-purple-700">
                {'{' + dataPoints.join(', ') + '}'}
              </div>
              <div className="text-slate-600 mt-2">
                样本数 n = {dataPoints.length}
              </div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">核函数公式</div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">高斯核</div>
                <div className="font-mono text-xs">
                  K(x) = (1/√(2π))e^(-x²/2)
                </div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">缩放平移</div>
                <div className="font-mono text-xs">
                  (1/h)K((x-xᵢ)/h)
                </div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">KDE估计</div>
                <div className="font-mono text-xs">
                  f̂(x) = (1/n)Σᵢ(1/h)K((x-xᵢ)/h)
                </div>
              </div>
            </div>
          </div>

          {/* Area Info */}
          <div className="bg-purple-50 rounded-lg p-4 shadow-sm border-2 border-purple-200">
            <h4 className="font-bold text-purple-800 mb-2 text-sm">面积归一化</h4>
            <div className="text-xs text-purple-700">
              • 每个核函数面积: 1/n = {areaPerKernel.toFixed(3)}<br/>
              • 总面积: {dataPoints.length} × {areaPerKernel.toFixed(3)} = 1<br/>
              • 无论h大小，总面积始终为1
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Main Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图6. 用{dataPoints.length}个高斯核函数构造的概率密度估计曲线
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-kde" width="70" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 70 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="700" height="400" fill="url(#grid-kde)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
                  
                  {/* Individual kernels */}
                  {showIndividual && dataPoints.map((xi, idx) => {
                    const color = `hsl(${(idx * 360) / dataPoints.length}, 70%, 60%)`;
                    return (
                      <path
                        key={`kernel-${idx}`}
                        d={curvePoints.map((p, i) => {
                          const x = 60 + ((p.x + 6) / 12) * 600;
                          const y = 350 - (p.individual[idx] / maxY) * 300;
                          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                        opacity="0.5"
                      />
                    );
                  })}
                  
                  {/* Combined KDE curve */}
                  {showCombined && (
                    <path
                      d={curvePoints.map((p, i) => {
                        const x = 60 + ((p.x + 6) / 12) * 600;
                        const y = 350 - (p.kde / maxY) * 300;
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="4"
                    />
                  )}
                  
                  {/* Data points on x-axis */}
                  {dataPoints.map((xi, idx) => {
                    const x = 60 + ((xi + 6) / 12) * 600;
                    const color = `hsl(${(idx * 360) / dataPoints.length}, 70%, 60%)`;
                    return (
                      <g key={`point-${idx}`}>
                        <circle cx={x} cy={350} r="5" fill={color} stroke="#1e293b" strokeWidth="1.5" />
                        <line x1={x} y1="350" x2={x} y2="355" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                          {xi}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="360" y="390" fontSize="12" fill="#64748b" textAnchor="middle">x</text>
                  <text x="30" y="190" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 190)">
                    概率密度
                  </text>
                  
                  {/* Bandwidth label */}
                  <text x="600" y="60" fontSize="14" fill="#8b5cf6" textAnchor="end" fontWeight="bold">
                    h = {bandwidth.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {showIndividual && '彩色细线：各个核函数  '}
                {showCombined && '紫色粗线：叠加平均后的KDE曲线'}
              </div>
            </div>

            {/* Key Properties */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
                <h4 className="font-bold text-blue-800 mb-3 text-sm">对称性（公式5）</h4>
                <div className="text-xs text-blue-700 space-y-2">
                  <div className="font-mono bg-white rounded p-2">
                    K(x) = K(-x)
                  </div>
                  <div>
                    核函数要求具有<strong>对称性</strong>，即关于纵轴对称。<br/>
                    因此K(x-xᵢ)关于x=xᵢ对称。
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
                <h4 className="font-bold text-green-800 mb-3 text-sm">面积为1（公式6）</h4>
                <div className="text-xs text-green-700 space-y-2">
                  <div className="font-mono bg-white rounded p-2">
                    ∫₋∞⁺∞ K(x)dx = 1
                  </div>
                  <div>
                    K(x)的重要性质之一是<strong>面积为1</strong>。<br/>
                    利用换元积分，f(x)和cf(cx)面积相同。
                  </div>
                </div>
              </div>
            </div>

            {/* Scaling Explanation */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <h4 className="font-bold text-purple-800 mb-3 text-sm">📐 缩放（公式2）</h4>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-purple-700 space-y-3">
                  <div className="bg-purple-50 rounded p-3">
                    <strong>平移 (Shift)：</strong><br/>
                    <div className="font-mono mt-1">K(x - xᵢ)</div>
                    <div className="mt-1">代表曲线在水平方向平移，关于x=xᵢ对称</div>
                  </div>
                  
                  <div className="bg-pink-50 rounded p-3">
                    <strong>缩放 (Scale)：</strong><br/>
                    <div className="font-mono mt-1">(1/h)K((x-xᵢ)/h)</div>
                    <div className="mt-1">
                      • 带宽h代表水平方向缩放<br/>
                      • h小 → 核函数细高<br/>
                      • h大 → 核函数矮胖<br/>
                      • 面积始终为1
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-3">
                    <strong>图5参考：</strong><br/>
                    来自《数学要素》第12章，展示f(x)和cf(cx)面积相同的原理
                  </div>
                </div>
              </div>
            </div>

            {/* Step by Step */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">叠加 → 平均</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <p>
                      如图6所示，每个数据点给总的概率密度曲线估计<strong>贡献一条曲线</strong>。
                    </p>
                    <div className="bg-amber-100 rounded p-3 text-xs">
                      <strong>步骤：</strong><br/>
                      1. 对每个数据点xᵢ，构造核函数(1/h)K((x-xᵢ)/h)<br/>
                      2. 每条曲线和横轴的面积为<strong>1/n</strong><br/>
                      3. 叠加n个核函数<br/>
                      4. 平均：乘以1/n<br/>
                      5. 得到的曲面和横轴围成图形的面积为<strong>1</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                公式推导
              </h4>
              
              <div className="space-y-3 text-sm">
                <div className="bg-purple-50 rounded p-3">
                  <strong>公式2（单个核函数）：</strong><br/>
                  <div className="font-mono text-center my-2">
                    (1/h)K((x-xᵢ)/h)
                  </div>
                  <div className="text-xs text-slate-600">
                    • 平移：x-xᵢ<br/>
                    • 缩放：除以h<br/>
                    • 归一化：乘以1/h
                  </div>
                </div>

                <div className="bg-pink-50 rounded p-3">
                  <strong>公式3（KDE估计）：</strong><br/>
                  <div className="font-mono text-center my-2">
                    f̂(x) = (1/n)Σᵢ₌₁ⁿ (1/h)K((x-xᵢ)/h)
                  </div>
                  <div className="text-xs text-slate-600">
                    • n个核函数叠加<br/>
                    • 平均：乘以1/n<br/>
                    • 保证总面积为1
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-3">
                  <strong>高斯核函数（公式4）：</strong><br/>
                  <div className="font-mono text-center my-2">
                    K(x) = (1/√(2π))e^(-x²/2)
                  </div>
                  <div className="text-xs text-slate-600">
                    标准正态分布的概率密度函数
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>核函数</strong> — 用来描述每个数据点，最常见的是高斯核</li>
          <li><strong>对称性</strong> — K(x) = K(-x)，关于纵轴对称</li>
          <li><strong>面积为1</strong> — 每个核函数积分为1</li>
          <li><strong>带宽h</strong> — 控制核函数高矮胖瘦，h小则细高，h大则矮胖</li>
          <li><strong>叠加平均</strong> — n个核函数叠加后除以n，保证总面积为1</li>
          <li><strong>KDE本质</strong> — 直方图的自然拓展，更加平滑</li>
        </ul>
      </div>
    </div>
  );
}
