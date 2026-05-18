'use client';
import { useState, useEffect } from 'react';

export default function RandomNumberGeneratorPlay() {
  const [distribution, setDistribution] = useState<'uniform' | 'normal' | 'exponential' | 'binomial'>('uniform');
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<number[]>([]);
  
  // Generate random samples based on distribution
  const generateSamples = () => {
    const newSamples: number[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      let sample = 0;
      
      switch (distribution) {
        case 'uniform':
          // Uniform distribution [0, 1)
          sample = Math.random();
          break;
        case 'normal':
          // Box-Muller transform for normal distribution
          const u1 = Math.random();
          const u2 = Math.random();
          sample = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          break;
        case 'exponential':
          // Exponential distribution with lambda = 1
          sample = -Math.log(1 - Math.random());
          break;
        case 'binomial':
          // Binomial distribution n=10, p=0.5
          let sum = 0;
          for (let j = 0; j < 10; j++) {
            sum += Math.random() < 0.5 ? 1 : 0;
          }
          sample = sum;
          break;
      }
      
      newSamples.push(sample);
    }
    
    setSamples(newSamples);
  };
  
  // Generate on mount and when distribution/sampleSize changes
  useEffect(() => {
    generateSamples();
  }, [distribution, sampleSize]);
  
  // Calculate statistics
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const variance = samples.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / samples.length;
  const stdDev = Math.sqrt(variance);
  const min = Math.min(...samples);
  const max = Math.max(...samples);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎲 伪随机数生成器演示
        </h3>
        <p className="text-sm text-slate-500">Pseudo-Random Number Generator Demo</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">分布类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => setDistribution('uniform')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'uniform'
                    ? 'bg-blue-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                均匀分布 Uniform
              </button>
              <button
                onClick={() => setDistribution('normal')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'normal'
                    ? 'bg-green-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                正态分布 Normal
              </button>
              <button
                onClick={() => setDistribution('exponential')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'exponential'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                指数分布 Exponential
              </button>
              <button
                onClick={() => setDistribution('binomial')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  distribution === 'binomial'
                    ? 'bg-amber-500 text-white font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                二项分布 Binomial
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">样本大小</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize}
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex gap-2">
                {[100, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs flex-1 ${
                      sampleSize === size
                        ? 'bg-cyan-500 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition"
          >
            🔄 重新生成
          </button>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                统计量
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-xs text-blue-600 mb-1">样本数</div>
                  <div className="font-mono text-lg text-center">{sampleSize}</div>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <div className="text-xs text-green-600 mb-1">均值</div>
                  <div className="font-mono text-lg text-center">{mean.toFixed(3)}</div>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs text-purple-600 mb-1">标准差</div>
                  <div className="font-mono text-lg text-center">{stdDev.toFixed(3)}</div>
                </div>
                <div className="bg-amber-50 rounded p-3">
                  <div className="text-xs text-amber-600 mb-1">最小值</div>
                  <div className="font-mono text-lg text-center">{min.toFixed(3)}</div>
                </div>
                <div className="bg-red-50 rounded p-3">
                  <div className="text-xs text-red-600 mb-1">最大值</div>
                  <div className="font-mono text-lg text-center">{max.toFixed(3)}</div>
                </div>
              </div>
            </div>

            {/* Distribution Info */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">当前分布信息</div>
              
              {distribution === 'uniform' && (
                <div className="text-xs text-cyan-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>均匀分布 U(0, 1)：</strong><br/>
                    • numpy.random.uniform()<br/>
                    • numpy.random.random()<br/>
                    • 理论均值：0.5<br/>
                    • 理论标准差：≈0.289
                  </div>
                  <div className="bg-white rounded p-3">
                    所有值在[0, 1)区间内等概率出现
                  </div>
                </div>
              )}
              
              {distribution === 'normal' && (
                <div className="text-xs text-green-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>标准正态分布 N(0, 1)：</strong><br/>
                    • numpy.random.normal()<br/>
                    • numpy.random.randn()<br/>
                    • 理论均值：0<br/>
                    • 理论标准差：1
                  </div>
                  <div className="bg-white rounded p-3">
                    钟形曲线，68%数据在±1σ内
                  </div>
                </div>
              )}
              
              {distribution === 'exponential' && (
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>指数分布 Exp(λ=1)：</strong><br/>
                    • numpy.random.exponential()<br/>
                    • 理论均值：1<br/>
                    • 理论标准差：1
                  </div>
                  <div className="bg-white rounded p-3">
                    右偏分布，常用于等待时间建模
                  </div>
                </div>
              )}
              
              {distribution === 'binomial' && (
                <div className="text-xs text-amber-600 space-y-2">
                  <div className="bg-white rounded p-3">
                    <strong>二项分布 B(n=10, p=0.5)：</strong><br/>
                    • numpy.random.binomial()<br/>
                    • 理论均值：5<br/>
                    • 理论标准差：≈1.58
                  </div>
                  <div className="bg-white rounded p-3">
                    离散分布，10次试验中成功次数
                  </div>
                </div>
              )}
            </div>

            {/* Sample Display */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-3 text-sm">前20个样本值</div>
              <div className="grid grid-cols-5 gap-2">
                {samples.slice(0, 20).map((sample, idx) => (
                  <div key={idx} className="bg-white rounded p-2 text-center font-mono text-xs">
                    {sample.toFixed(3)}
                  </div>
                ))}
              </div>
            </div>

            {/* NumPy Functions Reference */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">NumPy常用随机函数</div>
              <div className="text-xs text-indigo-600 space-y-1">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.uniform()</code> - 均匀分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.normal()</code> - 正态分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.exponential()</code> - 指数分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.binomial()</code> - 二项分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.poisson()</code> - 泊松分布
                  </div>
                  <div className="bg-white rounded p-2">
                    <code className="text-[10px]">random.beta()</code> - 贝塔分布
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键概念：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>伪随机数</strong> — 由算术方法产生，确定性但看似随机</li>
          <li><strong>种子(seed)</strong> — 设置种子可以重现相同的随机序列</li>
          <li><strong>大数定律</strong> — 样本量越大，样本统计量越接近理论值</li>
          <li><strong>蒙特卡洛</strong> — 基于大量随机样本进行数值计算和模拟</li>
        </ul>
      </div>
    </div>
  );
}
