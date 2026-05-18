'use client';
import React, { useState, useMemo } from 'react';

type KernelType = 'rbf' | 'laplacian' | 'linear' | 'polynomial' | 'sigmoid';

export default function AffinityKernelExplorer() {
  const [kernelType, setKernelType] = useState<KernelType>('rbf');
  const [gamma, setGamma] = useState(2);
  const [degree, setDegree] = useState(3);

  const width = 700;
  const height = 450;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const dMax = 3;
  const dMin = 0;

  const xScale = (d: number) => padding.left + ((d - dMin) / (dMax - dMin)) * chartWidth;
  const yScale = (affinity: number) => padding.top + chartHeight - (affinity * chartHeight);

  const kernelData = useMemo(() => {
    const points: { d: number; affinity: number }[] = [];
    const nPoints = 200;

    for (let i = 0; i <= nPoints; i++) {
      const d = dMin + (i / nPoints) * (dMax - dMin);
      let affinity = 0;

      if (kernelType === 'rbf') {
        affinity = Math.exp(-gamma * d * d);
      } else if (kernelType === 'laplacian') {
        affinity = Math.exp(-gamma * d);
      } else if (kernelType === 'linear') {
        affinity = Math.max(0, 1 - d / 3);
      } else if (kernelType === 'polynomial') {
        const base = Math.max(0, 1 - d / 3);
        affinity = Math.pow(base, degree);
      } else if (kernelType === 'sigmoid') {
        affinity = 1 / (1 + Math.exp(gamma * (d - 1.5)));
      }

      points.push({ d, affinity });
    }

    return points;
  }, [kernelType, gamma, degree]);

  const gammaValues = [0.5, 1, 2, 2.5, 4, 5];
  const multiGammaData = useMemo(() => {
    if (kernelType !== 'rbf' && kernelType !== 'laplacian') return [];

    return gammaValues.map(g => {
      const points: { d: number; affinity: number }[] = [];
      const nPoints = 200;

      for (let i = 0; i <= nPoints; i++) {
        const d = dMin + (i / nPoints) * (dMax - dMin);
        let affinity = 0;

        if (kernelType === 'rbf') {
          affinity = Math.exp(-g * d * d);
        } else if (kernelType === 'laplacian') {
          affinity = Math.exp(-g * d);
        }

        points.push({ d, affinity });
      }

      return { gamma: g, points };
    });
  }, [kernelType]);

  const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              亲近度与核函数
            </h3>
            <p className="text-green-100 text-sm">
              从距离到相似度的转换
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{kernelType.toUpperCase()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-2 md:grid-cols-5 gap-2">
          {[
            { id: 'rbf' as const, label: 'RBF核 (高斯)', icon: '🔴' },
            { id: 'laplacian' as const, label: '拉普拉斯核', icon: '🟢' },
            { id: 'linear' as const, label: '线性核', icon: '📏' },
            { id: 'polynomial' as const, label: '多项式核', icon: '📐' },
            { id: 'sigmoid' as const, label: 'Sigmoid核', icon: '🌊' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setKernelType(id)}
              className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all ${
                kernelType === id
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className="text-lg">{icon}</span>
              <span className="text-center">{label}</span>
            </button>
          ))}
        </div>

        {(kernelType === 'rbf' || kernelType === 'laplacian' || kernelType === 'sigmoid') && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">参数 γ = {gamma.toFixed(1)}</label>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={gamma}
              onChange={(e) => setGamma(parseFloat(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.5</span>
              <span>5.0</span>
            </div>
          </div>
        )}

        {kernelType === 'polynomial' && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">多项式次数 d = {degree}</label>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={degree}
              onChange={(e) => setDegree(parseInt(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>d=1</span>
              <span>d=5</span>
            </div>
          </div>
        )}

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {kernelType === 'rbf' && '高斯核 (RBF) 亲近度随距离变化'}
              {kernelType === 'laplacian' && '拉普拉斯核亲近度随距离变化'}
              {kernelType === 'linear' && '线性核亲近度随距离变化'}
              {kernelType === 'polynomial' && `多项式核亲近度随距离变化 (d=${degree})`}
              {kernelType === 'sigmoid' && 'Sigmoid核亲近度随距离变化'}
            </text>

            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {(kernelType === 'rbf' || kernelType === 'laplacian') && multiGammaData.map((data, idx) => {
              const path = data.points.map((p, i) => {
                const x = xScale(p.d);
                const y = yScale(p.affinity);
                return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
              }).join(' ');

              return (
                <g key={idx}>
                  <path d={path} fill="none" stroke={colors[idx]} strokeWidth={2} opacity={0.8} />
                  <text x={xScale(2.7)} y={yScale(data.points[Math.floor(data.points.length * 0.9)].affinity) - 5} className="text-[10px]" fill={colors[idx]}>
                    γ={data.gamma}
                  </text>
                </g>
              );
            })}

            {(kernelType === 'linear' || kernelType === 'polynomial' || kernelType === 'sigmoid') && (
              <path
                d={kernelData.map((p, i) => {
                  const x = xScale(p.d);
                  const y = yScale(p.affinity);
                  return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                }).join(' ')}
                fill="none"
                stroke="#10b981"
                strokeWidth={3}
              />
            )}

            {[0, 0.5, 1, 1.5, 2, 2.5, 3].map(v => (
              <g key={`x${v}`}>
                <line x1={xScale(v)} y1={padding.top + chartHeight} x2={xScale(v)} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(v)} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}

            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(v => (
              <g key={`y${v}`}>
                <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v.toFixed(1)}</text>
              </g>
            ))}

            <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">
              {kernelType === 'rbf' || kernelType === 'laplacian' ? '欧氏距离 d' : '距离 d'}
            </text>
            <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">亲近度 (Affinity)</text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 mb-6">
          <h4 className="font-bold text-green-800 mb-4">📊 核函数详解</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">当前核函数</h5>
              <div className="text-xs text-slate-600 space-y-2">
                {kernelType === 'rbf' && (
                  <>
                    <div>• <strong>公式：</strong>k(x,q) = exp(-γ||x-q||²)</div>
                    <div>• <strong>也称：</strong>高斯核 (Gaussian kernel)</div>
                    <div>• <strong>取值：</strong>(0, 1]，距离↑亲近度↓</div>
                    <div>• <strong>应用：</strong>SVM, 谱聚类, GP</div>
                  </>
                )}
                {kernelType === 'laplacian' && (
                  <>
                    <div>• <strong>公式：</strong>k(x,q) = exp(-γ||x-q||₁)</div>
                    <div>• <strong>距离：</strong>城市街区距离（L₁范数）</div>
                    <div>• <strong>特点：</strong>衰减速度比RBF慢</div>
                    <div>• <strong>应用：</strong>核方法, 半监督学习</div>
                  </>
                )}
                {kernelType === 'linear' && (
                  <>
                    <div>• <strong>公式：</strong>k(x,q) = xᵀq</div>
                    <div>• <strong>特点：</strong>最简单的核函数</div>
                    <div>• <strong>等价：</strong>原始特征空间内积</div>
                    <div>• <strong>应用：</strong>线性SVM, 线性回归</div>
                  </>
                )}
                {kernelType === 'polynomial' && (
                  <>
                    <div>• <strong>公式：</strong>k(x,q) = (γxᵀq + r)ᵈ</div>
                    <div>• <strong>参数：</strong>d次数, γ系数, r常数</div>
                    <div>• <strong>特点：</strong>特征空间维度随d指数增长</div>
                    <div>• <strong>应用：</strong>多项式SVM</div>
                  </>
                )}
                {kernelType === 'sigmoid' && (
                  <>
                    <div>• <strong>公式：</strong>k(x,q) = tanh(γxᵀq + r)</div>
                    <div>• <strong>特点：</strong>类似神经网络激活函数</div>
                    <div>• <strong>注意：</strong>不一定满足Mercer条件</div>
                    <div>• <strong>应用：</strong>神经网络核SVM</div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">核方法要点</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>核技巧：</strong>隐式映射到高维空间</div>
                <div>• <strong>计算优势：</strong>避免显式计算高维特征</div>
                <div>• <strong>Mercer定理：</strong>有效核对应正定核矩阵</div>
                <div>• <strong>参数调节：</strong>γ影响模型复杂度</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔄</span>
              <span className="text-sm">距离→亲近度</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 距离越小，亲近度越高</div>
              <div>• 核函数完成转换</div>
              <div>• 相似性度量</div>
              <div>• 用于聚类、分类</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>⚙️</span>
              <span className="text-sm">参数影响</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• γ↑: 衰减快，局部性强</div>
              <div>• γ↓: 衰减慢，影响范围大</div>
              <div>• 需交叉验证选择</div>
              <div>• 过大易过拟合</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>🐍</span>
              <span className="text-sm">Python工具</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• sklearn.metrics.pairwise</div>
              <div>• rbf_kernel()</div>
              <div>• laplacian_kernel()</div>
              <div>• polynomial_kernel()</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex gap-3">
            <span className="text-green-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-green-800 mb-2">核技巧的魔力</div>
              <div className="text-xs text-green-700 space-y-1">
                <div>• <strong>维度诅咒：</strong>核技巧避免显式构造高维特征向量</div>
                <div>• <strong>计算效率：</strong>仅需计算内积，复杂度大大降低</div>
                <div>• <strong>非线性决策：</strong>线性模型在特征空间变非线性</div>
                <div>• <strong>通用框架：</strong>可应用于SVM、PCA、岭回归等多种算法</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
