'use client';

import React, { useState, useMemo } from 'react';

export default function IrisReverseConditionalPlay() {
  const [classLabel, setClassLabel] = useState<number>(0); // 0: Setosa, 1: Versicolor, 2: Virginica
  
  // Real iris data statistics (approximate)
  const irisStats = {
    sepalLength: [
      { mean: 5.006, std: 0.352, color: '#ef4444', name: 'Setosa' },
      { mean: 5.936, std: 0.516, color: '#3b82f6', name: 'Versicolor' },
      { mean: 6.588, std: 0.636, color: '#64748b', name: 'Virginica' }
    ],
    sepalWidth: [
      { mean: 3.428, std: 0.379, color: '#ef4444', name: 'Setosa' },
      { mean: 2.770, std: 0.314, color: '#3b82f6', name: 'Versicolor' },
      { mean: 2.974, std: 0.322, color: '#64748b', name: 'Virginica' }
    ]
  };

  const gaussianPDF = (x: number, mean: number, std: number): number => {
    const z = (x - mean) / std;
    return (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
  };

  const x1Range = useMemo(() => {
    const points: number[] = [];
    for (let x = 4; x <= 8; x += 0.05) {
      points.push(x);
    }
    return points;
  }, []);

  const x2Range = useMemo(() => {
    const points: number[] = [];
    for (let x = 1.5; x <= 5; x += 0.05) {
      points.push(x);
    }
    return points;
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 rounded-xl p-6 shadow-lg border-2 border-rose-200">
      <h3 className="text-xl font-bold text-rose-800 mb-4 text-center">
        馃尭 楦㈠熬鑺卞弽鍚戞渚嬶細缁欏畾鏍囩锛屾眰鐗瑰緛鍒嗗竷
      </h3>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Class selector and 3D-like view */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="text-sm font-bold text-slate-700 mb-3">閫夋嫨楦㈠熬鑺卞垎绫?Y = C<sub>i</sub></h4>
            <div className="grid grid-cols-3 gap-2">
              {irisStats.sepalLength.map((stat, idx) => (
                <button
                  key={idx}
                  onClick={() => setClassLabel(idx)}
                  className={`px-4 py-3 rounded-lg text-sm font-bold transition ${
                    classLabel === idx
                      ? 'ring-2 ring-offset-2'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: classLabel === idx ? stat.color : `${stat.color}40`,
                    color: classLabel === idx ? '#fff' : stat.color
                  }}
                >
                  C<sub>{idx + 1}</sub>: {stat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="text-sm font-bold text-slate-700 mb-3">
              鍥?9锛氱粰瀹歒=C<sub>{classLabel + 1}</sub>锛岃姳钀煎搴︾殑PDF鏇茬嚎
            </h4>
            <svg viewBox="0 0 400 250" className="w-full h-auto border border-slate-200 rounded">
              <defs>
                {irisStats.sepalWidth.map((stat, idx) => (
                  <linearGradient key={idx} id={`grad-width-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={stat.color} stopOpacity="0.7" />
                    <stop offset="100%" stopColor={stat.color} stopOpacity="0.2" />
                  </linearGradient>
                ))}
              </defs>

              {/* Background */}
              <rect x="40" y="20" width="340" height="200" fill="#f8fafc" />

              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1.0].map(p => {
                const y = 200 - p * 160;
                return (
                  <g key={p}>
                    <line x1="40" y1={y} x2="380" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                    <text x="30" y={y + 4} fontSize="9" fill="#64748b" textAnchor="end">
                      {p.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Draw PDF curve for selected class */}
              {(() => {
                const stat = irisStats.sepalWidth[classLabel];
                const pdfPoints = x2Range.map(x => ({
                  x,
                  pdf: gaussianPDF(x, stat.mean, stat.std)
                }));
                const maxPDF = Math.max(...pdfPoints.map(p => p.pdf));
                
                return (
                  <>
                    {/* Curve path */}
                    <path
                      d={pdfPoints.map((p, i) => {
                        const px = 40 + ((p.x - 1.5) / 3.5) * 340;
                        const py = 200 - (p.pdf / maxPDF) * 160;
                        return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                      }).join(' ')}
                      fill="none"
                      stroke={stat.color}
                      strokeWidth="3"
                    />
                    
                    {/* Fill area */}
                    <path
                      d={`
                        M 40 200
                        ${pdfPoints.map(p => {
                          const px = 40 + ((p.x - 1.5) / 3.5) * 340;
                          const py = 200 - (p.pdf / maxPDF) * 160;
                          return `L ${px} ${py}`;
                        }).join(' ')}
                        L 380 200 Z
                      `}
                      fill={`url(#grad-width-${classLabel})`}
                    />

                    {/* Mean line */}
                    {(() => {
                      const meanX = 40 + ((stat.mean - 1.5) / 3.5) * 340;
                      return (
                        <>
                          <line
                            x1={meanX}
                            y1="200"
                            x2={meanX}
                            y2="40"
                            stroke={stat.color}
                            strokeWidth="2"
                            strokeDasharray="4,2"
                          />
                          <text
                            x={meanX}
                            y="30"
                            fontSize="10"
                            fill={stat.color}
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            渭 = {stat.mean.toFixed(2)}
                          </text>
                        </>
                      );
                    })()}

                    {/* Std bands */}
                    {[-1, 1].map(k => {
                      const x = stat.mean + k * stat.std;
                      const px = 40 + ((x - 1.5) / 3.5) * 340;
                      return (
                        <line
                          key={k}
                          x1={px}
                          y1="200"
                          y2="40"
                          stroke={stat.color}
                          strokeWidth="1"
                          strokeDasharray="2,2"
                          opacity="0.4"
                        />
                      );
                    })}
                  </>
                );
              })()}

              {/* Axes */}
              <line x1="40" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
              <text x="390" y="205" fontSize="11" fill="#64748b" fontWeight="bold">x鈧?/text>
              <line x1="40" y1="20" x2="40" y2="200" stroke="#64748b" strokeWidth="2" />
              <text x="20" y="15" fontSize="11" fill="#64748b" fontWeight="bold">PDF</text>

              {/* X axis labels */}
              {[2.0, 2.5, 3.0, 3.5, 4.0, 4.5].map(val => {
                const px = 40 + ((val - 1.5) / 3.5) * 340;
                return (
                  <text key={val} x={px} y="220" fontSize="9" fill="#64748b" textAnchor="middle">
                    {val.toFixed(1)}
                  </text>
                );
              })}

              {/* Area = 1 label */}
              <text x="200" y="100" fontSize="10" fill={irisStats.sepalWidth[classLabel].color} fontWeight="bold" textAnchor="middle">
                Area = 1
              </text>
            </svg>
          </div>
        </div>

        {/* Statistics and comparison */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <h4 className="text-sm font-bold text-slate-700 mb-3">
              鍥?8锛氱粰瀹歒=C<sub>{classLabel + 1}</sub>锛岃姳钀奸暱搴︾殑PDF鏇茬嚎
            </h4>
            <svg viewBox="0 0 400 250" className="w-full h-auto border border-slate-200 rounded">
              <defs>
                {irisStats.sepalLength.map((stat, idx) => (
                  <linearGradient key={idx} id={`grad-length-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={stat.color} stopOpacity="0.7" />
                    <stop offset="100%" stopColor={stat.color} stopOpacity="0.2" />
                  </linearGradient>
                ))}
              </defs>

              {/* Background */}
              <rect x="40" y="20" width="340" height="200" fill="#f8fafc" />

              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1.0].map(p => {
                const y = 200 - p * 160;
                return (
                  <g key={p}>
                    <line x1="40" y1={y} x2="380" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                    <text x="30" y={y + 4} fontSize="9" fill="#64748b" textAnchor="end">
                      {p.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Draw PDF curve for selected class */}
              {(() => {
                const stat = irisStats.sepalLength[classLabel];
                const pdfPoints = x1Range.map(x => ({
                  x,
                  pdf: gaussianPDF(x, stat.mean, stat.std)
                }));
                const maxPDF = Math.max(...pdfPoints.map(p => p.pdf));
                
                return (
                  <>
                    <path
                      d={pdfPoints.map((p, i) => {
                        const px = 40 + ((p.x - 4) / 4) * 340;
                        const py = 200 - (p.pdf / maxPDF) * 160;
                        return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
                      }).join(' ')}
                      fill="none"
                      stroke={stat.color}
                      strokeWidth="3"
                    />
                    
                    <path
                      d={`
                        M 40 200
                        ${pdfPoints.map(p => {
                          const px = 40 + ((p.x - 4) / 4) * 340;
                          const py = 200 - (p.pdf / maxPDF) * 160;
                          return `L ${px} ${py}`;
                        }).join(' ')}
                        L 380 200 Z
                      `}
                      fill={`url(#grad-length-${classLabel})`}
                    />

                    {(() => {
                      const meanX = 40 + ((stat.mean - 4) / 4) * 340;
                      return (
                        <>
                          <line
                            x1={meanX}
                            y1="200"
                            x2={meanX}
                            y2="40"
                            stroke={stat.color}
                            strokeWidth="2"
                            strokeDasharray="4,2"
                          />
                          <text
                            x={meanX}
                            y="30"
                            fontSize="10"
                            fill={stat.color}
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            渭 = {stat.mean.toFixed(2)}
                          </text>
                        </>
                      );
                    })()}

                    {[-1, 1].map(k => {
                      const x = stat.mean + k * stat.std;
                      const px = 40 + ((x - 4) / 4) * 340;
                      return (
                        <line
                          key={k}
                          x1={px}
                          y1="200"
                          y2="40"
                          stroke={stat.color}
                          strokeWidth="1"
                          strokeDasharray="2,2"
                          opacity="0.4"
                        />
                      );
                    })}
                  </>
                );
              })()}

              <line x1="40" y1="200" x2="380" y2="200" stroke="#64748b" strokeWidth="2" />
              <text x="390" y="205" fontSize="11" fill="#64748b" fontWeight="bold">x鈧?/text>
              <line x1="40" y1="20" x2="40" y2="200" stroke="#64748b" strokeWidth="2" />
              <text x="20" y="15" fontSize="11" fill="#64748b" fontWeight="bold">PDF</text>

              {[4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5].map(val => {
                const px = 40 + ((val - 4) / 4) * 340;
                return (
                  <text key={val} x={px} y="220" fontSize="9" fill="#64748b" textAnchor="middle">
                    {val.toFixed(1)}
                  </text>
                );
              })}

              <text x="200" y="100" fontSize="10" fill={irisStats.sepalLength[classLabel].color} fontWeight="bold" textAnchor="middle">
                Area = 1
              </text>
            </svg>
          </div>

          <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 shadow-sm">
            <h4 className="text-sm font-bold text-slate-700 mb-3">
              褰撳墠鍒嗙被缁熻锛欳<sub>{classLabel + 1}</sub> - {irisStats.sepalLength[classLabel].name}
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-white rounded p-3">
                <div className="font-bold text-slate-700 mb-1">鑺辫惣闀垮害 X鈧?/div>
                <div className="text-slate-600 space-y-1">
                  <div>E(X鈧亅Y=C<sub>{classLabel+1}</sub>) = {irisStats.sepalLength[classLabel].mean.toFixed(3)}</div>
                  <div>蟽(X鈧亅Y=C<sub>{classLabel+1}</sub>) = {irisStats.sepalLength[classLabel].std.toFixed(3)}</div>
                  <div>var(X鈧亅Y=C<sub>{classLabel+1}</sub>) = {(irisStats.sepalLength[classLabel].std ** 2).toFixed(3)}</div>
                </div>
              </div>
              <div className="bg-white rounded p-3">
                <div className="font-bold text-slate-700 mb-1">鑺辫惣瀹藉害 X鈧?/div>
                <div className="text-slate-600 space-y-1">
                  <div>E(X鈧倈Y=C<sub>{classLabel+1}</sub>) = {irisStats.sepalWidth[classLabel].mean.toFixed(3)}</div>
                  <div>蟽(X鈧倈Y=C<sub>{classLabel+1}</sub>) = {irisStats.sepalWidth[classLabel].std.toFixed(3)}</div>
                  <div>var(X鈧倈Y=C<sub>{classLabel+1}</sub>) = {(irisStats.sepalWidth[classLabel].std ** 2).toFixed(3)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4">
            <div className="text-sm font-bold text-indigo-800 mb-2">鍏抽敭瑙傚療</div>
            <div className="text-xs text-indigo-700 space-y-1">
              鈥?涓嶅悓鍒嗙被鐨?strong>鏉′欢鏈熸湜涓嶅悓</strong>锛堝嘲鍊间綅缃笉鍚岋級<br/>
              鈥?涓嶅悓鍒嗙被鐨?strong>鏉′欢鏂瑰樊涓嶅悓</strong>锛堟洸绾垮搴︿笉鍚岋級<br/>
              鈥?涓?2.2鑺備笉鍚岋紝杩欓噷鏉′欢鍙橀噺Y鏄?strong>绂绘暎鐨?/strong>锛堝垎绫绘爣绛撅級<br/>
              鈥?涓夋潯鏇茬嚎閮芥槸<strong>楂樻柉鍒嗗竷</strong>锛岄潰绉兘涓?
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-2">
          <span className="text-amber-600 text-lg">馃攳</span>
          <div className="text-xs text-amber-800">
            <strong>浜や簰鎻愮ず锛?/strong>鐐瑰嚮涓婃柟涓嶅悓鐨勫垎绫绘寜閽紙Setosa銆乂ersicolor銆乂irginica锛夛紝
            瑙傚療缁欏畾涓嶅悓楦㈠熬鑺卞搧绉嶆潯浠朵笅锛岃姳钀奸暱搴﹀拰瀹藉害鐨凱DF鏇茬嚎濡備綍鍙樺寲銆?
            娉ㄦ剰涓変釜鍝佺鐨勫潎鍊笺€佹柟宸兘涓嶅悓锛岃繖姝ｆ槸鍒嗙被闂鐨勭悊璁哄熀纭€銆?
          </div>
        </div>
      </div>
    </div>
  );
}
