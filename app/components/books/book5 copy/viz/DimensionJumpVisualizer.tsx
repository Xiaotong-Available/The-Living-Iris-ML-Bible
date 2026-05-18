'use client';
import { useState, useMemo } from 'react';

interface ClassData {
  name: string;
  color: string;
  univariate: {
    mean: number;
    std: number;
  };
  bivariate: {
    meanX1: number;
    meanX2: number;
    stdX1: number;
    stdX2: number;
  };
}

export default function DimensionJumpVisualizer() {
  const [selectedClass, setSelectedClass] = useState<number>(0);
  const [showAccuracy, setShowAccuracy] = useState<boolean>(true);

  // 楦㈠熬鑺变笁涓被鍒殑妯℃嫙鍙傛暟锛堝熀浜庣湡瀹炴暟鎹殑杩戜技鍊硷級
  const classData: ClassData[] = [
    {
      name: 'Setosa',
      color: '#ef4444',
      univariate: { mean: 5.0, std: 0.35 },
      bivariate: { meanX1: 5.0, meanX2: 3.4, stdX1: 0.35, stdX2: 0.38 }
    },
    {
      name: 'Versicolor',
      color: '#10b981',
      univariate: { mean: 5.9, std: 0.52 },
      bivariate: { meanX1: 5.9, meanX2: 2.8, stdX1: 0.52, stdX2: 0.31 }
    },
    {
      name: 'Virginica',
      color: '#8b5cf6',
      univariate: { mean: 6.6, std: 0.64 },
      bivariate: { meanX1: 6.6, meanX2: 3.0, stdX1: 0.64, stdX2: 0.32 }
    }
  ];

  // 鐢熸垚楂樻柉鍒嗗竷鏇茬嚎锛堜竴鍏冿級
  const generateUnivariateGaussian = (mean: number, std: number, points: number = 100) => {
    const xs: number[] = [];
    const ys: number[] = [];
    const xMin = 4.0;
    const xMax = 8.0;
    
    for (let i = 0; i <= points; i++) {
      const x = xMin + (i / points) * (xMax - xMin);
      const exponent = -Math.pow(x - mean, 2) / (2 * Math.pow(std, 2));
      const y = Math.exp(exponent) / (std * Math.sqrt(2 * Math.PI));
      xs.push(x);
      ys.push(y);
    }
    
    return { xs, ys };
  };

  // 鐢熸垚浜屽厓楂樻柉鍒嗗竷鐨勭瓑楂樼嚎鐐?
  const generateBivariateContour = (
    meanX1: number,
    meanX2: number,
    stdX1: number,
    stdX2: number,
    level: number = 1
  ) => {
    const points: { x1: number; x2: number }[] = [];
    const numPoints = 50;
    
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * 2 * Math.PI;
      const radiusX1 = level * stdX1;
      const radiusX2 = level * stdX2;
      
      points.push({
        x1: meanX1 + radiusX1 * Math.cos(angle),
        x2: meanX2 + radiusX2 * Math.sin(angle)
      });
    }
    
    return points;
  };

  // SVG璺緞鐢熸垚
  const generateUnivariatePath = (curve: { xs: number[]; ys: number[] }) => {
    const width = 300;
    const height = 150;
    const padding = 30;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const xMin = 4.0;
    const xMax = 8.0;
    const maxY = Math.max(...curve.ys);

    const points = curve.xs.map((x, i) => {
      const px = padding + ((x - xMin) / (xMax - xMin)) * chartWidth;
      const py = padding + chartHeight - (curve.ys[i] / maxY) * chartHeight * 0.9;
      return `${px},${py}`;
    });

    return `M ${points.join(' L ')}`;
  };

  const generateBivariatePath = (points: { x1: number; x2: number }[]) => {
    const width = 300;
    const height = 300;
    const padding = 30;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const x1Min = 4.0;
    const x1Max = 8.0;
    const x2Min = 2.0;
    const x2Max = 4.5;

    const pathPoints = points.map(p => {
      const px = padding + ((p.x1 - x1Min) / (x1Max - x1Min)) * chartWidth;
      const py = padding + chartHeight - ((p.x2 - x2Min) / (x2Max - x2Min)) * chartHeight;
      return `${px},${py}`;
    });

    return `M ${pathPoints.join(' L ')} Z`;
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃攧</span>
            缁村害璺宠穬鍙鍖栧櫒 Dimension Jump Visualizer
          </h3>
          <p className="text-slate-600 mt-2">浠庝竴缁村埌浜岀淮锛氱悊瑙ｅ涓€涓壒寰佸甫鏉ョ殑鏀瑰彉</p>
        </div>
        <button
          onClick={() => setShowAccuracy(!showAccuracy)}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium transition-colors text-sm"
        >
          {showAccuracy ? '闅愯棌' : '鏄剧ず'}鍑嗙‘鐜?
        </button>
      </div>

      {/* 绫诲埆閫夋嫨 */}
      <div className="bg-white rounded-xl p-5 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-3">閫夋嫨楦㈠熬鑺辩被鍒細</h4>
        <div className="flex gap-3">
          {classData.map((cls, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedClass(idx)}
              className={`flex-1 px-4 py-3 rounded-lg font-bold text-white transition-all ${
                selectedClass === idx ? 'ring-4 ring-offset-2' : 'opacity-60 hover:opacity-80'
              }`}
              style={{ 
                backgroundColor: cls.color,
                ...(selectedClass === idx && { boxShadow: `0 0 0 4px ${cls.color}40` })
              }}
            >
              {cls.name}
            </button>
          ))}
        </div>
      </div>

      {/* 骞舵帓瀵规瘮锛氫竴鍏?vs 浜屽厓 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 宸︿晶锛氫竴鍏冭礉鍙舵柉鎺ㄦ柇 */}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-blue-800">馃搹 涓€鍏冭礉鍙舵柉鎺ㄦ柇</h4>
            <div className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded">1D绌洪棿</div>
          </div>
          
          <div className="mb-3 text-sm text-slate-700">
            <strong>鐗瑰緛锛?/strong>X鈧侊紙鑺辫惣闀垮害锛?
          </div>

          <svg viewBox="0 0 300 180" className="w-full h-auto border border-slate-200 rounded">
            {/* 鍧愭爣杞?*/}
            <line x1="30" y1="150" x2="270" y2="150" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="30" y1="150" x2="30" y2="30" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* X杞存爣绛?*/}
            <text x="30" y="170" fill="#64748b" fontSize="10">4.0</text>
            <text x="150" y="170" fill="#64748b" fontSize="10" textAnchor="middle">6.0</text>
            <text x="270" y="170" fill="#64748b" fontSize="10" textAnchor="end">8.0</text>
            <text x="150" y="178" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">
              X鈧?(cm)
            </text>
            
            {/* Y杞存爣绛?*/}
            <text x="10" y="35" fill="#475569" fontSize="10">PDF</text>

            {/* 缁樺埗鎵€鏈夌被鍒殑鏇茬嚎 */}
            {classData.map((cls, idx) => {
              const curve = generateUnivariateGaussian(cls.univariate.mean, cls.univariate.std);
              return (
                <path
                  key={idx}
                  d={generateUnivariatePath(curve)}
                  fill="none"
                  stroke={cls.color}
                  strokeWidth={selectedClass === idx ? "3" : "1.5"}
                  opacity={selectedClass === idx ? "1" : "0.3"}
                />
              );
            })}

            {/* 褰撳墠閫変腑绫诲埆鐨勫潎鍊兼爣璁?*/}
            <line
              x1={30 + ((classData[selectedClass].univariate.mean - 4.0) / 4.0) * 240}
              y1="40"
              x2={30 + ((classData[selectedClass].univariate.mean - 4.0) / 4.0) * 240}
              y2="150"
              stroke={classData[selectedClass].color}
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <circle
              cx={30 + ((classData[selectedClass].univariate.mean - 4.0) / 4.0) * 240}
              cy="40"
              r="4"
              fill={classData[selectedClass].color}
            />
          </svg>

          <div className="mt-4 space-y-2 text-xs">
            <div className="bg-blue-50 rounded p-3">
              <div className="font-bold text-blue-800 mb-1">褰撳墠绫诲埆鍙傛暟</div>
              <div className="text-blue-700 space-y-1">
                <div>鍧囧€?渭 = {classData[selectedClass].univariate.mean.toFixed(2)} cm</div>
                <div>鏍囧噯宸?蟽 = {classData[selectedClass].univariate.std.toFixed(2)} cm</div>
              </div>
            </div>
            <div className="bg-red-50 rounded p-3">
              <div className="font-bold text-red-800 mb-1">鈿狅笍 闂</div>
              <div className="text-red-700">
                涓変釜绫诲埆鐨勫垎甯?strong>鏈夐噸鍙?/strong>锛?
                鐗瑰埆鏄疺ersicolor鍜孷irginica闅句互鍖哄垎锛?
              </div>
            </div>
          </div>
        </div>

        {/* 鍙充晶锛氫簩鍏冭礉鍙舵柉鎺ㄦ柇 */}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-emerald-800">馃搻 浜屽厓璐濆彾鏂帹鏂?/h4>
            <div className="text-xs text-emerald-600 bg-emerald-50 px-3 py-1 rounded">2D骞抽潰</div>
          </div>
          
          <div className="mb-3 text-sm text-slate-700">
            <strong>鐗瑰緛锛?/strong>X鈧侊紙闀垮害锛? X鈧傦紙瀹藉害锛?
          </div>

          <svg viewBox="0 0 300 330" className="w-full h-auto border border-slate-200 rounded">
            {/* 鍧愭爣杞?*/}
            <line x1="30" y1="270" x2="270" y2="270" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="30" y1="270" x2="30" y2="30" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* X杞存爣绛?*/}
            <text x="30" y="290" fill="#64748b" fontSize="10">4.0</text>
            <text x="150" y="290" fill="#64748b" fontSize="10" textAnchor="middle">6.0</text>
            <text x="270" y="290" fill="#64748b" fontSize="10" textAnchor="end">8.0</text>
            <text x="150" y="310" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">
              X鈧?(cm)
            </text>
            
            {/* Y杞存爣绛?*/}
            <text x="10" y="270" fill="#64748b" fontSize="10">2.0</text>
            <text x="10" y="150" fill="#64748b" fontSize="10">3.2</text>
            <text x="10" y="30" fill="#64748b" fontSize="10">4.5</text>
            <text 
              x="15" 
              y="150" 
              fill="#475569" 
              fontSize="11" 
              fontWeight="bold" 
              transform="rotate(-90 15 150)"
            >
              X鈧?(cm)
            </text>

            {/* 缁樺埗鎵€鏈夌被鍒殑绛夐珮绾挎き鍦嗭紙1蟽鍜?蟽锛?*/}
            {classData.map((cls, idx) => {
              const contour1 = generateBivariateContour(
                cls.bivariate.meanX1,
                cls.bivariate.meanX2,
                cls.bivariate.stdX1,
                cls.bivariate.stdX2,
                1
              );
              const contour2 = generateBivariateContour(
                cls.bivariate.meanX1,
                cls.bivariate.meanX2,
                cls.bivariate.stdX1,
                cls.bivariate.stdX2,
                2
              );
              
              return (
                <g key={idx}>
                  <path
                    d={generateBivariatePath(contour2)}
                    fill={cls.color}
                    opacity={selectedClass === idx ? "0.15" : "0.05"}
                    stroke="none"
                  />
                  <path
                    d={generateBivariatePath(contour1)}
                    fill={cls.color}
                    opacity={selectedClass === idx ? "0.25" : "0.08"}
                    stroke={cls.color}
                    strokeWidth={selectedClass === idx ? "2" : "1"}
                  />
                </g>
              );
            })}

            {/* 褰撳墠閫変腑绫诲埆鐨勪腑蹇冪偣鏍囪 */}
            <circle
              cx={30 + ((classData[selectedClass].bivariate.meanX1 - 4.0) / 4.0) * 240}
              cy={270 - ((classData[selectedClass].bivariate.meanX2 - 2.0) / 2.5) * 240}
              r="5"
              fill={classData[selectedClass].color}
              stroke="white"
              strokeWidth="2"
            />
          </svg>

          <div className="mt-4 space-y-2 text-xs">
            <div className="bg-emerald-50 rounded p-3">
              <div className="font-bold text-emerald-800 mb-1">褰撳墠绫诲埆鍙傛暟</div>
              <div className="text-emerald-700 space-y-1">
                <div>X鈧? 渭鈧?= {classData[selectedClass].bivariate.meanX1.toFixed(2)}, 
                     蟽鈧?= {classData[selectedClass].bivariate.stdX1.toFixed(2)}</div>
                <div>X鈧? 渭鈧?= {classData[selectedClass].bivariate.meanX2.toFixed(2)}, 
                     蟽鈧?= {classData[selectedClass].bivariate.stdX2.toFixed(2)}</div>
              </div>
            </div>
            <div className="bg-green-50 rounded p-3">
              <div className="font-bold text-green-800 mb-1">鉁?鏀瑰杽</div>
              <div className="text-green-700">
                澧炲姞X鈧傦紙瀹藉害锛夊悗锛屼笁涓被鍒湪<strong>浜岀淮骞抽潰</strong>涓?
                <strong>鍖哄垎鏇存竻鏅?/strong>锛?
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 鍑嗙‘鐜囧姣?*/}
      {showAccuracy && (
        <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border-2 border-amber-300">
          <h4 className="font-bold text-amber-800 mb-4 text-center">馃搳 鍒嗙被鍑嗙‘鐜囧姣?/h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-5">
              <div className="text-center mb-3">
                <div className="text-sm font-bold text-blue-800 mb-2">涓€鍏冨垎绫?/div>
                <div className="text-6xl font-bold text-blue-600">85%</div>
                <div className="text-xs text-blue-600 mt-1">锛堜粎鐢╔鈧侊級</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>鈥?Setosa vs 鍏朵粬: 100%</div>
                <div>鈥?Versicolor vs Virginica: 70%</div>
                <div>鈥?鎬讳綋: ~85%</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5">
              <div className="text-center mb-3">
                <div className="text-sm font-bold text-emerald-800 mb-2">浜屽厓鍒嗙被</div>
                <div className="text-6xl font-bold text-emerald-600">96%</div>
                <div className="text-xs text-emerald-600 mt-1">锛圶鈧?+ X鈧傦級</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>鈥?Setosa vs 鍏朵粬: 100%</div>
                <div>鈥?Versicolor vs Virginica: 92%</div>
                <div>鈥?鎬讳綋: ~96%</div>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-amber-100 rounded p-4">
            <div className="flex items-start gap-2">
              <span className="text-xl">馃搱</span>
              <div className="flex-1">
                <div className="font-bold text-amber-800 mb-1 text-sm">鍑嗙‘鐜囨彁鍗?+11%</div>
                <div className="text-amber-900 text-xs">
                  澧炲姞绗簩涓壒寰侊紙鑺辫惣瀹藉害锛夊甫鏉ヤ簡<strong>鏄捐憲鐨勫噯纭巼鎻愬崌</strong>锛?
                  杩欐槸鍥犱负X鈧傛彁渚涗簡<strong>浜掕ˉ淇℃伅</strong>锛屽府鍔╁尯鍒嗗師鏈湪X鈧佽酱涓婇噸鍙犵殑鏍锋湰銆?
                  杩欏氨鏄?strong>澶氱壒寰佽瀺鍚?/strong>鐨勫▉鍔涳紒
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="flex items-start gap-2">
          <span className="text-xl">馃幆</span>
          <div>
            <div className="font-bold text-blue-800 mb-1 text-sm">鎺㈢储寤鸿</div>
            <ul className="text-blue-900 text-xs space-y-1">
              <li>鈥?渚濇閫夋嫨涓変釜绫诲埆锛岃瀵熷畠浠湪1D鍜?D绌洪棿涓殑鍒嗗竷宸紓</li>
              <li>鈥?鍏虫敞Versicolor鍜孷irginica锛氬湪1D閲嶅彔涓ラ噸锛屽湪2D鍙尯鍒?/li>
              <li>鈥?鐞嗚В"缁村害鎵╁睍"锛氫粠鏁拌酱涓婄殑鐐光啋骞抽潰涓婄殑鍖哄煙</li>
              <li>鈥?浣撲細"淇℃伅浜掕ˉ"锛歑鈧傛彁渚涗簡X鈧佹棤娉曟彁渚涚殑鍖哄垎鑳藉姏</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
