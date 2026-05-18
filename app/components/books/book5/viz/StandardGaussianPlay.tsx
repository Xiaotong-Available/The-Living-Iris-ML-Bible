'use client';
import { useState, useMemo } from 'react';

// 标准正态分布PDF
const stdPDF = (z: number) => {
  return (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);
};

// 标准正态分布CDF（误差函数近似）
const stdCDF = (z: number) => {
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  };
  return 0.5 * (1 + erf(z / Math.sqrt(2)));
};

// PDF的一阶导数
const pdfFirstDerivative = (z: number) => {
  return -z * stdPDF(z);
};

// PDF的二阶导数
const pdfSecondDerivative = (z: number) => {
  return (z * z - 1) * stdPDF(z);
};

export default function StandardGaussianPlay() {
  const [showMode, setShowMode] = useState<'all' | 'derivatives'>('all');
  const [selectedZ, setSelectedZ] = useState(0);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const width = 700, height = showMode === 'all' ? 500 : 600;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = showMode === 'all' ? 180 : 120;

  const zMin = -4, zMax = 4;
  
  const scaleZ = (z: number) => margin.left + ((z - zMin) / (zMax - zMin)) * chartW;

  // 生成曲线点
  const curveData = useMemo(() => {
    const points = [];
    for (let z = zMin; z <= zMax; z += 0.05) {
      points.push({
        z,
        pdf: stdPDF(z),
        cdf: stdCDF(z),
        d1: pdfFirstDerivative(z),
        d2: pdfSecondDerivative(z)
      });
    }
    return points;
  }, []);

  // Z分数计算
  const [originalX, setOriginalX] = useState(70);
  const [mean, setMean] = useState(50);
  const [std, setStd] = useState(10);
  const zScore = (originalX - mean) / std;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📐 标准正态分布 N(0, 1)
        </h3>
        <p className="text-sm text-slate-500">期望为0，标准差为1的特殊高斯分布</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示模式</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={showMode === 'all'}
                  onChange={() => setShowMode('all')}
                  className="w-4 h-4 accent-blue-500"
                />
                <span className="text-sm">PDF & CDF</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={showMode === 'derivatives'}
                  onChange={() => setShowMode('derivatives')}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">全部四条曲线</span>
              </label>
            </div>
            <label className="flex items-center gap-2 cursor-pointer mt-3">
              <input
                type="checkbox"
                checked={showAnnotations}
                onChange={(e) => setShowAnnotations(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm">显示标注</span>
            </label>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">关键值</div>
            <div className="text-xs text-indigo-700 space-y-2">
              <div>
                <strong>z = 0:</strong>
                <div className="font-mono bg-white rounded p-1 mt-1">
                  f(0) ≈ 0.399 ≈ 0.4
                </div>
              </div>
              <div>
                <strong>拐点:</strong>
                <div className="font-mono bg-white rounded p-1 mt-1">
                  z = ±1
                </div>
              </div>
              <div>
                <strong>F(0):</strong>
                <div className="font-mono bg-white rounded p-1 mt-1">
                  0.5 (50%)
                </div>
              </div>
            </div>
          </div>

          {/* Z分数计算器 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">Z分数计算器</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">原始值 x</label>
                <input
                  type="number"
                  value={originalX}
                  onChange={(e) => setOriginalX(parseFloat(e.target.value))}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">均值 μ</label>
                <input
                  type="number"
                  value={mean}
                  onChange={(e) => setMean(parseFloat(e.target.value))}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">标准差 σ</label>
                <input
                  type="number"
                  value={std}
                  onChange={(e) => setStd(parseFloat(e.target.value))}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
              <div className="bg-purple-100 rounded p-3">
                <div className="text-xs font-medium text-purple-700 mb-1">Z分数：</div>
                <div className="font-mono text-lg text-purple-600 text-center">
                  z = {zScore.toFixed(3)}
                </div>
                <div className="text-xs text-purple-500 mt-2">
                  距均值 {Math.abs(zScore).toFixed(2)} 倍标准差
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showMode === 'all' ? 'PDF 与 CDF' : 'CDF, PDF, 一阶导数, 二阶导数'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-std" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {showMode === 'all' ? (
                <>
                  {/* PDF部分 */}
                  <g>
                    <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-std)" />
                    
                    {/* PDF曲线 */}
                    <path
                      d={curveData.map((p, i) => {
                        const y = margin.top + chartH - (p.pdf / 0.5) * chartH;
                        return `${i === 0 ? 'M' : 'L'} ${scaleZ(p.z)} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth={3}
                    />

                    {showAnnotations && (
                      <>
                        {/* 最大值点 */}
                        <circle
                          cx={scaleZ(0)}
                          cy={margin.top + chartH - (stdPDF(0) / 0.5) * chartH}
                          r={5}
                          fill="#1f2937"
                          stroke="white"
                          strokeWidth={2}
                        />
                        
                        {/* 拐点 */}
                        {[-1, 1].map(z => (
                          <circle
                            key={z}
                            cx={scaleZ(z)}
                            cy={margin.top + chartH - (stdPDF(z) / 0.5) * chartH}
                            r={4}
                            fill="#ef4444"
                            stroke="white"
                            strokeWidth={2}
                          />
                        ))}
                      </>
                    )}

                    <text x={margin.left + chartW / 2} y={margin.top - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#3b82f6">
                      PDF f(z)
                    </text>
                  </g>

                  {/* CDF部分 */}
                  <g transform={`translate(0, ${chartH + 80})`}>
                    <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-std)" />
                    
                    {/* CDF曲线 */}
                    <path
                      d={curveData.map((p, i) => {
                        const y = margin.top + chartH - p.cdf * chartH;
                        return `${i === 0 ? 'M' : 'L'} ${scaleZ(p.z)} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth={3}
                    />

                    {showAnnotations && (
                      <circle
                        cx={scaleZ(0)}
                        cy={margin.top + chartH - 0.5 * chartH}
                        r={5}
                        fill="#1f2937"
                        stroke="white"
                        strokeWidth={2}
                      />
                    )}

                    <text x={margin.left + chartW / 2} y={margin.top - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#10b981">
                      CDF F(z)
                    </text>
                  </g>

                  {/* X轴（底部） */}
                  <line
                    x1={margin.left}
                    y1={margin.top + chartH * 2 + 80}
                    x2={margin.left + chartW}
                    y2={margin.top + chartH * 2 + 80}
                    stroke="#374151"
                    strokeWidth={2}
                  />
                  {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(v => (
                    <g key={v}>
                      <line
                        x1={scaleZ(v)}
                        y1={margin.top + chartH * 2 + 80}
                        x2={scaleZ(v)}
                        y2={margin.top + chartH * 2 + 85}
                        stroke="#374151"
                      />
                      <text x={scaleZ(v)} y={margin.top + chartH * 2 + 100} textAnchor="middle" fontSize="11" fill="#64748b">
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                    z
                  </text>
                </>
              ) : (
                <>
                  {/* 四条曲线 */}
                  {[
                    { data: 'cdf', label: 'CDF F(z)', color: '#10b981', yOffset: 0 },
                    { data: 'pdf', label: 'PDF f(z)', color: '#3b82f6', yOffset: chartH + 20 },
                    { data: 'd1', label: "f'(z)", color: '#f59e0b', yOffset: chartH * 2 + 40 },
                    { data: 'd2', label: "f''(z)", color: '#ef4444', yOffset: chartH * 3 + 60 }
                  ].map((curve, idx) => {
                    const yScale = curve.data === 'cdf' ? 1 : curve.data === 'pdf' ? 0.5 : 0.3;
                    return (
                      <g key={curve.data} transform={`translate(0, ${curve.yOffset})`}>
                        <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-std)" />
                        
                        <path
                          d={curveData.map((p, i) => {
                            const val = curve.data === 'cdf' ? p.cdf : 
                                       curve.data === 'pdf' ? p.pdf :
                                       curve.data === 'd1' ? p.d1 : p.d2;
                            const y = margin.top + chartH / 2 - (val / yScale) * (chartH / 2);
                            return `${i === 0 ? 'M' : 'L'} ${scaleZ(p.z)} ${y}`;
                          }).join(' ')}
                          fill="none"
                          stroke={curve.color}
                          strokeWidth={2}
                        />

                        {/* 零线 */}
                        {curve.data !== 'cdf' && (
                          <line
                            x1={margin.left}
                            y1={margin.top + chartH / 2}
                            x2={margin.left + chartW}
                            y2={margin.top + chartH / 2}
                            stroke="#94a3b8"
                            strokeWidth={1}
                            strokeDasharray="2,2"
                          />
                        )}

                        {showAnnotations && curve.data === 'pdf' && (
                          <>
                            <circle cx={scaleZ(0)} cy={margin.top + chartH / 2 - (stdPDF(0) / yScale) * (chartH / 2)} r={4} fill="#1f2937" />
                            {[-1, 1].map(z => (
                              <circle key={z} cx={scaleZ(z)} cy={margin.top + chartH / 2 - (stdPDF(z) / yScale) * (chartH / 2)} r={3} fill="#ef4444" />
                            ))}
                          </>
                        )}

                        {showAnnotations && curve.data === 'd2' && (
                          <>
                            {[-1, 1].map(z => (
                              <circle key={z} cx={scaleZ(z)} cy={margin.top + chartH / 2} r={3} fill="#ef4444" />
                            ))}
                          </>
                        )}

                        <text x={margin.left + 10} y={margin.top + 15} fontSize="11" fontWeight="bold" fill={curve.color}>
                          {curve.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* X轴 */}
                  <line
                    x1={margin.left}
                    y1={margin.top + chartH * 4 + 60}
                    x2={margin.left + chartW}
                    y2={margin.top + chartH * 4 + 60}
                    stroke="#374151"
                    strokeWidth={2}
                  />
                  {[-4, -2, 0, 2, 4].map(v => (
                    <g key={v}>
                      <line x1={scaleZ(v)} y1={margin.top + chartH * 4 + 60} x2={scaleZ(v)} y2={margin.top + chartH * 4 + 65} stroke="#374151" />
                      <text x={scaleZ(v)} y={margin.top + chartH * 4 + 80} textAnchor="middle" fontSize="11" fill="#64748b">
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                    z
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* 说明 */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-1">● PDF</div>
              <div className="text-xs text-blue-600">
                概率密度<br/>
                最大值在 z=0
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-700 mb-1">● CDF</div>
              <div className="text-xs text-green-600">
                累积概率<br/>
                F(0) = 0.5
              </div>
            </div>
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-1">● 拐点</div>
              <div className="text-xs text-red-600">
                z = ±1<br/>
                f''(z) = 0
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键理解：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>标准化：</strong>z = (x - μ) / σ 将任意高斯分布转换为 N(0,1)</li>
          <li><strong>无单位：</strong>Z分数消除了原始数据的单位，便于比较不同分布</li>
          <li><strong>拐点：</strong>PDF 在 z = ±1 处二阶导数为0，凹凸性改变</li>
          <li><strong>对称性：</strong>关于 z = 0 完全对称，F(0) = 0.5</li>
        </ul>
      </div>
    </div>
  );
}
