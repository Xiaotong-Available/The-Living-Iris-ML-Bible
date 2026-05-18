'use client';
import { useState } from 'react';

export default function WhySVDPlay() {
  const [mode, setMode] = useState<'geometry' | 'compression'>('geometry');
  const [keepRank, setKeepRank] = useState(2);
  const [showSteps, setShowSteps] = useState(0);

  // SVD: A = UΣVᵀ
  // For visualization: rotation → scale → rotation
  const sigma1 = 2.5, sigma2 = 1;
  
  // Simple 5x5 "image" matrix (grayscale values)
  const originalImage = [
    [9, 8, 7, 6, 5],
    [8, 7, 6, 5, 4],
    [7, 6, 5, 4, 3],
    [6, 5, 4, 3, 2],
    [5, 4, 3, 2, 1]
  ];

  // Singular values (approximated for this pattern)
  const singularValues = [25, 2, 0.5, 0.1, 0.05];
  const totalEnergy = singularValues.reduce((a, b) => a + b * b, 0);
  const keptEnergy = singularValues.slice(0, keepRank).reduce((a, b) => a + b * b, 0);
  const energyPercent = (keptEnergy / totalEnergy * 100).toFixed(1);

  // Reconstruct with k singular values (simplified visualization)
  const reconstructImage = (k: number) => {
    // For this diagonal-pattern matrix, reconstruction is straightforward
    const scale = singularValues.slice(0, k).reduce((a, b) => a + b, 0) / singularValues.reduce((a, b) => a + b, 0);
    return originalImage.map(row => row.map(val => Math.round(val * scale * (k / 5) + (5 - val) * (1 - k / 5))));
  };

  const reconstructed = reconstructImage(keepRank);

  const scale = 50;
  const cx = 120, cy = 100;

  // Unit circle points
  const circlePoints = Array.from({ length: 24 }, (_, i) => {
    const theta = (i / 24) * 2 * Math.PI;
    return { x: Math.cos(theta), y: Math.sin(theta) };
  });

  // Transform based on step
  const getTransformedPoints = (step: number) => {
    return circlePoints.map(p => {
      if (step === 0) return p; // Original
      
      // Step 1: Vᵀ (rotate to align with singular vectors)
      const angle1 = Math.PI / 6;
      let x = p.x * Math.cos(angle1) + p.y * Math.sin(angle1);
      let y = -p.x * Math.sin(angle1) + p.y * Math.cos(angle1);
      
      if (step === 1) return { x, y };
      
      // Step 2: Σ (scale by singular values)
      x *= sigma1;
      y *= sigma2;
      
      if (step === 2) return { x, y };
      
      // Step 3: U (rotate to output orientation)
      const angle2 = Math.PI / 4;
      const x2 = x * Math.cos(angle2) - y * Math.sin(angle2);
      const y2 = x * Math.sin(angle2) + y * Math.cos(angle2);
      
      return { x: x2, y: y2 };
    });
  };

  const transformedPoints = getTransformedPoints(showSteps);

  const stepLabels = ['原始单位圆', 'Vᵀ: 旋转对齐', 'Σ: 缩放', 'U: 输出旋转'];
  const stepColors = ['#64748b', '#3b82f6', '#f59e0b', '#10b981'];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-4">
        <div className="inline-block px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm mb-2">
          🎮 SVD：矩阵分解的瑞士军刀
        </div>
        <h3 className="text-xl font-bold">A = UΣVᵀ：旋转-缩放-旋转</h3>
      </div>

      {/* Mode toggle */}
      <div className="flex justify-center gap-2 mb-6">
        <button onClick={() => setMode('geometry')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'geometry' ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🔄 几何变换
        </button>
        <button onClick={() => setMode('compression')}
          className={`px-4 py-2 rounded-lg font-medium transition ${mode === 'compression' ? 'bg-cyan-500' : 'bg-slate-700 hover:bg-slate-600'}`}>
          🗜️ 图像压缩
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization */}
        <div className="bg-slate-800/50 rounded-xl p-2">
          {mode === 'geometry' ? (
            <svg viewBox="0 0 240 200" className="w-full">
              {/* Grid */}
              {[-2,-1,0,1,2].map(i => (
                <g key={i}>
                  <line x1={cx + i * scale} y1="10" x2={cx + i * scale} y2="190" stroke="#334155" strokeWidth="0.5" />
                  <line x1="20" y1={cy - i * scale} x2="220" y2={cy - i * scale} stroke="#334155" strokeWidth="0.5" />
                </g>
              ))}
              
              {/* Axes */}
              <line x1="20" y1={cy} x2="220" y2={cy} stroke="#64748b" strokeWidth="1" />
              <line x1={cx} y1="10" x2={cx} y2="190" stroke="#64748b" strokeWidth="1" />

              {/* Original unit circle (faint) */}
              <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4" opacity="0.5" />

              {/* Transformed shape */}
              <polygon
                points={transformedPoints.map(p => `${cx + p.x * scale},${cy - p.y * scale}`).join(' ')}
                fill={`${stepColors[showSteps]}20`} stroke={stepColors[showSteps]} strokeWidth="2"
              />

              {/* Principal axes */}
              {showSteps >= 2 && (
                <>
                  <line x1={cx} y1={cy} x2={cx + sigma1 * scale * 0.7} y2={cy - sigma1 * scale * 0.7 * (showSteps >= 3 ? 1 : 0)}
                    stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
                  <line x1={cx} y1={cy} x2={cx - sigma2 * scale * 0.7 * (showSteps >= 3 ? 1 : 0)} y2={cy - sigma2 * scale * 0.7}
                    stroke="#06b6d4" strokeWidth="2" strokeDasharray="4" />
                </>
              )}

              {/* Origin */}
              <circle cx={cx} cy={cy} r="3" fill="white" />

              {/* Step label */}
              <text x="120" y="20" fontSize="11" fill={stepColors[showSteps]} textAnchor="middle" fontWeight="bold">
                {stepLabels[showSteps]}
              </text>

              {/* Singular values */}
              <text x="20" y="180" fontSize="9" fill="#f59e0b">σ₁ = {sigma1}</text>
              <text x="20" y="192" fontSize="9" fill="#06b6d4">σ₂ = {sigma2}</text>
            </svg>
          ) : (
            <div className="p-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Original */}
                <div className="text-center">
                  <div className="text-xs text-slate-400 mb-2">原始图像</div>
                  <div className="inline-grid grid-cols-5 gap-0.5">
                    {originalImage.flat().map((val, i) => (
                      <div key={i} 
                        className="w-6 h-6 flex items-center justify-center text-xs"
                        style={{ backgroundColor: `rgb(${val * 25}, ${val * 25}, ${val * 25})`, color: val > 5 ? '#000' : '#fff' }}>
                        {val}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Reconstructed */}
                <div className="text-center">
                  <div className="text-xs text-slate-400 mb-2">保留 {keepRank} 个奇异值</div>
                  <div className="inline-grid grid-cols-5 gap-0.5">
                    {reconstructed.flat().map((val, i) => (
                      <div key={i}
                        className="w-6 h-6 flex items-center justify-center text-xs"
                        style={{ backgroundColor: `rgb(${val * 25}, ${val * 25}, ${val * 25})`, color: val > 5 ? '#000' : '#fff' }}>
                        {val}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Singular value bars */}
              <div className="mt-4">
                <div className="text-xs text-slate-400 mb-2">奇异值大小</div>
                <div className="flex gap-1 items-end h-16">
                  {singularValues.map((sv, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center">
                      <div 
                        className={`w-full rounded-t transition-all ${i < keepRank ? 'bg-cyan-500' : 'bg-slate-600'}`}
                        style={{ height: `${(sv / singularValues[0]) * 100}%` }}
                      />
                      <div className="text-xs mt-1 text-slate-400">σ{i+1}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Controls & Explanation */}
        <div className="space-y-4">
          {mode === 'geometry' ? (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🔄 SVD 的三步变换</div>
                <div className="space-y-2">
                  {stepLabels.map((label, i) => (
                    <button key={i} onClick={() => setShowSteps(i)}
                      className={`w-full py-2 px-3 rounded-lg text-left text-sm transition flex items-center gap-2 ${showSteps === i ? 'bg-slate-600' : 'bg-slate-700/50 hover:bg-slate-600/50'}`}>
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: stepColors[i] }} />
                      <span className="font-mono text-xs">{i === 0 ? '' : i === 1 ? 'Vᵀ' : i === 2 ? 'Σ' : 'U'}</span>
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-xl p-4">
                <div className="font-bold text-cyan-300 mb-2">💡 核心洞察</div>
                <p className="text-sm text-slate-300">
                  任意线性变换 = <strong>旋转 → 缩放 → 旋转</strong><br/>
                  单位圆 → 椭圆，椭圆的半轴就是奇异值！
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-amber-300 font-bold mb-3">🗜️ 低秩近似</div>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>保留奇异值数量</span>
                    <span className="font-mono">{keepRank} / 5</span>
                  </div>
                  <input type="range" min="1" max="5" value={keepRank}
                    onChange={e => setKeepRank(Number(e.target.value))}
                    className="w-full accent-cyan-500" />
                </div>
                <div className="text-center p-3 bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-cyan-400">{energyPercent}%</div>
                  <div className="text-xs text-slate-400">能量保留</div>
                </div>
              </div>
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4">
                <div className="font-bold text-emerald-300 mb-2">💡 压缩原理</div>
                <p className="text-sm text-slate-300">
                  只保留<strong>前 k 个最大奇异值</strong>！<br/>
                  存储量：mn → k(m+n+1)<br/>
                  这是 Eckart-Young 最优低秩近似！
                </p>
              </div>
            </>
          )}

          <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-4">
            <div className="font-bold text-purple-300 mb-2">🌟 SVD 应用</div>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>• <strong>图像压缩</strong>：保留主奇异值</li>
              <li>• <strong>推荐系统</strong>：矩阵补全</li>
              <li>• <strong>降维</strong>：PCA 的计算方法</li>
              <li>• <strong>去噪</strong>：截断小奇异值</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔄</div>
          <div className="font-bold text-blue-300">Vᵀ</div>
          <div className="text-xs text-slate-400">输入空间旋转</div>
        </div>
        <div className="bg-amber-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">📏</div>
          <div className="font-bold text-amber-300">Σ</div>
          <div className="text-xs text-slate-400">奇异值缩放</div>
        </div>
        <div className="bg-emerald-500/20 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🔄</div>
          <div className="font-bold text-emerald-300">U</div>
          <div className="text-xs text-slate-400">输出空间旋转</div>
        </div>
      </div>
    </div>
  );
}
