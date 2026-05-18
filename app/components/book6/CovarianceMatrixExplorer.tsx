'use client';
import React, { useState, useMemo } from 'react';

export default function CovarianceMatrixExplorer() {
  const [rho, setRho] = useState(0.7);
  const [sigmaRatio, setSigmaRatio] = useState(1.5);
  const [showEigenvectors, setShowEigenvectors] = useState(true);

  const sigma1 = 2;
  const sigma2 = sigma1 / sigmaRatio;

  const covarianceMatrix = useMemo(() => {
    const var1 = sigma1 * sigma1;
    const var2 = sigma2 * sigma2;
    const cov = rho * sigma1 * sigma2;
    return [[var1, cov], [cov, var2]];
  }, [rho, sigma1, sigma2]);

  const eigenDecomposition = useMemo(() => {
    const [[a, b], [c, d]] = covarianceMatrix;
    const trace = a + d;
    const det = a * d - b * c;
    const discriminant = Math.sqrt(trace * trace - 4 * det);
    
    const lambda1 = (trace + discriminant) / 2;
    const lambda2 = (trace - discriminant) / 2;

    let v1: [number, number], v2: [number, number];
    
    if (Math.abs(b) > 1e-10) {
      v1 = [b, lambda1 - a];
      v2 = [b, lambda2 - a];
    } else if (Math.abs(c) > 1e-10) {
      v1 = [lambda1 - d, c];
      v2 = [lambda2 - d, c];
    } else {
      v1 = [1, 0];
      v2 = [0, 1];
    }

    const norm1 = Math.sqrt(v1[0] * v1[0] + v1[1] * v1[1]);
    const norm2 = Math.sqrt(v2[0] * v2[0] + v2[1] * v2[1]);
    v1 = [v1[0] / norm1, v1[1] / norm1];
    v2 = [v2[0] / norm2, v2[1] / norm2];

    return { lambda1, lambda2, v1, v2 };
  }, [covarianceMatrix]);

  const width = 700;
  const height = 600;
  const padding = { top: 50, right: 50, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = -6;
  const xMax = 6;
  const yMin = -6;
  const yMax = 6;

  const xScale = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => padding.top + chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  const generateEllipse = (mahalDistance: number) => {
    const nPoints = 100;
    const points: { x: number; y: number }[] = [];

    for (let i = 0; i <= nPoints; i++) {
      const angle = (i / nPoints) * 2 * Math.PI;
      
      const x = mahalDistance * Math.cos(angle);
      const y = mahalDistance * Math.sin(angle);
      
      const rotatedX = eigenDecomposition.v1[0] * Math.sqrt(eigenDecomposition.lambda1) * x + 
                       eigenDecomposition.v2[0] * Math.sqrt(eigenDecomposition.lambda2) * y;
      const rotatedY = eigenDecomposition.v1[1] * Math.sqrt(eigenDecomposition.lambda1) * x + 
                       eigenDecomposition.v2[1] * Math.sqrt(eigenDecomposition.lambda2) * y;

      points.push({ x: rotatedX, y: rotatedY });
    }

    return points.map((p, i) => {
      const sx = xScale(p.x);
      const sy = yScale(p.y);
      return i === 0 ? `M ${sx} ${sy}` : `L ${sx} ${sy}`;
    }).join(' ') + ' Z';
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              协方差矩阵与椭圆
            </h3>
            <p className="text-orange-100 text-sm">
              几何视角理解协方差矩阵
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">2×2 Σ</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">相关系数 ρ = {rho.toFixed(2)}</label>
          </div>
          <input
            type="range"
            min="-0.9"
            max="0.9"
            step="0.1"
            value={rho}
            onChange={(e) => setRho(parseFloat(e.target.value))}
            className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>-0.9 (负相关)</span>
            <span>0 (无关)</span>
            <span>0.9 (正相关)</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">标准差比 σ₁/σ₂ = {sigmaRatio.toFixed(2)}</label>
          </div>
          <input
            type="range"
            min="0.5"
            max="2.5"
            step="0.1"
            value={sigmaRatio}
            onChange={(e) => setSigmaRatio(parseFloat(e.target.value))}
            className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0.5</span>
            <span>2.5</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showEigenvectors}
              onChange={(e) => setShowEigenvectors(e.target.checked)}
              className="w-4 h-4 text-orange-600 rounded"
            />
            显示特征向量（主轴方向）
          </label>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-3">协方差椭圆</h4>
            <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
              <text x={width / 2} y={25} textAnchor="middle" className="text-sm font-bold fill-slate-700">
                马氏距离等距线（椭圆）
              </text>

              <line x1={xScale(xMin)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#cbd5e1" strokeWidth={1} />
              <line x1={xScale(0)} y1={yScale(yMin)} x2={xScale(0)} y2={yScale(yMax)} stroke="#cbd5e1" strokeWidth={1} />

              <defs>
                <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
                </marker>
              </defs>

              <line x1={xScale(0)} y1={yScale(0)} x2={xScale(xMax)} y2={yScale(0)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead2)" />
              <line x1={xScale(0)} y1={yScale(0)} x2={xScale(0)} y2={yScale(yMax)} stroke="#94a3b8" strokeWidth={2} markerEnd="url(#arrowhead2)" />

              <text x={xScale(xMax) - 10} y={yScale(0) + 20} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₁</text>
              <text x={xScale(0) - 10} y={yScale(yMax) + 5} textAnchor="end" className="text-xs fill-slate-600 font-medium">x₂</text>

              {[1, 2, 3].map(d => (
                <path
                  key={d}
                  d={generateEllipse(d)}
                  fill="none"
                  stroke={d === 1 ? '#ef4444' : d === 2 ? '#f97316' : '#fbbf24'}
                  strokeWidth={d === 1 ? 3 : 2}
                  opacity={d === 1 ? 1 : 0.6}
                />
              ))}

              {showEigenvectors && (
                <>
                  <line
                    x1={xScale(0)}
                    y1={yScale(0)}
                    x2={xScale(eigenDecomposition.v1[0] * Math.sqrt(eigenDecomposition.lambda1))}
                    y2={yScale(eigenDecomposition.v1[1] * Math.sqrt(eigenDecomposition.lambda1))}
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    markerEnd="url(#arrowhead2)"
                  />
                  <line
                    x1={xScale(0)}
                    y1={yScale(0)}
                    x2={xScale(eigenDecomposition.v2[0] * Math.sqrt(eigenDecomposition.lambda2))}
                    y2={yScale(eigenDecomposition.v2[1] * Math.sqrt(eigenDecomposition.lambda2))}
                    stroke="#3b82f6"
                    strokeWidth={3}
                    markerEnd="url(#arrowhead2)"
                  />
                  <text x={xScale(eigenDecomposition.v1[0] * Math.sqrt(eigenDecomposition.lambda1)) + 15} 
                        y={yScale(eigenDecomposition.v1[1] * Math.sqrt(eigenDecomposition.lambda1))} 
                        className="text-xs fill-purple-700 font-bold">v₁</text>
                  <text x={xScale(eigenDecomposition.v2[0] * Math.sqrt(eigenDecomposition.lambda2)) + 15} 
                        y={yScale(eigenDecomposition.v2[1] * Math.sqrt(eigenDecomposition.lambda2))} 
                        className="text-xs fill-blue-700 font-bold">v₂</text>
                </>
              )}

              <circle cx={xScale(0)} cy={yScale(0)} r={5} fill="#ef4444" stroke="white" strokeWidth={2}>
                <title>质心 μ = (0, 0)</title>
              </circle>
              <text x={xScale(0) + 10} y={yScale(0) - 10} className="text-xs fill-red-600 font-bold">μ</text>

              {[-6, -4, -2, 2, 4, 6].map(v => (
                <g key={`x${v}`}>
                  <line x1={xScale(v)} y1={yScale(0) - 3} x2={xScale(v)} y2={yScale(0) + 3} stroke="#94a3b8" strokeWidth={1} />
                  <text x={xScale(v)} y={yScale(0) + 20} textAnchor="middle" className="text-xs fill-slate-600">{v}</text>
                </g>
              ))}

              {[-6, -4, -2, 2, 4, 6].map(v => (
                <g key={`y${v}`}>
                  <line x1={xScale(0) - 3} y1={yScale(v)} x2={xScale(0) + 3} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                  <text x={xScale(0) - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
              <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>📐</span>
                <span className="text-sm">协方差矩阵</span>
              </h4>
              <div className="bg-white rounded-lg p-4 font-mono text-xs">
                <div className="text-center">
                  <div className="mb-2">Σ = </div>
                  <div className="flex justify-center items-center gap-2">
                    <span className="text-2xl">[</span>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                      <span>{covarianceMatrix[0][0].toFixed(2)}</span>
                      <span>{covarianceMatrix[0][1].toFixed(2)}</span>
                      <span>{covarianceMatrix[1][0].toFixed(2)}</span>
                      <span>{covarianceMatrix[1][1].toFixed(2)}</span>
                    </div>
                    <span className="text-2xl">]</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-600 space-y-1">
                <div>• <strong>方差：</strong>σ₁² = {covarianceMatrix[0][0].toFixed(2)}, σ₂² = {covarianceMatrix[1][1].toFixed(2)}</div>
                <div>• <strong>协方差：</strong>cov(X₁,X₂) = {covarianceMatrix[0][1].toFixed(2)}</div>
                <div>• <strong>相关系数：</strong>ρ = {rho.toFixed(2)}</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
              <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
                <span>🔢</span>
                <span className="text-sm">特征值分解</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>特征值：</strong>λ₁ = {eigenDecomposition.lambda1.toFixed(2)}, λ₂ = {eigenDecomposition.lambda2.toFixed(2)}</div>
                <div>• <strong>特征向量v₁：</strong>[{eigenDecomposition.v1[0].toFixed(2)}, {eigenDecomposition.v1[1].toFixed(2)}]</div>
                <div>• <strong>特征向量v₂：</strong>[{eigenDecomposition.v2[0].toFixed(2)}, {eigenDecomposition.v2[1].toFixed(2)}]</div>
                <div className="pt-2 border-t border-purple-200">
                  <div>• <strong>半长轴：</strong>√λ₁ = {Math.sqrt(eigenDecomposition.lambda1).toFixed(2)}</div>
                  <div>• <strong>半短轴：</strong>√λ₂ = {Math.sqrt(eigenDecomposition.lambda2).toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                <span>📊</span>
                <span className="text-sm">几何意义</span>
              </h4>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 椭圆中心：质心μ</div>
                <div>• 椭圆形状：由Σ决定</div>
                <div>• 主轴方向：特征向量</div>
                <div>• 主轴长度：特征值开方</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200 mb-6">
          <h4 className="font-bold text-orange-800 mb-4">🎯 协方差矩阵核心概念</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">对称性与正定性</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>对称矩阵：</strong>Σᵀ = Σ</div>
                <div>• <strong>半正定：</strong>所有特征值 ≥ 0</div>
                <div>• <strong>正定：</strong>所有特征值 &gt; 0（满秩）</div>
                <div>• <strong>谱分解：</strong>Σ = VΛVᵀ</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">计算方法</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>中心化：</strong>Xc = X - E(X)</div>
                <div>• <strong>格拉姆矩阵：</strong>XcᵀXc</div>
                <div>• <strong>缩放：</strong>Σ = XcᵀXc/(n-1)</div>
                <div>• <strong>numpy：</strong>np.cov(X.T)</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">应用场景</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>PCA：</strong>特征值分解Σ</div>
                <div>• <strong>马氏距离：</strong>d = √[(x-μ)ᵀΣ⁻¹(x-μ)]</div>
                <div>• <strong>多元高斯：</strong>PDF中的Σ</div>
                <div>• <strong>GMM：</strong>每个分量的Σ</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-300">
            <h4 className="font-bold text-cyan-800 mb-3 flex items-center gap-2">
              <span>🔄</span>
              <span className="text-sm">几何变换解释</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• <strong>平移：</strong>质心μ决定位置</div>
              <div>• <strong>旋转：</strong>特征向量V决定方向</div>
              <div>• <strong>缩放：</strong>特征值Λ决定各轴长度</div>
              <div>• <strong>公式：</strong>Σ = VΛVᵀ</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span className="text-sm">关键洞察</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 协方差矩阵"浓缩"成对散点图</div>
              <div>• D×D矩阵包含D个方差、D(D-1)/2个协方差</div>
              <div>• 椭圆/椭球完全由Σ和μ决定</div>
              <div>• 特征值越大，该方向方差越大</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
          <div className="flex gap-3">
            <span className="text-orange-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-orange-800 mb-2">协方差矩阵为什么无处不在？</div>
              <div className="text-xs text-orange-700 space-y-1">
                <div>• <strong>信息压缩：</strong>D×D矩阵浓缩n×D数据的二阶统计特性</div>
                <div>• <strong>几何直观：</strong>椭圆/椭球提供清晰的几何解释</div>
                <div>• <strong>算法核心：</strong>PCA、马氏距离、多元高斯、GMM都离不开它</div>
                <div>• <strong>线性变换：</strong>Y=XW的协方差为WᵀΣW，便于理论分析</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
