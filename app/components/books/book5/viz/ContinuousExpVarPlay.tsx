'use client';
import { useState, useMemo } from 'react';

export default function ContinuousExpVarPlay() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const [showWeighted, setShowWeighted] = useState(false);

  // Uniform distribution statistics
  const expectation = (a + b) / 2;
  const variance = Math.pow(b - a, 2) / 12;
  const std = Math.sqrt(variance);
  const eX2 = (a * a + a * b + b * b) / 3; // E[X²]

  // SVG dimensions
  const width = 400, height = 200;
  const margin = { top: 30, right: 30, bottom: 50, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = Math.min(a, -0.5) - 0.5;
  const xMax = Math.max(b, 1.5) + 0.5;
  const pdfHeight = 1 / (b - a);
  const yMax = showWeighted ? Math.max(pdfHeight, b * pdfHeight) * 1.2 : pdfHeight * 1.3;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - (y / yMax) * chartH;

  // Generate weighted curve points (x * f(x) for E[X])
  const weightedPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = a; x <= b; x += 0.02) {
      points.push({ x, y: x * pdfHeight });
    }
    return points;
  }, [a, b, pdfHeight]);

  // Generate x² weighted curve points (x² * f(x) for E[X²])
  const x2WeightedPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = a; x <= b; x += 0.02) {
      points.push({ x, y: x * x * pdfHeight });
    }
    return points;
  }, [a, b, pdfHeight]);

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">📊 连续随机变量的期望与方差</h3>
        <p className="text-sm text-slate-500">加权积分：概率密度作为权重</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">均匀分布 U[a, b]</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500">下界 a: {a}</label>
                <input
                  type="range"
                  min={-2}
                  max={0}
                  step={0.5}
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500">上界 b: {b}</label>
                <input
                  type="range"
                  min={0.5}
                  max={3}
                  step={0.5}
                  value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">显示模式</div>
            <button
              onClick={() => setShowWeighted(!showWeighted)}
              className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                showWeighted
                  ? 'bg-teal-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {showWeighted ? '📈 显示加权函数' : '📊 仅显示 PDF'}
            </button>
          </div>

          {/* Statistics */}
          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">统计量</div>
            <div className="text-xs text-teal-700 space-y-1 font-mono">
              <div>X ~ U({a}, {b})</div>
              <div className="border-t border-teal-200 pt-1 mt-1">
                E[X] = (a+b)/2 = <strong>{expectation.toFixed(3)}</strong>
              </div>
              <div>
                E[X²] = (a²+ab+b²)/3 = <strong>{eX2.toFixed(3)}</strong>
              </div>
              <div className="border-t border-teal-200 pt-1 mt-1">
                var(X) = E[X²] - (E[X])²
              </div>
              <div className="pl-4">
                = {eX2.toFixed(3)} - {Math.pow(expectation, 2).toFixed(3)}
              </div>
              <div className="pl-4">
                = <strong>{variance.toFixed(4)}</strong>
              </div>
              <div className="border-t border-teal-200 pt-1 mt-1">
                σ(X) = √var = <strong>{std.toFixed(4)}</strong>
              </div>
            </div>
          </div>

          {/* Formula verification */}
          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">公式验证</div>
            <div className="text-xs text-cyan-700 space-y-1 font-mono">
              <div>var = (b-a)²/12</div>
              <div className="pl-4">= ({b}-{a})²/12</div>
              <div className="pl-4">= {Math.pow(b-a, 2).toFixed(2)}/12</div>
              <div className="pl-4">= <strong>{variance.toFixed(4)}</strong> ✓</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showWeighted ? '加权函数与期望值' : 'PDF 与期望值位置'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* X axis ticks */}
              {Array.from({ length: Math.ceil(xMax - xMin) + 1 }, (_, i) => Math.floor(xMin) + i).map(x => (
                <g key={x}>
                  <line x1={scaleX(x)} y1={scaleY(0) - 3} x2={scaleX(x)} y2={scaleY(0) + 3} stroke="#64748b" />
                  <text x={scaleX(x)} y={scaleY(0) + 15} textAnchor="middle" fontSize="9" fill="#64748b">{x}</text>
                </g>
              ))}

              {showWeighted && (
                <>
                  {/* x*f(x) curve and area for E[X] */}
                  <path
                    d={`M ${scaleX(a)} ${scaleY(0)} ${weightedPoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ')} L ${scaleX(b)} ${scaleY(0)} Z`}
                    fill="rgba(20, 184, 166, 0.3)"
                    stroke="#14b8a6"
                    strokeWidth={2}
                  />
                  <text x={scaleX((a+b)/2)} y={scaleY(expectation * pdfHeight / 2)} textAnchor="middle" fontSize="10" fill="#0d9488" fontWeight="bold">
                    E[X] = {expectation.toFixed(2)}
                  </text>
                </>
              )}

              {/* PDF rectangle */}
              <rect
                x={scaleX(a)}
                y={scaleY(pdfHeight)}
                width={scaleX(b) - scaleX(a)}
                height={scaleY(0) - scaleY(pdfHeight)}
                fill={showWeighted ? "rgba(6, 182, 212, 0.1)" : "rgba(6, 182, 212, 0.2)"}
                stroke="#06b6d4"
                strokeWidth={2}
              />
              
              {/* Zero lines outside */}
              <line x1={margin.left} y1={scaleY(0)} x2={scaleX(a)} y2={scaleY(0)} stroke="#06b6d4" strokeWidth={2} />
              <line x1={scaleX(b)} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#06b6d4" strokeWidth={2} />

              {/* Expected value line */}
              <line
                x1={scaleX(expectation)}
                y1={margin.top}
                x2={scaleX(expectation)}
                y2={scaleY(0)}
                stroke="#f59e0b"
                strokeWidth={2.5}
                strokeDasharray="5,3"
              />
              <circle cx={scaleX(expectation)} cy={scaleY(0)} r={5} fill="#f59e0b" />
              <text x={scaleX(expectation)} y={margin.top - 8} textAnchor="middle" fontSize="10" fill="#f59e0b" fontWeight="bold">
                E[X] = {expectation.toFixed(2)}
              </text>

              {/* Standard deviation markers */}
              <line
                x1={scaleX(expectation - std)}
                y1={scaleY(0) - 10}
                x2={scaleX(expectation + std)}
                y2={scaleY(0) - 10}
                stroke="#ec4899"
                strokeWidth={2}
              />
              <line x1={scaleX(expectation - std)} y1={scaleY(0) - 15} x2={scaleX(expectation - std)} y2={scaleY(0) - 5} stroke="#ec4899" strokeWidth={2} />
              <line x1={scaleX(expectation + std)} y1={scaleY(0) - 15} x2={scaleX(expectation + std)} y2={scaleY(0) - 5} stroke="#ec4899" strokeWidth={2} />
              <text x={scaleX(expectation)} y={scaleY(0) - 18} textAnchor="middle" fontSize="8" fill="#ec4899">
                ±σ = ±{std.toFixed(2)}
              </text>

              {/* PDF height label */}
              <text x={scaleX(a) - 8} y={scaleY(pdfHeight) + 4} textAnchor="end" fontSize="9" fill="#06b6d4">
                {pdfHeight.toFixed(2)}
              </text>

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
            </svg>

            <div className="flex justify-center gap-4 mt-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-cyan-500 rounded"></span>
                PDF f(x)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-amber-500"></span>
                E[X]
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-pink-500"></span>
                ±σ
              </span>
              {showWeighted && (
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 bg-teal-400 rounded"></span>
                  x·f(x)
                </span>
              )}
            </div>
          </div>

          {/* Formulas */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-teal-50 rounded-lg p-4">
              <div className="text-sm font-medium text-teal-800 mb-2">期望值公式</div>
              <div className="font-mono text-teal-700 text-center text-sm">
                E[X] = ∫ x · f(x) dx
              </div>
              <div className="text-xs text-teal-600 mt-2 text-center">
                加权平均，f(x) 作为权重
              </div>
            </div>
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="text-sm font-medium text-cyan-800 mb-2">方差公式</div>
              <div className="font-mono text-cyan-700 text-center text-sm">
                var(X) = E[X²] - (E[X])²
              </div>
              <div className="text-xs text-cyan-600 mt-2 text-center">
                "平方的期望 - 期望的平方"
              </div>
            </div>
          </div>

          {/* Geometric interpretation */}
          <div className="bg-amber-50 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">🎯 几何解释</div>
            <div className="text-xs text-amber-700">
              计算期望值 E[X] 相当于找到一块<strong>均质木板的质心</strong>在长度方向上的位置。
              对于均匀分布，质心恰好在中点 (a+b)/2。
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>期望值</strong>是概率密度加权的平均值：E[X] = ∫ x·f(x)dx。
        <strong>方差</strong>衡量离散程度：var(X) = E[(X-E[X])²] = E[X²] - (E[X])²。
      </div>
    </div>
  );
}
