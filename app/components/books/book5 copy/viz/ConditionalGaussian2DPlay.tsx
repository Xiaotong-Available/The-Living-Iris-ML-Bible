'use client';
import { useState } from 'react';

export default function ConditionalGaussian2DPlay() {
  const [muX] = useState(0);
  const [muY] = useState(0);
  const [sigmaX] = useState(1);
  const [sigmaY] = useState(1.5);
  const [rho, setRho] = useState(0.7);
  const [xValue, setXValue] = useState(0);
  const [viewMode, setViewMode] = useState<'contour' | 'projection'>('contour');

  const width = 450, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Conditional expectation E(Y|X=x)
  const conditionalExpectation = (x: number) => {
    return muY + (rho * sigmaY / sigmaX) * (x - muX);
  };

  // Conditional variance var(Y|X=x) - constant!
  const conditionalVariance = sigmaY * sigmaY * (1 - rho * rho);
  const conditionalStd = Math.sqrt(conditionalVariance);

  // Bivariate Gaussian PDF
  const bivariateGaussian = (x: number, y: number) => {
    const dx = x - muX;
    const dy = y - muY;
    const z = (dx * dx) / (sigmaX * sigmaX) 
            - (2 * rho * dx * dy) / (sigmaX * sigmaY)
            + (dy * dy) / (sigmaY * sigmaY);
    const denom = 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho);
    return Math.exp(-z / (2 * (1 - rho * rho))) / denom;
  };

  // Generate contour lines for joint PDF
  const generateContours = () => {
    const contours = [];
    const levels = [0.02, 0.05, 0.1, 0.15];
    
    for (const level of levels) {
      const points = [];
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        // Approximate contour using parametric form
        const t = Math.sqrt(-2 * (1 - rho * rho) * Math.log(level * 2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho)));
        const x = muX + t * sigmaX * Math.cos(angle);
        const y = muY + t * sigmaY * (rho * Math.cos(angle) + Math.sqrt(1 - rho * rho) * Math.sin(angle));
        points.push({ x, y });
      }
      contours.push(points);
    }
    return contours;
  };

  // Generate conditional PDF curves at different x values
  const generateConditionalCurves = () => {
    const xValues = [-2, -1, 0, 1, 2];
    const curves = [];
    
    for (const x of xValues) {
      const points = [];
      const condMean = conditionalExpectation(x);
      const yMin = condMean - 3 * conditionalStd;
      const yMax = condMean + 3 * conditionalStd;
      
      for (let i = 0; i <= 50; i++) {
        const y = yMin + (yMax - yMin) * i / 50;
        // Conditional PDF is N(condMean, conditionalStd)
        const pdf = Math.exp(-((y - condMean) ** 2) / (2 * conditionalVariance)) / 
                    (Math.sqrt(2 * Math.PI) * conditionalStd);
        points.push({ y, pdf });
      }
      curves.push({ x, points, condMean });
    }
    return curves;
  };

  const scale2D = (val: number, range: number = 4) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const contours = generateContours();
  const conditionalCurves = generateConditionalCurves();
  const currentCondMean = conditionalExpectation(xValue);

  // Regression line points
  const regressionLine = [];
  for (let x = -4; x <= 4; x += 0.5) {
    regressionLine.push({ x, y: conditionalExpectation(x) });
  }

  // Slope of regression line
  const slope = (rho * sigmaY) / sigmaX;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搱 鏉′欢鏈熸湜涓庢潯浠舵柟宸細绾挎€у叧绯?
        </h3>
        <p className="text-sm text-slate-500">Conditional Expectation & Variance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙傛暟璁剧疆</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">鐩稿叧绯绘暟 蟻 = {rho.toFixed(2)}</label>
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
              <div>
                <label className="text-xs text-slate-600">缁欏畾 X = {xValue.toFixed(1)}</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={xValue}
                  onChange={(e) => setXValue(parseFloat(e.target.value))}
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
                  checked={viewMode === 'contour'}
                  onChange={() => setViewMode('contour')}
                />
                绛夐珮绾胯鍥?
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={viewMode === 'projection'}
                  onChange={() => setViewMode('projection')}
                />
                鎶曞奖瑙嗗浘
              </label>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>鏉′欢鏈熸湜锛堝叕寮?锛夛細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                E(Y|X={xValue.toFixed(1)}) = {currentCondMean.toFixed(3)}
              </div>
              <div className="mt-2">
                <strong>绾挎€у叧绯伙細</strong><br/>
                鏂滅巼 = 蟻蟽<sub>Y</sub>/蟽<sub>X</sub> = {slope.toFixed(3)}<br/>
                鎴窛 = 渭<sub>Y</sub> - 鏂滅巼路渭<sub>X</sub> = {muY.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-2">
              <div><strong>鏉′欢鏂瑰樊锛堝叕寮?锛夛細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                var(Y|X=x) = {conditionalVariance.toFixed(3)}
              </div>
              <div className="mt-2">
                <strong>鏉′欢鏍囧噯宸細</strong><br/>
                蟽<sub>Y|X</sub> = {conditionalStd.toFixed(3)}<br/>
                <span className="text-green-600">鉁?鏄畾鍊硷紝涓嶉殢X鍙樺寲锛?/span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          {viewMode === 'contour' ? (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                鑱斿悎PDF绛夐珮绾?+ 鏉′欢鏈熸湜绾挎€у叧绯?
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-cond2d" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond2d)" />

                {/* Contour lines */}
                {contours.map((contour, i) => (
                  <path
                    key={i}
                    d={contour.map((p, j) => 
                      `${j === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                    ).join(' ') + ' Z'}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth={1}
                    opacity={0.5}
                  />
                ))}

                {/* Regression line (conditional expectation) */}
                <path
                  d={regressionLine.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={3}
                />

                {/* Vertical line at X = xValue */}
                <line
                  x1={scale2D(xValue)}
                  y1={margin.top}
                  x2={scale2D(xValue)}
                  y2={margin.top + chartH}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                />

                {/* Point at conditional expectation */}
                <circle
                  cx={scale2D(xValue)}
                  cy={scale2D(-currentCondMean)}
                  r={6}
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth={2}
                />

                {/* Parallel lines showing constant variance */}
                <line
                  x1={scale2D(-4)}
                  y1={scale2D(-(conditionalExpectation(-4) + conditionalStd))}
                  x2={scale2D(4)}
                  y2={scale2D(-(conditionalExpectation(4) + conditionalStd))}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.7}
                />
                <line
                  x1={scale2D(-4)}
                  y1={scale2D(-(conditionalExpectation(-4) - conditionalStd))}
                  x2={scale2D(4)}
                  y2={scale2D(-(conditionalExpectation(4) - conditionalStd))}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                  opacity={0.7}
                />

                {/* Axes */}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />

                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold">x</text>
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>y</text>

                {/* Legend */}
                <line x1={margin.left + 10} y1={margin.top + 10} x2={margin.left + 40} y2={margin.top + 10} stroke="#ef4444" strokeWidth={3} />
                <text x={margin.left + 45} y={margin.top + 14} fontSize="11" fill="#ef4444">E(Y|X=x)</text>
                
                <line x1={margin.left + 10} y1={margin.top + 28} x2={margin.left + 40} y2={margin.top + 28} stroke="#10b981" strokeWidth={1} strokeDasharray="3,3" />
                <text x={margin.left + 45} y={margin.top + 32} fontSize="11" fill="#10b981">卤蟽<tspan fontSize="9" dy="2">Y|X</tspan></text>
              </svg>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                涓嶅悓X鍊间笅鐨勬潯浠禤DF f<sub>Y|X</sub>(y|x)
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cond2d)" />

                {/* Draw conditional PDF curves at different x values */}
                {conditionalCurves.map((curve, i) => {
                  const color = curve.x === xValue ? '#ef4444' : '#94a3b8';
                  const strokeWidth = curve.x === xValue ? 3 : 1.5;
                  const maxPdf = Math.max(...curve.points.map(p => p.pdf));
                  
                  return (
                    <g key={i}>
                      <path
                        d={curve.points.map((p, j) => {
                          const yPos = scale2D(-p.y);
                          const xPos = margin.left + (p.pdf / maxPdf) * (chartW / 5);
                          return `${j === 0 ? 'M' : 'L'} ${xPos} ${yPos}`;
                        }).join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        opacity={curve.x === xValue ? 1 : 0.5}
                      />
                      {/* Label */}
                      <text
                        x={margin.left + chartW - 30}
                        y={scale2D(-curve.condMean)}
                        fontSize="10"
                        fill={color}
                        opacity={curve.x === xValue ? 1 : 0.6}
                      >
                        x={curve.x.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* Y axis */}
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>y</text>
                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151">PDF</text>
              </svg>
            </div>
          )}

          {/* Formula cards */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 border-2 border-red-200">
              <div className="text-sm font-medium text-red-800 mb-2">鏉′欢鏈熸湜锛堢嚎鎬э級</div>
              <div className="text-xs text-red-700 font-mono bg-white rounded p-2">
                E(Y|X=x) = 渭<sub>Y</sub> + 蟻(蟽<sub>Y</sub>/蟽<sub>X</sub>)(x-渭<sub>X</sub>)
              </div>
              <div className="text-xs text-red-600 mt-2">
                鈥?闅廥<strong>绾挎€у彉鍖?/strong><br/>
                鈥?鏂滅巼=蟻蟽<sub>Y</sub>/蟽<sub>X</sub><br/>
                鈥?杩囩偣(渭<sub>X</sub>, 渭<sub>Y</sub>)<br/>
                鈥?<strong>杩欐槸鍥炲綊绾匡紒</strong>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-200">
              <div className="text-sm font-medium text-purple-800 mb-2">鏉′欢鏂瑰樊锛堝畾鍊硷級</div>
              <div className="text-xs text-purple-700 font-mono bg-white rounded p-2">
                var(Y|X=x) = 蟽<sub>Y</sub>虏(1-蟻虏)
              </div>
              <div className="text-xs text-purple-600 mt-2">
                鈥?<strong>涓嶉殢X鍙樺寲</strong><br/>
                鈥?鏉′欢鏍囧噯宸槸瀹氬€?br/>
                鈥?绛夐珮绾垮钩琛?br/>
                鈥?鏇茬嚎褰㈢姸鐩稿悓
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鏉′欢鏈熸湜E(Y|X=x)</strong> 鈥?绾㈣壊鐩寸嚎锛岄殢X绾挎€у彉鍖栵紝鏂滅巼涓合佅?sub>Y</sub>/蟽<sub>X</sub>锛岃繖灏辨槸OLS鍥炲綊鐩寸嚎</li>
          <li><strong>鏉′欢鏂瑰樊var(Y|X=x)</strong> 鈥?鏄畾鍊枷?sub>Y</sub>虏(1-蟻虏)锛屼笉闅廥鍙樺寲锛岃繖瑙ｉ噴浜嗕负浠€涔堢瓑楂樼嚎鏄钩琛岀嚎</li>
          <li><strong>鏉′欢PDF鏇茬嚎</strong> 鈥?褰㈢姸瀹屽叏鐩稿悓锛堟爣鍑嗗樊涓嶅彉锛夛紝鍙槸涓績浣嶇疆绉诲姩锛堟湡鏈涘彉鍖栵級</li>
          <li><strong>绾挎€у洖褰掑熀纭€</strong> 鈥?鏉′欢鏈熸湜鐨勭嚎鎬у叧绯讳负鏈€灏忎簩涔樻硶锛圤LS锛夋彁渚涗簡鐞嗚渚濇嵁</li>
          <li><strong>骞宠鍥涜竟褰?/strong> 鈥?缁胯壊铏氱嚎琛ㄧず卤蟽<sub>Y|X</sub>锛屽舰鎴愬钩琛屽洓杈瑰舰锛屽皢鍦ㄧ15绔犲啀娆″嚭鐜?/li>
        </ul>
      </div>
    </div>
  );
}
