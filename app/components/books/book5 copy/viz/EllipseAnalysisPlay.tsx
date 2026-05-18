'use client';
import { useState, useMemo } from 'react';

export default function EllipseAnalysisPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(2);
  const [rho, setRho] = useState(0.75);
  const [showRectangle, setShowRectangle] = useState(true);
  const [showTangentPoints, setShowTangentPoints] = useState(true);
  const [showAxes, setShowAxes] = useState(false);
  const [ellipseLevel, setEllipseLevel] = useState(1);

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

  // Generate ellipse points using parametric form
  const ellipsePoints = useMemo(() => {
    const points = [];
    const numPoints = 200;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      
      // Standard ellipse parametric form
      const t = Math.sqrt(ellipseLevel);
      const cosTheta = Math.cos(angle);
      const sinTheta = Math.sin(angle);
      
      // Transform considering correlation
      const det = 1 - rho * rho;
      const a = sigmaX / Math.sqrt(det);
      const b = sigmaY / Math.sqrt(det);
      
      // Rotation angle
      const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
      
      // Local coordinates
      const xLocal = t * a * cosTheta;
      const yLocal = t * b * sinTheta;
      
      // Rotate
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      // Translate to center
      const x = muX + xRot;
      const y = muY + yRot;
      
      points.push({ x, y });
    }
    
    return points;
  }, [muX, muY, sigmaX, sigmaY, rho, ellipseLevel]);

  // Rectangle corners (tangent rectangle)
  const rectangleCorners = useMemo(() => {
    return {
      left: muX - sigmaX,
      right: muX + sigmaX,
      top: muY + sigmaY,
      bottom: muY - sigmaY
    };
  }, [muX, muY, sigmaX, sigmaY]);

  // Four tangent points
  const tangentPoints = useMemo(() => {
    const A = { x: muX + rho * sigmaX, y: muY + sigmaY, label: 'A' };
    const B = { x: muX + sigmaX, y: muY + rho * sigmaY, label: 'B' };
    const C = { x: muX - rho * sigmaX, y: muY - sigmaY, label: 'C' };
    const D = { x: muX - sigmaX, y: muY - rho * sigmaY, label: 'D' };
    return [A, B, C, D];
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Major and minor axes
  const axes = useMemo(() => {
    const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
    
    // Major axis length
    const lambda1 = (sigmaX * sigmaX + sigmaY * sigmaY) / 2 + 
                    Math.sqrt(Math.pow((sigmaX * sigmaX - sigmaY * sigmaY) / 2, 2) + Math.pow(rho * sigmaX * sigmaY, 2));
    const majorLen = Math.sqrt(lambda1 * ellipseLevel);
    
    // Minor axis length
    const lambda2 = (sigmaX * sigmaX + sigmaY * sigmaY) / 2 - 
                    Math.sqrt(Math.pow((sigmaX * sigmaX - sigmaY * sigmaY) / 2, 2) + Math.pow(rho * sigmaX * sigmaY, 2));
    const minorLen = Math.sqrt(lambda2 * ellipseLevel);
    
    return {
      major: {
        start: { 
          x: muX - majorLen * Math.cos(rotAngle), 
          y: muY - majorLen * Math.sin(rotAngle) 
        },
        end: { 
          x: muX + majorLen * Math.cos(rotAngle), 
          y: muY + majorLen * Math.sin(rotAngle) 
        }
      },
      minor: {
        start: { 
          x: muX + minorLen * Math.sin(rotAngle), 
          y: muY - minorLen * Math.cos(rotAngle) 
        },
        end: { 
          x: muX - minorLen * Math.sin(rotAngle), 
          y: muY + minorLen * Math.cos(rotAngle) 
        }
      },
      angle: rotAngle * 180 / Math.PI
    };
  }, [muX, muY, sigmaX, sigmaY, rho, ellipseLevel]);

  // Angle theta for visualization
  const theta = Math.atan2(rho * sigmaY, sigmaX);
  const thetaDeg = theta * 180 / Math.PI;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          猸?鐢ㄦき鍦嗚В鍓栦簩鍏冮珮鏂垎甯?
        </h3>
        <p className="text-sm text-slate-500">Dissecting Bivariate Gaussian with Ellipse</p>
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
                  min="-2"
                  max="2"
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
                  min="-2"
                  max="2"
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
                {rho > 0 ? '姝ｇ浉鍏?(涓滃寳鍊炬枩)' : rho < 0 ? '璐熺浉鍏?(瑗垮寳鍊炬枩)' : '鐙珛 (姝ｆき鍦?'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">妞渾澶у皬</h4>
            <div>
              <label className="text-xs text-slate-600">G(x,y) = {ellipseLevel}</label>
              <input
                type="range"
                min="1"
                max="4"
                step="1"
                value={ellipseLevel}
                onChange={(e) => setEllipseLevel(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center text-slate-500 mt-1">
                {ellipseLevel === 1 && '渭 卤 蟽 姘村钩'}
                {ellipseLevel === 2 && '渭 卤 鈭?蟽 姘村钩'}
                {ellipseLevel === 3 && '渭 卤 鈭?蟽 姘村钩'}
                {ellipseLevel === 4 && '渭 卤 2蟽 姘村钩'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showRectangle}
                  onChange={(e) => setShowRectangle(e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <span className="text-sm">鐩稿垏鐭╁舰</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTangentPoints}
                  onChange={(e) => setShowTangentPoints(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-sm">鍥涗釜鍒囩偣</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={(e) => setShowAxes(e.target.checked)}
                  className="w-4 h-4 accent-red-500"
                />
                <span className="text-sm">闀胯酱鐭酱</span>
              </label>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">鐭╁舰灏哄</div>
            <div className="text-xs text-orange-700 space-y-1 font-mono">
              <div>瀹藉害: 2蟽_X = {(2 * sigmaX).toFixed(2)}</div>
              <div>楂樺害: 2蟽_Y = {(2 * sigmaY).toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">鍒囩偣瑙掑害 胃</div>
            <div className="text-xs text-amber-700 space-y-1">
              <div className="font-mono">tan(胃) = 蟻蟽_Y / 蟽_X</div>
              <div className="font-mono">胃 = {thetaDeg.toFixed(1)}掳</div>
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              妞渾涓庣浉鍒囩煩褰?
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-ellipse" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                </marker>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-ellipse)" />

              {/* Tangent rectangle */}
              {showRectangle && (
                <>
                  <rect
                    x={scaleX(rectangleCorners.left)}
                    y={scaleY(rectangleCorners.top)}
                    width={scaleX(rectangleCorners.right) - scaleX(rectangleCorners.left)}
                    height={scaleY(rectangleCorners.bottom) - scaleY(rectangleCorners.top)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="5,5"
                  />
                  
                  {/* Rectangle dimensions */}
                  <text
                    x={(scaleX(rectangleCorners.left) + scaleX(rectangleCorners.right)) / 2}
                    y={scaleY(rectangleCorners.bottom) + 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    2蟽_X = {(2 * sigmaX).toFixed(2)}
                  </text>
                  <text
                    x={scaleX(rectangleCorners.left) - 10}
                    y={(scaleY(rectangleCorners.top) + scaleY(rectangleCorners.bottom)) / 2}
                    textAnchor="end"
                    fontSize="11"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    2蟽_Y = {(2 * sigmaY).toFixed(2)}
                  </text>
                </>
              )}

              {/* Ellipse */}
              <path
                d={ellipsePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                ).join(' ') + ' Z'}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth={3}
              />

              {/* Major and minor axes */}
              {showAxes && (
                <>
                  <line
                    x1={scaleX(axes.major.start.x)}
                    y1={scaleY(axes.major.start.y)}
                    x2={scaleX(axes.major.end.x)}
                    y2={scaleY(axes.major.end.y)}
                    stroke="#dc2626"
                    strokeWidth={2}
                    markerEnd="url(#arrowhead)"
                  />
                  <line
                    x1={scaleX(axes.minor.start.x)}
                    y1={scaleY(axes.minor.start.y)}
                    x2={scaleX(axes.minor.end.x)}
                    y2={scaleY(axes.minor.end.y)}
                    stroke="#dc2626"
                    strokeWidth={2}
                    markerEnd="url(#arrowhead)"
                  />
                  <text
                    x={scaleX(axes.major.end.x) + 10}
                    y={scaleY(axes.major.end.y)}
                    fontSize="11"
                    fill="#dc2626"
                    fontWeight="bold"
                  >
                    闀胯酱
                  </text>
                  <text
                    x={scaleX(axes.minor.end.x) + 10}
                    y={scaleY(axes.minor.end.y)}
                    fontSize="11"
                    fill="#dc2626"
                    fontWeight="bold"
                  >
                    鐭酱
                  </text>
                </>
              )}

              {/* Tangent points */}
              {showTangentPoints && tangentPoints.map((p, i) => (
                <g key={i}>
                  <circle
                    cx={scaleX(p.x)}
                    cy={scaleY(p.y)}
                    r={5}
                    fill="#ef4444"
                  />
                  <text
                    x={scaleX(p.x) + 10}
                    y={scaleY(p.y) - 10}
                    fontSize="12"
                    fill="#ef4444"
                    fontWeight="bold"
                  >
                    {p.label}
                  </text>
                </g>
              ))}

              {/* Center point */}
              <circle
                cx={scaleX(muX)}
                cy={scaleY(muY)}
                r={4}
                fill="#1e40af"
              />
              <text
                x={scaleX(muX) + 10}
                y={scaleY(muY) - 10}
                fontSize="11"
                fill="#1e40af"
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
            </svg>
          </div>

          {/* Tangent points formula */}
          {showTangentPoints && (
            <div className="mt-4 bg-red-50 rounded-lg p-4">
              <div className="text-sm font-medium text-red-700 mb-2">鍥涗釜鍒囩偣鍧愭爣</div>
              <div className="grid grid-cols-2 gap-2 text-xs text-red-600 font-mono">
                <div>A: ({(muX + rho * sigmaX).toFixed(2)}, {(muY + sigmaY).toFixed(2)})</div>
                <div>B: ({(muX + sigmaX).toFixed(2)}, {(muY + rho * sigmaY).toFixed(2)})</div>
                <div>C: ({(muX - rho * sigmaX).toFixed(2)}, {(muY - sigmaY).toFixed(2)})</div>
                <div>D: ({(muX - sigmaX).toFixed(2)}, {(muY - rho * sigmaY).toFixed(2)})</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>妞渾涓庝簩鍏冮珮鏂垎甯冪殑鍏崇郴锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>妞渾鏂圭▼锛?/strong>浠?G(x,y) = 甯告暟锛屽緱鍒颁竴绯诲垪鍚屽績妞渾</li>
          <li><strong>鐩稿垏鐭╁舰锛?/strong>妞渾涓庨暱 2蟽_X銆佸 2蟽_Y 鐨勭煩褰㈢浉鍒囷紙銆婃暟瀛﹁绱犮€嬬9绔狅級</li>
          <li><strong>鍥涗釜鍒囩偣锛?/strong>鍒囩偣浣嶇疆鐢?(渭, 蟽, 蟻) 鍞竴纭畾</li>
          <li><strong>蟻 鐨勪綔鐢細</strong>蟻 > 0 姝ｇ浉鍏筹紙涓滃寳鍊炬枩锛夛紝蟻 < 0 璐熺浉鍏筹紙瑗垮寳鍊炬枩锛夛紝蟻 = 0 姝ｆき鍦?/li>
          <li><strong>椹皬璺濈锛?/strong>鈭欸(x,y) 鏄偣 (x,y) 鍒颁腑蹇冪殑椹皬璺濈</li>
          <li><strong>闀跨煭杞达細</strong>涓庡崗鏂瑰樊鐭╅樀鐨勭壒寰佸€煎拰鐗瑰緛鍚戦噺鐩稿叧锛圥CA 鍩虹锛?/li>
        </ul>
      </div>
    </div>
  );
}
