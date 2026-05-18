'use client';
import { useState, useMemo } from 'react';

// Bivariate Gaussian PDF
const bivariateGaussianPDF = (
  x: number, 
  y: number, 
  muX: number, 
  muY: number, 
  sigmaX: number, 
  sigmaY: number, 
  rho: number
) => {
  const z1 = Math.pow((x - muX) / sigmaX, 2);
  const z2 = Math.pow((y - muY) / sigmaY, 2);
  const z3 = 2 * rho * ((x - muX) / sigmaX) * ((y - muY) / sigmaY);
  const exponent = -(z1 + z2 - z3) / (2 * (1 - rho * rho));
  const coef = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  return coef * Math.exp(exponent);
};

// Univariate Gaussian PDF
const univariateGaussianPDF = (x: number, mu: number, sigma: number) => {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
};

type ViewMode = '3d' | 'contour' | 'both';

export default function BivariateGaussianPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(2);
  const [rho, setRho] = useState(0.75);
  const [viewMode, setViewMode] = useState<ViewMode>('contour');
  const [showMarginals, setShowMarginals] = useState(true);

  const width = 600, height = 600;
  const margin = { top: 60, right: 60, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Grid range
  const xMin = muX - 4 * sigmaX;
  const xMax = muX + 4 * sigmaX;
  const yMin = muY - 4 * sigmaY;
  const yMax = muY + 4 * sigmaY;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate contour levels
  const contourLevels = useMemo(() => {
    const levels = [];
    const centerPDF = bivariateGaussianPDF(muX, muY, muX, muY, sigmaX, sigmaY, rho);
    
    for (let i = 1; i <= 5; i++) {
      levels.push(centerPDF * Math.exp(-0.5 * i * i));
    }
    return levels.reverse();
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Generate contour paths
  const contours = useMemo(() => {
    const paths = [];
    
    for (const level of contourLevels) {
      const points = [];
      const angleStep = 2 * Math.PI / 100;
      
      for (let angle = 0; angle <= 2 * Math.PI; angle += angleStep) {
        // Parametric form of ellipse
        const t = Math.sqrt(-2 * Math.log(level * 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho)));
        
        const cosTheta = Math.cos(angle);
        const sinTheta = Math.sin(angle);
        
        // Transform to get ellipse
        const det = 1 - rho * rho;
        const a = sigmaX / Math.sqrt(det);
        const b = sigmaY / Math.sqrt(det);
        const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
        
        const xLocal = t * a * cosTheta;
        const yLocal = t * b * sinTheta;
        
        const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
        const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
        
        const x = muX + xRot;
        const y = muY + yRot;
        
        points.push({ x, y });
      }
      
      paths.push(points);
    }
    
    return paths;
  }, [muX, muY, sigmaX, sigmaY, rho, contourLevels]);

  // Generate marginal distributions
  const marginalX = useMemo(() => {
    const points = [];
    const step = (xMax - xMin) / 100;
    for (let x = xMin; x <= xMax; x += step) {
      points.push({ x, y: univariateGaussianPDF(x, muX, sigmaX) });
    }
    return points;
  }, [xMin, xMax, muX, sigmaX]);

  const marginalY = useMemo(() => {
    const points = [];
    const step = (yMax - yMin) / 100;
    for (let y = yMin; y <= yMax; y += step) {
      points.push({ y, x: univariateGaussianPDF(y, muY, sigmaY) });
    }
    return points;
  }, [yMin, yMax, muY, sigmaY]);

  const maxMarginalX = Math.max(...marginalX.map(p => p.y));
  const maxMarginalY = Math.max(...marginalY.map(p => p.x));

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 浜屽厓楂樻柉鍒嗗竷浜や簰寮忓彲瑙嗗寲
        </h3>
        <p className="text-sm text-slate-500">Bivariate Gaussian Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">璐ㄥ績 (渭_X, 渭_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">渭_X</label>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="0.5"
                  value={muX}
                  onChange={(e) => setMuX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">渭_Y</label>
                <input
                  type="range"
                  min="-3"
                  max="3"
                  step="0.5"
                  value={muY}
                  onChange={(e) => setMuY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍囧噯宸?(蟽_X, 蟽_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">蟽_X</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">蟽_Y</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
            <div>
              <input
                type="range"
                min="-0.95"
                max="0.95"
                step="0.05"
                value={rho}
                onChange={(e) => setRho(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center font-mono">{rho.toFixed(2)}</div>
              <div className="text-xs text-center text-slate-500 mt-1">
                {rho > 0.7 ? '寮烘鐩稿叧' : rho > 0.3 ? '涓瓑姝ｇ浉鍏? : rho > -0.3 ? '寮辩浉鍏?鐙珛' : rho > -0.7 ? '涓瓑璐熺浉鍏? : '寮鸿礋鐩稿叧'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">鏄剧ず杈圭紭鍒嗗竷</span>
              </label>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">褰撳墠鍙傛暟</div>
            <div className="text-xs text-purple-700 space-y-1 font-mono">
              <div>N([{muX}, {muY}], 危)</div>
              <div className="text-[10px] mt-2">
                危 = [{sigmaX.toFixed(2)}虏, {(rho * sigmaX * sigmaY).toFixed(2)}]<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;[{(rho * sigmaX * sigmaY).toFixed(2)}, {sigmaY.toFixed(2)}虏]
              </div>
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              绛夐珮绾垮浘涓庤竟缂樺垎甯?
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-bivariate" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="contour-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Main plot area */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-bivariate)" />

              {/* Contour ellipses */}
              {contours.map((contour, i) => (
                <path
                  key={i}
                  d={contour.map((p, j) => 
                    `${j === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ') + ' Z'}
                  fill="none"
                  stroke={`hsl(${280 - i * 20}, 70%, ${60 - i * 5}%)`}
                  strokeWidth={2}
                />
              ))}

              {/* Center point */}
              <circle
                cx={scaleX(muX)}
                cy={scaleY(muY)}
                r={5}
                fill="#dc2626"
              />
              <text
                x={scaleX(muX) + 10}
                y={scaleY(muY) - 10}
                fontSize="11"
                fill="#dc2626"
                fontWeight="bold"
              >
                (渭_X, 渭_Y)
              </text>

              {/* Axes */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Axis ticks and labels */}
              {Array.from({ length: 5 }, (_, i) => {
                const xVal = xMin + (xMax - xMin) * i / 4;
                const yVal = yMin + (yMax - yMin) * i / 4;
                return (
                  <g key={i}>
                    <line
                      x1={scaleX(xVal)}
                      y1={margin.top + chartH}
                      x2={scaleX(xVal)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                    />
                    <text
                      x={scaleX(xVal)}
                      y={margin.top + chartH + 18}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {xVal.toFixed(1)}
                    </text>
                    <line
                      x1={margin.left - 5}
                      y1={scaleY(yVal)}
                      x2={margin.left}
                      y2={scaleY(yVal)}
                      stroke="#374151"
                    />
                    <text
                      x={margin.left - 10}
                      y={scaleY(yVal)}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                      alignmentBaseline="middle"
                    >
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text
                x={margin.left + chartW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                X
              </text>
              <text
                x={15}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 15 ${margin.top + chartH / 2})`}
              >
                Y
              </text>

              {/* Marginal distributions */}
              {showMarginals && (
                <>
                  {/* Marginal X on top */}
                  <path
                    d={marginalX.map((p, i) => {
                      const y = margin.top - 10 - (p.y / maxMarginalX) * 40;
                      return `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />

                  {/* Marginal Y on right */}
                  <path
                    d={marginalY.map((p, i) => {
                      const x = margin.left + chartW + 10 + (p.x / maxMarginalY) * 40;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${scaleY(p.y)}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </>
              )}
            </svg>
          </div>

          {/* Parameter effects */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-2">璐ㄥ績 (渭)</div>
              <div className="text-xs text-blue-600">
                鍐冲畾妞渾涓績浣嶇疆锛屼笉褰卞搷褰㈢姸
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-sm font-medium text-green-700 mb-2">鏍囧噯宸?(蟽)</div>
              <div className="text-xs text-green-600">
                鍐冲畾妞渾鍦╔鍜孻鏂瑰悜鐨勫欢灞曠▼搴?
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-2">鐩稿叧绯绘暟 (蟻)</div>
              <div className="text-xs text-purple-600">
                鍐冲畾妞渾鐨勫€炬枩绋嬪害鍜屾墎骞崇▼搴?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>浜屽厓楂樻柉鍒嗗竷鐗规€э細</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>绛夐珮绾垮舰鐘讹細</strong>涓€绯诲垪鍚屽績鏃嬭浆妞渾</li>
          <li><strong>杈圭紭鍒嗗竷锛?/strong>X 鍜?Y 鐨勮竟缂樺垎甯冮兘鏄竴鍏冮珮鏂垎甯?/li>
          <li><strong>妞渾鍒嗗竷锛?/strong>浜屽厓楂樻柉鍒嗗竷琚О涓烘き鍦嗗垎甯?(Elliptical Distribution)</li>
          <li><strong>鍙傛暟闄愬埗锛?/strong>蟻 鈭?(-1, 1)锛屼笉鑳界瓑浜?卤1锛堝惁鍒欏垎姣嶄负0锛?/li>
          <li><strong>鐙珛鎬э細</strong>褰?蟻 = 0 鏃讹紝X 鍜?Y 鐙珛锛屾き鍦嗗彉涓哄渾褰紙蟽_X = 蟽_Y锛夋垨杞村榻愭き鍦?/li>
        </ul>
      </div>
    </div>
  );
}
