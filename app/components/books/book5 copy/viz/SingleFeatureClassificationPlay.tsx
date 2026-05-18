'use client';
import { useState, useMemo } from 'react';

export default function SingleFeatureClassificationPlay() {
  const [feature, setFeature] = useState<'length' | 'width'>('length');
  const [bandwidth, setBandwidth] = useState(0.3);
  const [viewMode, setViewMode] = useState<'curves' | 'stacked' | 'pie'>('curves');
  const [selectedX, setSelectedX] = useState(5.6);

  // Simulate iris data
  const irisData = useMemo(() => {
    const lengthC1: number[] = [];
    const lengthC2: number[] = [];
    const lengthC3: number[] = [];
    const widthC1: number[] = [];
    const widthC2: number[] = [];
    const widthC3: number[] = [];
    
    for (let i = 0; i < 50; i++) {
      // Sepal length
      lengthC1.push(4.5 + Math.random() * 1.0);
      lengthC2.push(5.4 + Math.random() * 1.0);
      lengthC3.push(6.1 + Math.random() * 1.0);
      // Sepal width
      widthC1.push(3.2 + Math.random() * 0.6);
      widthC2.push(2.6 + Math.random() * 0.5);
      widthC3.push(2.8 + Math.random() * 0.5);
    }
    
    return { lengthC1, lengthC2, lengthC3, widthC1, widthC2, widthC3 };
  }, []);

  // Gaussian kernel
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

  const currentData = feature === 'length' 
    ? { c1: irisData.lengthC1, c2: irisData.lengthC2, c3: irisData.lengthC3 }
    : { c1: irisData.widthC1, c2: irisData.widthC2, c3: irisData.widthC3 };

  const xMin = feature === 'length' ? 4.0 : 1.5;
  const xMax = feature === 'length' ? 8.0 : 4.5;

  // Likelihood
  const likelihood1 = (x: number) => kdeEstimate(x, currentData.c1, bandwidth);
  const likelihood2 = (x: number) => kdeEstimate(x, currentData.c2, bandwidth);
  const likelihood3 = (x: number) => kdeEstimate(x, currentData.c3, bandwidth);

  // Prior
  const prior = 1 / 3;

  // Joint
  const joint1 = (x: number) => likelihood1(x) * prior;
  const joint2 = (x: number) => likelihood2(x) * prior;
  const joint3 = (x: number) => likelihood3(x) * prior;

  // Evidence
  const evidence = (x: number) => joint1(x) + joint2(x) + joint3(x);

  // Posterior
  const posterior1 = (x: number) => joint1(x) / evidence(x);
  const posterior2 = (x: number) => joint2(x) / evidence(x);
  const posterior3 = (x: number) => joint3(x) / evidence(x);

  // Classification
  const classify = (x: number) => {
    const p1 = posterior1(x);
    const p2 = posterior2(x);
    const p3 = posterior3(x);
    if (p1 > p2 && p1 > p3) return 1;
    if (p2 > p1 && p2 > p3) return 2;
    return 3;
  };

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = xMin; x <= xMax; x += 0.02) {
      points.push(x);
    }
    return points;
  }, [xMin, xMax]);

  const curveData = useMemo(() => {
    return xRange.map(x => ({
      x,
      l1: likelihood1(x),
      l2: likelihood2(x),
      l3: likelihood3(x),
      j1: joint1(x),
      j2: joint2(x),
      j3: joint3(x),
      p1: posterior1(x),
      p2: posterior2(x),
      p3: posterior3(x),
      class: classify(x),
    }));
  }, [xRange, bandwidth, feature]);

  const maxLikelihood = Math.max(...curveData.flatMap(d => [d.l1, d.l2, d.l3]));
  const maxJoint = Math.max(...curveData.flatMap(d => [d.j1, d.j2, d.j3]));

  const currentClass = classify(selectedX);
  const currentPosteriors = {
    p1: posterior1(selectedX),
    p2: posterior2(selectedX),
    p3: posterior3(selectedX),
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鍗曚竴鐗瑰緛鍒嗙被锛氬熀浜嶬DE
        </h3>
        <p className="text-sm text-slate-500">Single Feature Classification: KDE-Based</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">閫夋嫨鐗瑰緛</h4>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setFeature('length');
                setSelectedX(5.6);
              }}
              className={`flex-1 px-3 py-2 rounded text-xs font-bold ${feature === 'length' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}
            >
              鑺辫惣闀垮害
            </button>
            <button
              onClick={() => {
                setFeature('width');
                setSelectedX(3.0);
              }}
              className={`flex-1 px-3 py-2 rounded text-xs font-bold ${feature === 'width' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}
            >
              鑺辫惣瀹藉害
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鐗瑰緛鍊?x</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              x = {selectedX.toFixed(2)} {feature === 'length' ? 'cm' : 'cm'}
            </label>
            <input
              type="range"
              min={xMin}
              max={xMax}
              step="0.1"
              value={selectedX}
              onChange={(e) => setSelectedX(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">甯﹀ h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.5"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鍙鍖栨ā寮?/h4>
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as any)}
            className="w-full px-2 py-1 border rounded text-xs"
          >
            <option value="curves">鍚庨獙鏇茬嚎</option>
            <option value="stacked">鍫嗙Н鏌辩姸鍥?/option>
            <option value="pie">楗煎浘</option>
          </select>
        </div>
      </div>

      {/* Classification Result */}
      <div className="mb-6 bg-white rounded-lg p-4 shadow-sm">
        <div className="text-center">
          <div className="text-sm text-slate-600 mb-2">
            褰?x = {selectedX.toFixed(2)} 鏃讹紝鍒嗙被棰勬祴锛?
          </div>
          <div className={`text-2xl font-bold ${currentClass === 1 ? 'text-red-600' : currentClass === 2 ? 'text-green-600' : 'text-purple-600'}`}>
            C<sub>{currentClass}</sub> ({currentClass === 1 ? 'Setosa' : currentClass === 2 ? 'Versicolor' : 'Virginica'})
          </div>
          <div className="text-xs text-slate-500 mt-2">
            鍚庨獙姒傜巼: P(C鈧?={currentPosteriors.p1.toFixed(3)}, P(C鈧?={currentPosteriors.p2.toFixed(3)}, P(C鈧?={currentPosteriors.p3.toFixed(3)}
          </div>
        </div>
      </div>

      {/* Figure 12/16: Likelihood to Joint */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          鍥緖feature === 'length' ? '12' : '16'}锛氫技鐒舵鐜?鈫?鑱斿悎姒傜巼锛坽feature === 'length' ? '鑺辫惣闀垮害' : '鑺辫惣瀹藉害'}锛?
        </h4>
        
        <div className="grid grid-cols-2 gap-6">
          {/* Likelihood */}
          <div>
            <div className="text-center text-sm font-bold text-slate-600 mb-2">浼肩劧姒傜巼 f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
            <svg width="100%" height="250" viewBox="0 0 350 250" preserveAspectRatio="xMidYMid meet">
              <rect width="350" height="250" fill="#fafafa" />
              <line x1="40" y1="220" x2="330" y2="220" stroke="#475569" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="220" stroke="#475569" strokeWidth="2" />
              
              {/* Curves */}
              {[
                { data: curveData.map(d => d.l1), color: '#ef4444' },
                { data: curveData.map(d => d.l2), color: '#10b981' },
                { data: curveData.map(d => d.l3), color: '#8b5cf6' },
              ].map((curve, idx) => (
                <path
                  key={idx}
                  d={curve.data.map((val, i) => {
                    const x = 40 + ((curveData[i].x - xMin) / (xMax - xMin)) * 290;
                    const y = 220 - (val / maxLikelihood) * 190;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                  stroke={curve.color}
                  strokeWidth="2"
                  fill="none"
                />
              ))}
              
              <text x="185" y="245" fontSize="10" fill="#64748b" textAnchor="middle">
                {feature === 'length' ? 'Sepal length (cm)' : 'Sepal width (cm)'}
              </text>
            </svg>
          </div>

          {/* Joint */}
          <div>
            <div className="text-center text-sm font-bold text-slate-600 mb-2">鑱斿悎姒傜巼 f<sub>X,Y</sub>(x,C<sub>k</sub>)</div>
            <svg width="100%" height="250" viewBox="0 0 350 250" preserveAspectRatio="xMidYMid meet">
              <rect width="350" height="250" fill="#fafafa" />
              <line x1="40" y1="220" x2="330" y2="220" stroke="#475569" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="220" stroke="#475569" strokeWidth="2" />
              
              {/* Curves */}
              {[
                { data: curveData.map(d => d.j1), color: '#ef4444' },
                { data: curveData.map(d => d.j2), color: '#10b981' },
                { data: curveData.map(d => d.j3), color: '#8b5cf6' },
              ].map((curve, idx) => (
                <path
                  key={idx}
                  d={curve.data.map((val, i) => {
                    const x = 40 + ((curveData[i].x - xMin) / (xMax - xMin)) * 290;
                    const y = 220 - (val / maxJoint) * 190;
                    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}
                  stroke={curve.color}
                  strokeWidth="2"
                  fill="none"
                />
              ))}
              
              <text x="185" y="245" fontSize="10" fill="#64748b" textAnchor="middle">
                {feature === 'length' ? 'Sepal length (cm)' : 'Sepal width (cm)'}
              </text>
              
              <text x="185" y="40" fontSize="9" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
                脳 (1/3) 缂╂斁
              </text>
            </svg>
          </div>
        </div>

        <div className="mt-4 text-xs text-center text-slate-600">
          楦㈠熬鑺辨暟鎹笁绫诲悇鍗?0涓紝鍏堥獙姒傜巼閮芥槸1/3锛屽洜姝ょ缉鏀炬瘮渚嬬浉鍚?
        </div>
      </div>

      {/* Main Visualization */}
      {viewMode === 'curves' && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖feature === 'length' ? '13' : '17'}锛氬悗楠屾鐜囨洸绾匡紙{feature === 'length' ? '鑺辫惣闀垮害' : '鑺辫惣瀹藉害'}锛?
          </h4>
          
          <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
            <rect width="700" height="400" fill="#fafafa" />
            
            {/* Axes */}
            <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
            <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
            
            {/* Three posterior curves */}
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - xMin) / (xMax - xMin)) * 600;
                const y = 350 - d.p1 * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#ef4444"
              strokeWidth="3"
              fill="none"
            />
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - xMin) / (xMax - xMin)) * 600;
                const y = 350 - d.p2 * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#10b981"
              strokeWidth="3"
              fill="none"
            />
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - xMin) / (xMax - xMin)) * 600;
                const y = 350 - d.p3 * 300;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#8b5cf6"
              strokeWidth="3"
              fill="none"
            />
            
            {/* Selected x line */}
            <line
              x1={60 + ((selectedX - xMin) / (xMax - xMin)) * 600}
              y1="350"
              x2={60 + ((selectedX - xMin) / (xMax - xMin)) * 600}
              y2="30"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            
            {/* Labels */}
            <text x="360" y="385" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
              {feature === 'length' ? 'Sepal length (cm)' : 'Sepal width (cm)'}
            </text>
            <text x="25" y="190" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 190)">
              Posterior
            </text>
            
            {/* Y-axis labels */}
            {[0, 0.5, 1.0].map(val => {
              const y = 350 - val * 300;
              return (
                <g key={val}>
                  <line x1="55" y1={y} x2="60" y2={y} stroke="#475569" strokeWidth="1" />
                  <text x="48" y={y + 4} fontSize="10" fill="#64748b" textAnchor="end">{val.toFixed(1)}</text>
                </g>
              );
            })}
            
            {/* Legend */}
            <g transform="translate(520, 50)">
              <line x1="0" y1="0" x2="30" y2="0" stroke="#ef4444" strokeWidth="3"/>
              <text x="35" y="4" fontSize="11" fill="#ef4444">C鈧?(Setosa)</text>
              <line x1="0" y1="20" x2="30" y2="20" stroke="#10b981" strokeWidth="3"/>
              <text x="35" y="24" fontSize="11" fill="#10b981">C鈧?(Versicolor)</text>
              <line x1="0" y1="40" x2="30" y2="40" stroke="#8b5cf6" strokeWidth="3"/>
              <text x="35" y="44" fontSize="11" fill="#8b5cf6">C鈧?(Virginica)</text>
            </g>
          </svg>
        </div>
      )}

      {viewMode === 'stacked' && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖feature === 'length' ? '15' : '18'}锛氬爢绉煴鐘跺浘锛堟垚鍛樺€煎彲瑙嗗寲锛?
          </h4>
          
          <svg width="100%" height="350" viewBox="0 0 900 350" preserveAspectRatio="xMidYMid meet">
            <rect width="900" height="350" fill="#fafafa" />
            
            {curveData.filter((_, i) => i % 8 === 0).map((d, i) => {
              const x = 50 + i * 40;
              const barWidth = 35;
              
              const h1 = d.p1 * 280;
              const h2 = d.p2 * 280;
              const h3 = d.p3 * 280;
              
              return (
                <g key={i}>
                  <rect x={x} y={320 - h1} width={barWidth} height={h1} fill="#ef4444" opacity="0.8"/>
                  <rect x={x} y={320 - h1 - h2} width={barWidth} height={h2} fill="#10b981" opacity="0.8"/>
                  <rect x={x} y={320 - h1 - h2 - h3} width={barWidth} height={h3} fill="#8b5cf6" opacity="0.8"/>
                  <text x={x + barWidth/2} y="338" fontSize="8" fill="#64748b" textAnchor="middle">
                    {d.x.toFixed(1)}
                  </text>
                </g>
              );
            })}
            
            <text x="450" y="30" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">
              鎴愬憳鍊奸殢鐗瑰緛鍙樺寲锛圡embership varies锛?
            </text>
          </svg>
          
          <div className="flex justify-center gap-6 mt-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>C鈧?(Setosa)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>C鈧?(Versicolor)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>C鈧?(Virginica)</span>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'pie' && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥緖feature === 'length' ? '15' : '18'}锛氶ゼ鍥撅紙鎴愬憳鍊煎彲瑙嗗寲锛?
          </h4>
          
          <div className="flex flex-wrap justify-center gap-8">
            {curveData.filter((_, i) => i % 15 === 0).map((d, i) => {
              const total = d.p1 + d.p2 + d.p3;
              let startAngle = 0;
              
              const slices = [
                { value: d.p1 / total, color: '#ef4444', label: 'C鈧? },
                { value: d.p2 / total, color: '#10b981', label: 'C鈧? },
                { value: d.p3 / total, color: '#8b5cf6', label: 'C鈧? },
              ];
              
              return (
                <div key={i} className="flex flex-col items-center">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="55" fill="#f0f0f0"/>
                    {slices.map((slice, idx) => {
                      const angle = slice.value * 2 * Math.PI;
                      const endAngle = startAngle + angle;
                      
                      const x1 = 60 + 50 * Math.cos(startAngle - Math.PI / 2);
                      const y1 = 60 + 50 * Math.sin(startAngle - Math.PI / 2);
                      const x2 = 60 + 50 * Math.cos(endAngle - Math.PI / 2);
                      const y2 = 60 + 50 * Math.sin(endAngle - Math.PI / 2);
                      
                      const largeArc = angle > Math.PI ? 1 : 0;
                      const path = `M 60 60 L ${x1} ${y1} A 50 50 0 ${largeArc} 1 ${x2} ${y2} Z`;
                      
                      startAngle = endAngle;
                      
                      return <path key={idx} d={path} fill={slice.color} opacity="0.8"/>;
                    })}
                  </svg>
                  <div className="text-xs text-slate-600 mt-2">x = {d.x.toFixed(1)}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-indigo-50 rounded-lg p-4 border-2 border-indigo-200">
          <div className="font-bold text-indigo-800 mb-2 text-sm">鐗瑰緛閫夋嫨</div>
          <div className="text-xs text-indigo-700">
            鈥?<strong>鑺辫惣闀垮害</strong>锛氬尯鍒嗚兘鍔涘己<br/>
            鈥?<strong>鑺辫惣瀹藉害</strong>锛氫篃鍙敤浜庡垎绫?br/>
            鈥?鍗曚竴鐗瑰緛鏈夊眬闄愭€?br/>
            鈥?涓嬩竴绔狅細澶氱壒寰佽仈鍚堝垎绫?
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">鍐崇瓥杈圭晫</div>
          <div className="text-xs text-purple-700">
            鈥?鍚庨獙姒傜巼浜ゅ弶鐐?br/>
            鈥?涓や釜绫诲埆姒傜巼鐩哥瓑<br/>
            鈥?鍒嗙被鍒囨崲鐨勪綅缃?br/>
            鈥?鍙鍖栧垎绫诲尯鍩?
          </div>
        </div>
      </div>
    </div>
  );
}
