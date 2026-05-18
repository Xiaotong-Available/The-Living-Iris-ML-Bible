'use client';
import { useState } from 'react';

export default function CorrelationMatrixPlay() {
  const [viewMode, setViewMode] = useState<'comparison' | 'transform' | 'labeled'>('comparison');

  // Iris covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Standard deviations (sqrt of diagonal elements)
  const stds = [
    Math.sqrt(0.686),  // σ₁
    Math.sqrt(0.190),  // σ₂
    Math.sqrt(3.116),  // σ₃
    Math.sqrt(0.581)   // σ₄
  ];

  // Correlation matrix P
  const P = [
    [1.00, -0.12, 0.87, 0.82],
    [-0.12, 1.00, -0.43, -0.37],
    [0.87, -0.43, 1.00, 0.96],
    [0.82, -0.37, 0.96, 1.00]
  ];

  // D matrix (diagonal of standard deviations)
  const D = stds.map((s, i) => stds.map((_, j) => i === j ? s : 0));

  // Three species correlation matrices
  const P1 = [
    [1.00, 0.74, 0.27, 0.28],
    [0.74, 1.00, 0.18, 0.28],
    [0.27, 0.18, 1.00, 0.33],
    [0.28, 0.28, 0.33, 1.00]
  ];

  const P2 = [
    [1.00, 0.53, 0.75, 0.55],
    [0.53, 1.00, 0.56, 0.66],
    [0.75, 0.56, 1.00, 0.79],
    [0.55, 0.66, 0.79, 1.00]
  ];

  const P3 = [
    [1.00, 0.46, 0.86, 0.28],
    [0.46, 1.00, 0.40, 0.54],
    [0.86, 0.40, 1.00, 0.32],
    [0.28, 0.54, 0.32, 1.00]
  ];

  const renderMatrix = (matrix: number[][], label: string, color: string, showDiagonal: boolean = false) => {
    const maxVal = Math.max(...matrix.flat().map(Math.abs));
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-[10px]">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-[2px] justify-center">
              {row.map((val, j) => (
                <div 
                  key={j} 
                  className={`w-12 text-center rounded p-1 ${i === j && showDiagonal ? 'ring-2 ring-yellow-400' : ''}`}
                  style={{
                    backgroundColor: val === 0 ? '#ffffff' : 
                      i === j ? '#fef08a' :
                      `rgba(${val > 0 ? '59, 130, 246' : '239, 68, 68'}, ${Math.abs(val) / maxVal * 0.6 + 0.2})`,
                    color: Math.abs(val) > 0.5 ? '#ffffff' : '#1e293b'
                  }}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const features = ['X₁', 'X₂', 'X₃', 'X₄'];
  const featureNames = ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔗 相关性系数矩阵：描述Z分数分布
        </h3>
        <p className="text-sm text-slate-500">Correlation Matrix</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('comparison')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'comparison'
                    ? 'bg-cyan-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Σ vs P 对比
              </button>
              <button
                onClick={() => setViewMode('transform')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'transform'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Σ = DPD 变换
              </button>
              <button
                onClick={() => setViewMode('labeled')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'labeled'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                按品种对比
              </button>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700 space-y-2">
              <div><strong>公式16：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                P对角线为1<br/>
                非对角线为ρᵢⱼ
              </div>
              <div className="mt-2">
                • 标准化的协方差<br/>
                • 无量纲<br/>
                • -1 ≤ ρ ≤ 1
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>公式17-18：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                Σ = DPD<br/>
                P = D⁻¹ΣD⁻¹
              </div>
              <div className="mt-2">
                D是对角矩阵<br/>
                对角线为标准差
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'comparison' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  协方差矩阵Σ vs 相关性系数矩阵P
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {renderMatrix(Sigma, 'Σ (协方差矩阵)', 'green', false)}
                  {renderMatrix(P, 'P (相关性系数矩阵)', 'blue', true)}
                </div>

                <div className="mt-4 grid md:grid-cols-4 gap-2">
                  {features.map((f, i) => (
                    <div key={i} className="bg-slate-50 rounded p-2 text-xs">
                      <strong>{f}:</strong> {featureNames[i]}<br/>
                      <span className="text-slate-500">σ = {stds[i].toFixed(3)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded p-3 text-xs text-green-700">
                    <strong>协方差矩阵Σ：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>对角线：方差σᵢ²</li>
                      <li>非对角线：协方差cov(Xᵢ,Xⱼ)</li>
                      <li>有量纲（单位）</li>
                      <li>数值范围大</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 rounded p-3 text-xs text-blue-700">
                    <strong>相关性系数矩阵P：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>对角线：全为1</li>
                      <li>非对角线：相关系数ρᵢⱼ</li>
                      <li>无量纲（标准化）</li>
                      <li>-1 ≤ ρ ≤ 1</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'transform' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  矩阵变换：Σ = D @ P @ D
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {renderMatrix(Sigma, 'Σ', 'green', false)}
                    <div className="text-2xl text-slate-400">=</div>
                    {renderMatrix(D, 'D', 'orange', true)}
                    <div className="text-2xl text-slate-400">@</div>
                    {renderMatrix(P, 'P', 'blue', true)}
                    <div className="text-2xl text-slate-400">@</div>
                    {renderMatrix(D, 'D', 'orange', true)}
                  </div>

                  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4">
                    <div className="font-bold text-orange-700 mb-2 text-sm">D矩阵（对角阵）</div>
                    <div className="text-xs text-orange-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        D = diag([σ₁, σ₂, σ₃, σ₄])
                      </div>
                      <div className="grid grid-cols-4 gap-1 mt-2">
                        {stds.map((s, i) => (
                          <div key={i} className="bg-white rounded p-1 text-center">
                            σ{i+1}={s.toFixed(3)}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        <strong>几何意义：</strong>缩放作用<br/>
                        将标准化的相关性还原为协方差
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">反变换：P = D⁻¹ΣD⁻¹</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2 font-mono">
                        P = D⁻¹ @ Σ @ D⁻¹
                      </div>
                      <div className="mt-2">
                        其中 D⁻¹ = diag([1/σ₁, 1/σ₂, 1/σ₃, 1/σ₄])<br/>
                        <strong>几何意义：</strong>标准化<br/>
                        将协方差标准化为相关系数
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-3 text-xs text-purple-700">
                    <strong>关键理解：</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>P是Σ的标准化版本</li>
                      <li>D提供量纲（单位）</li>
                      <li>P关注相关性，Σ关注尺度</li>
                      <li>P更适合比较不同量纲的变量</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'labeled' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  三个品种的相关性系数矩阵对比
                </div>

                <div className="space-y-4">
                  {renderMatrix(P1, 'P₁ (Setosa - 山鸢尾)', 'blue', true)}
                  {renderMatrix(P2, 'P₂ (Versicolor - 变色鸢尾)', 'green', true)}
                  {renderMatrix(P3, 'P₃ (Virginica - 维吉尼亚鸢尾)', 'purple', true)}
                </div>

                <div className="mt-4 bg-amber-50 rounded p-3 text-xs text-amber-700">
                  <strong>观察与对比：</strong>
                  <div className="grid md:grid-cols-3 gap-2 mt-2">
                    <div className="bg-white rounded p-2">
                      <strong>Setosa：</strong><br/>
                      • X₁-X₂强相关(0.74)<br/>
                      • 特征相关性较强
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>Versicolor：</strong><br/>
                      • X₃-X₄强相关(0.79)<br/>
                      • 各特征均衡相关
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>Virginica：</strong><br/>
                      • X₁-X₃强相关(0.86)<br/>
                      • 长度特征相关强
                    </div>
                  </div>
                  <div className="mt-2">
                    <strong>意义：</strong>不同品种有不同的特征相关性模式，<br/>
                    这为分类算法（如高斯判别分析、朴素贝叶斯）提供了理论依据。
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>对角线为1</strong> — 相关性系数矩阵的对角线元素都是1</li>
          <li><strong>标准化</strong> — P是Σ的标准化版本，消除了量纲影响</li>
          <li><strong>范围限定</strong> — 相关系数ρ的范围是[-1, 1]</li>
          <li><strong>D矩阵</strong> — 对角矩阵D起到缩放作用，连接Σ和P</li>
          <li><strong>可逆变换</strong> — Σ = DPD 和 P = D⁻¹ΣD⁻¹ 互为逆变换</li>
          <li><strong>无量纲</strong> — P适合比较不同量纲的变量相关性</li>
        </ul>
      </div>
    </div>
  );
}
