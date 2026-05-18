'use client';
import { useState, useEffect } from 'react';

export default function CholeskyCorrelationPlay() {
  const [mu1, setMu1] = useState(2);
  const [mu2, setMu2] = useState(4);
  const [sigma1, setSigma1] = useState(2);
  const [sigma2, setSigma2] = useState(1.414); // sqrt(2)
  const [rho, setRho] = useState(0.707); // sqrt(2)/2
  const [sampleSize, setSampleSize] = useState(1000);
  
  const [samplesZ, setSamplesZ] = useState<{z1: number, z2: number}[]>([]);
  const [samplesX, setSamplesX] = useState<{x1: number, x2: number}[]>([]);
  
  // Box-Muller transform
  const boxMuller = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const z1 = Math.sqrt(-2 * Math.log(u1)) * Math.sin(2 * Math.PI * u2);
    return [z0, z1];
  };
  
  // Cholesky decomposition of 2x2 covariance matrix
  const choleskyDecomposition = (sigma1: number, sigma2: number, rho: number) => {
    // Covariance matrix: [[sigma1^2, rho*sigma1*sigma2], [rho*sigma1*sigma2, sigma2^2]]
    // Cholesky L: [[l11, 0], [l21, l22]]
    // L * L^T = Sigma
    
    const l11 = sigma1;
    const l21 = rho * sigma2;
    const l22 = sigma2 * Math.sqrt(1 - rho * rho);
    
    return { l11, l21, l22 };
  };
  
  // Generate samples
  const generateSamples = () => {
    const zSamples: {z1: number, z2: number}[] = [];
    const xSamples: {x1: number, x2: number}[] = [];
    
    const { l11, l21, l22 } = choleskyDecomposition(sigma1, sigma2, rho);
    
    for (let i = 0; i < sampleSize / 2; i++) {
      const [z1, z2] = boxMuller();
      zSamples.push({ z1, z2 });
      
      // X = L * Z + mu
      // X1 = l11 * Z1 + mu1
      // X2 = l21 * Z1 + l22 * Z2 + mu2
      const x1 = l11 * z1 + mu1;
      const x2 = l21 * z1 + l22 * z2 + mu2;
      xSamples.push({ x1, x2 });
      
      // Second pair
      const [z3, z4] = boxMuller();
      zSamples.push({ z1: z3, z2: z4 });
      
      const x1b = l11 * z3 + mu1;
      const x2b = l21 * z3 + l22 * z4 + mu2;
      xSamples.push({ x1: x1b, x2: x2b });
    }
    
    setSamplesZ(zSamples);
    setSamplesX(xSamples);
  };
  
  useEffect(() => {
    generateSamples();
  }, [mu1, mu2, sigma1, sigma2, rho, sampleSize]);
  
  // Calculate observed statistics
  const calcStats = (samples: {x1: number, x2: number}[]) => {
    const n = samples.length;
    const meanX1 = samples.reduce((sum, s) => sum + s.x1, 0) / n;
    const meanX2 = samples.reduce((sum, s) => sum + s.x2, 0) / n;
    
    const varX1 = samples.reduce((sum, s) => sum + Math.pow(s.x1 - meanX1, 2), 0) / (n - 1);
    const varX2 = samples.reduce((sum, s) => sum + Math.pow(s.x2 - meanX2, 2), 0) / (n - 1);
    
    const cov = samples.reduce((sum, s) => sum + (s.x1 - meanX1) * (s.x2 - meanX2), 0) / (n - 1);
    const corr = cov / (Math.sqrt(varX1) * Math.sqrt(varX2));
    
    return {
      meanX1, meanX2,
      stdX1: Math.sqrt(varX1),
      stdX2: Math.sqrt(varX2),
      cov, corr
    };
  };
  
  const statsX = calcStats(samplesX);
  const { l11, l21, l22 } = choleskyDecomposition(sigma1, sigma2, rho);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔢 产生满足特定相关性的随机数
        </h3>
        <p className="text-sm text-slate-500">Cholesky Decomposition for Correlated Random Numbers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">期望值 μ</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">μ₁ = {mu1}</label>
                <input
                  type="range"
                  min="-2"
                  max="6"
                  step="1"
                  value={mu1}
                  onChange={(e) => setMu1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">μ₂ = {mu2}</label>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={mu2}
                  onChange={(e) => setMu2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">标准差 σ</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-600 block">σ₁ = {sigma1.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma1}
                  onChange={(e) => setSigma1(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block">σ₂ = {sigma2.toFixed(2)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma2}
                  onChange={(e) => setSigma2(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">相关系数 ρ</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                ρ = {rho.toFixed(3)}
              </label>
              <input
                type="range"
                min="-0.95"
                max="0.95"
                step="0.05"
                value={rho}
                onChange={(e) => setRho(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-1">
                {[0, 0.707, 0.9].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRho(r)}
                    className={`px-2 py-1 rounded text-xs ${
                      Math.abs(rho - r) < 0.01
                        ? 'bg-indigo-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {r.toFixed(2)}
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
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Figure 23 Reference */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">图23. 几何变换（来自《矩阵力量》第14章）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    我们在《矩阵力量》第14章中学过如何完成<strong>"单位圆→正椭圆→旋转椭圆"</strong>几何变换。
                  </p>
                  <div className="grid md:grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded p-2">
                      <div className="font-bold">单位圆</div>
                      <div className="font-mono text-[10px]">N(0, I)</div>
                    </div>
                    <div className="bg-cyan-50 rounded p-2">
                      <div className="font-bold">正椭圆</div>
                      <div className="text-[10px]">缩放</div>
                    </div>
                    <div className="bg-indigo-50 rounded p-2">
                      <div className="font-bold">旋转椭圆</div>
                      <div className="font-mono text-[10px]">N(0, Σ)</div>
                    </div>
                  </div>
                  <div className="bg-blue-100 rounded p-2 mt-2">
                    再经过<strong>平移</strong>，就可以到 N(μ, Σ)
                  </div>
                  <div className="text-[10px] mt-2">
                    图23用到的数学工具是LDL分解。<br/>
                    实际上，利用<strong>Cholesky分解</strong>我们可以通过<strong>一次矩阵乘法</strong>便完成"缩放+剪切"。
                  </div>
                </div>
              </div>
            </div>

            {/* Cholesky Decomposition */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">Cholesky分解（公式21）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-purple-600 space-y-3">
                  <div className="font-mono text-center">
                    Σ = R<sup>T</sup>R  或  Σ = LL<sup>T</sup>
                  </div>
                  
                  <div className="bg-purple-50 rounded p-3">
                    <div className="font-bold mb-2">协方差矩阵：</div>
                    <div className="font-mono text-xs text-center">
                      Σ = [{sigma1.toFixed(2)}², {(rho * sigma1 * sigma2).toFixed(2)}]
                      <br/>
                      [{(rho * sigma1 * sigma2).toFixed(2)}, {sigma2.toFixed(2)}²]
                      <br/><br/>
                      = [{(sigma1 * sigma1).toFixed(2)}, {(rho * sigma1 * sigma2).toFixed(2)}]
                      <br/>
                      [{(rho * sigma1 * sigma2).toFixed(2)}, {(sigma2 * sigma2).toFixed(2)}]
                    </div>
                  </div>

                  <div className="bg-pink-50 rounded p-3">
                    <div className="font-bold mb-2">Cholesky下三角矩阵L：</div>
                    <div className="font-mono text-xs text-center">
                      L = [{l11.toFixed(3)}, 0]
                      <br/>
                      [{l21.toFixed(3)}, {l22.toFixed(3)}]
                    </div>
                    <div className="text-[10px] mt-2">
                      其中：l₁₁ = σ₁, l₂₁ = ρσ₂, l₂₂ = σ₂√(1-ρ²)
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-2 text-xs">
                    <strong>注意：</strong>要求Σ为<strong>正定</strong>；否则，不能进行Cholesky分解。
                  </div>
                </div>
              </div>
            </div>

            {/* Transformation Formula */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">变换公式（公式22, 29）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-green-600 space-y-3">
                  <div className="bg-green-50 rounded p-3">
                    <div className="font-bold mb-2">从N(0, I)到N(μ, Σ)：</div>
                    <div className="font-mono text-center">
                      X = ZR + E(X)  或  χ = Lς + μ
                    </div>
                    <div className="text-xs mt-2">
                      其中：<br/>
                      • Z (或ς) ~ N(0, I) - 标准正态分布<br/>
                      • R (或L) - Cholesky分解结果<br/>
                      • E(X) (或μ) - 期望向量
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-3">
                    <div className="font-bold mb-2">展开形式（D=2）：</div>
                    <div className="font-mono text-xs">
                      X₁ = l₁₁·Z₁ + μ₁<br/>
                      X₂ = l₂₁·Z₁ + l₂₂·Z₂ + μ₂
                    </div>
                    <div className="text-xs mt-2">
                      矩阵R中含有图23中<strong>"剪切"</strong>、<strong>"缩放"</strong>两个成分。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scatter Plots */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">图25. 变换可视化</div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="text-xs text-blue-600 mb-2 text-center font-bold">
                    (a) Z ~ N(0, I)
                  </div>
                  <div className="h-48 bg-slate-50 rounded relative">
                    <svg width="100%" height="100%" viewBox="-4 -4 8 8" preserveAspectRatio="xMidYMid meet">
                      <circle cx="0" cy="0" r="2" fill="none" stroke="#94a3b8" strokeWidth="0.05" />
                      <line x1="-4" y1="0" x2="4" y2="0" stroke="#cbd5e1" strokeWidth="0.02" />
                      <line x1="0" y1="-4" x2="0" y2="4" stroke="#cbd5e1" strokeWidth="0.02" />
                      {samplesZ.slice(0, 200).map((s, i) => (
                        <circle
                          key={i}
                          cx={s.z1}
                          cy={-s.z2}
                          r="0.05"
                          fill="#3b82f6"
                          opacity="0.5"
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="text-xs text-center mt-1 text-slate-500">
                    标准正态分布（IID）
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="text-xs text-purple-600 mb-2 text-center font-bold">
                    (b) X ~ N(μ, Σ)
                  </div>
                  <div className="h-48 bg-slate-50 rounded relative">
                    <svg width="100%" height="100%" viewBox="-2 0 10 8" preserveAspectRatio="xMidYMid meet">
                      <line x1="-2" y1="4" x2="8" y2="4" stroke="#cbd5e1" strokeWidth="0.05" />
                      <line x1="3" y1="0" x2="3" y2="8" stroke="#cbd5e1" strokeWidth="0.05" />
                      {samplesX.slice(0, 200).map((s, i) => (
                        <circle
                          key={i}
                          cx={s.x1}
                          cy={8 - s.x2}
                          r="0.08"
                          fill="#8b5cf6"
                          opacity="0.5"
                        />
                      ))}
                    </svg>
                  </div>
                  <div className="text-xs text-center mt-1 text-slate-500">
                    特定均值和协方差
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded p-3 mt-3 text-xs">
                <strong>变换过程：</strong><br/>
                将服从<strong>IID二维标准正态分布</strong>随机数<br/>
                转化为满足<strong>特定质心和协方差</strong>要求的随机数
              </div>
            </div>

            {/* Statistics Comparison */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="font-bold text-slate-700 mb-3 text-sm">理论值 vs 观测值</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-blue-50 rounded p-3">
                  <div className="text-xs text-blue-600 mb-2 text-center">期望值</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">理论 μ₁</div>
                      <div className="font-mono">{mu1.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.meanX1.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">理论 μ₂</div>
                      <div className="font-mono">{mu2.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.meanX2.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded p-3">
                  <div className="text-xs text-purple-600 mb-2 text-center">标准差</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">理论 σ₁</div>
                      <div className="font-mono">{sigma1.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.stdX1.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">理论 σ₂</div>
                      <div className="font-mono">{sigma2.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.stdX2.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-3">
                  <div className="text-xs text-green-600 mb-2 text-center">相关系数</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[10px]">理论 ρ</div>
                      <div className="font-mono">{rho.toFixed(3)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.corr.toFixed(3)}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                    <div>
                      <div className="text-[10px]">理论 Cov</div>
                      <div className="font-mono">{(rho * sigma1 * sigma2).toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-[10px]">观测</div>
                      <div className="font-mono">{statsX.cov.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-200">
                <strong>Python代码：</strong><br/>
                <span className="text-green-400 font-mono">Bk5_Ch15_08.py</span> 生成图25。代码中用到了Cholesky分解。
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>Cholesky分解</strong> — Σ = LL<sup>T</sup>或Σ = R<sup>T</sup>R</li>
          <li><strong>变换公式</strong> — X = ZR + μ，从N(0,I)到N(μ,Σ)</li>
          <li><strong>几何意义</strong> — 缩放+剪切，一次矩阵乘法完成</li>
          <li><strong>正定要求</strong> — Σ必须正定才能分解</li>
          <li><strong>矩阵力量联系</strong> — 第14章几何变换的应用</li>
          <li><strong>图24-25</strong> — 完整展示变换过程</li>
        </ul>
      </div>
    </div>
  );
}
