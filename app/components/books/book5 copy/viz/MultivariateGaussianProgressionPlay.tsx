'use client';
import { useState } from 'react';

export default function MultivariateGaussianProgressionPlay() {
  const [dimension, setDimension] = useState<1 | 2 | 3>(2);
  const [rho, setRho] = useState(0.7071); // Default: 45 degrees

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const correlationPresets = [
    { angle: 0, rho: 1, label: '0掳', disabled: true },
    { angle: 30, rho: 0.8660, label: '30掳' },
    { angle: 45, rho: 0.7071, label: '45掳' },
    { angle: 60, rho: 0.5, label: '60掳' },
    { angle: 90, rho: 0, label: '90掳' },
    { angle: 120, rho: -0.5, label: '120掳' },
    { angle: 135, rho: -0.7071, label: '135掳' },
    { angle: 150, rho: -0.8660, label: '150掳' },
    { angle: 180, rho: -1, label: '180掳', disabled: true }
  ];

  // Generate 1D Gaussian curve
  const generate1DGaussian = () => {
    const points = [];
    const numPoints = 200;
    for (let i = 0; i <= numPoints; i++) {
      const x = -4 + (8 * i) / numPoints;
      const y = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * x * x);
      points.push({ x, y });
    }
    return points;
  };

  // Generate 2D Gaussian ellipse
  const generate2DEllipse = (rho: number, level: number = 1) => {
    const points = [];
    const numPoints = 100;
    const det = 1 - rho * rho;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const a = level / Math.sqrt(det);
      const b = level / Math.sqrt(det);
      
      const rotAngle = Math.atan2(2 * rho, 0) / 2;
      
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      points.push({ x: xRot, y: yRot });
    }
    
    return points;
  };

  const scale1DX = (x: number) => margin.left + ((x + 4) / 8) * chartW;
  const scale1DY = (y: number) => margin.top + chartH - (y * chartH * 2);

  const scale2D = (val: number, range: number = 3) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 浠庝竴鍏冨埌澶氬厓楂樻柉鍒嗗竷
        </h3>
        <p className="text-sm text-slate-500">Progression from Univariate to Multivariate Gaussian</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">閫夋嫨缁村害</h4>
            <div className="space-y-2">
              <button
                onClick={() => setDimension(1)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 1 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                涓€鍏?(D=1)
              </button>
              <button
                onClick={() => setDimension(2)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 2 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                浜屽厓 (D=2)
              </button>
              <button
                onClick={() => setDimension(3)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  dimension === 3 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                涓夊厓 (D=3)
              </button>
            </div>
          </div>

          {dimension === 2 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鐩稿叧绯绘暟 蟻</h4>
              <div className="space-y-2">
                {correlationPresets.map((preset) => (
                  <button
                    key={preset.angle}
                    onClick={() => !preset.disabled && setRho(preset.rho)}
                    disabled={preset.disabled}
                    className={`w-full px-2 py-1 rounded text-xs ${
                      Math.abs(rho - preset.rho) < 0.01
                        ? 'bg-blue-500 text-white font-semibold'
                        : preset.disabled
                        ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    胃={preset.label}, 蟻={preset.rho.toFixed(4)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-1">
              <div><strong>璇存槑锛?/strong></div>
              {dimension === 1 && <div>涓€鍏冮珮鏂細閽熷舰鏇茬嚎</div>}
              {dimension === 2 && <div>浜屽厓楂樻柉锛氭き鍦嗙瓑楂樼嚎</div>}
              {dimension === 3 && <div>涓夊厓楂樻柉锛氭き鐞冪粨鏋?/div>}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              {dimension === 1 && 'f(x) = (1/鈭?2蟺)) 路 exp(-x虏/2)'}
              {dimension === 2 && `f(x鈧? x鈧? with 蟻 = ${rho.toFixed(4)}`}
              {dimension === 3 && 'f(x鈧? x鈧? x鈧? - 妞悆鍒囩墖'}
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-mvg" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-mvg)" />

              {/* Dimension 1: 1D Gaussian */}
              {dimension === 1 && (
                <g>
                  <path
                    d={generate1DGaussian().map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${scale1DX(p.x)} ${scale1DY(p.y)}`
                    ).join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <line
                    x1={scale1DX(-1)}
                    y1={margin.top}
                    x2={scale1DX(-1)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <line
                    x1={scale1DX(1)}
                    y1={margin.top}
                    x2={scale1DX(1)}
                    y2={margin.top + chartH}
                    stroke="#ef4444"
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <text x={scale1DX(-1)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="10" fill="#ef4444">
                    渭-蟽
                  </text>
                  <text x={scale1DX(1)} y={margin.top + chartH + 15} textAnchor="middle" fontSize="10" fill="#ef4444">
                    渭+蟽
                  </text>
                </g>
              )}

              {/* Dimension 2: 2D Gaussian Ellipse */}
              {dimension === 2 && (
                <g>
                  {[1, 2, 3].map(level => (
                    <path
                      key={level}
                      d={generate2DEllipse(rho, level).map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke={level === 1 ? '#3b82f6' : '#94a3b8'}
                      strokeWidth={level === 1 ? 2 : 1}
                      opacity={level === 1 ? 1 : 0.5}
                    />
                  ))}
                  <circle
                    cx={scale2D(0)}
                    cy={scale2D(0)}
                    r={4}
                    fill="#ef4444"
                    stroke="white"
                    strokeWidth={2}
                  />
                  {rho === 0 && (
                    <>
                      <rect
                        x={scale2D(-1)}
                        y={scale2D(-1)}
                        width={scale2D(1) - scale2D(-1)}
                        height={scale2D(1) - scale2D(-1)}
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth={1.5}
                        strokeDasharray="5,5"
                      />
                    </>
                  )}
                </g>
              )}

              {/* Dimension 3: 3D Gaussian Slices */}
              {dimension === 3 && (
                <g>
                  {[-1, -0.5, 0, 0.5, 1].map((z, idx) => {
                    const radius = 50 * Math.exp(-0.5 * z * z);
                    const cx = margin.left + chartW / 2;
                    const cy = margin.top + chartH / 2 - z * 60;
                    return (
                      <g key={idx}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={radius}
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth={1.5}
                          opacity={0.6}
                        />
                        <text x={cx + radius + 10} y={cy + 4} fontSize="10" fill="#64748b">
                          x鈧?{z.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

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

              {/* Labels */}
              <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">
                {dimension === 1 ? 'x' : dimension === 2 ? 'x鈧? : 'x鈧?}
              </text>
              {dimension >= 2 && (
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold"
                  transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>
                  {dimension === 2 ? 'x鈧? : 'x鈧?}
                </text>
              )}
            </svg>
          </div>

          {/* Matrix notation */}
          <div className="mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-300">
            <div className="text-sm font-medium text-purple-800 mb-2">鐭╅樀琛ㄧず</div>
            <div className="text-xs text-purple-700 font-mono bg-white rounded p-3 space-y-2">
              {dimension === 1 && (
                <>
                  <div>f(x) = (1/鈭?2蟺蟽虏)) 路 exp(-(x-渭)虏/(2蟽虏))</div>
                  <div className="mt-2 text-purple-600">鍙傛暟鏁伴噺: 2涓?(渭, 蟽)</div>
                </>
              )}
              {dimension === 2 && (
                <>
                  <div>f(x) = (1/(2蟺|危|^(1/2))) 路 exp(-陆(x-渭)岬€危鈦宦?x-渭))</div>
                  <div className="mt-2">
                    渭 = [渭鈧? 渭鈧俔岬€
                  </div>
                  <div>
                    危 = [蟽鈧伮?  蟻蟽鈧佅冣倐]<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;[蟻蟽鈧佅冣倐, 蟽鈧偮瞉
                  </div>
                  <div className="mt-2 text-purple-600">鍙傛暟鏁伴噺: 5涓?(渭鈧? 渭鈧? 蟽鈧? 蟽鈧? 蟻)</div>
                </>
              )}
              {dimension === 3 && (
                <>
                  <div>f(x) = (1/((2蟺)^(3/2)|危|^(1/2))) 路 exp(-陆(x-渭)岬€危鈦宦?x-渭))</div>
                  <div className="mt-2">
                    渭 = [渭鈧? 渭鈧? 渭鈧僝岬€
                  </div>
                  <div>
                    危 = 3脳3 瀵圭О鐭╅樀
                  </div>
                  <div className="mt-2 text-purple-600">鍙傛暟鏁伴噺: 9涓?(3涓?+ 6涓ｇ嫭绔嬪厓绱?</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>缁村害瓒婇珮锛屼唬鏁拌〃杈惧紡瓒婂鏉?/strong> 鈥?涓夊厓浠ヤ笂鏃犳硶鎵嬪啓灞曞紑</li>
          <li><strong>鐭╅樀琛ㄧず缁熶竴绠€娲?/strong> 鈥?鏃犺澶氬皯缁达紝鍏紡褰㈠紡鐩稿悓</li>
          <li><strong>鍑犱綍褰㈡€?/strong>: 1D閽熷舰 鈫?2D妞渾 鈫?3D妞悆 鈫?D缁磋秴妞悆</li>
          <li><strong>鍙傛暟澧為暱</strong>: D缁撮渶瑕?D + D(D+1)/2 涓弬鏁?(璐ㄥ績 + 鍗忔柟宸煩闃?</li>
          <li><strong>蟻=卤1鏃跺寮?/strong> 鈥?鍗忔柟宸煩闃典笉鍙€嗭紝PDF鏃犲畾涔?/li>
        </ul>
      </div>
    </div>
  );
}
