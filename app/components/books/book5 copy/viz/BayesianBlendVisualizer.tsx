'use client';
import { useState, useMemo } from 'react';

export default function BayesianBlendVisualizer() {
  const [priorAlpha, setPriorAlpha] = useState<number>(4); // 鍏堥獙鍙傛暟伪
  const [sampleSize, setSampleSize] = useState<number>(20); // 鏍锋湰閲弉
  const [rabbitRatio, setRabbitRatio] = useState<number>(0.6); // 鏍锋湰涓厰瀛愭瘮渚?s/n
  const [showFormula, setShowFormula] = useState<boolean>(true);

  // 璁＄畻鍙傛暟
  const params = useMemo(() => {
    const s = Math.round(sampleSize * rabbitRatio);
    const n = sampleSize;
    
    // 鍏堥獙 Beta(伪, 伪)
    const prior_alpha = priorAlpha;
    const prior_beta = priorAlpha;
    
    // 浼肩劧 Beta(s+1, n-s+1)
    const likelihood_alpha = s + 1;
    const likelihood_beta = (n - s) + 1;
    
    // 鍚庨獙 Beta(s+伪, n-s+伪)
    const posterior_alpha = s + priorAlpha;
    const posterior_beta = (n - s) + priorAlpha;
    
    // 鍏抽敭浣嶇疆
    const prior_mode = 0.5; // Beta(伪,伪)鐨勪紬鏁版€绘槸0.5
    const likelihood_mode = s / n; // MLE
    const posterior_mode = posterior_alpha > 1 && posterior_beta > 1 
      ? (posterior_alpha - 1) / (posterior_alpha + posterior_beta - 2) 
      : 0.5;
    
    // 鍏堥獙鏉冮噸锛堢畝鍖栫悊瑙ｏ級
    const prior_weight = (2 * priorAlpha) / (2 * priorAlpha + n);
    const data_weight = n / (2 * priorAlpha + n);
    
    return {
      s, n,
      prior: { alpha: prior_alpha, beta: prior_beta, mode: prior_mode },
      likelihood: { alpha: likelihood_alpha, beta: likelihood_beta, mode: likelihood_mode },
      posterior: { alpha: posterior_alpha, beta: posterior_beta, mode: posterior_mode },
      weights: { prior: prior_weight, data: data_weight }
    };
  }, [priorAlpha, sampleSize, rabbitRatio]);

  // 鐢熸垚Beta鍒嗗竷PDF
  const generateBetaPDF = (alpha: number, beta: number, points: number = 150) => {
    const xs: number[] = [];
    const ys: number[] = [];
    
    for (let i = 0; i <= points; i++) {
      const theta = i / points;
      
      if ((theta === 0 && alpha < 1) || (theta === 1 && beta < 1)) {
        xs.push(theta);
        ys.push(0);
        continue;
      }
      
      if (theta === 0 || theta === 1) {
        xs.push(theta);
        ys.push(0);
        continue;
      }
      
      const y = Math.pow(theta, alpha - 1) * Math.pow(1 - theta, beta - 1);
      xs.push(theta);
      ys.push(y);
    }
    
    // 褰掍竴鍖?
    const maxY = Math.max(...ys);
    if (maxY > 0) {
      const normalizedYs = ys.map(y => y / maxY);
      return { xs, ys: normalizedYs };
    }
    
    return { xs, ys: ys.map(() => 0) };
  };

  // 涓夋潯鏇茬嚎
  const priorCurve = useMemo(() => 
    generateBetaPDF(params.prior.alpha, params.prior.beta),
    [params.prior]
  );
  
  const likelihoodCurve = useMemo(() =>
    generateBetaPDF(params.likelihood.alpha, params.likelihood.beta),
    [params.likelihood]
  );
  
  const posteriorCurve = useMemo(() =>
    generateBetaPDF(params.posterior.alpha, params.posterior.beta),
    [params.posterior]
  );

  // SVG璺緞鐢熸垚
  const generatePath = (curve: { xs: number[]; ys: number[] }) => {
    const width = 700;
    const height = 280;
    const padding = 50;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const points = curve.xs.map((x, i) => {
      const px = padding + x * chartWidth;
      const py = padding + chartHeight - curve.ys[i] * chartHeight;
      return `${px},${py}`;
    });

    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border-2 border-amber-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">鈿栵笍</span>
            璐濆彾鏂贩鍚堝彲瑙嗗寲鍣?Bayesian Blend Visualizer
          </h3>
          <p className="text-slate-600 mt-2">瑙傚療鍚庨獙濡備綍"绯呭悎"鍏堥獙鍜屼技鐒?/p>
        </div>
        <button
          onClick={() => setShowFormula(!showFormula)}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors text-sm"
        >
          {showFormula ? '闅愯棌鍏紡' : '鏄剧ず鍏紡'}
        </button>
      </div>

      {/* 鍙傛暟鎺у埗鍖?*/}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* 鍏堥獙寮哄害 */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <label className="text-sm font-bold text-pink-700 mb-2 block">
            馃數 鍏堥獙鍙傛暟 伪: <span className="text-pink-800">{priorAlpha}</span>
          </label>
          <input
            type="range"
            min="1"
            max="16"
            step="0.5"
            value={priorAlpha}
            onChange={(e) => setPriorAlpha(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-pink-600 mt-1">
            {priorAlpha <= 2 ? "寮卞厛楠? : priorAlpha <= 8 ? "涓瓑鍏堥獙" : "寮哄厛楠?}
          </div>
          <div className="text-xs text-slate-600 mt-1 font-mono">
            Beta({priorAlpha}, {priorAlpha})
          </div>
        </div>

        {/* 鏍锋湰閲?*/}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <label className="text-sm font-bold text-gray-700 mb-2 block">
            馃煝 鏍锋湰閲?n: <span className="text-gray-800">{sampleSize}</span>
          </label>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={sampleSize}
            onChange={(e) => setSampleSize(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-gray-600 mt-1">
            {sampleSize <= 20 ? "灏忔牱鏈? : sampleSize <= 50 ? "涓牱鏈? : "澶ф牱鏈?}
          </div>
          <div className="text-xs text-slate-600 mt-1 font-mono">
            s = {params.s}, n-s = {params.n - params.s}
          </div>
        </div>

        {/* 鏍锋湰姣斾緥 */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <label className="text-sm font-bold text-indigo-700 mb-2 block">
            馃幆 鏍锋湰姣斾緥 s/n: <span className="text-indigo-800">{rabbitRatio.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={rabbitRatio}
            onChange={(e) => setRabbitRatio(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-xs text-indigo-600 mt-1">
            MLE = {params.likelihood.mode.toFixed(3)}
          </div>
          <div className="text-xs text-slate-600 mt-1 font-mono">
            Beta({params.likelihood.alpha}, {params.likelihood.beta})
          </div>
        </div>
      </div>

      {/* 涓夋洸绾垮彲瑙嗗寲 */}
      <div className="bg-white rounded-xl p-6 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-4">馃搳 涓夋洸绾垮姣旓細鍏堥獙 vs 浼肩劧 vs 鍚庨獙</h4>
        
        <svg viewBox="0 0 700 320" className="w-full h-auto">
          {/* 鍧愭爣杞?*/}
          <line x1="50" y1="280" x2="650" y2="280" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="50" y1="280" x2="50" y2="20" stroke="#cbd5e1" strokeWidth="2" />
          
          {/* X杞存爣绛?*/}
          <text x="50" y="305" fill="#64748b" fontSize="11">0.0</text>
          <text x="350" y="305" fill="#64748b" fontSize="11" textAnchor="middle">0.5</text>
          <text x="650" y="305" fill="#64748b" fontSize="11" textAnchor="end">1.0</text>
          <text x="350" y="318" fill="#475569" fontSize="12" fontWeight="bold" textAnchor="middle">
            胃 (鍙傛暟鍊?
          </text>
          
          {/* Y杞存爣绛?*/}
          <text x="10" y="25" fill="#475569" fontSize="11" fontWeight="bold">PDF</text>

          {/* 鍏堥獙鏇茬嚎 - 绮夎壊 */}
          <path
            d={generatePath(priorCurve)}
            fill="none"
            stroke="#ec4899"
            strokeWidth="2.5"
            opacity="0.7"
          />
          
          {/* 浼肩劧鏇茬嚎 - 鐏拌壊 */}
          <path
            d={generatePath(likelihoodCurve)}
            fill="none"
            stroke="#6b7280"
            strokeWidth="2.5"
            opacity="0.7"
            strokeDasharray="5,5"
          />
          
          {/* 鍚庨獙鏇茬嚎 - 钃?绱?*/}
          <path
            d={generatePath(posteriorCurve)}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
          />

          {/* 鍏堥獙浼楁暟鏍囪 */}
          <line
            x1={50 + params.prior.mode * 600}
            y1="50"
            x2={50 + params.prior.mode * 600}
            y2="280"
            stroke="#ec4899"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            opacity="0.5"
          />
          <text
            x={50 + params.prior.mode * 600}
            y="45"
            fill="#ec4899"
            fontSize="10"
            fontWeight="bold"
            textAnchor="middle"
          >
            鍏堥獙
          </text>

          {/* MLE鏍囪 */}
          <line
            x1={50 + params.likelihood.mode * 600}
            y1="50"
            x2={50 + params.likelihood.mode * 600}
            y2="280"
            stroke="#6b7280"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            opacity="0.5"
          />
          <text
            x={50 + params.likelihood.mode * 600}
            y="38"
            fill="#6b7280"
            fontSize="10"
            fontWeight="bold"
            textAnchor="middle"
          >
            MLE
          </text>

          {/* MAP鏍囪 */}
          <line
            x1={50 + params.posterior.mode * 600}
            y1="50"
            x2={50 + params.posterior.mode * 600}
            y2="280"
            stroke="#6366f1"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <circle
            cx={50 + params.posterior.mode * 600}
            cy="50"
            r="6"
            fill="#6366f1"
          />
          <text
            x={50 + params.posterior.mode * 600}
            y="32"
            fill="#6366f1"
            fontSize="11"
            fontWeight="bold"
            textAnchor="middle"
          >
            MAP
          </text>

          {/* 鍥句緥 */}
          <g transform="translate(520, 40)">
            <line x1="0" y1="0" x2="30" y2="0" stroke="#ec4899" strokeWidth="2.5" />
            <text x="35" y="4" fill="#ec4899" fontSize="11">鍏堥獙</text>
            
            <line x1="0" y1="18" x2="30" y2="18" stroke="#6b7280" strokeWidth="2.5" strokeDasharray="5,5" />
            <text x="35" y="22" fill="#6b7280" fontSize="11">浼肩劧</text>
            
            <line x1="0" y1="36" x2="30" y2="36" stroke="#6366f1" strokeWidth="3" />
            <text x="35" y="40" fill="#6366f1" fontSize="11">鍚庨獙</text>
          </g>
        </svg>
      </div>

      {/* 鏉冮噸鍒嗘瀽 */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* 宸︿晶锛氫綅缃叧绯?*/}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-amber-800 mb-3">馃幆 浣嶇疆鍏崇郴</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-pink-700">鍏堥獙浼楁暟:</span>
              <span className="font-mono font-bold text-pink-800">{params.prior.mode.toFixed(3)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">MLE (浼肩劧宄板€?:</span>
              <span className="font-mono font-bold text-gray-800">{params.likelihood.mode.toFixed(3)}</span>
            </div>
            <div className="flex justify-between items-center border-t-2 border-indigo-200 pt-2">
              <span className="text-indigo-700">MAP (鍚庨獙宄板€?:</span>
              <span className="font-mono font-bold text-indigo-800">{params.posterior.mode.toFixed(3)}</span>
            </div>
          </div>
          
          <div className="mt-4 bg-amber-50 rounded p-3 text-xs text-amber-800">
            <strong>馃搶 瑙傚療锛?/strong>
            MAP浠嬩簬鍏堥獙浼楁暟({params.prior.mode.toFixed(2)})鍜孧LE({params.likelihood.mode.toFixed(2)})涔嬮棿锛?
            瀹炵幇浜?strong>"鍏堥獙 鈬?鏁版嵁"鐨勫钩琛?/strong>锛?
          </div>
        </div>

        {/* 鍙充晶锛氭潈閲嶅垎鏋?*/}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-indigo-800 mb-3">鈿栵笍 褰卞搷鏉冮噸锛堣繎浼硷級</h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-pink-700">鍏堥獙鏉冮噸</span>
                <span className="font-bold text-pink-800">{(params.weights.prior * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-pink-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-pink-500 h-full transition-all"
                  style={{ width: `${params.weights.prior * 100}%` }}
                />
              </div>
              <div className="text-xs text-pink-600 mt-1 font-mono">
                2伪 / (2伪 + n) = {(2*priorAlpha).toFixed(0)} / {(2*priorAlpha + sampleSize).toFixed(0)}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">鏁版嵁鏉冮噸</span>
                <span className="font-bold text-gray-800">{(params.weights.data * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gray-500 h-full transition-all"
                  style={{ width: `${params.weights.data * 100}%` }}
                />
              </div>
              <div className="text-xs text-gray-600 mt-1 font-mono">
                n / (2伪 + n) = {sampleSize} / {(2*priorAlpha + sampleSize).toFixed(0)}
              </div>
            </div>
          </div>

          <div className="mt-4 bg-indigo-50 rounded p-3 text-xs text-indigo-800">
            <strong>馃挕 鍚ず锛?/strong>
            伪瓒婂ぇ鎴杗瓒婂皬 鈫?鍏堥獙鏉冮噸瓒婂ぇ 鈫?MAP鏇存帴杩戝厛楠屻€?
            鍙嶄箣锛宯瓒婂ぇ 鈫?鏁版嵁鏉冮噸瓒婂ぇ 鈫?MAP鏇存帴杩慚LE銆?
          </div>
        </div>
      </div>

      {/* 鍏紡灞曠ず */}
      {showFormula && (
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-5 border-2 border-slate-300">
          <h4 className="font-bold text-slate-800 mb-3">馃搻 瀹屾暣鍏紡</h4>
          <div className="space-y-3 text-sm font-mono">
            <div className="bg-pink-50 rounded p-3">
              <div className="text-pink-700 mb-1">鍏堥獙鍒嗗竷锛?/div>
              <div className="text-pink-900">f<sub>螛</sub>(胃) = Beta({priorAlpha}, {priorAlpha})</div>
            </div>

            <div className="bg-gray-50 rounded p-3">
              <div className="text-gray-700 mb-1">浼肩劧鍑芥暟锛?/div>
              <div className="text-gray-900">f<sub>X|螛</sub>(x|胃) 鈭?胃<sup>{params.s}</sup>(1-胃)<sup>{params.n - params.s}</sup> 鈮?Beta({params.likelihood.alpha}, {params.likelihood.beta})</div>
            </div>

            <div className="bg-indigo-50 rounded p-3">
              <div className="text-indigo-700 mb-1">鍚庨獙鍒嗗竷锛?/div>
              <div className="text-indigo-900">f<sub>螛|X</sub>(胃|x) = Beta({params.posterior.alpha}, {params.posterior.beta})</div>
              <div className="text-indigo-700 text-xs mt-2">
                = Beta(s+伪, n-s+伪) = Beta({params.s}+{priorAlpha}, {params.n-params.s}+{priorAlpha})
              </div>
            </div>

            <div className="bg-amber-50 rounded p-3 text-center">
              <div className="text-amber-800 font-bold">
                鍚庨獙 鈭?浼肩劧 脳 鍏堥獙
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
        <div className="flex items-start gap-2">
          <span className="text-xl">馃幆</span>
          <div>
            <div className="font-bold text-green-800 mb-1 text-sm">鎺㈢储寤鸿</div>
            <ul className="text-green-900 text-xs space-y-1">
              <li>鈥?鍥哄畾n鍜宻/n锛岃皟澶?鈫?瑙傚療MAP鍚戝厛楠?0.5)闈犳嫝</li>
              <li>鈥?鍥哄畾伪锛岃皟澶 鈫?瑙傚療MAP鍚慚LE(s/n)闈犳嫝</li>
              <li>鈥?璁疚?1锛堟棤淇℃伅鍏堥獙锛夆啋 鍚庨獙鈮堜技鐒讹紝MAP鈮圡LE</li>
              <li>鈥?璁疚?16涓攏=5 鈫?寮哄厛楠?鍘嬪€?灏戦噺鏁版嵁</li>
              <li>鈥?浣撲細"鍏堥獙 vs 鏁版嵁"鐨勫姩鎬佸钩琛?/li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
