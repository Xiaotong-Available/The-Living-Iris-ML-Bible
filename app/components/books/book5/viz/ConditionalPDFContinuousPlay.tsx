'use client';
import { useState, useMemo } from 'react';

// 2D Gaussian PDF
const bivariateGaussianPDF = (
  x: number, y: number,
  muX: number, muY: number,
  sigmaX: number, sigmaY: number,
  rho: number
): number => {
  const z1 = (x - muX) / sigmaX;
  const z2 = (y - muY) / sigmaY;
  const factor = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  const exponent = -1 / (2 * (1 - rho * rho)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2);
  return factor * Math.exp(exponent);
};

// Marginal PDF for Y
const marginalPDFY = (y: number, muY: number, sigmaY: number): number => {
  const z = (y - muY) / sigmaY;
  return Math.exp(-0.5 * z * z) / (sigmaY * Math.sqrt(2 * Math.PI));
};

// Conditional PDF f(X|Y=y) for bivariate Gaussian
const conditionalPDFXGivenY = (
  x: number, yGiven: number,
  muX: number, muY: number,
  sigmaX: number, sigmaY: number,
  rho: number
): number => {
  // Conditional mean and variance
  const condMean = muX + rho * (sigmaX / sigmaY) * (yGiven - muY);
  const condVar = sigmaX * sigmaX * (1 - rho * rho);
  const condStd = Math.sqrt(condVar);
  
  const z = (x - condMean) / condStd;
  return Math.exp(-0.5 * z * z) / (condStd * Math.sqrt(2 * Math.PI));
};

export default function ConditionalPDFContinuousPlay() {
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1.5);
  const [rho, setRho] = useState(0.6);
  const [yGiven, setYGiven] = useState(1);

  const muX = 0, muY = 0;

  // SVG dimensions
  const width = 400, height = 220;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xRange = [-4, 4];

  const scaleX = (x: number) => margin.left + ((x - xRange[0]) / (xRange[1] - xRange[0])) * chartW;
  const scaleY = (y: number, maxY: number) => margin.top + chartH - (y / maxY) * chartH * 0.9;

  // Marginal PDF f_X(x)
  const marginalXCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
      const z = (x - muX) / sigmaX;
      const y = Math.exp(-0.5 * z * z) / (sigmaX * Math.sqrt(2 * Math.PI));
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [sigmaX]);

  // Joint PDF slice f_{X,Y}(x, y=yGiven)
  const jointSliceCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    let area = 0;
    for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
      const y = bivariateGaussianPDF(x, yGiven, muX, muY, sigmaX, sigmaY, rho);
      points.push({ x, y });
      if (y > maxY) maxY = y;
      area += y * 0.1;
    }
    return { points, maxY, area };
  }, [yGiven, sigmaX, sigmaY, rho]);

  // Conditional PDF f_{X|Y}(x|y=yGiven)
  const conditionalCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
      const y = conditionalPDFXGivenY(x, yGiven, muX, muY, sigmaX, sigmaY, rho);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, [yGiven, sigmaX, sigmaY, rho]);

  // Conditional mean
  const condMean = muX + rho * (sigmaX / sigmaY) * (yGiven - muY);
  const condStd = sigmaX * Math.sqrt(1 - rho * rho);

  const maxYAll = Math.max(marginalXCurve.maxY, conditionalCurve.maxY) * 1.1;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎯 条件概率密度函数</h3>
        <p className="text-sm text-slate-500">贝叶斯定理：f(X|Y=y) = f(X,Y) / f(Y)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">参数设置</div>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-slate-500">σ_X: {sigmaX}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">σ_Y: {sigmaY}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">ρ (相关系数): {rho}</label>
                <input
                  type="range" min={-0.8} max={0.8} step={0.1} value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="pt-2 border-t border-slate-200">
                <label className="text-orange-600 font-medium">给定 Y = {yGiven}</label>
                <input
                  type="range" min={-2} max={2} step={0.5} value={yGiven}
                  onChange={(e) => setYGiven(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Conditional stats */}
          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">条件分布统计量</div>
            <div className="text-xs text-orange-700 space-y-1 font-mono">
              <div>给定 Y = {yGiven}</div>
              <div>条件均值: {condMean.toFixed(3)}</div>
              <div>条件标准差: {condStd.toFixed(3)}</div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">贝叶斯定理</div>
            <div className="text-xs text-rose-700 font-mono text-center">
              f<sub>X|Y</sub>(x|y) = f<sub>X,Y</sub>(x,y) / f<sub>Y</sub>(y)
            </div>
            <div className="text-xs text-rose-600 mt-2 text-center">
              联合 / 边缘 = 条件
            </div>
          </div>

          {/* Normalization */}
          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">归一化</div>
            <div className="text-xs text-amber-700">
              f<sub>X,Y</sub>(x, y={yGiven}) 面积 ≈ {jointSliceCurve.area.toFixed(4)}<br/>
              这正是 f<sub>Y</sub>({yGiven}) 的值<br/>
              除以它后，条件 PDF 面积 = 1
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              比较边缘 PDF 与条件 PDF（给定 Y = {yGiven}）
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <line x1={margin.left} y1={scaleY(0, maxYAll)} x2={width - margin.right} y2={scaleY(0, maxYAll)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* X axis ticks */}
              {[-3, -2, -1, 0, 1, 2, 3].map(v => (
                <g key={v}>
                  <text x={scaleX(v)} y={height - margin.bottom + 15} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}

              {/* Marginal PDF f_X(x) */}
              <path
                d={marginalXCurve.points.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y, maxYAll)}`
                ).join(' ')}
                fill="none"
                stroke="#6366f1"
                strokeWidth={2.5}
                strokeDasharray="6,3"
              />

              {/* Conditional PDF f_{X|Y}(x|y) - filled area */}
              <path
                d={`M ${scaleX(xRange[0])} ${scaleY(0, maxYAll)} ` +
                   conditionalCurve.points.map(p => `L ${scaleX(p.x)} ${scaleY(p.y, maxYAll)}`).join(' ') +
                   ` L ${scaleX(xRange[1])} ${scaleY(0, maxYAll)} Z`}
                fill="rgba(249, 115, 22, 0.2)"
                stroke="#f97316"
                strokeWidth={2.5}
              />

              {/* Conditional mean line */}
              <line
                x1={scaleX(condMean)}
                y1={margin.top}
                x2={scaleX(condMean)}
                y2={scaleY(0, maxYAll)}
                stroke="#f97316"
                strokeWidth={2}
                strokeDasharray="4,2"
              />
              <text x={scaleX(condMean)} y={margin.top - 5} textAnchor="middle" fontSize="9" fill="#f97316" fontWeight="bold">
                E[X|Y={yGiven}]={condMean.toFixed(2)}
              </text>

              {/* Marginal mean line */}
              <line
                x1={scaleX(muX)}
                y1={margin.top + 10}
                x2={scaleX(muX)}
                y2={scaleY(0, maxYAll) - 10}
                stroke="#6366f1"
                strokeWidth={1.5}
                strokeDasharray="2,2"
              />

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
            </svg>

            <div className="flex justify-center gap-4 mt-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-6 h-0.5 bg-indigo-500" style={{borderStyle: 'dashed'}}></span>
                f_X(x) 边缘
              </span>
              <span className="flex items-center gap-1">
                <span className="w-4 h-3 bg-orange-200 border border-orange-500 rounded"></span>
                f_{'{X|Y}'}(x|y) 条件
              </span>
            </div>
          </div>

          {/* Key insight */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-sm font-medium text-orange-800 mb-2">条件均值随 Y 变化</div>
              <div className="text-xs text-orange-700">
                当 ρ {'>'} 0：Y 增大 → 条件均值增大<br/>
                当 ρ {'<'} 0：Y 增大 → 条件均值减小<br/>
                当 ρ = 0：条件均值 = 边缘均值
              </div>
            </div>
            <div className="bg-rose-50 rounded-lg p-4">
              <div className="text-sm font-medium text-rose-800 mb-2">条件方差缩小</div>
              <div className="text-xs text-rose-700">
                条件方差 = σ²_X(1-ρ²)<br/>
                |ρ| 越大，条件方差越小<br/>
                知道 Y 后，X 的不确定性降低
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-800 mb-2">🔄 从联合到条件的过程</div>
            <div className="flex items-center justify-center gap-2 text-xs">
              <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">f_{'{X,Y}'}(x,y)</span>
              <span>→ 固定 y →</span>
              <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded">f_{'{X,Y}'}(x,y=c)</span>
              <span>→ ÷f_Y(c) →</span>
              <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">f_{'{X|Y}'}(x|y=c)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>条件 PDF</strong> 通过贝叶斯定理从联合 PDF 得到：f(X|Y) = f(X,Y)/f(Y)。
        除以边缘 PDF 实现<strong>归一化</strong>，使条件 PDF 面积为 1。
      </div>
    </div>
  );
}
