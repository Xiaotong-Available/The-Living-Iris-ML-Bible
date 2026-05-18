'use client';
import { useState } from 'react';

export default function ChickenRabbitMLEPlay() {
  const [n, setN] = useState(20); // Total animals caught
  const [s, setS] = useState(8);  // Number of rabbits

  // Calculate MLE
  const thetaMLE = s / n;

  // Generate likelihood function data
  const likelihoodData = Array.from({length: 101}, (_, i) => {
    const theta = i / 100;
    // L(胃) = 胃^s * (1-胃)^(n-s)
    const likelihood = Math.pow(theta, s) * Math.pow(1 - theta, n - s);
    return {
      theta,
      likelihood,
      logLikelihood: s * Math.log(theta + 1e-10) + (n - s) * Math.log(1 - theta + 1e-10)
    };
  });

  // Find max likelihood for scaling
  const maxLikelihood = Math.max(...likelihoodData.map(d => d.likelihood));
  const maxLogLikelihood = Math.max(...likelihoodData.filter(d => d.theta > 0 && d.theta < 1).map(d => d.logLikelihood));
  const minLogLikelihood = Math.min(...likelihoodData.filter(d => d.theta > 0 && d.theta < 1).map(d => d.logLikelihood));

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃悢馃惏 鏈€澶т技鐒朵及璁★細楦″厰姣斾緥闂
        </h3>
        <p className="text-sm text-slate-500">Maximum Likelihood Estimation: Chicken-Rabbit Ratio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Problem Setup & Controls */}
        <div className="space-y-4">
          {/* Problem Description */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-amber-700 mb-3">馃尵 闂璁剧疆</h4>
            <div className="text-xs text-slate-600 space-y-2">
              <div className="bg-amber-50 rounded p-2">
                鍐滃満鏁ｅ吇澶ч噺楦″厰锛?strong>鍏斿瓙姣斾緥胃鏈煡</strong>
              </div>
              <div className="bg-orange-50 rounded p-2">
                闅忔満鎶?strong>n</strong>鍙姩鐗╋紝鍏朵腑<strong>s</strong>鍙厰瀛?
              </div>
              <div className="bg-amber-50 rounded p-2">
                X岬?鈭?{'{0, 1}'}<br/>
                0 = 楦? 1 = 鍏?
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">瀹為獙鍙傛暟</h4>
            
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  鎶撳彇鎬绘暟 n = {n}
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="1"
                  value={n}
                  onChange={(e) => {
                    const newN = Number(e.target.value);
                    setN(newN);
                    if (s > newN) setS(newN);
                  }}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>10</span>
                  <span>50</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  鍏斿瓙鏁伴噺 s = {s}
                </label>
                <input
                  type="range"
                  min="0"
                  max={n}
                  step="1"
                  value={s}
                  onChange={(e) => setS(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0</span>
                  <span>{n}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setN(20); setS(8); }}
                  className="px-2 py-1 rounded text-xs bg-amber-100 text-amber-700 hover:bg-amber-200"
                >
                  绀轰緥: 20,8
                </button>
                <button
                  onClick={() => { setN(30); setS(12); }}
                  className="px-2 py-1 rounded text-xs bg-orange-100 text-orange-700 hover:bg-orange-200"
                >
                  绀轰緥: 30,12
                </button>
              </div>
            </div>
          </div>

          {/* MLE Result */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 shadow-sm">
            <div className="text-center">
              <div className="text-xs opacity-90 mb-1">鏈€澶т技鐒朵及璁?/div>
              <div className="text-2xl font-bold">胃虃 = {thetaMLE.toFixed(3)}</div>
              <div className="text-xs opacity-90 mt-1">= {s}/{n}</div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">馃搳 瑙傛祴鏁版嵁</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-slate-50 rounded p-2">
                <span className="text-slate-600">鎬绘暟 n:</span>
                <span className="font-mono font-bold">{n}</span>
              </div>
              <div className="flex justify-between items-center bg-orange-50 rounded p-2">
                <span className="text-slate-600">鍏斿瓙 s:</span>
                <span className="font-mono font-bold">{s}</span>
              </div>
              <div className="flex justify-between items-center bg-blue-50 rounded p-2">
                <span className="text-slate-600">楦?n-s:</span>
                <span className="font-mono font-bold">{n - s}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {/* Likelihood Function (Figure 14a) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?4(a). 浼肩劧鍑芥暟 L(胃)
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
                  {/* Grid lines */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <line
                      key={val}
                      x1={40 + val * 340}
                      y1="20"
                      x2={40 + val * 340}
                      y2="200"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                    />
                  ))}
                  
                  {/* Axes */}
                  <line x1="40" y1="200" x2="380" y2="200" stroke="#475569" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="200" stroke="#475569" strokeWidth="2" />
                  
                  {/* X-axis labels */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <text key={val} x={40 + val * 340} y="215" fontSize="10" fill="#64748b" textAnchor="middle">
                      {val.toFixed(1)}
                    </text>
                  ))}
                  
                  {/* Axis labels */}
                  <text x="210" y="235" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">胃</text>
                  <text x="20" y="110" fontSize="12" fill="#334155" textAnchor="middle" transform="rotate(-90 20 110)" fontWeight="bold">L(胃)</text>
                  
                  {/* Plot likelihood curve */}
                  <polyline
                    points={likelihoodData.map((d, i) => 
                      `${40 + d.theta * 340},${200 - (d.likelihood / maxLikelihood) * 160}`
                    ).join(' ')}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />
                  
                  {/* MLE point */}
                  <line
                    x1={40 + thetaMLE * 340}
                    y1="20"
                    x2={40 + thetaMLE * 340}
                    y2="200"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  <circle
                    cx={40 + thetaMLE * 340}
                    cy={200 - (Math.pow(thetaMLE, s) * Math.pow(1 - thetaMLE, n - s) / maxLikelihood) * 160}
                    r="6"
                    fill="#10b981"
                    stroke="white"
                    strokeWidth="2"
                  />
                  
                  {/* MLE label */}
                  <text
                    x={40 + thetaMLE * 340}
                    y="12"
                    fontSize="11"
                    fill="#10b981"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    胃虃={thetaMLE.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                鍏紡(8): L(胃) = 胃<sup>{s}</sup>(1-胃)<sup>{n-s}</sup>
              </div>
            </div>

            {/* Log-Likelihood Function (Figure 14b) */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                鍥?4(b). 瀵规暟浼肩劧鍑芥暟 ln L(胃)
              </h4>
              
              <div className="h-64 bg-slate-50 rounded relative p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet">
                  {/* Grid lines */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <line
                      key={val}
                      x1={40 + val * 340}
                      y1="20"
                      x2={40 + val * 340}
                      y2="200"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                    />
                  ))}
                  
                  {/* Axes */}
                  <line x1="40" y1="200" x2="380" y2="200" stroke="#475569" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="200" stroke="#475569" strokeWidth="2" />
                  
                  {/* X-axis labels */}
                  {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => (
                    <text key={val} x={40 + val * 340} y="215" fontSize="10" fill="#64748b" textAnchor="middle">
                      {val.toFixed(1)}
                    </text>
                  ))}
                  
                  {/* Axis labels */}
                  <text x="210" y="235" fontSize="12" fill="#334155" textAnchor="middle" fontWeight="bold">胃</text>
                  <text x="15" y="110" fontSize="12" fill="#334155" textAnchor="middle" transform="rotate(-90 15 110)" fontWeight="bold">ln L(胃)</text>
                  
                  {/* Plot log-likelihood curve */}
                  <polyline
                    points={likelihoodData
                      .filter(d => d.theta > 0.01 && d.theta < 0.99)
                      .map((d) => {
                        const normalizedVal = (d.logLikelihood - minLogLikelihood) / (maxLogLikelihood - minLogLikelihood);
                        return `${40 + d.theta * 340},${200 - normalizedVal * 160}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                  />
                  
                  {/* MLE point */}
                  <line
                    x1={40 + thetaMLE * 340}
                    y1="20"
                    x2={40 + thetaMLE * 340}
                    y2="200"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="4,4"
                  />
                  {thetaMLE > 0 && thetaMLE < 1 && (
                    <circle
                      cx={40 + thetaMLE * 340}
                      cy={200 - ((s * Math.log(thetaMLE) + (n - s) * Math.log(1 - thetaMLE) - minLogLikelihood) / (maxLogLikelihood - minLogLikelihood)) * 160}
                      r="6"
                      fill="#10b981"
                      stroke="white"
                      strokeWidth="2"
                    />
                  )}
                  
                  {/* MLE label */}
                  <text
                    x={40 + thetaMLE * 340}
                    y="12"
                    fontSize="11"
                    fill="#10b981"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    胃虃={thetaMLE.toFixed(2)}
                  </text>
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                鍏紡(11): ln L(胃) = {s} ln 胃 + {n-s} ln(1-胃)
              </div>
            </div>

            {/* Formula Derivation */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-800 mb-3 text-sm">馃搻 MLE姹傝В杩囩▼</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-sm text-blue-700 space-y-3">
                  <div className="bg-blue-50 rounded p-3 text-xs font-mono">
                    <strong>姝ラ1锛?/strong>瀵规暟浼肩劧鍑芥暟<br/>
                    ln L(胃) = s ln 胃 + (n-s) ln(1-胃)
                  </div>
                  
                  <div className="bg-cyan-50 rounded p-3 text-xs font-mono">
                    <strong>姝ラ2锛?/strong>姹傚骞朵护鍏朵负0<br/>
                    d/d胃 [ln L(胃)] = s/胃 - (n-s)/(1-胃) = 0
                  </div>
                  
                  <div className="bg-green-50 rounded p-3 text-xs font-mono">
                    <strong>姝ラ3锛?/strong>姹傝В<br/>
                    s(1-胃) = (n-s)胃<br/>
                    s - s胃 = n胃 - s胃<br/>
                    s = n胃
                  </div>
                  
                  <div className="bg-emerald-100 rounded p-3 text-xs font-mono text-center font-bold">
                    <strong>缁撴灉锛?/strong>胃虃<sub>MLE</sub> = s/n = {s}/{n} = {thetaMLE.toFixed(3)}
                  </div>
                </div>
              </div>
            </div>

            {/* Why Log-Likelihood */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-800 mb-3 text-sm">馃挕 涓轰粈涔堜娇鐢ㄥ鏁颁技鐒讹紵</div>
              
              <div className="text-xs text-purple-700 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>1. 杩炰箻鍙樿繛鍔?/strong><br/>
                  瀵规暟鍙互灏嗚繛涔樜犲彉鎴愯繛鍔犖ｏ紝銆婃暟瀛﹁绱犮€嬬12绔?
                </div>
                <div className="bg-white rounded p-3">
                  <strong>2. 閬垮厤娴偣鏁颁笅婧?/strong><br/>
                  姒傜巼绱Н涔樼Н浼氬嚭鐜版瀬灏忔鏁帮紝璁＄畻鏈虹簿搴︽湁闄?br/>
                  鍙栧鏁板悗鏇存槗璇嗗埆锛岄伩鍏島nderflow
                </div>
                <div className="bg-white rounded p-3">
                  <strong>3. 鍗曡皟閫掑</strong><br/>
                  瀵规暟鍑芥暟鍗曡皟閫掑锛屾渶澶у寲ln L(胃) 绛変环浜庢渶澶у寲L(胃)
                </div>
                <div className="bg-white rounded p-3">
                  <strong>4. 姹傚鏂逛究</strong><br/>
                  杩炰箻鈫掕繛鍔狅紝姹傚鏇村鏄?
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
          <li><strong>MLE瀹氫箟</strong> 鈥?鎵惧埌璁╀技鐒跺嚱鏁板彇寰楁渶澶у€肩殑鍙傛暟</li>
          <li><strong>浼肩劧鍑芥暟</strong> 鈥?L(胃) = 胃<sup>s</sup>(1-胃)<sup>n-s</sup>锛屼笉鏄鐜囧垎甯冿紙闈㈢Н鈮?锛?/li>
          <li><strong>瀵规暟浼肩劧</strong> 鈥?ln L(胃) = s ln 胃 + (n-s) ln(1-胃)</li>
          <li><strong>MLE缁撴灉</strong> 鈥?胃虃 = s/n锛岀洿瑙備笂灏辨槸鏍锋湰姣斾緥</li>
          <li><strong>浼樺寲鏂规硶</strong> 鈥?姹傚=0锛岃В鏂圭▼寰楀埌MLE</li>
        </ul>
      </div>
    </div>
  );
}
