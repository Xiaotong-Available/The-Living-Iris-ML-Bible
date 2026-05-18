'use client';
import { useState, useEffect } from 'react';

export default function CentralLimitTheoremPlay() {
  const [n, setN] = useState(5); // Number of dice per throw
  const [K, setK] = useState(1000); // Number of throws
  const [means, setMeans] = useState<number[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  // Simulate rolling n dice K times
  const simulate = () => {
    setIsSimulating(true);
    const newMeans: number[] = [];
    
    for (let k = 0; k < K; k++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += Math.floor(Math.random() * 6) + 1; // Roll a die (1-6)
      }
      newMeans.push(sum / n);
    }
    
    setMeans(newMeans);
    setIsSimulating(false);
  };

  useEffect(() => {
    simulate();
  }, [n, K]);

  // Calculate statistics
  const mean = means.length > 0 ? means.reduce((a, b) => a + b, 0) / means.length : 0;
  const variance = means.length > 0 
    ? means.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / means.length 
    : 0;
  const std = Math.sqrt(variance);
  
  // Theoretical values
  const theoreticalMean = 3.5; // E[X] for single die
  const theoreticalVar = 35/12; // Var[X] for single die 鈮?2.917
  const theoreticalSE = Math.sqrt(theoreticalVar / n);

  // Create histogram
  const createHistogram = (data: number[], bins: number = 30) => {
    const min = 1;
    const max = 6;
    const binWidth = (max - min) / bins;
    const histogram = new Array(bins).fill(0);
    
    data.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      if (binIndex >= 0) histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);
    return histogram.map((count, i) => ({
      x: min + (i + 0.5) * binWidth,
      count,
      height: (count / maxCount) * 100
    }));
  };

  const histData = createHistogram(means);

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 涓績鏋侀檺瀹氱悊婕旂ず锛氭幏楠板瓙瀹為獙
        </h3>
        <p className="text-sm text-slate-500">Central Limit Theorem: Dice Rolling Simulation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">瀹為獙鍙傛暟</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  姣忔鎶?n = {n} 鏋氶瀛?
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>1</span>
                  <span>30</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  涓€鍏辨姏 K = {K.toLocaleString()} 娆?
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={K}
                  onChange={(e) => setK(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>100</span>
                  <span>10k</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 20].map((val) => (
                  <button
                    key={val}
                    onClick={() => setN(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      n === val
                        ? 'bg-green-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    n={val}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[100, 1000, 10000].map((val) => (
                  <button
                    key={val}
                    onClick={() => setK(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      K === val
                        ? 'bg-emerald-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    K={val >= 1000 ? `${val/1000}k` : val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={simulate}
            disabled={isSimulating}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transition disabled:opacity-50"
          >
            {isSimulating ? '妯℃嫙涓?..' : '馃攧 閲嶆柊妯℃嫙'}
          </button>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div className="font-bold mb-2">馃搳 缁熻閲?/div>
              <div className="bg-white rounded p-2">
                <div className="text-[10px] text-slate-500">瑙傛祴鍧囧€?/div>
                <div className="font-mono">{mean.toFixed(3)}</div>
              </div>
              <div className="bg-white rounded p-2">
                <div className="text-[10px] text-slate-500">瑙傛祴鏍囧噯宸?/div>
                <div className="font-mono">{std.toFixed(3)}</div>
              </div>
              <div className="bg-blue-50 rounded p-2">
                <div className="text-[10px] text-slate-500">鐞嗚SE</div>
                <div className="font-mono">{theoreticalSE.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Histogram */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鏍锋湰鍧囧€?X虅 鐨勫垎甯冿紙鍏眥K}娆″疄楠岋級
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {histData.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-green-500 to-emerald-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count} samples`}
                    />
                  ))}
                </div>
                
                {/* X-axis */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 text-xs text-slate-600">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                闅忕潃K澧炲ぇ锛屽垎甯冮€愭笎瓒嬪悜姝ｆ€佸垎甯?
              </div>
            </div>

            {/* Theory Box */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">馃搻 涓績鏋侀檺瀹氱悊锛堝叕寮?锛?/div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-3">
                  <div className="font-mono text-center">
                    X虅 = (1/n)危 X鈧?~ N(渭, 蟽虏/n)
                  </div>
                  
                  <div className="bg-blue-50 rounded p-3 text-xs">
                    <strong>鍗曚釜楠板瓙锛?/strong><br/>
                    鈥?鏈熸湜 E[X] = (1+2+3+4+5+6)/6 = 3.5<br/>
                    鈥?鏂瑰樊 Var[X] = 35/12 鈮?2.917<br/>
                    鈥?鏍囧噯宸?蟽 鈮?1.708
                  </div>

                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    <strong>n鏋氶瀛愬钩鍧囧€硷細</strong><br/>
                    鈥?鏈熸湜 E[X虅] = 渭 = 3.5锛堜笉鍙橈級<br/>
                    鈥?鏍囧噯璇?SE = 蟽/鈭歯 = {theoreticalSE.toFixed(3)}<br/>
                    鈥?n瓒婂ぇ锛孲E瓒婂皬锛屽垎甯冭秺"鐦?
                  </div>

                  <div className="bg-blue-100 rounded p-3 text-xs font-bold text-center">
                    娉ㄦ剰锛氫互涓婄粨璁哄拰 X鈧?鏈嶄粠浠讳綍鍒嗗竷鏃犲叧锛?
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Grid */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-800 mb-3 text-sm">馃攳 涓嶅悓n鍊肩殑瀵规瘮锛堝浘6, 7, 8锛?/div>
              
              <div className="grid grid-cols-3 gap-3">
                {[5, 10, 20].map((nVal) => (
                  <div
                    key={nVal}
                    onClick={() => setN(nVal)}
                    className={`bg-white rounded p-3 cursor-pointer transition ${
                      n === nVal ? 'ring-2 ring-green-500' : 'hover:bg-green-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-green-700">n = {nVal}</div>
                      <div className="text-xs text-slate-600 mt-1">
                        SE = {Math.sqrt(theoreticalVar / nVal).toFixed(3)}
                      </div>
                      <div className="mt-2 h-12 bg-slate-100 rounded flex items-end justify-center">
                        <div 
                          className="bg-green-400 rounded-t"
                          style={{ 
                            width: '60%',
                            height: `${100 / (nVal / 5)}%`
                          }}
                        />
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        {nVal === 5 ? '杈冨' : nVal === 10 ? '涓瓑' : '杈冪獎'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs text-green-700 bg-green-100 rounded p-2">
                <strong>瑙傚療锛?/strong>闅忕潃n澧炲ぇ锛岀洿鏂瑰浘閫愭笎鍙?鐦?锛孲E鍑忓皬
              </div>
            </div>

            {/* Standard Error Explanation */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3 text-sm">馃搹 鏍囧噯璇?(Standard Error, SE)</h4>
              
              <div className="text-sm text-slate-600 space-y-2">
                <div className="bg-amber-50 rounded p-3">
                  <div className="font-mono text-center mb-2">
                    SE = 蟽 / 鈭歯
                  </div>
                  <div className="text-xs">
                    <strong>鏍囧噯璇?/strong>琛￠噺鏍锋湰鍧囧€间及璁℃€讳綋鍧囧€肩殑绮剧‘绋嬪害锛?br/>
                    鈥?SE瓒婂皬锛屼及璁¤秺鍑嗙‘<br/>
                    鈥?n瓒婂ぇ锛孲E瓒婂皬<br/>
                    鈥?瑕佷娇SE鍑忓崐锛岄渶瑕?鍊嶆牱鏈噺
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-blue-50 rounded p-2">
                    <strong>鐞嗚SE锛?/strong>
                    <div className="font-mono mt-1">{theoreticalSE.toFixed(4)}</div>
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>瑙傛祴鏍囧噯宸細</strong>
                    <div className="font-mono mt-1">{std.toFixed(4)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>涓績鏋侀檺瀹氱悊</strong> 鈥?n涓嫭绔嬪悓鍒嗗竷闅忔満鍙橀噺鐨勫潎鍊艰秼鍚戞鎬佸垎甯?/li>
          <li><strong>涓庡師鍒嗗竷鏃犲叧</strong> 鈥?鏃犺鍗曚釜鍙橀噺鏈嶄粠浠€涔堝垎甯冿紝鍧囧€奸兘瓒嬪悜姝ｆ€?/li>
          <li><strong>鏍囧噯璇疭E</strong> 鈥?闅忊垰n鍑忓皬锛宯瓒婂ぇ浼拌瓒婂噯纭?/li>
          <li><strong>"涓婂笣瑙嗚"</strong> 鈥?姝ｆ€佸垎甯冨儚瀹囧畽缁堟瀬鍒嗗竷</li>
          <li><strong>瀹為檯搴旂敤</strong> 鈥?娓告爣鍗″昂鍙嶅娴嬮噺锛岃宸湇浠庢鎬佸垎甯?/li>
        </ul>
      </div>
    </div>
  );
}
