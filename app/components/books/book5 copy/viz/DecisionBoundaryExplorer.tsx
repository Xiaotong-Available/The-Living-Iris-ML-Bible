'use client';
import { useState, useMemo, useCallback } from 'react';

interface Point {
  x1: number;
  x2: number;
  label?: number;
}

export default function DecisionBoundaryExplorer() {
  const [mousePos, setMousePos] = useState<{ x1: number; x2: number } | null>(null);
  const [showSamples, setShowSamples] = useState<boolean>(true);
  const [showConfidence, setShowConfidence] = useState<boolean>(true);

  // 楦㈠熬鑺变笁涓被鍒殑鍙傛暟锛堢畝鍖栫増锛?
  const classParams = [
    { name: 'Setosa', color: '#ef4444', mean: [5.0, 3.4], cov: [[0.12, 0.01], [0.01, 0.14]] },
    { name: 'Versicolor', color: '#10b981', mean: [5.9, 2.8], cov: [[0.27, 0.09], [0.09, 0.10]] },
    { name: 'Virginica', color: '#8b5cf6', mean: [6.6, 3.0], cov: [[0.41, 0.09], [0.09, 0.10]] }
  ];

  // 妯℃嫙鏍锋湰鐐癸紙姣忎釜绫诲埆10涓偣锛?
  const samplePoints: Point[] = useMemo(() => {
    const points: Point[] = [];
    // Setosa
    [[5.1, 3.5], [4.9, 3.0], [4.7, 3.2], [4.6, 3.1], [5.0, 3.6], 
     [5.4, 3.9], [4.6, 3.4], [5.0, 3.4], [4.4, 2.9], [4.9, 3.1]].forEach(p => 
      points.push({ x1: p[0], x2: p[1], label: 0 })
    );
    // Versicolor
    [[7.0, 3.2], [6.4, 3.2], [6.9, 3.1], [5.5, 2.3], [6.5, 2.8],
     [5.7, 2.8], [6.3, 3.3], [4.9, 2.4], [6.6, 2.9], [5.2, 2.7]].forEach(p => 
      points.push({ x1: p[0], x2: p[1], label: 1 })
    );
    // Virginica
    [[6.3, 3.3], [5.8, 2.7], [7.1, 3.0], [6.3, 2.9], [6.5, 3.0],
     [7.6, 3.0], [4.9, 2.5], [7.3, 2.9], [6.7, 2.5], [7.2, 3.6]].forEach(p => 
      points.push({ x1: p[0], x2: p[1], label: 2 })
    );
    return points;
  }, []);

  // 璁＄畻浜屽厓楂樻柉PDF锛堢畝鍖栫増锛屼笉鑰冭檻鍗忔柟宸級
  const gaussianPDF = useCallback((x1: number, x2: number, mean: number[], std: number[]) => {
    const d1 = (x1 - mean[0]) / std[0];
    const d2 = (x2 - mean[1]) / std[1];
    const exponent = -(d1 * d1 + d2 * d2) / 2;
    return Math.exp(exponent);
  }, []);

  // 璁＄畻缁欏畾鐐圭殑鍚庨獙姒傜巼
  const calculatePosteriors = useCallback((x1: number, x2: number) => {
    const likelihoods = classParams.map(cls => 
      gaussianPDF(x1, x2, cls.mean, [Math.sqrt(cls.cov[0][0]), Math.sqrt(cls.cov[1][1])])
    );
    
    const priors = [1/3, 1/3, 1/3];
    const unnormalized = likelihoods.map((l, i) => l * priors[i]);
    const evidence = unnormalized.reduce((a, b) => a + b, 0);
    
    if (evidence === 0) return [0, 0, 0];
    return unnormalized.map(u => u / evidence);
  }, [classParams, gaussianPDF]);

  // 榧犳爣绉诲姩澶勭悊
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // 杞崲涓烘暟鎹潗鏍?
    const width = 500;
    const height = 400;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    const x1Min = 4.0;
    const x1Max = 8.0;
    const x2Min = 2.0;
    const x2Max = 4.5;
    
    const dataX1 = x1Min + ((x - padding) / chartWidth) * (x1Max - x1Min);
    const dataX2 = x2Max - ((y - padding) / chartHeight) * (x2Max - x2Min);
    
    if (dataX1 >= x1Min && dataX1 <= x1Max && dataX2 >= x2Min && dataX2 <= x2Max) {
      setMousePos({ x1: dataX1, x2: dataX2 });
    }
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  // 褰撳墠榧犳爣浣嶇疆鐨勫悗楠屾鐜?
  const currentPosteriors = mousePos ? calculatePosteriors(mousePos.x1, mousePos.x2) : [0, 0, 0];
  const maxPosteriorIdx = currentPosteriors.indexOf(Math.max(...currentPosteriors));

  // 鐢熸垚鍐崇瓥杈圭晫缃戞牸
  const decisionGrid = useMemo(() => {
    const gridSize = 50;
    const x1Min = 4.0;
    const x1Max = 8.0;
    const x2Min = 2.0;
    const x2Max = 4.5;
    
    const grid: { x1: number; x2: number; class: number; confidence: number }[] = [];
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Min + (i / (gridSize - 1)) * (x1Max - x1Min);
        const x2 = x2Min + (j / (gridSize - 1)) * (x2Max - x2Min);
        const posteriors = calculatePosteriors(x1, x2);
        const maxIdx = posteriors.indexOf(Math.max(...posteriors));
        const confidence = Math.max(...posteriors);
        
        grid.push({ x1, x2, class: maxIdx, confidence });
      }
    }
    
    return grid;
  }, [calculatePosteriors]);

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border-2 border-pink-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃幆</span>
            鍐崇瓥杈圭晫鎺㈢储鍣?Decision Boundary Explorer
          </h3>
          <p className="text-slate-600 mt-2">榧犳爣绉诲姩鍒颁换鎰忎綅缃紝鏌ョ湅鍚庨獙姒傜巼鍜屽垎绫荤粨鏋?/p>
        </div>
      </div>

      {/* 鎺у埗寮€鍏?*/}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setShowSamples(!showSamples)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            showSamples ? 'bg-indigo-500 text-white' : 'bg-white text-indigo-500 border-2 border-indigo-500'
          }`}
        >
          {showSamples ? '闅愯棌' : '鏄剧ず'}鏍锋湰鐐?
        </button>
        <button
          onClick={() => setShowConfidence(!showConfidence)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            showConfidence ? 'bg-purple-500 text-white' : 'bg-white text-purple-500 border-2 border-purple-500'
          }`}
        >
          {showConfidence ? '闅愯棌' : '鏄剧ず'}缃俊搴?
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 宸︿晶锛氬喅绛栧尯鍩熷彲瑙嗗寲 */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-slate-700 mb-3">鍐崇瓥鍖哄煙涓庤竟鐣?/h4>
          
          <svg 
            viewBox="0 0 500 440" 
            className="w-full h-auto border-2 border-slate-300 rounded cursor-crosshair"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* 鍐崇瓥鍖哄煙鑳屾櫙锛堢綉鏍肩潃鑹诧級 */}
            {decisionGrid.map((cell, idx) => {
              const width = 500;
              const height = 400;
              const padding = 40;
              const chartWidth = width - padding * 2;
              const chartHeight = height - padding * 2;
              
              const x1Min = 4.0;
              const x1Max = 8.0;
              const x2Min = 2.0;
              const x2Max = 4.5;
              
              const px = padding + ((cell.x1 - x1Min) / (x1Max - x1Min)) * chartWidth;
              const py = padding + chartHeight - ((cell.x2 - x2Min) / (x2Max - x2Min)) * chartHeight;
              const cellSize = chartWidth / 49;
              
              const baseOpacity = showConfidence ? cell.confidence * 0.3 : 0.15;
              
              return (
                <rect
                  key={idx}
                  x={px - cellSize/2}
                  y={py - cellSize/2}
                  width={cellSize}
                  height={cellSize}
                  fill={classParams[cell.class].color}
                  opacity={baseOpacity}
                />
              );
            })}

            {/* 鍧愭爣杞?*/}
            <line x1="40" y1="360" x2="460" y2="360" stroke="#475569" strokeWidth="2" />
            <line x1="40" y1="360" x2="40" y2="40" stroke="#475569" strokeWidth="2" />
            
            {/* X杞存爣绛?*/}
            <text x="40" y="385" fill="#64748b" fontSize="11">4.0</text>
            <text x="250" y="385" fill="#64748b" fontSize="11" textAnchor="middle">6.0</text>
            <text x="460" y="385" fill="#64748b" fontSize="11" textAnchor="end">8.0</text>
            <text x="250" y="405" fill="#475569" fontSize="13" fontWeight="bold" textAnchor="middle">
              X鈧?(鑺辫惣闀垮害 cm)
            </text>
            
            {/* Y杞存爣绛?*/}
            <text x="20" y="365" fill="#64748b" fontSize="11">2.0</text>
            <text x="20" y="200" fill="#64748b" fontSize="11">3.2</text>
            <text x="20" y="45" fill="#64748b" fontSize="11">4.5</text>
            <text 
              x="15" 
              y="200" 
              fill="#475569" 
              fontSize="13" 
              fontWeight="bold" 
              transform="rotate(-90 15 200)"
            >
              X鈧?(鑺辫惣瀹藉害 cm)
            </text>

            {/* 鏍锋湰鐐?*/}
            {showSamples && samplePoints.map((point, idx) => {
              const width = 500;
              const height = 400;
              const padding = 40;
              const chartWidth = width - padding * 2;
              const chartHeight = height - padding * 2;
              
              const x1Min = 4.0;
              const x1Max = 8.0;
              const x2Min = 2.0;
              const x2Max = 4.5;
              
              const px = padding + ((point.x1 - x1Min) / (x1Max - x1Min)) * chartWidth;
              const py = padding + chartHeight - ((point.x2 - x2Min) / (x2Max - x2Min)) * chartHeight;
              
              return (
                <circle
                  key={idx}
                  cx={px}
                  cy={py}
                  r="4"
                  fill={classParams[point.label!].color}
                  stroke="white"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              );
            })}

            {/* 榧犳爣浣嶇疆鏍囪 */}
            {mousePos && (
              <>
                <line
                  x1={40 + ((mousePos.x1 - 4.0) / 4.0) * 420}
                  y1="40"
                  x2={40 + ((mousePos.x1 - 4.0) / 4.0) * 420}
                  y2="360"
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
                <line
                  x1="40"
                  y1={40 + 320 - ((mousePos.x2 - 2.0) / 2.5) * 320}
                  x2="460"
                  y2={40 + 320 - ((mousePos.x2 - 2.0) / 2.5) * 320}
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                />
                <circle
                  cx={40 + ((mousePos.x1 - 4.0) / 4.0) * 420}
                  cy={40 + 320 - ((mousePos.x2 - 2.0) / 2.5) * 320}
                  r="6"
                  fill={classParams[maxPosteriorIdx].color}
                  stroke="white"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>

          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            {classParams.map((cls, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-slate-50 rounded p-2">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: cls.color }}
                />
                <span className="font-medium text-slate-700">{cls.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 鍙充晶锛氬悗楠屾鐜囧疄鏃舵樉绀?*/}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h4 className="font-bold text-slate-700 mb-3">褰撳墠浣嶇疆淇℃伅</h4>
            {mousePos ? (
              <div className="space-y-2 text-sm">
                <div className="bg-slate-50 rounded p-3">
                  <div className="text-xs text-slate-600 mb-1">鍧愭爣</div>
                  <div className="font-mono text-slate-800">
                    X鈧?= {mousePos.x1.toFixed(2)} cm<br/>
                    X鈧?= {mousePos.x2.toFixed(2)} cm
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded p-3 border-2 border-pink-300">
                  <div className="text-xs text-pink-700 mb-1 font-bold">棰勬祴绫诲埆</div>
                  <div className="text-lg font-bold" style={{ color: classParams[maxPosteriorIdx].color }}>
                    {classParams[maxPosteriorIdx].name}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400 py-8 text-sm">
                灏嗛紶鏍囩Щ鍔ㄥ埌宸︿晶<br/>鍥捐〃涓婃煡鐪嬭鎯?
              </div>
            )}
          </div>

          {mousePos && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h4 className="font-bold text-slate-700 mb-3">鍚庨獙姒傜巼鍒嗗竷</h4>
              <div className="space-y-3">
                {classParams.map((cls, idx) => {
                  const prob = currentPosteriors[idx];
                  return (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium" style={{ color: cls.color }}>
                          {cls.name}
                        </span>
                        <span className="font-bold" style={{ color: cls.color }}>
                          {(prob * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{ 
                            width: `${prob * 100}%`,
                            backgroundColor: cls.color
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-4 bg-slate-50 rounded p-3 text-xs text-slate-700">
                <strong>鍒嗙被缃俊搴︼細</strong>
                {(Math.max(...currentPosteriors) * 100).toFixed(1)}%
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 璇存槑涓庡缓璁?*/}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">馃挕</span>
            <div>
              <div className="font-bold text-blue-800 mb-1 text-sm">鍐崇瓥杈圭晫瑙ｈ</div>
              <div className="text-blue-900 text-xs space-y-1">
                <div>鈥?<strong>棰滆壊鍖哄煙</strong>锛氫笉鍚岄鑹蹭唬琛ㄤ笉鍚岀被鍒殑鍐崇瓥鍖哄煙</div>
                <div>鈥?<strong>棰滆壊娣辨祬</strong>锛歿showConfidence ? '娣辫壊=楂樼疆淇″害锛屾祬鑹?浣庣疆淇″害' : '鍏抽棴缃俊搴︽樉绀?}</div>
                <div>鈥?<strong>鍐崇瓥杈圭晫</strong>锛氫袱涓鑹插尯鍩熺殑浜ょ晫澶?/div>
                <div>鈥?<strong>杈圭晫闄勮繎</strong>锛氬垎绫讳笉纭畾鎬уぇ锛屽悗楠屾鐜囨帴杩?/div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">馃幆</span>
            <div>
              <div className="font-bold text-green-800 mb-1 text-sm">鎺㈢储寤鸿</div>
              <div className="text-green-900 text-xs space-y-1">
                <div>鈥?绉诲姩榧犳爣鍒?strong>鍐崇瓥杈圭晫</strong>闄勮繎锛岃瀵熸鐜囧彉鍖?/div>
                <div>鈥?鎵惧埌涓変釜绫诲埆鍚庨獙姒傜巼閮芥帴杩?3%鐨勫尯鍩?/div>
                <div>鈥?瀵规瘮鍖哄煙<strong>涓績</strong>锛堥珮缃俊锛夊拰<strong>杈圭晫</strong>锛堜綆缃俊锛?/div>
                <div>鈥?鐞嗚В涓轰粈涔圫etosa鍖哄煙涓庡叾浠栦袱涓被鍒?strong>鍒嗙</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
