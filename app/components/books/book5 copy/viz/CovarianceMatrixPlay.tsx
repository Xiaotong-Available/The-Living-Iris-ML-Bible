'use client';
import { useState } from 'react';

export default function CovarianceMatrixPlay() {
  const [viewMode, setViewMode] = useState<'types' | 'iris' | 'labeled'>('types');
  const [ellipseType, setEllipseType] = useState<'identity' | 'scaled' | 'diagonal' | 'full'>('identity');

  // Four types of covariance matrices
  const covMatrices = {
    identity: [[1, 0], [0, 1]],
    scaled: [[2, 0], [0, 2]],
    diagonal: [[3, 0], [0, 1]],
    full: [[2, 1.5], [1.5, 2]]
  };

  // Iris covariance matrix (simplified)
  const irisCov = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  const irisInv = [
    [10.31, 6.71, 7.31, 5.74],
    [6.71, 11.06, 6.48, 6.17],
    [7.31, 6.48, 10.03, 14.51],
    [5.74, 6.17, 14.51, 27.69]
  ];

  // Three species covariance matrices
  const setosaCov = [
    [0.124, 0.097, 0.016, 0.010],
    [0.097, 0.144, 0.012, 0.011],
    [0.016, 0.012, 0.030, 0.006],
    [0.010, 0.011, 0.006, 0.011]
  ];

  const versicolorCov = [
    [0.266, 0.085, 0.183, 0.056],
    [0.085, 0.098, 0.083, 0.041],
    [0.183, 0.083, 0.221, 0.073],
    [0.056, 0.041, 0.073, 0.039]
  ];

  const virginicaCov = [
    [0.404, 0.094, 0.304, 0.049],
    [0.094, 0.104, 0.071, 0.048],
    [0.304, 0.071, 0.305, 0.049],
    [0.049, 0.048, 0.049, 0.075]
  ];

  // Generate ellipse points
  const generateEllipse = (covMatrix: number[][]) => {
    const points = [];
    const numPoints = 100;
    for (let i = 0; i <= numPoints; i++) {
      const theta = (2 * Math.PI * i) / numPoints;
      const x = Math.cos(theta);
      const y = Math.sin(theta);
      
      // Transform by covariance matrix (simplified for 2D)
      const det = covMatrix[0][0] * covMatrix[1][1] - covMatrix[0][1] * covMatrix[1][0];
      const eigenVal1 = (covMatrix[0][0] + covMatrix[1][1] + Math.sqrt((covMatrix[0][0] - covMatrix[1][1])**2 + 4*covMatrix[0][1]**2)) / 2;
      const eigenVal2 = (covMatrix[0][0] + covMatrix[1][1] - Math.sqrt((covMatrix[0][0] - covMatrix[1][1])**2 + 4*covMatrix[0][1]**2)) / 2;
      
      const angle = Math.atan2(2*covMatrix[0][1], covMatrix[0][0] - covMatrix[1][1]) / 2;
      
      const xTransformed = Math.sqrt(eigenVal1) * x * Math.cos(angle) - Math.sqrt(eigenVal2) * y * Math.sin(angle);
      const yTransformed = Math.sqrt(eigenVal1) * x * Math.sin(angle) + Math.sqrt(eigenVal2) * y * Math.cos(angle);
      
      points.push({ x: xTransformed, y: yTransformed });
    }
    return points;
  };

  const renderMatrix = (matrix: number[][], label: string, color: string) => {
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-xs">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-1 justify-center">
              {row.map((val, j) => (
                <div 
                  key={j} 
                  className={`w-14 text-center bg-white rounded p-1 text-${color}-600`}
                  style={{
                    backgroundColor: `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / Math.max(...matrix.flat().map(Math.abs)) * 0.3 + 0.1})`
                  }}
                >
                  {val.toFixed(3)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const currentEllipse = generateEllipse(covMatrices[ellipseType]);
  const svgSize = 300;
  const scale = 40;
  const centerX = svgSize / 2;
  const centerY = svgSize / 2;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鍗忔柟宸煩闃碉細鎻忚堪鏁版嵁鍒嗗竷
        </h3>
        <p className="text-sm text-slate-500">Covariance Matrix</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず鍐呭</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('types')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'types'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鍥涚妞渾绫诲瀷
              </button>
              <button
                onClick={() => setViewMode('iris')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'iris'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                楦㈠熬鑺辨暟鎹?
              </button>
              <button
                onClick={() => setViewMode('labeled')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'labeled'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                鎸夋爣绛惧垎绫?
              </button>
            </div>
          </div>

          {viewMode === 'types' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">妞渾绫诲瀷</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setEllipseType('identity')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    ellipseType === 'identity'
                      ? 'bg-blue-500 text-white' 
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  鍗曚綅鐭╅樀 (鍦?
                </button>
                <button
                  onClick={() => setEllipseType('scaled')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    ellipseType === 'scaled'
                      ? 'bg-green-500 text-white' 
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  绛夊瑙掑厓绱?
                </button>
                <button
                  onClick={() => setEllipseType('diagonal')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    ellipseType === 'diagonal'
                      ? 'bg-orange-500 text-white' 
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  涓嶇瓑瀵硅鍏冪礌
                </button>
                <button
                  onClick={() => setEllipseType('full')}
                  className={`w-full px-3 py-2 rounded text-xs ${
                    ellipseType === 'full'
                      ? 'bg-purple-500 text-white' 
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  闈炲瑙掔煩闃?
                </button>
              </div>
            </div>
          )}

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍏紡4锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-xs">
                危 = E[(蠂-E(蠂))(蠂-E(蠂))岬€]
              </div>
              <div className="mt-2">
                鈥?鏂瑰樊鍦ㄥ瑙掔嚎<br/>
                鈥?鍗忔柟宸湪闈炲瑙掔嚎<br/>
                鈥?瀵圭О鐭╅樀锛毼?= 危岬€
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'types' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  鍥涚妞渾绫诲瀷涓庡崗鏂瑰樊鐭╅樀褰㈡€?
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <svg viewBox={`0 0 ${svgSize} ${svgSize}`} className="w-full border border-slate-200 rounded">
                      {/* Grid */}
                      <line x1={centerX} y1={0} x2={centerX} y2={svgSize} stroke="#e2e8f0" strokeWidth="1" />
                      <line x1={0} y1={centerY} x2={svgSize} y2={centerY} stroke="#e2e8f0" strokeWidth="1" />
                      
                      {/* Ellipse */}
                      <path
                        d={currentEllipse.map((p, i) => 
                          `${i === 0 ? 'M' : 'L'} ${centerX + p.x * scale} ${centerY - p.y * scale}`
                        ).join(' ') + ' Z'}
                        fill={
                          ellipseType === 'identity' ? '#3b82f6' :
                          ellipseType === 'scaled' ? '#10b981' :
                          ellipseType === 'diagonal' ? '#f97316' :
                          '#a855f7'
                        }
                        fillOpacity="0.3"
                        stroke={
                          ellipseType === 'identity' ? '#3b82f6' :
                          ellipseType === 'scaled' ? '#10b981' :
                          ellipseType === 'diagonal' ? '#f97316' :
                          '#a855f7'
                        }
                        strokeWidth="2"
                      />
                      
                      {/* Center point */}
                      <circle cx={centerX} cy={centerY} r="4" fill="#ef4444" />
                      
                      {/* Axes labels */}
                      <text x={svgSize - 20} y={centerY - 10} fontSize="12" fill="#64748b">x鈧?/text>
                      <text x={centerX + 10} y={20} fontSize="12" fill="#64748b">x鈧?/text>
                    </svg>
                  </div>

                  <div className="space-y-3">
                    <div className="font-mono text-xs bg-slate-50 rounded p-3">
                      <strong>鍗忔柟宸煩闃碉細</strong>
                      <div className="mt-2 flex gap-1">
                        <div>[</div>
                        <div>
                          {covMatrices[ellipseType].map((row, i) => (
                            <div key={i} className="flex gap-2">
                              {row.map((val, j) => (
                                <div key={j} className="w-12 text-center">
                                  {val.toFixed(1)}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                        <div>]</div>
                      </div>
                    </div>

                    <div className={`bg-${
                      ellipseType === 'identity' ? 'blue' :
                      ellipseType === 'scaled' ? 'green' :
                      ellipseType === 'diagonal' ? 'orange' :
                      'purple'
                    }-50 rounded p-3 text-xs`}>
                      <strong>鐗圭偣锛?/strong>
                      <div className="mt-1">
                        {ellipseType === 'identity' && '鈥?IID锛氱嫭绔嬪悓鍒嗗竷\n鈥?鏍囧噯姝ｆ€佸垎甯僜n鈥?姝ｅ渾褰㈢姸'}
                        {ellipseType === 'scaled' && '鈥?危 = kI (k=2)\n鈥?浠嶇劧鏄疘ID\n鈥?缂╂斁鐨勫渾'}
                        {ellipseType === 'diagonal' && '鈥?瀵硅鐭╅樀\n鈥?鐙珛浣嗕笉鍚屽垎甯僜n鈥?姝ｆき鍦嗭紙杞村榻愶級'}
                        {ellipseType === 'full' && '鈥?闈炲瑙掔煩闃礬n鈥?鍙橀噺鐩稿叧\n鈥?鏃嬭浆妞渾'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'iris' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  楦㈠熬鑺卞洓鐗瑰緛鍗忔柟宸煩闃电儹鍥?
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {renderMatrix(irisCov, '危 (鍗忔柟宸煩闃?', 'blue')}
                  {renderMatrix(irisInv, '危鈦宦?(闆嗕腑鐭╅樀)', 'green')}
                </div>

                <div className="mt-4 grid md:grid-cols-4 gap-2">
                  <div className="bg-slate-50 rounded p-2 text-xs">
                    <strong>X鈧?</strong> 鑺辫惣闀垮害<br/>
                    <span className="text-slate-500">Sepal length</span>
                  </div>
                  <div className="bg-slate-50 rounded p-2 text-xs">
                    <strong>X鈧?</strong> 鑺辫惣瀹藉害<br/>
                    <span className="text-slate-500">Sepal width</span>
                  </div>
                  <div className="bg-slate-50 rounded p-2 text-xs">
                    <strong>X鈧?</strong> 鑺辩摚闀垮害<br/>
                    <span className="text-slate-500">Petal length</span>
                  </div>
                  <div className="bg-slate-50 rounded p-2 text-xs">
                    <strong>X鈧?</strong> 鑺辩摚瀹藉害<br/>
                    <span className="text-slate-500">Petal width</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'labeled' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  涓変釜鍝佺鐨勫崗鏂瑰樊鐭╅樀瀵规瘮
                </div>

                <div className="space-y-4">
                  {renderMatrix(setosaCov, '危鈧?(Setosa - 灞遍涪灏?', 'blue')}
                  {renderMatrix(versicolorCov, '危鈧?(Versicolor - 鍙樿壊楦㈠熬)', 'green')}
                  {renderMatrix(virginicaCov, '危鈧?(Virginica - 缁村悏灏间簹楦㈠熬)', 'purple')}
                </div>

                <div className="mt-4 bg-amber-50 rounded p-3 text-xs text-amber-700">
                  <strong>瑙傚療锛?/strong>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>涓嶅悓鍝佺鏈変笉鍚岀殑鍗忔柟宸煩闃?/li>
                    <li>Setosa鐨勬柟宸櫘閬嶈緝灏忥紙鏇撮泦涓級</li>
                    <li>Virginica鐨勬柟宸櫘閬嶈緝澶э紙鏇村垎鏁ｏ級</li>
                    <li>杩欎负鍒嗙被绠楁硶鎻愪緵浜嗕緷鎹?/li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>瀵硅鍏冪礌</strong> 鈥?鏂瑰樊锛屾弿杩板悇鐗瑰緛鐨勭鏁ｅ害</li>
          <li><strong>闈炲瑙掑厓绱?/strong> 鈥?鍗忔柟宸紝钑村惈鎴愬鐗瑰緛鐨勭浉鍏虫€?/li>
          <li><strong>瀵圭О鐭╅樀</strong> 鈥?危 = 危岬€锛屽崗鏂瑰樊鐭╅樀鎬绘槸瀵圭О鐨?/li>
          <li><strong>鍥涚绫诲瀷</strong> 鈥?浠嶪ID鍦嗗埌涓€鑸棆杞き鍦嗭紝褰㈡€佸悇寮?/li>
          <li><strong>鏍兼媺濮嗙煩闃?/strong> 鈥?鍗忔柟宸煩闃靛彲瑙嗕负鐗规畩鐨勬牸鎷夊鐭╅樀</li>
          <li><strong>闆嗕腑鐭╅樀</strong> 鈥?危鈦宦瑰湪澶氬厓楂樻柉鍒嗗竷PDF涓娇鐢?/li>
        </ul>
      </div>
    </div>
  );
}
