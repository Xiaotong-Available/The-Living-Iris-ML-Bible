'use client';
import { useState, useMemo } from 'react';

// 简化的鸢尾花数据 - 花萼长度与花萼宽度
const irisData = {
  sepalLength: [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0],
  // 每个花萼长度对应的花萼宽度条件期望
  conditionalMean: [3.045, 3.25, 3.125, 2.827, 2.983, 3.041, 3.071, 4.0],
  // 条件方差
  conditionalVar: [0.066, 0.238, 0.332, 0.208, 0.088, 0.019, 0.173, 0],
  // 边缘概率
  marginalProb: [0.073, 0.23, 0.19, 0.17, 0.21, 0.08, 0.047, 0.007],
};

export default function IrisConditionalExpectationPlay() {
  const [selectedX, setSelectedX] = useState(6.5);
  const [showErrorBars, setShowErrorBars] = useState(true);
  const [showCalculation, setShowCalculation] = useState(false);

  const idx = irisData.sepalLength.indexOf(selectedX);
  const condMean = irisData.conditionalMean[idx];
  const condVar = irisData.conditionalVar[idx];
  const condStd = Math.sqrt(condVar);

  // 计算总体期望（全期望定理）
  const totalMean = useMemo(() => {
    return irisData.sepalLength.reduce((sum, x, i) => 
      sum + irisData.conditionalMean[i] * irisData.marginalProb[i], 0);
  }, []);

  // 计算条件方差的期望
  const expCondVar = useMemo(() => {
    return irisData.sepalLength.reduce((sum, x, i) => 
      sum + irisData.conditionalVar[i] * irisData.marginalProb[i], 0);
  }, []);

  // 计算条件期望的方差
  const varCondExp = useMemo(() => {
    return irisData.sepalLength.reduce((sum, x, i) => 
      sum + Math.pow(irisData.conditionalMean[i] - totalMean, 2) * irisData.marginalProb[i], 0);
  }, [totalMean]);

  const totalVar = expCondVar + varCondExp;

  const width = 600, height = 300;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = 4, xMax = 8.5;
  const yMin = 0, yMax = 4.5;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🌸 鸢尾花数据：条件期望与条件方差</h3>
        <p className="text-sm text-slate-500">给定花萼长度，花萼宽度的条件期望</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">花萼长度 X₁</h4>
            <select
              value={selectedX}
              onChange={(e) => setSelectedX(parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            >
              {irisData.sepalLength.map(x => (
                <option key={x} value={x}>{x} cm</option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showErrorBars}
                onChange={(e) => setShowErrorBars(e.target.checked)}
                className="w-4 h-4 accent-emerald-500"
              />
              <span className="text-sm text-slate-600">显示误差棒</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCalculation}
                onChange={(e) => setShowCalculation(e.target.checked)}
                className="w-4 h-4 accent-teal-500"
              />
              <span className="text-sm text-slate-600">显示计算</span>
            </label>
          </div>

          {/* 条件统计量 */}
          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">
              条件统计量 (X₁ = {selectedX})
            </div>
            <div className="text-xs text-emerald-700 space-y-1">
              <div>E(X₂|X₁={selectedX}) = {condMean.toFixed(3)} cm</div>
              <div>var(X₂|X₁={selectedX}) = {condVar.toFixed(3)} cm²</div>
              <div>σ(X₂|X₁={selectedX}) = {condStd.toFixed(3)} cm</div>
            </div>
          </div>

          {/* 全期望定理 */}
          {showCalculation && (
            <div className="bg-teal-100 rounded-lg p-4">
              <div className="text-sm font-medium text-teal-800 mb-2">全期望定理</div>
              <div className="text-xs text-teal-700 font-mono">
                E(X₂) = {totalMean.toFixed(3)} cm
              </div>
            </div>
          )}

          {/* 全方差定理 */}
          {showCalculation && (
            <div className="bg-cyan-100 rounded-lg p-4">
              <div className="text-sm font-medium text-cyan-800 mb-2">全方差定理</div>
              <div className="text-xs text-cyan-700 space-y-1">
                <div>E[var(X₂|X₁)] = {expCondVar.toFixed(3)}</div>
                <div>var[E(X₂|X₁)] = {varCondExp.toFixed(3)}</div>
                <div className="font-bold pt-1 border-t border-cyan-300">
                  var(X₂) = {totalVar.toFixed(3)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 右侧：可视化 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              E(X₂ | X₁) ± σ(X₂ | X₁)
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-iris" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-iris)" />

              {/* 条件期望曲线 */}
              <path
                d={irisData.sepalLength.map((x, i) => {
                  const px = scaleX(x);
                  const py = scaleY(irisData.conditionalMean[i]);
                  return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                }).join(' ')}
                fill="none"
                stroke="#10b981"
                strokeWidth={2}
              />

              {/* 误差棒 */}
              {showErrorBars && irisData.sepalLength.map((x, i) => {
                const mean = irisData.conditionalMean[i];
                const std = Math.sqrt(irisData.conditionalVar[i]);
                const px = scaleX(x);
                return (
                  <g key={i}>
                    <line
                      x1={px}
                      y1={scaleY(mean - std)}
                      x2={px}
                      y2={scaleY(mean + std)}
                      stroke="#14b8a6"
                      strokeWidth={2}
                      opacity={0.5}
                    />
                    <line x1={px - 4} y1={scaleY(mean - std)} x2={px + 4} y2={scaleY(mean - std)} 
                      stroke="#14b8a6" strokeWidth={2} />
                    <line x1={px - 4} y1={scaleY(mean + std)} x2={px + 4} y2={scaleY(mean + std)} 
                      stroke="#14b8a6" strokeWidth={2} />
                  </g>
                );
              })}

              {/* 数据点 */}
              {irisData.sepalLength.map((x, i) => (
                <circle
                  key={i}
                  cx={scaleX(x)}
                  cy={scaleY(irisData.conditionalMean[i])}
                  r={x === selectedX ? 7 : 5}
                  fill={x === selectedX ? '#f59e0b' : '#10b981'}
                  stroke={x === selectedX ? '#d97706' : '#059669'}
                  strokeWidth={2}
                  className="cursor-pointer"
                  onClick={() => setSelectedX(x)}
                />
              ))}

              {/* 选中点的标注 */}
              {(() => {
                const px = scaleX(selectedX);
                const py = scaleY(condMean);
                return (
                  <g>
                    <line x1={px} y1={margin.top} x2={px} y2={margin.top + chartH}
                      stroke="#f59e0b" strokeWidth={1} strokeDasharray="4,4" opacity={0.5} />
                    <line x1={margin.left} y1={py} x2={margin.left + chartW} y2={py}
                      stroke="#f59e0b" strokeWidth={1} strokeDasharray="4,4" opacity={0.5} />
                    <text x={px} y={margin.top - 10} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#f59e0b">
                      X₁ = {selectedX}
                    </text>
                    <text x={margin.left - 10} y={py + 4} textAnchor="end" fontSize="10" fill="#f59e0b">
                      {condMean.toFixed(2)}
                    </text>
                  </g>
                );
              })()}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} 
                stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} 
                stroke="#64748b" strokeWidth={1.5} />

              {/* X axis labels */}
              {[4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} 
                    stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="9" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* Y axis labels */}
              {[0, 1, 2, 3, 4].map(v => (
                <g key={v}>
                  <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#64748b" />
                  <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="9" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#374151">
                花萼长度 X₁ (cm)
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                花萼宽度 X₂ (cm)
              </text>
            </svg>
          </div>

          {/* 解释 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-lg p-3">
              <div className="text-sm font-medium text-emerald-700 mb-1">● 条件期望</div>
              <div className="text-xs text-emerald-600">
                给定X₁时，X₂的"预测"值<br/>
                即回归的本质
              </div>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <div className="text-sm font-medium text-teal-700 mb-1">| 误差棒</div>
              <div className="text-xs text-teal-600">
                ± σ 表示波动范围<br/>
                越长说明不确定性越大
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>条件期望 E(X₂|X₁)</strong> 代表给定花萼长度时，花萼宽度的"预测"值。
        <strong>误差棒</strong>显示 ± 标准差范围，表示预测的不确定性。
        这与<strong>回归思想</strong>本质上相同——回归可以看成是条件概率！
      </div>
    </div>
  );
}
