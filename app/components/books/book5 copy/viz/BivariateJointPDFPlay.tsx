'use client';
import { useState, useMemo } from 'react';

// 2D Gaussian PDF
const bivariateGaussianPDF = (
  x: number, y: number,
  muX: number, muY: number,
  sigmaX: number, sigmaY: number,
  rho: number
): number => {
  const z1 = (x - muX) / sigmaX;
  const z2 = (y - muY) / sigmaY;
  const factor = 1 / (2 * Math.PI * sigmaX * sigmaY * Math.sqrt(1 - rho * rho));
  const exponent = -1 / (2 * (1 - rho * rho)) * (z1 * z1 - 2 * rho * z1 * z2 + z2 * z2);
  return factor * Math.exp(exponent);
};

export default function BivariateJointPDFPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(1);
  const [rho, setRho] = useState(0);
  const [showContour, setShowContour] = useState(true);
  const [integralRegion, setIntegralRegion] = useState({ x1: -1, x2: 1, y1: -1, y2: 1 });

  // SVG dimensions
  const width = 320, height = 320;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const xRange = [-4, 4];
  const yRange = [-4, 4];
  const resolution = 30;

  const scaleX = (x: number) => margin.left + ((x - xRange[0]) / (xRange[1] - xRange[0])) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yRange[0]) / (yRange[1] - yRange[0])) * chartH;

  // Generate heatmap data
  const heatmapData = useMemo(() => {
    const data: { x: number; y: number; z: number }[] = [];
    const step = (xRange[1] - xRange[0]) / resolution;
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xRange[0] + (i + 0.5) * step;
        const y = yRange[0] + (j + 0.5) * step;
        const z = bivariateGaussianPDF(x, y, muX, muY, sigmaX, sigmaY, rho);
        data.push({ x, y, z });
        if (z > maxZ) maxZ = z;
      }
    }
    
    return { data, maxZ };
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Generate contour levels
  const contourLevels = useMemo(() => {
    const levels = [0.1, 0.2, 0.3, 0.5, 0.7, 0.9].map(l => l * heatmapData.maxZ);
    return levels;
  }, [heatmapData.maxZ]);

  const cellSize = chartW / resolution;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃寪 浜屽厓杩炵画闅忔満鍙橀噺鑱斿悎 PDF</h3>
        <p className="text-sm text-slate-500">Joint PDF 鏇查潰涓庣瓑楂樼嚎</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">浜屽厓楂樻柉鍙傛暟</div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-500">渭_X: {muX}</label>
                <input
                  type="range" min={-2} max={2} step={0.5} value={muX}
                  onChange={(e) => setMuX(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">渭_Y: {muY}</label>
                <input
                  type="range" min={-2} max={2} step={0.5} value={muY}
                  onChange={(e) => setMuY(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">蟽_X: {sigmaX}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">蟽_Y: {sigmaY}</label>
                <input
                  type="range" min={0.5} max={2} step={0.25} value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-slate-500">蟻 (鐩稿叧绯绘暟): {rho}</label>
                <input
                  type="range" min={-0.9} max={0.9} step={0.1} value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">鏄剧ず妯″紡</div>
            <button
              onClick={() => setShowContour(!showContour)}
              className={`w-full px-3 py-2 rounded-lg text-sm transition ${
                showContour
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {showContour ? '馃搳 鏄剧ず绛夐珮绾? : '馃帹 浠呮樉绀虹儹鍥?}
            </button>
          </div>

          {/* Key formulas */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">鍏抽敭鍏紡</div>
            <div className="text-xs text-indigo-700 space-y-2 font-mono">
              <div>P((X,Y)鈭圓) = 鈭?sub>A</sub> f(x,y) dxdy</div>
              <div>鈭?sub>-鈭?/sub><sup>鈭?/sup> f(x,y) dxdy = 1</div>
            </div>
          </div>

          {/* Volume = 1 */}
          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-800 mb-2">褰掍竴鍖栨潯浠?/div>
            <div className="text-xs text-purple-700">
              Joint PDF 鏇查潰涓?xy 骞抽潰鍥存垚鐨?strong>浣撶Н = 1</strong>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鑱斿悎姒傜巼瀵嗗害鍑芥暟 f<sub>X,Y</sub>(x, y) 绛夐珮绾垮浘
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-sm mx-auto">
              {/* Heatmap */}
              {heatmapData.data.map((d, i) => {
                const intensity = d.z / heatmapData.maxZ;
                return (
                  <rect
                    key={i}
                    x={scaleX(d.x) - cellSize / 2}
                    y={scaleY(d.y) - cellSize / 2}
                    width={cellSize}
                    height={cellSize}
                    fill={`rgba(99, 102, 241, ${intensity * 0.8})`}
                  />
                );
              })}

              {/* Contour lines (simplified) */}
              {showContour && (
                <>
                  {[1, 2, 3].map(level => {
                    const r = level * Math.sqrt(-2 * Math.log(0.1 * level)) * Math.max(sigmaX, sigmaY);
                    return (
                      <ellipse
                        key={level}
                        cx={scaleX(muX)}
                        cy={scaleY(muY)}
                        rx={r * chartW / (xRange[1] - xRange[0]) * sigmaX / Math.max(sigmaX, sigmaY)}
                        ry={r * chartH / (yRange[1] - yRange[0]) * sigmaY / Math.max(sigmaX, sigmaY)}
                        fill="none"
                        stroke={`rgba(255, 255, 255, ${0.8 - level * 0.2})`}
                        strokeWidth={1.5}
                        transform={`rotate(${rho > 0 ? -45 : rho < 0 ? 45 : 0}, ${scaleX(muX)}, ${scaleY(muY)})`}
                        style={{ transformOrigin: `${scaleX(muX)}px ${scaleY(muY)}px` }}
                      />
                    );
                  })}
                </>
              )}

              {/* Mean point */}
              <circle cx={scaleX(muX)} cy={scaleY(muY)} r={5} fill="#f59e0b" stroke="white" strokeWidth={2} />
              <text x={scaleX(muX) + 8} y={scaleY(muY) - 8} fontSize="10" fill="#f59e0b" fontWeight="bold">
                (渭_X, 渭_Y)
              </text>

              {/* Axes */}
              <line x1={margin.left} y1={scaleY(0)} x2={width - margin.right} y2={scaleY(0)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* Labels */}
              {[-3, -2, -1, 0, 1, 2, 3].map(v => (
                <g key={v}>
                  <text x={scaleX(v)} y={height - margin.bottom + 15} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
                  <text x={margin.left - 10} y={scaleY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
                </g>
              ))}
              
              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
              <text x={15} y={height / 2} textAnchor="middle" fontSize="11" fill="#374151" transform={`rotate(-90, 15, ${height/2})`}>y</text>
            </svg>

            <div className="flex justify-center gap-4 mt-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-500 rounded"></span>
                楂樻鐜囧瘑搴?
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-indigo-100 rounded"></span>
                浣庢鐜囧瘑搴?
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
                鍧囧€肩偣
              </span>
            </div>
          </div>

          {/* Probability interpretation */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="text-sm font-medium text-indigo-800 mb-2">姒傜巼 = 浣撶Н</div>
              <div className="text-xs text-indigo-700">
                涓€鍏冭繛缁細姒傜巼 = 闈㈢Н锛堝畾绉垎锛?br/>
                浜屽厓杩炵画锛氭鐜?= <strong>浣撶Н</strong>锛堜簩閲嶇Н鍒嗭級
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-sm font-medium text-purple-800 mb-2">鐩稿叧绯绘暟 蟻</div>
              <div className="text-xs text-purple-700">
                蟻 {'>'} 0锛氭鐩稿叧锛堟き鍦嗗彸鏂滐級<br/>
                蟻 {'<'} 0锛氳礋鐩稿叧锛堟き鍦嗗乏鏂滐級<br/>
                蟻 = 0锛氫笉鐩稿叧锛堟き鍦嗘鍚戯級
              </div>
            </div>
          </div>

          {/* CDF formula */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-800 mb-2">绱Н鍒嗗竷鍑芥暟 CDF</div>
            <div className="font-mono text-slate-700 text-center text-sm">
              F<sub>X,Y</sub>(x, y) = P(X 鈮?x, Y 鈮?y) = 鈭?sub>-鈭?/sub><sup>y</sup>鈭?sub>-鈭?/sub><sup>x</sup> f(s,t) ds dt
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>浜屽厓鑱斿悎 PDF</strong> f<sub>X,Y</sub>(x,y) 鏄竴涓洸闈紝鍦ㄦ寚瀹氬尯鍩熶笂鐨?strong>浜岄噸绉垎</strong>锛堜綋绉級鎵嶆槸姒傜巼銆?
        鏇查潰涓庡钩闈㈠洿鎴愮殑鎬讳綋绉负 1銆?
      </div>
    </div>
  );
}
