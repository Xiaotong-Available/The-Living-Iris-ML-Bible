'use client';
import { useState } from 'react';

export default function GaussianMLEPlay() {
  const [samples, setSamples] = useState<number[]>([-2.5, -5, 1, 3.5, -4, 1.5, 5.5]);
  const [inputText, setInputText] = useState('-2.5, -5, 1, 3.5, -4, 1.5, 5.5');

  // Parse input text to samples
  const handleInputChange = (text: string) => {
    setInputText(text);
    try {
      const nums = text.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length > 0) {
        setSamples(nums);
      }
    } catch (e) {
      // Keep previous samples if parse fails
    }
  };

  // Calculate MLE estimates
  const n = samples.length;
  const mean = samples.reduce((sum, x) => sum + x, 0) / n;
  const variance = samples.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / n;
  const std = Math.sqrt(variance);

  // Calculate log-likelihood at MLE
  const logLikelihoodAtMLE = -n/2 * Math.log(2 * Math.PI) - n/2 * Math.log(variance) - n/2;

  // Generate log-likelihood surface data
  const generateSurfaceData = () => {
    const muRange = 20;
    const sigmaRange = 20;
    const muMin = mean - 3;
    const muMax = mean + 3;
    const sigmaMin = Math.max(0.5, std - 2);
    const sigmaMax = std + 3;

    const data = [];
    for (let i = 0; i < muRange; i++) {
      for (let j = 0; j < sigmaRange; j++) {
        const mu = muMin + (muMax - muMin) * i / (muRange - 1);
        const sigma2 = Math.pow(sigmaMin + (sigmaMax - sigmaMin) * j / (sigmaRange - 1), 2);
        
        // Calculate log-likelihood
        const sumSquares = samples.reduce((sum, x) => sum + Math.pow(x - mu, 2), 0);
        const logL = -n/2 * Math.log(2 * Math.PI) - n/2 * Math.log(sigma2) - sumSquares / (2 * sigma2);
        
        data.push({ mu, sigma2, logL });
      }
    }
    return data;
  };

  const surfaceData = generateSurfaceData();
  const maxLogL = Math.max(...surfaceData.map(d => d.logL));
  const minLogL = Math.min(...surfaceData.map(d => d.logL));

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 最大似然估计：正态分布均值与方差
        </h3>
        <p className="text-sm text-slate-500">MLE for Gaussian Mean and Variance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Input & Controls */}
        <div className="space-y-4">
          {/* Sample Input */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">📝 样本数据</h4>
            <textarea
              value={inputText}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded text-sm font-mono"
              rows={3}
              placeholder="输入样本，用逗号分隔"
            />
            <div className="text-xs text-slate-500 mt-2">
              样本数量: n = {n}
            </div>
          </div>

          {/* Preset Examples */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">📋 预设示例</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleInputChange('-2.5, -5, 1, 3.5, -4, 1.5, 5.5')}
                className="w-full px-3 py-2 rounded text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-left"
              >
                教材示例
              </button>
              <button
                onClick={() => handleInputChange('1, 2, 3, 4, 5, 6, 7, 8, 9, 10')}
                className="w-full px-3 py-2 rounded text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 text-left"
              >
                1-10序列
              </button>
              <button
                onClick={() => {
                  const random = Array.from({length: 20}, () => (Math.random() * 10 - 5).toFixed(1)).join(', ');
                  handleInputChange(random);
                }}
                className="w-full px-3 py-2 rounded text-xs bg-pink-100 text-pink-700 hover:bg-pink-200 text-left"
              >
                随机生成20个
              </button>
            </div>
          </div>

          {/* MLE Results */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-3 text-sm">🎯 MLE估计结果</div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">均值 θ̂₁ = μ̂</div>
                <div className="text-lg font-bold">{mean.toFixed(4)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">方差 θ̂₂ = σ̂²</div>
                <div className="text-lg font-bold">{variance.toFixed(4)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">标准差 σ̂</div>
                <div className="text-lg font-bold">{std.toFixed(4)}</div>
              </div>
            </div>
          </div>

          {/* Log-Likelihood at MLE */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">📈 最大对数似然</h4>
            <div className="text-center">
              <div className="font-mono text-xs text-slate-600 mb-1">max ln L(θ₁, θ₂)</div>
              <div className="text-xl font-bold text-indigo-700">{logLikelihoodAtMLE.toFixed(5)}</div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {/* Surface Heatmap */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图15. ln L(θ₁, θ₂) 曲面和最大值点位置
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <div className="aspect-square max-w-md mx-auto relative">
                  <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
                    {/* Draw heatmap */}
                    {surfaceData.map((d, i) => {
                      const row = Math.floor(i / 20);
                      const col = i % 20;
                      const x = 50 + col * 17;
                      const y = 350 - row * 17;
                      const intensity = (d.logL - minLogL) / (maxLogL - minLogL);
                      const color = `hsl(${240 - intensity * 120}, 70%, ${50 + intensity * 30}%)`;
                      
                      return (
                        <rect
                          key={i}
                          x={x}
                          y={y}
                          width="17"
                          height="17"
                          fill={color}
                          opacity="0.8"
                        />
                      );
                    })}
                    
                    {/* Axes */}
                    <line x1="50" y1="350" x2="390" y2="350" stroke="#475569" strokeWidth="2" />
                    <line x1="50" y1="30" x2="50" y2="350" stroke="#475569" strokeWidth="2" />
                    
                    {/* Axis labels */}
                    <text x="220" y="380" fontSize="14" fill="#334155" textAnchor="middle" fontWeight="bold">
                      θ₁ (μ)
                    </text>
                    <text x="20" y="190" fontSize="14" fill="#334155" textAnchor="middle" transform="rotate(-90 20 190)" fontWeight="bold">
                      θ₂ (σ²)
                    </text>
                    
                    {/* MLE point */}
                    <circle
                      cx={50 + 170}
                      cy={350 - 170}
                      r="8"
                      fill="red"
                      stroke="white"
                      strokeWidth="3"
                    />
                    
                    {/* MLE label */}
                    <text
                      x={50 + 170}
                      y={350 - 170 - 15}
                      fontSize="16"
                      fill="red"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      ×
                    </text>
                    
                    {/* Value labels */}
                    <text x="50" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {(mean - 3).toFixed(1)}
                    </text>
                    <text x="220" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {mean.toFixed(1)}
                    </text>
                    <text x="390" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {(mean + 3).toFixed(1)}
                    </text>
                    
                    <text x="35" y="355" fontSize="10" fill="#64748b" textAnchor="end">
                      {Math.max(0.5, std - 2).toFixed(1)}
                    </text>
                    <text x="35" y="190" fontSize="10" fill="#64748b" textAnchor="end">
                      {((Math.max(0.5, std - 2) + std + 3) / 2).toFixed(1)}
                    </text>
                    <text x="35" y="35" fontSize="10" fill="#64748b" textAnchor="end">
                      {(std + 3).toFixed(1)}
                    </text>
                  </svg>
                </div>
                
                {/* Color legend */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="text-xs text-slate-600">低</span>
                  <div className="flex h-4 w-48">
                    {Array.from({length: 10}, (_, i) => (
                      <div
                        key={i}
                        className="flex-1"
                        style={{
                          backgroundColor: `hsl(${240 - i * 12}, 70%, ${50 + i * 3}%)`
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-600">高</span>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                热图显示对数似然函数值，红色×标记最大值点
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">📐 MLE推导过程</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-700 space-y-3">
                  <div className="bg-blue-50 rounded p-3">
                    <strong>步骤1：</strong>正态分布PDF<br/>
                    <div className="font-mono text-[10px] mt-1">
                      f(xᵢ; μ, σ²) = (1/√(2πσ²)) exp[-(xᵢ-μ)²/(2σ²)]
                    </div>
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3">
                    <strong>步骤2：</strong>对数似然函数（公式18）<br/>
                    <div className="font-mono text-[10px] mt-1">
                      ln L(θ₁,θ₂) = -n/2 ln(2π) - n/2 ln(θ₂) - Σ(xᵢ-θ₁)²/(2θ₂)
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded p-3">
                    <strong>步骤3：</strong>对θ₁求偏导（公式19）<br/>
                    <div className="font-mono text-[10px] mt-1">
                      ∂ln L/∂θ₁ = Σ(xᵢ-θ₁)/θ₂ = 0
                    </div>
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3">
                    <strong>步骤4：</strong>对θ₂求偏导（公式19）<br/>
                    <div className="font-mono text-[10px] mt-1">
                      ∂ln L/∂θ₂ = -n/(2θ₂) + Σ(xᵢ-θ₁)²/(2θ₂²) = 0
                    </div>
                  </div>
                  
                  <div className="bg-green-100 rounded p-3 font-mono text-[10px]">
                    <strong>结果（公式20）：</strong><br/>
                    θ̂₁ = x̄ = {mean.toFixed(4)}<br/>
                    θ̂₂ = (1/n)Σ(xᵢ-x̄)² = {variance.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3 text-sm">📊 样本统计量</h4>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 rounded p-2">
                  <div className="text-slate-600">样本数量</div>
                  <div className="font-mono font-bold">n = {n}</div>
                </div>
                <div className="bg-blue-50 rounded p-2">
                  <div className="text-slate-600">样本和</div>
                  <div className="font-mono font-bold">Σxᵢ = {samples.reduce((a, b) => a + b, 0).toFixed(2)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">样本均值</div>
                  <div className="font-mono font-bold">x̄ = {mean.toFixed(4)}</div>
                </div>
                <div className="bg-purple-50 rounded p-2">
                  <div className="text-slate-600">平方和</div>
                  <div className="font-mono font-bold">Σ(xᵢ-x̄)² = {(variance * n).toFixed(2)}</div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
              <div className="text-sm text-amber-800">
                <strong>⚠️ 重要说明：</strong><br/>
                "戴帽子"的θ̂₁、θ̂₂为对真实θ₁、θ₂的估计。<br/>
                注意，上式中<strong>θ̂₂并不是对方差的无偏估计</strong>。<br/>
                <span className="text-xs text-amber-700">（无偏估计应除以n-1而不是n）</span>
              </div>
            </div>

            {/* Application Note */}
            <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-400">
              <div className="text-sm text-indigo-700">
                <strong>📝 应用：</strong>本书<strong>第24章</strong>中，我们将用到MLE估算<strong>线性回归参数</strong>。
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>正态分布MLE</strong> — 均值μ和方差σ²的最大似然估计</li>
          <li><strong>θ̂₁ = x̄</strong> — 均值的MLE就是样本均值</li>
          <li><strong>θ̂₂ = (1/n)Σ(xᵢ-x̄)²</strong> — 方差的MLE（有偏估计）</li>
          <li><strong>图15热图</strong> — 对数似然曲面，红×标记最大值</li>
          <li><strong>无偏估计</strong> — 方差的无偏估计应除以(n-1)</li>
        </ul>
      </div>
    </div>
  );
}
