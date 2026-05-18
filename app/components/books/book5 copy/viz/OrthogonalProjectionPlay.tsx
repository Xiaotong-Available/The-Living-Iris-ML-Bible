'use client';
import { useState } from 'react';

export default function OrthogonalProjectionPlay() {
  const [angle, setAngle] = useState(0);
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Orthogonal basis V
  const v1_1 = Math.cos(theta);
  const v1_2 = Math.sin(theta);
  const v2_1 = -Math.sin(theta);
  const v2_2 = Math.cos(theta);
  
  // Y1 statistics (projection to v1)
  const muY1 = v1_1 * mu1 + v1_2 * mu2;
  const varY1 = -0.0424 * Math.sin(2 * theta) + 0.2478 * Math.cos(2 * theta) + 0.4378;
  const stdY1 = Math.sqrt(Math.max(0, varY1));
  
  // Y2 statistics (projection to v2)
  const muY2 = -v2_1 * mu1 + v2_2 * mu2;
  const varY2 = 0.0424 * Math.sin(2 * theta) - 0.2478 * Math.cos(2 * theta) + 0.4378;
  const stdY2 = Math.sqrt(Math.max(0, varY2));
  
  // Covariance between Y1 and Y2
  const covY1Y2 = -0.2478 * Math.sin(2 * theta) - 0.0424 * Math.cos(2 * theta);
  
  // Variance sum (should be constant)
  const varSum = varY1 + varY2;
  
  // Correlation coefficient
  const corrY1Y2 = stdY1 > 0 && stdY2 > 0 ? covY1Y2 / (stdY1 * stdY2) : 0;
  
  // Special angle for PCA (approximately -4.85 degrees)
  const pcaAngle = -4.85;
  const isPCAAngle = Math.abs(angle - pcaAngle) < 0.5;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攧 姝ｄ氦绯绘姇褰憋細楦㈠熬鑺变袱鐗瑰緛涓轰緥
        </h3>
        <p className="text-sm text-slate-500">Orthogonal Projection: Iris Two Features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏃嬭浆瑙掑害</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  瑙掑害胃: {angle.toFixed(1)}掳
                </label>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  step="0.1"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAngle(0)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  0掳
                </button>
                <button
                  onClick={() => setAngle(30)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle - 30) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  30掳
                </button>
                <button
                  onClick={() => setAngle(45)}
                  className={`px-2 py-1 rounded text-xs ${
                    Math.abs(angle - 45) < 0.5
                      ? 'bg-indigo-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  45掳
                </button>
                <button
                  onClick={() => setAngle(pcaAngle)}
                  className={`px-2 py-1 rounded text-xs ${
                    isPCAAngle
                      ? 'bg-red-500 text-white font-semibold'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  PCA
                </button>
              </div>
            </div>
          </div>

          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-xs text-indigo-700 space-y-2">
              <div><strong>姝ｄ氦绯籚锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                V = [[cos(胃), -sin(胃)],<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[sin(胃), cos(胃)]]<br/>
                <br/>
                v鈧?= [{v1_1.toFixed(3)}, {v1_2.toFixed(3)}]<br/>
                v鈧?= [{v2_1.toFixed(3)}, {v2_2.toFixed(3)}]
              </div>
            </div>
          </div>

          {isPCAAngle && (
            <div className="bg-red-100 rounded-lg p-4 border-2 border-red-400">
              <div className="text-xs text-red-700 space-y-2">
                <div className="font-bold">猸?PCA鐗规畩瑙掑害锛?/div>
                <div className="bg-white rounded p-2">
                  胃 鈮?-4.85掳<br/>
                  危_纬 瀵硅鍖?br/>
                  cov(Y鈧?Y鈧? 鈮?0<br/>
                  var(Y鈧? 鏈€澶?br/>
                  var(Y鈧? 鏈€灏?
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Projection Formula */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                姝ｄ氦绯绘姇褰卞叕寮?
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">鏁版嵁鎶曞奖锛堝叕寮?1-32锛?/div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = XV<br/>
                      [y鈧?y鈧俔 = X[v鈧?v鈧俔<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [Xv鈧?Xv鈧俔
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">闅忔満鍙橀噺鎶曞奖锛堝叕寮?3-34锛?/div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      纬 = V岬€蠂<br/>
                      [Y鈧?Y鈧俔岬€ = V岬€[X鈧?X鈧俔岬€<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [v鈧佱祤蠂 v鈧傖祤蠂]岬€
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Y1 and Y2 Statistics */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
                <div className="font-bold text-blue-700 mb-3 text-sm">绗竴鏂瑰悜鎶曞奖 Y鈧侊紙鍏紡35-39锛?/div>
                
                <div className="space-y-2">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-600 text-xs mb-1">鎶曞奖鍚戦噺v鈧?/div>
                    <div className="font-mono text-[10px]">
                      v鈧?= [cos({angle.toFixed(1)}掳), sin({angle.toFixed(1)}掳)]岬€<br/>
                      v鈧?= [{v1_1.toFixed(3)}, {v1_2.toFixed(3)}]岬€
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-blue-600 text-xs mb-1">闅忔満鍙橀噺锛堝叕寮?7锛?/div>
                    <div className="font-mono text-[10px]">
                      Y鈧?= cos(胃)X鈧?+ sin(胃)X鈧?
                    </div>
                  </div>

                  <div className="bg-blue-100 rounded p-3">
                    <div className="font-bold text-blue-700 text-xs mb-1">璐ㄥ績锛堝叕寮?8锛?/div>
                    <div className="font-mono text-center text-lg">
                      渭_Y鈧?= {muY1.toFixed(4)}
                    </div>
                  </div>

                  <div className="bg-blue-100 rounded p-3">
                    <div className="font-bold text-blue-700 text-xs mb-1">鏂瑰樊锛堝叕寮?9锛?/div>
                    <div className="font-mono text-center text-lg">
                      蟽虏_Y鈧?= {varY1.toFixed(4)}
                    </div>
                    <div className="font-mono text-center text-sm mt-1">
                      蟽_Y鈧?= {stdY1.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
                <div className="font-bold text-purple-700 mb-3 text-sm">绗簩鏂瑰悜鎶曞奖 Y鈧傦紙鍏紡40-44锛?/div>
                
                <div className="space-y-2">
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-600 text-xs mb-1">鎶曞奖鍚戦噺v鈧?/div>
                    <div className="font-mono text-[10px]">
                      v鈧?= [-sin({angle.toFixed(1)}掳), cos({angle.toFixed(1)}掳)]岬€<br/>
                      v鈧?= [{v2_1.toFixed(3)}, {v2_2.toFixed(3)}]岬€
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3">
                    <div className="font-bold text-purple-600 text-xs mb-1">闅忔満鍙橀噺锛堝叕寮?2锛?/div>
                    <div className="font-mono text-[10px]">
                      Y鈧?= -sin(胃)X鈧?+ cos(胃)X鈧?
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-3">
                    <div className="font-bold text-purple-700 text-xs mb-1">璐ㄥ績锛堝叕寮?3锛?/div>
                    <div className="font-mono text-center text-lg">
                      渭_Y鈧?= {muY2.toFixed(4)}
                    </div>
                  </div>

                  <div className="bg-purple-100 rounded p-3">
                    <div className="font-bold text-purple-700 text-xs mb-1">鏂瑰樊锛堝叕寮?4锛?/div>
                    <div className="font-mono text-center text-lg">
                      蟽虏_Y鈧?= {varY2.toFixed(4)}
                    </div>
                    <div className="font-mono text-center text-sm mt-1">
                      蟽_Y鈧?= {stdY2.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Covariance and Correlation */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-3 text-sm">Y鈧佸拰Y鈧傜殑鍏崇郴锛堝叕寮?5锛?/div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 text-xs mb-1">鍗忔柟宸?/div>
                  <div className="font-mono text-center text-lg">
                    {covY1Y2.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center mt-1">
                    cov(Y鈧?Y鈧?
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-green-600 text-xs mb-1">鐩稿叧绯绘暟</div>
                  <div className="font-mono text-center text-lg">
                    {corrY1Y2.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center mt-1">
                    corr(Y鈧?Y鈧?
                  </div>
                </div>

                <div className={`rounded p-3 ${
                  Math.abs(corrY1Y2) < 0.01 ? 'bg-red-100' : 'bg-white'
                }`}>
                  <div className="font-bold text-green-600 text-xs mb-1">鐘舵€?/div>
                  <div className="text-center text-sm">
                    {Math.abs(corrY1Y2) < 0.01 ? (
                      <span className="text-red-700 font-bold">涓嶇浉鍏筹紒</span>
                    ) : Math.abs(corrY1Y2) < 0.3 ? (
                      <span className="text-green-700">寮辩浉鍏?/span>
                    ) : (
                      <span className="text-orange-700">鐩稿叧</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Variance Sum */}
            <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-400">
              <div className="font-bold text-amber-700 mb-2 text-sm">馃幆 閲嶈鎬ц川锛氭柟宸箣鍜屼负甯告暟锛堝叕寮?8锛?/div>
              <div className="text-xs text-amber-600 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  var(Y鈧? + var(Y鈧? = {varSum.toFixed(4)}
                </div>
                <div className="bg-white rounded p-2 text-center">
                  鐞嗚鍊硷細0.8756 (= tr(危_X) = 蟽鈧伮?+ 蟽鈧偮?
                </div>
                <div className="bg-white rounded p-2">
                  鏃犺姝ｄ氦绯诲浣曟棆杞紝涓や釜鎶曞奖鏂瑰悜鐨勬柟宸箣鍜屽缁堢瓑浜庡師濮嬪崗鏂瑰樊鐭╅樀鐨?strong>杩?/strong>锛?
                </div>
              </div>
            </div>

            {/* Covariance Matrix */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">鍗忔柟宸煩闃滴纬锛堝叕寮?9锛?/div>
              <div className="text-xs text-indigo-600 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-xs">
                  危_纬 = V岬€危_XV<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;= [[var(Y鈧?, cov(Y鈧?Y鈧?],<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[cov(Y鈧?Y鈧?, var(Y鈧?]]<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;= [[{varY1.toFixed(4)}, {covY1Y2.toFixed(4)}],<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{covY1Y2.toFixed(4)}, {varY2.toFixed(4)}]]
                </div>
                {Math.abs(covY1Y2) < 0.01 && (
                  <div className="bg-red-100 rounded p-3">
                    <strong>馃帀 瀵硅鐭╅樀锛?/strong><br/>
                    褰撳墠瑙掑害浣垮緱鍗忔柟宸煩闃靛瑙掑寲锛孻鈧佸拰Y鈧備笉鐩稿叧銆?br/>
                    杩欏氨鏄?strong>涓绘垚鍒嗗垎鏋愶紙PCA锛?/strong>鐨勬牳蹇冿紒
                  </div>
                )}
              </div>
            </div>

            {/* Trigonometric Relations */}
            <div className="bg-slate-100 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-2 text-sm">涓夎鍑芥暟鍏崇郴</div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-2 font-mono text-[10px]">
                  sin(2胃) = 2sin(胃)cos(胃) = {Math.sin(2*theta).toFixed(4)}<br/>
                  cos(2胃) = cos虏(胃) - sin虏(胃) = {Math.cos(2*theta).toFixed(4)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>姝ｄ氦绯籚</strong> 鈥?涓や釜姝ｄ氦鐨勫崟浣嶅悜閲弙鈧佸拰v鈧傦紝閫氳繃瑙掑害胃鏃嬭浆</li>
          <li><strong>鍚屾椂鎶曞奖</strong> 鈥?Y = XV灏嗘暟鎹悓鏃舵姇褰卞埌涓や釜姝ｄ氦鏂瑰悜</li>
          <li><strong>鏂瑰樊涔嬪拰鎭掑畾</strong> 鈥?var(Y鈧? + var(Y鈧? = 0.8756 = tr(危_X)锛屾棆杞笉鍙橀噺</li>
          <li><strong>鍗忔柟宸彉鍖?/strong> 鈥?cov(Y鈧?Y鈧?闅徫稿彉鍖栵紝鏌愪釜瑙掑害鏃朵负0</li>
          <li><strong>PCA瑙掑害</strong> 鈥?胃 鈮?-4.85掳鏃讹紝危_纬瀵硅鍖栵紝Y鈧佸拰Y鈧備笉鐩稿叧</li>
          <li><strong>鏂瑰樊鍒嗗竷</strong> 鈥?PCA瑙掑害浣縱ar(Y鈧?鏈€澶э紝var(Y鈧?鏈€灏?/li>
        </ul>
      </div>
    </div>
  );
}
