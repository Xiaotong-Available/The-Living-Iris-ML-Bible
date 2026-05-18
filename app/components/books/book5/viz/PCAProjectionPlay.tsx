'use client';
import { useState } from 'react';

export default function PCAProjectionPlay() {
  const [angle, setAngle] = useState(30);
  
  // Iris data statistics (centered)
  const mu1 = 0; // centered
  const mu2 = 0; // centered
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Eigenvalues and optimal angle
  const lambda1 = 0.6939;
  const lambda2 = 0.1817;
  const optimalAngle = -4.85;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Rotation matrix V
  const v11 = Math.cos(theta);
  const v12 = -Math.sin(theta);
  const v21 = Math.sin(theta);
  const v22 = Math.cos(theta);
  
  // Transformed covariance: V^T * Sigma * V
  const sigma11_new = v11*v11*sigma11 + v21*v21*sigma22 + 2*v11*v21*sigma12;
  const sigma22_new = v12*v12*sigma11 + v22*v22*sigma22 + 2*v12*v22*sigma12;
  const sigma12_new = v11*v12*sigma11 + v21*v22*sigma22 + (v11*v22 + v12*v21)*sigma12;
  
  // Check if close to PCA angle
  const isPCA = Math.abs(angle - optimalAngle) < 1;
  
  // Predefined angles from figures
  const presetAngles = [
    { angle: 30, name: '30°', fig: '图16-17' },
    { angle: 45, name: '45°', fig: '图18-19' },
    { angle: -30, name: '-30°', fig: '图20-21' },
    { angle: optimalAngle, name: 'PCA', fig: '图22-23' },
  ];

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 PCA主成分分析：数据旋转可视化
        </h3>
        <p className="text-sm text-slate-500">Principal Component Analysis: Data Rotation Visualization</p>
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
                  step="0.5"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {presetAngles.map((preset) => (
                  <button
                    key={preset.angle}
                    onClick={() => setAngle(preset.angle)}
                    className={`px-2 py-1 rounded text-xs ${
                      Math.abs(angle - preset.angle) < 0.5
                        ? preset.name === 'PCA'
                          ? 'bg-red-500 text-white font-semibold'
                          : 'bg-green-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                {presetAngles.find(p => Math.abs(angle - p.angle) < 0.5)?.fig || '自定义角度'}
              </div>
            </div>
          </div>

          {isPCA && (
            <div className="bg-red-100 rounded-lg p-4 border-2 border-red-400">
              <div className="text-xs text-red-700 space-y-2">
                <div className="font-bold">⭐ PCA最优角度！</div>
                <div className="bg-white rounded p-2">
                  这是主成分方向！<br/>
                  协方差矩阵对角化<br/>
                  var(Y₁)最大<br/>
                  var(Y₂)最小<br/>
                  cov(Y₁,Y₂) ≈ 0
                </div>
              </div>
            </div>
          )}

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>数据状态：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                {angle > 0 ? '正交系逆时针' : angle < 0 ? '正交系顺时针' : '正交系'}旋转{Math.abs(angle).toFixed(1)}°<br/>
                {angle > 0 ? '数据顺时针' : angle < 0 ? '数据逆时针' : '数据'}旋转{Math.abs(angle).toFixed(1)}°
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Rotation Matrix */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                正交旋转矩阵V
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">旋转矩阵</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      V = [[cos(θ), -sin(θ)],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[sin(θ), cos(θ)]]<br/>
                      <br/>
                      V = [[{v11.toFixed(3)}, {v12.toFixed(3)}],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{v21.toFixed(3)}, {v22.toFixed(3)}]]
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">数据变换</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = X_c · V<br/>
                      <br/>
                      (旋转中心化数据)
                    </div>
                    <div className="bg-blue-100 rounded p-2 text-[10px]">
                      在新坐标系V中观察数据
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transformed Covariance */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-3 text-sm">旋转后的协方差矩阵Σ_new</div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 text-xs mb-1">σ₁₁_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma11_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    var(Y₁)
                  </div>
                </div>

                <div className={`rounded p-3 ${
                  Math.abs(sigma12_new) < 0.01 ? 'bg-red-100' : 'bg-white'
                }`}>
                  <div className="font-bold text-purple-600 text-xs mb-1">σ₁₂_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma12_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    cov(Y₁,Y₂)
                    {Math.abs(sigma12_new) < 0.01 && <span className="text-red-700 font-bold"> ≈ 0!</span>}
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 text-xs mb-1">σ₂₂_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma22_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    var(Y₂)
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-white rounded p-3">
                <div className="text-xs text-purple-600">
                  <strong>协方差矩阵：</strong>
                  <div className="font-mono text-xs mt-1">
                    Σ_new = VᵀΣV = [[{sigma11_new.toFixed(4)}, {sigma12_new.toFixed(4)}],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{sigma12_new.toFixed(4)}, {sigma22_new.toFixed(4)}]]
                  </div>
                </div>
              </div>
            </div>

            {/* Variance Analysis */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2 text-sm">方差分布</div>
                <div className="text-xs text-green-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>Y₁方向方差：</strong><br/>
                    <span className="font-mono">{sigma11_new.toFixed(4)}</span>
                    {sigma11_new > sigma22_new && <span className="text-green-700"> (较大)</span>}
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>Y₂方向方差：</strong><br/>
                    <span className="font-mono">{sigma22_new.toFixed(4)}</span>
                    {sigma22_new < sigma11_new && <span className="text-green-700"> (较小)</span>}
                  </div>
                  <div className="bg-green-100 rounded p-2">
                    <strong>方差和：</strong><br/>
                    <span className="font-mono">{(sigma11_new + sigma22_new).toFixed(4)}</span><br/>
                    <span className="text-[10px]">(恒等于0.8756)</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">椭圆状态</div>
                <div className="text-xs text-amber-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>椭圆旋转：</strong><br/>
                    {angle > 0 ? '顺时针' : angle < 0 ? '逆时针' : '未旋转'}{Math.abs(angle).toFixed(1)}°
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>主轴方向：</strong><br/>
                    {isPCA ? '对齐坐标轴！' : '倾斜状态'}
                  </div>
                  <div className="bg-amber-100 rounded p-2">
                    {isPCA ? (
                      <>
                        <strong>✅ 最优状态！</strong><br/>
                        椭圆主轴平行于坐标轴
                      </>
                    ) : (
                      <>
                        <strong>非最优状态</strong><br/>
                        继续旋转寻找最优角度
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Figure References */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">📊 图16-23参考</div>
              <div className="text-xs text-indigo-600">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>图16-17 (30°)：</strong><br/>
                    正交系逆时针30°<br/>
                    数据顺时针旋转30°
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>图18-19 (45°)：</strong><br/>
                    正交系逆时针45°<br/>
                    数据顺时针旋转45°
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>图20-21 (-30°)：</strong><br/>
                    正交系逆时针-30°<br/>
                    数据顺时针旋转-30°
                  </div>
                  <div className="bg-red-100 rounded p-2 border border-red-400">
                    <strong>图22-23 (-4.85°)：</strong><br/>
                    <span className="text-red-700 font-bold">PCA最优角度！</span><br/>
                    第一、第二主成分方向
                  </div>
                </div>
              </div>
            </div>

            {/* PCA Properties */}
            {isPCA && (
              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                <div className="font-bold text-red-700 mb-2 text-sm">🎯 PCA特性（最优角度时）</div>
                <div className="text-xs text-red-600 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>✅ 对角化：</strong><br/>
                      Σ_new ≈ [[λ₁, 0], [0, λ₂]]
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>✅ 去相关：</strong><br/>
                      cov(Y₁, Y₂) ≈ 0
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>✅ 方差最大：</strong><br/>
                      var(Y₁) = {lambda1.toFixed(4)}
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>✅ 方差最小：</strong><br/>
                      var(Y₂) = {lambda2.toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>主成分方向：</strong><br/>
                    v₁ = 第一主成分（保留最大方差）<br/>
                    v₂ = 第二主成分（保留次大方差）
                  </div>
                </div>
              </div>
            )}

            {/* Interpretation */}
            <div className="bg-slate-100 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-2 text-sm">💡 理解要点</div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>数据中心化：</strong> X_c = X - E(X)，移除均值
                </div>
                <div className="bg-white rounded p-2">
                  <strong>坐标旋转：</strong> 在不同角度的正交系中观察数据
                </div>
                <div className="bg-white rounded p-2">
                  <strong>寻找最优：</strong> 使var(Y₁)最大、cov(Y₁,Y₂)=0的角度
                </div>
                <div className="bg-white rounded p-2">
                  <strong>PCA本质：</strong> 找到数据变化最大的方向（主成分）
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>旋转不变量</strong> — var(Y₁) + var(Y₂) = 0.8756，无论如何旋转</li>
          <li><strong>最优角度</strong> — θ ≈ -4.85°时，协方差矩阵对角化</li>
          <li><strong>主成分方向</strong> — v₁和v₂是协方差矩阵的特征向量</li>
          <li><strong>方差极值</strong> — 最优角度时var(Y₁)最大，var(Y₂)最小</li>
          <li><strong>去相关化</strong> — cov(Y₁,Y₂)在最优角度时为0</li>
          <li><strong>换个视角</strong> — PCA本质是在最优坐标系中观察数据</li>
        </ul>
      </div>
    </div>
  );
}
