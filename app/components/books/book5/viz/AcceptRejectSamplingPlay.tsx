'use client';
import { useState, useEffect } from 'react';

export default function AcceptRejectSamplingPlay() {
  const [sampleSize, setSampleSize] = useState(2000);
  const [samples, setSamples] = useState<{x: number, y: number, accepted: boolean}[]>([]);
  
  // Target distribution: a custom PDF similar to Figure 10
  // Using a mixture of two normal distributions
  const targetPDF = (x: number) => {
    const pdf1 = Math.exp(-0.5 * Math.pow((x + 1.5) / 0.8, 2)) / (0.8 * Math.sqrt(2 * Math.PI));
    const pdf2 = Math.exp(-0.5 * Math.pow((x - 1) / 1.2, 2)) / (1.2 * Math.sqrt(2 * Math.PI));
    return 0.6 * pdf1 + 0.4 * pdf2;
  };
  
  // Find maximum of target PDF for visualization
  const maxPDF = 0.5; // Approximate maximum
  
  // Proposal distribution: uniform over [-4, 4]
  const xMin = -4;
  const xMax = 4;
  
  // Generate samples using accept-reject method
  const generateSamples = () => {
    const newSamples: {x: number, y: number, accepted: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      // Generate uniform random x in [xMin, xMax]
      const x = xMin + Math.random() * (xMax - xMin);
      // Generate uniform random y in [0, maxPDF]
      const y = Math.random() * maxPDF;
      
      // Accept if y <= f(x)
      const fx = targetPDF(x);
      const accepted = y <= fx;
      
      newSamples.push({ x, y, accepted });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  const acceptedSamples = samples.filter(s => s.accepted);
  const rejectedSamples = samples.filter(s => !s.accepted);
  const acceptanceRate = (acceptedSamples.length / samples.length) * 100;

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          ✂️ 接受-拒绝抽样法
        </h3>
        <p className="text-sm text-slate-500">Accept-Reject Sampling Method</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">样本数量</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize.toLocaleString()}
              </label>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[1000, 2000, 3000, 5000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-teal-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {size.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateSamples}
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-teal-600 hover:to-cyan-600 transition"
          >
            🔄 重新抽样
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>辅助分布：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                Uniform[-4, 4] × [0, 0.5]
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>接受率：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                {acceptanceRate.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Method Overview */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">方法概述</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    随机变量X的概率密度函数为 f_X(x)，但是 f_X(x) <strong>不可以直接抽样</strong>。<br/>
                    我们可以采用<strong>接受-拒绝抽样法</strong>。
                  </p>
                  <div className="bg-blue-50 rounded p-3 mt-2">
                    <strong>适用场景：</strong><br/>
                    概率密度函数复杂、不能直接抽样的情况
                  </div>
                </div>
              </div>
            </div>

            {/* Basic Idea */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">基本思想</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="bg-purple-50 rounded p-3">
                    <strong>1. 生成辅助分布</strong><br/>
                    <p className="text-xs mt-1">
                      生成一个<strong>辅助分布</strong> (proposal distribution)，<br/>
                      并利用这个分布来生成随机数。
                    </p>
                  </div>

                  <div className="bg-pink-50 rounded p-3">
                    <strong>2. 计算接受率</strong><br/>
                    <p className="text-xs mt-1">
                      计算目标概率分布在该点处的概率密度，<br/>
                      并将其除以辅助分布在该点处的概率密度，<br/>
                      得到<strong>接受率</strong> (acceptance ratio)。
                    </p>
                  </div>

                  <div className="bg-purple-50 rounded p-3">
                    <strong>3. 判断接受或拒绝</strong><br/>
                    <p className="text-xs mt-1">
                      随机生成一个介于0和1之间的均匀分布的随机数，<br/>
                      如果这个随机数小于接受率，则<strong>接受</strong>这个样本，<br/>
                      否则<strong>拒绝</strong>。重复此过程，直到生成足够多的样本。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Figure 10-13 Explanation */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">图10-13：可视化过程</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-blue-600 mb-2 text-xs">图10. 目标概率密度函数</div>
                  <div className="text-xs text-blue-600">
                    <div className="bg-blue-50 rounded p-2">
                      给定随机变量X的概率密度函数 f_X(x)。<br/>
                      显然没有"现成"的随机数发生器能够直接生成满足 f_X(x) 的随机数。
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">图11. 生成连续均匀分布随机数</div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      首先生成连续均匀分布随机数。<br/>
                      在矩形区域 [x_min, x_max] × [0, y_max] 内均匀采样。
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 mb-2 text-xs">图12. "剪裁"连续均匀分布随机数</div>
                  <div className="text-xs text-green-600">
                    <div className="bg-green-50 rounded p-2">
                      简单来说，接受-拒绝抽样法就是在图11中<strong>"剪裁"</strong>得到形似图10的部分，<br/>
                      并<strong>"接受"</strong>这些随机数。
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-teal-600 mb-2 text-xs">图13. "接受" vs "拒绝"部分随机数</div>
                  <div className="text-xs text-teal-600">
                    <div className="bg-teal-50 rounded p-2">
                      用直方图可视化"拒绝"和"接受"部分的随机数。<br/>
                      浅蓝色部分矩形构成形状形似图10中的 f_X(x)。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulation Results */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">抽样结果统计</div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-amber-600">总样本数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-green-50 rounded p-2 text-center border-2 border-green-400">
                    <div className="text-xs text-green-600">接受样本</div>
                    <div className="font-mono text-lg text-green-700">{acceptedSamples.length.toLocaleString()}</div>
                    <div className="text-[10px] text-green-500">浅蓝色</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">拒绝样本</div>
                    <div className="font-mono text-lg text-red-700">{rejectedSamples.length.toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">深色</div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">接受率：</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    {acceptanceRate.toFixed(2)}%
                  </div>
                  <div className="text-xs text-center mt-2">
                    = {acceptedSamples.length} / {sampleSize} × 100%
                  </div>
                </div>
              </div>
            </div>

            {/* Advantages and Disadvantages */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">优点与缺点</div>
              
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 mb-2 text-xs">✓ 优点</div>
                  <div className="text-xs text-green-700 space-y-1">
                    <div className="bg-green-50 rounded p-2">
                      • <strong>简单易用</strong><br/>
                      算法原理直观，容易理解和实现
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      • <strong>适用范围广</strong><br/>
                      可以应用于各种不同的概率分布
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-red-600 mb-2 text-xs">✗ 缺点</div>
                  <div className="text-xs text-red-700 space-y-1">
                    <div className="bg-red-50 rounded p-2">
                      • <strong>效率可能较低</strong><br/>
                      需要进行接受和拒绝的判断
                    </div>
                    <div className="bg-red-50 rounded p-2">
                      • <strong>辅助分布选择重要</strong><br/>
                      对样本生成的效率和精度影响大
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Visualization Description */}
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">📊 可视化说明</div>
              <div className="text-xs text-cyan-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong className="text-green-600">接受的样本（绿色）：</strong><br/>
                    点在目标PDF曲线下方，y ≤ f_X(x)
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong className="text-red-600">拒绝的样本（红色）：</strong><br/>
                    点在目标PDF曲线上方，y &gt; f_X(x)
                  </div>
                </div>
                <div className="bg-cyan-100 rounded p-3 mt-2">
                  <strong>观察：</strong><br/>
                  接受的样本在x轴上的分布会逐渐逼近目标概率密度函数 f_X(x)。<br/>
                  图13的直方图浅蓝色部分形状会形似图10的目标PDF。
                </div>
              </div>
            </div>

            {/* Sample Data */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">🔢 前10个样本示例</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">序号</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">f_X(x)</th>
                      <th className="px-2 py-1 text-center">判断</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const fx = targetPDF(sample.x);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{fx.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.accepted ? 'text-green-600' : 'text-red-600'}`}>
                            {sample.accepted ? '✓ 接受' : '✗ 拒绝'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Future Reference */}
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-2 text-sm">📖 后续应用</div>
              <div className="text-xs text-purple-600">
                我们将在本书<strong>第22章</strong>用到接受-拒绝抽样法。
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>问题场景</strong> — 目标PDF复杂，无法直接抽样</li>
          <li><strong>辅助分布</strong> — 生成易于采样的均匀分布</li>
          <li><strong>剪裁思想</strong> — 从均匀分布中"剪裁"出目标分布</li>
          <li><strong>接受条件</strong> — y ≤ f_X(x)则接受，否则拒绝</li>
          <li><strong>效率考量</strong> — 接受率越高，效率越高</li>
          <li><strong>图形直观</strong> — 图10-13完整展示了整个过程</li>
        </ul>
      </div>
    </div>
  );
}
