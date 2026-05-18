'use client';
import { useState } from 'react';

export default function GaussianMLEPlay() {
  const [samples, setSamples] = useState<number[]>([-2.5, -5, 1, 3.5, -4, 1.5, 5.5]);
  const [inputText, setInputText] = useState('-2.5, -5, 1, 3.5, -4, 1.5, 5.5');

  // Parse input text to samples
  const handleInputChange = (text: string) => {
    setInputText(text);
    try {
      const nums = text.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length > 0) {
        setSamples(nums);
      }
    } catch (e) {
      // Keep previous samples if parse fails
    }
  };

  // Calculate MLE estimates
  const n = samples.length;
  const mean = samples.reduce((sum, x) => sum + x, 0) / n;
  const variance = samples.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / n;
  const std = Math.sqrt(variance);

  // Calculate log-likelihood at MLE
  const logLikelihoodAtMLE = -n/2 * Math.log(2 * Math.PI) - n/2 * Math.log(variance) - n/2;

  // Generate log-likelihood surface data
  const generateSurfaceData = () => {
    const muRange = 20;
    const sigmaRange = 20;
    const muMin = mean - 3;
    const muMax = mean + 3;
    const sigmaMin = Math.max(0.5, std - 2);
    const sigmaMax = std + 3;

    const data = [];
    for (let i = 0; i < muRange; i++) {
      for (let j = 0; j < sigmaRange; j++) {
        const mu = muMin + (muMax - muMin) * i / (muRange - 1);
        const sigma2 = Math.pow(sigmaMin + (sigmaMax - sigmaMin) * j / (sigmaRange - 1), 2);
        
        // Calculate log-likelihood
        const sumSquares = samples.reduce((sum, x) => sum + Math.pow(x - mu, 2), 0);
        const logL = -n/2 * Math.log(2 * Math.PI) - n/2 * Math.log(sigma2) - sumSquares / (2 * sigma2);
        
        data.push({ mu, sigma2, logL });
      }
    }
    return data;
  };

  const surfaceData = generateSurfaceData();
  const maxLogL = Math.max(...surfaceData.map(d => d.logL));
  const minLogL = Math.min(...surfaceData.map(d => d.logL));

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鏈€澶т技鐒朵及璁★細姝ｆ€佸垎甯冨潎鍊间笌鏂瑰樊
        </h3>
        <p className="text-sm text-slate-500">MLE for Gaussian Mean and Variance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Input & Controls */}
        <div className="space-y-4">
          {/* Sample Input */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">馃摑 鏍锋湰鏁版嵁</h4>
            <textarea
              value={inputText}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded text-sm font-mono"
              rows={3}
              placeholder="杈撳叆鏍锋湰锛岀敤閫楀彿鍒嗛殧"
            />
            <div className="text-xs text-slate-500 mt-2">
              鏍锋湰鏁伴噺: n = {n}
            </div>
          </div>

          {/* Preset Examples */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">馃搵 棰勮绀轰緥</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleInputChange('-2.5, -5, 1, 3.5, -4, 1.5, 5.5')}
                className="w-full px-3 py-2 rounded text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 text-left"
              >
                鏁欐潗绀轰緥
              </button>
              <button
                onClick={() => handleInputChange('1, 2, 3, 4, 5, 6, 7, 8, 9, 10')}
                className="w-full px-3 py-2 rounded text-xs bg-purple-100 text-purple-700 hover:bg-purple-200 text-left"
              >
                1-10搴忓垪
              </button>
              <button
                onClick={() => {
                  const random = Array.from({length: 20}, () => (Math.random() * 10 - 5).toFixed(1)).join(', ');
                  handleInputChange(random);
                }}
                className="w-full px-3 py-2 rounded text-xs bg-pink-100 text-pink-700 hover:bg-pink-200 text-left"
              >
                闅忔満鐢熸垚20涓?
              </button>
            </div>
          </div>

          {/* MLE Results */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-3 text-sm">馃幆 MLE浼拌缁撴灉</div>
            <div className="space-y-2 text-xs">
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">鍧囧€?胃虃鈧?= 渭虃</div>
                <div className="text-lg font-bold">{mean.toFixed(4)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">鏂瑰樊 胃虃鈧?= 蟽虃虏</div>
                <div className="text-lg font-bold">{variance.toFixed(4)}</div>
              </div>
              <div className="bg-white/20 rounded p-2">
                <div className="opacity-90">鏍囧噯宸?蟽虃</div>
                <div className="text-lg font-bold">{std.toFixed(4)}</div>
              </div>
            </div>
          </div>

          {/* Log-Likelihood at MLE */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">馃搱 鏈€澶у鏁颁技鐒?/h4>
            <div className="text-center">
              <div className="font-mono text-xs text-slate-600 mb-1">max ln L(胃鈧? 胃鈧?</div>
              <div className="text-xl font-bold text-indigo-700">{logLikelihoodAtMLE.toFixed(5)}</div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {/* Surface Heatmap */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?5. ln L(胃鈧? 胃鈧? 鏇查潰鍜屾渶澶у€肩偣浣嶇疆
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <div className="aspect-square max-w-md mx-auto relative">
                  <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
                    {/* Draw heatmap */}
                    {surfaceData.map((d, i) => {
                      const row = Math.floor(i / 20);
                      const col = i % 20;
                      const x = 50 + col * 17;
                      const y = 350 - row * 17;
                      const intensity = (d.logL - minLogL) / (maxLogL - minLogL);
                      const color = `hsl(${240 - intensity * 120}, 70%, ${50 + intensity * 30}%)`;
                      
                      return (
                        <rect
                          key={i}
                          x={x}
                          y={y}
                          width="17"
                          height="17"
                          fill={color}
                          opacity="0.8"
                        />
                      );
                    })}
                    
                    {/* Axes */}
                    <line x1="50" y1="350" x2="390" y2="350" stroke="#475569" strokeWidth="2" />
                    <line x1="50" y1="30" x2="50" y2="350" stroke="#475569" strokeWidth="2" />
                    
                    {/* Axis labels */}
                    <text x="220" y="380" fontSize="14" fill="#334155" textAnchor="middle" fontWeight="bold">
                      胃鈧?(渭)
                    </text>
                    <text x="20" y="190" fontSize="14" fill="#334155" textAnchor="middle" transform="rotate(-90 20 190)" fontWeight="bold">
                      胃鈧?(蟽虏)
                    </text>
                    
                    {/* MLE point */}
                    <circle
                      cx={50 + 170}
                      cy={350 - 170}
                      r="8"
                      fill="red"
                      stroke="white"
                      strokeWidth="3"
                    />
                    
                    {/* MLE label */}
                    <text
                      x={50 + 170}
                      y={350 - 170 - 15}
                      fontSize="16"
                      fill="red"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      脳
                    </text>
                    
                    {/* Value labels */}
                    <text x="50" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {(mean - 3).toFixed(1)}
                    </text>
                    <text x="220" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {mean.toFixed(1)}
                    </text>
                    <text x="390" y="370" fontSize="10" fill="#64748b" textAnchor="middle">
                      {(mean + 3).toFixed(1)}
                    </text>
                    
                    <text x="35" y="355" fontSize="10" fill="#64748b" textAnchor="end">
                      {Math.max(0.5, std - 2).toFixed(1)}
                    </text>
                    <text x="35" y="190" fontSize="10" fill="#64748b" textAnchor="end">
                      {((Math.max(0.5, std - 2) + std + 3) / 2).toFixed(1)}
                    </text>
                    <text x="35" y="35" fontSize="10" fill="#64748b" textAnchor="end">
                      {(std + 3).toFixed(1)}
                    </text>
                  </svg>
                </div>
                
                {/* Color legend */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="text-xs text-slate-600">浣?/span>
                  <div className="flex h-4 w-48">
                    {Array.from({length: 10}, (_, i) => (
                      <div
                        key={i}
                        className="flex-1"
                        style={{
                          backgroundColor: `hsl(${240 - i * 12}, 70%, ${50 + i * 3}%)`
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-600">楂?/span>
                </div>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                鐑浘鏄剧ず瀵规暟浼肩劧鍑芥暟鍊硷紝绾㈣壊脳鏍囪鏈€澶у€肩偣
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">馃搻 MLE鎺ㄥ杩囩▼</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-700 space-y-3">
                  <div className="bg-blue-50 rounded p-3">
                    <strong>姝ラ1锛?/strong>姝ｆ€佸垎甯働DF<br/>
                    <div className="font-mono text-[10px] mt-1">
                      f(x岬? 渭, 蟽虏) = (1/鈭?2蟺蟽虏)) exp[-(x岬?渭)虏/(2蟽虏)]
                    </div>
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3">
                    <strong>姝ラ2锛?/strong>瀵规暟浼肩劧鍑芥暟锛堝叕寮?8锛?br/>
                    <div className="font-mono text-[10px] mt-1">
                      ln L(胃鈧?胃鈧? = -n/2 ln(2蟺) - n/2 ln(胃鈧? - 危(x岬?胃鈧?虏/(2胃鈧?
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded p-3">
                    <strong>姝ラ3锛?/strong>瀵刮糕倎姹傚亸瀵硷紙鍏紡19锛?br/>
                    <div className="font-mono text-[10px] mt-1">
                      鈭俵n L/鈭偽糕倎 = 危(x岬?胃鈧?/胃鈧?= 0
                    </div>
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3">
                    <strong>姝ラ4锛?/strong>瀵刮糕倐姹傚亸瀵硷紙鍏紡19锛?br/>
                    <div className="font-mono text-[10px] mt-1">
                      鈭俵n L/鈭偽糕倐 = -n/(2胃鈧? + 危(x岬?胃鈧?虏/(2胃鈧偮? = 0
                    </div>
                  </div>
                  
                  <div className="bg-green-100 rounded p-3 font-mono text-[10px]">
                    <strong>缁撴灉锛堝叕寮?0锛夛細</strong><br/>
                    胃虃鈧?= x虅 = {mean.toFixed(4)}<br/>
                    胃虃鈧?= (1/n)危(x岬?x虅)虏 = {variance.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Sample Statistics */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3 text-sm">馃搳 鏍锋湰缁熻閲?/h4>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 rounded p-2">
                  <div className="text-slate-600">鏍锋湰鏁伴噺</div>
                  <div className="font-mono font-bold">n = {n}</div>
                </div>
                <div className="bg-blue-50 rounded p-2">
                  <div className="text-slate-600">鏍锋湰鍜?/div>
                  <div className="font-mono font-bold">危x岬?= {samples.reduce((a, b) => a + b, 0).toFixed(2)}</div>
                </div>
                <div className="bg-green-50 rounded p-2">
                  <div className="text-slate-600">鏍锋湰鍧囧€?/div>
                  <div className="font-mono font-bold">x虅 = {mean.toFixed(4)}</div>
                </div>
                <div className="bg-purple-50 rounded p-2">
                  <div className="text-slate-600">骞虫柟鍜?/div>
                  <div className="font-mono font-bold">危(x岬?x虅)虏 = {(variance * n).toFixed(2)}</div>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
              <div className="text-sm text-amber-800">
                <strong>鈿狅笍 閲嶈璇存槑锛?/strong><br/>
                "鎴村附瀛?鐨勎柑傗倎銆佄柑傗倐涓哄鐪熷疄胃鈧併€佄糕倐鐨勪及璁°€?br/>
                娉ㄦ剰锛屼笂寮忎腑<strong>胃虃鈧傚苟涓嶆槸瀵规柟宸殑鏃犲亸浼拌</strong>銆?br/>
                <span className="text-xs text-amber-700">锛堟棤鍋忎及璁″簲闄や互n-1鑰屼笉鏄痭锛?/span>
              </div>
            </div>

            {/* Application Note */}
            <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-400">
              <div className="text-sm text-indigo-700">
                <strong>馃摑 搴旂敤锛?/strong>鏈功<strong>绗?4绔?/strong>涓紝鎴戜滑灏嗙敤鍒癕LE浼扮畻<strong>绾挎€у洖褰掑弬鏁?/strong>銆?
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績瑕佺偣锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>姝ｆ€佸垎甯僊LE</strong> 鈥?鍧囧€嘉煎拰鏂瑰樊蟽虏鐨勬渶澶т技鐒朵及璁?/li>
          <li><strong>胃虃鈧?= x虅</strong> 鈥?鍧囧€肩殑MLE灏辨槸鏍锋湰鍧囧€?/li>
          <li><strong>胃虃鈧?= (1/n)危(x岬?x虅)虏</strong> 鈥?鏂瑰樊鐨凪LE锛堟湁鍋忎及璁★級</li>
          <li><strong>鍥?5鐑浘</strong> 鈥?瀵规暟浼肩劧鏇查潰锛岀孩脳鏍囪鏈€澶у€?/li>
          <li><strong>鏃犲亸浼拌</strong> 鈥?鏂瑰樊鐨勬棤鍋忎及璁″簲闄や互(n-1)</li>
        </ul>
      </div>
    </div>
  );
}
