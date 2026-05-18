'use client';
import { useState, useMemo } from 'react';

// Gaussian PDF
const gaussianPDF = (x: number, mu: number, sigma: number) => {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

// Generate random samples from Gaussian
const generateGaussianSamples = (n: number, mu: number, sigma: number) => {
  const samples = [];
  for (let i = 0; i < n; i++) {
    // Box-Muller transform
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    samples.push(mu + z * sigma);
  }
  return samples;
};

type TransformMode = 'standardize' | 'linear' | 'both';

export default function GaussianTransformPlay() {
  const [mode, setMode] = useState<TransformMode>('standardize');
  const [mu, setMu] = useState(10);
  const [sigma, setSigma] = useState(2);
  const [a, setA] = useState(2);
  const [b, setB] = useState(5);
  const [showSamples, setShowSamples] = useState(true);
  const [animationStep, setAnimationStep] = useState(2); // 0: original, 1: after scale, 2: after translate

  const width = 700, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Generate samples
  const originalSamples = useMemo(() => 
    mode === 'standardize' 
      ? generateGaussianSamples(50, mu, sigma)
      : generateGaussianSamples(50, 0, 1)
  , [mode, mu, sigma]);

  // Calculate transformed values
  const getTransformedData = () => {
    if (mode === 'standardize') {
      // X → Z: (X - μ) / σ
      return {
        original: { mu, sigma, samples: originalSamples },
        step1: { 
          mu: 0, 
          sigma: sigma, 
          samples: originalSamples.map(x => x - mu),
          label: 'X - μ (平移)'
        },
        step2: { 
          mu: 0, 
          sigma: 1, 
          samples: originalSamples.map(x => (x - mu) / sigma),
          label: 'Z = (X - μ) / σ (缩放)'
        }
      };
    } else {
      // Z → X: aZ + b
      return {
        original: { mu: 0, sigma: 1, samples: originalSamples },
        step1: { 
          mu: 0, 
          sigma: Math.abs(a), 
          samples: originalSamples.map(z => a * z),
          label: 'aZ (缩放)'
        },
        step2: { 
          mu: b, 
          sigma: Math.abs(a), 
          samples: originalSamples.map(z => a * z + b),
          label: 'Y = aZ + b (平移)'
        }
      };
    }
  };

  const transformedData = getTransformedData();
  
  // Determine current display based on animation step
  const getCurrentData = () => {
    if (animationStep === 0) return transformedData.original;
    if (animationStep === 1) return transformedData.step1;
    return transformedData.step2;
  };

  const currentData = getCurrentData();

  // Calculate display range
  const allValues = [
    ...transformedData.original.samples,
    ...transformedData.step1.samples,
    ...transformedData.step2.samples
  ];
  const xMin = Math.min(...allValues) - 2;
  const xMax = Math.max(...allValues) + 2;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number, maxY: number) => margin.top + chartH - (y / maxY) * chartH;

  // Generate PDF curve for current state
  const pdfPoints = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 200;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ 
        x, 
        y: gaussianPDF(x, currentData.mu, currentData.sigma) 
      });
    }
    return points;
  }, [currentData, xMin, xMax]);

  const maxPDF = Math.max(...pdfPoints.map(p => p.y));

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔄 高斯分布的几何变换
        </h3>
        <p className="text-sm text-slate-500">平移 (Translate) + 缩放 (Scale)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">变换模式</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={mode === 'standardize'}
                  onChange={() => {
                    setMode('standardize');
                    setAnimationStep(2);
                  }}
                  className="w-4 h-4 accent-orange-500"
                />
                <span className="text-sm">X → Z (标准化)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={mode === 'linear'}
                  onChange={() => {
                    setMode('linear');
                    setAnimationStep(2);
                  }}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-sm">Z → Y (线性变换)</span>
              </label>
            </div>
          </div>

          {mode === 'standardize' ? (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">原始分布 N(μ, σ²)</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-600">均值 μ</label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={mu}
                    onChange={(e) => setMu(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{mu}</div>
                </div>
                <div>
                  <label className="text-xs text-slate-600">标准差 σ</label>
                  <input
                    type="range"
                    min="0.5"
                    max="4"
                    step="0.5"
                    value={sigma}
                    onChange={(e) => setSigma(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{sigma}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">线性变换 Y=aZ+b</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-600">缩放系数 a</label>
                  <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.5"
                    value={a}
                    onChange={(e) => setA(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{a}</div>
                </div>
                <div>
                  <label className="text-xs text-slate-600">平移量 b</label>
                  <input
                    type="range"
                    min="-10"
                    max="20"
                    step="1"
                    value={b}
                    onChange={(e) => setB(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-center font-mono">{b}</div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">动画控制</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSamples}
                  onChange={(e) => setShowSamples(e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <span className="text-sm">显示样本点</span>
              </label>
              
              <div className="mt-3">
                <label className="text-xs text-slate-600">变换步骤</label>
                <div className="flex gap-2 mt-2">
                  {[0, 1, 2].map(step => (
                    <button
                      key={step}
                      onClick={() => setAnimationStep(step)}
                      className={`flex-1 px-2 py-1 rounded text-xs ${
                        animationStep === step 
                          ? 'bg-orange-500 text-white' 
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {step === 0 ? '原始' : step === 1 ? '步骤1' : '步骤2'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">当前状态</div>
            <div className="text-xs text-orange-700 space-y-1">
              <div>μ = {currentData.mu.toFixed(2)}</div>
              <div>σ = {currentData.sigma.toFixed(2)}</div>
              {animationStep > 0 && (
                <div className="mt-2 text-orange-600">
                  {animationStep === 1 ? transformedData.step1.label : transformedData.step2.label}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {mode === 'standardize' 
                ? `标准化过程：N(${mu}, ${sigma}²) → N(0, 1)`
                : `线性变换：N(0, 1) → N(${b}, ${Math.abs(a)}²)`
              }
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-transform" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="pdf-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-transform)" />

              {/* PDF curve with fill */}
              <path
                d={`
                  M ${scaleX(pdfPoints[0].x)} ${margin.top + chartH}
                  ${pdfPoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y, maxPDF)}`).join(' ')}
                  L ${scaleX(pdfPoints[pdfPoints.length - 1].x)} ${margin.top + chartH}
                  Z
                `}
                fill="url(#pdf-gradient)"
              />

              {/* PDF curve line */}
              <path
                d={pdfPoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y, maxPDF)}`
                ).join(' ')}
                fill="none"
                stroke="#ea580c"
                strokeWidth={3}
              />

              {/* Mean line */}
              <line
                x1={scaleX(currentData.mu)}
                y1={margin.top}
                x2={scaleX(currentData.mu)}
                y2={margin.top + chartH}
                stroke="#dc2626"
                strokeWidth={2}
                strokeDasharray="4,4"
              />

              {/* ±σ lines */}
              {[currentData.mu - currentData.sigma, currentData.mu + currentData.sigma].map((x, i) => (
                <line
                  key={i}
                  x1={scaleX(x)}
                  y1={margin.top}
                  x2={scaleX(x)}
                  y2={margin.top + chartH}
                  stroke="#f97316"
                  strokeWidth={1}
                  strokeDasharray="2,2"
                  opacity={0.5}
                />
              ))}

              {/* Sample points */}
              {showSamples && currentData.samples.map((x, i) => (
                <circle
                  key={i}
                  cx={scaleX(x)}
                  cy={margin.top + chartH - 15}
                  r={2.5}
                  fill="#f97316"
                  opacity={0.7}
                />
              ))}

              {/* X axis */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Y axis */}
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* X axis ticks */}
              {Array.from({ length: 7 }, (_, i) => {
                const val = xMin + (xMax - xMin) * i / 6;
                return (
                  <g key={i}>
                    <line
                      x1={scaleX(val)}
                      y1={margin.top + chartH}
                      x2={scaleX(val)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                      strokeWidth={1.5}
                    />
                    <text
                      x={scaleX(val)}
                      y={margin.top + chartH + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Labels */}
              <text
                x={margin.left + chartW / 2}
                y={margin.top + chartH + 45}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                {mode === 'standardize' 
                  ? (animationStep === 2 ? 'Z = (X - μ) / σ' : 'X')
                  : (animationStep === 2 ? 'Y = aZ + b' : 'Z')
                }
              </text>

              <text
                x={margin.left - 40}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 ${margin.left - 40} ${margin.top + chartH / 2})`}
              >
                概率密度
              </text>

              {/* Statistics display */}
              <g transform={`translate(${margin.left + 10}, ${margin.top + 10})`}>
                <rect x={0} y={0} width={160} height={50} fill="white" opacity={0.9} rx={5} />
                <text x={10} y={20} fontSize="11" fill="#374151" fontWeight="bold">
                  N({currentData.mu.toFixed(2)}, {currentData.sigma.toFixed(2)}²)
                </text>
                <text x={10} y={38} fontSize="10" fill="#64748b">
                  样本数: {currentData.samples.length}
                </text>
              </g>
            </svg>
          </div>

          {/* Transformation steps */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {mode === 'standardize' ? (
              <>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 0 ? 'ring-2 ring-orange-500' : ''}`}
                     style={{ backgroundColor: '#fed7aa' }}
                     onClick={() => setAnimationStep(0)}>
                  <div className="text-sm font-medium text-orange-800">原始分布</div>
                  <div className="text-xs text-orange-700 mt-1">
                    X ~ N({mu}, {sigma}²)
                  </div>
                </div>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 1 ? 'ring-2 ring-orange-500' : ''}`}
                     style={{ backgroundColor: '#fdba74' }}
                     onClick={() => setAnimationStep(1)}>
                  <div className="text-sm font-medium text-orange-800">步骤1：平移</div>
                  <div className="text-xs text-orange-700 mt-1">
                    X - μ ~ N(0, {sigma}²)
                  </div>
                </div>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 2 ? 'ring-2 ring-orange-500' : ''}`}
                     style={{ backgroundColor: '#fb923c' }}
                     onClick={() => setAnimationStep(2)}>
                  <div className="text-sm font-medium text-orange-800">步骤2：缩放</div>
                  <div className="text-xs text-orange-700 mt-1">
                    Z ~ N(0, 1)
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 0 ? 'ring-2 ring-amber-500' : ''}`}
                     style={{ backgroundColor: '#fef3c7' }}
                     onClick={() => setAnimationStep(0)}>
                  <div className="text-sm font-medium text-amber-800">标准正态</div>
                  <div className="text-xs text-amber-700 mt-1">
                    Z ~ N(0, 1)
                  </div>
                </div>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 1 ? 'ring-2 ring-amber-500' : ''}`}
                     style={{ backgroundColor: '#fde68a' }}
                     onClick={() => setAnimationStep(1)}>
                  <div className="text-sm font-medium text-amber-800">步骤1：缩放</div>
                  <div className="text-xs text-amber-700 mt-1">
                    aZ ~ N(0, {Math.abs(a)}²)
                  </div>
                </div>
                <div className={`rounded-lg p-3 cursor-pointer transition ${animationStep === 2 ? 'ring-2 ring-amber-500' : ''}`}
                     style={{ backgroundColor: '#fcd34d' }}
                     onClick={() => setAnimationStep(2)}>
                  <div className="text-sm font-medium text-amber-800">步骤2：平移</div>
                  <div className="text-xs text-amber-700 mt-1">
                    Y ~ N({b}, {Math.abs(a)}²)
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>线性变换性质：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>正态性保持：</strong>高斯分布经线性变换 Y = aX + b 后仍是高斯分布</li>
          <li><strong>均值变换：</strong>E(Y) = aE(X) + b = aμ + b</li>
          <li><strong>方差变换：</strong>Var(Y) = a²Var(X) = a²σ²</li>
          <li><strong>标准差变换：</strong>σ_Y = |a|σ_X（注意取绝对值）</li>
          <li><strong>仿射变换：</strong>线性变换相当于线性代数中的仿射变换</li>
        </ul>
      </div>
    </div>
  );
}
