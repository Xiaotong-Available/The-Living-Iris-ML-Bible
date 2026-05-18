'use client';
import { useState } from 'react';

type TransformStep = 'original' | 'translate' | 'rotate' | 'scale';

export default function WhiteningTransformPlay() {
  const [sigma1, setSigma1] = useState(2);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [currentStep, setCurrentStep] = useState<TransformStep>('original');
  const [showAllSteps, setShowAllSteps] = useState(false);

  const width = 300, height = 300;
  const margin = { top: 30, right: 30, bottom: 40, left: 40 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Calculate eigenvalues and eigenvectors
  const calculateEigen = () => {
    const s1_sq = sigma1 * sigma1;
    const s2_sq = sigma2 * sigma2;
    const cov12 = rho * sigma1 * sigma2;
    
    const trace = s1_sq + s2_sq;
    const det = s1_sq * s2_sq * (1 - rho * rho);
    const discriminant = Math.sqrt(trace * trace - 4 * det);
    
    const lambda1 = (trace + discriminant) / 2;
    const lambda2 = (trace - discriminant) / 2;
    
    const theta = 0.5 * Math.atan2(2 * rho * sigma1 * sigma2, s1_sq - s2_sq);
    
    const v1 = [Math.cos(theta), Math.sin(theta)];
    const v2 = [-Math.sin(theta), Math.cos(theta)];
    
    return { lambda1, lambda2, v1, v2, theta };
  };

  const { lambda1, lambda2, v1, v2, theta } = calculateEigen();

  // Generate ellipse points for each step
  const generateEllipse = (step: TransformStep) => {
    const points = [];
    const numPoints = 50;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      let x, y;
      
      if (step === 'original') {
        // N(μ, Σ) - rotated ellipse centered at origin for simplicity
        const xLocal = sigma1 * Math.cos(angle);
        const yLocal = sigma2 * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (step === 'translate') {
        // N(0, Σ) - same as original since we center at origin
        const xLocal = sigma1 * Math.cos(angle);
        const yLocal = sigma2 * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (step === 'rotate') {
        // N(0, Λ) - aligned ellipse
        x = Math.sqrt(lambda1) * Math.cos(angle);
        y = Math.sqrt(lambda2) * Math.sin(angle);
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

  // Generate sample points for data transformation
  const generateSamplePoints = () => {
    const points = [];
    const numPoints = 40;
    
    for (let i = 0; i < numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const r = 0.7 + 0.3 * Math.random();
      
      // Original rotated ellipse
      const xLocal = r * sigma1 * Math.cos(angle);
      const yLocal = r * sigma2 * Math.sin(angle);
      const x_orig = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
      const y_orig = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      
      // After translate (same as original since centered at origin)
      const x_trans = x_orig;
      const y_trans = y_orig;
      
      // After rotate
      const x_rot = x_orig * v1[0] + y_orig * v1[1];
      const y_rot = x_orig * v2[0] + y_orig * v2[1];
      
      // After scale (whitening)
      const x_scale = x_rot / Math.sqrt(lambda1);
      const y_scale = y_rot / Math.sqrt(lambda2);
      
      points.push({
        original: { x: x_orig, y: y_orig },
        translate: { x: x_trans, y: y_trans },
        rotate: { x: x_rot, y: y_rot },
        scale: { x: x_scale, y: y_scale }
      });
    }
    
    return points;
  };

  const samplePoints = generateSamplePoints();

  const renderChart = (step: TransformStep, title: string) => {
    const ellipsePoints = generateEllipse(step);
    const range = step === 'scale' ? 2 : 3;
    
    return (
      <div className="bg-white rounded-lg p-3 shadow-sm">
        <div className="text-xs font-medium text-slate-700 mb-2 text-center h-8 flex items-center justify-center">
          {title}
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
          <defs>
            <pattern id={`grid-${step}`} width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
            </pattern>
          </defs>

          <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill={`url(#grid-${step})`} />

          {/* Ellipse/Circle */}
          <path
            d={ellipsePoints.map((p, i) => 
              `${i === 0 ? 'M' : 'L'} ${scale2D(p.x, range)} ${scale2D(-p.y, range)}`
            ).join(' ') + ' Z'}
            fill={step === 'scale' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(99, 102, 241, 0.1)'}
            stroke={step === 'scale' ? '#22c55e' : '#6366f1'}
            strokeWidth={2}
          />

          {/* Sample points */}
          {samplePoints.map((p, i) => {
            const point = p[step];
            return (
              <circle
                key={i}
                cx={scale2D(point.x, range)}
                cy={scale2D(-point.y, range)}
                r={2}
                fill={step === 'scale' ? '#22c55e' : '#6366f1'}
                opacity={0.6}
              />
            );
          })}

          {/* Center point */}
          <circle
            cx={scale2D(0, range)}
            cy={scale2D(0, range)}
            r={3}
            fill="#dc2626"
            stroke="white"
            strokeWidth={1}
          />

          {/* Axes */}
          <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={1} />
          <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={1} />
          
          <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="10" fill="#374151">
            {step === 'scale' ? 'z₁' : step === 'rotate' ? 'y₁' : 'x₁'}
          </text>
          <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#374151" transform={`rotate(-90 15 ${margin.top + chartH / 2})`}>
            {step === 'scale' ? 'z₂' : step === 'rotate' ? 'y₂' : 'x₂'}
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          ⚙️ 平移 → 旋转 → 缩放：数据白化变换
        </h3>
        <p className="text-sm text-slate-500">Translate → Rotate → Scale: Data Whitening Transformation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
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
            <h4 className="font-bold text-slate-700 mb-3">显示模式</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={!showAllSteps}
                  onChange={() => setShowAllSteps(false)}
                />
                单步显示
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={showAllSteps}
                  onChange={() => setShowAllSteps(true)}
                />
                四步并排
              </label>
            </div>
          </div>

          {!showAllSteps && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">选择步骤</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentStep('original')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'original'
                      ? 'bg-indigo-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  原始 N(μ, Σ)
                </button>
                <button
                  onClick={() => setCurrentStep('translate')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'translate'
                      ? 'bg-blue-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  平移 N(0, Σ)
                </button>
                <button
                  onClick={() => setCurrentStep('rotate')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'rotate'
                      ? 'bg-purple-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  旋转 N(0, Λ)
                </button>
                <button
                  onClick={() => setCurrentStep('scale')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'scale'
                      ? 'bg-green-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  缩放 N(0, I)
                </button>
              </div>
            </div>
          )}

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-1">
              <div><strong>特征值：</strong></div>
              <div>λ₁ = {lambda1.toFixed(3)}</div>
              <div>λ₂ = {lambda2.toFixed(3)}</div>
              <div className="mt-2"><strong>缩放因子：</strong></div>
              <div>1/√λ₁ = {(1/Math.sqrt(lambda1)).toFixed(3)}</div>
              <div>1/√λ₂ = {(1/Math.sqrt(lambda2)).toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showAllSteps ? (
            <div className="grid grid-cols-2 gap-4">
              {renderChart('original', '(a) N(μ, Σ)\n原始旋转椭圆')}
              {renderChart('translate', '(b) N(0, Σ)\n平移：x-μ')}
              {renderChart('rotate', '(c) N(0, Λ)\n旋转：Vᵀ(x-μ)')}
              {renderChart('scale', '(d) N(0, I)\n缩放：Λ^(-1/2)Vᵀ(x-μ)')}
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              {currentStep === 'original' && renderChart('original', '(a) N(μ, Σ) - 原始旋转椭圆')}
              {currentStep === 'translate' && renderChart('translate', '(b) N(0, Σ) - 平移到原点')}
              {currentStep === 'rotate' && renderChart('rotate', '(c) N(0, Λ) - 旋转对齐坐标轴')}
              {currentStep === 'scale' && renderChart('scale', '(d) N(0, I) - 缩放到单位圆')}
            </div>
          )}

          {/* Transformation formulas */}
          <div className="mt-6 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-3">完整变换公式</div>
            <div className="space-y-3">
              <div className="bg-indigo-50 rounded p-3 text-xs">
                <strong className="text-indigo-700">步骤1: 平移（去均值）</strong>
                <div className="font-mono mt-1">x_c = x - μ</div>
                <div className="text-indigo-600 mt-1">• 中心化处理，均值变为0</div>
              </div>
              
              <div className="bg-blue-50 rounded p-3 text-xs">
                <strong className="text-blue-700">步骤2: 旋转（对齐主轴）</strong>
                <div className="font-mono mt-1">y = Vᵀ(x - μ)</div>
                <div className="text-blue-600 mt-1">• V的列是特征向量v₁, v₂</div>
              </div>
              
              <div className="bg-purple-50 rounded p-3 text-xs">
                <strong className="text-purple-700">步骤3: 缩放（标准化）</strong>
                <div className="font-mono mt-1">z = Λ^(-1/2)Vᵀ(x - μ)</div>
                <div className="text-purple-600 mt-1">• Λ^(-1/2) = diag(1/√λ₁, 1/√λ₂)</div>
              </div>
              
              <div className="bg-green-50 rounded p-3 text-xs">
                <strong className="text-green-700">最终结果：</strong>
                <div className="font-mono mt-1">z ~ N(0, I)</div>
                <div className="text-green-600 mt-1">
                  • 各分量独立同分布（IID）<br/>
                  • 协方差矩阵为单位矩阵<br/>
                  • 这就是<strong>数据白化</strong>！
                </div>
              </div>
            </div>
          </div>

          {/* Inverse transformation */}
          <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-2 border-amber-300">
            <div className="text-sm font-medium text-amber-800 mb-2">逆变换：生成随机数</div>
            <div className="text-xs text-amber-700 space-y-2">
              <div className="font-mono bg-white rounded p-2">
                x = VΛ^(1/2)z + μ
              </div>
              <div>
                从标准正态随机数<strong>z ~ N(0, I)</strong>生成<strong>x ~ N(μ, Σ)</strong>：<br/>
                1. <strong>缩放</strong>：Λ^(1/2)z（拉伸各方向）<br/>
                2. <strong>旋转</strong>：VΛ^(1/2)z（调整角度）<br/>
                3. <strong>平移</strong>：VΛ^(1/2)z + μ（移动中心）
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>数据白化（Whitening）</strong> — z的协方差矩阵为单位矩阵I，各维度独立同分布</li>
          <li><strong>完整变换</strong> — z = Λ^(-1/2)Vᵀ(x-μ) 将任意椭圆变为单位圆</li>
          <li><strong>逆变换</strong> — x = VΛ^(1/2)z + μ 可用于生成高斯随机数</li>
          <li><strong>协方差变化</strong> — Σ → Λ → I（从一般到对角到单位）</li>
          <li><strong>几何意义</strong> — 旋转椭圆 → 正椭圆 → 单位圆</li>
          <li><strong>应用</strong> — 机器学习预处理、PCA白化、ZCA白化</li>
        </ul>
      </div>
    </div>
  );
}
