'use client';
import { useState } from 'react';

export default function DistanceComparisonPlay() {
  const [viewMode, setViewMode] = useState<'2d' | '3d' | 'contour' | 'computation'>('2d');

  // Iris data center
  const mu = [5.843, 3.057, 3.758, 1.199];
  
  // Covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Inverse covariance matrix (concentration matrix)
  const SigmaInv = [
    [10.31, 6.71, 7.31, 5.74],
    [6.71, 11.06, 6.48, 6.17],
    [7.31, 6.48, 10.03, 14.51],
    [5.74, 6.17, 14.51, 27.69]
  ];

  // Calculate Euclidean distance from origin to center
  const euclideanDist = Math.sqrt(mu.reduce((sum, val) => sum + val * val, 0));

  // Calculate Mahalanobis distance from origin to center
  const mahalanobisDist2 = 129.245; // Pre-computed
  const mahalanobisDist = Math.sqrt(mahalanobisDist2);

  // Eigenvalues (for ellipse axes)
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const axes = eigenvalues.map(v => Math.sqrt(v));

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📏 欧氏距离 vs 马氏距离
        </h3>
        <p className="text-sm text-slate-500">Euclidean Distance vs Mahalanobis Distance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('2d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '2d'
                    ? 'bg-orange-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D对比
              </button>
              <button
                onClick={() => setViewMode('3d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === '3d'
                    ? 'bg-amber-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D对比
              </button>
              <button
                onClick={() => setViewMode('contour')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'contour'
                    ? 'bg-yellow-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                等距线
              </button>
              <button
                onClick={() => setViewMode('computation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'computation'
                    ? 'bg-red-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                计算示例
              </button>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-xs text-orange-700 space-y-2">
              <div><strong>公式56：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                d = ||(x-μ)||
              </div>
              <div className="mt-2">
                欧氏距离<br/>
                有单位
              </div>
            </div>
          </div>

          <div className="bg-red-100 rounded-lg p-4">
            <div className="text-xs text-red-700 space-y-2">
              <div><strong>公式60-61：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                d² = (x-μ)^T Σ^(-1) (x-μ)
              </div>
              <div className="mt-2">
                马氏距离<br/>
                无单位（标准差）
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === '2d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  2D空间：圆 vs 椭圆（D=2）
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">欧氏距离</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>公式56-57：</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          d² = (x-μ)^T(x-μ) = ||x-μ||²
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>等距线：</strong><br/>
                        d = 1 代表<strong>正圆</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x₁-μ₁)² + (x₂-μ₂)² = 1
                      </div>
                      <div className="bg-blue-50 rounded p-2 text-center">
                        <div className="w-24 h-24 mx-auto border-2 border-blue-500 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-blue-700 rounded-full"></div>
                        </div>
                        <div className="text-[10px] mt-1">圆心μ，半径1</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">马氏距离</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>公式60-61：</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          d² = (x-μ)^T Σ^(-1) (x-μ)
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>等距线：</strong><br/>
                        d = 1 代表<strong>椭圆</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        考虑数据相关性和方差
                      </div>
                      <div className="bg-red-50 rounded p-2 text-center">
                        <div className="w-32 h-20 mx-auto border-2 border-red-500 rounded-full flex items-center justify-center" style={{transform: 'rotate(-15deg)'}}>
                          <div className="w-2 h-2 bg-red-700 rounded-full"></div>
                        </div>
                        <div className="text-[10px] mt-1">椭圆，轴长由特征值决定</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">关键区别</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>• <strong>欧氏距离</strong>：各方向等权重，不考虑相关性</div>
                    <div>• <strong>马氏距离</strong>：考虑数据协方差结构，沿主方向拉伸</div>
                    <div>• 对角协方差时（独立变量），两者等价（仅差缩放）</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === '3d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  3D空间：球 vs 椭球（D=3）
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">欧氏距离</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>公式58：</strong><br/>
                        d = 1 代表<strong>正球体</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x₁-μ₁)² + (x₂-μ₂)² + (x₃-μ₃)² = 1
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>特点：</strong><br/>
                        • 圆心位于μ<br/>
                        • 半径为1<br/>
                        • 各方向等长<br/>
                        • D&gt;3：超球体
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">马氏距离</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>公式65-66：</strong><br/>
                        d = 1 代表<strong>椭球</strong>
                      </div>
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        (x₁-μ₁)²/σ₁² + (x₂-μ₂)²/σ₂² + (x₃-μ₃)²/σ₃² = 1
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>特点：</strong><br/>
                        • 圆心位于μ<br/>
                        • 三个半主轴：√λ₁, √λ₂, √λ₃<br/>
                        • 方向由特征向量决定<br/>
                        • D&gt;3：超椭球
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">特征值分解的作用（公式64）</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="bg-white rounded p-3">
                      对协方差矩阵Σ进行特征值分解：<br/>
                      <div className="font-mono text-[10px] mt-1">
                        Σ = VΛV^T，Λ = diag([λ₁, λ₂, λ₃])
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white rounded p-2">
                        <strong>特征值：</strong><br/>
                        决定椭球半主轴长度<br/>
                        √λ₁, √λ₂, √λ₃
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>特征向量：</strong><br/>
                        决定椭球主轴方向<br/>
                        v₁, v₂, v₃
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'contour' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  等距线：同心圆 vs 同心椭圆
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm text-center">欧氏距离等距线</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        当d取不同值时，<br/>
                        等距线是<strong>同心圆</strong>
                      </div>
                      <div className="bg-blue-50 rounded p-3">
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map(d => (
                            <div key={d} className="flex items-center gap-2">
                              <div 
                                className="border-2 border-blue-500 rounded-full"
                                style={{
                                  width: `${d * 16}px`,
                                  height: `${d * 16}px`,
                                  minWidth: `${d * 16}px`,
                                  minHeight: `${d * 16}px`
                                }}
                              ></div>
                              <span className="text-[10px]">d = {d}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-center mt-2 text-[10px]">
                          一层层同心圆
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>特点：</strong><br/>
                        • 各方向距离增长相同<br/>
                        • 各向同性
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm text-center">马氏距离等距线</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        当d取不同值时，<br/>
                        等距线是<strong>同心椭圆</strong>
                      </div>
                      <div className="bg-red-50 rounded p-3">
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map(d => (
                            <div key={d} className="flex items-center gap-2">
                              <div 
                                className="border-2 border-red-500 rounded-full"
                                style={{
                                  width: `${d * 20}px`,
                                  height: `${d * 12}px`,
                                  minWidth: `${d * 20}px`,
                                  minHeight: `${d * 12}px`,
                                  transform: 'rotate(-15deg)'
                                }}
                              ></div>
                              <span className="text-[10px]">d = {d}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-center mt-2 text-[10px]">
                          一层层同心椭圆
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>特点：</strong><br/>
                        • 沿主方向拉伸<br/>
                        • 各向异性
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">实际意义</div>
                  <div className="text-xs text-green-600 space-y-1">
                    <div>• <strong>欧氏距离</strong>：简单直观，但忽略数据结构</div>
                    <div>• <strong>马氏距离</strong>：考虑数据协方差，更符合数据分布</div>
                    <div>• 在<strong>高斯分布</strong>中，马氏距离d=1对应68%置信椭圆</div>
                    <div>• d=2对应95%置信椭圆，d=3对应99.7%置信椭圆</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'computation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鸢尾花数据：计算原点到质心的距离
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-4">
                    <div className="font-bold text-slate-700 mb-2 text-sm">数据设定</div>
                    <div className="text-xs text-slate-600 space-y-2">
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="bg-white rounded p-3">
                          <strong>原点：</strong><br/>
                          <div className="font-mono text-[10px]">
                            x = [0, 0, 0, 0]
                          </div>
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>质心（公式59）：</strong><br/>
                          <div className="font-mono text-[10px]">
                            μ = [{mu.map(v => v.toFixed(3)).join(', ')}]
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">欧氏距离计算</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        d = ||μ - 0|| = √(μ₁² + μ₂² + μ₃² + μ₄²)
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px] space-y-1">
                          <div>= √({mu.map(v => `${v.toFixed(3)}²`).join(' + ')})</div>
                          <div>= √({mu.map(v => (v*v).toFixed(3)).join(' + ')})</div>
                          <div>= √{mu.reduce((sum, v) => sum + v*v, 0).toFixed(3)}</div>
                          <div className="text-blue-700 font-bold">= {euclideanDist.toFixed(4)} cm</div>
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded p-2">
                        <strong>注意：</strong>欧氏距离<strong>有单位</strong>（厘米）
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4">
                    <div className="font-bold text-red-700 mb-2 text-sm">马氏距离计算（公式67-68）</div>
                    <div className="text-xs text-red-600 space-y-2">
                      <div className="bg-white rounded p-3 font-mono text-[10px]">
                        d² = (0-μ)^T Σ^(-1) (0-μ) = μ^T Σ^(-1) μ
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px]">
                          需要用到协方差矩阵的逆（集中矩阵）：<br/>
                          Σ^(-1)的计算涉及矩阵求逆
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <div className="font-mono text-[10px] space-y-1">
                          <div>d² = {mahalanobisDist2.toFixed(3)}</div>
                          <div>d = √{mahalanobisDist2.toFixed(3)}</div>
                          <div className="text-red-700 font-bold">= {mahalanobisDist.toFixed(4)}</div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded p-2">
                        <strong>注意：</strong>马氏距离<strong>无量纲</strong><br/>
                        或者说单位是<strong>标准差</strong>：11.3686个均方差
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">对比结果</div>
                    <div className="text-xs text-purple-600">
                      <div className="grid md:grid-cols-2 gap-2">
                        <div className="bg-white rounded p-3">
                          <strong>欧氏距离：</strong><br/>
                          <span className="text-lg font-bold text-blue-600">{euclideanDist.toFixed(4)}</span> cm
                        </div>
                        <div className="bg-white rounded p-3">
                          <strong>马氏距离：</strong><br/>
                          <span className="text-lg font-bold text-red-600">{mahalanobisDist.toFixed(4)}</span> 
                          <span className="text-[10px]"> (标准差)</span>
                        </div>
                      </div>
                      <div className="bg-white rounded p-3 mt-2">
                        <strong>为什么不同？</strong><br/>
                        • 欧氏距离：简单的几何距离<br/>
                        • 马氏距离：考虑了数据的协方差结构<br/>
                        • 马氏距离更能反映数据的"真实"距离
                      </div>
                    </div>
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
          <li><strong>欧氏距离</strong> — 二次型：d² = (x-μ)^T(x-μ)，等距线是圆/球</li>
          <li><strong>马氏距离</strong> — 二次型：d² = (x-μ)^T Σ^(-1) (x-μ)，等距线是椭圆/椭球</li>
          <li><strong>单位差异</strong> — 欧氏有单位，马氏无单位（或标准差）</li>
          <li><strong>几何意义</strong> — 马氏距离考虑数据协方差结构，更符合数据分布</li>
          <li><strong>特征值作用</strong> — 椭圆/椭球的半主轴由√λⱼ决定</li>
          <li><strong>应用</strong> — 马氏距离用于异常检测、分类、聚类等</li>
        </ul>
      </div>
    </div>
  );
}
