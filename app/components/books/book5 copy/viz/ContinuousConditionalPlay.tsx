'use client';
import { useState, useMemo } from 'react';

// 浜岀淮楂樻柉鍒嗗竷鍙傛暟
const gaussianParams = {
  muX: 0,
  muY: 0,
  sigmaX: 1,
  sigmaY: 1.5,
  rho: 0.6, // 鐩稿叧绯绘暟
};

// 浜岀淮楂樻柉PDF
const bivariatePDF = (x: number, y: number, rho: number) => {
  const { muX, muY, sigmaX, sigmaY } = gaussianParams;
  const zx = (x - muX) / sigmaX;
  const zy = (y - muY) / sigmaY;
  const coeff = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  const exponent = -1 / (2 * (1 - rho * rho)) * (zx * zx - 2 * rho * zx * zy + zy * zy);
  return coeff * Math.exp(exponent);
};

// 鏉′欢PDF: f(y|x)
const conditionalPDF = (y: number, x: number, rho: number) => {
  const { muX, muY, sigmaX, sigmaY } = gaussianParams;
  const muYgivenX = muY + rho * (sigmaY / sigmaX) * (x - muX);
  const sigmaYgivenX = sigmaY * Math.sqrt(1 - rho * rho);
  const z = (y - muYgivenX) / sigmaYgivenX;
  return (1 / (sigmaYgivenX * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
};

// 鏉′欢鏈熸湜: E(Y|X=x)
const conditionalExpectation = (x: number, rho: number) => {
  const { muX, muY, sigmaX, sigmaY } = gaussianParams;
  return muY + rho * (sigmaY / sigmaX) * (x - muX);
};

// 鏉′欢鏂瑰樊: var(Y|X=x)
const conditionalVariance = (rho: number) => {
  const { sigmaY } = gaussianParams;
  return sigmaY * sigmaY * (1 - rho * rho);
};

export default function ContinuousConditionalPlay() {
  const [selectedX, setSelectedX] = useState(0);
  const [rho, setRho] = useState(0.6);
  const [showConditional, setShowConditional] = useState(true);
  const [showExpectation, setShowExpectation] = useState(true);

  const condMean = conditionalExpectation(selectedX, rho);
  const condVar = conditionalVariance(rho);
  const condStd = Math.sqrt(condVar);

  const width = 600, height = 300;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xMin = -3, xMax = 3;
  const yMin = -4, yMax = 4;
  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // 鐢熸垚鑱斿悎PDF绛夐珮绾?
  const contourLevels = [0.02, 0.05, 0.1, 0.15];
  const contourPoints = useMemo(() => {
    const result: { level: number; points: { x: number; y: number }[] }[] = [];
    contourLevels.forEach(level => {
      const points: { x: number; y: number }[] = [];
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        // 杩戜技妞渾
        const t = Math.sqrt(-2 * Math.log(level * 2 * Math.PI * gaussianParams.sigmaX * gaussianParams.sigmaY * Math.sqrt(1 - rho * rho)));
        const x = gaussianParams.sigmaX * t * Math.cos(angle);
        const y = gaussianParams.sigmaY * t * (rho * Math.cos(angle) + Math.sqrt(1 - rho * rho) * Math.sin(angle));
        points.push({ x, y });
      }
      result.push({ level, points });
    });
    return result;
  }, [rho]);

  // 鐢熸垚鏉′欢鏈熸湜鏇茬嚎鐐?
  const expectationCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.1) {
      points.push({ x, y: conditionalExpectation(x, rho) });
    }
    return points;
  }, [rho]);

  // 鐢熸垚鏉′欢PDF鏇茬嚎锛堝湪閫夊畾鐨剎澶勶級
  const conditionalPDFCurve = useMemo(() => {
    const points: { y: number; pdf: number }[] = [];
    const maxPDF = conditionalPDF(condMean, selectedX, rho);
    for (let y = yMin; y <= yMax; y += 0.1) {
      const pdf = conditionalPDF(y, selectedX, rho);
      points.push({ y, pdf: pdf / maxPDF * 0.3 }); // 褰掍竴鍖栫敤浜庢樉绀?
    }
    return points;
  }, [selectedX, rho, condMean]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 杩炵画闅忔満鍙橀噺锛氭潯浠舵湡鏈涗笌鏉′欢鏂瑰樊</h3>
        <p className="text-sm text-slate-500">浜岀淮楂樻柉鍒嗗竷绀轰緥</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 宸︿晶锛氭帶鍒?*/}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
            <input
              type="range"
              min="-0.9"
              max="0.9"
              step="0.1"
              value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-blue-600 mt-2">
              蟻 = {rho.toFixed(1)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">閫夋嫨 X 鍊?/h4>
            <input
              type="range"
              min={xMin}
              max={xMax}
              step="0.5"
              value={selectedX}
              onChange={(e) => setSelectedX(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center text-sm font-mono text-cyan-600 mt-2">
              X = {selectedX.toFixed(1)}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showConditional}
                onChange={(e) => setShowConditional(e.target.checked)}
                className="w-4 h-4 accent-blue-500"
              />
              <span className="text-sm text-slate-600">鏄剧ず鏉′欢PDF</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showExpectation}
                onChange={(e) => setShowExpectation(e.target.checked)}
                className="w-4 h-4 accent-cyan-500"
              />
              <span className="text-sm text-slate-600">鏄剧ずE(Y|X)</span>
            </label>
          </div>

          {/* 鏉′欢缁熻閲?*/}
          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-800 mb-2">
              鏉′欢缁熻閲?(X = {selectedX.toFixed(1)})
            </div>
            <div className="text-xs text-blue-700 space-y-1">
              <div>E(Y|X={selectedX.toFixed(1)}) = {condMean.toFixed(3)}</div>
              <div>var(Y|X={selectedX.toFixed(1)}) = {condVar.toFixed(3)}</div>
              <div>蟽(Y|X={selectedX.toFixed(1)}) = {condStd.toFixed(3)}</div>
            </div>
          </div>

          {/* 鍏紡 */}
          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-sm font-medium text-cyan-800 mb-2">楂樻柉鏉′欢鏈熸湜</div>
            <div className="text-xs text-cyan-700 font-mono">
              E(Y|X) = 渭<sub>Y</sub> + 蟻(蟽<sub>Y</sub>/蟽<sub>X</sub>)(X - 渭<sub>X</sub>)
            </div>
            <div className="text-xs text-cyan-600 mt-2">
              杩欐槸涓€鏉?strong>鐩寸嚎</strong>锛?
            </div>
          </div>
        </div>

        {/* 鍙充晶锛氬彲瑙嗗寲 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鑱斿悎PDF f(X,Y) 涓?鏉′欢PDF f(Y|X=x)
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-cont" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-cont)" />

              {/* 鑱斿悎PDF绛夐珮绾?*/}
              {contourPoints.map((contour, i) => (
                <path
                  key={i}
                  d={contour.points.map((p, j) => 
                    `${j === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ') + ' Z'}
                  fill="none"
                  stroke="#93c5fd"
                  strokeWidth={1.5}
                  opacity={0.6}
                />
              ))}

              {/* 鏉′欢鏈熸湜鏇茬嚎 E(Y|X) */}
              {showExpectation && (
                <path
                  d={expectationCurve.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ')}
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                />
              )}

              {/* 閫変腑鐨刋浣嶇疆鐨勫瀭鐩寸嚎 */}
              <line
                x1={scaleX(selectedX)}
                y1={margin.top}
                x2={scaleX(selectedX)}
                y2={margin.top + chartH}
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4,4"
              />

              {/* 鏉′欢PDF f(Y|X=x) - 妯悜鏄剧ず */}
              {showConditional && (
                <path
                  d={conditionalPDFCurve.map((p, i) => {
                    const xPos = scaleX(selectedX + p.pdf * (xMax - xMin));
                    return `${i === 0 ? 'M' : 'L'} ${xPos} ${scaleY(p.y)}`;
                  }).join(' ')}
                  fill="rgba(251, 191, 36, 0.2)"
                  stroke="#f59e0b"
                  strokeWidth={2}
                />
              )}

              {/* 鏉′欢鏈熸湜鐐?*/}
              <circle
                cx={scaleX(selectedX)}
                cy={scaleY(condMean)}
                r={6}
                fill="#f59e0b"
                stroke="#d97706"
                strokeWidth={2}
              />

              {/* 鏉′欢鏍囧噯宸寖鍥?*/}
              <line
                x1={scaleX(selectedX)}
                y1={scaleY(condMean - condStd)}
                x2={scaleX(selectedX)}
                y2={scaleY(condMean + condStd)}
                stroke="#f59e0b"
                strokeWidth={3}
                opacity={0.6}
              />

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} 
                stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} 
                stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[-3, -2, -1, 0, 1, 2, 3].map(v => (
                <g key={`x${v}`}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} 
                    stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              {[-4, -2, 0, 2, 4].map(v => (
                <g key={`y${v}`}>
                  <line x1={margin.left - 5} y1={scaleY(v)} x2={margin.left} y2={scaleY(v)} stroke="#64748b" />
                  <text x={margin.left - 10} y={scaleY(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">
                    {v}
                  </text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#374151">
                X
              </text>
              <text x={15} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151"
                transform={`rotate(-90, 15, ${margin.top + chartH / 2})`}>
                Y
              </text>

              {/* 鏍囨敞 */}
              <text x={scaleX(selectedX) + 10} y={margin.top + 15} fontSize="11" fontWeight="bold" fill="#f59e0b">
                X = {selectedX.toFixed(1)}
              </text>
              <text x={scaleX(selectedX) + 10} y={scaleY(condMean) - 10} fontSize="10" fill="#f59e0b">
                E(Y|X)={condMean.toFixed(2)}
              </text>
            </svg>
          </div>

          {/* 瑙ｉ噴 */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-1">猸?绛夐珮绾?/div>
              <div className="text-xs text-blue-600">
                鑱斿悎PDF f(X,Y)
              </div>
            </div>
            <div className="bg-cyan-50 rounded-lg p-3">
              <div className="text-sm font-medium text-cyan-700 mb-1">鈹?鐩寸嚎</div>
              <div className="text-xs text-cyan-600">
                鏉′欢鏈熸湜 E(Y|X)
              </div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-sm font-medium text-amber-700 mb-1">| 鍒囩墖</div>
              <div className="text-xs text-amber-600">
                鏉′欢PDF f(Y|X=x)
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>杩炵画闅忔満鍙橀噺</strong>鐨勬潯浠舵湡鏈涚敤<strong>绉垎</strong>浠ｆ浛姹傚拰銆?
        瀵逛簬浜岀淮楂樻柉鍒嗗竷锛孍(Y|X) 鏄叧浜?X 鐨?strong>绾挎€у嚱鏁?/strong>锛?
        鏉′欢鏂瑰樊 var(Y|X) = 蟽虏<sub>Y</sub>(1-蟻虏) 涓?X <strong>鏃犲叧</strong>锛?
      </div>
    </div>
  );
}
