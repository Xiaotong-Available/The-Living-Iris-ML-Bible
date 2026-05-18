'use client';
import { useState, useEffect } from 'react';

export default function EstimateIntegralPlay() {
  const [sampleSize, setSampleSize] = useState(1000);
  const [samples, setSamples] = useState<{x: number, y: number, below: boolean}[]>([]);
  
  // Function f(x) = (x/2) * sin(x) + 8
  const f = (x: number) => (x / 2) * Math.sin(x) + 8;
  
  // Integration bounds
  const xMin = 2;
  const xMax = 10;
  const yMin = 0;
  const yMax = 12;
  const rectangleArea = (xMax - xMin) * (yMax - yMin); // 8 * 12 = 96
  
  // Generate random samples
  const generateSamples = () => {
    const newSamples: {x: number, y: number, below: boolean}[] = [];
    
    for (let i = 0; i < sampleSize; i++) {
      const x = xMin + Math.random() * (xMax - xMin);
      const y = yMin + Math.random() * (yMax - yMin);
      const fx = f(x);
      const below = y <= fx;
      
      newSamples.push({ x, y, below });
    }
    
    setSamples(newSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [sampleSize]);
  
  // Count points below curve
  const countBelow = samples.filter(s => s.below).length;
  const estimatedArea = rectangleArea * (countBelow / sampleSize);
  
  // Calculate true integral using numerical integration (trapezoidal rule)
  const calculateTrueIntegral = () => {
    const n = 10000;
    const dx = (xMax - xMin) / n;
    let sum = (f(xMin) + f(xMax)) / 2;
    
    for (let i = 1; i < n; i++) {
      const x = xMin + i * dx;
      sum += f(x);
    }
    
    return sum * dx;
  };
  
  const trueIntegral = calculateTrueIntegral();
  const error = Math.abs(estimatedArea - trueIntegral);
  const errorPercent = (error / trueIntegral) * 100;

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 蒙特卡洛估算积分
        </h3>
        <p className="text-sm text-slate-500">Monte Carlo Integration Estimation</p>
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
                {[100, 1000, 5000, 10000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSampleSize(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      sampleSize === size
                        ? 'bg-green-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition"
          >
            🔄 重新生成
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>积分区间：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                [2, 10]
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>函数最大值：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                y_max = 12
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Function Definition */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">函数定义（公式3）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono text-lg mb-2">
                  f(x) = (x/2) × sin(x) + 8
                </div>
                <div className="text-xs text-center text-slate-500">
                  在区间 [2, 10] 上的定积分
                </div>
              </div>
            </div>

            {/* Integral Formula */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">定积分（公式4）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-center font-mono space-y-2">
                  <div className="text-lg">
                    ∫₂¹⁰ [(x/2) × sin(x) + 8] dx
                  </div>
                  <div className="text-sm text-slate-600">
                    计算函数在 [2, 10] 区间内曲线下的面积
                  </div>
                </div>
              </div>
            </div>

            {/* Monte Carlo Method */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">蒙特卡洛方法（图2）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-green-600 space-y-2">
                    <p><strong>原理：</strong></p>
                    <div className="bg-green-50 rounded p-2">
                      1. 在长方形区域 [2, 10] × [0, 12] 内随机生成点<br/>
                      2. 判断每个点是否在曲线 f(x) 下方<br/>
                      3. 统计曲线下方的点数比例<br/>
                      4. 用比例乘以长方形面积得到积分估计
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">长方形面积</div>
                    <div className="font-mono text-lg">{rectangleArea}</div>
                    <div className="text-[10px] text-slate-500">8 × 12</div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-green-600">样本总数</div>
                    <div className="font-mono text-lg">{sampleSize.toLocaleString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">曲线下方</div>
                    <div className="font-mono text-lg text-blue-700">{countBelow.toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">蓝色点</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">曲线上方</div>
                    <div className="font-mono text-lg text-red-700">{(sampleSize - countBelow).toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">红色点</div>
                  </div>
                </div>

                <div className="bg-green-100 rounded p-3">
                  <div className="text-xs text-green-700 mb-1">比例：</div>
                  <div className="font-mono text-center text-lg">
                    {(countBelow / sampleSize).toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Formula */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">估算公式（公式5）</div>
              
              <div className="space-y-3">
                <div className="bg-white rounded p-3">
                  <div className="text-center font-mono space-y-2">
                    <div className="text-xs text-amber-600">
                      A ≈ 矩形面积 × (曲线下方点数 / 总点数)
                    </div>
                    <div className="text-lg">
                      A ≈ {rectangleArea} × ({countBelow} / {sampleSize})
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">蒙特卡洛估算结果：</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    A ≈ {estimatedArea.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison with True Value */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">精度分析</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 rounded p-3 text-center">
                  <div className="text-xs text-green-600 mb-1">蒙特卡洛估算</div>
                  <div className="font-mono text-lg">{estimatedArea.toFixed(4)}</div>
                </div>
                <div className="bg-blue-50 rounded p-3 text-center">
                  <div className="text-xs text-blue-600 mb-1">数值积分（真值）</div>
                  <div className="font-mono text-lg">{trueIntegral.toFixed(4)}</div>
                </div>
                <div className="bg-red-50 rounded p-3 text-center">
                  <div className="text-xs text-red-600 mb-1">误差</div>
                  <div className="font-mono text-lg">{error.toFixed(4)}</div>
                  <div className="text-[10px] text-red-500">({errorPercent.toFixed(2)}%)</div>
                </div>
              </div>

              <div className="mt-3 bg-indigo-50 rounded p-3 text-xs text-indigo-600">
                💡 增加样本数可以提高估算精度，观察误差如何减小
              </div>
            </div>

            {/* Visualization Description */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-3 text-sm">📊 图2说明</div>
              <div className="text-xs text-indigo-600 space-y-2">
                <p>
                  如图2所示，在 [2, 10] 区间中，函数 f(x) 的最大值为 12。
                </p>
                <p>
                  在横轴取值从 2 ~ 10，纵轴取值从 0 ~ 12 的长方形空间里，<br/>
                  产生满足均匀分布的 {sampleSize} 个数据点。
                </p>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="bg-blue-100 rounded p-2">
                    <strong>蓝色点 (-)：</strong> 在曲线之下
                  </div>
                  <div className="bg-red-100 rounded p-2">
                    <strong>红色点 (×)：</strong> 在曲线之上
                  </div>
                </div>
                <p className="mt-2">
                  图2中整个长方形的面积为 96，<br/>
                  定积分对应曲线之下的面积 A，可以通过公式(5)估算得到。
                </p>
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
                      <th className="px-2 py-1 text-right">f(x)</th>
                      <th className="px-2 py-1 text-center">位置</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {samples.slice(0, 10).map((sample, idx) => (
                      <tr key={idx} className="border-t border-slate-200">
                        <td className="px-2 py-1">{idx + 1}</td>
                        <td className="px-2 py-1 text-right">{sample.x.toFixed(3)}</td>
                        <td className="px-2 py-1 text-right">{sample.y.toFixed(3)}</td>
                        <td className="px-2 py-1 text-right">{f(sample.x).toFixed(3)}</td>
                        <td className={`px-2 py-1 text-center ${sample.below ? 'text-blue-600' : 'text-red-600'}`}>
                          {sample.below ? '下方 (蓝)' : '上方 (红)'}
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
          <li><strong>几何意义</strong> — 定积分 = 曲线下方的面积</li>
          <li><strong>蒙特卡洛思想</strong> — 用随机点的比例估计面积比例</li>
          <li><strong>长方形框定</strong> — 需要知道函数的取值范围（0 ~ 12）</li>
          <li><strong>点的分类</strong> — 判断 y ≤ f(x) 确定点是否在曲线下方</li>
          <li><strong>精度控制</strong> — 样本量越大，估算越准确</li>
          <li><strong>代码文件</strong> — Bk5_Ch15_02.py 实现了这个估算过程</li>
        </ul>
      </div>
    </div>
  );
}
