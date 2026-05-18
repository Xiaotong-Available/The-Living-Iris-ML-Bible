'use client';
import { useState, useMemo } from 'react';

export default function PosteriorProbabilityPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [selectedX, setSelectedX] = useState(5.6);
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);
  const [showLikelihood, setShowLikelihood] = useState(true);
  const [showJoint, setShowJoint] = useState(true);
  const [showEvidence, setShowEvidence] = useState(true);
  const [showPosterior, setShowPosterior] = useState(true);

  // Simulate iris sepal length data
  const irisData = useMemo(() => {
    const c1: number[] = [];
    const c2: number[] = [];
    const c3: number[] = [];
    
    for (let i = 0; i < 50; i++) {
      c1.push(4.5 + Math.random() * 1.0);
      c2.push(5.4 + Math.random() * 1.0);
      c3.push(6.1 + Math.random() * 1.0);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Gaussian kernel for KDE
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const z = (x - xi) / h;
    return (1 / (Math.sqrt(2 * Math.PI) * h)) * Math.exp(-0.5 * z * z);
  };

  // KDE estimate
  const kdeEstimate = (x: number, data: number[], h: number) => {
    let sum = 0;
    for (const xi of data) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / data.length;
  };

  // Likelihood
  const likelihood1 = (x: number) => kdeEstimate(x, irisData.c1, bandwidth);
  const likelihood2 = (x: number) => kdeEstimate(x, irisData.c2, bandwidth);
  const likelihood3 = (x: number) => kdeEstimate(x, irisData.c3, bandwidth);

  // Prior
  const prior1 = 1 / 3;
  const prior2 = 1 / 3;
  const prior3 = 1 / 3;

  // Joint
  const joint1 = (x: number) => likelihood1(x) * prior1;
  const joint2 = (x: number) => likelihood2(x) * prior2;
  const joint3 = (x: number) => likelihood3(x) * prior3;

  // Evidence
  const evidence = (x: number) => joint1(x) + joint2(x) + joint3(x);

  // Posterior
  const posterior1 = (x: number) => joint1(x) / evidence(x);
  const posterior2 = (x: number) => joint2(x) / evidence(x);
  const posterior3 = (x: number) => joint3(x) / evidence(x);

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = 4.0; x <= 8.0; x += 0.02) {
      points.push(x);
    }
    return points;
  }, []);

  const curveData = useMemo(() => {
    return xRange.map(x => ({
      x,
      l1: likelihood1(x),
      l2: likelihood2(x),
      l3: likelihood3(x),
      j1: joint1(x),
      j2: joint2(x),
      j3: joint3(x),
      e: evidence(x),
      p1: posterior1(x),
      p2: posterior2(x),
      p3: posterior3(x),
    }));
  }, [xRange, bandwidth, irisData]);

  const maxLikelihood = Math.max(...curveData.flatMap(d => [d.l1, d.l2, d.l3]));

  // Current values
  const currentValues = useMemo(() => {
    const l = selectedClass === 1 ? likelihood1(selectedX) : selectedClass === 2 ? likelihood2(selectedX) : likelihood3(selectedX);
    const j = selectedClass === 1 ? joint1(selectedX) : selectedClass === 2 ? joint2(selectedX) : joint3(selectedX);
    const e = evidence(selectedX);
    const p = selectedClass === 1 ? posterior1(selectedX) : selectedClass === 2 ? posterior2(selectedX) : posterior3(selectedX);
    
    return { l, j, e, p };
  }, [selectedX, selectedClass, bandwidth]);

  const classColor = selectedClass === 1 ? '#ef4444' : selectedClass === 2 ? '#10b981' : '#8b5cf6';
  const className = selectedClass === 1 ? 'Setosa' : selectedClass === 2 ? 'Versicolor' : 'Virginica';

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 鍚庨獙姒傜巼锛氫篃鏄垎绫荤殑渚濇嵁
        </h3>
        <p className="text-sm text-slate-500">Posterior Probability: Also a Classification Criterion</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鑺辫惣闀垮害 x</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              x = {selectedX.toFixed(2)} cm
            </label>
            <input
              type="range"
              min="4.0"
              max="8.0"
              step="0.1"
              value={selectedX}
              onChange={(e) => setSelectedX(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">閫夋嫨绫诲埆</h4>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedClass(1)}
              className={`px-3 py-1 rounded text-xs font-bold ${selectedClass === 1 ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}
            >
              C鈧?
            </button>
            <button
              onClick={() => setSelectedClass(2)}
              className={`px-3 py-1 rounded text-xs font-bold ${selectedClass === 2 ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}
            >
              C鈧?
            </button>
            <button
              onClick={() => setSelectedClass(3)}
              className={`px-3 py-1 rounded text-xs font-bold ${selectedClass === 3 ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}
            >
              C鈧?
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鏄剧ず閫夐」</h4>
          <div className="grid grid-cols-2 gap-1 text-xs">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showLikelihood} onChange={(e) => setShowLikelihood(e.target.checked)} className="w-3 h-3" />
              <span>浼肩劧</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint} onChange={(e) => setShowJoint(e.target.checked)} className="w-3 h-3" />
              <span>鑱斿悎</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showEvidence} onChange={(e) => setShowEvidence(e.target.checked)} className="w-3 h-3" />
              <span>璇佹嵁</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showPosterior} onChange={(e) => setShowPosterior(e.target.checked)} className="w-3 h-3" />
              <span>鍚庨獙</span>
            </label>
          </div>
        </div>
      </div>

      {/* Formula 7 */}
      <div className="mb-6 bg-gradient-to-r from-pink-100 to-rose-100 rounded-lg p-4 border-2 border-pink-300">
        <h4 className="font-bold text-pink-800 mb-3 text-sm">馃搻 鍏紡7锛氬悗楠屾鐜囪绠?/h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-sm mb-3">
            f<sub>Y|X</sub>(C<sub>k</sub>|x) = f<sub>X,Y</sub>(x,C<sub>k</sub>) / f<sub>X</sub>(x)
          </div>
          <div className="text-xs text-center text-pink-700 mb-3">
            鍚庨獙姒傜巼 = 鑱斿悎姒傜巼 / 璇佹嵁鍥犲瓙
          </div>
          <div className="bg-pink-50 rounded p-3 text-xs">
            <strong>褰撳墠璁＄畻 (C<sub>{selectedClass}</sub>, x={selectedX.toFixed(1)})锛?/strong><br/>
            <div className="font-mono mt-1">
              Posterior = {currentValues.j.toFixed(4)} / {currentValues.e.toFixed(4)} = {currentValues.p.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      {/* Main Visualization: Four Curves Comparison */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          鍥緖selectedClass === 1 ? '9' : selectedClass === 2 ? '10' : '11'}锛氭瘮杈冨洓鏉℃洸绾?(C<sub>{selectedClass}</sub> - {className})
        </h4>
        
        <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid-posterior" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="700" height="400" fill="url(#grid-posterior)" />
          
          {/* Axes */}
          <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
          
          {/* Likelihood curve */}
          {showLikelihood && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const val = selectedClass === 1 ? d.l1 : selectedClass === 2 ? d.l2 : d.l3;
                const y = 350 - (val / maxLikelihood) * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke={classColor}
              strokeWidth="2"
              fill="none"
              opacity="0.5"
              strokeDasharray="4,2"
            />
          )}
          
          {/* Joint curve */}
          {showJoint && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const val = selectedClass === 1 ? d.j1 : selectedClass === 2 ? d.j2 : d.j3;
                const y = 350 - (val / maxLikelihood) * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke={classColor}
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
          )}
          
          {/* Evidence curve */}
          {showEvidence && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 350 - (d.e / maxLikelihood) * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#f59e0b"
              strokeWidth="3"
              fill="none"
              opacity="0.8"
            />
          )}
          
          {/* Posterior curve (probability, scale differently) */}
          {showPosterior && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const val = selectedClass === 1 ? d.p1 : selectedClass === 2 ? d.p2 : d.p3;
                const y = 350 - val * 300; // Scale to [0,1]
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#ec4899"
              strokeWidth="3"
              fill="none"
            />
          )}
          
          {/* Selected x line */}
          <line
            x1={60 + ((selectedX - 4) / 4) * 600}
            y1="350"
            x2={60 + ((selectedX - 4) / 4) * 600}
            y2="30"
            stroke="#64748b"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
          />
          
          {/* Labels */}
          <text x="360" y="385" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="190" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 190)">
            Value
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 60 + ((val - 4) / 4) * 600;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="350" x2={x} y2="358" stroke="#475569" strokeWidth="1" />
                <text x={x} y="373" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <g transform="translate(480, 50)">
            <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">C<tspan fontSize="8" baselineShift="sub">{selectedClass}</tspan> 鏇茬嚎:</text>
            {showLikelihood && (
              <>
                <line x1="0" y1="18" x2="35" y2="18" stroke={classColor} strokeWidth="2" strokeDasharray="4,2" opacity="0.5"/>
                <text x="40" y="22" fontSize="10" fill="#64748b">Likelihood</text>
              </>
            )}
            {showJoint && (
              <>
                <line x1="0" y1="35" x2="35" y2="35" stroke={classColor} strokeWidth="2.5" opacity="0.7"/>
                <text x="40" y="39" fontSize="10" fill="#64748b">Joint</text>
              </>
            )}
            {showEvidence && (
              <>
                <line x1="0" y1="52" x2="35" y2="52" stroke="#f59e0b" strokeWidth="3" opacity="0.8"/>
                <text x="40" y="56" fontSize="10" fill="#64748b">Evidence</text>
              </>
            )}
            {showPosterior && (
              <>
                <line x1="0" y1="69" x2="35" y2="69" stroke="#ec4899" strokeWidth="3"/>
                <text x="40" y="73" fontSize="10" fill="#ec4899" fontWeight="bold">Posterior</text>
              </>
            )}
          </g>
        </svg>
      </div>

      {/* Three Posterior Comparison */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          鍥?锛氭瘮杈冧笁涓悗楠屾鐜囨洸绾匡紙鍒嗙被渚濇嵁锛?
        </h4>
        
        <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
          <rect width="700" height="350" fill="#fafafa" />
          
          {/* Axes */}
          <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
          
          {/* Three posterior curves */}
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - d.p1 * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#ef4444"
            strokeWidth="3"
            fill="none"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - d.p2 * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - d.p3 * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#8b5cf6"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Selected x line */}
          <line
            x1={60 + ((selectedX - 4) / 4) * 600}
            y1="300"
            x2={60 + ((selectedX - 4) / 4) * 600}
            y2="30"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          
          {/* Labels */}
          <text x="360" y="335" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="165" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 165)">
            Posterior Probability
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 60 + ((val - 4) / 4) * 600;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="300" x2={x} y2="308" stroke="#475569" strokeWidth="1" />
                <text x={x} y="323" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Y-axis ticks */}
          {[0, 0.25, 0.5, 0.75, 1.0].map(val => {
            const y = 300 - val * 250;
            return (
              <g key={`y-${val}`}>
                <line x1="55" y1={y} x2="60" y2={y} stroke="#475569" strokeWidth="1" />
                <text x="48" y={y + 4} fontSize="10" fill="#64748b" textAnchor="end">{val.toFixed(2)}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <g transform="translate(520, 50)">
            <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">鍚庨獙姒傜巼:</text>
            <line x1="0" y1="18" x2="30" y2="18" stroke="#ef4444" strokeWidth="3"/>
            <text x="35" y="22" fontSize="10" fill="#ef4444">C鈧?/text>
            <line x1="0" y1="35" x2="30" y2="35" stroke="#10b981" strokeWidth="3"/>
            <text x="35" y="39" fontSize="10" fill="#10b981">C鈧?/text>
            <line x1="0" y1="52" x2="30" y2="52" stroke="#8b5cf6" strokeWidth="3"/>
            <text x="35" y="56" fontSize="10" fill="#8b5cf6">C鈧?/text>
          </g>
          
          {/* Current values annotation */}
          <text x="360" y="60" fontSize="12" fill="#64748b" textAnchor="middle">
            x={selectedX.toFixed(1)}: P(C鈧?={posterior1(selectedX).toFixed(3)}, P(C鈧?={posterior2(selectedX).toFixed(3)}, P(C鈧?={posterior3(selectedX).toFixed(3)}
          </text>
        </svg>
      </div>

      {/* Current Values Display */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
          <div className="text-xs font-bold text-blue-700 mb-1">浼肩劧 Likelihood</div>
          <div className="font-mono text-lg text-blue-900">{currentValues.l.toFixed(4)}</div>
          <div className="text-xs text-blue-600">PDF (鍙互>1)</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 border-2 border-purple-200">
          <div className="text-xs font-bold text-purple-700 mb-1">鑱斿悎 Joint</div>
          <div className="font-mono text-lg text-purple-900">{currentValues.j.toFixed(4)}</div>
          <div className="text-xs text-purple-600">PDF (闈㈢Н=1/3)</div>
        </div>
        <div className="bg-amber-50 rounded-lg p-3 border-2 border-amber-200">
          <div className="text-xs font-bold text-amber-700 mb-1">璇佹嵁 Evidence</div>
          <div className="font-mono text-lg text-amber-900">{currentValues.e.toFixed(4)}</div>
          <div className="text-xs text-amber-600">PDF (闈㈢Н=1)</div>
        </div>
        <div className="bg-pink-50 rounded-lg p-3 border-2 border-pink-200">
          <div className="text-xs font-bold text-pink-700 mb-1">鍚庨獙 Posterior</div>
          <div className="font-mono text-lg text-pink-900">{currentValues.p.toFixed(4)}</div>
          <div className="text-xs text-pink-600">鏉′欢姒傜巼 [0,1]</div>
        </div>
      </div>

      {/* Membership Score Property */}
      <div className="mb-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border-2 border-cyan-300">
        <h4 className="font-bold text-cyan-800 mb-3 text-sm">馃搻 鍏紡8锛氭垚鍛樺€兼€ц川锛堝悗楠屾鐜囦箣鍜屼负1锛?/h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-base mb-3">
            危<sub>k=1</sub><sup>3</sup> f<sub>Y|X</sub>(C<sub>k</sub>|x) = 1
          </div>
          <div className="text-xs text-center text-cyan-700 mb-3">
            鍦▁={selectedX.toFixed(1)}鏃讹細
          </div>
          <div className="font-mono text-center text-sm bg-cyan-50 rounded p-3">
            {posterior1(selectedX).toFixed(4)} + {posterior2(selectedX).toFixed(4)} + {posterior3(selectedX).toFixed(4)} = {(posterior1(selectedX) + posterior2(selectedX) + posterior3(selectedX)).toFixed(4)}
          </div>
        </div>
      </div>

      {/* Key Formula 11 */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg p-4 border-2 border-rose-300">
        <h4 className="font-bold text-rose-800 mb-3 text-sm">馃敂 鍏紡11锛氳礉鍙舵柉鎺ㄦ柇鏈€閲嶈鐨勬姣斿叧绯?/h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-lg mb-3">
            Posterior 鈭?Likelihood 脳 Prior
          </div>
          <div className="font-mono text-center text-sm mb-3">
            f<sub>Y|X</sub>(C<sub>k</sub>|x) 鈭?f<sub>X|Y</sub>(x|C<sub>k</sub>) 路 p<sub>Y</sub>(C<sub>k</sub>)
          </div>
          <div className="text-xs text-center text-rose-700">
            鍚庨獙姒傜巼姝ｆ瘮浜庝技鐒舵鐜囧拰鍏堥獙姒傜巼鐨勪箻绉?br/>
            璇佹嵁鍥犲瓙浠呰捣褰掍竴鍖栦綔鐢?
          </div>
        </div>
      </div>
    </div>
  );
}
