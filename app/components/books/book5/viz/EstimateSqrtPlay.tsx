'use client';
import { useState, useEffect } from 'react';

export default function EstimateSqrtPlay() {
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<number[]>([]);
  const [squaredSamples, setSquaredSamples] = useState<number[]>([]);
  
  const trueSqrt2 = Math.sqrt(2);
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: number[] = [];
    const newSquaredSamples: number[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const sample = Math.random() * 2; // [0, 2)
      newSamples.push(sample);
      newSquaredSamples.push(sample * sample);
    }
    
    setSamples(newSamples);
    setSquaredSamples(newSquaredSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count samples less than sqrt(2)
  const countLessThanSqrt2 = samples.filter(x => x < trueSqrt2).length;
  const countSquaredLessThan2 = squaredSamples.filter(x => x < 2).length;
  
  // Estimate sqrt(2) using direct method
  const estimateDirect = 2 * (countLessThanSqrt2 / sampleSize);
  
  // Estimate sqrt(2) using square trick
  const estimateSquare = Math.sqrt(2 * (countSquaredLessThan2 / sampleSize));
  
  // Error calculation
  const errorDirect = Math.abs(estimateDirect - trueSqrt2);
  const errorSquare = Math.abs(estimateSquare - trueSqrt2);
  const errorPercentDirect = (errorDirect / trueSqrt2) * 100;
  const errorPercentSquare = (errorSquare / trueSqrt2) * 100;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎲 蒙特卡洛估算√2
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Estimation of Square Root of 2</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">样本大小</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {sampleSize.toLocaleString()}
              </label>
              <input
                type="range"
                min="100"
                max="50000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[1000, 5000, 10000, 50000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-amber-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-600 transition"
          >
            🔄 重新生成
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>真实值：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                √2 = {trueSqrt2.toFixed(6)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Method 1: Direct (needs sqrt(2) known) */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">方法1：直接估算（理论方法，需要已知√2）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-blue-600 mb-2">
                    <strong>原理：</strong>在[0, 2]范围内生成随机数，统计小于√2的比例
                  </div>
                  <div className="bg-blue-50 rounded p-2 font-mono text-xs">
                    概率 P(x &lt; √2) = √2 / 2<br/>
                    √2 = 2 × P(x &lt; √2)
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">样本总数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">x &lt; √2</div>
                    <div className="font-mono text-lg">{countLessThanSqrt2.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-blue-600">比例</div>
                    <div className="font-mono text-lg">{(countLessThanSqrt2/sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3">
                  <div className="text-xs text-blue-700 mb-1">估算结果：</div>
                  <div className="font-mono text-center text-2xl font-bold">
                    √2 ≈ {estimateDirect.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    误差：{errorDirect.toFixed(6)} ({errorPercentDirect.toFixed(3)}%)
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-2 text-xs text-amber-700">
                  <strong>问题：</strong>这个方法需要事先知道√2来判断x是否小于√2，形成循环论证！
                </div>
              </div>
            </div>

            {/* Method 2: Square Trick (practical method) */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">⭐ 方法2：平方技巧（实用方法，图1所示）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-purple-600 mb-2">
                    <strong>核心思想：</strong>由于√2未知，采用平方技巧避免循环论证
                  </div>
                  <div className="bg-purple-50 rounded p-3 font-mono text-xs space-y-1">
                    <div>在[0, 2]生成随机数x</div>
                    <div>计算x² = x × x</div>
                    <div>统计x² &lt; 2的比例</div>
                    <div className="text-purple-700 font-bold mt-2">
                      P(x² &lt; 2) = P(x &lt; √2) = √2 / 2
                    </div>
                    <div className="text-purple-700 font-bold">
                      √2 = √[2 × P(x² &lt; 2)]
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">样本总数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">x² &lt; 2</div>
                    <div className="font-mono text-lg">{countSquaredLessThan2.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-purple-600">比例</div>
                    <div className="font-mono text-lg">{(countSquaredLessThan2/sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3 border-2 border-purple-400">
                  <div className="text-xs text-purple-700 mb-1">估算结果：</div>
                  <div className="font-mono text-center text-2xl font-bold text-purple-700">
                    √2 ≈ {estimateSquare.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    误差：{errorSquare.toFixed(6)} ({errorPercentSquare.toFixed(3)}%)
                  </div>
                </div>

                <div className="bg-green-100 rounded p-2 text-xs text-green-700">
                  <strong>✅ 优势：</strong>不需要事先知道√2！只需判断x²是否小于2（已知）。
                </div>
              </div>
            </div>

            {/* Visualization Explanation */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">📊 图1解释：平方技巧可视化</div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="font-bold">原始空间：x ∈ [0, 2]</div>
                    <div className="bg-indigo-50 rounded p-2">
                      区间长度：2<br/>
                      目标区间：[0, √2]<br/>
                      目标长度：√2<br/>
                      概率：√2 / 2
                    </div>
                    <div className="text-red-600">
                      问题：√2未知，无法判断
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="text-xs text-indigo-600 space-y-2">
                    <div className="font-bold">平方空间：x² ∈ [0, 4]</div>
                    <div className="bg-purple-50 rounded p-2">
                      区间长度：4（理论）<br/>
                      实际最大：2² = 4<br/>
                      目标区间：[0, 2]<br/>
                      目标长度：2（已知！）
                    </div>
                    <div className="text-green-600 font-bold">
                      ✅ 可以判断x² &lt; 2
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Convergence */}
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-3 text-sm">📈 收敛性分析</div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>样本量与精度：</strong><br/>
                  随着样本量增加，估算值会逐渐收敛到真实值√2 = 1.414214...
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>当前样本量：</strong><br/>
                    {sampleSize.toLocaleString()}
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>估算精度：</strong><br/>
                    {errorPercentSquare.toFixed(3)}% 误差
                  </div>
                </div>
                <div className="bg-blue-100 rounded p-2">
                  💡 尝试增加样本量（如50000），观察误差如何减小
                </div>
              </div>
            </div>

            {/* Sample Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">🔢 前10个样本示例</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">序号</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">x²</th>
                      <th className="px-2 py-1 text-center">x &lt; √2?</th>
                      <th className="px-2 py-1 text-center">x² &lt; 2?</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((x, idx) => (
                      <tr key={idx} className="border-t border-slate-200">
                        <td className="px-2 py-1">{idx + 1}</td>
                        <td className="px-2 py-1 text-right">{x.toFixed(4)}</td>
                        <td className="px-2 py-1 text-right">{squaredSamples[idx].toFixed(4)}</td>
                        <td className={`px-2 py-1 text-center ${x < trueSqrt2 ? 'text-green-600' : 'text-red-600'}`}>
                          {x < trueSqrt2 ? '✓' : '✗'}
                        </td>
                        <td className={`px-2 py-1 text-center ${squaredSamples[idx] < 2 ? 'text-green-600' : 'text-red-600'}`}>
                          {squaredSamples[idx] < 2 ? '✓' : '✗'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>平方技巧</strong> — 通过x²变换，将未知值√2转化为已知值2</li>
          <li><strong>概率等价</strong> — P(x &lt; √2) = P(x² &lt; 2)，两个事件概率相同</li>
          <li><strong>蒙特卡洛核心</strong> — 用频率估计概率，样本量越大越准确</li>
          <li><strong>实用性</strong> — 方法2不需要预先知道答案，可以真正用于估算</li>
          <li><strong>代码文件</strong> — Bk5_Ch15_01.py 实现了这个估算过程</li>
        </ul>
      </div>
    </div>
  );
}
