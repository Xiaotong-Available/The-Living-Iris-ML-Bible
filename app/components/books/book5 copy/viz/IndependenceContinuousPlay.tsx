'use client';
import { useState, useMemo } from 'react';

// Marginal PDF for X
const marginalPDFX = (x: number, muX: number, sigmaX: number): number => {
  const z = (x - muX) / sigmaX;
  return Math.exp(-0.5 * z * z) / (sigmaX * Math.sqrt(2 * Math.PI));
};

// Conditional PDF f(X|Y=y) for bivariate Gaussian
const conditionalPDFXGivenY = (
  x: number, yGiven: number,
  muX: number, muY: number,
  sigmaX: number, sigmaY: number,
  rho: number
): number => {
  const condMean = muX + rho * (sigmaX / sigmaY) * (yGiven - muY);
  const condVar = sigmaX * sigmaX * (1 - rho * rho);
  const condStd = Math.sqrt(condVar);
  const z = (x - condMean) / condStd;
  return Math.exp(-0.5 * z * z) / (condStd * Math.sqrt(2 * Math.PI));
};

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

export default function IndependenceContinuousPlay() {
  const [rho, setRho] = useState(0);
  const [showMultipleY, setShowMultipleY] = useState(true);

  const muX = 0, muY = 0;
  const sigmaX = 1, sigmaY = 1;

  // SVG dimensions for PDF comparison
  const width = 380, height = 200;
  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Heatmap dimensions
  const heatSize = 200;
  const heatMargin = 30;

  const xRange = [-4, 4];
  const resolution = 25;

  const scaleX = (x: number) => margin.left + ((x - xRange[0]) / (xRange[1] - xRange[0])) * chartW;
  const scaleY = (y: number, maxY: number) => margin.top + chartH - (y / maxY) * chartH * 0.9;

  const scaleHeatX = (x: number) => heatMargin + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (heatSize - 2 * heatMargin);
  const scaleHeatY = (y: number) => heatMargin + (heatSize - 2 * heatMargin) - ((y - xRange[0]) / (xRange[1] - xRange[0])) * (heatSize - 2 * heatMargin);

  // Marginal PDF f_X(x)
  const marginalXCurve = useMemo(() => {
    const points: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
      const y = marginalPDFX(x, muX, sigmaX);
      points.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { points, maxY };
  }, []);

  // Multiple conditional PDFs for different Y values
  const yValues = [-1.5, -0.5, 0.5, 1.5];
  const conditionalCurves = useMemo(() => {
    return yValues.map(yGiven => {
      const points: { x: number; y: number }[] = [];
      let maxY = 0;
      for (let x = xRange[0]; x <= xRange[1]; x += 0.1) {
        const safeRho = Math.abs(rho) < 0.99 ? rho : Math.sign(rho) * 0.99;
        const y = conditionalPDFXGivenY(x, yGiven, muX, muY, sigmaX, sigmaY, safeRho);
        points.push({ x, y });
        if (y > maxY) maxY = y;
      }
      return { yGiven, points, maxY };
    });
  }, [rho]);

  // Heatmap data
  const heatmapData = useMemo(() => {
    const safeRho = Math.abs(rho) < 0.99 ? rho : Math.sign(rho) * 0.99;
    const data: { x: number; y: number; z: number }[] = [];
    const step = (xRange[1] - xRange[0]) / resolution;
    let maxZ = 0;
    
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = xRange[0] + (i + 0.5) * step;
        const y = xRange[0] + (j + 0.5) * step;
        const z = bivariateGaussianPDF(x, y, muX, muY, sigmaX, sigmaY, safeRho);
        data.push({ x, y, z });
        if (z > maxZ) maxZ = z;
      }
    }
    return { data, maxZ };
  }, [rho]);

  const maxYAll = Math.max(marginalXCurve.maxY, ...conditionalCurves.map(c => c.maxY)) * 1.1;
  const cellSize = (heatSize - 2 * heatMargin) / resolution;

  const isIndependent = Math.abs(rho) < 0.05;
  const colors = ['#ef4444', '#f97316', '#22c55e', '#3b82f6'];

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃敆 鐙珛鎬у垽鏂?/h3>
        <p className="text-sm text-slate-500">鐙珛鏃讹細鏉′欢 PDF = 杈圭紭 PDF</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</div>
            <input
              type="range" min={-0.9} max={0.9} step={0.1} value={rho}
              onChange={(e) => setRho(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="text-center mt-2">
              <span className={`text-2xl font-bold ${isIndependent ? 'text-emerald-600' : 'text-rose-600'}`}>
                蟻 = {rho.toFixed(1)}
              </span>
            </div>
            <div className={`mt-2 px-3 py-2 rounded-lg text-center text-sm font-medium ${
              isIndependent ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
            }`}>
              {isIndependent ? '鉁?X 涓?Y 鐙珛' : '鉂?X 涓?Y 涓嶇嫭绔?}
            </div>
          </div>

          {/* Independence conditions */}
          <div className="bg-emerald-100 rounded-lg p-4">
            <div className="text-sm font-medium text-emerald-800 mb-2">鐙珛鐨勭瓑浠锋潯浠?/div>
            <div className="text-xs text-emerald-700 space-y-1 font-mono">
              <div>f<sub>X|Y</sub>(x|y) = f<sub>X</sub>(x)</div>
              <div>f<sub>Y|X</sub>(y|x) = f<sub>Y</sub>(y)</div>
              <div>f<sub>X,Y</sub>(x,y) = f<sub>X</sub>(x)路f<sub>Y</sub>(y)</div>
            </div>
          </div>

          {/* Interpretation */}
          <div className="bg-teal-100 rounded-lg p-4">
            <div className="text-sm font-medium text-teal-800 mb-2">鐩磋鐞嗚В</div>
            <div className="text-xs text-teal-700">
              <strong>鐙珛锛?/strong>鐭ラ亾 Y 鐨勫€间笉鏀瑰彉瀵?X 鐨勮璇?br/>
              <strong>涓嶇嫭绔嬶細</strong>鐭ラ亾 Y 鍚庯紝瀵?X 鐨勯娴嬩細鏀瑰彉
            </div>
          </div>

          {/* Show multiple Y toggle */}
          <button
            onClick={() => setShowMultipleY(!showMultipleY)}
            className={`w-full px-4 py-2 rounded-lg text-sm transition ${
              showMultipleY ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showMultipleY ? '馃搳 鏄剧ず澶氫釜鏉′欢 PDF' : '馃搱 浠呮樉绀鸿竟缂?PDF'}
          </button>
        </div>

        {/* Charts */}
        <div className="lg:col-span-2 space-y-4">
          {/* PDF comparison chart */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              姣旇緝 f<sub>X</sub>(x) 涓?f<sub>X|Y</sub>(x|y) 鈥?{isIndependent ? '瀹屽叏閲嶅悎' : '褰㈢姸涓嶅悓'}
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <line x1={margin.left} y1={scaleY(0, maxYAll)} x2={width - margin.right} y2={scaleY(0, maxYAll)} stroke="#94a3b8" strokeWidth={1} />
              <line x1={scaleX(0)} y1={margin.top} x2={scaleX(0)} y2={margin.top + chartH} stroke="#94a3b8" strokeWidth={1} />
              
              {/* X axis ticks */}
              {[-3, -2, -1, 0, 1, 2, 3].map(v => (
                <text key={v} x={scaleX(v)} y={height - margin.bottom + 15} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
              ))}

              {/* Conditional PDFs */}
              {showMultipleY && conditionalCurves.map((curve, idx) => (
                <path
                  key={curve.yGiven}
                  d={curve.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y, maxYAll)}`
                  ).join(' ')}
                  fill="none"
                  stroke={colors[idx]}
                  strokeWidth={1.5}
                  opacity={0.7}
                />
              ))}

              {/* Marginal PDF f_X(x) - thick black dashed */}
              <path
                d={marginalXCurve.points.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y, maxYAll)}`
                ).join(' ')}
                fill="none"
                stroke="#1e293b"
                strokeWidth={3}
                strokeDasharray="8,4"
              />

              <text x={width / 2} y={height - 5} textAnchor="middle" fontSize="11" fill="#374151">x</text>
            </svg>

            <div className="flex flex-wrap justify-center gap-3 mt-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-6 h-0.5 bg-slate-800" style={{borderStyle: 'dashed'}}></span>
                f_X(x) 杈圭紭
              </span>
              {showMultipleY && yValues.map((y, idx) => (
                <span key={y} className="flex items-center gap-1">
                  <span className="w-4 h-0.5" style={{backgroundColor: colors[idx]}}></span>
                  Y={y}
                </span>
              ))}
            </div>
          </div>

          {/* Joint PDF heatmap */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                鑱斿悎 PDF 绛夐珮绾?
              </div>
              <svg viewBox={`0 0 ${heatSize} ${heatSize}`} className="w-full">
                {/* Heatmap */}
                {heatmapData.data.map((d, i) => {
                  const intensity = d.z / heatmapData.maxZ;
                  return (
                    <rect
                      key={i}
                      x={scaleHeatX(d.x) - cellSize / 2}
                      y={scaleHeatY(d.y) - cellSize / 2}
                      width={cellSize}
                      height={cellSize}
                      fill={isIndependent 
                        ? `rgba(16, 185, 129, ${intensity * 0.8})`
                        : `rgba(244, 63, 94, ${intensity * 0.8})`
                      }
                    />
                  );
                })}
                {/* Axes */}
                <text x={heatSize / 2} y={heatSize - 5} textAnchor="middle" fontSize="10" fill="#374151">x</text>
                <text x={10} y={heatSize / 2} textAnchor="middle" fontSize="10" fill="#374151" transform={`rotate(-90, 10, ${heatSize / 2})`}>y</text>
              </svg>
              <div className="text-xs text-center mt-1 text-slate-500">
                {isIndependent ? '妞渾杞翠笌鍧愭爣杞村钩琛? : '妞渾杞村€炬枩'}
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                鐙珛鎬у垽鏂?
              </div>
              <div className={`h-32 rounded-lg flex items-center justify-center ${
                isIndependent ? 'bg-emerald-50' : 'bg-rose-50'
              }`}>
                <div className="text-center">
                  <div className={`text-4xl mb-2 ${isIndependent ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isIndependent ? '鉁? : '鉁?}
                  </div>
                  <div className={`text-sm font-medium ${isIndependent ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {isIndependent ? '鐙珛' : '涓嶇嫭绔?}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {isIndependent 
                      ? '鏉′欢 PDF 涓?Y 鍙栧€兼棤鍏? 
                      : '鏉′欢 PDF 闅?Y 鍙樺寲'
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm font-medium text-slate-800 mb-2">馃敆 鐙珛鏃剁殑绠€鍖?/div>
            <div className="text-xs text-slate-700 grid grid-cols-2 gap-4">
              <div className="bg-white rounded p-2">
                <div className="font-mono text-emerald-600">鑱斿悎 = 杈圭紭 脳 杈圭紭</div>
                <div className="text-slate-500">f(x,y) = f(x)路f(y)</div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="font-mono text-emerald-600">鏉′欢 = 杈圭紭</div>
                <div className="text-slate-500">f(x|y) = f(x)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鐙珛鎬?/strong>鎰忓懗鐫€鐭ラ亾涓€涓彉閲忕殑鍊间笉浼氭敼鍙樺鍙︿竴涓彉閲忕殑璁よ瘑銆?
        鏁板涓婅〃鐜颁负<strong>鏉′欢 PDF = 杈圭紭 PDF</strong>锛屾垨<strong>鑱斿悎 PDF = 杈圭紭 PDF 鐨勪箻绉?/strong>銆?
      </div>
    </div>
  );
}
