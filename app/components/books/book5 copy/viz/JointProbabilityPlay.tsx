'use client';
import { useState, useMemo } from 'react';

export default function JointProbabilityPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [selectedX, setSelectedX] = useState(5.6);
  const [showScaling, setShowScaling] = useState(true);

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

  // Likelihood: f_X|Y(x|C_k)
  const likelihood1 = (x: number) => kdeEstimate(x, irisData.c1, bandwidth);
  const likelihood2 = (x: number) => kdeEstimate(x, irisData.c2, bandwidth);
  const likelihood3 = (x: number) => kdeEstimate(x, irisData.c3, bandwidth);

  // Prior: p_Y(C_k) = 1/3 for each class
  const prior1 = 1 / 3;
  const prior2 = 1 / 3;
  const prior3 = 1 / 3;

  // Joint: f_X,Y(x,C_k) = f_X|Y(x|C_k) * p_Y(C_k)
  const joint1 = (x: number) => likelihood1(x) * prior1;
  const joint2 = (x: number) => likelihood2(x) * prior2;
  const joint3 = (x: number) => likelihood3(x) * prior3;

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
    }));
  }, [xRange, bandwidth, irisData]);

  const maxLikelihood = Math.max(...curveData.flatMap(d => [d.l1, d.l2, d.l3]));
  const maxJoint = Math.max(...curveData.flatMap(d => [d.j1, d.j2, d.j3]));

  // Current values
  const currentValues = useMemo(() => {
    return {
      l1: likelihood1(selectedX),
      l2: likelihood2(selectedX),
      l3: likelihood3(selectedX),
      j1: joint1(selectedX),
      j2: joint2(selectedX),
      j3: joint3(selectedX),
    };
  }, [selectedX, bandwidth]);

  // Render single class scaling visualization
  const renderScalingChart = (
    classNum: number,
    likelihoodData: number[],
    jointData: number[],
    color: string,
    title: string
  ) => {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-3 text-center text-sm">
          {title}
        </h4>
        
        <svg width="100%" height="280" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid meet">
          <rect width="400" height="280" fill="#fafafa" />
          
          {/* Axes */}
          <line x1="50" y1="250" x2="370" y2="250" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="30" x2="50" y2="250" stroke="#475569" strokeWidth="2" />
          
          {/* Likelihood curve (light) */}
          <path
            d={curveData.map((d, i) => {
              const x = 50 + ((d.x - 4) / 4) * 320;
              const y = 250 - (likelihoodData[i] / maxLikelihood) * 200;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke={color}
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
            strokeDasharray="4,2"
          />
          
          {/* Joint curve (solid) with fill */}
          <defs>
            <linearGradient id={`gradient-joint-${classNum}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.5"/>
              <stop offset="100%" stopColor={color} stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          
          <path
            d={`M 50 250 ${curveData.map((d, i) => {
              const x = 50 + ((d.x - 4) / 4) * 320;
              const y = 250 - (jointData[i] / maxLikelihood) * 200;
              return `L ${x} ${y}`;
            }).join(' ')} L 370 250 Z`}
            fill={`url(#gradient-joint-${classNum})`}
          />
          
          <path
            d={curveData.map((d, i) => {
              const x = 50 + ((d.x - 4) / 4) * 320;
              const y = 250 - (jointData[i] / maxLikelihood) * 200;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke={color}
            strokeWidth="2.5"
            fill="none"
          />
          
          {/* Labels */}
          <text x="210" y="273" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 50 + ((val - 4) / 4) * 320;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1" />
                <text x={x} y="268" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <line x1="280" y1="50" x2="310" y2="50" stroke={color} strokeWidth="1.5" strokeDasharray="4,2" opacity="0.3"/>
          <text x="315" y="54" fontSize="9" fill="#64748b">Likelihood</text>
          <line x1="280" y1="65" x2="310" y2="65" stroke={color} strokeWidth="2.5"/>
          <text x="315" y="69" fontSize="9" fill="#64748b">Joint</text>
          
          {/* Area annotations */}
          <text x="310" y="90" fontSize="8" fill={color} fontWeight="bold">
            Area = 1/3
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃敆 鑱斿悎姒傜巼锛氬彲浠ヤ綔涓哄垎绫绘爣鍑?
        </h3>
        <p className="text-sm text-slate-500">Joint Probability: Can Be Used as Classification Criterion</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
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
          <h4 className="font-bold text-slate-700 mb-3 text-sm">甯﹀ h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Formula and Explanation */}
      <div className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 border-2 border-purple-300">
        <h4 className="font-bold text-purple-800 mb-3 text-sm">馃搻 鍏紡4锛氳仈鍚堟鐜囪绠?/h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-sm mb-3">
            f<sub>X,Y</sub>(x,C<sub>k</sub>) = f<sub>X|Y</sub>(x|C<sub>k</sub>) 脳 p<sub>Y</sub>(C<sub>k</sub>)
          </div>
          <div className="text-xs text-center text-purple-700 mb-3">
            鑱斿悎姒傜巼 = 浼肩劧姒傜巼 脳 鍏堥獙姒傜巼
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-red-50 rounded p-2">
              <div className="font-bold text-red-700">C鈧?/div>
              <div>{currentValues.l1.toFixed(3)} 脳 1/3</div>
              <div className="font-bold">= {currentValues.j1.toFixed(4)}</div>
            </div>
            <div className="bg-green-50 rounded p-2">
              <div className="font-bold text-green-700">C鈧?/div>
              <div>{currentValues.l2.toFixed(3)} 脳 1/3</div>
              <div className="font-bold">= {currentValues.j2.toFixed(4)}</div>
            </div>
            <div className="bg-purple-50 rounded p-2">
              <div className="font-bold text-purple-700">C鈧?/div>
              <div>{currentValues.l3.toFixed(3)} 脳 1/3</div>
              <div className="font-bold">= {currentValues.j3.toFixed(4)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Three scaling charts (Figure 4 a, b, c) */}
      {showScaling && (
        <div className="mb-6">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍥? (a)(b)(c)锛氫粠浼肩劧姒傜巼鍒拌仈鍚堟鐜囩殑缂╂斁杩囩▼
          </h4>
          <div className="grid md:grid-cols-3 gap-4">
            {renderScalingChart(
              1,
              curveData.map(d => d.l1),
              curveData.map(d => d.j1),
              '#ef4444',
              '(a) C鈧?(Setosa)'
            )}
            {renderScalingChart(
              2,
              curveData.map(d => d.l2),
              curveData.map(d => d.j2),
              '#10b981',
              '(b) C鈧?(Versicolor)'
            )}
            {renderScalingChart(
              3,
              curveData.map(d => d.l3),
              curveData.map(d => d.j3),
              '#8b5cf6',
              '(c) C鈧?(Virginica)'
            )}
          </div>
        </div>
      )}

      {/* Comparison chart (Figure 4d) */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          鍥? (d)锛氭瘮杈冧笁涓仈鍚堟鐜?PDF 鏇茬嚎锛堝彲浣滀负鍒嗙被鏍囧噯锛?
        </h4>
        
        <svg width="100%" height="400" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid-joint" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="700" height="400" fill="url(#grid-joint)" />
          
          {/* Axes */}
          <line x1="60" y1="350" x2="660" y2="350" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="350" stroke="#475569" strokeWidth="2" />
          
          {/* Joint curves */}
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 350 - (d.j1 / maxJoint) * 300;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#ef4444"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 350 - (d.j2 / maxJoint) * 300;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 350 - (d.j3 / maxJoint) * 300;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#8b5cf6"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          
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
          
          {/* Labels */}
          <text x="360" y="385" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="190" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 190)">
            Joint PDF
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
          <g transform="translate(500, 50)">
            <text x="0" y="0" fontSize="12" fill="#64748b" fontWeight="bold">鑱斿悎姒傜巼:</text>
            <line x1="0" y1="18" x2="40" y2="18" stroke="#ef4444" strokeWidth="3"/>
            <text x="45" y="22" fontSize="11" fill="#64748b">C鈧?(Setosa)</text>
            <line x1="0" y1="38" x2="40" y2="38" stroke="#10b981" strokeWidth="3"/>
            <text x="45" y="42" fontSize="11" fill="#64748b">C鈧?(Versicolor)</text>
            <line x1="0" y1="58" x2="40" y2="58" stroke="#8b5cf6" strokeWidth="3"/>
            <text x="45" y="62" fontSize="11" fill="#64748b">C鈧?(Virginica)</text>
          </g>
          
          {/* Classification annotation */}
          {currentValues.j1 > currentValues.j2 && currentValues.j1 > currentValues.j3 && (
            <text x="360" y="60" fontSize="14" fill="#ef4444" textAnchor="middle" fontWeight="bold">
              x={selectedX.toFixed(1)}鏃讹紝鍒嗙被涓?C鈧?(鏈€楂樿仈鍚堟鐜?
            </text>
          )}
          {currentValues.j2 > currentValues.j1 && currentValues.j2 > currentValues.j3 && (
            <text x="360" y="60" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">
              x={selectedX.toFixed(1)}鏃讹紝鍒嗙被涓?C鈧?(鏈€楂樿仈鍚堟鐜?
            </text>
          )}
          {currentValues.j3 > currentValues.j1 && currentValues.j3 > currentValues.j2 && (
            <text x="360" y="60" fontSize="14" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
              x={selectedX.toFixed(1)}鏃讹紝鍒嗙被涓?C鈧?(鏈€楂樿仈鍚堟鐜?
            </text>
          )}
        </svg>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">闈㈢Н鍙樺寲</div>
          <div className="text-xs text-purple-700 space-y-1">
            鈥?<strong>浼肩劧姒傜巼</strong>锛氶潰绉?= 1<br/>
            鈥?<strong>鑱斿悎姒傜巼</strong>锛氶潰绉?= p<sub>Y</sub>(C<sub>k</sub>) = 1/3<br/>
            鈥?<strong>缂╂斁鍥犲瓙</strong>锛氬厛楠屾鐜?br/>
            鈥?浼肩劧脳(1/3) = 鑱斿悎
          </div>
        </div>

        <div className="bg-pink-50 rounded-lg p-4 border-2 border-pink-200">
          <div className="font-bold text-pink-800 mb-2 text-sm">鍒嗙被鏍囧噯</div>
          <div className="text-xs text-pink-700 space-y-1">
            鈥?姣旇緝涓夋潯鑱斿悎姒傜巼鏇茬嚎楂樹綆<br/>
            鈥?<strong>鏈€楂樼殑鑱斿悎姒傜巼</strong>鈫掑垎绫荤粨鏋?br/>
            鈥?涓嶉渶瑕佽绠楄瘉鎹洜瀛?br/>
            鈥?涓嶉渶瑕佸綊涓€鍖?
          </div>
        </div>
      </div>

      {/* Formula Box */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-purple-300">
        <div className="font-bold text-slate-700 mb-2 text-sm">馃搳 鑱斿悎姒傜巼鐗规€?/div>
        <div className="text-sm text-slate-600 space-y-2">
          <div className="bg-purple-50 rounded p-3">
            <strong>1. 鏄鐜囧瘑搴﹀嚱鏁癙DF</strong><br/>
            f<sub>X,Y</sub>(x,C<sub>k</sub>)涔熸槸PDF锛屼笉鏄?姒傜巼"
          </div>
          <div className="bg-pink-50 rounded p-3">
            <strong>2. 闈㈢Н涓哄厛楠屾鐜?/strong><br/>
            鈭?f<sub>X,Y</sub>(x,C<sub>k</sub>)dx = p<sub>Y</sub>(C<sub>k</sub>) = 1/3
          </div>
          <div className="bg-purple-50 rounded p-3">
            <strong>3. 鍙綔涓哄垎绫讳緷鎹?/strong><br/>
            argmax<sub>k</sub> f<sub>X,Y</sub>(x,C<sub>k</sub>) 鈫?鍒嗙被缁撴灉
          </div>
        </div>
      </div>
    </div>
  );
}
