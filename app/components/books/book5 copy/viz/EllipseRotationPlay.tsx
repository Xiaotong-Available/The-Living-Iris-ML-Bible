'use client';
import { useState } from 'react';

export default function EllipseRotationPlay() {
  const [sigma1, setSigma1] = useState(2);
  const [sigma2, setSigma2] = useState(1);
  const [rho, setRho] = useState(0.7);
  const [showProjection, setShowProjection] = useState(false);

  const width = 450, height = 450;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Calculate eigenvalues and eigenvectors
  const calculateEigen = () => {
    const s1_sq = sigma1 * sigma1;
    const s2_sq = sigma2 * sigma2;
    const cov12 = rho * sigma1 * sigma2;
    
    // Eigenvalues using formula from textbook
    const trace = s1_sq + s2_sq;
    const det = s1_sq * s2_sq * (1 - rho * rho);
    const discriminant = Math.sqrt(trace * trace - 4 * det);
    
    const lambda1 = (trace + discriminant) / 2;
    const lambda2 = (trace - discriminant) / 2;
    
    // Rotation angle from textbook formula (41)
    const theta = 0.5 * Math.atan2(2 * rho * sigma1 * sigma2, s1_sq - s2_sq);
    
    // Eigenvectors
    const v1 = [Math.cos(theta), Math.sin(theta)];
    const v2 = [-Math.sin(theta), Math.cos(theta)];
    
    return { lambda1, lambda2, v1, v2, theta, trace, det };
  };

  const { lambda1, lambda2, v1, v2, theta, trace, det } = calculateEigen();

  // Generate ellipse points
  const generateEllipse = () => {
    const points = [];
    const numPoints = 50;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const xLocal = sigma1 * Math.cos(angle);
      const yLocal = sigma2 * Math.sin(angle);
      
      const x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
      const y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      
      points.push({ x, y });
    }
    
    return points;
  };

  // Generate sample points for projection visualization
  const generateSamplePoints = () => {
    const points = [];
    const numPoints = 30;
    
    for (let i = 0; i < numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const r = 0.8 * (0.7 + 0.3 * Math.random());
      const xLocal = r * sigma1 * Math.cos(angle);
      const yLocal = r * sigma2 * Math.sin(angle);
      
      const x = xLocal * Math.cos(theta) - yLocal * Math.sin(theta);
      const y = xLocal * Math.sin(theta) + yLocal * Math.cos(theta);
      
      // Project onto v1
      const proj = x * v1[0] + y * v1[1];
      const projX = proj * v1[0];
      const projY = proj * v1[1];
      
      points.push({ x, y, projX, projY });
    }
    
    return points;
  };

  const scale2D = (val: number, range: number = 3.5) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const ellipsePoints = generateEllipse();
  const samplePoints = showProjection ? generateSamplePoints() : [];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攧 骞崇Щ 鈫?鏃嬭浆锛氭き鍦嗙殑鐗瑰緛鍊煎垎瑙?
        </h3>
        <p className="text-sm text-slate-500">Translate 鈫?Rotate: Eigendecomposition of Ellipse</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                  step="0.05"
                  value={rho}
                  onChange={(e) => setRho(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={showProjection}
                onChange={(e) => setShowProjection(e.target.checked)}
              />
              鏄剧ず鎶曞奖
            </label>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-1">
              <div><strong>鐗瑰緛鍊硷細</strong></div>
              <div>位鈧?= {lambda1.toFixed(3)}</div>
              <div>位鈧?= {lambda2.toFixed(3)}</div>
              <div className="mt-2"><strong>鏃嬭浆瑙掑害锛?/strong></div>
              <div>胃 = {(theta * 180 / Math.PI).toFixed(1)}掳</div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700 space-y-1">
              <div><strong>楠岃瘉鍏崇郴锛?/strong></div>
              <div>位鈧?位鈧?= {(lambda1+lambda2).toFixed(3)}</div>
              <div>蟽鈧伮?蟽鈧偮?= {(sigma1*sigma1+sigma2*sigma2).toFixed(3)}</div>
              <div className="text-green-600">鉁?杩圭浉绛?/div>
              <div className="mt-2">位鈧伮肺烩倐 = {(lambda1*lambda2).toFixed(3)}</div>
              <div>|危| = {det.toFixed(3)}</div>
              <div className="text-green-600">鉁?琛屽垪寮忕浉绛?/div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              妞渾鏃嬭浆瑙掑害 胃 = {(theta * 180 / Math.PI).toFixed(1)}掳
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-rotation" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                </marker>
              </defs>

              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-rotation)" />

              {/* Ellipse */}
              <path
                d={ellipsePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                ).join(' ') + ' Z'}
                fill="rgba(59, 130, 246, 0.1)"
                stroke="#3b82f6"
                strokeWidth={2}
              />

              {/* Sample points and projections */}
              {showProjection && samplePoints.map((p, i) => (
                <g key={i}>
                  <line
                    x1={scale2D(p.x)}
                    y1={scale2D(-p.y)}
                    x2={scale2D(p.projX)}
                    y2={scale2D(-p.projY)}
                    stroke="#94a3b8"
                    strokeWidth={0.5}
                    strokeDasharray="2,2"
                  />
                  <circle
                    cx={scale2D(p.x)}
                    cy={scale2D(-p.y)}
                    r={2}
                    fill="#3b82f6"
                    opacity={0.6}
                  />
                  <circle
                    cx={scale2D(p.projX)}
                    cy={scale2D(-p.projY)}
                    r={2}
                    fill="#10b981"
                  />
                </g>
              ))}

              {/* Principal axes (eigenvectors) with arrows */}
              <line
                x1={scale2D(-Math.sqrt(lambda1) * v1[0])}
                y1={scale2D(Math.sqrt(lambda1) * v1[1])}
                x2={scale2D(Math.sqrt(lambda1) * v1[0] * 0.9)}
                y2={scale2D(-Math.sqrt(lambda1) * v1[1] * 0.9)}
                stroke="#ef4444"
                strokeWidth={3}
                markerEnd="url(#arrowhead)"
              />
              <line
                x1={scale2D(-Math.sqrt(lambda2) * v2[0])}
                y1={scale2D(Math.sqrt(lambda2) * v2[1])}
                x2={scale2D(Math.sqrt(lambda2) * v2[0] * 0.9)}
                y2={scale2D(-Math.sqrt(lambda2) * v2[1] * 0.9)}
                stroke="#ef4444"
                strokeWidth={3}
                markerEnd="url(#arrowhead)"
              />

              {/* Labels for eigenvectors */}
              <text 
                x={scale2D(Math.sqrt(lambda1) * v1[0])} 
                y={scale2D(-Math.sqrt(lambda1) * v1[1]) - 10} 
                fontSize="12" 
                fill="#ef4444" 
                fontWeight="bold"
                textAnchor="middle"
              >
                v鈧?(鈭毼烩倎 = {Math.sqrt(lambda1).toFixed(2)})
              </text>
              <text 
                x={scale2D(Math.sqrt(lambda2) * v2[0])} 
                y={scale2D(-Math.sqrt(lambda2) * v2[1]) - 10} 
                fontSize="12" 
                fill="#ef4444" 
                fontWeight="bold"
                textAnchor="middle"
              >
                v鈧?(鈭毼烩倐 = {Math.sqrt(lambda2).toFixed(2)})
              </text>

              {/* Angle arc */}
              {Math.abs(theta) > 0.05 && (
                <>
                  <path
                    d={`M ${scale2D(0.8)} ${scale2D(0)} A 80 80 0 0 ${theta > 0 ? 1 : 0} ${scale2D(0.8 * Math.cos(theta))} ${scale2D(-0.8 * Math.sin(theta))}`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={2}
                  />
                  <text
                    x={scale2D(1)}
                    y={scale2D(theta > 0 ? -0.3 : 0.3)}
                    fontSize="11"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    胃
                  </text>
                </>
              )}

              {/* Center point */}
              <circle
                cx={scale2D(0)}
                cy={scale2D(0)}
                r={4}
                fill="#dc2626"
                stroke="white"
                strokeWidth={2}
              />

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
              
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">x鈧?/text>
              <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>x鈧?/text>
            </svg>
          </div>

          {/* Formula display */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-200">
              <div className="text-sm font-medium text-red-800 mb-2">鏃嬭浆瑙掑害鍏紡</div>
              <div className="text-xs text-red-700 font-mono bg-white rounded p-2">
                胃 = 陆路arctan(2蟻蟽鈧佅冣倐 / (蟽鈧伮?蟽鈧偮?)
              </div>
              <div className="text-xs text-red-600 mt-2">
                鈥?蟽鈧?蟽鈧備笖蟻{'>'}0 鈫?胃=45掳<br/>
                鈥?蟽鈧?蟽鈧備笖蟻{'<'}0 鈫?胃=-45掳<br/>
                鈥?蟻=0 鈫?胃=0掳锛堟妞渾锛?
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
              <div className="text-sm font-medium text-green-800 mb-2">鐗瑰緛鍊煎叕寮?/div>
              <div className="text-xs text-green-700 font-mono bg-white rounded p-2">
                位鈧?鈧?= (蟽鈧伮?蟽鈧偮?/2 卤 鈭毼?
              </div>
              <div className="text-xs text-green-600 mt-2">
                螖 = ((蟽鈧伮?蟽鈧偮?/2)虏 + (蟻蟽鈧佅冣倐)虏<br/>
                鈥?位鈧? 闀胯酱鏂瑰悜鐨勬柟宸?br/>
                鈥?位鈧? 鐭酱鏂瑰悜鐨勬柟宸?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鐗瑰緛鍚戦噺v鈧? v鈧?/strong> 鈥?鍒嗗埆鎸囧悜妞渾鐨勯暱杞村拰鐭酱鏂瑰悜锛堜富鎴愬垎鏂瑰悜锛?/li>
          <li><strong>鐗瑰緛鍊嘉烩倎, 位鈧?/strong> 鈥?鎶曞奖鍒皏鈧? v鈧傛柟鍚戠殑鏂瑰樊锛屸垰位鈧佸拰鈭毼烩倐鏄崐杞撮暱搴?/li>
          <li><strong>鏃嬭浆瑙掑害胃</strong> 鈥?鐢毕冣倎, 蟽鈧傚拰蟻鍏卞悓鍐冲畾锛屽綋蟽鈧?蟽鈧傛椂绠€鍖栦负卤45掳</li>
          <li><strong>杩圭浉绛?/strong> 鈥?位鈧?位鈧?= 蟽鈧伮?蟽鈧偮诧紙鐗瑰緛鍊间箣鍜?鏂瑰樊涔嬪拰锛?/li>
          <li><strong>琛屽垪寮忕浉绛?/strong> 鈥?位鈧伮肺烩倐 = |危| = 蟽鈧伮蚕冣倐虏(1-蟻虏)锛堢壒寰佸€间箣绉?琛屽垪寮忥級</li>
          <li><strong>鎶曞奖鏈€澶ф柟宸?/strong> 鈥?鍚憊鈧佹姇褰卞緱鍒扮殑闅忔満鍙橀噺鏂瑰樊鏈€澶э紙位鈧侊級锛岃繖鏄疨CA鐨勬牳蹇冩€濇兂</li>
        </ul>
      </div>
    </div>
  );
}
