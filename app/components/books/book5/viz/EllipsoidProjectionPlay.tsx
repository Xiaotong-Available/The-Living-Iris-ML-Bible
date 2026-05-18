'use client';
import { useState } from 'react';

export default function EllipsoidProjectionPlay() {
  const [viewMode, setViewMode] = useState<'concept' | 'projection3d' | 'projection2d' | 'rectangle'>('concept');
  const [selectedProjection, setSelectedProjection] = useState('123');

  // Iris eigenvalues
  const eigenvalues = [4.228, 0.242, 0.078, 0.024];
  const axes4D = eigenvalues.map(v => Math.sqrt(v));

  // Center
  const mu = [5.843, 3.057, 3.758, 1.199];

  // Projection covariance matrices (examples)
  const Sigma123 = [
    [0.686, -0.042, 1.274],
    [-0.042, 0.190, -0.330],
    [1.274, -0.330, 3.116]
  ];

  const Sigma12 = [
    [0.686, -0.042],
    [-0.042, 0.190]
  ];

  // Eigenvalues for Sigma_123
  const eigenvalues123 = [3.691, 0.241, 0.059];
  const axes3D = eigenvalues123.map(v => Math.sqrt(v));

  // Eigenvalues for Sigma_12
  const eigenvalues12 = [0.689, 0.186];
  const axes2D = eigenvalues12.map(v => Math.sqrt(v));

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎨 几何视角：超椭球、椭球、椭圆
        </h3>
        <p className="text-sm text-slate-500">Geometric Perspective: Hyperellipsoid, Ellipsoid, Ellipse</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('concept')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'concept'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                超椭球概念
              </button>
              <button
                onClick={() => setViewMode('projection3d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection3d'
                    ? 'bg-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                3D投影
              </button>
              <button
                onClick={() => setViewMode('projection2d')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'projection2d'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                2D投影
              </button>
              <button
                onClick={() => setViewMode('rectangle')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'rectangle'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                矩形面积
              </button>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>公式69-71：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                4D超椭球<br/>
                中心：μ<br/>
                半主轴：√λⱼ
              </div>
            </div>
          </div>

          {viewMode === 'projection3d' && (
            <div className="bg-indigo-100 rounded-lg p-4">
              <div className="text-xs text-indigo-700 space-y-2">
                <div><strong>选择投影：</strong></div>
                <select 
                  value={selectedProjection}
                  onChange={(e) => setSelectedProjection(e.target.value)}
                  className="w-full px-2 py-1 rounded text-xs"
                >
                  <option value="123">x₁x₂x₃</option>
                  <option value="124">x₁x₂x₄</option>
                  <option value="134">x₁x₃x₄</option>
                  <option value="234">x₂x₃x₄</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'concept' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  四维空间的"旋转"超椭球（D=4）
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">超椭球定义</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <p>根据第13.6节，如果D=4，马氏距离d=1的点集构成四维空间ℝ⁴中圆心位于μ的超椭球：</p>
                    <div className="font-mono bg-white rounded p-3 text-[10px]">
                      (x-μ)^T Σ^(-1) (x-μ) = 1
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-cyan-700 mb-2 text-sm">圆心位置（公式69）</div>
                    <div className="text-xs text-cyan-600">
                      <p>对于鸢尾花样本数据X，超椭球的圆心位于E(X)：</p>
                      <div className="font-mono bg-white rounded p-2 mt-2 text-[10px]">
                        μ = E(X) = [{mu.join(', ')}]^T
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-indigo-700 mb-2 text-sm">半主轴长度（公式70）</div>
                    <div className="text-xs text-indigo-600">
                      <p>根据特征值分解Σ = VΛV^T，超椭球的四个半主轴长度为：</p>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {axes4D.map((axis, i) => (
                          <div key={i} className="bg-white rounded p-2 text-center">
                            <div className="font-bold text-indigo-700">√λ{i+1}</div>
                            <div className="text-[10px]">{axis.toFixed(3)}</div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        从大到小：{axes4D[0].toFixed(3)} &gt; {axes4D[1].toFixed(3)} &gt; {axes4D[2].toFixed(3)} &gt; {axes4D[3].toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">主轴方向（公式71）</div>
                    <div className="text-xs text-purple-600">
                      <p>ℝ⁴中超椭球四个主轴方向对应V的四个列向量：</p>
                      <div className="font-mono bg-white rounded p-2 mt-2 text-[10px]">
                        V = [v₁, v₂, v₃, v₄]<br/>
                        特征向量构成正交基
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">可视化挑战</div>
                  <div className="text-xs text-amber-600">
                    <p>
                      在纸面上很难可视化一个四维空间的超椭球。<br/>
                      因此我们选择用<strong>投影</strong>的办法将超椭球投影在不同三维空间、二维平面上。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection3d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  "旋转"超椭球投影到三维空间
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-indigo-700 mb-2 text-sm">投影方法（公式72-75）</div>
                  <div className="text-xs text-indigo-600 space-y-2">
                    <p>以x₁x₂x₃三维空间为例：</p>
                    <div className="space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>步骤1：协方差矩阵投影</strong><br/>
                        从4×4协方差矩阵Σ"投影"到x₁x₂x₃空间：
                        <div className="font-mono text-[10px] mt-1">
                          Σ₁₂₃ = [I₃ 0] Σ [I₃ 0]^T
                        </div>
                        相当于消去Σ的第4行和第4列
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>步骤2：数据投影</strong><br/>
                        原始数据矩阵X₁₅₀ₓ₄投影得到X₁₂₃：
                        <div className="font-mono text-[10px] mt-1">
                          X₁₂₃ = X [I₃ 0]^T = [x₁, x₂, x₃]
                        </div>
                        相当于保留X的前三列数据
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>步骤3：质心投影</strong><br/>
                        四维空间超椭球的圆心E(X)在三维空间的位置：
                        <div className="font-mono text-[10px] mt-1">
                          E(X)₁₂₃ = [5.843, 3.057, 3.758]^T
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">Σ₁₂₃的特征值分解（公式77）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      {axes3D.map((axis, i) => (
                        <div key={i} className="bg-white rounded p-2">
                          <div className="font-bold text-blue-700 text-center">主轴{i+1}</div>
                          <div className="text-[10px] text-center">√λ{i+1} = {axis.toFixed(3)} cm</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      三维椭球的半长轴、次长轴、半短轴
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">四种3D投影</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className={`rounded p-3 ${selectedProjection === '123' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x₁x₂x₃空间（图25a）</strong><br/>
                        Σ₁₂₃ = Σ的前3×3子矩阵
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '124' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x₁x₂x₄空间（图25b）</strong><br/>
                        Σ₁₂₄ = 去掉第3行列
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '134' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x₁x₃x₄空间（图25c）</strong><br/>
                        Σ₁₃₄ = 去掉第2行列
                      </div>
                      <div className={`rounded p-3 ${selectedProjection === '234' ? 'bg-indigo-100 ring-2 ring-indigo-500' : 'bg-slate-50'}`}>
                        <strong>x₂x₃x₄空间（图25d）</strong><br/>
                        Σ₂₃₄ = 去掉第1行列
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">重要说明</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>• 投影后得到的是<strong>椭球</strong>（3维）</div>
                    <div>• 椭球的主轴方向需要对投影后的协方差矩阵进行特征值分解</div>
                    <div>• 这些主轴方向<strong>不是</strong>原4维空间V在3维中的投影</div>
                    <div>• 只有沿着v_j方向投影，v_j的分量才会消失</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'projection2d' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  "旋转"椭球投影到二维平面
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">投影到x₁x₂平面（公式79-80）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <p>将4×4协方差矩阵Σ投影到x₁x₂平面：</p>
                    <div className="bg-white rounded p-3 font-mono text-[10px]">
                      Σ₁₂ = [I₂ 0 0] Σ [I₂ 0 0]^T<br/>
                      &nbsp;&nbsp;&nbsp;= [[0.686, -0.042],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.042, 0.190]]
                    </div>
                    <p className="mt-2">对Σ₁₂进行特征值分解：</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {axes2D.map((axis, i) => (
                        <div key={i} className="bg-white rounded p-2">
                          <div className="font-bold text-blue-700 text-center">
                            {i === 0 ? '半长轴' : '半短轴'}
                          </div>
                          <div className="text-[10px] text-center">
                            √λ{i+1} = {axis.toFixed(3)} cm
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">六种2D投影（图27）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <p>不考虑x_i、x_j顺序，ℝ⁴中超椭球朝x_ix_j面投影，共可获得C(4,2)=6个不同平面上的椭圆：</p>
                    <div className="grid md:grid-cols-3 gap-2 mt-2">
                      {[
                        { name: 'x₁x₂', desc: 'Σ₁₂: 2×2矩阵' },
                        { name: 'x₁x₃', desc: 'Σ₁₃: 选第1,3行列' },
                        { name: 'x₁x₄', desc: 'Σ₁₄: 选第1,4行列' },
                        { name: 'x₂x₃', desc: 'Σ₂₃: 选第2,3行列' },
                        { name: 'x₂x₄', desc: 'Σ₂₄: 选第2,4行列' },
                        { name: 'x₃x₄', desc: 'Σ₃₄: 选第3,4行列' }
                      ].map((proj, i) => (
                        <div key={i} className="bg-cyan-50 rounded p-2">
                          <div className="font-bold text-cyan-700">{proj.name}平面</div>
                          <div className="text-[10px]">{proj.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-green-50 rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">投影层次</div>
                  <div className="text-xs text-green-600">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">4D → 3D:</div>
                        <div>超椭球 → 椭球（4种）</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">4D → 2D:</div>
                        <div>超椭球 → 椭圆（6种）</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 text-right font-bold">3D → 2D:</div>
                        <div>椭球 → 椭圆（3种）</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'rectangle' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  矩形的面积、对角线长度（图28）
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">椭圆与矩形</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <p>椭圆相切于矩形的四条边，这个矩形具有特殊的几何性质：</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">方法一：平行于坐标轴</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>完整矩形（图28a）：</strong><br/>
                        四个顶点：<br/>
                        (μ₁-σ₁, μ₂-σ₂), (μ₁-σ₁, μ₂+σ₂),<br/>
                        (μ₁+σ₁, μ₂+σ₂), (μ₁+σ₁, μ₂-σ₂)
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>面积：</strong>
                        <div className="font-mono text-[10px] mt-1">
                          Area = 4σ₁σ₂
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>1/4矩形（图28c）：</strong><br/>
                        面积 = σ₁σ₂<br/>
                        <div className="font-mono text-[10px] mt-1">
                          对角线 = √(σ₁² + σ₂²)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Σ₂ₓ₂)  (公式81)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">方法二：平行于主轴</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>完整矩形（图28b）：</strong><br/>
                        两组对边分别平行于v₁、v₂<br/>
                        （主轴方向）
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>面积（公式82）：</strong>
                        <div className="font-mono text-[10px] mt-1">
                          Area = 4√λ₁√λ₂<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4√(λ₁λ₂)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 4√det(Σ₂ₓ₂)
                        </div>
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>1/4矩形（图28d）：</strong><br/>
                        面积 = √(λ₁λ₂) = √det(Σ₂ₓ₂)<br/>
                        <div className="font-mono text-[10px] mt-1">
                          对角线 = √(λ₁ + λ₂)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √tr(Λ₂ₓ₂)  (公式83)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">重要性质（公式81-83）</div>
                  <div className="text-xs text-amber-600 space-y-2">
                    <div className="grid md:grid-cols-2 gap-2">
                      <div className="bg-white rounded p-3">
                        <strong>迹（Trace）：</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          √tr(Σ) = √(σ₁² + σ₂²)<br/>
                          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= √(λ₁ + λ₂)
                        </div>
                        对角线长度（旋转不变）
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>行列式（Determinant）：</strong><br/>
                        <div className="font-mono text-[10px] mt-1">
                          √det(Σ) = √(λ₁λ₂)
                        </div>
                        矩形面积（体积的度量）
                      </div>
                    </div>
                    <div className="bg-white rounded p-3 mt-2">
                      这是本书下一章要讨论协方差的重要几何性质之一。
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
          <li><strong>超椭球（4D）</strong> — 半主轴√λⱼ，主轴方向vⱼ，中心μ</li>
          <li><strong>投影到3D</strong> — 4种椭球投影，需对投影协方差Σ₁₂₃等做特征值分解</li>
          <li><strong>投影到2D</strong> — 6种椭圆投影，对应C(4,2)=6种组合</li>
          <li><strong>矩形面积</strong> — 4σ₁σ₂（坐标轴）或4√(λ₁λ₂)（主轴）</li>
          <li><strong>对角线长度</strong> — √tr(Σ) = √(λ₁+λ₂)，旋转不变</li>
          <li><strong>行列式</strong> — √det(Σ) = √(λ₁λ₂)，面积/体积度量</li>
        </ul>
      </div>
    </div>
  );
}
