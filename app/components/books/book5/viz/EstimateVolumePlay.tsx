'use client';
import { useState, useEffect } from 'react';

export default function EstimateVolumePlay() {
  const [sampleSize, setSampleSize] = useState(5000);
  const [samples, setSamples] = useState<{x: number, y: number, z: number, below: boolean}[]>([]);
  
  // Surface function: z = 2 - x² - y²
  const surfaceZ = (x: number, y: number) => 2 - x * x - y * y;
  
  // Bounds
  const xMin = -1, xMax = 1;
  const yMin = -1, yMax = 1;
  const zMin = 0, zMax = 2;
  const cubeVolume = (xMax - xMin) * (yMax - yMin) * (zMax - zMin); // 2 * 2 * 2 = 8
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: {x: number, y: number, z: number, below: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const x = xMin + Math.random() * (xMax - xMin);
      const y = yMin + Math.random() * (yMax - yMin);
      const z = zMin + Math.random() * (zMax - zMin);
      const surfaceHeight = surfaceZ(x, y);
      const below = z <= surfaceHeight;
      
      newSamples.push({ x, y, z, below });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points below surface
  const countBelow = samples.filter(s => s.below).length;
  const estimatedVolume = cubeVolume * (countBelow / sampleSize);
  
  // Calculate true volume using numerical integration
  const calculateTrueVolume = () => {
    // Double integral: ∫∫ (2 - x² - y²) dx dy from -1 to 1
    const n = 100;
    const dx = (xMax - xMin) / n;
    const dy = (yMax - yMin) / n;
    let sum = 0;
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = xMin + (i + 0.5) * dx;
        const y = yMin + (j + 0.5) * dy;
        const height = surfaceZ(x, y);
        if (height > 0) {
          sum += height;
        }
      }
    }
    
    return sum * dx * dy;
  };
  
  const trueVolume = calculateTrueVolume();
  const error = Math.abs(estimatedVolume - trueVolume);
  const errorPercent = (error / trueVolume) * 100;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎲 蒙特卡洛估算3D体积
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo 3D Volume Estimation</p>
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
                {[1000, 5000, 8000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-indigo-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-600 transition"
          >
            🔄 重新生成
          </button>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>空间范围：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                x ∈ [-1, 1]<br/>
                y ∈ [-1, 1]<br/>
                z ∈ [0, 2]
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>立方体体积：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                {cubeVolume}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Surface Equation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">二次曲面解析式（公式6）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono text-lg mb-2">
                  z = 2 - x² - y²
                </div>
                <div className="text-xs text-center text-slate-500">
                  这是一个开口向下的抛物面
                </div>
              </div>
            </div>

            {/* Double Integral */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">双重定积分（公式7）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    ∫₋₁¹ ∫₋₁¹ (2 - x² - y²) dx dy
                  </div>
                  <div className="text-sm text-slate-600">
                    计算曲面与 z = 0 平面之间的体积
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">蒙特卡洛方法（图3）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-green-600 space-y-2">
                    <p><strong>步骤：</strong></p>
                    <div className="bg-green-50 rounded p-2">
                      1. 在立方体空间 [-1,1] × [-1,1] × [0,2] 内随机生成点<br/>
                      2. 对每个点 (x, y, z)，计算曲面高度 z_surface = 2 - x² - y²<br/>
                      3. 判断 z ≤ z_surface（点在曲面下方）<br/>
                      4. 统计曲面下方点的比例<br/>
                      5. 用比例乘以立方体体积得到体积估计
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">立方体体积</div>
                    <div className="font-mono text-lg">{cubeVolume}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">样本总数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">比例</div>
                    <div className="font-mono text-lg">{(countBelow / sampleSize).toFixed(4)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">曲面下方</div>
                    <div className="font-mono text-lg text-blue-700">{countBelow.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">蓝色点</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">曲面上方</div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countBelow).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">红色点</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Result */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">体积估算结果</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      V ≈ 立方体体积 × (曲面下方点数 / 总点数)
                    </div>
                    <div className="text-lg">
                      V ≈ {cubeVolume} × ({countBelow} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">蒙特卡洛估算体积：</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    V ≈ {estimatedVolume.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">精度分析</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">蒙特卡洛估算</div>
                  <div className="font-mono text-lg">{estimatedVolume.toFixed(4)}</div>
                </div>
                <div className="bg-blue-50 rounded p-3 text-center">
                  <div className="text-xs text-blue-600 mb-1">数值积分（真值）</div>
                  <div className="font-mono text-lg">{trueVolume.toFixed(4)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">误差</div>
                  <div className="font-mono text-lg">{error.toFixed(4)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-purple-50 rounded p-3 text-xs text-purple-600">
                💡 图3(b)中估算体积约为 5.3712，接近真实值
              </div>
            </div>

            {/* Figure 3 Explanation */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">📊 图3说明</div>
              <div className="text-xs text-indigo-600 space-y-2">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-indigo-700 mb-2">图3(a)：二次曲面</div>
                    <div className="text-[10px]">
                      • 显示曲面 z = 2 - x² - y²<br/>
                      • x, y 范围：[-1, 1]<br/>
                      • 蓝色平面：z = 0<br/>
                      • 目标：计算中间体积
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-pink-700 mb-2">图3(b)：随机点分布</div>
                    <div className="text-[10px]">
                      • 蓝色点：曲面下方<br/>
                      • 红色点：曲面上方<br/>
                      • 均匀分布在立方体内<br/>
                      • 估算体积 ≈ 5.3712
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-100 rounded p-3">
                  <div className="font-bold text-indigo-700 mb-2">空间设置</div>
                  <div className="text-[10px]">
                    当 x 和 y 均在 [-1, 1] 范围内时，<br/>
                    用蒙特卡洛模拟估算图3(a)曲面和 z = 0 平面（蓝色）构造的空间体积。<br/>
                    整个立方体空间体积为 8，在这个空间均匀产生大量随机点（如5000个）。
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3">
                  <div className="font-bold text-purple-700 mb-2">方法对比</div>
                  <div className="text-[10px]">
                    类似上一节（15.3估算积分），<br/>
                    根据随机点的比例，可以估算公式(7)的双重定积分。<br/>
                    <strong>区别：</strong>从2D积分扩展到3D体积估算！
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Details */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">🔢 前10个样本示例</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">序号</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">y</th>
                      <th className="px-2 py-1 text-right">z</th>
                      <th className="px-2 py-1 text-right">z_surface</th>
                      <th className="px-2 py-1 text-center">位置</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => {
                      const zSurf = surfaceZ(sample.x, sample.y);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{sample.z.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{zSurf.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${sample.below ? 'text-blue-600' : 'text-red-600'}`}>
                            {sample.below ? '下方 (蓝)' : '上方 (红)'}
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
          <li><strong>3D扩展</strong> — 从2D积分扩展到3D体积估算</li>
          <li><strong>双重积分</strong> — ∬(2 - x² - y²) dx dy 表示体积</li>
          <li><strong>立方体框定</strong> — 需要确定包含曲面的立方体空间</li>
          <li><strong>点的判断</strong> — z ≤ 2 - x² - y² 确定点在曲面下方</li>
          <li><strong>比例估算</strong> — 体积 ≈ 立方体体积 × 下方点比例</li>
          <li><strong>代码文件</strong> — Bk5_Ch15_03.py 估算本节体积</li>
        </ul>
      </div>
    </div>
  );
}
