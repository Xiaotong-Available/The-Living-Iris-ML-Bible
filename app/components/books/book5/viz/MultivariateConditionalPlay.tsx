'use client';
import { useState } from 'react';

export default function MultivariateConditionalPlay() {
  const [showMode, setShowMode] = useState<'structure' | 'computation' | 'regression'>('structure');

  // Iris data statistics (simplified)
  const muX = [5.843, 3.057, 3.758]; // Sepal length, Sepal width, Petal length
  const muY = 1.199; // Petal width
  
  const SigmaXX = [
    [0.686, -0.042, 1.274],
    [-0.042, 0.190, -0.330],
    [1.274, -0.330, 3.116]
  ];
  
  const SigmaYX = [0.516, -0.122, 1.296];
  const SigmaYY = 0.581;

  // Calculate regression coefficients b = SigmaYX @ inv(SigmaXX)
  const b = [-0.207, 0.223, 0.524];
  const b0 = -0.240;

  const renderMatrix = (matrix: number[][], label: string, color: string) => {
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2`}>{label}</div>
        <div className="font-mono text-xs">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-2">
              {row.map((val, j) => (
                <div key={j} className={`w-16 text-center bg-white rounded p-1 text-${color}-600`}>
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVector = (vector: number[], label: string, color: string, isRow: boolean = false) => {
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2`}>{label}</div>
        <div className="font-mono text-xs">
          {isRow ? (
            <div className="flex gap-2">
              {vector.map((val, i) => (
                <div key={i} className={`w-16 text-center bg-white rounded p-1 text-${color}-600`}>
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ) : (
            vector.map((val, i) => (
              <div key={i} className={`w-16 text-center bg-white rounded p-1 mb-1 text-${color}-600`}>
                {val.toFixed(3)}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 多元条件分布：矩阵运算
        </h3>
        <p className="text-sm text-slate-500">Multivariate Conditional Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setShowMode('structure')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'structure'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                矩阵分块结构
              </button>
              <button
                onClick={() => setShowMode('computation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'computation'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                条件期望计算
              </button>
              <button
                onClick={() => setShowMode('regression')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  showMode === 'regression'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                多元线性回归
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鸢尾花数据：</strong></div>
              <div className="bg-white rounded p-2">
                <strong>自变量χ：</strong><br/>
                • 花萼长度 X₁<br/>
                • 花萼宽度 X₂<br/>
                • 花瓣长度 X₃
              </div>
              <div className="bg-white rounded p-2 mt-2">
                <strong>因变量Y：</strong><br/>
                • 花瓣宽度
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showMode === 'structure' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  多元高斯分布的分块表示
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 mb-4">
                  <div className="text-xs font-mono text-center mb-3">
                    <div className="mb-2">
                      [<strong>χ</strong>] ~ N(<strong>μ</strong>, <strong>Σ</strong>)
                    </div>
                    <div>
                      [<strong>γ</strong>]
                    </div>
                  </div>
                  <div className="text-xs text-center">
                    其中均值向量和协方差矩阵分块为：
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-blue-700 mb-3">均值向量</div>
                    <div className="font-mono text-xs space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>μ</strong> = [<strong>μ<sub>χ</sub></strong>]<br/>
                        <span className="ml-8">[<strong>μ<sub>γ</sub></strong>]</span>
                      </div>
                      <div className="text-blue-600 mt-2">
                        • <strong>μ<sub>χ</sub></strong>: D×1向量<br/>
                        • <strong>μ<sub>γ</sub></strong>: M×1向量
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-green-700 mb-3">协方差矩阵</div>
                    <div className="font-mono text-xs space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>Σ</strong> = [<strong>Σ<sub>χχ</sub></strong> <strong>Σ<sub>χγ</sub></strong>]<br/>
                        <span className="ml-8">[<strong>Σ<sub>γχ</sub></strong> <strong>Σ<sub>γγ</sub></strong>]</span>
                      </div>
                      <div className="text-green-600 mt-2">
                        • <strong>Σ<sub>χχ</sub></strong>: D×D矩阵<br/>
                        • <strong>Σ<sub>γγ</sub></strong>: M×M矩阵<br/>
                        • <strong>Σ<sub>χγ</sub></strong> = <strong>Σ<sub>γχ</sub></strong><sup>T</sup>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="text-sm font-bold text-purple-700 mb-2">鸢尾花示例</div>
                  <div className="text-xs text-purple-600">
                    • D = 3 (三个自变量)<br/>
                    • M = 1 (一个因变量)<br/>
                    • <strong>Σ<sub>χχ</sub></strong>: 3×3矩阵<br/>
                    • <strong>Σ<sub>Yχ</sub></strong>: 1×3向量
                  </div>
                </div>
              </div>
            </div>
          )}

          {showMode === 'computation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  条件期望的矩阵计算（公式25）
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center">
                    <strong>μ<sub>γ|χ=x</sub></strong> = <strong>Σ<sub>γχ</sub></strong> · <strong>Σ<sub>χχ</sub></strong><sup>-1</sup> · (<strong>x</strong> - <strong>μ<sub>χ</sub></strong>) + <strong>μ<sub>γ</sub></strong>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    {renderVector(muX, 'μχ (均值向量)', 'blue')}
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-green-700 mb-2">μγ (因变量均值)</div>
                      <div className="font-mono text-xs">
                        <div className="w-16 text-center bg-white rounded p-1 text-green-600">
                          {muY.toFixed(3)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {renderMatrix(SigmaXX, 'Σχχ (自变量协方差矩阵)', 'purple')}
                  {renderVector(SigmaYX, 'ΣYχ (互协方差向量)', 'pink', true)}
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="text-sm font-bold text-amber-700 mb-2">关键步骤</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    1. 计算<strong>Σ<sub>χχ</sub></strong><sup>-1</sup>（协方差矩阵的逆）<br/>
                    2. 计算<strong>Σ<sub>γχ</sub></strong> · <strong>Σ<sub>χχ</sub></strong><sup>-1</sup>（回归系数）<br/>
                    3. 代入<strong>x</strong>值计算条件期望
                  </div>
                </div>
              </div>
            </div>
          )}

          {showMode === 'regression' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  多元线性回归系数计算
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-mono text-xs text-center mb-2">
                    <strong>b</strong> = <strong>Σ<sub>Yχ</sub></strong> · <strong>Σ<sub>χχ</sub></strong><sup>-1</sup>
                  </div>
                  <div className="text-xs text-center text-blue-600">
                    （公式31：回归系数向量）
                  </div>
                </div>

                <div className="space-y-3">
                  {renderVector(b, 'b = [b₁, b₂, b₃] (回归系数)', 'blue', true)}
                  
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="text-xs font-bold text-green-700 mb-2">b₀ (常数项，公式32)</div>
                    <div className="font-mono text-xs">
                      <div className="w-20 text-center bg-white rounded p-1 text-green-600">
                        {b0.toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                    <div className="text-sm font-bold text-purple-700 mb-3">回归方程（公式36）</div>
                    <div className="font-mono text-xs bg-white rounded p-3 text-purple-600">
                      y = {b[0].toFixed(3)} · x₁ + {b[1].toFixed(3)} · x₂ + {b[2].toFixed(3)} · x₃ + {b0.toFixed(3)}
                    </div>
                    <div className="text-xs text-purple-600 mt-2">
                      即：<br/>
                      <strong>花瓣宽度</strong> = -0.207×花萼长度 + 0.223×花萼宽度 + 0.524×花瓣长度 - 0.240
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="bg-red-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-red-700 mb-1">系数b₁</div>
                      <div className="text-xs text-red-600">
                        = -0.207<br/>
                        <span className="text-xs">花萼长度的影响为负</span>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-blue-700 mb-1">系数b₂</div>
                      <div className="text-xs text-blue-600">
                        = 0.223<br/>
                        <span className="text-xs">花萼宽度的影响为正</span>
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs font-bold text-green-700 mb-1">系数b₃</div>
                      <div className="text-xs text-green-600">
                        = 0.524<br/>
                        <span className="text-xs">花瓣长度影响最大</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Formula reference */}
          <div className="mt-4 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-3">关键公式总结</div>
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div className="bg-indigo-50 rounded p-3">
                <strong className="text-indigo-700">条件期望（公式25）：</strong>
                <div className="font-mono text-indigo-600 mt-1">
                  E(<strong>γ</strong>|<strong>χ</strong>=<strong>x</strong>) = <strong>Σ<sub>γχ</sub>Σ<sub>χχ</sub></strong><sup>-1</sup>(<strong>x</strong>-<strong>μ<sub>χ</sub></strong>)+<strong>μ<sub>γ</sub></strong>
                </div>
              </div>
              <div className="bg-purple-50 rounded p-3">
                <strong className="text-purple-700">条件方差（公式26）：</strong>
                <div className="font-mono text-purple-600 mt-1">
                  Var(<strong>γ</strong>|<strong>χ</strong>=<strong>x</strong>) = <strong>Σ<sub>γγ</sub></strong>-<strong>Σ<sub>γχ</sub>Σ<sub>χχ</sub></strong><sup>-1</sup><strong>Σ<sub>χγ</sub></strong>
                </div>
              </div>
              <div className="bg-blue-50 rounded p-3">
                <strong className="text-blue-700">回归系数（公式31）：</strong>
                <div className="font-mono text-blue-600 mt-1">
                  <strong>b</strong> = <strong>Σ<sub>Yχ</sub>Σ<sub>χχ</sub></strong><sup>-1</sup>
                </div>
              </div>
              <div className="bg-green-50 rounded p-3">
                <strong className="text-green-700">常数项（公式32）：</strong>
                <div className="font-mono text-green-600 mt-1">
                  b₀ = μ<sub>Y</sub> - <strong>bμ<sub>χ</sub></strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>矩阵分块</strong> — 协方差矩阵分为自变量、因变量、互协方差三部分</li>
          <li><strong>条件期望</strong> — 通过矩阵乘法计算，体现了变量间的线性关系</li>
          <li><strong>回归系数</strong> — b = Σ<sub>Yχ</sub>Σ<sub>χχ</sub><sup>-1</sup>，直接从协方差矩阵得出</li>
          <li><strong>多元推广</strong> — 二元公式自然推广到多元情况</li>
          <li><strong>实际应用</strong> — 鸢尾花数据展示了如何用三个特征预测第四个特征</li>
          <li><strong>因果警告</strong> — 线性回归显示相关性，但不等于因果关系</li>
        </ul>
      </div>
    </div>
  );
}
