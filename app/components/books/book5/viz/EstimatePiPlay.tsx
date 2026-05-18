'use client';
import { useState, useEffect } from 'react';

export default function EstimatePiPlay() {
  const [sampleSize, setSampleSize] = useState(500);
  const [samples, setSamples] = useState<{x: number, y: number, inside: boolean}[]>([]);
  const [history, setHistory] = useState<{n: number, pi: number}[]>([]);
  
  const truePi = Math.PI;
  
  // Generate random samples in a square [-1, 1] x [-1, 1]
  const generateSamples = () => {
    const newSamples: {x: number, y: number, inside: boolean}[] = [];
    const newHistory: {n: number, pi: number}[] = [];
    let insideCount = 0;
    
    for (let i = 0; i < sampleSize; i++) {
      const x = Math.random() * 2 - 1; // [-1, 1]
      const y = Math.random() * 2 - 1; // [-1, 1]
      const distance = Math.sqrt(x * x + y * y);
      const inside = distance <= 1;
      
      if (inside) insideCount++;
      
      newSamples.push({ x, y, inside });
      
      // Record history every 10 samples
      if ((i + 1) % 10 === 0) {
        const piEstimate = 4 * (insideCount / (i + 1));
        newHistory.push({ n: i + 1, pi: piEstimate });
      }
    }
    
    setSamples(newSamples);
    setHistory(newHistory);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points inside circle
  const countInside = samples.filter(s => s.inside).length;
  const estimatedPi = 4 * (countInside / sampleSize);
  
  const error = Math.abs(estimatedPi - truePi);
  const errorPercent = (error / truePi) * 100;

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 蒙特卡洛估算圆周率π
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Estimation of Pi</p>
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
                max="10000"
                step="100"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[500, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-rose-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-600 transition"
          >
            🔄 重新生成
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>真实值：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                π = {truePi.toFixed(6)}
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>图4对应：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                n = 500
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Area Ratio Formula */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">面积比例关系（公式8）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    A_circle / A_square = π / 4
                  </div>
                  <div className="text-xs text-slate-600 mt-2">
                    圆面积 / 正方形面积 = π / 4
                  </div>
                </div>
              </div>
            </div>

            {/* Pi Formula */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">圆周率计算公式（公式9）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-xl font-bold text-purple-700">
                    π = 4 × (A_circle / A_square)
                  </div>
                  <div className="text-sm text-slate-600 mt-3">
                    π = 4 × (圆内点数 / 总点数)
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-300">
              <div className="font-bold text-rose-700 mb-3 text-sm">蒙特卡洛方法（图4）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-rose-600 space-y-2">
                    <p><strong>原理：</strong></p>
                    <div className="bg-rose-50 rounded p-2">
                      1. 在正方形 [-1, 1] × [-1, 1] 内随机生成点<br/>
                      2. 判断点到原点距离：√(x² + y²) ≤ 1（在单位圆内）<br/>
                      3. 统计圆内点的比例<br/>
                      4. 用公式 π ≈ 4 × (圆内点数 / 总点数)
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">正方形面积</div>
                    <div className="font-mono text-lg">4</div>
                    <div className="text-[10px] text-slate-500">2 × 2</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">样本总数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-rose-600">比例</div>
                    <div className="font-mono text-lg">{(countInside / sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">圆内点</div>
                    <div className="font-mono text-lg text-blue-700">{countInside.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">蓝色点</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">圆外点</div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countInside).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">红色点</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Result */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">π估算结果</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      π ≈ 4 × (圆内点数 / 总点数)
                    </div>
                    <div className="text-lg">
                      π ≈ 4 × ({countInside} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">蒙特卡洛估算π：</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    π ≈ {estimatedPi.toFixed(6)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">精度分析</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-rose-50 rounded p-3 text-center">
                  <div className="text-xs text-rose-600 mb-1">蒙特卡洛估算</div>
                  <div className="font-mono text-lg">{estimatedPi.toFixed(6)}</div>
                </div>
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">真实值</div>
                  <div className="font-mono text-lg">{truePi.toFixed(6)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">误差</div>
                  <div className="font-mono text-lg">{error.toFixed(6)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-purple-50 rounded p-3 text-xs text-purple-600">
                💡 图4展示n=500时的估算效果，图5展示样本量增加时精度提高
              </div>
            </div>

            {/* Convergence Visualization */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">📈 收敛过程（图5）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-indigo-600 mb-3">
                  随着样本数量增加，π的估算值逐渐收敛到真实值：
                </div>
                
                <div className="grid grid-cols-5 gap-2">
                  {history.filter((_, idx) => idx % Math.max(1, Math.floor(history.length / 5)) === 0).slice(0, 5).map((h, idx) => (
                    <div key={idx} className="bg-indigo-50 rounded p-2 text-center">
                      <div className="text-[10px] text-indigo-500">n={h.n}</div>
                      <div className="font-mono text-xs">{h.pi.toFixed(4)}</div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3 text-xs text-center text-slate-500">
                  样本量从 10 增加到 {sampleSize}，估算精度不断提高
                </div>
              </div>
            </div>

            {/* Figure Explanations */}
            <div className="bg-pink-50 rounded-lg p-4">
              <div className="font-bold text-pink-700 mb-3 text-sm">📊 图4和图5说明</div>
              <div className="text-xs text-pink-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-700 mb-2">图4：单次估算（n=500）</div>
                    <div className="text-[10px]">
                      • 正方形 [-1, 1] × [-1, 1]<br/>
                      • 单位圆：x² + y² ≤ 1<br/>
                      • 蓝色点：圆内<br/>
                      • 红色点：圆外<br/>
                      • 一次随机数数量为500
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-700 mb-2">图5：收敛曲线</div>
                    <div className="text-[10px]">
                      • 横轴：样本数量（对数坐标）<br/>
                      • 纵轴：π估算值<br/>
                      • 从10³到10⁵<br/>
                      • 随机数量↑ → 精度↑<br/>
                      • 逐渐收敛到π ≈ 3.14159
                    </div>
                  </div>
                </div>

                <div className="bg-pink-100 rounded p-3">
                  <div className="font-bold text-pink-700 mb-2">关键观察</div>
                  <div className="text-[10px]">
                    图5使用对数坐标（matplotlib.pyplot.semilogx()），<br/>
                    清楚展示：不断增大随机数数量，圆周率估算精确度不断提高。
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Points Preview */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">🔢 前10个样本示例</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">序号</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">距离</th>
                      <th className="px-2 py-1 text-center">位置</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const dist = Math.sqrt(sample.x * sample.x + sample.y * sample.y);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{dist.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.inside ? 'text-blue-600' : 'text-red-600'}`}>
                            {sample.inside ? '圆内 (蓝)' : '圆外 (红)'}
                          </td>
                        </tr>
                      );
                    })}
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
          <li><strong>几何关系</strong> — 圆面积/正方形面积 = π/4</li>
          <li><strong>点的判断</strong> — √(x² + y²) ≤ 1 确定点在单位圆内</li>
          <li><strong>估算公式</strong> — π ≈ 4 × (圆内点数 / 总点数)</li>
          <li><strong>收敛性</strong> — 样本量越大，估算越准确（图5）</li>
          <li><strong>经典应用</strong> — π估算是蒙特卡洛方法的经典案例</li>
          <li><strong>代码文件</strong> — Bk5_Ch15_04.py 利用蒙特卡洛模拟估算圆周率</li>
        </ul>
      </div>
    </div>
  );
}
