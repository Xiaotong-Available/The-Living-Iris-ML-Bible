'use client';
import { useState, useMemo } from 'react';

interface DataPoint {
  id: number;
  value: number; // 0=楦? 1=鍏?
  step: number;
}

export default function BayesianUpdateLab() {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const [priorAlpha, setPriorAlpha] = useState<number>(1); // 鍏堥獙鍙傛暟 伪
  const [showIterations, setShowIterations] = useState<boolean>(true);

  // 璁＄畻褰撳墠鍚庨獙鍙傛暟
  const posteriorParams = useMemo(() => {
    const s = dataPoints.filter(p => p.value === 1).length; // 鍏斿瓙鏁伴噺
    const n = dataPoints.length;
    const alpha_post = s + priorAlpha;
    const beta_post = (n - s) + priorAlpha;
    
    // MAP浼拌
    const map = n > 0 ? (alpha_post - 1) / (alpha_post + beta_post - 2) : 0.5;
    // 璐濆彾鏂潎鍊?
    const mean = alpha_post / (alpha_post + beta_post);
    
    return { alpha: alpha_post, beta: beta_post, s, n, map, mean };
  }, [dataPoints, priorAlpha]);

  // 鐢熸垚Beta鍒嗗竷PDF鏇茬嚎
  const generateBetaPDF = (alpha: number, beta: number, points: number = 100) => {
    const xs: number[] = [];
    const ys: number[] = [];
    
    for (let i = 0; i <= points; i++) {
      const theta = i / points;
      if (theta === 0 || theta === 1) {
        xs.push(theta);
        ys.push(0);
        continue;
      }
      
      // Beta PDF: theta^(伪-1) * (1-theta)^(尾-1) / B(伪,尾)
      // 绠€鍖栬绠楋紝涓嶉渶瑕佺湡瀹濨eta鍑芥暟褰掍竴鍖栵紝鍥犱负鎴戜滑鍙叧蹇冨舰鐘?
      const y = Math.pow(theta, alpha - 1) * Math.pow(1 - theta, beta - 1);
      xs.push(theta);
      ys.push(y);
    }
    
    // 褰掍竴鍖栧埌0-1
    const maxY = Math.max(...ys);
    const normalizedYs = ys.map(y => y / maxY);
    
    return { xs, ys: normalizedYs };
  };

  // 鍏堥獙鏇茬嚎
  const priorCurve = useMemo(() => 
    generateBetaPDF(priorAlpha, priorAlpha), 
    [priorAlpha]
  );

  // 鍚庨獙鏇茬嚎
  const posteriorCurve = useMemo(() => 
    generateBetaPDF(posteriorParams.alpha, posteriorParams.beta),
    [posteriorParams]
  );

  // 娣诲姞鏁版嵁鐐?
  const addDataPoint = (value: number) => {
    const newPoint: DataPoint = {
      id: Date.now(),
      value,
      step: dataPoints.length + 1
    };
    setDataPoints([...dataPoints, newPoint]);
  };

  // 閲嶇疆
  const reset = () => {
    setDataPoints([]);
  };

  // SVG璺緞鐢熸垚
  const generatePath = (curve: { xs: number[]; ys: number[] }) => {
    const width = 600;
    const height = 200;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const points = curve.xs.map((x, i) => {
      const px = padding + x * chartWidth;
      const py = padding + chartHeight - curve.ys[i] * chartHeight;
      return `${px},${py}`;
    });

    return `M ${points.join(' L ')}`;
  };

  const stats = posteriorParams;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃攧</span>
            璐濆彾鏂洿鏂板疄楠屽 Bayesian Update Lab
          </h3>
          <p className="text-slate-600 mt-2">閫愪釜娣诲姞鏁版嵁锛岃瀵熷悗楠屽垎甯冨疄鏃舵紨鍖?/p>
        </div>
        <button
          onClick={reset}
          className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
        >
          鈫?閲嶇疆
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 宸︿晶锛氭帶鍒堕潰鏉?*/}
        <div className="space-y-4">
          {/* 鍏堥獙璁剧疆 */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h4 className="font-bold text-purple-800 mb-3">馃數 鍏堥獙璁剧疆</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-slate-700 mb-1 block">
                  鍏堥獙鍙傛暟 伪: <span className="font-bold text-purple-600">{priorAlpha}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="16"
                  step="1"
                  value={priorAlpha}
                  onChange={(e) => setPriorAlpha(Number(e.target.value))}
                  className="w-full"
                  disabled={dataPoints.length > 0}
                />
                <div className="text-xs text-slate-500 mt-1">
                  {priorAlpha === 1 ? "鍧囧寑鍒嗗竷锛堟棤淇℃伅鍏堥獙锛? :
                   priorAlpha <= 4 ? "寮变俊鎭厛楠? :
                   priorAlpha <= 8 ? "涓瓑纭俊搴? : "楂樼‘淇″害"}
                </div>
              </div>
              <div className="text-xs text-purple-700 bg-purple-50 rounded p-2">
                鍏堥獙鍒嗗竷: Beta({priorAlpha}, {priorAlpha})
              </div>
            </div>
          </div>

          {/* 鏁版嵁鏀堕泦 */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h4 className="font-bold text-green-800 mb-3">馃幉 鏁版嵁鏀堕泦</h4>
            <div className="flex gap-3 mb-3">
              <button
                onClick={() => addDataPoint(0)}
                className="flex-1 px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                馃悢 鎶撳埌楦?
              </button>
              <button
                onClick={() => addDataPoint(1)}
                className="flex-1 px-6 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                馃惏 鎶撳埌鍏?
              </button>
            </div>
            <div className="text-xs text-slate-600 text-center">
              鐐瑰嚮鎸夐挳妯℃嫙闅忔満鎶撳彇鍔ㄧ墿
            </div>
          </div>

          {/* 绱缁熻 */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h4 className="font-bold text-indigo-800 mb-3">馃搳 绱缁熻</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-red-50 rounded-lg p-3">
                <div className="text-xs text-red-700">楦＄殑鏁伴噺</div>
                <div className="text-2xl font-bold text-red-800">{stats.n - stats.s}</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-700">鍏旂殑鏁伴噺</div>
                <div className="text-2xl font-bold text-blue-800">{stats.s}</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="text-xs text-slate-700">鎬绘牱鏈噺</div>
                <div className="text-2xl font-bold text-slate-800">{stats.n}</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <div className="text-xs text-purple-700">鏍锋湰姣斾緥</div>
                <div className="text-2xl font-bold text-purple-800">
                  {stats.n > 0 ? (stats.s / stats.n).toFixed(2) : '--'}
                </div>
              </div>
            </div>
          </div>

          {/* 鍚庨獙鍙傛暟 */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h4 className="font-bold text-purple-800 mb-3">馃敶 鍚庨獙鍒嗗竷</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">鍚庨獙鍒嗗竷:</span>
                <span className="font-mono text-purple-700">
                  Beta({stats.alpha}, {stats.beta})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">MAP浼拌:</span>
                <span className="font-bold text-purple-800">
                  胃 = {stats.map.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">鍚庨獙鍧囧€?</span>
                <span className="font-bold text-indigo-800">
                  {stats.mean.toFixed(3)}
                </span>
              </div>
              <div className="text-xs text-purple-700 bg-purple-50 rounded p-2 mt-2">
                鍚庨獙 = Beta(s+伪, n-s+伪) = Beta({stats.s}+{priorAlpha}, {stats.n-stats.s}+{priorAlpha})
              </div>
            </div>
          </div>

          {/* 杩唬璇存槑 */}
          {dataPoints.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-4 border-l-4 border-yellow-500">
              <div className="flex items-start gap-2">
                <span className="text-xl">馃挕</span>
                <div>
                  <div className="font-bold text-yellow-800 mb-1 text-sm">杩唬瀛︿範</div>
                  <div className="text-yellow-900 text-xs">
                    褰撳墠鍚庨獙 Beta({stats.alpha}, {stats.beta}) 鍙互浣滀负涓嬩竴娆¤凯浠ｇ殑鍏堥獙锛?
                    杩欏氨鏄礉鍙舵柉鎺ㄦ柇鐨?strong>杩唬鏈哄埗</strong>銆?
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 鍙充晶锛氬垎甯冩紨鍖栧彲瑙嗗寲 */}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-slate-700 mb-4">馃搱 鍒嗗竷婕斿寲鍙鍖?/h4>
          
          <svg viewBox="0 0 600 250" className="w-full h-auto">
            {/* 鍧愭爣杞?*/}
            <line x1="40" y1="210" x2="560" y2="210" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="40" y1="210" x2="40" y2="10" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* X杞存爣绛?*/}
            <text x="40" y="235" fill="#64748b" fontSize="10">0.0</text>
            <text x="290" y="235" fill="#64748b" fontSize="10" textAnchor="middle">0.5</text>
            <text x="540" y="235" fill="#64748b" fontSize="10" textAnchor="end">1.0</text>
            <text x="300" y="248" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">
              胃 (鍏斿瓙姣斾緥)
            </text>
            
            {/* Y杞存爣绛?*/}
            <text x="10" y="15" fill="#475569" fontSize="10">PDF</text>

            {/* 鍏堥獙鏇茬嚎锛堢矇鑹茶櫄绾匡級 */}
            <path
              d={generatePath(priorCurve)}
              fill="none"
              stroke="#ec4899"
              strokeWidth="2"
              strokeDasharray="5,5"
              opacity="0.6"
            />
            
            {/* 鍚庨獙鏇茬嚎锛堣摑鑹插疄绾匡級 */}
            {dataPoints.length > 0 && (
              <path
                d={generatePath(posteriorCurve)}
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
              />
            )}

            {/* MAP鏍囪 */}
            {dataPoints.length > 0 && (
              <>
                <line
                  x1={40 + stats.map * 520}
                  y1="40"
                  x2={40 + stats.map * 520}
                  y2="210"
                  stroke="#8b5cf6"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
                <circle
                  cx={40 + stats.map * 520}
                  cy="40"
                  r="5"
                  fill="#8b5cf6"
                />
                <text
                  x={40 + stats.map * 520}
                  y="30"
                  fill="#8b5cf6"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  MAP
                </text>
              </>
            )}

            {/* 鍥句緥 */}
            <g transform="translate(450, 30)">
              <line x1="0" y1="0" x2="30" y2="0" stroke="#ec4899" strokeWidth="2" strokeDasharray="5,5" />
              <text x="35" y="4" fill="#ec4899" fontSize="10">鍏堥獙</text>
              
              <line x1="0" y1="15" x2="30" y2="15" stroke="#6366f1" strokeWidth="2" />
              <text x="35" y="19" fill="#6366f1" fontSize="10">鍚庨獙</text>
            </g>
          </svg>

          {/* 鏁版嵁鐐瑰巻鍙?*/}
          {showIterations && dataPoints.length > 0 && (
            <div className="mt-4 max-h-32 overflow-y-auto">
              <div className="text-xs font-bold text-slate-700 mb-2">鏁版嵁鏀堕泦鍘嗗彶:</div>
              <div className="flex flex-wrap gap-1">
                {dataPoints.map((point) => (
                  <div
                    key={point.id}
                    className={`w-6 h-6 rounded flex items-center justify-center text-xs ${
                      point.value === 1
                        ? 'bg-blue-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}
                    title={`绗?{point.step}娆? ${point.value === 1 ? '鍏? : '楦?}`}
                  >
                    {point.value === 1 ? '馃惏' : '馃悢'}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="flex items-start gap-2">
          <span className="text-xl">馃幆</span>
          <div>
            <div className="font-bold text-blue-800 mb-1 text-sm">鎺㈢储寤鸿</div>
            <ul className="text-blue-900 text-xs space-y-1">
              <li>鈥?鍏堣缃?1锛堟棤淇℃伅鍏堥獙锛夛紝娣诲姞鏁版嵁瑙傚療鍚庨獙濡備綍浠庡钩鍧﹀彉灏栭攼</li>
              <li>鈥?鍐嶈缃?8锛堝己鍏堥獙锛夛紝瑙傚療鍚庨獙闇€瑕佸灏戞暟鎹墠鑳?璇存湇"鍏堥獙</li>
              <li>鈥?瀵规瘮涓嶅悓伪鍊间笅锛孧AP浼拌鏀舵暃鍒扮湡瀹炲€肩殑閫熷害</li>
              <li>鈥?浣撲細"鍏堥獙+鏁版嵁鈫掑悗楠?鐨勮礉鍙舵柉瀛︿範鏈哄埗</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
