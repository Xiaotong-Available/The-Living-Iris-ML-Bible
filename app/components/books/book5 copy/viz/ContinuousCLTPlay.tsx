'use client';
import { useState, useEffect } from 'react';

export default function ContinuousCLTPlay() {
  const [n, setN] = useState(10); // Sample size per trial
  const [K, setK] = useState(1000); // Number of trials
  const [means, setMeans] = useState<number[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  // Generate bimodal distribution sample
  const generateBimodalSample = () => {
    // Bimodal: mixture of two normal distributions
    // 50% from N(-5, 2^2) and 50% from N(10, 3^2)
    if (Math.random() < 0.5) {
      // First mode: N(-5, 4)
      return -5 + Math.sqrt(4) * (Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3);
    } else {
      // Second mode: N(10, 9)
      return 10 + Math.sqrt(9) * (Math.random() + Math.random() + Math.random() + Math.random() + Math.random() + Math.random() - 3);
    }
  };

  // Simulate sampling
  const simulate = () => {
    setIsSimulating(true);
    const newMeans: number[] = [];
    
    for (let k = 0; k < K; k++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += generateBimodalSample();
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
  const theoreticalMean = 2.5; // 0.5*(-5) + 0.5*(10) = 2.5
  const theoreticalVar = 0.5 * (4 + 25) + 0.5 * (9 + 100) - Math.pow(theoreticalMean, 2); // 鈮?60.25
  const theoreticalSE = Math.sqrt(theoreticalVar / n);

  // Create histogram
  const createHistogram = (data: number[], bins: number = 40) => {
    if (data.length === 0) return [];
    const min = Math.min(...data);
    const max = Math.max(...data);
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

  // Generate bimodal population for display
  const [populationSamples] = useState(() => {
    const samples = [];
    for (let i = 0; i < 10000; i++) {
      samples.push(generateBimodalSample());
    }
    return samples;
  });
  const populationHist = createHistogram(populationSamples, 50);

  // Calculate SE for different n values
  const seData = Array.from({length: 20}, (_, i) => {
    const nVal = (i + 1) * 5;
    return {
      n: nVal,
      se: Math.sqrt(theoreticalVar / nVal)
    };
  });

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 涓績鏋侀檺瀹氱悊锛氳繛缁殢鏈哄彉閲忥紙鍙屽嘲鍒嗗竷锛?
        </h3>
        <p className="text-sm text-slate-500">Central Limit Theorem: Continuous Bimodal Distribution</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">瀹為獙鍙傛暟</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  姣忔鎶藉彇 n = {n} 涓牱鏈?
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={n}
                  onChange={(e) => setN(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>5</span>
                  <span>100</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  璇曢獙娆℃暟 K = {K.toLocaleString()}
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
                {[10, 30, 50].map((val) => (
                  <button
                    key={val}
                    onClick={() => setN(val)}
                    className={`px-2 py-1 rounded text-xs ${
                      n === val
                        ? 'bg-purple-500 text-white font-semibold'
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
                        ? 'bg-indigo-500 text-white font-semibold'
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
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-600 transition disabled:opacity-50"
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
            {/* Original Distribution (Figure 9) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?. 鍘熷鍙屽嘲鍒嗗竷锛堜笉鏄鎬佸垎甯冿級
              </h4>
              
              <div className="h-48 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {populationHist.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-red-500 to-orange-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                杩欎釜鍒嗗竷鏈?strong className="text-red-600">鍙屽嘲</strong>锛屾樉鐒朵笉鏄鎬佸垎甯?
              </div>
            </div>

            {/* Sample Means Distribution (Figure 10) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?0. 鏍锋湰鍧囧€?X虅 鐨勫垎甯冿紙n={n}, K={K}锛?
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative">
                <div className="absolute inset-0 flex items-end justify-center px-4 pb-4">
                  {histData.map((bin, i) => (
                    <div
                      key={i}
                      className="flex-1 mx-px bg-gradient-to-t from-purple-500 to-indigo-400 rounded-t transition-all"
                      style={{ height: `${bin.height}%` }}
                      title={`${bin.x.toFixed(2)}: ${bin.count} samples`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                闅忕潃K澧炲ぇ锛屽垎甯冮€愭笎瓒嬪悜<strong className="text-green-600">姝ｆ€佸垎甯?/strong>
              </div>
            </div>

            {/* K Comparison (Figure 11) */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-800 mb-3 text-sm">
                鍥?1. 闅忕潃璇曢獙娆℃暟澧炲ぇ锛屽潎鍊煎垎甯冮€愭笎瓒嬪悜姝ｆ€?
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                {[100, 1000, 10000].map((kVal) => (
                  <div
                    key={kVal}
                    onClick={() => setK(kVal)}
                    className={`bg-white rounded p-3 cursor-pointer transition ${
                      K === kVal ? 'ring-2 ring-green-500' : 'hover:bg-green-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-green-700">K = {kVal >= 1000 ? `${kVal/1000}k` : kVal}</div>
                      <div className="text-xs text-slate-600 mt-1">
                        {kVal === 100 ? '鍒濈幇褰㈡€? : kVal === 1000 ? '瓒嬪娍鏄庢樉' : '鎺ヨ繎姝ｆ€?}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SE vs n (Figure 12) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?2. 鏍囧噯璇疭E闅弉鍙樺寲
              </h4>
              
              <div className="h-48 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
                  {/* Axes */}
                  <line x1="40" y1="180" x2="380" y2="180" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="2" />
                  
                  {/* Y-axis labels */}
                  <text x="30" y="25" fontSize="10" fill="#64748b" textAnchor="end">3</text>
                  <text x="30" y="85" fontSize="10" fill="#64748b" textAnchor="end">2</text>
                  <text x="30" y="145" fontSize="10" fill="#64748b" textAnchor="end">1</text>
                  <text x="30" y="185" fontSize="10" fill="#64748b" textAnchor="end">0</text>
                  
                  {/* X-axis labels */}
                  <text x="40" y="195" fontSize="10" fill="#64748b" textAnchor="middle">0</text>
                  <text x="210" y="195" fontSize="10" fill="#64748b" textAnchor="middle">50</text>
                  <text x="380" y="195" fontSize="10" fill="#64748b" textAnchor="middle">100</text>
                  
                  {/* Axis labels */}
                  <text x="210" y="15" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">SE</text>
                  <text x="390" y="185" fontSize="12" fill="#334155" textAnchor="start">n</text>
                  
                  {/* Plot line */}
                  <polyline
                    points={seData.map((d, i) => `${40 + d.n * 3.4},${180 - d.se * 50}`).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                  />
                  
                  {/* Current point */}
                  <circle
                    cx={40 + n * 3.4}
                    cy={180 - theoreticalSE * 50}
                    r="5"
                    fill="#ef4444"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="mt-4 text-center text-xs text-slate-500">
                SE闅忕潃n澧炲ぇ涓嶆柇鍑忓皬锛岄伒寰?SE = 蟽/鈭歯
              </div>
            </div>

            {/* Theory Box */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">馃挕 鍏抽敭瑙傚療</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-2">
                  <div className="bg-blue-50 rounded p-3 text-xs">
                    <strong>鍥?锛?/strong>鍘熷鍒嗗竷鏄?strong>鍙屽嘲鍒嗗竷</strong>锛屾槑鏄句笉鏄鎬佸垎甯?
                  </div>
                  <div className="bg-cyan-50 rounded p-3 text-xs">
                    <strong>鍥?0锛?/strong>姣忔鎶藉彇n={n}涓牱鏈紝閲嶅K娆?br/>
                    闅忕潃K澧炲ぇ锛屾牱鏈潎鍊肩殑鍒嗗竷閫愭笎瓒嬪悜<strong>姝ｆ€佸垎甯?/strong>
                  </div>
                  <div className="bg-green-50 rounded p-3 text-xs">
                    <strong>鍥?1锛?/strong>K = 100鏃跺垵鐜板舰鎬侊紝K = 10000鏃舵帴杩戝畬缇庢鎬佸垎甯?
                  </div>
                  <div className="bg-purple-50 rounded p-3 text-xs">
                    <strong>鍥?2锛?/strong>鏍囧噯璇疭E闅弉澧炲ぇ鑰屽噺灏?br/>
                    n瓒婂ぇ锛屼及璁¤秺绮剧‘锛屽垎甯冭秺"鐦?
                  </div>
                </div>
              </div>
            </div>

            {/* Code Reference */}
            <div className="bg-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-200">
                <strong>Python浠ｇ爜锛?/strong><br/>
                <span className="text-green-400 font-mono">Bk5_Ch16_02.py</span> 缁樺埗鍥?銆佸浘10銆佸浘11銆佸浘12銆?
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>鍘熷鍒嗗竷闈炴鎬?/strong> 鈥?鍙屽嘲鍒嗗竷锛屾槑鏄惧亸绂绘鎬?/li>
          <li><strong>鍧囧€艰秼鍚戞鎬?/strong> 鈥?鏃犺鍘熷鍒嗗竷濡備綍锛屽潎鍊奸兘瓒嬪悜姝ｆ€?/li>
          <li><strong>K澧炲ぇ鐪嬭秼鍔?/strong> 鈥?璇曢獙娆℃暟瓒婂锛屾鎬佽秼鍔胯秺鏄庢樉</li>
          <li><strong>n澧炲ぇ闄峉E</strong> 鈥?鏍锋湰閲忚秺澶э紝鏍囧噯璇秺灏忥紝浼拌瓒婂噯纭?/li>
          <li><strong>鍥?2鏇茬嚎</strong> 鈥?SE = 蟽/鈭歯锛屽弻鏇茬嚎褰㈢姸</li>
        </ul>
      </div>
    </div>
  );
}
