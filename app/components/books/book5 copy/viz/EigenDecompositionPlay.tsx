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
        // N(渭, 危) - rotated ellipse
        const a = sigma1;
        const b = sigma2;
        const xLocal = a * Math.cos(angle);
        const yLocal = b * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (stepType === 'translate') {
        // N(0, 危) - translated to origin
        const a = sigma1;
        const b = sigma2;
        const xLocal = a * Math.cos(angle);
        const yLocal = b * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(angle);
      } else if (stepType === 'rotate') {
        // N(0, 螞) - rotated to align with axes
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
          馃攧 瑙ｅ墫澶氬厓楂樻柉鍒嗗竷锛氬钩绉?鈫?鏃嬭浆 鈫?缂╂斁
        </h3>
        <p className="text-sm text-slate-500">Decomposing Multivariate Gaussian: Translate 鈫?Rotate 鈫?Scale</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙樻崲姝ラ</h4>
            <div className="space-y-2">
              <button
                onClick={() => setStep('original')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'original'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (a) N(渭, 危)
              </button>
              <button
                onClick={() => setStep('translate')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'translate'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (b) N(0, 危) - 骞崇Щ
              </button>
              <button
                onClick={() => setStep('rotate')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'rotate'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (c) N(0, 螞) - 鏃嬭浆
              </button>
              <button
                onClick={() => setStep('scale')}
                className={`w-full px-3 py-2 rounded text-sm ${
                  step === 'scale'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                (d) N(0, I) - 缂╂斁
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍗忔柟宸弬鏁?/h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">蟽鈧?= {sigma1.toFixed(1)}</label>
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
                <label className="text-xs text-slate-600">蟽鈧?= {sigma2.toFixed(1)}</label>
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
                <label className="text-xs text-slate-600">蟻 = {rho.toFixed(2)}</label>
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
              鏄剧ず涓昏酱
            </label>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-1">
              <div><strong>褰撳墠姝ラ锛?/strong></div>
              {step === 'original' && <div>鍘熷鏃嬭浆妞渾</div>}
              {step === 'translate' && <div>骞崇Щ鍒板師鐐癸紙鍘诲潎鍊硷級</div>}
              {step === 'rotate' && <div>鏃嬭浆鍒拌酱瀵归綈</div>}
              {step === 'scale' && <div>缂╂斁鍒板崟浣嶅渾</div>}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {step === 'original' && 'N(渭, 危) - 鍘熷鏃嬭浆妞渾'}
              {step === 'translate' && 'N(0, 危) - 骞崇Щ鍒板師鐐?}
              {step === 'rotate' && 'N(0, 螞) - 鏃嬭浆瀵归綈鍧愭爣杞?}
              {step === 'scale' && 'N(0, I) - 缂╂斁鍒板崟浣嶅渾'}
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
                  <text x={scale2D(Math.sqrt(lambda1) * v1[0]) + 10} y={scale2D(-Math.sqrt(lambda1) * v1[1])} fontSize="10" fill="#ef4444" fontWeight="bold">v鈧?/text>
                  <text x={scale2D(Math.sqrt(lambda2) * v2[0]) + 10} y={scale2D(-Math.sqrt(lambda2) * v2[1])} fontSize="10" fill="#ef4444" fontWeight="bold">v鈧?/text>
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
                  <text x={scale2D(Math.sqrt(lambda1)) + 10} y={scale2D(0)} fontSize="10" fill="#ef4444" fontWeight="bold">鈭毼烩倎</text>
                  <text x={scale2D(0) + 10} y={scale2D(-Math.sqrt(lambda2))} fontSize="10" fill="#ef4444" fontWeight="bold">鈭毼烩倐</text>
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
              
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">x鈧?/text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>x鈧?/text>
            </svg>
          </div>

          {/* Eigenvalue info */}
          <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm font-medium text-purple-800 mb-2">鐗瑰緛鍊煎垎瑙ｇ粨鏋?/div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-xs text-purple-700 bg-white rounded p-3 space-y-1">
                <div><strong>鐗瑰緛鍊硷細</strong></div>
                <div>位鈧?= {lambda1.toFixed(3)} (鏈€澶?</div>
                <div>位鈧?= {lambda2.toFixed(3)} (鏈€灏?</div>
                <div className="text-purple-600 mt-2">
                  <strong>涓昏酱闀垮害锛?/strong><br/>
                  闀胯酱 = 鈭毼烩倎 = {Math.sqrt(lambda1).toFixed(2)}<br/>
                  鐭酱 = 鈭毼烩倐 = {Math.sqrt(lambda2).toFixed(2)}
                </div>
              </div>
              <div className="text-xs text-purple-700 bg-white rounded p-3 space-y-1">
                <div><strong>鏃嬭浆瑙掑害锛?/strong></div>
                <div>胃 = {(theta * 180 / Math.PI).toFixed(1)}掳</div>
                <div className="text-purple-600 mt-2">
                  <strong>鐗瑰緛鍊煎叧绯伙細</strong><br/>
                  位鈧?+ 位鈧?= {(lambda1 + lambda2).toFixed(2)}<br/>
                  蟽鈧伮?+ 蟽鈧偮?= {(sigma1 * sigma1 + sigma2 * sigma2).toFixed(2)}<br/>
                  <span className="text-green-600">鉁?杩圭浉绛?/span>
                </div>
              </div>
            </div>
          </div>

          {/* Transformation formulas */}
          <div className="mt-4 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-2">鍙樻崲鍏紡</div>
            <div className="text-xs text-slate-600 font-mono bg-slate-50 rounded p-3 space-y-2">
              {step === 'original' && (
                <>
                  <div><strong>鍘熷鍒嗗竷锛?/strong></div>
                  <div><strong>x</strong> ~ N(渭, 危)</div>
                  <div>危 = V螞V岬€ (鐗瑰緛鍊煎垎瑙?</div>
                </>
              )}
              {step === 'translate' && (
                <>
                  <div><strong>骞崇Щ锛堝幓鍧囧€硷級锛?/strong></div>
                  <div><strong>x</strong>_c = <strong>x</strong> - 渭</div>
                  <div><strong>x</strong>_c ~ N(0, 危)</div>
                </>
              )}
              {step === 'rotate' && (
                <>
                  <div><strong>鏃嬭浆锛堝榻愬潗鏍囪酱锛夛細</strong></div>
                  <div><strong>y</strong> = V岬€(<strong>x</strong> - 渭)</div>
                  <div><strong>y</strong> ~ N(0, 螞)</div>
                  <div>螞 = diag(位鈧? 位鈧?</div>
                </>
              )}
              {step === 'scale' && (
                <>
                  <div><strong>缂╂斁锛堟爣鍑嗗寲锛夛細</strong></div>
                  <div><strong>z</strong> = 螞^(-1/2)V岬€(<strong>x</strong> - 渭)</div>
                  <div><strong>z</strong> ~ N(0, I)</div>
                  <div>I = 鍗曚綅鐭╅樀锛堢嫭绔嬪悓鍒嗗竷锛?/div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>骞崇Щ (x-渭)</strong> 鈥?鍘诲潎鍊硷紝灏嗕腑蹇冪Щ鍒板師鐐癸紝涓嶆敼鍙樺舰鐘?/li>
          <li><strong>鏃嬭浆 (V岬€)</strong> 鈥?瀵归綈鍧愭爣杞达紝灏嗘棆杞き鍦嗗彉涓烘妞渾</li>
          <li><strong>缂╂斁 (螞^(-1/2))</strong> 鈥?鏍囧噯鍖栵紝灏嗘き鍦嗗彉涓哄崟浣嶅渾锛屽疄鐜癐ID</li>
          <li><strong>鐗瑰緛鍊嘉?/strong> 鈥?鍐冲畾涓昏酱闀垮害锛氶暱杞?鈭毼烩倎锛岀煭杞?鈭毼烩倐</li>
          <li><strong>鐗瑰緛鍚戦噺v</strong> 鈥?鍐冲畾涓昏酱鏂瑰悜锛屾槸PCA鐨勭涓€銆佺浜屼富鎴愬垎</li>
          <li><strong>閫嗗彉鎹?/strong> 鈥?<strong>x</strong> = V螞^(1/2)<strong>z</strong> + 渭锛氱缉鏀锯啋鏃嬭浆鈫掑钩绉伙紝浠嶯(0,I)鐢熸垚N(渭,危)</li>
        </ul>
      </div>
    </div>
  );
}
