'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

interface DataPoint {
  x: number;
  y: number;
}

export default function StatisticalRegression() {
  const [showDerivation, setShowDerivation] = useState(false);
  const [highlightMean, setHighlightMean] = useState(false);

  const dataPoints: DataPoint[] = [
    { x: 32, y: 22 }, { x: 110, y: 53 }, { x: 71, y: 39 },
    { x: 79, y: 40 }, { x: 45, y: 25 }, { x: 20, y: 15 },
    { x: 56, y: 34 }, { x: 55, y: 34 }, { x: 87, y: 52 },
    { x: 68, y: 41 }, { x: 87, y: 43 }, { x: 63, y: 33 },
    { x: 31, y: 24 }, { x: 88, y: 52 }
  ];

  // 计算统计量
  const stats = useMemo(() => {
    const n = dataPoints.length;
    const meanX = dataPoints.reduce((sum, p) => sum + p.x, 0) / n;
    const meanY = dataPoints.reduce((sum, p) => sum + p.y, 0) / n;

    // 标准差（样本标准差，ddof=1）
    const varX = dataPoints.reduce((sum, p) => sum + Math.pow(p.x - meanX, 2), 0) / (n - 1);
    const varY = dataPoints.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0) / (n - 1);
    const stdX = Math.sqrt(varX);
    const stdY = Math.sqrt(varY);

    // 协方差
    const cov = dataPoints.reduce((sum, p) => sum + (p.x - meanX) * (p.y - meanY), 0) / (n - 1);

    // 相关系数
    const rho = cov / (stdX * stdY);

    // 回归系数
    const slope = rho * (stdY / stdX);
    const intercept = meanY - slope * meanX;

    return {
      n,
      meanX,
      meanY,
      stdX,
      stdY,
      varX,
      varY,
      cov,
      rho,
      slope,
      intercept
    };
  }, [dataPoints]);

  const scale = 3.5;
  const offsetX = 50;
  const offsetY = 350;

  const toScreenX = (x: number) => offsetX + x * scale;
  const toScreenY = (y: number) => offsetY - y * scale;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">统计视角：相关性与回归</h3>
        <p className="text-sm text-slate-600">
          从协方差和相关系数理解线性回归参数
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <svg width="450" height="400" className="border border-slate-200 rounded bg-gradient-to-br from-slate-50 to-white">
            {/* 网格 */}
            {[0, 20, 40, 60, 80, 100, 120].map(x => (
              <line
                key={`vgrid-${x}`}
                x1={toScreenX(x)}
                y1={offsetY}
                x2={toScreenX(x)}
                y2={offsetY - 80 * scale}
                stroke="#E5E7EB"
                strokeWidth={1}
              />
            ))}
            {[0, 20, 40, 60, 80].map(y => (
              <line
                key={`hgrid-${y}`}
                x1={offsetX}
                y1={toScreenY(y)}
                x2={offsetX + 120 * scale}
                y2={toScreenY(y)}
                stroke="#E5E7EB"
                strokeWidth={1}
              />
            ))}

            {/* 坐标轴 */}
            <line x1={offsetX} y1={offsetY} x2={offsetX + 120 * scale} y2={offsetY} stroke="#1F2937" strokeWidth={2} />
            <line x1={offsetX} y1={offsetY} x2={offsetX} y2={offsetY - 80 * scale} stroke="#1F2937" strokeWidth={2} />

            {/* 回归线 */}
            <line
              x1={toScreenX(0)}
              y1={toScreenY(stats.intercept)}
              x2={toScreenX(120)}
              y2={toScreenY(stats.slope * 120 + stats.intercept)}
              stroke="#8B5CF6"
              strokeWidth={3}
            />

            {/* 均值线（虚线） */}
            {highlightMean && (
              <>
                <line
                  x1={toScreenX(stats.meanX)}
                  y1={offsetY}
                  x2={toScreenX(stats.meanX)}
                  y2={offsetY - 80 * scale}
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                  opacity={0.6}
                />
                <line
                  x1={offsetX}
                  y1={toScreenY(stats.meanY)}
                  x2={offsetX + 120 * scale}
                  y2={toScreenY(stats.meanY)}
                  stroke="#F59E0B"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                  opacity={0.6}
                />
              </>
            )}

            {/* 数据点 */}
            {dataPoints.map((point, idx) => (
              <motion.circle
                key={`point-${idx}`}
                cx={toScreenX(point.x)}
                cy={toScreenY(point.y)}
                r={4}
                fill="#3B82F6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.03 }}
              />
            ))}

            {/* 均值点（高亮时） */}
            {highlightMean && (
              <motion.g
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <circle
                  cx={toScreenX(stats.meanX)}
                  cy={toScreenY(stats.meanY)}
                  r={8}
                  fill="#F59E0B"
                  stroke="white"
                  strokeWidth={2}
                />
                <text
                  x={toScreenX(stats.meanX) + 15}
                  y={toScreenY(stats.meanY) - 10}
                  className="text-xs fill-amber-700 font-semibold"
                >
                  (x̄, ȳ)
                </text>
              </motion.g>
            )}
          </svg>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-purple-600"></div>
              <span>回归线</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>数据点</span>
            </div>
            <button
              onClick={() => setHighlightMean(!highlightMean)}
              className="flex items-center gap-2 px-3 py-1 bg-amber-100 hover:bg-amber-200 rounded-lg text-amber-800 text-xs font-semibold transition-all"
            >
              {highlightMean ? '隐藏' : '显示'}均值点
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3">基本统计量</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">样本数量</div>
                <div className="font-mono font-bold text-purple-700">n = {stats.n}</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">相关系数</div>
                <div className="font-mono font-bold text-purple-700">ρ = {stats.rho.toFixed(4)}</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">均值 x̄</div>
                <div className="font-mono font-bold text-blue-700">{stats.meanX.toFixed(2)}</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">均值 ȳ</div>
                <div className="font-mono font-bold text-blue-700">{stats.meanY.toFixed(2)}</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">标准差 σₓ</div>
                <div className="font-mono font-bold text-cyan-700">{stats.stdX.toFixed(2)}</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="text-slate-600 text-xs mb-1">标准差 σᵧ</div>
                <div className="font-mono font-bold text-cyan-700">{stats.stdY.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <h4 className="font-semibold text-indigo-900 mb-3">回归系数计算</h4>
            
            <div className="space-y-3">
              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-2">斜率公式</div>
                <div className="font-mono text-sm text-center mb-2">
                  a = ρ × (σᵧ / σₓ)
                </div>
                <div className="font-mono text-xs text-slate-500 text-center">
                  = {stats.rho.toFixed(4)} × ({stats.stdY.toFixed(2)} / {stats.stdX.toFixed(2)})
                </div>
                <div className="font-mono text-lg font-bold text-indigo-700 text-center mt-2">
                  a = {stats.slope.toFixed(4)}
                </div>
              </div>

              <div className="bg-white p-3 rounded">
                <div className="text-xs text-slate-600 mb-2">截距公式</div>
                <div className="font-mono text-sm text-center mb-2">
                  b = ȳ - a × x̄
                </div>
                <div className="font-mono text-xs text-slate-500 text-center">
                  = {stats.meanY.toFixed(2)} - {stats.slope.toFixed(4)} × {stats.meanX.toFixed(2)}
                </div>
                <div className="font-mono text-lg font-bold text-purple-700 text-center mt-2">
                  b = {stats.intercept.toFixed(4)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowDerivation(!showDerivation)}
              className="w-full p-4 text-left font-semibold text-slate-800 hover:bg-slate-100 transition-all flex items-center justify-between"
            >
              <span>📐 公式推导详解</span>
              <span className="text-sm text-slate-500">
                {showDerivation ? '▼ 收起' : '▶ 展开'}
              </span>
            </button>

            {showDerivation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-4 pt-0 space-y-3 text-sm"
              >
                <div className="bg-white p-3 rounded border-l-2 border-cyan-500">
                  <div className="font-semibold text-cyan-900 mb-1">协方差定义</div>
                  <div className="font-mono text-xs">Cov(X,Y) = Σ(xᵢ - x̄)(yᵢ - ȳ) / (n-1)</div>
                  <div className="text-xs text-slate-600 mt-1">
                    当前值: {stats.cov.toFixed(2)}
                  </div>
                </div>

                <div className="bg-white p-3 rounded border-l-2 border-blue-500">
                  <div className="font-semibold text-blue-900 mb-1">相关系数定义</div>
                  <div className="font-mono text-xs">ρ = Cov(X,Y) / (σₓ × σᵧ)</div>
                  <div className="text-xs text-slate-600 mt-1">
                    范围: [-1, 1]，表示线性相关强度
                  </div>
                </div>

                <div className="bg-white p-3 rounded border-l-2 border-indigo-500">
                  <div className="font-semibold text-indigo-900 mb-1">斜率的统计意义</div>
                  <div className="font-mono text-xs mb-1">a = Cov(X,Y) / Var(X)</div>
                  <div className="font-mono text-xs">= ρ × (σᵧ / σₓ)</div>
                  <div className="text-xs text-slate-600 mt-1">
                    相关性乘以标准差比例
                  </div>
                </div>

                <div className="bg-white p-3 rounded border-l-2 border-purple-500">
                  <div className="font-semibold text-purple-900 mb-1">回归线的性质</div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>• 回归线必过均值点 (x̄, ȳ)</div>
                    <div>• 斜率由相关性和标准差比例决定</div>
                    <div>• ρ=1时完全正相关，ρ=-1时完全负相关</div>
                    <div>• ρ=0时无线性关系（斜率为0）</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-amber-900 mb-2 text-sm">💡 关键洞察</h4>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>• 相关系数 ρ = {stats.rho.toFixed(3)} 表明{stats.rho > 0.7 ? '强' : stats.rho > 0.4 ? '中等' : '弱'}正相关</li>
              <li>• 回归线斜率由相关性和标准差比例共同决定</li>
              <li>• 截距确保回归线通过数据中心点</li>
              <li>• 这种方法与矩阵方法结果完全一致</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
