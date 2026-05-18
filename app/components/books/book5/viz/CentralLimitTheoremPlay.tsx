'use client';
import { useState, useEffect } from 'react';

export default function CentralLimitTheoremPlay() {
  const [n, setN] = useState(5); // Number of dice per throw
  const [K, setK] = useState(1000); // Number of throws
  const [means, setMeans] = useState<number[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  // Simulate rolling n dice K times
  const simulate = () => {
    setIsSimulating(true);
    const newMeans: number[] = [];
    
    for (let k = 0; k < K; k++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += Math.floor(Math.random() * 6) + 1; // Roll a die (1-6)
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
  const theoreticalMean = 3.5; // E[X] for single die
  const theoreticalVar = 35/12; // Var[X] for single die ≈ 2.917
  const theoreticalSE = Math.sqrt(theoreticalVar / n);

  // Create histogram
  const createHistogram = (data: number[], bins: number = 30) => {
    const min = 1;
    const max = 6;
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

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎲 中心极限定理演示：掷骰子实验
        </h3>
        <p className="text-sm text-slate-500">Central Limit Theorem: Dice Rolling Simulation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">实验参数</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  每次抛 n = {n} 枚骰子
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>1</span>
                  <span>30</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  一共抛 K = {K.toLocaleString()} 次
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
                {[5, 10, 20].map((val) => (
                  <button
                    key={val}
                    onClick={() => setN(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      n === val
                        ? 'bg-green-500 text-white font-semibold'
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
                        ? 'bg-emerald-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition disabled:opacity-50"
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
            {/* Histogram */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                样本均值 X̄ 的分布（共{K}次实验）
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {histData.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-green-500 to-emerald-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count} samples`}
                    />
                  ))}
                </div>
                
                {/* X-axis */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 text-xs text-slate-600">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                随着K增大，分布逐渐趋向正态分布
              </div>
            </div>

            {/* Theory Box */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">📐 中心极限定理（公式2）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-3">
                  <div className="font-mono text-center">
                    X̄ = (1/n)Σ Xₖ ~ N(μ, σ²/n)
                  </div>
                  
                  <div className="bg-blue-50 rounded p-3 text-xs">
                    <strong>单个骰子：</strong><br/>
                    • 期望 E[X] = (1+2+3+4+5+6)/6 = 3.5<br/>
                    • 方差 Var[X] = 35/12 ≈ 2.917<br/>
                    • 标准差 σ ≈ 1.708
                  </div>

                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    <strong>n枚骰子平均值：</strong><br/>
                    • 期望 E[X̄] = μ = 3.5（不变）<br/>
                    • 标准误 SE = σ/√n = {theoreticalSE.toFixed(3)}<br/>
                    • n越大，SE越小，分布越"瘦"
                  </div>

                  <div className="bg-blue-100 rounded p-3 text-xs font-bold text-center">
                    注意：以上结论和 Xₖ 服从任何分布无关！
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Grid */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-800 mb-3 text-sm">🔍 不同n值的对比（图6, 7, 8）</div>
              
              <div className="grid grid-cols-3 gap-3">
                {[5, 10, 20].map((nVal) => (
                  <div
                    key={nVal}
                    onClick={() => setN(nVal)}
                    className={`bg-white rounded p-3 cursor-pointer transition ${
                      n === nVal ? 'ring-2 ring-green-500' : 'hover:bg-green-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-green-700">n = {nVal}</div>
                      <div className="text-xs text-slate-600 mt-1">
                        SE = {Math.sqrt(theoreticalVar / nVal).toFixed(3)}
                      </div>
                      <div className="mt-2 h-12 bg-slate-100 rounded flex items-end justify-center">
                        <div 
                          className="bg-green-400 rounded-t"
                          style={{ 
                            width: '60%',
                            height: `${100 / (nVal / 5)}%`
                          }}
                        />
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {nVal === 5 ? '较宽' : nVal === 10 ? '中等' : '较窄'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs text-green-700 bg-green-100 rounded p-2">
                <strong>观察：</strong>随着n增大，直方图逐渐变"瘦"，SE减小
              </div>
            </div>

            {/* Standard Error Explanation */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3 text-sm">📏 标准误 (Standard Error, SE)</h4>
              
              <div className="text-sm text-slate-600 space-y-2">
                <div className="bg-amber-50 rounded p-3">
                  <div className="font-mono text-center mb-2">
                    SE = σ / √n
                  </div>
                  <div className="text-xs">
                    <strong>标准误</strong>衡量样本均值估计总体均值的精确程度：<br/>
                    • SE越小，估计越准确<br/>
                    • n越大，SE越小<br/>
                    • 要使SE减半，需要4倍样本量
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-blue-50 rounded p-2">
                    <strong>理论SE：</strong>
                    <div className="font-mono mt-1">{theoreticalSE.toFixed(4)}</div>
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>观测标准差：</strong>
                    <div className="font-mono mt-1">{std.toFixed(4)}</div>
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
          <li><strong>中心极限定理</strong> — n个独立同分布随机变量的均值趋向正态分布</li>
          <li><strong>与原分布无关</strong> — 无论单个变量服从什么分布，均值都趋向正态</li>
          <li><strong>标准误SE</strong> — 随√n减小，n越大估计越准确</li>
          <li><strong>"上帝视角"</strong> — 正态分布像宇宙终极分布</li>
          <li><strong>实际应用</strong> — 游标卡尺反复测量，误差服从正态分布</li>
        </ul>
      </div>
    </div>
  );
}
