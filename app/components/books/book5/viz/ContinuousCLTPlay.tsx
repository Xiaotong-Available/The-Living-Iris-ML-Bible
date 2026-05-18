'use client';
import { useState, useEffect } from 'react';

export default function ContinuousCLTPlay() {
  const [n, setN] = useState(10); // Sample size per trial
  const [K, setK] = useState(1000); // Number of trials
  const [means, setMeans] = useState<number[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  // Generate bimodal distribution sample
  const generateBimodalSample = () => {
    // Bimodal: mixture of two normal distributions
    // 50% from N(-5, 2^2) and 50% from N(10, 3^2)
    if (Math.random() < 0.5) {
      // First mode: N(-5, 4)
      return -5 + Math.sqrt(4) * (Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3);
    } else {
      // Second mode: N(10, 9)
      return 10 + Math.sqrt(9) * (Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3);
    }
  };

  // Simulate sampling
  const simulate = () => {
    setIsSimulating(true);
    const newMeans: number[] = [];
    
    for (let k = 0; k < K; k++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += generateBimodalSample();
      }
      newMeans.push(sum / n);
    }
    
    setMeans(newMeans);
    setIsSimulating(false);
  };

  useEffect(() => {
    simulate();
  }, [n, K]);

  // Calculate statistics
  const mean = means.length > 0 ? means.reduce((a, b) => a + b, 0) / means.length : 0;
  const variance = means.length > 0 
    ? means.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / means.length 
    : 0;
  const std = Math.sqrt(variance);
  
  // Theoretical values
  const theoreticalMean = 2.5; // 0.5*(-5) + 0.5*(10) = 2.5
  const theoreticalVar = 0.5 * (4 + 25) + 0.5 * (9 + 100) - Math.pow(theoreticalMean, 2); // ≈ 60.25
  const theoreticalSE = Math.sqrt(theoreticalVar / n);

  // Create histogram
  const createHistogram = (data: number[], bins: number = 40) => {
    if (data.length === 0) return [];
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const histogram = new Array(bins).fill(0);
    
    data.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      if (binIndex >= 0) histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);
    return histogram.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      count,
      height: (count / maxCount) * 100
    }));
  };

  const histData = createHistogram(means);

  // Generate bimodal population for display
  const [populationSamples] = useState(() => {
    const samples = [];
    for (let i = 0; i < 10000; i++) {
      samples.push(generateBimodalSample());
    }
    return samples;
  });
  const populationHist = createHistogram(populationSamples, 50);

  // Calculate SE for different n values
  const seData = Array.from({length: 20}, (_, i) => {
    const nVal = (i + 1) * 5;
    return {
      n: nVal,
      se: Math.sqrt(theoreticalVar / nVal)
    };
  });

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 中心极限定理：连续随机变量（双峰分布）
        </h3>
        <p className="text-sm text-slate-500">Central Limit Theorem: Continuous Bimodal Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">实验参数</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  每次抽取 n = {n} 个样本
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>5</span>
                  <span>100</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  试验次数 K = {K.toLocaleString()}
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={K}
                  onChange={(e) => setK(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>100</span>
                  <span>10k</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[10, 30, 50].map((val) => (
                  <button
                    key={val}
                    onClick={() => setN(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      n === val
                        ? 'bg-purple-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    n={val}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[100, 1000, 10000].map((val) => (
                  <button
                    key={val}
                    onClick={() => setK(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      K === val
                        ? 'bg-indigo-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    K={val >= 1000 ? `${val/1000}k` : val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={simulate}
            disabled={isSimulating}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-600 transition disabled:opacity-50"
          >
            {isSimulating ? '模拟中...' : '🔄 重新模拟'}
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div className="font-bold mb-2">📊 统计量</div>
              <div className="bg-white rounded p-2">
                <div className="text-[10px] text-slate-500">观测均值</div>
                <div className="font-mono">{mean.toFixed(3)}</div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-[10px] text-slate-500">观测标准差</div>
                <div className="font-mono">{std.toFixed(3)}</div>
              </div>
              <div className="bg-blue-50 rounded p-2">
                <div className="text-[10px] text-slate-500">理论SE</div>
                <div className="font-mono">{theoreticalSE.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Original Distribution (Figure 9) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图9. 原始双峰分布（不是正态分布）
              </h4>
              
              <div className="h-48 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {populationHist.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-red-500 to-orange-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                这个分布有<strong className="text-red-600">双峰</strong>，显然不是正态分布
              </div>
            </div>

            {/* Sample Means Distribution (Figure 10) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图10. 样本均值 X̄ 的分布（n={n}, K={K}）
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {histData.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-purple-500 to-indigo-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count} samples`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                随着K增大，分布逐渐趋向<strong className="text-green-600">正态分布</strong>
              </div>
            </div>

            {/* K Comparison (Figure 11) */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-800 mb-3 text-sm">
                图11. 随着试验次数增大，均值分布逐渐趋向正态
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                {[100, 1000, 10000].map((kVal) => (
                  <div
                    key={kVal}
                    onClick={() => setK(kVal)}
                    className={`bg-white rounded p-3 cursor-pointer transition ${
                      K === kVal ? 'ring-2 ring-green-500' : 'hover:bg-green-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-green-700">K = {kVal >= 1000 ? `${kVal/1000}k` : kVal}</div>
                      <div className="text-xs text-slate-600 mt-1">
                        {kVal === 100 ? '初现形态' : kVal === 1000 ? '趋势明显' : '接近正态'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SE vs n (Figure 12) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图12. 标准误SE随n变化
              </h4>
              
              <div className="h-48 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
                  {/* Axes */}
                  <line x1="40" y1="180" x2="380" y2="180" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="2" />
                  
                  {/* Y-axis labels */}
                  <text x="30" y="25" fontSize="10" fill="#64748b" textAnchor="end">3</text>
                  <text x="30" y="85" fontSize="10" fill="#64748b" textAnchor="end">2</text>
                  <text x="30" y="145" fontSize="10" fill="#64748b" textAnchor="end">1</text>
                  <text x="30" y="185" fontSize="10" fill="#64748b" textAnchor="end">0</text>
                  
                  {/* X-axis labels */}
                  <text x="40" y="195" fontSize="10" fill="#64748b" textAnchor="middle">0</text>
                  <text x="210" y="195" fontSize="10" fill="#64748b" textAnchor="middle">50</text>
                  <text x="380" y="195" fontSize="10" fill="#64748b" textAnchor="middle">100</text>
                  
                  {/* Axis labels */}
                  <text x="210" y="15" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">SE</text>
                  <text x="390" y="185" fontSize="12" fill="#334155" textAnchor="start">n</text>
                  
                  {/* Plot line */}
                  <polyline
                    points={seData.map((d, i) => `${40 + d.n * 3.4},${180 - d.se * 50}`).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                  />
                  
                  {/* Current point */}
                  <circle
                    cx={40 + n * 3.4}
                    cy={180 - theoreticalSE * 50}
                    r="5"
                    fill="#ef4444"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                SE随着n增大不断减小，遵循 SE = σ/√n
              </div>
            </div>

            {/* Theory Box */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">💡 关键观察</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-2">
                  <div className="bg-blue-50 rounded p-3 text-xs">
                    <strong>图9：</strong>原始分布是<strong>双峰分布</strong>，明显不是正态分布
                  </div>
                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    <strong>图10：</strong>每次抽取n={n}个样本，重复K次<br/>
                    随着K增大，样本均值的分布逐渐趋向<strong>正态分布</strong>
                  </div>
                  <div className="bg-green-50 rounded p-3 text-xs">
                    <strong>图11：</strong>K = 100时初现形态，K = 10000时接近完美正态分布
                  </div>
                  <div className="bg-purple-50 rounded p-3 text-xs">
                    <strong>图12：</strong>标准误SE随n增大而减小<br/>
                    n越大，估计越精确，分布越"瘦"
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-200">
                <strong>Python代码：</strong><br/>
                <span className="text-green-400 font-mono">Bk5_Ch16_02.py</span> 绘制图9、图10、图11、图12。
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>原始分布非正态</strong> — 双峰分布，明显偏离正态</li>
          <li><strong>均值趋向正态</strong> — 无论原始分布如何，均值都趋向正态</li>
          <li><strong>K增大看趋势</strong> — 试验次数越多，正态趋势越明显</li>
          <li><strong>n增大降SE</strong> — 样本量越大，标准误越小，估计越准确</li>
          <li><strong>图12曲线</strong> — SE = σ/√n，双曲线形状</li>
        </ul>
      </div>
    </div>
  );
}
