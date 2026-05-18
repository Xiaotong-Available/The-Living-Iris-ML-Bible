'use client';
import { useState } from 'react';

type TransformStep = 'original' | 'translate' | 'rotate' | 'scale';

export default function EigenDecompositionPlay() {
  const [sigma1, setSigma1] = useState(2);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [step, setStep] = useState<TransformStep>('original');
  const [showAxes, setShowAxes] = useState(true);

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Calculate eigenvalues and eigenvectors
  const calculateEigen = () => {
    const cov = [
      [sigma1 * sigma1, rho * sigma1 * sigma2],
      [rho * sigma1 * sigma2, sigma2 * sigma2]
    ];
    
    // Eigenvalues
    const trace = cov[0][0] + cov[1][1];
    const det = cov[0][0] * cov[1][1] - cov[0][1] * cov[1][0];
    const discriminant = Math.sqrt(trace * trace - 4 * det);
    
    const lambda1 = (trace + discriminant) / 2;
    const lambda2 = (trace - discriminant) / 2;
    
    // Eigenvectors
    let v1, v2;
    if (Math.abs(cov[0][1]) > 1e-10) {
      v1 = [cov[0][1], lambda1 - cov[0][0]];
      v2 = [cov[0][1], lambda2 - cov[0][0]];
    } else {
      v1 = [1, 0];
      v2 = [0, 1];
    }
    
    // Normalize
    const norm1 = Math.sqrt(v1[0] * v1[0] + v1[1] * v1[1]);
    const norm2 = Math.sqrt(v2[0] * v2[0] + v2[1] * v2[1]);
    v1 = [v1[0] / norm1, v1[1] / norm1];
    v2 = [v2[0] / norm2, v2[1] / norm2];
    
    // Rotation angle
    const theta = 0.5 * Math.atan2(2 * rho * sigma1 * sigma2, sigma1 * sigma1 - sigma2 * sigma2);
    
    return { lambda1, lambda2, v1, v2, theta, cov };
  };

  const { lambda1, lambda2, v1, v2, theta } = calculateEigen();

  // Generate ellipse points
  const generateEllipse = (stepType: TransformStep) => {
    const points = [];
    const numPoints = 50;
    const mu = [0, 0]; // Centered at origin for simplicity
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      let x, y;
      
      if (stepType === 'original') {
        // N(μ, Σ) - rotated ellipse
        const a = sigma1;
        const b = sigma2;
        const xLocal = a * Math.cos(angle);
        const yLocal = b * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (stepType === 'translate') {
        // N(0, Σ) - translated to origin
        const a = sigma1;
        const b = sigma2;
        const xLocal = a * Math.cos(angle);
        const yLocal = b * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(angle);
      } else if (stepType === 'rotate') {
        // N(0, Λ) - rotated to align with axes
        const a = Math.sqrt(lambda1);
        const b = Math.sqrt(lambda2);
        x = a * Math.cos(angle);
        y = b * Math.sin(angle);
      } else {
        // N(0, I) - unit circle
        x = Math.cos(angle);
        y = Math.sin(angle);
      }
      
      points.push({ x, y });
    }
    
    return points;
  };

  const scale2D = (val: number, range: number = 3) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const ellipsePoints = generateEllipse(step);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 解剖多元高斯分布：平移 → 旋转 → 缩放
        </h3>
        <p className="text-sm text-slate-500">Decomposing Multivariate Gaussian: Translate → Rotate → Scale</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">变换步骤</h4>
            <div className="space-y-2">
              <button
                onClick={() => setStep('original')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'original'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (a) N(μ, Σ)
              </button>
              <button
                onClick={() => setStep('translate')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'translate'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (b) N(0, Σ) - 平移
              </button>
              <button
                onClick={() => setStep('rotate')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'rotate'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (c) N(0, Λ) - 旋转
              </button>
              <button
                onClick={() => setStep('scale')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'scale'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (d) N(0, I) - 缩放
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">协方差参数</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">σ₁ = {sigma1.toFixed(1)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma1}
                  onChange={(e) => setSigma1(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">σ₂ = {sigma2.toFixed(1)}</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.1"
                  value={sigma2}
                  onChange={(e) => setSigma2(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600">ρ = {rho.toFixed(2)}</label>
                <input
                  type="range"
                  min="-0.9"
                  max="0.9"
                  step="0.1"
                  value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showAxes}
                onChange={(e) => setShowAxes(e.target.checked)}
              />
              显示主轴
            </label>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-1">
              <div><strong>当前步骤：</strong></div>
              {step === 'original' && <div>原始旋转椭圆</div>}
              {step === 'translate' && <div>平移到原点（去均值）</div>}
              {step === 'rotate' && <div>旋转到轴对齐</div>}
              {step === 'scale' && <div>缩放到单位圆</div>}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {step === 'original' && 'N(μ, Σ) - 原始旋转椭圆'}
              {step === 'translate' && 'N(0, Σ) - 平移到原点'}
              {step === 'rotate' && 'N(0, Λ) - 旋转对齐坐标轴'}
              {step === 'scale' && 'N(0, I) - 缩放到单位圆'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-eigen" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-eigen)" />

              {/* Ellipse */}
              <path
                d={ellipsePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                ).join(' ') + ' Z'}
                fill="rgba(139, 92, 246, 0.1)"
                stroke="#8b5cf6"
                strokeWidth={2}
              />

              {/* Principal axes (eigenvectors) */}
              {showAxes && (step === 'original' || step === 'translate') && (
                <>
                  <line
                    x1={scale2D(-Math.sqrt(lambda1) * v1[0])}
                    y1={scale2D(Math.sqrt(lambda1) * v1[1])}
                    x2={scale2D(Math.sqrt(lambda1) * v1[0])}
                    y2={scale2D(-Math.sqrt(lambda1) * v1[1])}
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <line
                    x1={scale2D(-Math.sqrt(lambda2) * v2[0])}
                    y1={scale2D(Math.sqrt(lambda2) * v2[1])}
                    x2={scale2D(Math.sqrt(lambda2) * v2[0])}
                    y2={scale2D(-Math.sqrt(lambda2) * v2[1])}
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <text x={scale2D(Math.sqrt(lambda1) * v1[0]) + 10} y={scale2D(-Math.sqrt(lambda1) * v1[1])} fontSize="10" fill="#ef4444" fontWeight="bold">v₁</text>
                  <text x={scale2D(Math.sqrt(lambda2) * v2[0]) + 10} y={scale2D(-Math.sqrt(lambda2) * v2[1])} fontSize="10" fill="#ef4444" fontWeight="bold">v₂</text>
                </>
              )}

              {showAxes && step === 'rotate' && (
                <>
                  <line
                    x1={scale2D(-Math.sqrt(lambda1))}
                    y1={scale2D(0)}
                    x2={scale2D(Math.sqrt(lambda1))}
                    y2={scale2D(0)}
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <line
                    x1={scale2D(0)}
                    y1={scale2D(Math.sqrt(lambda2))}
                    x2={scale2D(0)}
                    y2={scale2D(-Math.sqrt(lambda2))}
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <text x={scale2D(Math.sqrt(lambda1)) + 10} y={scale2D(0)} fontSize="10" fill="#ef4444" fontWeight="bold">√λ₁</text>
                  <text x={scale2D(0) + 10} y={scale2D(-Math.sqrt(lambda2))} fontSize="10" fill="#ef4444" fontWeight="bold">√λ₂</text>
                </>
              )}

              {/* Center point */}
              <circle
                cx={scale2D(0)}
                cy={scale2D(0)}
                r={4}
                fill="#dc2626"
                stroke="white"
                strokeWidth={2}
              />

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
              
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">x₁</text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>x₂</text>
            </svg>
          </div>

          {/* Eigenvalue info */}
          <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm font-medium text-purple-800 mb-2">特征值分解结果</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-xs text-purple-700 bg-white rounded p-3 space-y-1">
                <div><strong>特征值：</strong></div>
                <div>λ₁ = {lambda1.toFixed(3)} (最大)</div>
                <div>λ₂ = {lambda2.toFixed(3)} (最小)</div>
                <div className="text-purple-600 mt-2">
                  <strong>主轴长度：</strong><br/>
                  长轴 = √λ₁ = {Math.sqrt(lambda1).toFixed(2)}<br/>
                  短轴 = √λ₂ = {Math.sqrt(lambda2).toFixed(2)}
                </div>
              </div>
              <div className="text-xs text-purple-700 bg-white rounded p-3 space-y-1">
                <div><strong>旋转角度：</strong></div>
                <div>θ = {(theta * 180 / Math.PI).toFixed(1)}°</div>
                <div className="text-purple-600 mt-2">
                  <strong>特征值关系：</strong><br/>
                  λ₁ + λ₂ = {(lambda1 + lambda2).toFixed(2)}<br/>
                  σ₁² + σ₂² = {(sigma1 * sigma1 + sigma2 * sigma2).toFixed(2)}<br/>
                  <span className="text-green-600">✓ 迹相等</span>
                </div>
              </div>
            </div>
          </div>

          {/* Transformation formulas */}
          <div className="mt-4 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-2">变换公式</div>
            <div className="text-xs text-slate-600 font-mono bg-slate-50 rounded p-3 space-y-2">
              {step === 'original' && (
                <>
                  <div><strong>原始分布：</strong></div>
                  <div><strong>x</strong> ~ N(μ, Σ)</div>
                  <div>Σ = VΛVᵀ (特征值分解)</div>
                </>
              )}
              {step === 'translate' && (
                <>
                  <div><strong>平移（去均值）：</strong></div>
                  <div><strong>x</strong>_c = <strong>x</strong> - μ</div>
                  <div><strong>x</strong>_c ~ N(0, Σ)</div>
                </>
              )}
              {step === 'rotate' && (
                <>
                  <div><strong>旋转（对齐坐标轴）：</strong></div>
                  <div><strong>y</strong> = Vᵀ(<strong>x</strong> - μ)</div>
                  <div><strong>y</strong> ~ N(0, Λ)</div>
                  <div>Λ = diag(λ₁, λ₂)</div>
                </>
              )}
              {step === 'scale' && (
                <>
                  <div><strong>缩放（标准化）：</strong></div>
                  <div><strong>z</strong> = Λ^(-1/2)Vᵀ(<strong>x</strong> - μ)</div>
                  <div><strong>z</strong> ~ N(0, I)</div>
                  <div>I = 单位矩阵（独立同分布）</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>平移 (x-μ)</strong> — 去均值，将中心移到原点，不改变形状</li>
          <li><strong>旋转 (Vᵀ)</strong> — 对齐坐标轴，将旋转椭圆变为正椭圆</li>
          <li><strong>缩放 (Λ^(-1/2))</strong> — 标准化，将椭圆变为单位圆，实现IID</li>
          <li><strong>特征值λ</strong> — 决定主轴长度：长轴=√λ₁，短轴=√λ₂</li>
          <li><strong>特征向量v</strong> — 决定主轴方向，是PCA的第一、第二主成分</li>
          <li><strong>逆变换</strong> — <strong>x</strong> = VΛ^(1/2)<strong>z</strong> + μ：缩放→旋转→平移，从N(0,I)生成N(μ,Σ)</li>
        </ul>
      </div>
    </div>
  );
}
