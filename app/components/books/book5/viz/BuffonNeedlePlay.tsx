'use client';
import { useState, useEffect } from 'react';

export default function BuffonNeedlePlay() {
  const [needleCount, setNeedleCount] = useState(2000);
  const [needles, setNeedles] = useState<{x: number, theta: number, crosses: boolean}[]>([]);
  
  const needleLength = 1; // l
  const lineSpacing = 2;  // t
  const truePi = Math.PI;
  
  // Generate random needles
  const generateNeedles = () => {
    const newNeedles: {x: number, theta: number, crosses: boolean}[] = [];
    
    for (let i = 0; i < needleCount; i++) {
      // x: distance from center to nearest line [0, t/2]
      const x = Math.random() * (lineSpacing / 2);
      // theta: angle [0, π/2]
      const theta = Math.random() * (Math.PI / 2);
      
      // Check if needle crosses a line
      // Condition: x <= (l/2) * sin(theta)
      const crosses = x <= (needleLength / 2) * Math.sin(theta);
      
      newNeedles.push({ x, theta, crosses });
    }
    
    setNeedles(newNeedles);
  };
  
  useEffect(() => {
    generateNeedles();
  }, [needleCount]);
  
  // Count crossing needles
  const crossCount = needles.filter(n => n.crosses).length;
  
  // Estimate Pi using formula (17): π ≈ 2ln/(tc)
  const estimatedPi = crossCount > 0 ? (2 * needleLength * needleCount) / (lineSpacing * crossCount) : 0;
  
  // Theoretical crossing probability: Pr(cross) = 2l/(πt)
  const theoreticalProb = (2 * needleLength) / (truePi * lineSpacing);
  const observedProb = crossCount / needleCount;
  
  const error = Math.abs(estimatedPi - truePi);
  const errorPercent = (error / truePi) * 100;

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📍 布丰投针估算π
        </h3>
        <p className="text-sm text-slate-500">Buffon's Needle Problem for Estimating Pi</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">投针数量</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {needleCount.toLocaleString()}
              </label>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={needleCount}
                onChange={(e) => setNeedleCount(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-2 gap-2">
                {[500, 1000, 2000, 5000].map((size) => (
                  <button
                    key={size}
                    onClick={() => setNeedleCount(size)}
                    className={`px-2 py-1 rounded text-xs ${
                      needleCount === size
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
            onClick={generateNeedles}
            className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-600 transition"
          >
            🔄 重新投针
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>参数设置：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                针长度 l = {needleLength}<br/>
                线间距 t = {lineSpacing}<br/>
                短针：l &lt; t
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>真实值：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center text-lg">
                π = {truePi.toFixed(6)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">布丰投针问题</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    <strong>十八世纪</strong>，法国博物学家<strong>布丰</strong> (Comte de Buffon) 提出：
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    一个用平行且等距木纹铺成的地板，<br/>
                    随意投掷一支长度比木纹间距略小的针，<br/>
                    求针和其中一条木纹相交的概率。
                  </div>
                </div>
              </div>
            </div>

            {/* Variables */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">随机变量（图6-7）</div>
              
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">X：针中心到最近平行线距离</div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      • 范围：[0, t/2] = [0, 1]<br/>
                      • 均匀分布<br/>
                      • 概率密度：f_X(x) = 2/t
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-pink-600 mb-2 text-xs">Θ：针与平行线夹角</div>
                  <div className="text-xs text-pink-600">
                    <div className="bg-pink-50 rounded p-2">
                      • 范围：[0, π/2]<br/>
                      • 均匀分布<br/>
                      • 概率密度：f_Θ(θ) = 2/π
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-white rounded p-3">
                <div className="text-xs text-purple-600">
                  <strong>独立性：</strong>X 和 Θ 相互独立，联合概率密度 = (2/t) × (2/π)
                </div>
              </div>
            </div>

            {/* Crossing Condition */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">相交条件</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-green-600 space-y-2">
                  <p>给定夹角θ，针和平行线相交的条件：</p>
                  <div className="bg-green-50 rounded p-3 font-mono text-center text-lg">
                    x ≤ (l/2) × sin(θ)
                  </div>
                  <div className="text-xs text-center mt-2">
                    针中心距离 ≤ 针端点到中心的投影距离
                  </div>
                </div>
              </div>
            </div>

            {/* Probability Calculation */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border-2 border-orange-300">
              <div className="font-bold text-orange-700 mb-3 text-sm">相交概率（公式14）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-orange-600 space-y-2">
                  <p>双重定积分计算：</p>
                  <div className="bg-orange-50 rounded p-3 space-y-2">
                    <div className="font-mono text-center">
                      Pr(cross) = ∫₀^(π/2) ∫₀^((l/2)sin(θ)) (2/t)(2/π) dx dθ
                    </div>
                    <div className="font-mono text-center text-lg font-bold text-orange-700">
                      = 2l / (πt)
                    </div>
                  </div>
                  <div className="text-xs text-center">
                    本例中：Pr(cross) = 2×1/(π×2) = 1/π ≈ {theoreticalProb.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Pi Estimation Formula */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">π估算公式（公式17）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-indigo-600 space-y-3">
                  <div>
                    <p className="mb-2">假设抛n根针，其中c根和平行线相交：</p>
                    <div className="bg-indigo-50 rounded p-2 font-mono text-xs text-center">
                      Pr(cross) ≈ c / n
                    </div>
                  </div>
                  
                  <div>
                    <p className="mb-2">联立公式14和15，推导得到：</p>
                    <div className="bg-indigo-50 rounded p-3 font-mono text-center space-y-2">
                      <div>2l/(πt) ≈ c/n</div>
                      <div className="text-xl font-bold text-indigo-700">
                        π ≈ 2ln / (tc)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulation Results */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">模拟结果（图8）</div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="text-xs text-amber-600">总投针数 n</div>
                    <div className="font-mono text-lg">{needleCount.toLocaleString()}</div>
                  </div>
                  <div className="bg-red-50 rounded p-2 text-center border-2 border-red-400">
                    <div className="text-xs text-red-600">相交数 c</div>
                    <div className="font-mono text-lg text-red-700">{crossCount.toLocaleString()}</div>
                    <div className="text-[10px] text-red-500">红色针</div>
                  </div>
                  <div className="bg-blue-50 rounded p-2 text-center border-2 border-blue-400">
                    <div className="text-xs text-blue-600">不相交数</div>
                    <div className="font-mono text-lg text-blue-700">{(needleCount - crossCount).toLocaleString()}</div>
                    <div className="text-[10px] text-blue-500">蓝色针</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-2">
                  <div className="bg-white rounded p-3">
                    <div className="text-xs text-amber-600 mb-1">理论概率</div>
                    <div className="font-mono text-center text-lg">
                      {theoreticalProb.toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-white rounded p-3">
                    <div className="text-xs text-amber-600 mb-1">观测概率</div>
                    <div className="font-mono text-center text-lg">
                      {observedProb.toFixed(4)}
                    </div>
                  </div>
                </div>

                <div className="bg-amber-100 rounded p-4 border-2 border-amber-400">
                  <div className="text-xs text-amber-700 mb-1 text-center">布丰投针估算π：</div>
                  <div className="font-mono text-center text-3xl font-bold text-amber-800">
                    π ≈ {estimatedPi.toFixed(6)}
                  </div>
                  <div className="text-xs text-center mt-2">
                    = 2×{needleLength}×{needleCount} / ({lineSpacing}×{crossCount})
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">精度分析</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-amber-50 rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">布丰估算</div>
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

              <div className="mt-3 bg-blue-50 rounded p-3 text-xs text-blue-600">
                💡 图8示例：投掷2000根针，612根相交，l=1，t=2
              </div>
            </div>

            {/* Simplified Method */}
            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg p-4 border-2 border-cyan-300">
              <div className="font-bold text-cyan-700 mb-3 text-sm">简化方法（图9）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-cyan-600 space-y-2">
                  <p>
                    在(θ, x)空间的阴影区域产生均匀分布随机数：
                  </p>
                  <div className="bg-cyan-50 rounded p-3">
                    • θ ∈ [0, π/2]<br/>
                    • x ∈ [0, t/2]<br/>
                    • 蓝色区域：x ≤ (l/2)sin(θ)<br/>
                    • 随机点落入蓝色区域 = 针相交<br/>
                    • 蓝色区域面积 / 总面积 = Pr(cross)
                  </div>
                  <div className="text-[10px] text-center mt-2">
                    代码文件：Bk5_Ch15_05.py 完成简化版布丰投针蒙特卡洛模拟试验
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Data */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">🔢 前10根针示例</div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">序号</th>
                      <th className="px-2 py-1 text-right">x</th>
                      <th className="px-2 py-1 text-right">θ (度)</th>
                      <th className="px-2 py-1 text-right">(l/2)sin(θ)</th>
                      <th className="px-2 py-1 text-center">是否相交</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {needles.slice(0, 10).map((needle, idx) => {
                      const threshold = (needleLength / 2) * Math.sin(needle.theta);
                      return (
                        <tr key={idx} className="border-t border-slate-200">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1 text-right">{needle.x.toFixed(3)}</td>
                          <td className="px-2 py-1 text-right">{(needle.theta * 180 / Math.PI).toFixed(1)}°</td>
                          <td className="px-2 py-1 text-right">{threshold.toFixed(3)}</td>
                          <td className={`px-2 py-1 text-center ${needle.crosses ? 'text-red-600' : 'text-blue-600'}`}>
                            {needle.crosses ? '✓ 红色' : '✗ 蓝色'}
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
          <li><strong>经典问题</strong> — 十八世纪布丰提出的概率几何问题</li>
          <li><strong>短针条件</strong> — 针长度l小于平行线间距t（本例：l=1, t=2）</li>
          <li><strong>随机变量</strong> — X∈[0,t/2]均匀分布，Θ∈[0,π/2]均匀分布</li>
          <li><strong>相交条件</strong> — x ≤ (l/2)sin(θ)</li>
          <li><strong>相交概率</strong> — Pr(cross) = 2l/(πt)</li>
          <li><strong>π估算公式</strong> — π ≈ 2ln/(tc)</li>
          <li><strong>几何优雅</strong> — 用几何概率估算π，思想巧妙</li>
        </ul>
      </div>
    </div>
  );
}
