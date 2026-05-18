'use client';
import { useState } from 'react';

export default function OrthogonalProjectionPlay() {
  const [angle, setAngle] = useState(0);
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Orthogonal basis V
  const v1_1 = Math.cos(theta);
  const v1_2 = Math.sin(theta);
  const v2_1 = -Math.sin(theta);
  const v2_2 = Math.cos(theta);
  
  // Y1 statistics (projection to v1)
  const muY1 = v1_1 * mu1 + v1_2 * mu2;
  const varY1 = -0.0424 * Math.sin(2 * theta) + 0.2478 * Math.cos(2 * theta) + 0.4378;
  const stdY1 = Math.sqrt(Math.max(0, varY1));
  
  // Y2 statistics (projection to v2)
  const muY2 = -v2_1 * mu1 + v2_2 * mu2;
  const varY2 = 0.0424 * Math.sin(2 * theta) - 0.2478 * Math.cos(2 * theta) + 0.4378;
  const stdY2 = Math.sqrt(Math.max(0, varY2));
  
  // Covariance between Y1 and Y2
  const covY1Y2 = -0.2478 * Math.sin(2 * theta) - 0.0424 * Math.cos(2 * theta);
  
  // Variance sum (should be constant)
  const varSum = varY1 + varY2;
  
  // Correlation coefficient
  const corrY1Y2 = stdY1 > 0 && stdY2 > 0 ? covY1Y2 / (stdY1 * stdY2) : 0;
  
  // Special angle for PCA (approximately -4.85 degrees)
  const pcaAngle = -4.85;
  const isPCAAngle = Math.abs(angle - pcaAngle) < 0.5;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 正交系投影：鸢尾花两特征为例
        </h3>
        <p className="text-sm text-slate-500">Orthogonal Projection: Iris Two Features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">旋转角度</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  角度θ: {angle.toFixed(1)}°
                </label>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  step="0.1"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAngle(0)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  0°
                </button>
                <button
                  onClick={() => setAngle(30)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle - 30) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  30°
                </button>
                <button
                  onClick={() => setAngle(45)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle - 45) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  45°
                </button>
                <button
                  onClick={() => setAngle(pcaAngle)}
                  className={`px-2 py-1 rounded text-xs ${
                    isPCAAngle
                      ? 'bg-red-500 text-white font-semibold'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  PCA
                </button>
              </div>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>正交系V：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                V = [[cos(θ), -sin(θ)],<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[sin(θ), cos(θ)]]<br/>
                <br/>
                v₁ = [{v1_1.toFixed(3)}, {v1_2.toFixed(3)}]<br/>
                v₂ = [{v2_1.toFixed(3)}, {v2_2.toFixed(3)}]
              </div>
            </div>
          </div>

          {isPCAAngle && (
            <div className="bg-red-100 rounded-lg p-4 border-2 border-red-400">
              <div className="text-xs text-red-700 space-y-2">
                <div className="font-bold">⭐ PCA特殊角度！</div>
                <div className="bg-white rounded p-2">
                  θ ≈ -4.85°<br/>
                  Σ_γ 对角化<br/>
                  cov(Y₁,Y₂) ≈ 0<br/>
                  var(Y₁) 最大<br/>
                  var(Y₂) 最小
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Projection Formula */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                正交系投影公式
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">数据投影（公式31-32）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = XV<br/>
                      [y₁ y₂] = X[v₁ v₂]<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [Xv₁ Xv₂]
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">随机变量投影（公式33-34）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      γ = Vᵀχ<br/>
                      [Y₁ Y₂]ᵀ = Vᵀ[X₁ X₂]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [v₁ᵀχ v₂ᵀχ]ᵀ
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Y1 and Y2 Statistics */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
                <div className="font-bold text-blue-700 mb-3 text-sm">第一方向投影 Y₁（公式35-39）</div>
                
                <div className="space-y-2">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-600 text-xs mb-1">投影向量v₁</div>
                    <div className="font-mono text-[10px]">
                      v₁ = [cos({angle.toFixed(1)}°), sin({angle.toFixed(1)}°)]ᵀ<br/>
                      v₁ = [{v1_1.toFixed(3)}, {v1_2.toFixed(3)}]ᵀ
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-600 text-xs mb-1">随机变量（公式37）</div>
                    <div className="font-mono text-[10px]">
                      Y₁ = cos(θ)X₁ + sin(θ)X₂
                    </div>
                  </div>

                  <div className="bg-blue-100 rounded p-3">
                    <div className="font-bold text-blue-700 text-xs mb-1">质心（公式38）</div>
                    <div className="font-mono text-center text-lg">
                      μ_Y₁ = {muY1.toFixed(4)}
                    </div>
                  </div>

                  <div className="bg-blue-100 rounded p-3">
                    <div className="font-bold text-blue-700 text-xs mb-1">方差（公式39）</div>
                    <div className="font-mono text-center text-lg">
                      σ²_Y₁ = {varY1.toFixed(4)}
                    </div>
                    <div className="font-mono text-center text-sm mt-1">
                      σ_Y₁ = {stdY1.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
                <div className="font-bold text-purple-700 mb-3 text-sm">第二方向投影 Y₂（公式40-44）</div>
                
                <div className="space-y-2">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-600 text-xs mb-1">投影向量v₂</div>
                    <div className="font-mono text-[10px]">
                      v₂ = [-sin({angle.toFixed(1)}°), cos({angle.toFixed(1)}°)]ᵀ<br/>
                      v₂ = [{v2_1.toFixed(3)}, {v2_2.toFixed(3)}]ᵀ
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-600 text-xs mb-1">随机变量（公式42）</div>
                    <div className="font-mono text-[10px]">
                      Y₂ = -sin(θ)X₁ + cos(θ)X₂
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-3">
                    <div className="font-bold text-purple-700 text-xs mb-1">质心（公式43）</div>
                    <div className="font-mono text-center text-lg">
                      μ_Y₂ = {muY2.toFixed(4)}
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-3">
                    <div className="font-bold text-purple-700 text-xs mb-1">方差（公式44）</div>
                    <div className="font-mono text-center text-lg">
                      σ²_Y₂ = {varY2.toFixed(4)}
                    </div>
                    <div className="font-mono text-center text-sm mt-1">
                      σ_Y₂ = {stdY2.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Covariance and Correlation */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-3 text-sm">Y₁和Y₂的关系（公式45）</div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 text-xs mb-1">协方差</div>
                  <div className="font-mono text-center text-lg">
                    {covY1Y2.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center mt-1">
                    cov(Y₁,Y₂)
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 text-xs mb-1">相关系数</div>
                  <div className="font-mono text-center text-lg">
                    {corrY1Y2.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center mt-1">
                    corr(Y₁,Y₂)
                  </div>
                </div>

                <div className={`rounded p-3 ${
                  Math.abs(corrY1Y2) < 0.01 ? 'bg-red-100' : 'bg-white'
                }`}>
                  <div className="font-bold text-green-600 text-xs mb-1">状态</div>
                  <div className="text-center text-sm">
                    {Math.abs(corrY1Y2) < 0.01 ? (
                      <span className="text-red-700 font-bold">不相关！</span>
                    ) : Math.abs(corrY1Y2) < 0.3 ? (
                      <span className="text-green-700">弱相关</span>
                    ) : (
                      <span className="text-orange-700">相关</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Variance Sum */}
            <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-400">
              <div className="font-bold text-amber-700 mb-2 text-sm">🎯 重要性质：方差之和为常数（公式48）</div>
              <div className="text-xs text-amber-600 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  var(Y₁) + var(Y₂) = {varSum.toFixed(4)}
                </div>
                <div className="bg-white rounded p-2 text-center">
                  理论值：0.8756 (= tr(Σ_X) = σ₁² + σ₂²)
                </div>
                <div className="bg-white rounded p-2">
                  无论正交系如何旋转，两个投影方向的方差之和始终等于原始协方差矩阵的<strong>迹</strong>！
                </div>
              </div>
            </div>

            {/* Covariance Matrix */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">协方差矩阵Σ_γ（公式49）</div>
              <div className="text-xs text-indigo-600 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-xs">
                  Σ_γ = VᵀΣ_XV<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;= [[var(Y₁), cov(Y₁,Y₂)],<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(Y₁,Y₂), var(Y₂)]]<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;= [[{varY1.toFixed(4)}, {covY1Y2.toFixed(4)}],<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{covY1Y2.toFixed(4)}, {varY2.toFixed(4)}]]
                </div>
                {Math.abs(covY1Y2) < 0.01 && (
                  <div className="bg-red-100 rounded p-3">
                    <strong>🎉 对角矩阵！</strong><br/>
                    当前角度使得协方差矩阵对角化，Y₁和Y₂不相关。<br/>
                    这就是<strong>主成分分析（PCA）</strong>的核心！
                  </div>
                )}
              </div>
            </div>

            {/* Trigonometric Relations */}
            <div className="bg-slate-100 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-2 text-sm">三角函数关系</div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-2 font-mono text-[10px]">
                  sin(2θ) = 2sin(θ)cos(θ) = {Math.sin(2*theta).toFixed(4)}<br/>
                  cos(2θ) = cos²(θ) - sin²(θ) = {Math.cos(2*theta).toFixed(4)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>正交系V</strong> — 两个正交的单位向量v₁和v₂，通过角度θ旋转</li>
          <li><strong>同时投影</strong> — Y = XV将数据同时投影到两个正交方向</li>
          <li><strong>方差之和恒定</strong> — var(Y₁) + var(Y₂) = 0.8756 = tr(Σ_X)，旋转不变量</li>
          <li><strong>协方差变化</strong> — cov(Y₁,Y₂)随θ变化，某个角度时为0</li>
          <li><strong>PCA角度</strong> — θ ≈ -4.85°时，Σ_γ对角化，Y₁和Y₂不相关</li>
          <li><strong>方差分布</strong> — PCA角度使var(Y₁)最大，var(Y₂)最小</li>
        </ul>
      </div>
    </div>
  );
}
