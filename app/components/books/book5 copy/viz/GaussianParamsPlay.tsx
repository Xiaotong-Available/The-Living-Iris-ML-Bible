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
  // erf杩戜技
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

export default function GaussianParamsPlay() {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [showMode, setShowMode] = useState<'pdf' | 'cdf'>('pdf');
  const [showAnnotations, setShowAnnotations] = useState(true);

  const width = 700, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -6, xMax = 6;
  const yMin = 0, yMax = showMode === 'pdf' ? 0.6 : 1.1;
  
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // 鐢熸垚鏇茬嚎鐐?
  const curvePoints = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.05) {
      const y = showMode === 'pdf' 
        ? gaussianPDF(x, mu, sigma)
        : gaussianCDF(x, mu, sigma);
      points.push({ x, y });
    }
    return points;
  }, [mu, sigma, showMode]);

  // 璁＄畻鍏抽敭鐐?
  const maxPDF = gaussianPDF(mu, mu, sigma);
  const inflectionPoints = [mu - sigma, mu + sigma];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 涓€鍏冮珮鏂垎甯冿細渭 鍐冲畾浣嶇疆锛屜?鍐冲畾褰㈢姸
        </h3>
        <p className="text-sm text-slate-500">鎺㈢储鏈熸湜鍊煎拰鏍囧噯宸殑褰卞搷</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏈熸湜鍊?渭</h4>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.5"
              value={mu}
              onChange={(e) => setMu(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-blue-600 mt-2">
              渭 = {mu.toFixed(1)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              鍐冲畾鍒嗗竷鐨?strong>涓績浣嶇疆</strong>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏍囧噯宸?蟽</h4>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-purple-600 mt-2">
              蟽 = {sigma.toFixed(1)}
            </div>
            <div className="text-xs text-slate-500 mt-2">
              鍐冲畾鍒嗗竷鐨?strong>褰㈢姸</strong>锛堟墎骞?vs 鐦﹂珮锛?
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず妯″紡</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={showMode === 'pdf'}
                onChange={() => setShowMode('pdf')}
                className="w-4 h-4 accent-blue-500"
              />
              <span className="text-sm">PDF锛堟鐜囧瘑搴︼級</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={showMode === 'cdf'}
                onChange={() => setShowMode('cdf')}
                className="w-4 h-4 accent-green-500"
              />
              <span className="text-sm">CDF锛堢疮绉鐜囷級</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer mt-3">
              <input
                type="checkbox"
                checked={showAnnotations}
                onChange={(e) => setShowAnnotations(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm">鏄剧ず鏍囨敞</span>
            </label>
          </div>

          {showMode === 'pdf' && (
            <div className="bg-blue-100 rounded-lg p-4">
              <div className="text-sm font-medium text-blue-800 mb-2">PDF鍏抽敭鍊?/div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>鏈€澶у€? {maxPDF.toFixed(3)}</div>
                <div>浣嶄簬 x = 渭 = {mu.toFixed(1)}</div>
                <div>鎷愮偣: 渭 卤 蟽</div>
                <div>= [{inflectionPoints[0].toFixed(1)}, {inflectionPoints[1].toFixed(1)}]</div>
              </div>
            </div>
          )}
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {showMode === 'pdf' ? '姒傜巼瀵嗗害鍑芥暟 (PDF)' : '绱Н鍒嗗竷鍑芥暟 (CDF)'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-gauss" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="grad-pdf" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-gauss)" />

              {/* PDF鍖哄煙濉厖 */}
              {showMode === 'pdf' && (
                <path
                  d={`M ${scaleX(xMin)} ${scaleY(0)} ` +
                    curvePoints.map(p => `L ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ') +
                    ` L ${scaleX(xMax)} ${scaleY(0)} Z`}
                  fill="url(#grad-pdf)"
                  opacity={0.3}
                />
              )}

              {/* 涓绘洸绾?*/}
              <path
                d={curvePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                ).join(' ')}
                fill="none"
                stroke={showMode === 'pdf' ? '#3b82f6' : '#10b981'}
                strokeWidth={3}
              />

              {/* 鏍囨敞 */}
              {showAnnotations && (
                <>
                  {/* 渭绾?*/}
                  <line
                    x1={scaleX(mu)}
                    y1={margin.top}
                    x2={scaleX(mu)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={2}
                    strokeDasharray="4,4"
                  />
                  <text x={scaleX(mu)} y={margin.top - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#ef4444">
                    渭 = {mu.toFixed(1)}
                  </text>

                  {showMode === 'pdf' && (
                    <>
                      {/* 渭卤蟽绾?*/}
                      {inflectionPoints.map((x, i) => (
                        <g key={i}>
                          <line
                            x1={scaleX(x)}
                            y1={margin.top}
                            x2={scaleX(x)}
                            y2={margin.top + chartH}
                            stroke="#8b5cf6"
                            strokeWidth={1.5}
                            strokeDasharray="2,2"
                            opacity={0.6}
                          />
                          <text 
                            x={scaleX(x)} 
                            y={margin.top + chartH + 15} 
                            textAnchor="middle" 
                            fontSize="10" 
                            fill="#8b5cf6"
                          >
                            {i === 0 ? '渭-蟽' : '渭+蟽'}
                          </text>
                        </g>
                      ))}

                      {/* 鎷愮偣鏍囪 */}
                      {inflectionPoints.map((x, i) => {
                        const y = gaussianPDF(x, mu, sigma);
                        return (
                          <circle
                            key={`inflection-${i}`}
                            cx={scaleX(x)}
                            cy={scaleY(y)}
                            r={4}
                            fill="#8b5cf6"
                            stroke="white"
                            strokeWidth={2}
                          />
                        );
                      })}

                      {/* 鏈€澶у€兼爣璁?*/}
                      <circle
                        cx={scaleX(mu)}
                        cy={scaleY(maxPDF)}
                        r={5}
                        fill="#ef4444"
                        stroke="white"
                        strokeWidth={2}
                      />
                    </>
                  )}
                </>
              )}

              {/* 鍧愭爣杞?*/}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH}
                stroke="#374151" strokeWidth={2} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH}
                stroke="#374151" strokeWidth={2} />

              {/* X杞村埢搴?*/}
              {[-6, -4, -2, 0, 2, 4, 6].map(v => (
                <g key={`x${v}`}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5}
                    stroke="#374151" />
                  <text x={scaleX(v)} y={margin.top + chartH + 20} textAnchor="middle" fontSize="11" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {/* Y杞村埢搴?*/}
              {showMode === 'pdf' 
                ? [0, 0.2, 0.4, 0.6].map(v => (
                    <g key={`y${v}`}>
                      <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#374151" />
                      <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  ))
                : [0, 0.5, 1.0].map(v => (
                    <g key={`y${v}`}>
                      <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#374151" />
                      <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                        {v.toFixed(1)}
                      </text>
                    </g>
                  ))
              }

              {/* 杞存爣绛?*/}
              <text x={margin.left + chartW / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                x
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="14" fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                {showMode === 'pdf' ? 'f(x)' : 'F(x)'}
              </text>
            </svg>
          </div>

          {/* 璇存槑 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-sm font-medium text-red-700 mb-1">鈹?渭锛堟湡鏈涘€硷級</div>
              <div className="text-xs text-red-600">
                鍒嗗竷鐨勪腑蹇冿紝鍐冲畾鏇茬嚎鐨?strong>浣嶇疆</strong>
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">鈹?渭卤蟽锛堟嫄鐐癸級</div>
              <div className="text-xs text-purple-600">
                PDF鏇茬嚎鍑瑰嚫鎬у彉鍖栫殑鐐?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <strong className="text-blue-700">蟽 瓒婂皬锛?/strong>
            <ul className="list-disc list-inside mt-1 space-y-1 text-xs">
              <li>鏇茬嚎瓒婄槮楂橈紙灏栧嘲锛?/li>
              <li>鏁版嵁瓒婇泦涓?/li>
              <li>涓嶇‘瀹氭€ц秺灏?/li>
            </ul>
          </div>
          <div>
            <strong className="text-purple-700">蟽 瓒婂ぇ锛?/strong>
            <ul className="list-disc list-inside mt-1 space-y-1 text-xs">
              <li>鏇茬嚎瓒婃墎骞?/li>
              <li>鏁版嵁瓒婂垎鏁?/li>
              <li>涓嶇‘瀹氭€ц秺澶?/li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
