'use client';
import { useState, useEffect } from 'react';

export default function BinomialRandomWalkPlay() {
  const [probability, setProbability] = useState(0.5);
  const [pathCount, setPathCount] = useState(100);
  const [steps, setSteps] = useState(20);
  const [paths, setPaths] = useState<number[][]>([]);
  const [distribution, setDistribution] = useState<{[key: number]: number}>({});
  
  // Generate random walks
  const generatePaths = () => {
    const newPaths: number[][] = [];
    const endPositions: {[key: number]: number} = {};
    
    for (let i = 0; i < pathCount; i++) {
      const path = [0]; // Start at position 0
      let position = 0;
      
      for (let step = 0; step < steps; step++) {
        // Random decision: up (1) or down (-1)
        const goUp = Math.random() < probability;
        position += goUp ? 1 : -1;
        path.push(position);
      }
      
      newPaths.push(path);
      
      // Count end position
      endPositions[position] = (endPositions[position] || 0) + 1;
    }
    
    setPaths(newPaths);
    setDistribution(endPositions);
  };
  
  useEffect(() => {
    generatePaths();
  }, [probability, pathCount, steps]);
  
  // Calculate statistics
  const endPositions = paths.map(path => path[path.length - 1]);
  const avgPosition = endPositions.reduce((sum, pos) => sum + pos, 0) / endPositions.length;
  const minPos = Math.min(...endPositions);
  const maxPos = Math.max(...endPositions);
  
  // Get distribution for histogram
  const distributionData = Object.entries(distribution).map(([pos, count]) => ({
    position: parseInt(pos),
    count,
    probability: count / pathCount
  })).sort((a, b) => a.position - b.position);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃尣 浜岄」鍒嗗竷闅忔満婕
        </h3>
        <p className="text-sm text-slate-500">Binomial Random Walk on Binary Tree</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍚戜笂姒傜巼 p</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                p = {probability.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.1"
                value={probability}
                onChange={(e) => setProbability(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2">
                {[0.4, 0.5, 0.6].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProbability(p)}
                    className={`px-2 py-1 rounded text-xs ${
                      probability === p
                        ? 'bg-blue-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {p.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">璺緞鏁伴噺 n</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {pathCount.toLocaleString()}
              </label>
              <input
                type="range"
                min="10"
                max="5000"
                step="10"
                value={pathCount}
                onChange={(e) => setPathCount(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2">
                {[50, 100, 5000].map((n) => (
                  <button
                    key={n}
                    onClick={() => setPathCount(n)}
                    className={`px-2 py-1 rounded text-xs ${
                      pathCount === n
                        ? 'bg-indigo-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {n.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">姝ユ暟</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                姝ユ暟 = {steps}
              </label>
              <input
                type="range"
                min="10"
                max="50"
                step="1"
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <button
            onClick={generatePaths}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition"
          >
            馃攧 閲嶆柊妯℃嫙
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-1">
              <div><strong>骞冲潎缁堢偣锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                {avgPosition.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">闂鎻忚堪锛堝浘14锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    "楦㈠熬鑺变功"銆婃暟瀛﹁绱犮€嬬20绔犺杩囧湪<strong>浜屽弶鏍戣瀹氱殑缃戞牸琛岃蛋</strong>鐨勪緥瀛愩€?
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    <strong>瑙勫垯锛?/strong><br/>
                    鐧诲北鑰呭湪浜屽弶鏍戝鐐规垨涓棿鑺傜偣鏃讹紝閮戒細闈复"鍚戜笂"鎴?鍚戜笅"鎶夋嫨銆?br/>
                    閫氳繃<strong>鎶涚‖甯?/strong>鏉ュ喅瀹氭瘡涓€姝ョ殑琛岃蛋璺緞锛?br/>
                    鈥?姝ｉ潰 鈫?鍚戝彸涓婅蛋锛?1锛?br/>
                    鈥?鍙嶉潰 鈫?鍚戝彸涓嬭蛋锛?1锛?
                  </div>
                </div>
              </div>
            </div>

            {/* Random Walk Paths */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">闅忔満琛岃蛋璺緞锛堝浘15/17/19锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-purple-600 mb-3">
                  鏄剧ず鍓峽Math.min(20, pathCount)}鏉¤矾寰勶紝褰撳墠p = {probability.toFixed(1)}
                </div>
                
                <div className="h-64 overflow-hidden relative bg-slate-50 rounded">
                  <svg width="100%" height="100%" viewBox={`0 0 ${steps + 2} ${Math.max(Math.abs(minPos), Math.abs(maxPos)) * 2 + 4}`} preserveAspectRatio="xMidYMid meet">
                    {/* Grid lines */}
                    <line x1="0" y1={Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2} x2={steps + 2} y2={Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2} stroke="#94a3b8" strokeWidth="0.05" strokeDasharray="0.2,0.2" />
                    
                    {/* Random walk paths */}
                    {paths.slice(0, 20).map((path, idx) => (
                      <polyline
                        key={idx}
                        points={path.map((pos, step) => `${step + 1},${Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2 - pos}`).join(' ')}
                        fill="none"
                        stroke={`hsl(${(idx * 360) / 20}, 70%, 50%)`}
                        strokeWidth="0.1"
                        opacity="0.6"
                      />
                    ))}
                  </svg>
                </div>
                
                <div className="text-xs text-center mt-2 text-slate-500">
                  涔嶄竴鐪嬪緢闅惧彂鐜颁换浣曡寰?..
                </div>
              </div>
            </div>

            {/* Distribution */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">
                缁堢偣浣嶇疆鍒嗗竷锛堝浘16/18/20锛? 绗瑊steps}姝ユ椂
              </div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-green-600 mb-3">
                  璺緞鏁?n = {pathCount.toLocaleString()}锛屽悜涓婃鐜?p = {probability.toFixed(1)}
                </div>
                
                <div className="h-48">
                  {distributionData.length > 0 && (
                    <div className="flex items-end justify-center gap-0.5 h-full">
                      {distributionData.map((d) => (
                        <div key={d.position} className="flex flex-col items-center justify-end flex-1 max-w-8">
                          <div
                            className="bg-gradient-to-t from-green-500 to-emerald-400 w-full rounded-t"
                            style={{ height: `${(d.probability / Math.max(...distributionData.map(x => x.probability))) * 100}%` }}
                            title={`浣嶇疆${d.position}: ${d.count}娆?(${(d.probability * 100).toFixed(1)}%)`}
                          />
                          <div className="text-[8px] text-slate-500 mt-1">{d.position}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="text-xs text-center mt-3 text-green-700 bg-green-50 rounded p-2">
                  <strong>瑙傚療锛?/strong>鐧诲北鑰呭埌杈剧粓鐐圭殑浣嶇疆鍛堢幇<strong>绫讳技浜岄」鍒嗗竷</strong>瑙勫緥
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">缁熻鍒嗘瀽</div>
              
              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">璺緞鏁?/div>
                  <div className="font-mono text-lg">{pathCount.toLocaleString()}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">骞冲潎缁堢偣</div>
                  <div className="font-mono text-lg">{avgPosition.toFixed(2)}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">鏈€灏忎綅缃?/div>
                  <div className="font-mono text-lg">{minPos}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">鏈€澶т綅缃?/div>
                  <div className="font-mono text-lg">{maxPos}</div>
                </div>
              </div>
            </div>

            {/* Probability Analysis */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">涓嶅悓姒傜巼p鐨勫奖鍝?/div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-blue-600 mb-2 text-xs">p = 0.5锛堝浘15-16锛?/div>
                  <div className="text-xs text-blue-600">
                    <div className="bg-blue-50 rounded p-2">
                      鈥?鍚戜笂鍜屽悜涓嬫鐜囩浉绛?br/>
                      鈥?鐧诲北鑰呭ぇ姒傜巼鍒拌揪<strong>涓儴</strong><br/>
                      鈥?鍒嗗竷浠?涓轰腑蹇冨绉?
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">p = 0.6锛堝浘17-18锛?/div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      鈥?鍚戜笂姒傜巼鏇村ぇ<br/>
                      鈥?鐧诲北鑰呭€惧悜鍒拌揪<strong>涓婃柟</strong><br/>
                      鈥?鍒嗗竷涓績鍋忓悜姝ｅ€?
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-pink-600 mb-2 text-xs">p = 0.4锛堝浘19-20锛?/div>
                  <div className="text-xs text-pink-600">
                    <div className="bg-pink-50 rounded p-2">
                      鈥?鍚戜笅姒傜巼鏇村ぇ<br/>
                      鈥?鐧诲北鑰呭€惧悜鍒拌揪<strong>涓嬫柟</strong><br/>
                      鈥?鍒嗗竷涓績鍋忓悜璐熷€?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Observations */}
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">馃搳 鍏抽敭瑙傚療</div>
              <div className="text-xs text-cyan-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>鍥?5锛?/strong>鑻ュ共鏉′簩鍙夋爲闅忔満琛岃蛋璺緞锛宲 = 0.5<br/>
                  涔嶄竴鐪嬪緢闅惧彂鐜颁换浣曡寰?
                </div>
                <div className="bg-white rounded p-3">
                  <strong>鍥?6锛?/strong>涓嶆柇澧炲ぇ闅忔満琛岃蛋鐨勮矾寰勬暟n<br/>
                  (a) n=50, (b) n=100, (c) n=5000<br/>
                  鍙戠幇鐧诲北鑰呭埌杈剧粓鐐圭殑浣嶇疆鍛堢幇<strong>绫讳技浜岄」鍒嗗竷</strong>瑙勫緥
                </div>
                <div className="bg-white rounded p-3">
                  <strong>瑙傚療鍥?6(c)锛?/strong>褰損=0.5鏃讹紝<br/>
                  鐧诲北鑰呭ぇ姒傜巼浼氬埌杈句簩鍙夋爲缃戞牸缁堢偣<strong>涓儴</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>浜屽弶鏍戣璧?/strong> 鈥?姣忔鍚戜笂鎴栧悜涓嬶紝閫氳繃鎶涚‖甯佸喅瀹?/li>
          <li><strong>闅忔満鎬?/strong> 鈥?鍗曟潯璺緞鐪嬩技鏉備贡鏃犵珷</li>
          <li><strong>浜岄」鍒嗗竷</strong> 鈥?澶ч噺璺緞鍚庯紝缁堢偣浣嶇疆鍛堢幇浜岄」鍒嗗竷</li>
          <li><strong>姒傜巼褰卞搷</strong> 鈥?p=0.5瀵圭О锛宲>0.5鍋忎笂锛宲<0.5鍋忎笅</li>
          <li><strong>澶ф暟瀹氬緥</strong> 鈥?璺緞鏁皀瓒婂ぇ锛屽垎甯冭寰嬭秺鏄庢樉</li>
          <li><strong>鏁板瑕佺礌鑱旂郴</strong> 鈥?绗?0绔犱簩鍙夋爲璺緞闂鐨勫欢浼?/li>
        </ul>
      </div>
    </div>
  );
}
