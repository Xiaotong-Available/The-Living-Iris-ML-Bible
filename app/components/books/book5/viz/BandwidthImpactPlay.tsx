'use client';
import { useState, useMemo } from 'react';

export default function BandwidthImpactPlay() {
  const [bandwidth, setBandwidth] = useState(1.0);
  const [showKernels, setShowKernels] = useState(false);

  // Simulate iris sepal length data (simplified)
  const irisData = useMemo(() => {
    const data = [];
    // Simulate setosa
    for (let i = 0; i < 50; i++) {
      data.push(4.5 + Math.random() * 1.0);
    }
    // Simulate versicolor
    for (let i = 0; i < 50; i++) {
      data.push(5.4 + Math.random() * 1.0);
    }
    // Simulate virginica
    for (let i = 0; i < 50; i++) {
      data.push(6.1 + Math.random() * 1.0);
    }
    return data.sort((a, b) => a - b);
  }, []);

  // Gaussian kernel
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const u = (x - xi) / h;
    return (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * u * u);
  };

  // KDE estimate
  const kdeEstimate = (x: number, h: number) => {
    let sum = 0;
    for (const xi of irisData) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / irisData.length;
  };

  // Generate single kernel for demonstration (centered at 0)
  const singleKernelPoints = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 200; i++) {
      const x = -4 + (i / 200) * 8;
      const y = (1 / (bandwidth * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * (x / bandwidth) * (x / bandwidth));
      points.push({ x, y });
    }
    return points;
  }, [bandwidth]);

  // Generate KDE curves for different bandwidths
  const kdeCurves = useMemo(() => {
    const curves: { [key: string]: { x: number; y: number }[] } = {};
    const bandwidths = [0.1, 0.5, 1.0, 2.0];
    
    bandwidths.forEach(h => {
      const points = [];
      for (let i = 0; i <= 300; i++) {
        const x = 4 + (i / 300) * 4;
        points.push({
          x,
          y: kdeEstimate(x, h)
        });
      }
      curves[h.toString()] = points;
    });
    
    return curves;
  }, [irisData]);

  const currentKDE = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 300; i++) {
      const x = 4 + (i / 300) * 4;
      points.push({
        x,
        y: kdeEstimate(x, bandwidth)
      });
    }
    return points;
  }, [bandwidth, irisData]);

  const maxKernelY = Math.max(...singleKernelPoints.map(p => p.y));
  const maxKDEY = Math.max(...currentKDE.map(p => p.y));

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📏 带宽：决定核函数高矮胖瘦
        </h3>
        <p className="text-sm text-slate-500">Bandwidth: Determining Kernel Shape</p>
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
                min="0.1"
                max="2.0"
                step="0.05"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.1</span>
                <span>2.0</span>
              </div>
            </div>
          </div>

          {/* Shape Description */}
          <div className={`rounded-lg p-4 shadow-sm ${
            bandwidth < 0.5 ? 'bg-red-50 border-2 border-red-300' :
            bandwidth > 1.5 ? 'bg-blue-50 border-2 border-blue-300' :
            'bg-green-50 border-2 border-green-300'
          }`}>
            <h4 className="font-bold mb-2 text-sm">
              {bandwidth < 0.5 && '⚠️ h过小'}
              {bandwidth >= 0.5 && bandwidth <= 1.5 && '✓ h适中'}
              {bandwidth > 1.5 && '⚠️ h过大'}
            </h4>
            <div className="text-xs">
              {bandwidth < 0.5 && (
                <>
                  <div className="font-bold text-red-700 mb-1">核函数：细高</div>
                  <div className="text-red-600">
                    • 曲线不够平滑<br/>
                    • 有噪声和波动<br/>
                    • 过拟合风险
                  </div>
                </>
              )}
              {bandwidth >= 0.5 && bandwidth <= 1.5 && (
                <>
                  <div className="font-bold text-green-700 mb-1">核函数：平衡</div>
                  <div className="text-green-600">
                    • 平滑且保留细节<br/>
                    • 适当的密度估计<br/>
                    • 理想选择
                  </div>
                </>
              )}
              {bandwidth > 1.5 && (
                <>
                  <div className="font-bold text-blue-700 mb-1">核函数：矮胖</div>
                  <div className="text-blue-600">
                    • 过度平滑<br/>
                    • 丢失细节信息<br/>
                    • 欠拟合风险
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showKernels}
                onChange={(e) => setShowKernels(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">显示各个核函数</span>
            </label>
          </div>

          {/* Key Points */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">关键要点</div>
            <div className="text-xs space-y-1">
              <div>• h小 → 核函数细高</div>
              <div>• h大 → 核函数矮胖</div>
              <div>• 总面积始终为1</div>
              <div>• 需要平衡平滑度和细节</div>
            </div>
          </div>

          {/* Area Info */}
          <div className="bg-purple-50 rounded-lg p-4 shadow-sm border-2 border-purple-200">
            <h4 className="font-bold text-purple-800 mb-2 text-sm">面积归一化</h4>
            <div className="text-xs text-purple-700">
              无论h的大小，合成得到的概率密度曲线与横轴包裹区域的面积始终保持为<strong>1</strong>。
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Single Kernel Shape */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图9. 带宽h对高斯核函数形状的影响
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="300" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-bandwidth" width="60" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="300" fill="url(#grid-bandwidth)" />
                  
                  {/* Axes */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="300" y1="20" x2="300" y2="250" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Multiple bandwidth comparisons */}
                  {[0.3, 0.6, 1.0, 1.5, 2.0].map((h, idx) => {
                    const alpha = h === bandwidth ? 1 : 0.3;
                    const strokeWidth = h === bandwidth ? 3 : 1.5;
                    const color = h === bandwidth ? '#8b5cf6' : '#94a3b8';
                    
                    const points = [];
                    for (let i = 0; i <= 200; i++) {
                      const x = -4 + (i / 200) * 8;
                      const y = (1 / (h * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * (x / h) * (x / h));
                      points.push({ x, y });
                    }
                    const maxY = Math.max(...points.map(p => p.y));
                    
                    return (
                      <path
                        key={h}
                        d={points.map((p, i) => {
                          const px = 300 + p.x * 60;
                          const py = 250 - (p.y / maxY) * 200;
                          return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        opacity={alpha}
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="300" y="270" fontSize="12" fill="#64748b" textAnchor="middle">0</text>
                  <text x="180" y="270" fontSize="10" fill="#64748b" textAnchor="middle">-2</text>
                  <text x="420" y="270" fontSize="10" fill="#64748b" textAnchor="middle">2</text>
                  
                  {/* Current h label */}
                  <text x="500" y="40" fontSize="14" fill="#8b5cf6" textAnchor="end" fontWeight="bold">
                    h = {bandwidth.toFixed(2)}
                  </text>
                  
                  {/* Shape labels */}
                  <text x="100" y="60" fontSize="11" fill="#64748b">
                    h小→细高
                  </text>
                  <text x="450" y="200" fontSize="11" fill="#64748b">
                    h大→矮胖
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                紫色粗线为当前h值，灰色细线为其他h值对比
              </div>
            </div>

            {/* KDE on Real Data */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图10. 核函数带宽对概率密度估计曲线的影响（鸢尾花萼片长度）
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <rect width="700" height="350" fill="url(#grid-bandwidth)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
                  
                  {/* Individual kernels */}
                  {showKernels && irisData.slice(0, 30).map((xi, idx) => (
                    <path
                      key={`kernel-${idx}`}
                      d={Array.from({ length: 100 }, (_, i) => {
                        const x = xi - 4 * bandwidth + (i / 100) * 8 * bandwidth;
                        const y = gaussianKernel(x, xi, bandwidth);
                        const px = 60 + ((x - 4) / 4) * 600;
                        const py = 300 - (y / maxKDEY) * 250;
                        return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  ))}
                  
                  {/* Current KDE */}
                  <path
                    d={currentKDE.map((p, i) => {
                      const x = 60 + ((p.x - 4) / 4) * 600;
                      const y = 300 - (p.y / maxKDEY) * 250;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                  />
                  
                  {/* Data points rug */}
                  {irisData.map((val, idx) => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <line
                        key={`rug-${idx}`}
                        x1={x}
                        y1={300}
                        x2={x}
                        y2={310}
                        stroke="#64748b"
                        strokeWidth="1"
                        opacity="0.3"
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="360" y="335" fontSize="12" fill="#64748b" textAnchor="middle">
                    萼片长度 (cm)
                  </text>
                  <text x="30" y="165" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 165)">
                    概率密度
                  </text>
                  
                  {/* X-axis ticks */}
                  {[4, 5, 6, 7, 8].map(val => {
                    const x = 60 + ((val - 4) / 4) * 600;
                    return (
                      <g key={val}>
                        <line x1={x} y1="300" x2={x} y2="305" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="320" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {bandwidth < 0.3 && 'h太小：曲线不够平滑，有明显波动'}
                {bandwidth >= 0.3 && bandwidth < 0.8 && 'h适中：平滑且保留细节'}
                {bandwidth >= 0.8 && bandwidth < 1.5 && 'h略大：较平滑但细节有所丢失'}
                {bandwidth >= 1.5 && 'h太大：过度平滑，丢失重要信息'}
              </div>
            </div>

            {/* Comparison Grid */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                不同带宽对比
              </h4>
              
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { h: 0.1, label: 'h = 0.1', desc: '过小：不平滑', color: 'red' },
                  { h: 0.5, label: 'h = 0.5', desc: '适中：平衡', color: 'green' },
                  { h: 2.0, label: 'h = 2.0', desc: '过大：丢失细节', color: 'blue' }
                ].map(({ h, label, desc, color }) => (
                  <div key={h} className={`bg-${color}-50 rounded-lg p-3 border-2 border-${color}-200`}>
                    <div className={`font-bold text-${color}-800 mb-2 text-sm`}>{label}</div>
                    <div className={`text-xs text-${color}-700 mb-3`}>{desc}</div>
                    <svg width="100%" height="120" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                      <rect width="200" height="120" fill="white" />
                      <line x1="10" y1="100" x2="190" y2="100" stroke="#cbd5e1" strokeWidth="1" />
                      <path
                        d={kdeCurves[h.toString()].map((p, i) => {
                          const x = 10 + ((p.x - 4) / 4) * 180;
                          const maxY = Math.max(...kdeCurves[h.toString()].map(pt => pt.y));
                          const y = 100 - (p.y / maxY) * 80;
                          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color === 'red' ? '#ef4444' : color === 'green' ? '#22c55e' : '#3b82f6'}
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Guidelines */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">实践指南</h4>
                  <div className="text-amber-900/80 text-sm space-y-2">
                    <div className="bg-amber-100 rounded p-3">
                      <strong>过小的h：</strong>会让概率密度估计曲线<strong>不够平滑</strong><br/>
                      • 出现噪声和不必要的波动<br/>
                      • 过拟合数据
                    </div>
                    <div className="bg-yellow-100 rounded p-3">
                      <strong>太大的h：</strong>会让概率密度曲线<strong>过于平滑</strong><br/>
                      • 大量有用信息被忽略<br/>
                      • 欠拟合数据<br/>
                      • 如鸢尾花花瓣的双峰分布会被平滑成单峰
                    </div>
                    <div className="bg-amber-100 rounded p-3">
                      <strong>图11和图12</strong>分别展示h=0.1、1时鸢尾花概率密度估计曲线。
                    </div>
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
          <li><strong>带宽h至关重要</strong> — 决定核函数高矮胖瘦</li>
          <li><strong>h小</strong> — 核函数细高，曲线不够平滑，过拟合</li>
          <li><strong>h大</strong> — 核函数矮胖，曲线过度平滑，欠拟合</li>
          <li><strong>需要平衡</strong> — 在平滑度和细节保留之间取舍</li>
          <li><strong>面积恒定</strong> — 无论h大小，总面积始终为1</li>
          <li><strong>实际应用</strong> — 通常通过交叉验证等方法选择最优h</li>
        </ul>
      </div>
    </div>
  );
}
