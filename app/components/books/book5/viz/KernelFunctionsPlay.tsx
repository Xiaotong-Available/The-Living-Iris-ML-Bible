'use client';
import { useState, useMemo } from 'react';

type KernelType = 'gau' | 'epa' | 'uni' | 'tri' | 'biw' | 'triw' | 'cos' | 'cos2';

export default function KernelFunctionsPlay() {
  const [selectedKernel, setSelectedKernel] = useState<KernelType>('gau');
  const [bandwidth] = useState(0.5);

  // Define 8 kernel functions
  const kernels = {
    gau: {
      name: 'Gaussian',
      code: 'gau',
      formula: 'K(x) = (1/√(2π)) exp(-x²/2)',
      fn: (x: number) => Math.abs(x) <= 4 ? (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x) : 0,
      color: '#ef4444'
    },
    epa: {
      name: 'Epanechnikov',
      code: 'epa',
      formula: 'K(x) = (3/4)(1-x²), |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? (3 / 4) * (1 - x * x) : 0,
      color: '#f59e0b'
    },
    uni: {
      name: 'Uniform',
      code: 'uni',
      formula: 'K(x) = 1/2, |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? 0.5 : 0,
      color: '#10b981'
    },
    tri: {
      name: 'Triangular',
      code: 'tri',
      formula: 'K(x) = 1-|x|, |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? 1 - Math.abs(x) : 0,
      color: '#06b6d4'
    },
    biw: {
      name: 'Biweight',
      code: 'biw',
      formula: 'K(x) = (15/16)(1-x²)², |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? (15 / 16) * Math.pow(1 - x * x, 2) : 0,
      color: '#8b5cf6'
    },
    triw: {
      name: 'Triweight',
      code: 'triw',
      formula: 'K(x) = (35/32)(1-x²)³, |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? (35 / 32) * Math.pow(1 - x * x, 3) : 0,
      color: '#ec4899'
    },
    cos: {
      name: 'Cosine',
      code: 'cos',
      formula: 'K(x) = (π/4)cos(πx/2), |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? (Math.PI / 4) * Math.cos((Math.PI * x) / 2) : 0,
      color: '#14b8a6'
    },
    cos2: {
      name: 'Cosine2',
      code: 'cos2',
      formula: 'K(x) = (1/2)(1+cos(2πx)), |x|≤1',
      fn: (x: number) => Math.abs(x) <= 1 ? 0.5 * (1 + Math.cos(2 * Math.PI * x)) : 0,
      color: '#f43f5e'
    }
  };

  // Generate kernel curve
  const kernelCurve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 200; i++) {
      const x = -3 + (i / 200) * 6;
      const y = kernels[selectedKernel].fn(x);
      points.push({ x, y });
    }
    return points;
  }, [selectedKernel]);

  // Simulate iris sepal length data
  const irisData = useMemo(() => {
    const data = [];
    for (let i = 0; i < 50; i++) data.push(4.5 + Math.random() * 1.0);
    for (let i = 0; i < 50; i++) data.push(5.4 + Math.random() * 1.0);
    for (let i = 0; i < 50; i++) data.push(6.1 + Math.random() * 1.0);
    return data.sort((a, b) => a - b);
  }, []);

  // KDE with selected kernel
  const kdeEstimate = (x: number, kernel: KernelType) => {
    let sum = 0;
    for (const xi of irisData) {
      const u = (x - xi) / bandwidth;
      sum += kernels[kernel].fn(u) / bandwidth;
    }
    return sum / irisData.length;
  };

  const kdeCurve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 300; i++) {
      const x = 4 + (i / 300) * 4;
      points.push({
        x,
        y: kdeEstimate(x, selectedKernel)
      });
    }
    return points;
  }, [selectedKernel, irisData, bandwidth]);

  const maxKernelY = Math.max(...kernelCurve.map(p => p.y));
  const maxKDEY = Math.max(...kdeCurve.map(p => p.y));

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔧 核函数：8种常见核函数
        </h3>
        <p className="text-sm text-slate-500">8 Common Kernel Functions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Kernel Selection */}
        <div className="space-y-4">
          {/* Kernel List */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">选择核函数</h4>
            <div className="space-y-2">
              {Object.entries(kernels).map(([key, kernel]) => (
                <button
                  key={key}
                  onClick={() => setSelectedKernel(key as KernelType)}
                  className={`w-full px-3 py-2 rounded text-xs text-left flex items-center gap-2 ${
                    selectedKernel === key
                      ? 'font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  style={selectedKernel === key ? {
                    backgroundColor: kernel.color,
                    color: 'white'
                  } : {}}
                >
                  <span className="font-mono text-xs">({kernel.code})</span>
                  <span>{kernel.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Kernel Info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">当前核函数</h4>
            <div className="space-y-2 text-xs">
              <div>
                <strong>名称：</strong>{kernels[selectedKernel].name}
              </div>
              <div>
                <strong>代码：</strong>
                <code className="bg-slate-100 px-1 rounded">{kernels[selectedKernel].code}</code>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <strong>公式：</strong>
                <div className="font-mono text-xs mt-1">
                  {kernels[selectedKernel].formula}
                </div>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">核函数要求（公式9）</div>
            <div className="text-xs space-y-2">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">1. 对称性</div>
                <div className="font-mono text-xs">K(x) = K(-x)</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">2. 面积为1</div>
                <div className="font-mono text-xs">∫K(x)dx = 1</div>
              </div>
            </div>
          </div>

          {/* Kernel Properties */}
          <div className="bg-slate-50 rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">核函数特点</h4>
            <div className="text-xs text-slate-600">
              {selectedKernel === 'gau' && '• 无限支撑\n• 最光滑\n• 最常用'}
              {selectedKernel === 'epa' && '• 有限支撑\n• 统计效率最优\n• MSE最小'}
              {selectedKernel === 'uni' && '• 有限支撑\n• 矩形窗口\n• 最简单'}
              {selectedKernel === 'tri' && '• 有限支撑\n• 三角形状\n• 简单快速'}
              {selectedKernel === 'biw' && '• 有限支撑\n• 平滑二次\n• 效率高'}
              {selectedKernel === 'triw' && '• 有限支撑\n• 平滑三次\n• 更光滑'}
              {selectedKernel === 'cos' && '• 有限支撑\n• 余弦曲线\n• 周期性'}
              {selectedKernel === 'cos2' && '• 有限支撑\n• 余弦平方\n• 非负'}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Kernel Shape */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                表1：核函数形状
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="300" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <defs>
                    <pattern id="grid-kernel" width="60" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="300" fill="url(#grid-kernel)" />
                  
                  {/* Axes */}
                  <line x1="50" y1="250" x2="550" y2="250" stroke="#475569" strokeWidth="2" />
                  <line x1="300" y1="20" x2="300" y2="250" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Kernel curve */}
                  <path
                    d={kernelCurve.map((p, i) => {
                      const x = 300 + p.x * 80;
                      const y = 250 - (p.y / maxKernelY) * 200;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke={kernels[selectedKernel].color}
                    strokeWidth="3"
                  />
                  
                  {/* Fill area */}
                  <path
                    d={[
                      `M ${300 + kernelCurve[0].x * 80} 250`,
                      ...kernelCurve.map(p => {
                        const x = 300 + p.x * 80;
                        const y = 250 - (p.y / maxKernelY) * 200;
                        return `L ${x} ${y}`;
                      }),
                      `L ${300 + kernelCurve[kernelCurve.length - 1].x * 80} 250 Z`
                    ].join(' ')}
                    fill={kernels[selectedKernel].color}
                    opacity="0.2"
                  />
                  
                  {/* Labels */}
                  <text x="300" y="270" fontSize="12" fill="#64748b" textAnchor="middle">0</text>
                  <text x="220" y="270" fontSize="10" fill="#64748b" textAnchor="middle">-1</text>
                  <text x="380" y="270" fontSize="10" fill="#64748b" textAnchor="middle">1</text>
                  
                  {/* Kernel name */}
                  <text x="500" y="40" fontSize="14" fill={kernels[selectedKernel].color} textAnchor="end" fontWeight="bold">
                    {kernels[selectedKernel].name}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                {kernels[selectedKernel].name}核函数形状（面积为1）
              </div>
            </div>

            {/* KDE with Different Kernels */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图13：不同核函数的KDE效果（鸢尾花萼片长度）
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
                  {/* Grid */}
                  <rect width="700" height="350" fill="url(#grid-kernel)" />
                  
                  {/* Axes */}
                  <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
                  
                  {/* KDE curve */}
                  <path
                    d={kdeCurve.map((p, i) => {
                      const x = 60 + ((p.x - 4) / 4) * 600;
                      const y = 300 - (p.y / maxKDEY) * 250;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke={kernels[selectedKernel].color}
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
                  
                  {/* Kernel label */}
                  <text x="640" y="50" fontSize="14" fill={kernels[selectedKernel].color} textAnchor="end" fontWeight="bold">
                    {kernels[selectedKernel].name}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                使用{kernels[selectedKernel].name}核函数，带宽h={bandwidth}
              </div>
            </div>

            {/* 8 Kernels Comparison Grid */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                表1：8种核函数形状对比
              </h4>
              
              <div className="grid md:grid-cols-4 gap-3">
                {Object.entries(kernels).map(([key, kernel]) => (
                  <div
                    key={key}
                    className={`rounded-lg p-3 cursor-pointer transition-all ${
                      selectedKernel === key
                        ? 'ring-2 shadow-lg'
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                    style={selectedKernel === key ? {
                      borderColor: kernel.color,
                      backgroundColor: `${kernel.color}15`
                    } : {}}
                    onClick={() => setSelectedKernel(key as KernelType)}
                  >
                    <div className="text-xs font-bold mb-1" style={{ color: kernel.color }}>
                      ({kernel.code}) {kernel.name}
                    </div>
                    <svg width="100%" height="60" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet">
                      <line x1="0" y1="55" x2="100" y2="55" stroke="#cbd5e1" strokeWidth="1" />
                      <path
                        d={Array.from({ length: 100 }, (_, i) => {
                          const x = -3 + (i / 100) * 6;
                          const y = kernel.fn(x);
                          const maxY = Math.max(...Array.from({ length: 100 }, (_, j) => {
                            const testX = -3 + (j / 100) * 6;
                            return kernel.fn(testX);
                          }));
                          const px = 50 + x * 15;
                          const py = 55 - (y / maxY) * 40;
                          return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                        }).join(' ')}
                        fill="none"
                        stroke={kernel.color}
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Kernel Comparison Table */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                核函数特性对比
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-2 py-2 text-left">核函数</th>
                      <th className="px-2 py-2 text-center">支撑</th>
                      <th className="px-2 py-2 text-center">平滑度</th>
                      <th className="px-2 py-2 text-center">计算复杂度</th>
                      <th className="px-2 py-2 text-center">常用程度</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.gau.color }}>●</span> Gaussian</td>
                      <td className="px-2 py-2 text-center">无限</td>
                      <td className="px-2 py-2 text-center">★★★</td>
                      <td className="px-2 py-2 text-center">中</td>
                      <td className="px-2 py-2 text-center">★★★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.epa.color }}>●</span> Epanechnikov</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★</td>
                      <td className="px-2 py-2 text-center">低</td>
                      <td className="px-2 py-2 text-center">★★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.uni.color }}>●</span> Uniform</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★</td>
                      <td className="px-2 py-2 text-center">极低</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.tri.color }}>●</span> Triangular</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★</td>
                      <td className="px-2 py-2 text-center">低</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.biw.color }}>●</span> Biweight</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★</td>
                      <td className="px-2 py-2 text-center">低</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.triw.color }}>●</span> Triweight</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★★</td>
                      <td className="px-2 py-2 text-center">低</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.cos.color }}>●</span> Cosine</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★</td>
                      <td className="px-2 py-2 text-center">中</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.cos2.color }}>●</span> Cosine2</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">★★</td>
                      <td className="px-2 py-2 text-center">中</td>
                      <td className="px-2 py-2 text-center">★</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>两个必要条件</strong> — 对称性K(x)=K(-x)，面积为1</li>
          <li><strong>Gaussian最常用</strong> — 无限支撑，最光滑</li>
          <li><strong>Epanechnikov最优</strong> — MSE最小，理论上最佳</li>
          <li><strong>有限vs无限支撑</strong> — Gaussian无限，其他7种有限</li>
          <li><strong>实际影响有限</strong> — 不同核函数结果相似，带宽h更重要</li>
          <li><strong>选择建议</strong> — 实践中Gaussian即可，计算方便</li>
        </ul>
      </div>
    </div>
  );
}
