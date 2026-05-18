'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function CorrelatedBrownianExplorer() {
  const [rho, setRho] = useState(0.8);
  const [mu1, setMu1] = useState(0.3);
  const [mu2, setMu2] = useState(0.3);
  const [sigma1] = useState(1);
  const [sigma2] = useState(1);
  const [numSteps] = useState(200);
  const [showScatter, setShowScatter] = useState(true);

  const randomNormal = () => {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };

  const correlatedPaths = useMemo(() => {
    const dt = 1;
    const path1: number[] = [0];
    const path2: number[] = [0];
    const deltaX1: number[] = [];
    const deltaX2: number[] = [];

    const covMatrix = [
      [sigma1 ** 2, rho * sigma1 * sigma2],
      [rho * sigma1 * sigma2, sigma2 ** 2]
    ];

    const L11 = Math.sqrt(covMatrix[0][0]);
    const L21 = covMatrix[1][0] / L11;
    const L22 = Math.sqrt(covMatrix[1][1] - L21 ** 2);

    for (let i = 0; i < numSteps; i++) {
      const z1 = randomNormal();
      const z2 = randomNormal();
      
      const dx1 = mu1 * dt + L11 * Math.sqrt(dt) * z1;
      const dx2 = mu2 * dt + (L21 * z1 + L22 * z2) * Math.sqrt(dt);
      
      deltaX1.push(dx1);
      deltaX2.push(dx2);
      
      path1.push(path1[i] + dx1);
      path2.push(path2[i] + dx2);
    }

    return { path1, path2, deltaX1, deltaX2 };
  }, [rho, mu1, mu2, sigma1, sigma2, numSteps]);

  const width = 1000;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };

  const scatterWidth = showScatter ? 350 : 0;
  const timeSeriesWidth = width - scatterWidth - padding.left - padding.right - (showScatter ? 40 : 0);
  const chartHeight = height - padding.top - padding.bottom;

  const yMin = Math.min(...correlatedPaths.path1, ...correlatedPaths.path2) * 1.1;
  const yMax = Math.max(...correlatedPaths.path1, ...correlatedPaths.path2) * 1.1;

  const xScaleTime = (t: number) => padding.left + (t / numSteps) * timeSeriesWidth;
  const yScaleTime = (v: number) => padding.top + chartHeight / 2 - (v / (yMax - yMin)) * chartHeight;

  const deltaXMin = Math.min(...correlatedPaths.deltaX1, ...correlatedPaths.deltaX2) * 1.1;
  const deltaXMax = Math.max(...correlatedPaths.deltaX1, ...correlatedPaths.deltaX2) * 1.1;
  const xScaleScatter = (v: number) => padding.left + timeSeriesWidth + 60 + ((v - deltaXMin) / (deltaXMax - deltaXMin)) * (scatterWidth - 80);
  const yScaleScatter = (v: number) => padding.top + chartHeight - ((v - deltaXMin) / (deltaXMax - deltaXMin)) * chartHeight;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              相关性布朗运动探索器
            </h3>
            <p className="text-indigo-100 text-sm">
              观察两条相关布朗运动的联动关系
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div>相关系数 ρ = {rho.toFixed(2)}</div>
              <div>步数: {numSteps}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="font-bold text-slate-800">快速切换预设（图17-20）</div>
            <div className="flex gap-2">
              <button
                onClick={() => setRho(0.8)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  Math.abs(rho - 0.8) < 0.1
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-white text-green-700 border border-green-300 hover:bg-green-50'
                }`}
              >
                图17-18：ρ = +0.8
              </button>
              <button
                onClick={() => setRho(-0.8)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  Math.abs(rho + 0.8) < 0.1
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-white text-red-700 border border-red-300 hover:bg-red-50'
                }`}
              >
                图19-20：ρ = -0.8
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                相关系数 ρ = {rho.toFixed(2)}
              </label>
            </div>
            <input
              type="range"
              min="-0.95"
              max="0.95"
              step="0.05"
              value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-0.95</span>
              <span>0</span>
              <span>+0.95</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                X₁漂移率 µ₁ = {mu1.toFixed(2)}
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={mu1}
              onChange={(e) => setMu1(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>1.0</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                X₂漂移率 µ₂ = {mu2.toFixed(2)}
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={mu2}
              onChange={(e) => setMu2(parseFloat(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>1.0</span>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showScatter}
              onChange={(e) => setShowScatter(e.target.checked)}
              className="w-4 h-4 accent-indigo-500"
            />
            显示增量散点图
          </label>
        </div>

        <div className="mb-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-600 text-xl">📊</span>
            <div>
              <div className="font-bold text-cyan-900 mb-2">当前展示的图表</div>
              <div className="text-xs text-cyan-800 space-y-1">
                {rho > 0.5 && (
                  <>
                    <div>• <strong>图17（左侧散点图）：</strong>分步步长散点图，ρ = {rho.toFixed(1)}（正相关，正斜率椭圆）</div>
                    <div>• <strong>图18（右侧轨迹）：</strong>两条具有正相关的行走轨迹，X₁和X₂同向运动</div>
                  </>
                )}
                {rho < -0.5 && (
                  <>
                    <div>• <strong>图19（左侧散点图）：</strong>分步步长散点图，ρ = {rho.toFixed(1)}（负相关，负斜率椭圆）</div>
                    <div>• <strong>图20（右侧轨迹）：</strong>两条具有负相关的行走轨迹，X₁和X₂反向运动</div>
                  </>
                )}
                {Math.abs(rho) <= 0.5 && (
                  <div>• 调整ρ至±0.8查看原文图17-18或图19-20</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {rho > 0.5 ? '图18：两条正相关布朗运动' : rho < -0.5 ? '图20：两条负相关布朗运动' : `两条相关布朗运动（ρ = ${rho.toFixed(2)}）`}
            </text>

            <g>
              <line x1={padding.left} y1={yScaleTime(0)} x2={padding.left + timeSeriesWidth} y2={yScaleTime(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="5,5" />
              <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
              <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + timeSeriesWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

              <motion.path
                d={correlatedPaths.path1.map((v, t) => `${t === 0 ? 'M' : 'L'} ${xScaleTime(t)} ${yScaleTime(v)}`).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={2.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5 }}
              />

              <motion.path
                d={correlatedPaths.path2.map((v, t) => `${t === 0 ? 'M' : 'L'} ${xScaleTime(t)} ${yScaleTime(v)}`).join(' ')}
                fill="none"
                stroke="#f97316"
                strokeWidth={2.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.2 }}
              />

              <text x={padding.left + timeSeriesWidth / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                时间步 n
              </text>
              <text x={15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                位置
              </text>

              <g transform={`translate(${padding.left + timeSeriesWidth - 80}, ${padding.top + 10})`}>
                <rect x={0} y={0} width={75} height={50} fill="white" fillOpacity={0.95} stroke="#cbd5e1" strokeWidth={1} rx={4} />
                <line x1={8} y1={18} x2={28} y2={18} stroke="#3b82f6" strokeWidth={2.5} />
                <text x={35} y={22} className="text-xs fill-slate-600">X₁</text>
                <line x1={8} y1={35} x2={28} y2={35} stroke="#f97316" strokeWidth={2.5} />
                <text x={35} y={39} className="text-xs fill-slate-600">X₂</text>
              </g>
            </g>

            {showScatter && (
              <g transform={`translate(${padding.left + timeSeriesWidth + 40}, 0)`}>
                <rect x={0} y={padding.top} width={scatterWidth - 40} height={chartHeight} fill="none" stroke="#e5e7eb" strokeWidth={1} />
                <line x1={xScaleScatter(0) - (padding.left + timeSeriesWidth + 40)} y1={padding.top} x2={xScaleScatter(0) - (padding.left + timeSeriesWidth + 40)} y2={padding.top + chartHeight} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />
                <line x1={0} y1={yScaleScatter(0)} x2={scatterWidth - 40} y2={yScaleScatter(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3,3" />

                {correlatedPaths.deltaX1.map((dx1, i) => (
                  <motion.circle
                    key={i}
                    cx={xScaleScatter(dx1) - (padding.left + timeSeriesWidth + 40)}
                    cy={yScaleScatter(correlatedPaths.deltaX2[i])}
                    r={2}
                    fill="#8b5cf6"
                    opacity={0.4}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.003 }}
                  />
                ))}

                <text x={(scatterWidth - 40) / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-600 font-medium">
                  ΔX₁
                </text>
                <text x={-15} y={padding.top + chartHeight / 2} textAnchor="middle" transform={`rotate(-90, -15, ${padding.top + chartHeight / 2})`} className="text-xs fill-slate-600 font-medium">
                  ΔX₂
                </text>

                <text x={(scatterWidth - 40) / 2} y={padding.top - 10} textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                  {rho > 0.5 ? '图17：增量散点图（正相关）' : rho < -0.5 ? '图19：增量散点图（负相关）' : '增量散点图'}
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200 mb-6">
          <h4 className="font-bold text-indigo-800 mb-4">📐 相关布朗运动公式</h4>
          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="font-mono text-center text-sm mb-3">
              ΔX(t) = E(X)Δt + ZR√Δt
            </div>
            <div className="text-xs text-slate-600 text-center mb-3">
              其中 X(t) ~ N(E(X)t, Σt)，R为Σ的Cholesky分解
            </div>
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="font-semibold text-indigo-800 mb-2">协方差矩阵Σ</div>
              <div className="font-mono text-xs text-center">
                Σ = [σ₁², ρσ₁σ₂; ρσ₁σ₂, σ₂²]
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 mt-3">
              <div className="font-semibold text-purple-800 mb-2">Cholesky分解</div>
              <div className="font-mono text-xs text-center">
                Σ = LLᵀ，L = [L₁₁, 0; L₂₁, L₂₂]
              </div>
              <div className="text-xs text-slate-600 text-center mt-1">
                L₁₁ = σ₁, L₂₁ = ρσ₂, L₂₂ = σ₂√(1-ρ²)
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="font-semibold text-indigo-700 mb-2">正相关（ρ &gt; 0）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• X₁增加时，X₂倾向增加</div>
                <div>• 散点图呈正斜率</div>
                <div>• 两条轨迹同向运动</div>
                <div>• 例：相关股票价格</div>
              </div>
            </div>

            <div>
              <div className="font-semibold text-purple-700 mb-2">负相关（ρ &lt; 0）</div>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• X₁增加时，X₂倾向减少</div>
                <div>• 散点图呈负斜率</div>
                <div>• 两条轨迹反向运动</div>
                <div>• 例：对冲资产组合</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border-2 border-red-300">
            <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
              <span>📉</span>
              <span className="text-sm">ρ &lt; 0（负相关）</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 一升一降</div>
              <div>• 分散风险</div>
              <div>• 对冲策略</div>
              <div>• 负斜率散点</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border-2 border-slate-300">
            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span>⚖️</span>
              <span className="text-sm">ρ = 0（无关）</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 独立运动</div>
              <div>• 圆形散点</div>
              <div>• 无联动</div>
              <div>• 分散投资</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>📈</span>
              <span className="text-sm">ρ &gt; 0（正相关）</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 同涨同跌</div>
              <div>• 风险集中</div>
              <div>• 趋势一致</div>
              <div>• 正斜率散点</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
          <div className="flex gap-3">
            <span className="text-yellow-600 text-xl">📚</span>
            <div>
              <div className="font-bold text-yellow-900 mb-2">Python实现参考</div>
              <div className="text-xs text-yellow-800 space-y-1">
                <div>• <strong>Bk6_Ch8_05.ipynb：</strong>相关布朗运动矩阵运算</div>
                <div>• <strong>关键步骤：</strong>构造协方差矩阵Σ → Cholesky分解 → 生成相关随机数</div>
                <div>• <strong>numpy函数：</strong>np.linalg.cholesky(Σ)，np.random.randn()</div>
                <div>• <strong>应用：</strong>多资产组合模拟、风险管理、配对交易</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
