'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const StemPlot3DAnimator: React.FC = () => {
  const [p1, setP1] = useState(0.15);
  const [p2, setP2] = useState(0.35);
  const [orientation, setOrientation] = useState<'z' | 'x'>('z');
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(30);
  const [numSamples, setNumSamples] = useState(15);

  const p3 = 1 - p1 - p2;

  // 计算多项式分布PMF
  const factorial = (n: number): number => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const multinomialPMF = (x1: number, x2: number, x3: number, n: number) => {
    if (x1 + x2 + x3 !== n) return 0;
    if (x1 < 0 || x2 < 0 || x3 < 0) return 0;
    
    const coefficient = factorial(n) / (factorial(x1) * factorial(x2) * factorial(x3));
    const prob = coefficient * Math.pow(p1, x1) * Math.pow(p2, x2) * Math.pow(p3, x3);
    return prob;
  };

  const generateStemData = () => {
    const data: Array<{x1: number, x2: number, x3: number, pmf: number}> = [];
    
    for (let x1 = 0; x1 <= numSamples; x1++) {
      for (let x2 = 0; x2 <= numSamples - x1; x2++) {
        const x3 = numSamples - x1 - x2;
        if (x3 >= 0) {
          const pmf = multinomialPMF(x1, x2, x3, numSamples);
          if (pmf > 0) {
            data.push({ x1, x2, x3, pmf });
          }
        }
      }
    }
    
    return data;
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

  const stemData = generateStemData();
  const maxPMF = Math.max(...stemData.map(d => d.pmf));

  return (
    <Card className="w-full shadow-xl border-2 border-purple-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-purple-900 mb-2">
            🎯 火柴梗图动画器 (Stem3D)
          </h3>
          <p className="text-purple-700 text-sm">
            多项式分布的三维火柴梗可视化 · 调整概率参数观察分布变化
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-200 -150 400 300">
                {/* 坐标轴 */}
                <line x1="-180" y1="100" x2="180" y2="100" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="-180" y1="100" x2="-120" y2="-50" stroke="#cbd5e1" strokeWidth="1" />
                
                {/* 绘制火柴梗 */}
                {stemData.map((point, idx) => {
                  let baseProj, tipProj;
                  
                  if (orientation === 'z') {
                    baseProj = project3DTo2D(point.x1, point.x2, 0);
                    tipProj = project3DTo2D(point.x1, point.x2, point.pmf * 1000);
                  } else {
                    baseProj = project3DTo2D(0, point.x1, point.x2);
                    tipProj = project3DTo2D(point.pmf * 1000, point.x1, point.x2);
                  }
                  
                  const baseX = baseProj.x * 10;
                  const baseY = -baseProj.y * 10 + 50;
                  const tipX = tipProj.x * 10;
                  const tipY = -tipProj.y * 10 + 50;
                  
                  const colorIntensity = point.pmf / maxPMF;
                  const color = `hsl(${280 - colorIntensity * 80}, 70%, ${50 + colorIntensity * 20}%)`;
                  
                  return (
                    <g key={idx}>
                      {/* 火柴梗线 */}
                      <line
                        x1={baseX}
                        y1={baseY}
                        x2={tipX}
                        y2={tipY}
                        stroke={color}
                        strokeWidth="1.5"
                        opacity="0.6"
                      />
                      {/* 顶端标记 */}
                      <circle
                        cx={tipX}
                        cy={tipY}
                        r="2"
                        fill={color}
                      />
                    </g>
                  );
                })}
                
                {/* 坐标轴标签 */}
                <text x="180" y="115" fontSize="12" fill="#64748b" fontWeight="bold">
                  {orientation === 'z' ? 'x₁' : 'f(x₁,x₂)'}
                </text>
                <text x="-130" y="-60" fontSize="12" fill="#64748b" fontWeight="bold">
                  {orientation === 'z' ? 'x₂' : 'x₁'}
                </text>
              </svg>
              
              <div className="mt-3 text-center text-xs text-slate-600">
                显示 {stemData.length} 个有效样本点
              </div>
            </div>

            {/* 参数显示 */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <div className="p-2 bg-red-50 rounded text-center">
                <div className="font-semibold text-red-900">p₁ = {p1.toFixed(2)}</div>
              </div>
              <div className="p-2 bg-green-50 rounded text-center">
                <div className="font-semibold text-green-900">p₂ = {p2.toFixed(2)}</div>
              </div>
              <div className="p-2 bg-blue-50 rounded text-center">
                <div className="font-semibold text-blue-900">p₃ = {p3.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* 方向选择 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3">📊 火柴梗方向</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'z', label: '沿z轴', desc: '垂直向上' },
                  { value: 'x', label: '沿x轴', desc: '水平延伸' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => setOrientation(type.value as 'z' | 'x')}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      orientation === type.value
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'bg-white hover:bg-purple-50'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 概率参数 */}
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>概率 p₁</span>
                  <span className="font-mono">{p1.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.9"
                  step="0.05"
                  value={p1}
                  onChange={(e) => {
                    const newP1 = parseFloat(e.target.value);
                    if (newP1 + p2 <= 0.95) {
                      setP1(newP1);
                    }
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>概率 p₂</span>
                  <span className="font-mono">{p2.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.9"
                  step="0.05"
                  value={p2}
                  onChange={(e) => {
                    const newP2 = parseFloat(e.target.value);
                    if (p1 + newP2 <= 0.95) {
                      setP2(newP2);
                    }
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm mb-1">
                  <span>概率 p₃</span>
                  <span className="float-right font-mono">{p3.toFixed(2)}</span>
                </div>
                <div className="text-xs text-blue-700">
                  自动计算：p₃ = 1 - p₁ - p₂
                </div>
              </div>
            </div>

            {/* 样本数 */}
            <div className="p-3 bg-amber-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>样本数 n</span>
                <span className="font-mono">{numSamples}</span>
              </div>
              <input
                type="range"
                min="5"
                max="20"
                step="1"
                value={numSamples}
                onChange={(e) => setNumSamples(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-amber-700 mt-1">
                x₁ + x₂ + x₃ = {numSamples}
              </div>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-lg">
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

              <div className="p-3 bg-slate-50 rounded-lg">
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

            {/* 多项式分布 */}
            <div className="p-4 bg-indigo-50 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">📐 多项式分布</h4>
              <div className="text-xs text-indigo-800 space-y-1 bg-white p-2 rounded font-mono">
                <div>PMF(x₁,x₂,x₃) =</div>
                <div className="ml-2">(n! / (x₁!x₂!x₃!))</div>
                <div className="ml-2">× p₁^x₁ × p₂^x₂ × p₃^x₃</div>
              </div>
            </div>

            {/* 学习要点 */}
            <div className="p-4 bg-cyan-50 rounded-lg">
              <h4 className="font-semibold text-cyan-900 mb-2">💡 学习要点</h4>
              <ul className="text-xs text-cyan-800 space-y-1">
                <li>• stem3D()绘制火柴梗图</li>
                <li>• 火柴梗高度=概率密度</li>
                <li>• orientation控制延伸方向</li>
                <li>• 适合展示离散分布</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`from scipy.stats import multinomial

p_array = [${p1.toFixed(2)}, ${p2.toFixed(2)}, ${p3.toFixed(2)}]
num = ${numSamples}

x1_array = np.arange(num + 1)
x2_array = np.arange(num + 1)
xx1, xx2 = np.meshgrid(x1_array, x2_array)

xx3 = num - xx1 - xx2
xx3 = np.where(xx3 >= 0.0, xx3, np.nan)

PMF_ff = multinomial.pmf(
    x=np.array(([xx1.ravel(), xx2.ravel(), xx3.ravel()])).T,
    n=num, p=p_array
)

fig = plt.figure(figsize=(5, 5))
ax = plt.axes(projection="3d")

# 沿${orientation}轴绘制火柴梗
ax.stem(${orientation === 'z' ? 'xx1.ravel(), xx2.ravel(), PMF_ff.ravel()' : 'PMF_ff.ravel(), xx1.ravel(), xx2.ravel(), orientation="x"'}, basefmt=" ")

ax.set_proj_type('ortho')
ax.view_init(azim=${azimuth}, elev=${elevation})
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default StemPlot3DAnimator;
