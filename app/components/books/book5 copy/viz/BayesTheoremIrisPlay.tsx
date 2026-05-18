'use client';
import { useState, useMemo } from 'react';

export default function BayesTheoremIrisPlay() {
  const [selectedX, setSelectedX] = useState(5.6);
  const [showLikelihood, setShowLikelihood] = useState(true);
  const [showPrior, setShowPrior] = useState(true);
  const [showJoint, setShowJoint] = useState(true);
  const [showEvidence, setShowEvidence] = useState(true);
  const [showPosterior, setShowPosterior] = useState(true);

  // Simulate iris sepal length data for 3 classes
  const irisData = useMemo(() => {
    const c1: number[] = []; // Setosa: mean~5.0
    const c2: number[] = []; // Versicolor: mean~5.9
    const c3: number[] = []; // Virginica: mean~6.6
    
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
  const kdeEstimate = (x: number, data: number[], h: number = 0.3) => {
    let sum = 0;
    for (const xi of data) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / data.length;
  };

  // Likelihood: f_X|Y(x|C_k)
  const likelihood1 = (x: number) => kdeEstimate(x, irisData.c1);
  const likelihood2 = (x: number) => kdeEstimate(x, irisData.c2);
  const likelihood3 = (x: number) => kdeEstimate(x, irisData.c3);

  // Prior: p_Y(C_k) = 50/150 = 1/3 for each class
  const prior1 = 1 / 3;
  const prior2 = 1 / 3;
  const prior3 = 1 / 3;

  // Joint: f_X,Y(x,C_k) = f_X|Y(x|C_k) * p_Y(C_k)
  const joint1 = (x: number) => likelihood1(x) * prior1;
  const joint2 = (x: number) => likelihood2(x) * prior2;
  const joint3 = (x: number) => likelihood3(x) * prior3;

  // Evidence: f_X(x) = sum of all joints
  const evidence = (x: number) => joint1(x) + joint2(x) + joint3(x);

  // Posterior: f_Y|X(C_k|x) = f_X,Y(x,C_k) / f_X(x)
  const posterior1 = (x: number) => joint1(x) / evidence(x);
  const posterior2 = (x: number) => joint2(x) / evidence(x);
  const posterior3 = (x: number) => joint3(x) / evidence(x);

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = 4.0; x <= 8.0; x += 0.05) {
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
  }, [xRange]);

  const maxLikelihood = Math.max(...curveData.flatMap(d => [d.l1, d.l2, d.l3]));
  const maxJoint = Math.max(...curveData.flatMap(d => [d.j1, d.j2, d.j3]));

  // Current values at selectedX
  const currentValues = useMemo(() => {
    const l1 = likelihood1(selectedX);
    const l2 = likelihood2(selectedX);
    const l3 = likelihood3(selectedX);
    const j1 = joint1(selectedX);
    const j2 = joint2(selectedX);
    const j3 = joint3(selectedX);
    const e = evidence(selectedX);
    const p1 = posterior1(selectedX);
    const p2 = posterior2(selectedX);
    const p3 = posterior3(selectedX);
    
    return { l1, l2, l3, j1, j2, j3, e, p1, p2, p3 };
  }, [selectedX]);

  // Determine classification
  const classification = currentValues.p1 > currentValues.p2 && currentValues.p1 > currentValues.p3 ? 'C鈧?(Setosa)' :
                        currentValues.p2 > currentValues.p3 ? 'C鈧?(Versicolor)' : 'C鈧?(Virginica)';

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃尭 璐濆彾鏂畾鐞嗭細鍒嗙被楦㈠熬鑺?
        </h3>
        <p className="text-sm text-slate-500">Bayes Theorem for Iris Classification</p>
      </div>

      {/* Sepal Length Selector */}
      <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <label className="font-bold text-slate-700">鑺辫惣闀垮害 x = {selectedX.toFixed(2)} cm</label>
          <div className="text-sm text-purple-600 font-bold">
            鍒嗙被缁撴灉: {classification}
          </div>
        </div>
        <input
          type="range"
          min="4.0"
          max="8.0"
          step="0.1"
          value={selectedX}
          onChange={(e) => setSelectedX(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>4.0</span>
          <span>6.0</span>
          <span>8.0</span>
        </div>
      </div>

      {/* Display Options */}
      <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-2 text-sm">鏄剧ず閫夐」</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={showLikelihood} onChange={(e) => setShowLikelihood(e.target.checked)} className="w-3 h-3" />
            <span>浼肩劧 Likelihood</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={showPrior} onChange={(e) => setShowPrior(e.target.checked)} className="w-3 h-3" />
            <span>鍏堥獙 Prior</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={showJoint} onChange={(e) => setShowJoint(e.target.checked)} className="w-3 h-3" />
            <span>鑱斿悎 Joint</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={showEvidence} onChange={(e) => setShowEvidence(e.target.checked)} className="w-3 h-3" />
            <span>璇佹嵁 Evidence</span>
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={showPosterior} onChange={(e) => setShowPosterior(e.target.checked)} className="w-3 h-3" />
            <span>鍚庨獙 Posterior</span>
          </label>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Visualization */}
        <div className="lg:col-span-2 space-y-4">
          {/* Bayes Theorem Formula */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">鍏紡1锛氳礉鍙舵柉瀹氱悊</div>
            <div className="bg-white/20 rounded p-3 font-mono text-xs text-center">
              f<sub>Y|X</sub>(C<sub>k</sub>|x) = f<sub>X,Y</sub>(x,C<sub>k</sub>) / f<sub>X</sub>(x)
            </div>
            <div className="mt-2 text-xs">
              <div>= [f<sub>X|Y</sub>(x|C<sub>k</sub>) 路 p<sub>Y</sub>(C<sub>k</sub>)] / f<sub>X</sub>(x)</div>
            </div>
          </div>

          {/* Main Visualization */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-center">
              鍥?锛氬埄鐢ㄨ礉鍙舵柉瀹氱悊鍒嗙被楦㈠熬鑺憋紙鑺辫惣闀垮害锛?
            </h4>
            
            <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
              {/* Background grid */}
              <defs>
                <pattern id="grid-bayes" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="700" height="400" fill="url(#grid-bayes)" />
              
              {/* Axes */}
              <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
              
              {/* Likelihood curves */}
              {showLikelihood && (
                <>
                  <path
                    d={curveData.map((d, i) => {
                      const x = 60 + ((d.x - 4) / 4) * 600;
                      const y = 350 - (d.l1 / maxLikelihood) * 300;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    stroke="#ef4444"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d={curveData.map((d, i) => {
                      const x = 60 + ((d.x - 4) / 4) * 600;
                      const y = 350 - (d.l2 / maxLikelihood) * 300;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    stroke="#10b981"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d={curveData.map((d, i) => {
                      const x = 60 + ((d.x - 4) / 4) * 600;
                      const y = 350 - (d.l3 / maxLikelihood) * 300;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.7"
                  />
                </>
              )}
              
              {/* Selected x line */}
              <line
                x1={60 + ((selectedX - 4) / 4) * 600}
                y1="350"
                x2={60 + ((selectedX - 4) / 4) * 600}
                y2="30"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              
              {/* Axis labels */}
              <text x="360" y="385" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
                Sepal length, x (cm)
              </text>
              <text x="25" y="200" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 200)">
                Probability Density
              </text>
              
              {/* Axis ticks */}
              {[4, 5, 6, 7, 8].map(val => {
                const x = 60 + ((val - 4) / 4) * 600;
                return (
                  <g key={`x-${val}`}>
                    <line x1={x} y1="350" x2={x} y2="355" stroke="#475569" strokeWidth="1" />
                    <text x={x} y="370" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
                  </g>
                );
              })}
              
              {/* Legend */}
              <g transform="translate(520, 50)">
                <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">Classes:</text>
                {showLikelihood && (
                  <>
                    <line x1="0" y1="15" x2="25" y2="15" stroke="#ef4444" strokeWidth="2"/>
                    <text x="30" y="18" fontSize="10" fill="#64748b">C鈧?Setosa</text>
                    <line x1="0" y1="30" x2="25" y2="30" stroke="#10b981" strokeWidth="2"/>
                    <text x="30" y="33" fontSize="10" fill="#64748b">C鈧?Versicolor</text>
                    <line x1="0" y1="45" x2="25" y2="45" stroke="#8b5cf6" strokeWidth="2"/>
                    <text x="30" y="48" fontSize="10" fill="#64748b">C鈧?Virginica</text>
                  </>
                )}
              </g>
            </svg>
          </div>
        </div>

        {/* Right Panel: Values */}
        <div className="space-y-4">
          {/* Likelihood */}
          {showLikelihood && (
            <div className="bg-blue-50 rounded-lg p-3 border-2 border-blue-200">
              <div className="font-bold text-blue-800 mb-2 text-sm">浼肩劧 Likelihood</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div className="font-mono">f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
                <div className="bg-white rounded p-2 mt-2">
                  <div className="text-red-600">C鈧? {currentValues.l1.toFixed(4)}</div>
                  <div className="text-green-600">C鈧? {currentValues.l2.toFixed(4)}</div>
                  <div className="text-purple-600">C鈧? {currentValues.l3.toFixed(4)}</div>
                </div>
                <div className="text-xs mt-1">
                  缁欏畾绫诲埆C<sub>k</sub>锛?br/>x鍑虹幇鐨勫彲鑳芥€?
                </div>
              </div>
            </div>
          )}

          {/* Prior */}
          {showPrior && (
            <div className="bg-green-50 rounded-lg p-3 border-2 border-green-200">
              <div className="font-bold text-green-800 mb-2 text-sm">鍏堥獙 Prior</div>
              <div className="text-xs text-green-700 space-y-1">
                <div className="font-mono">p<sub>Y</sub>(C<sub>k</sub>)</div>
                <div className="bg-white rounded p-2 mt-2">
                  <div>C鈧? 1/3 = 0.333</div>
                  <div>C鈧? 1/3 = 0.333</div>
                  <div>C鈧? 1/3 = 0.333</div>
                </div>
                <div className="text-xs mt-1">
                  鍚勭被鏍锋湰鍗犳瘮<br/>
                  (50/150 = 1/3)
                </div>
              </div>
            </div>
          )}

          {/* Joint */}
          {showJoint && (
            <div className="bg-purple-50 rounded-lg p-3 border-2 border-purple-200">
              <div className="font-bold text-purple-800 mb-2 text-sm">鑱斿悎 Joint</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div className="font-mono">f<sub>X,Y</sub>(x,C<sub>k</sub>)</div>
                <div className="bg-white rounded p-2 mt-2">
                  <div className="text-red-600">C鈧? {currentValues.j1.toFixed(4)}</div>
                  <div className="text-green-600">C鈧? {currentValues.j2.toFixed(4)}</div>
                  <div className="text-purple-600">C鈧? {currentValues.j3.toFixed(4)}</div>
                </div>
                <div className="text-xs mt-1">
                  = 浼肩劧 脳 鍏堥獙
                </div>
              </div>
            </div>
          )}

          {/* Evidence */}
          {showEvidence && (
            <div className="bg-amber-50 rounded-lg p-3 border-2 border-amber-200">
              <div className="font-bold text-amber-800 mb-2 text-sm">璇佹嵁 Evidence</div>
              <div className="text-xs text-amber-700 space-y-1">
                <div className="font-mono">f<sub>X</sub>(x)</div>
                <div className="bg-white rounded p-2 mt-2">
                  <div className="font-bold">{currentValues.e.toFixed(4)}</div>
                </div>
                <div className="text-xs mt-1">
                  = 危鑱斿悎姒傜巼<br/>
                  褰掍竴鍖栧洜瀛?
                </div>
              </div>
            </div>
          )}

          {/* Posterior */}
          {showPosterior && (
            <div className="bg-pink-50 rounded-lg p-3 border-2 border-pink-200">
              <div className="font-bold text-pink-800 mb-2 text-sm">鍚庨獙 Posterior</div>
              <div className="text-xs text-pink-700 space-y-1">
                <div className="font-mono">f<sub>Y|X</sub>(C<sub>k</sub>|x)</div>
                <div className="bg-white rounded p-2 mt-2">
                  <div className="text-red-600 font-bold">C鈧? {currentValues.p1.toFixed(4)}</div>
                  <div className="text-green-600 font-bold">C鈧? {currentValues.p2.toFixed(4)}</div>
                  <div className="text-purple-600 font-bold">C鈧? {currentValues.p3.toFixed(4)}</div>
                  <div className="mt-1 pt-1 border-t border-pink-200">
                    鎬诲拰: {(currentValues.p1 + currentValues.p2 + currentValues.p3).toFixed(4)}
                  </div>
                </div>
                <div className="text-xs mt-1">
                  = 鑱斿悎 / 璇佹嵁<br/>
                  鎴愬憳鍊?0-1)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>鍚庨獙姒傜巼</strong> f<sub>Y|X</sub>(C<sub>k</sub>|x) 鈥?鍒嗙被渚濇嵁锛屾渶澶у悗楠屸啋鍒嗙被缁撴灉</li>
          <li><strong>浼肩劧姒傜巼</strong> f<sub>X|Y</sub>(x|C<sub>k</sub>) 鈥?缁欏畾绫诲埆锛寈鍑虹幇鐨勫彲鑳芥€э紙KDE浼拌锛?/li>
          <li><strong>鍏堥獙姒傜巼</strong> p<sub>Y</sub>(C<sub>k</sub>) 鈥?鍚勭被鏍锋湰鍗犳瘮锛?/3锛?/li>
          <li><strong>鑱斿悎姒傜巼</strong> f<sub>X,Y</sub>(x,C<sub>k</sub>) 鈥?浼肩劧脳鍏堥獙锛屼篃鍙綔涓哄垎绫讳緷鎹?/li>
          <li><strong>璇佹嵁鍥犲瓙</strong> f<sub>X</sub>(x) 鈥?褰掍竴鍖栧洜瀛愶紝涓庡垎绫绘棤鍏?/li>
          <li><strong>鏍稿績鍏紡</strong>锛氬悗楠?= (浼肩劧 脳 鍏堥獙) / 璇佹嵁</li>
        </ul>
      </div>
    </div>
  );
}
