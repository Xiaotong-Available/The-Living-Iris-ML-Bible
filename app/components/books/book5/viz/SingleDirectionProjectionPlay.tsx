'use client';
import { useState } from 'react';

export default function SingleDirectionProjectionPlay() {
  const [angle, setAngle] = useState(0);
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Projection vector v
  const v1 = Math.cos(theta);
  const v2 = Math.sin(theta);
  
  // Projected mean
  const muY = v1 * mu1 + v2 * mu2;
  
  // Projected variance
  const varY = v1 * v1 * sigma11 + v2 * v2 * sigma22 + 2 * v1 * v2 * sigma12;
  const stdY = Math.sqrt(varY);
  
  // Pre-defined angles
  const presetAngles = [
    { angle: 0, name: '0° (x轴)', desc: '图2' },
    { angle: 5, name: '5°', desc: '图4' },
    { angle: 45, name: '45°', desc: '图5' },
    { angle: 75, name: '75°', desc: '图6' },
    { angle: 90, name: '90° (y轴)', desc: '图3' },
    { angle: -5, name: '-5°', desc: '图7' },
  ];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 单方向投影：鸢尾花两特征为例
        </h3>
        <p className="text-sm text-slate-500">Single Direction Projection: Iris Sepal Features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">投影角度</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  角度θ: {angle}°
                </label>
                <input
                  type="range"
                  min="-90"
                  max="90"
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
                      angle === preset.angle
                        ? 'bg-cyan-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700 space-y-2">
              <div><strong>投影向量v：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                v = [cos({angle}°), sin({angle}°)]<br/>
                v = [{v1.toFixed(3)}, {v2.toFixed(3)}]
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>原始数据统计：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                μ₁ = {mu1.toFixed(4)}<br/>
                μ₂ = {mu2.toFixed(4)}<br/>
                σ₁² = {sigma11.toFixed(4)}<br/>
                σ₂² = {sigma22.toFixed(4)}<br/>
                cov = {sigma12.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Projection Formula */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                投影公式和结果
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">数据投影（公式20/26）</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      y = Xv = X[v₁, v₂]ᵀ
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      {angle === 0 && <div>投影到<strong>x轴</strong>：y = x₁</div>}
                      {angle === 90 && <div>投影到<strong>y轴</strong>：y = x₂</div>}
                      {angle !== 0 && angle !== 90 && (
                        <div>投影到逆时针<strong>{angle}°</strong>方向</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">随机变量投影（公式21/27）</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = vᵀχ = v₁X₁ + v₂X₂
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      {angle === 0 && <div>Y = X₁（花萼长度）</div>}
                      {angle === 90 && <div>Y = X₂（花萼宽度）</div>}
                      {angle !== 0 && angle !== 90 && (
                        <div>Y = {v1.toFixed(3)}X₁ + {v2.toFixed(3)}X₂</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Projected Statistics */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-3 text-sm">投影后的统计量</div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">质心（公式23/28）</div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-green-50 rounded p-3 font-mono text-xs">
                      E(y) = E(Xv)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [μ₁, μ₂][v₁, v₂]ᵀ<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v₁μ₁ + v₂μ₂
                    </div>
                    <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                      μ_Y = {muY.toFixed(4)}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">方差（公式25/29）</div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-purple-50 rounded p-3 font-mono text-[10px]">
                      var(y) = vᵀΣv<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v₁²σ₁² + v₂²σ₂²<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ 2v₁v₂cov(X₁,X₂)
                    </div>
                    <div className="bg-purple-100 rounded p-3 font-mono text-center text-lg">
                      σ²_Y = {varY.toFixed(4)}
                    </div>
                    <div className="bg-purple-100 rounded p-3 font-mono text-center">
                      σ_Y = {stdY.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Cases */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">特殊情况：投影到x轴（θ=0°）</div>
                <div className="text-xs text-blue-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    v = [1, 0]ᵀ<br/>
                    Y = X₁（花萼长度）
                  </div>
                  <div className="bg-white rounded p-2">
                    E(Y) = {mu1.toFixed(4)} cm<br/>
                    var(Y) = {sigma11.toFixed(4)} cm²
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2 text-sm">特殊情况：投影到y轴（θ=90°）</div>
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    v = [0, 1]ᵀ<br/>
                    Y = X₂（花萼宽度）
                  </div>
                  <div className="bg-white rounded p-2">
                    E(Y) = {mu2.toFixed(4)} cm<br/>
                    var(Y) = {sigma22.toFixed(4)} cm²
                  </div>
                </div>
              </div>
            </div>

            {/* Confidence Intervals */}
            <div className="bg-amber-50 rounded-lg p-4">
              <div className="font-bold text-amber-700 mb-2 text-sm">置信区间（马氏距离投影）</div>
              <div className="text-xs text-amber-600 space-y-2">
                <p>
                  将椭圆（马氏距离d=1,2,3）投影到投影轴上，得到的线段分别代表：
                </p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">±1σ</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - stdY).toFixed(2)}, {(muY + stdY).toFixed(2)}]
                    </div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">±2σ</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - 2*stdY).toFixed(2)}, {(muY + 2*stdY).toFixed(2)}]
                    </div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">±3σ</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - 3*stdY).toFixed(2)}, {(muY + 3*stdY).toFixed(2)}]
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded p-2 mt-2 text-[10px]">
                  这绝不是几何上的巧合！椭圆的马氏距离投影对应投影后的标准差倍数。
                </div>
              </div>
            </div>

            {/* Angle Analysis */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">不同角度分析</div>
              <div className="text-xs text-indigo-600">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>0° (图2)：</strong>投影到x轴<br/>
                    花萼长度，方差最大
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>90° (图3)：</strong>投影到y轴<br/>
                    花萼宽度，方差较小
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>5° (图4)：</strong>略微倾斜<br/>
                    接近x轴方向
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>45° (图5)：</strong>对角方向<br/>
                    X₁和X₂等权重
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>75° (图6)：</strong>接近y轴<br/>
                    更偏向花萼宽度
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>-5° (图7)：</strong>顺时针倾斜<br/>
                    负角度示例
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>投影向量v</strong> — v = [cos(θ), sin(θ)]，单位向量定义投影方向</li>
          <li><strong>投影数据y</strong> — y = Xv，将2D数据投影到1D直线上</li>
          <li><strong>投影期望</strong> — E(y) = vᵀμ，质心的标量投影</li>
          <li><strong>投影方差</strong> — var(y) = vᵀΣv，二次型形式</li>
          <li><strong>椭圆投影</strong> — 马氏距离d的椭圆投影为μ_Y ± d·σ_Y线段</li>
          <li><strong>角度影响</strong> — 不同投影方向导致不同的方差，反映数据在该方向的分散程度</li>
        </ul>
      </div>
    </div>
  );
}
