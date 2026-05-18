'use client';
import { useState } from 'react';

type CovarianceType = 'identity' | 'diagonal' | 'general';

export default function EllipsoidSlicePlay() {
  const [covType, setCovType] = useState<CovarianceType>('identity');
  const [showEllipseStructure, setShowEllipseStructure] = useState(false);

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Covariance matrices for different types
  const covMatrices = {
    identity: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    diagonal: [[4, 0, 0], [0, 1, 0], [0, 0, 2]],
    general: [[1, 0.6, -0.4], [0.6, 1.5, 1], [-0.4, 1, 2]]
  };

  const sliceLevels = [-2, -1, 0, 1, 2];

  // Generate 2D Gaussian ellipse for a given x3 slice
  const generateSliceEllipse = (x3: number, covMatrix: number[][], level: number = 1) => {
    const points = [];
    const numPoints = 50;
    
    // For identity matrix, it's a circle scaled by exp(-x3^2/2)
    const pdfAtSlice = Math.exp(-0.5 * x3 * x3);
    
    // Marginal covariance for x1, x2 given x3
    let sigma11 = covMatrix[0][0];
    let sigma22 = covMatrix[1][1];
    let sigma12 = covMatrix[0][1];
    
    // For simplicity, approximate the slice
    const a = level * Math.sqrt(sigma11) * Math.sqrt(pdfAtSlice);
    const b = level * Math.sqrt(sigma22) * Math.sqrt(pdfAtSlice);
    const rho = sigma12 / Math.sqrt(sigma11 * sigma22);
    
    const rotAngle = Math.atan2(2 * rho * Math.sqrt(sigma11 * sigma22), sigma11 - sigma22) / 2;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      points.push({ x: xRot, y: yRot });
    }
    
    return points;
  };

  // Generate 2D ellipse structure for bivariate case
  const generate2DEllipseStructure = () => {
    const sigma1 = 1, sigma2 = 1.5;
    const rho = 0.7;
    const mu1 = 0, mu2 = 0;
    
    // Ellipse
    const ellipsePoints = [];
    const numPoints = 50;
    const det = 1 - rho * rho;
    
    const rotAngle = Math.atan2(2 * rho * sigma1 * sigma2, sigma1 * sigma1 - sigma2 * sigma2) / 2;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const a = sigma1 / Math.sqrt(det);
      const b = sigma2 / Math.sqrt(det);
      
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      ellipsePoints.push({ x: xRot, y: yRot });
    }
    
    // Rectangle 卤蟽
    const rect = {
      x: -sigma1,
      y: -sigma2,
      width: 2 * sigma1,
      height: 2 * sigma2
    };
    
    // Tangent points A, B, C, D
    const points = {
      A: { x: -sigma1, y: 0 },
      B: { x: 0, y: sigma2 },
      C: { x: sigma1, y: 0 },
      D: { x: 0, y: -sigma2 }
    };
    
    // Principal axes (approximate)
    const lambda1 = (sigma1 * sigma1 + sigma2 * sigma2) / 2 + Math.sqrt(Math.pow((sigma1 * sigma1 - sigma2 * sigma2) / 2, 2) + Math.pow(rho * sigma1 * sigma2, 2));
    const lambda2 = (sigma1 * sigma1 + sigma2 * sigma2) / 2 - Math.sqrt(Math.pow((sigma1 * sigma1 - sigma2 * sigma2) / 2, 2) + Math.pow(rho * sigma1 * sigma2, 2));
    
    const majorAxis = Math.sqrt(lambda1);
    const minorAxis = Math.sqrt(lambda2);
    
    const axes = {
      E: { x: -majorAxis * Math.cos(rotAngle), y: -majorAxis * Math.sin(rotAngle) },
      G: { x: majorAxis * Math.cos(rotAngle), y: majorAxis * Math.sin(rotAngle) },
      F: { x: -minorAxis * Math.sin(rotAngle), y: minorAxis * Math.cos(rotAngle) },
      H: { x: minorAxis * Math.sin(rotAngle), y: -minorAxis * Math.cos(rotAngle) }
    };
    
    return { ellipsePoints, rect, points, axes };
  };

  const scale2D = (val: number, range: number = 3) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const structure = showEllipseStructure ? generate2DEllipseStructure() : null;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 妞渾銆佹き鐞冦€佽秴妞悆缁撴瀯
        </h3>
        <p className="text-sm text-slate-500">Ellipse, Ellipsoid, and Hyper-ellipsoid Structures</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙鍖栨ā寮?/h4>
            <div className="space-y-2">
              <button
                onClick={() => setShowEllipseStructure(true)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  showEllipseStructure
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                浜屽厓锛氭き鍦嗙粨鏋?
              </button>
              <button
                onClick={() => setShowEllipseStructure(false)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  !showEllipseStructure
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                涓夊厓锛氭き鐞冨垏鐗?
              </button>
            </div>
          </div>

          {!showEllipseStructure && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鍗忔柟宸煩闃?/h4>
              <div className="space-y-2">
                <button
                  onClick={() => setCovType('identity')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'identity'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  鍗曚綅鐭╅樀 I
                </button>
                <button
                  onClick={() => setCovType('diagonal')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'diagonal'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  瀵硅鐭╅樀
                </button>
                <button
                  onClick={() => setCovType('general')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'general'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  涓€鑸瀹氱煩闃?
                </button>
              </div>
            </div>
          )}

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>璇存槑锛?/strong></div>
              {showEllipseStructure ? (
                <>
                  <div>鈥?妞渾涓績锛氳川蹇兾?/div>
                  <div>鈥?铏氱嚎鐭╁舰锛毬毕冩爣鍑嗗樊</div>
                  <div>鈥?钃濈偣A/B/C/D锛氬垏鐐?/div>
                  <div>鈥?绾㈢嚎EG/FH锛氶暱杞?鐭酱</div>
                </>
              ) : (
                <>
                  <div>鈥?姣忎釜瀛愬浘锛歺鈧冨浐瀹氬€肩殑鍒囩墖</div>
                  <div>鈥?绛夐珮绾匡細f(x鈧?x鈧?x鈧?c)</div>
                  <div>鈥?鍗曚綅鐭╅樀鈫掑渾</div>
                  <div>鈥?瀵硅鐭╅樀鈫掓妞渾</div>
                  <div>鈥?涓€鑸煩闃碘啋鏃嬭浆妞渾</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showEllipseStructure ? (
            /* 2D Ellipse Structure */
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                浜屽厓楂樻柉鍒嗗竷锛氭き鍦嗕笌卤蟽鏍囧噯宸暱鏂瑰舰
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-ellipse" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-ellipse)" />

                {structure && (
                  <g>
                    {/* 卤蟽 Rectangle */}
                    <rect
                      x={scale2D(structure.rect.x)}
                      y={scale2D(-structure.rect.y - structure.rect.height)}
                      width={scale2D(structure.rect.x + structure.rect.width) - scale2D(structure.rect.x)}
                      height={scale2D(structure.rect.y) - scale2D(structure.rect.y + structure.rect.height)}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="5,5"
                    />

                    {/* Ellipse */}
                    <path
                      d={structure.ellipsePoints.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                    />

                    {/* Tangent points A, B, C, D */}
                    {Object.entries(structure.points).map(([label, p]) => (
                      <g key={label}>
                        <circle
                          cx={scale2D(p.x)}
                          cy={scale2D(-p.y)}
                          r={4}
                          fill="#3b82f6"
                          stroke="white"
                          strokeWidth={2}
                        />
                        <text
                          x={scale2D(p.x)}
                          y={scale2D(-p.y) - 10}
                          textAnchor="middle"
                          fontSize="12"
                          fill="#3b82f6"
                          fontWeight="bold"
                        >
                          {label}
                        </text>
                      </g>
                    ))}

                    {/* Diagonal lines AC and BD */}
                    <line
                      x1={scale2D(structure.points.A.x)}
                      y1={scale2D(-structure.points.A.y)}
                      x2={scale2D(structure.points.C.x)}
                      y2={scale2D(-structure.points.C.y)}
                      stroke="#10b981"
                      strokeWidth={1.5}
                      strokeDasharray="3,3"
                    />
                    <line
                      x1={scale2D(structure.points.B.x)}
                      y1={scale2D(-structure.points.B.y)}
                      x2={scale2D(structure.points.D.x)}
                      y2={scale2D(-structure.points.D.y)}
                      stroke="#10b981"
                      strokeWidth={1.5}
                      strokeDasharray="3,3"
                    />

                    {/* Principal axes EG and FH */}
                    <line
                      x1={scale2D(structure.axes.E.x)}
                      y1={scale2D(-structure.axes.E.y)}
                      x2={scale2D(structure.axes.G.x)}
                      y2={scale2D(-structure.axes.G.y)}
                      stroke="#ef4444"
                      strokeWidth={2}
                    />
                    <line
                      x1={scale2D(structure.axes.F.x)}
                      y1={scale2D(-structure.axes.F.y)}
                      x2={scale2D(structure.axes.H.x)}
                      y2={scale2D(-structure.axes.H.y)}
                      stroke="#ef4444"
                      strokeWidth={2}
                    />

                    {/* Axis labels */}
                    <text x={scale2D(structure.axes.E.x)} y={scale2D(-structure.axes.E.y) - 8} textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">E</text>
                    <text x={scale2D(structure.axes.G.x)} y={scale2D(-structure.axes.G.y) - 8} textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">G</text>
                    <text x={scale2D(structure.axes.F.x) + 10} y={scale2D(-structure.axes.F.y)} textAnchor="start" fontSize="10" fill="#ef4444" fontWeight="bold">F</text>
                    <text x={scale2D(structure.axes.H.x) + 10} y={scale2D(-structure.axes.H.y)} textAnchor="start" fontSize="10" fill="#ef4444" fontWeight="bold">H</text>

                    {/* Center */}
                    <circle cx={scale2D(0)} cy={scale2D(0)} r={5} fill="#dc2626" stroke="white" strokeWidth={2} />
                    <text x={scale2D(0) + 15} y={scale2D(0) + 5} fontSize="12" fill="#dc2626" fontWeight="bold">O (渭)</text>
                  </g>
                )}

                {/* Axes */}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">x鈧?/text>
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>x鈧?/text>
              </svg>
            </div>
          ) : (
            /* 3D Ellipsoid Slices */
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                涓夊厓楂樻柉鍒嗗竷鍒囩墖锛歠(x鈧? x鈧? x鈧?= c)
              </div>

              <div className="grid grid-cols-5 gap-2">
                {sliceLevels.map((x3) => (
                  <div key={x3} className="bg-slate-50 rounded p-2">
                    <div className="text-xs text-center font-semibold text-slate-600 mb-2">
                      x鈧?= {x3}
                    </div>
                    <svg viewBox="0 0 120 120" className="w-full">
                      <rect width="120" height="120" fill="white" />
                      
                      {/* Grid */}
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#e2e8f0" strokeWidth="0.5" />
                      <line x1="60" y1="10" x2="60" y2="110" stroke="#e2e8f0" strokeWidth="0.5" />
                      
                      {/* Ellipse contours */}
                      {[1, 1.5, 2].map((level, idx) => {
                        const points = generateSliceEllipse(x3, covMatrices[covType], level);
                        const scaleFactor = 40;
                        return (
                          <path
                            key={idx}
                            d={points.map((p, i) => 
                              `${i === 0 ? 'M' : 'L'} ${60 + p.x * scaleFactor} ${60 - p.y * scaleFactor}`
                            ).join(' ') + ' Z'}
                            fill="none"
                            stroke={idx === 0 ? '#8b5cf6' : '#c4b5fd'}
                            strokeWidth={idx === 0 ? 1.5 : 0.8}
                            opacity={idx === 0 ? 1 : 0.6}
                          />
                        );
                      })}
                      
                      {/* Center point */}
                      <circle cx="60" cy="60" r="2" fill="#dc2626" />
                      
                      {/* Axes */}
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="60" y1="110" x2="60" y2="10" stroke="#94a3b8" strokeWidth="1" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matrix display */}
          <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border-2 border-indigo-300">
            <div className="text-sm font-medium text-indigo-800 mb-2">
              {showEllipseStructure ? '妞渾缁撴瀯瑕佺礌' : '鍗忔柟宸煩闃?危'}
            </div>
            <div className="text-xs text-indigo-700 bg-white rounded p-3 space-y-2">
              {showEllipseStructure ? (
                <>
                  <div><strong>鈥?妞渾涓績O锛?/strong>璐ㄥ績渭 = (渭鈧? 渭鈧?</div>
                  <div><strong>鈥?铏氱嚎鐭╁舰锛?/strong>卤蟽鏍囧噯宸瀯鎴愶紝瀹?蟽鈧侊紝楂?蟽鈧?/div>
                  <div><strong>鈥?鍒囩偣A/B/C/D锛?/strong>妞渾涓庣煩褰㈢殑4涓垏鐐?/div>
                  <div><strong>鈥?瀵硅绾緼C/BD锛?/strong>鏉′欢鏈熸湜E[X鈧亅X鈧俔鍜孍[X鈧倈X鈧乚</div>
                  <div><strong>鈥?闀胯酱EG锛?/strong>閫氳繃涓績鏈€闀跨嚎娈碉紙绗竴涓绘垚鍒嗭級</div>
                  <div><strong>鈥?鐭酱FH锛?/strong>閫氳繃涓績鏈€鐭嚎娈碉紙绗簩涓绘垚鍒嗭級</div>
                  <div className="text-purple-600 mt-2">
                    <strong>闀跨煭杞存柟鍚戝拰闀垮害闇€瑕佺壒寰佸€煎垎瑙ｏ紒</strong>
                  </div>
                </>
              ) : (
                <div className="font-mono text-xs">
                  {covType === 'identity' && (
                    <>
                      危 = [[1, 0, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 1, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 0, 1]]<br/>
                      <div className="text-purple-600 mt-2">鍗曚綅鐭╅樀鈫掑垏鐗囨槸鍦?/div>
                    </>
                  )}
                  {covType === 'diagonal' && (
                    <>
                      危 = [[4, 0, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 1, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 0, 2]]<br/>
                      <div className="text-purple-600 mt-2">瀵硅鐭╅樀鈫掑垏鐗囨槸姝ｆき鍦?/div>
                    </>
                  )}
                  {covType === 'general' && (
                    <>
                      危 = [[1.0, 0.6, -0.4],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0.6, 1.5, 1.0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.4, 1.0, 2.0]]<br/>
                      <div className="text-purple-600 mt-2">涓€鑸瀹氱煩闃碘啋鍒囩墖鏄棆杞き鍦?/div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>浜屽厓妞渾缁撴瀯</strong> 鈥?妞渾涓幝毕冪煩褰㈢浉鍒囷紝瀵硅绾夸唬琛ㄦ潯浠舵湡鏈?/li>
          <li><strong>闀胯酱鐭酱</strong> 鈥?閫氳繃鐗瑰緛鍊煎垎瑙ｅ崗鏂瑰樊鐭╅樀鑾峰緱锛屾槸PCA鐨勫熀纭€</li>
          <li><strong>涓夊厓妞悆鍒囩墖</strong> 鈥?鍥哄畾x鈧冿紝瑙傚療f(x鈧?x鈧?x鈧?c)鐨勭瓑楂樼嚎</li>
          <li><strong>鍗忔柟宸被鍨?/strong> 鈥?鍗曚綅鐭╅樀鈫掑渾锛屽瑙掔煩闃碘啋姝ｆき鍦嗭紝涓€鑸煩闃碘啋鏃嬭浆妞渾</li>
          <li><strong>宓屽缁撴瀯</strong> 鈥?涓嶅悓椹皬璺濈瀵瑰簲涓嶅悓绛夐珮绾匡紝褰㈡垚宓屽鐨勬き鍦?妞悆</li>
        </ul>
      </div>
    </div>
  );
}
