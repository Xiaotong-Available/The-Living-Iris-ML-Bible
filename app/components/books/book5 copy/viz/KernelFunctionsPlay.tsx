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
      formula: 'K(x) = (1/鈭?2蟺)) exp(-x虏/2)',
      fn: (x: number) => Math.abs(x) <= 4 ? (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x) : 0,
      color: '#ef4444'
    },
    epa: {
      name: 'Epanechnikov',
      code: 'epa',
      formula: 'K(x) = (3/4)(1-x虏), |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? (3 / 4) * (1 - x * x) : 0,
      color: '#f59e0b'
    },
    uni: {
      name: 'Uniform',
      code: 'uni',
      formula: 'K(x) = 1/2, |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? 0.5 : 0,
      color: '#10b981'
    },
    tri: {
      name: 'Triangular',
      code: 'tri',
      formula: 'K(x) = 1-|x|, |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? 1 - Math.abs(x) : 0,
      color: '#06b6d4'
    },
    biw: {
      name: 'Biweight',
      code: 'biw',
      formula: 'K(x) = (15/16)(1-x虏)虏, |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? (15 / 16) * Math.pow(1 - x * x, 2) : 0,
      color: '#8b5cf6'
    },
    triw: {
      name: 'Triweight',
      code: 'triw',
      formula: 'K(x) = (35/32)(1-x虏)鲁, |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? (35 / 32) * Math.pow(1 - x * x, 3) : 0,
      color: '#ec4899'
    },
    cos: {
      name: 'Cosine',
      code: 'cos',
      formula: 'K(x) = (蟺/4)cos(蟺x/2), |x|鈮?',
      fn: (x: number) => Math.abs(x) <= 1 ? (Math.PI / 4) * Math.cos((Math.PI * x) / 2) : 0,
      color: '#14b8a6'
    },
    cos2: {
      name: 'Cosine2',
      code: 'cos2',
      formula: 'K(x) = (1/2)(1+cos(2蟺x)), |x|鈮?',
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
          馃敡 鏍稿嚱鏁帮細8绉嶅父瑙佹牳鍑芥暟
        </h3>
        <p className="text-sm text-slate-500">8 Common Kernel Functions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Kernel Selection */}
        <div className="space-y-4">
          {/* Kernel List */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">閫夋嫨鏍稿嚱鏁?/h4>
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
            <h4 className="font-bold text-slate-700 mb-3">褰撳墠鏍稿嚱鏁?/h4>
            <div className="space-y-2 text-xs">
              <div>
                <strong>鍚嶇О锛?/strong>{kernels[selectedKernel].name}
              </div>
              <div>
                <strong>浠ｇ爜锛?/strong>
                <code className="bg-slate-100 px-1 rounded">{kernels[selectedKernel].code}</code>
              </div>
              <div className="bg-slate-50 rounded p-2">
                <strong>鍏紡锛?/strong>
                <div className="font-mono text-xs mt-1">
                  {kernels[selectedKernel].formula}
                </div>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鏍稿嚱鏁拌姹傦紙鍏紡9锛?/div>
            <div className="text-xs space-y-2">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">1. 瀵圭О鎬?/div>
                <div className="font-mono text-xs">K(x) = K(-x)</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">2. 闈㈢Н涓?</div>
                <div className="font-mono text-xs">鈭獽(x)dx = 1</div>
              </div>
            </div>
          </div>

          {/* Kernel Properties */}
          <div className="bg-slate-50 rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">鏍稿嚱鏁扮壒鐐?/h4>
            <div className="text-xs text-slate-600">
              {selectedKernel === 'gau' && '鈥?鏃犻檺鏀拺\n鈥?鏈€鍏夋粦\n鈥?鏈€甯哥敤'}
              {selectedKernel === 'epa' && '鈥?鏈夐檺鏀拺\n鈥?缁熻鏁堢巼鏈€浼榎n鈥?MSE鏈€灏?}
              {selectedKernel === 'uni' && '鈥?鏈夐檺鏀拺\n鈥?鐭╁舰绐楀彛\n鈥?鏈€绠€鍗?}
              {selectedKernel === 'tri' && '鈥?鏈夐檺鏀拺\n鈥?涓夎褰㈢姸\n鈥?绠€鍗曞揩閫?}
              {selectedKernel === 'biw' && '鈥?鏈夐檺鏀拺\n鈥?骞虫粦浜屾\n鈥?鏁堢巼楂?}
              {selectedKernel === 'triw' && '鈥?鏈夐檺鏀拺\n鈥?骞虫粦涓夋\n鈥?鏇村厜婊?}
              {selectedKernel === 'cos' && '鈥?鏈夐檺鏀拺\n鈥?浣欏鸡鏇茬嚎\n鈥?鍛ㄦ湡鎬?}
              {selectedKernel === 'cos2' && '鈥?鏈夐檺鏀拺\n鈥?浣欏鸡骞虫柟\n鈥?闈炶礋'}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Kernel Shape */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                琛?锛氭牳鍑芥暟褰㈢姸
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
                {kernels[selectedKernel].name}鏍稿嚱鏁板舰鐘讹紙闈㈢Н涓?锛?
              </div>
            </div>

            {/* KDE with Different Kernels */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?3锛氫笉鍚屾牳鍑芥暟鐨凨DE鏁堟灉锛堥涪灏捐姳钀肩墖闀垮害锛?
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
                    钀肩墖闀垮害 (cm)
                  </text>
                  <text x="30" y="165" fontSize="12" fill="#64748b" textAnchor="middle" transform="rotate(-90 30 165)">
                    姒傜巼瀵嗗害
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
                浣跨敤{kernels[selectedKernel].name}鏍稿嚱鏁帮紝甯﹀h={bandwidth}
              </div>
            </div>

            {/* 8 Kernels Comparison Grid */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                琛?锛?绉嶆牳鍑芥暟褰㈢姸瀵规瘮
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
                鏍稿嚱鏁扮壒鎬у姣?
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="px-2 py-2 text-left">鏍稿嚱鏁?/th>
                      <th className="px-2 py-2 text-center">鏀拺</th>
                      <th className="px-2 py-2 text-center">骞虫粦搴?/th>
                      <th className="px-2 py-2 text-center">璁＄畻澶嶆潅搴?/th>
                      <th className="px-2 py-2 text-center">甯哥敤绋嬪害</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.gau.color }}>鈼?/span> Gaussian</td>
                      <td className="px-2 py-2 text-center">鏃犻檺</td>
                      <td className="px-2 py-2 text-center">鈽呪槄鈽?/td>
                      <td className="px-2 py-2 text-center">涓?/td>
                      <td className="px-2 py-2 text-center">鈽呪槄鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.epa.color }}>鈼?/span> Epanechnikov</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                      <td className="px-2 py-2 text-center">浣?/td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.uni.color }}>鈼?/span> Uniform</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                      <td className="px-2 py-2 text-center">鏋佷綆</td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.tri.color }}>鈼?/span> Triangular</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                      <td className="px-2 py-2 text-center">浣?/td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.biw.color }}>鈼?/span> Biweight</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                      <td className="px-2 py-2 text-center">浣?/td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.triw.color }}>鈼?/span> Triweight</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄鈽?/td>
                      <td className="px-2 py-2 text-center">浣?/td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.cos.color }}>鈼?/span> Cosine</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                      <td className="px-2 py-2 text-center">涓?/td>
                      <td className="px-2 py-2 text-center">鈽?/td>
                    </tr>
                    <tr>
                      <td className="px-2 py-2"><span style={{ color: kernels.cos2.color }}>鈼?/span> Cosine2</td>
                      <td className="px-2 py-2 text-center">[-1,1]</td>
                      <td className="px-2 py-2 text-center">鈽呪槄</td>
                      <td className="px-2 py-2 text-center">涓?/td>
                      <td className="px-2 py-2 text-center">鈽?/td>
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
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>涓や釜蹇呰鏉′欢</strong> 鈥?瀵圭О鎬(x)=K(-x)锛岄潰绉负1</li>
          <li><strong>Gaussian鏈€甯哥敤</strong> 鈥?鏃犻檺鏀拺锛屾渶鍏夋粦</li>
          <li><strong>Epanechnikov鏈€浼?/strong> 鈥?MSE鏈€灏忥紝鐞嗚涓婃渶浣?/li>
          <li><strong>鏈夐檺vs鏃犻檺鏀拺</strong> 鈥?Gaussian鏃犻檺锛屽叾浠?绉嶆湁闄?/li>
          <li><strong>瀹為檯褰卞搷鏈夐檺</strong> 鈥?涓嶅悓鏍稿嚱鏁扮粨鏋滅浉浼硷紝甯﹀h鏇撮噸瑕?/li>
          <li><strong>閫夋嫨寤鸿</strong> 鈥?瀹炶返涓璆aussian鍗冲彲锛岃绠楁柟渚?/li>
        </ul>
      </div>
    </div>
  );
}
