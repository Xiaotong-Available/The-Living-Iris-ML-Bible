'use client';
import { useState, useMemo } from 'react';

// 楂樻柉鍒嗗竷PDF
const gaussianPDF = (x: number, mu: number, sigma: number) => {
  const coeff = 1 / (sigma * Math.sqrt(2 * Math.PI));
  const exponent = -0.5 * Math.pow((x - mu) / sigma, 2);
  return coeff * Math.exp(exponent);
};

// 楂樻柉鍒嗗竷CDF锛堜娇鐢ㄨ宸嚱鏁拌繎浼硷級
const gaussianCDF = (x: number, mu: number, sigma: number) => {
  const z = (x - mu) / (sigma * Math.sqrt(2));
  const erf = (x: number) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  };
  return 0.5 * (1 + erf(z));
};

// PPF锛圕DF鐨勯€嗗嚱鏁帮級浣跨敤浜屽垎鏌ユ壘杩戜技
const gaussianPPF = (p: number, mu: number, sigma: number) => {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  
  let low = mu - 10 * sigma;
  let high = mu + 10 * sigma;
  let mid = mu;
  
  for (let i = 0; i < 50; i++) {
    mid = (low + high) / 2;
    const cdfMid = gaussianCDF(mid, mu, sigma);
    if (Math.abs(cdfMid - p) < 0.0001) break;
    if (cdfMid < p) low = mid;
    else high = mid;
  }
  return mid;
};

export default function GaussianCDFPPFPlay() {
  const [mode, setMode] = useState<'pdf-cdf' | 'cdf-ppf'>('pdf-cdf');
  const [selectedX, setSelectedX] = useState(0);
  const [selectedP, setSelectedP] = useState(0.5);
  const [showArea, setShowArea] = useState(true);

  const mu = 0, sigma = 1; // 鏍囧噯姝ｆ€佸垎甯?
  const width = 700, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -4, xMax = 4;
  const yMin = 0, yMax = 1.1;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // PDF鏇茬嚎鐐?
  const pdfPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.05) {
      points.push({ x, y: gaussianPDF(x, mu, sigma) });
    }
    return points;
  }, []);

  // CDF鏇茬嚎鐐?
  const cdfPoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.05) {
      points.push({ x, y: gaussianCDF(x, mu, sigma) });
    }
    return points;
  }, []);

  // PPF鏇茬嚎鐐癸紙p涓烘í杞达級
  const ppfPoints = useMemo(() => {
    const points: { p: number; x: number }[] = [];
    for (let p = 0.01; p <= 0.99; p += 0.01) {
      points.push({ p, x: gaussianPPF(p, mu, sigma) });
    }
    return points;
  }, []);

  const cdfValue = gaussianCDF(selectedX, mu, sigma);
  const ppfValue = gaussianPPF(selectedP, mu, sigma);

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搱 绱Н姒傜巼瀵嗗害 CDF 涓庣櫨鍒嗙偣鍑芥暟 PPF
        </h3>
        <p className="text-sm text-slate-500">鐞嗚В姒傜巼瀵嗗害銆佺疮绉鐜囦笌閫嗗嚱鏁?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず妯″紡</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={mode === 'pdf-cdf'}
                  onChange={() => setMode('pdf-cdf')}
                  className="w-4 h-4 accent-blue-500"
                />
                <span className="text-sm">PDF vs CDF</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={mode === 'cdf-ppf'}
                  onChange={() => setMode('cdf-ppf')}
                  className="w-4 h-4 accent-green-500"
                />
                <span className="text-sm">CDF vs PPF</span>
              </label>
            </div>
          </div>

          {mode === 'pdf-cdf' && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">閫夋嫨 x 鍊?/h4>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step="0.1"
                  value={selectedX}
                  onChange={(e) => setSelectedX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-center text-sm font-mono text-blue-600 mt-2">
                  x = {selectedX.toFixed(1)}
                </div>
              </div>

              <div className="bg-blue-100 rounded-lg p-4">
                <div className="text-sm font-medium text-blue-800 mb-2">璁＄畻缁撴灉</div>
                <div className="text-xs text-blue-700 space-y-2">
                  <div>
                    <strong>PDF:</strong> f(x) = {gaussianPDF(selectedX, mu, sigma).toFixed(3)}
                    <div className="text-xs text-blue-500 mt-1">(姒傜巼瀵嗗害鍊?</div>
                  </div>
                  <div className="mt-2">
                    <strong>CDF:</strong> F(x) = {cdfValue.toFixed(3)}
                    <div className="text-xs text-blue-500 mt-1">(绱Н姒傜巼)</div>
                  </div>
                  <div className="text-xs text-blue-600 mt-2 bg-blue-50 rounded p-2">
                    P(X 鈮?{selectedX.toFixed(1)}) = {(cdfValue * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer bg-white rounded-lg p-3 shadow-sm">
                <input
                  type="checkbox"
                  checked={showArea}
                  onChange={(e) => setShowArea(e.target.checked)}
                  className="w-4 h-4 accent-blue-500"
                />
                <span className="text-sm">鏄剧ず绉垎鍖哄煙</span>
              </label>
            </>
          )}

          {mode === 'cdf-ppf' && (
            <>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-bold text-slate-700 mb-3">閫夋嫨姒傜巼 p</h4>
                <input
                  type="range"
                  min="0.01"
                  max="0.99"
                  step="0.01"
                  value={selectedP}
                  onChange={(e) => setSelectedP(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-center text-sm font-mono text-green-600 mt-2">
                  p = {selectedP.toFixed(2)} ({(selectedP * 100).toFixed(0)}%)
                </div>
              </div>

              <div className="bg-green-100 rounded-lg p-4">
                <div className="text-sm font-medium text-green-800 mb-2">PPF 璁＄畻</div>
                <div className="text-xs text-green-700 space-y-2">
                  <div>
                    <strong>CDF:</strong> F(x) = p
                  </div>
                  <div className="mt-2">
                    <strong>PPF:</strong> F鈦宦?p) = x
                  </div>
                  <div className="text-sm text-green-600 mt-2 bg-green-50 rounded p-2 font-mono">
                    x = {ppfValue.toFixed(3)}
                  </div>
                  <div className="text-xs text-green-500 mt-2">
                    鍗筹細{(selectedP * 100).toFixed(0)}% 鐨勬暟鎹?鈮?{ppfValue.toFixed(3)}
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="bg-slate-100 rounded-lg p-4">
            <div className="text-xs text-slate-600">
              <strong>鏍囧噯姝ｆ€佸垎甯?/strong><br/>
              渭 = 0, 蟽 = 1<br/>
              璁颁綔 N(0, 1)
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {mode === 'pdf-cdf' ? 'PDF锛堣摑鑹诧級涓?CDF锛堢豢鑹诧級' : 'CDF锛堝乏锛変笌 PPF锛堝彸锛?}
            </div>

            {mode === 'pdf-cdf' ? (
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-cdf" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                  <linearGradient id="area-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cdf)" />

                {/* 绉垎鍖哄煙锛圥DF涓嬫柟浠?鈭炲埌x鐨勯潰绉級 */}
                {showArea && (
                  <path
                    d={`M ${scaleX(xMin)} ${scaleY(0)} ` +
                      pdfPoints
                        .filter(p => p.x <= selectedX)
                        .map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`)
                        .join(' ') +
                      ` L ${scaleX(selectedX)} ${scaleY(0)} Z`}
                    fill="url(#area-fill)"
                  />
                )}

                {/* PDF鏇茬嚎 */}
                <path
                  d={pdfPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />

                {/* CDF鏇茬嚎 */}
                <path
                  d={cdfPoints.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={3}
                />

                {/* 閫変腑鐐规爣璁?*/}
                <line
                  x1={scaleX(selectedX)}
                  y1={margin.top}
                  x2={scaleX(selectedX)}
                  y2={margin.top + chartH}
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="4,4"
                />

                {/* PDF鐐?*/}
                <circle
                  cx={scaleX(selectedX)}
                  cy={scaleY(gaussianPDF(selectedX, mu, sigma))}
                  r={5}
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth={2}
                />

                {/* CDF鐐?*/}
                <circle
                  cx={scaleX(selectedX)}
                  cy={scaleY(cdfValue)}
                  r={5}
                  fill="#10b981"
                  stroke="white"
                  strokeWidth={2}
                />

                {/* 鍧愭爣杞?*/}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH}
                  stroke="#374151" strokeWidth={2} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH}
                  stroke="#374151" strokeWidth={2} />

                {/* X杞村埢搴?*/}
                {[-4, -2, 0, 2, 4].map(v => (
                  <g key={`x${v}`}>
                    <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5}
                      stroke="#374151" />
                    <text x={scaleX(v)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="11" fill="#64748b">
                      {v}
                    </text>
                  </g>
                ))}

                {/* Y杞村埢搴?*/}
                {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(v => (
                  <g key={`y${v}`}>
                    <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#374151" />
                    <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                      {v.toFixed(1)}
                    </text>
                  </g>
                ))}

                {/* 杞存爣绛?*/}
                <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                  x
                </text>
                <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151"
                  transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                  f(x) / F(x)
                </text>

                {/* 鍥句緥 */}
                <g transform={`translate(${margin.left + 20}, ${margin.top + 20})`}>
                  <rect x={0} y={0} width={140} height={60} fill="white" opacity={0.9} rx={4} stroke="#e2e8f0" />
                  <line x1={10} y1={20} x2={40} y2={20} stroke="#3b82f6" strokeWidth={3} />
                  <text x={50} y={24} fontSize="12" fill="#374151">PDF f(x)</text>
                  <line x1={10} y1={40} x2={40} y2={40} stroke="#10b981" strokeWidth={3} />
                  <text x={50} y={44} fontSize="12" fill="#374151">CDF F(x)</text>
                </g>
              </svg>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {/* CDF鍥?*/}
                <svg viewBox={`0 0 ${width/2} ${height}`} className="w-full">
                  <defs>
                    <pattern id="grid-cdf2" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect x={margin.left/2} y={margin.top} width={width/2 - margin.left/2 - margin.right/2} height={chartH} fill="url(#grid-cdf2)" />
                  
                  {/* CDF鏇茬嚎 */}
                  <path
                    d={cdfPoints.map((p, i) => {
                      const sx = margin.left/2 + ((p.x - xMin) / (xMax - xMin)) * (width/2 - margin.left/2 - margin.right/2);
                      const sy = scaleY(p.y);
                      return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2}
                  />

                  {/* 閫変腑鐐?*/}
                  <circle
                    cx={margin.left/2 + ((ppfValue - xMin) / (xMax - xMin)) * (width/2 - margin.left/2 - margin.right/2)}
                    cy={scaleY(selectedP)}
                    r={4}
                    fill="#ef4444"
                  />

                  <text x={width/4} y={30} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#10b981">
                    CDF: x 鈫?p
                  </text>
                </svg>

                {/* PPF鍥?*/}
                <svg viewBox={`0 0 ${width/2} ${height}`} className="w-full">
                  <rect x={margin.left/2} y={margin.top} width={width/2 - margin.left/2 - margin.right/2} height={chartH} fill="url(#grid-cdf2)" />
                  
                  {/* PPF鏇茬嚎 */}
                  <path
                    d={ppfPoints.map((p, i) => {
                      const sx = margin.left/2 + p.p * (width/2 - margin.left/2 - margin.right/2);
                      const sy = margin.top + chartH - ((p.x - xMin) / (xMax - xMin)) * chartH;
                      return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                  />

                  {/* 閫変腑鐐?*/}
                  <circle
                    cx={margin.left/2 + selectedP * (width/2 - margin.left/2 - margin.right/2)}
                    cy={margin.top + chartH - ((ppfValue - xMin) / (xMax - xMin)) * chartH}
                    r={4}
                    fill="#ef4444"
                  />

                  <text x={width/4} y={30} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#8b5cf6">
                    PPF: p 鈫?x
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* 璇存槑 */}
          {mode === 'pdf-cdf' ? (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-sm font-medium text-blue-700 mb-1">鈹?PDF</div>
                <div className="text-xs text-blue-600">
                  姒傜巼瀵嗗害鍑芥暟<br/>
                  y 杞达細瀵嗗害鍊硷紙涓嶆槸姒傜巼锛?
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-sm font-medium text-green-700 mb-1">鈹?CDF</div>
                <div className="text-xs text-green-600">
                  绱Н鍒嗗竷鍑芥暟<br/>
                  y 杞达細姒傜巼鍊?P(X 鈮?x)
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-sm font-medium text-green-700 mb-1">CDF 姝ｅ悜</div>
                <div className="text-xs text-green-600">
                  缁欏畾 x锛屾眰姒傜巼 p<br/>
                  F(x) = p
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <div className="text-sm font-medium text-purple-700 mb-1">PPF 閫嗗悜</div>
                <div className="text-xs text-purple-600">
                  缁欏畾姒傜巼 p锛屾眰 x<br/>
                  F鈦宦?p) = x
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭鐞嗚В锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>PDF绉垎 = CDF锛?/strong>PDF 浠?-鈭?鍒?x 鐨勭Н鍒嗛潰绉氨鏄?CDF 鍦?x 澶勭殑楂樺害</li>
          <li><strong>CDF 鑼冨洿锛?/strong>浠?-鈭?鍒?+鈭烇紝CDF 鍗曡皟閫掑锛屽€煎煙涓?(0, 1)</li>
          <li><strong>PPF = CDF鈦宦癸細</strong>PPF 鏄?CDF 鐨勯€嗗嚱鏁帮紝鐢ㄤ簬鏌ユ壘鍒嗕綅鏁?/li>
          <li><strong>瀹為檯搴旂敤锛?/strong>PPF 鍙互鍥炵瓟"澶氬皯鏁版嵁鍦ㄦ煇涓櫨鍒嗕綅浠ヤ笅"鐨勯棶棰?/li>
        </ul>
      </div>
    </div>
  );
}
