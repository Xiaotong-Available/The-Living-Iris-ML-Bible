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
        // N(渭, 危) - rotated ellipse centered at origin for simplicity
        const xLocal = sigma1 * Math.cos(angle);
        const yLocal = sigma2 * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (step === 'translate') {
        // N(0, 危) - same as original since we center at origin
        const xLocal = sigma1 * Math.cos(angle);
        const yLocal = sigma2 * Math.sin(angle);
        x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
        y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      } else if (step === 'rotate') {
        // N(0, 螞) - aligned ellipse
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
            {step === 'scale' ? 'z鈧? : step === 'rotate' ? 'y鈧? : 'x鈧?}
          </text>
          <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="10" fill="#374151" transform={`rotate(-90 15 ${margin.top + chartH / 2})`}>
            {step === 'scale' ? 'z鈧? : step === 'rotate' ? 'y鈧? : 'x鈧?}
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          鈿欙笍 骞崇Щ 鈫?鏃嬭浆 鈫?缂╂斁锛氭暟鎹櫧鍖栧彉鎹?
        </h3>
        <p className="text-sm text-slate-500">Translate 鈫?Rotate 鈫?Scale: Data Whitening Transformation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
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
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず妯″紡</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={!showAllSteps}
                  onChange={() => setShowAllSteps(false)}
                />
                鍗曟鏄剧ず
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={showAllSteps}
                  onChange={() => setShowAllSteps(true)}
                />
                鍥涙骞舵帓
              </label>
            </div>
          </div>

          {!showAllSteps && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">閫夋嫨姝ラ</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentStep('original')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'original'
                      ? 'bg-indigo-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  鍘熷 N(渭, 危)
                </button>
                <button
                  onClick={() => setCurrentStep('translate')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'translate'
                      ? 'bg-blue-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  骞崇Щ N(0, 危)
                </button>
                <button
                  onClick={() => setCurrentStep('rotate')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'rotate'
                      ? 'bg-purple-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  鏃嬭浆 N(0, 螞)
                </button>
                <button
                  onClick={() => setCurrentStep('scale')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    currentStep === 'scale'
                      ? 'bg-green-500 text-white font-semibold' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  缂╂斁 N(0, I)
                </button>
              </div>
            </div>
          )}

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-1">
              <div><strong>鐗瑰緛鍊硷細</strong></div>
              <div>位鈧?= {lambda1.toFixed(3)}</div>
              <div>位鈧?= {lambda2.toFixed(3)}</div>
              <div className="mt-2"><strong>缂╂斁鍥犲瓙锛?/strong></div>
              <div>1/鈭毼烩倎 = {(1/Math.sqrt(lambda1)).toFixed(3)}</div>
              <div>1/鈭毼烩倐 = {(1/Math.sqrt(lambda2)).toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showAllSteps ? (
            <div className="grid grid-cols-2 gap-4">
              {renderChart('original', '(a) N(渭, 危)\n鍘熷鏃嬭浆妞渾')}
              {renderChart('translate', '(b) N(0, 危)\n骞崇Щ锛歺-渭')}
              {renderChart('rotate', '(c) N(0, 螞)\n鏃嬭浆锛歏岬€(x-渭)')}
              {renderChart('scale', '(d) N(0, I)\n缂╂斁锛毼沕(-1/2)V岬€(x-渭)')}
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              {currentStep === 'original' && renderChart('original', '(a) N(渭, 危) - 鍘熷鏃嬭浆妞渾')}
              {currentStep === 'translate' && renderChart('translate', '(b) N(0, 危) - 骞崇Щ鍒板師鐐?)}
              {currentStep === 'rotate' && renderChart('rotate', '(c) N(0, 螞) - 鏃嬭浆瀵归綈鍧愭爣杞?)}
              {currentStep === 'scale' && renderChart('scale', '(d) N(0, I) - 缂╂斁鍒板崟浣嶅渾')}
            </div>
          )}

          {/* Transformation formulas */}
          <div className="mt-6 bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm font-medium text-slate-700 mb-3">瀹屾暣鍙樻崲鍏紡</div>
            <div className="space-y-3">
              <div className="bg-indigo-50 rounded p-3 text-xs">
                <strong className="text-indigo-700">姝ラ1: 骞崇Щ锛堝幓鍧囧€硷級</strong>
                <div className="font-mono mt-1">x_c = x - 渭</div>
                <div className="text-indigo-600 mt-1">鈥?涓績鍖栧鐞嗭紝鍧囧€煎彉涓?</div>
              </div>
              
              <div className="bg-blue-50 rounded p-3 text-xs">
                <strong className="text-blue-700">姝ラ2: 鏃嬭浆锛堝榻愪富杞达級</strong>
                <div className="font-mono mt-1">y = V岬€(x - 渭)</div>
                <div className="text-blue-600 mt-1">鈥?V鐨勫垪鏄壒寰佸悜閲弙鈧? v鈧?/div>
              </div>
              
              <div className="bg-purple-50 rounded p-3 text-xs">
                <strong className="text-purple-700">姝ラ3: 缂╂斁锛堟爣鍑嗗寲锛?/strong>
                <div className="font-mono mt-1">z = 螞^(-1/2)V岬€(x - 渭)</div>
                <div className="text-purple-600 mt-1">鈥?螞^(-1/2) = diag(1/鈭毼烩倎, 1/鈭毼烩倐)</div>
              </div>
              
              <div className="bg-green-50 rounded p-3 text-xs">
                <strong className="text-green-700">鏈€缁堢粨鏋滐細</strong>
                <div className="font-mono mt-1">z ~ N(0, I)</div>
                <div className="text-green-600 mt-1">
                  鈥?鍚勫垎閲忕嫭绔嬪悓鍒嗗竷锛圛ID锛?br/>
                  鈥?鍗忔柟宸煩闃典负鍗曚綅鐭╅樀<br/>
                  鈥?杩欏氨鏄?strong>鏁版嵁鐧藉寲</strong>锛?
                </div>
              </div>
            </div>
          </div>

          {/* Inverse transformation */}
          <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-2 border-amber-300">
            <div className="text-sm font-medium text-amber-800 mb-2">閫嗗彉鎹細鐢熸垚闅忔満鏁?/div>
            <div className="text-xs text-amber-700 space-y-2">
              <div className="font-mono bg-white rounded p-2">
                x = V螞^(1/2)z + 渭
              </div>
              <div>
                浠庢爣鍑嗘鎬侀殢鏈烘暟<strong>z ~ N(0, I)</strong>鐢熸垚<strong>x ~ N(渭, 危)</strong>锛?br/>
                1. <strong>缂╂斁</strong>锛毼沕(1/2)z锛堟媺浼稿悇鏂瑰悜锛?br/>
                2. <strong>鏃嬭浆</strong>锛歏螞^(1/2)z锛堣皟鏁磋搴︼級<br/>
                3. <strong>骞崇Щ</strong>锛歏螞^(1/2)z + 渭锛堢Щ鍔ㄤ腑蹇冿級
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鏁版嵁鐧藉寲锛圵hitening锛?/strong> 鈥?z鐨勫崗鏂瑰樊鐭╅樀涓哄崟浣嶇煩闃礗锛屽悇缁村害鐙珛鍚屽垎甯?/li>
          <li><strong>瀹屾暣鍙樻崲</strong> 鈥?z = 螞^(-1/2)V岬€(x-渭) 灏嗕换鎰忔き鍦嗗彉涓哄崟浣嶅渾</li>
          <li><strong>閫嗗彉鎹?/strong> 鈥?x = V螞^(1/2)z + 渭 鍙敤浜庣敓鎴愰珮鏂殢鏈烘暟</li>
          <li><strong>鍗忔柟宸彉鍖?/strong> 鈥?危 鈫?螞 鈫?I锛堜粠涓€鑸埌瀵硅鍒板崟浣嶏級</li>
          <li><strong>鍑犱綍鎰忎箟</strong> 鈥?鏃嬭浆妞渾 鈫?姝ｆき鍦?鈫?鍗曚綅鍦?/li>
          <li><strong>搴旂敤</strong> 鈥?鏈哄櫒瀛︿範棰勫鐞嗐€丳CA鐧藉寲銆乑CA鐧藉寲</li>
        </ul>
      </div>
    </div>
  );
}
