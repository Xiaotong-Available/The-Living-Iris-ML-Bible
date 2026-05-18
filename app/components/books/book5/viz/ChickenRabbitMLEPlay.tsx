'use client';
import { useState } from 'react';

export default function ChickenRabbitMLEPlay() {
  const [n, setN] = useState(20); // Total animals caught
  const [s, setS] = useState(8);  // Number of rabbits

  // Calculate MLE
  const thetaMLE = s / n;

  // Generate likelihood function data
  const likelihoodData = Array.from({length: 101}, (_, i) => {
    const theta = i / 100;
    // L(θ) = θ^s * (1-θ)^(n-s)
    const likelihood = Math.pow(theta, s) * Math.pow(1 - theta, n - s);
    return {
      theta,
      likelihood,
      logLikelihood: s * Math.log(theta + 1e-10) + (n - s) * Math.log(1 - theta + 1e-10)
    };
  });

  // Find max likelihood for scaling
  const maxLikelihood = Math.max(...likelihoodData.map(d => d.likelihood));
  const maxLogLikelihood = Math.max(...likelihoodData.filter(d => d.theta > 0 && d.theta < 1).map(d => d.logLikelihood));
  const minLogLikelihood = Math.min(...likelihoodData.filter(d => d.theta > 0 && d.theta < 1).map(d => d.logLikelihood));

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🐔🐰 最大似然估计：鸡兔比例问题
        </h3>
        <p className="text-sm text-slate-500">Maximum Likelihood Estimation: Chicken-Rabbit Ratio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Problem Setup & Controls */}
        <div className="space-y-4">
          {/* Problem Description */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-amber-700 mb-3">🌾 问题设置</h4>
            <div className="text-xs text-slate-600 space-y-2">
              <div className="bg-amber-50 rounded p-2">
                农场散养大量鸡兔，<strong>兔子比例θ未知</strong>
              </div>
              <div className="bg-orange-50 rounded p-2">
                随机抓<strong>n</strong>只动物，其中<strong>s</strong>只兔子
              </div>
              <div className="bg-amber-50 rounded p-2">
                Xᵢ ∈ {'{0, 1}'}<br/>
                0 = 鸡, 1 = 兔
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">实验参数</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  抓取总数 n = {n}
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="1"
                  value={n}
                  onChange={(e) => {
                    const newN = Number(e.target.value);
                    setN(newN);
                    if (s > newN) setS(newN);
                  }}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>10</span>
                  <span>50</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  兔子数量 s = {s}
                </label>
                <input
                  type="range"
                  min="0"
                  max={n}
                  step="1"
                  value={s}
                  onChange={(e) => setS(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0</span>
                  <span>{n}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setN(20); setS(8); }}
                  className="px-2 py-1 rounded text-xs bg-amber-100 text-amber-700 hover:bg-amber-200"
                >
                  示例: 20,8
                </button>
                <button
                  onClick={() => { setN(30); setS(12); }}
                  className="px-2 py-1 rounded text-xs bg-orange-100 text-orange-700 hover:bg-orange-200"
                >
                  示例: 30,12
                </button>
              </div>
            </div>
          </div>

          {/* MLE Result */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 shadow-sm">
            <div className="text-center">
              <div className="text-xs opacity-90 mb-1">最大似然估计</div>
              <div className="text-2xl font-bold">θ̂ = {thetaMLE.toFixed(3)}</div>
              <div className="text-xs opacity-90 mt-1">= {s}/{n}</div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">📊 观测数据</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-slate-50 rounded p-2">
                <span className="text-slate-600">总数 n:</span>
                <span className="font-mono font-bold">{n}</span>
              </div>
              <div className="flex justify-between items-center bg-orange-50 rounded p-2">
                <span className="text-slate-600">兔子 s:</span>
                <span className="font-mono font-bold">{s}</span>
              </div>
              <div className="flex justify-between items-center bg-blue-50 rounded p-2">
                <span className="text-slate-600">鸡 n-s:</span>
                <span className="font-mono font-bold">{n - s}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {/* Likelihood Function (Figure 14a) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图14(a). 似然函数 L(θ)
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
                  {/* Grid lines */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <line
                      key={val}
                      x1={40 + val * 340}
                      y1="20"
                      x2={40 + val * 340}
                      y2="200"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                    />
                  ))}
                  
                  {/* Axes */}
                  <line x1="40" y1="200" x2="380" y2="200" stroke="#475569" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="200" stroke="#475569" strokeWidth="2" />
                  
                  {/* X-axis labels */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <text key={val} x={40 + val * 340} y="215" fontSize="10" fill="#64748b" textAnchor="middle">
                      {val.toFixed(1)}
                    </text>
                  ))}
                  
                  {/* Axis labels */}
                  <text x="210" y="235" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">θ</text>
                  <text x="20" y="110" fontSize="12" fill="#334155" textAnchor="middle" transform="rotate(-90 20 110)" fontWeight="bold">L(θ)</text>
                  
                  {/* Plot likelihood curve */}
                  <polyline
                    points={likelihoodData.map((d, i) => 
                      `${40 + d.theta * 340},${200 - (d.likelihood / maxLikelihood) * 160}`
                    ).join(' ')}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />
                  
                  {/* MLE point */}
                  <line
                    x1={40 + thetaMLE * 340}
                    y1="20"
                    x2={40 + thetaMLE * 340}
                    y2="200"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <circle
                    cx={40 + thetaMLE * 340}
                    cy={200 - (Math.pow(thetaMLE, s) * Math.pow(1 - thetaMLE, n - s) / maxLikelihood) * 160}
                    r="6"
                    fill="#10b981"
                    stroke="white"
                    strokeWidth="2"
                  />
                  
                  {/* MLE label */}
                  <text
                    x={40 + thetaMLE * 340}
                    y="12"
                    fontSize="11"
                    fill="#10b981"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    θ̂={thetaMLE.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                公式(8): L(θ) = θ<sup>{s}</sup>(1-θ)<sup>{n-s}</sup>
              </div>
            </div>

            {/* Log-Likelihood Function (Figure 14b) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图14(b). 对数似然函数 ln L(θ)
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
                  {/* Grid lines */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <line
                      key={val}
                      x1={40 + val * 340}
                      y1="20"
                      x2={40 + val * 340}
                      y2="200"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                    />
                  ))}
                  
                  {/* Axes */}
                  <line x1="40" y1="200" x2="380" y2="200" stroke="#475569" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="200" stroke="#475569" strokeWidth="2" />
                  
                  {/* X-axis labels */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <text key={val} x={40 + val * 340} y="215" fontSize="10" fill="#64748b" textAnchor="middle">
                      {val.toFixed(1)}
                    </text>
                  ))}
                  
                  {/* Axis labels */}
                  <text x="210" y="235" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">θ</text>
                  <text x="15" y="110" fontSize="12" fill="#334155" textAnchor="middle" transform="rotate(-90 15 110)" fontWeight="bold">ln L(θ)</text>
                  
                  {/* Plot log-likelihood curve */}
                  <polyline
                    points={likelihoodData
                      .filter(d => d.theta > 0.01 && d.theta < 0.99)
                      .map((d) => {
                        const normalizedVal = (d.logLikelihood - minLogLikelihood) / (maxLogLikelihood - minLogLikelihood);
                        return `${40 + d.theta * 340},${200 - normalizedVal * 160}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                  />
                  
                  {/* MLE point */}
                  <line
                    x1={40 + thetaMLE * 340}
                    y1="20"
                    x2={40 + thetaMLE * 340}
                    y2="200"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  {thetaMLE > 0 && thetaMLE < 1 && (
                    <circle
                      cx={40 + thetaMLE * 340}
                      cy={200 - ((s * Math.log(thetaMLE) + (n - s) * Math.log(1 - thetaMLE) - minLogLikelihood) / (maxLogLikelihood - minLogLikelihood)) * 160}
                      r="6"
                      fill="#10b981"
                      stroke="white"
                      strokeWidth="2"
                    />
                  )}
                  
                  {/* MLE label */}
                  <text
                    x={40 + thetaMLE * 340}
                    y="12"
                    fontSize="11"
                    fill="#10b981"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    θ̂={thetaMLE.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                公式(11): ln L(θ) = {s} ln θ + {n-s} ln(1-θ)
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">📐 MLE求解过程</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-3">
                  <div className="bg-blue-50 rounded p-3 text-xs font-mono">
                    <strong>步骤1：</strong>对数似然函数<br/>
                    ln L(θ) = s ln θ + (n-s) ln(1-θ)
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3 text-xs font-mono">
                    <strong>步骤2：</strong>求导并令其为0<br/>
                    d/dθ [ln L(θ)] = s/θ - (n-s)/(1-θ) = 0
                  </div>
                  
                  <div className="bg-green-50 rounded p-3 text-xs font-mono">
                    <strong>步骤3：</strong>求解<br/>
                    s(1-θ) = (n-s)θ<br/>
                    s - sθ = nθ - sθ<br/>
                    s = nθ
                  </div>
                  
                  <div className="bg-emerald-100 rounded p-3 text-xs font-mono text-center font-bold">
                    <strong>结果：</strong>θ̂<sub>MLE</sub> = s/n = {s}/{n} = {thetaMLE.toFixed(3)}
                  </div>
                </div>
              </div>
            </div>

            {/* Why Log-Likelihood */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-800 mb-3 text-sm">💡 为什么使用对数似然？</div>
              
              <div className="text-xs text-purple-700 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>1. 连乘变连加</strong><br/>
                  对数可以将连乘Π变成连加Σ，《数学要素》第12章
                </div>
                <div className="bg-white rounded p-3">
                  <strong>2. 避免浮点数下溢</strong><br/>
                  概率累积乘积会出现极小正数，计算机精度有限<br/>
                  取对数后更易识别，避免underflow
                </div>
                <div className="bg-white rounded p-3">
                  <strong>3. 单调递增</strong><br/>
                  对数函数单调递增，最大化ln L(θ) 等价于最大化L(θ)
                </div>
                <div className="bg-white rounded p-3">
                  <strong>4. 求导方便</strong><br/>
                  连乘→连加，求导更容易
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
          <li><strong>MLE定义</strong> — 找到让似然函数取得最大值的参数</li>
          <li><strong>似然函数</strong> — L(θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup>，不是概率分布（面积≠1）</li>
          <li><strong>对数似然</strong> — ln L(θ) = s ln θ + (n-s) ln(1-θ)</li>
          <li><strong>MLE结果</strong> — θ̂ = s/n，直观上就是样本比例</li>
          <li><strong>优化方法</strong> — 求导=0，解方程得到MLE</li>
        </ul>
      </div>
    </div>
  );
}
