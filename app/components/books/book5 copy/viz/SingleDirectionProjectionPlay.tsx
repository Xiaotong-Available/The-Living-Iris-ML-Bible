'use client';
import { useState } from 'react';

export default function SingleDirectionProjectionPlay() {
  const [angle, setAngle] = useState(0);
  
  // Iris data statistics
  const mu1 = 5.8433;
  const mu2 = 3.0573;
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Projection vector v
  const v1 = Math.cos(theta);
  const v2 = Math.sin(theta);
  
  // Projected mean
  const muY = v1 * mu1 + v2 * mu2;
  
  // Projected variance
  const varY = v1 * v1 * sigma11 + v2 * v2 * sigma22 + 2 * v1 * v2 * sigma12;
  const stdY = Math.sqrt(varY);
  
  // Pre-defined angles
  const presetAngles = [
    { angle: 0, name: '0掳 (x杞?', desc: '鍥?' },
    { angle: 5, name: '5掳', desc: '鍥?' },
    { angle: 45, name: '45掳', desc: '鍥?' },
    { angle: 75, name: '75掳', desc: '鍥?' },
    { angle: 90, name: '90掳 (y杞?', desc: '鍥?' },
    { angle: -5, name: '-5掳', desc: '鍥?' },
  ];

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幆 鍗曟柟鍚戞姇褰憋細楦㈠熬鑺变袱鐗瑰緛涓轰緥
        </h3>
        <p className="text-sm text-slate-500">Single Direction Projection: Iris Sepal Features</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鎶曞奖瑙掑害</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">
                  瑙掑害胃: {angle}掳
                </label>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {presetAngles.map((preset) => (
                  <button
                    key={preset.angle}
                    onClick={() => setAngle(preset.angle)}
                    className={`px-2 py-1 rounded text-xs ${
                      angle === preset.angle
                        ? 'bg-cyan-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-cyan-100 rounded-lg p-4">
            <div className="text-xs text-cyan-700 space-y-2">
              <div><strong>鎶曞奖鍚戦噺v锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                v = [cos({angle}掳), sin({angle}掳)]<br/>
                v = [{v1.toFixed(3)}, {v2.toFixed(3)}]
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>鍘熷鏁版嵁缁熻锛?/strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                渭鈧?= {mu1.toFixed(4)}<br/>
                渭鈧?= {mu2.toFixed(4)}<br/>
                蟽鈧伮?= {sigma11.toFixed(4)}<br/>
                蟽鈧偮?= {sigma22.toFixed(4)}<br/>
                cov = {sigma12.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Projection Formula */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                鎶曞奖鍏紡鍜岀粨鏋?
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">鏁版嵁鎶曞奖锛堝叕寮?0/26锛?/div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      y = Xv = X[v鈧? v鈧俔岬€
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      {angle === 0 && <div>鎶曞奖鍒?strong>x杞?/strong>锛歽 = x鈧?/div>}
                      {angle === 90 && <div>鎶曞奖鍒?strong>y杞?/strong>锛歽 = x鈧?/div>}
                      {angle !== 0 && angle !== 90 && (
                        <div>鎶曞奖鍒伴€嗘椂閽?strong>{angle}掳</strong>鏂瑰悜</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">闅忔満鍙橀噺鎶曞奖锛堝叕寮?1/27锛?/div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = v岬€蠂 = v鈧乆鈧?+ v鈧俋鈧?
                    </div>
                    <div className="bg-white rounded p-2 mt-2">
                      {angle === 0 && <div>Y = X鈧侊紙鑺辫惣闀垮害锛?/div>}
                      {angle === 90 && <div>Y = X鈧傦紙鑺辫惣瀹藉害锛?/div>}
                      {angle !== 0 && angle !== 90 && (
                        <div>Y = {v1.toFixed(3)}X鈧?+ {v2.toFixed(3)}X鈧?/div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Projected Statistics */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-3 text-sm">鎶曞奖鍚庣殑缁熻閲?/div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-green-700 mb-2 text-sm">璐ㄥ績锛堝叕寮?3/28锛?/div>
                  <div className="text-xs text-green-600 space-y-2">
                    <div className="bg-green-50 rounded p-3 font-mono text-xs">
                      E(y) = E(Xv)<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= [渭鈧? 渭鈧俔[v鈧? v鈧俔岬€<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v鈧佄尖倎 + v鈧偽尖倐
                    </div>
                    <div className="bg-green-100 rounded p-3 font-mono text-center text-lg">
                      渭_Y = {muY.toFixed(4)}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">鏂瑰樊锛堝叕寮?5/29锛?/div>
                  <div className="text-xs text-purple-600 space-y-2">
                    <div className="bg-purple-50 rounded p-3 font-mono text-[10px]">
                      var(y) = v岬€危v<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= v鈧伮蚕冣倎虏 + v鈧偮蚕冣倐虏<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ 2v鈧乿鈧俢ov(X鈧?X鈧?
                    </div>
                    <div className="bg-purple-100 rounded p-3 font-mono text-center text-lg">
                      蟽虏_Y = {varY.toFixed(4)}
                    </div>
                    <div className="bg-purple-100 rounded p-3 font-mono text-center">
                      蟽_Y = {stdY.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Cases */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">鐗规畩鎯呭喌锛氭姇褰卞埌x杞达紙胃=0掳锛?/div>
                <div className="text-xs text-blue-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    v = [1, 0]岬€<br/>
                    Y = X鈧侊紙鑺辫惣闀垮害锛?
                  </div>
                  <div className="bg-white rounded p-2">
                    E(Y) = {mu1.toFixed(4)} cm<br/>
                    var(Y) = {sigma11.toFixed(4)} cm虏
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2 text-sm">鐗规畩鎯呭喌锛氭姇褰卞埌y杞达紙胃=90掳锛?/div>
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    v = [0, 1]岬€<br/>
                    Y = X鈧傦紙鑺辫惣瀹藉害锛?
                  </div>
                  <div className="bg-white rounded p-2">
                    E(Y) = {mu2.toFixed(4)} cm<br/>
                    var(Y) = {sigma22.toFixed(4)} cm虏
                  </div>
                </div>
              </div>
            </div>

            {/* Confidence Intervals */}
            <div className="bg-amber-50 rounded-lg p-4">
              <div className="font-bold text-amber-700 mb-2 text-sm">缃俊鍖洪棿锛堥┈姘忚窛绂绘姇褰憋級</div>
              <div className="text-xs text-amber-600 space-y-2">
                <p>
                  灏嗘き鍦嗭紙椹皬璺濈d=1,2,3锛夋姇褰卞埌鎶曞奖杞翠笂锛屽緱鍒扮殑绾挎鍒嗗埆浠ｈ〃锛?
                </p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">卤1蟽</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - stdY).toFixed(2)}, {(muY + stdY).toFixed(2)}]
                    </div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">卤2蟽</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - 2*stdY).toFixed(2)}, {(muY + 2*stdY).toFixed(2)}]
                    </div>
                  </div>
                  <div className="bg-white rounded p-2 text-center">
                    <div className="font-bold text-amber-700">卤3蟽</div>
                    <div className="font-mono text-[10px]">
                      [{(muY - 3*stdY).toFixed(2)}, {(muY + 3*stdY).toFixed(2)}]
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded p-2 mt-2 text-[10px]">
                  杩欑粷涓嶆槸鍑犱綍涓婄殑宸у悎锛佹き鍦嗙殑椹皬璺濈鎶曞奖瀵瑰簲鎶曞奖鍚庣殑鏍囧噯宸€嶆暟銆?
                </div>
              </div>
            </div>

            {/* Angle Analysis */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">涓嶅悓瑙掑害鍒嗘瀽</div>
              <div className="text-xs text-indigo-600">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>0掳 (鍥?)锛?/strong>鎶曞奖鍒皒杞?br/>
                    鑺辫惣闀垮害锛屾柟宸渶澶?
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>90掳 (鍥?)锛?/strong>鎶曞奖鍒皔杞?br/>
                    鑺辫惣瀹藉害锛屾柟宸緝灏?
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>5掳 (鍥?)锛?/strong>鐣ュ井鍊炬枩<br/>
                    鎺ヨ繎x杞存柟鍚?
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>45掳 (鍥?)锛?/strong>瀵硅鏂瑰悜<br/>
                    X鈧佸拰X鈧傜瓑鏉冮噸
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>75掳 (鍥?)锛?/strong>鎺ヨ繎y杞?br/>
                    鏇村亸鍚戣姳钀煎搴?
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>-5掳 (鍥?)锛?/strong>椤烘椂閽堝€炬枩<br/>
                    璐熻搴︾ず渚?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鎶曞奖鍚戦噺v</strong> 鈥?v = [cos(胃), sin(胃)]锛屽崟浣嶅悜閲忓畾涔夋姇褰辨柟鍚?/li>
          <li><strong>鎶曞奖鏁版嵁y</strong> 鈥?y = Xv锛屽皢2D鏁版嵁鎶曞奖鍒?D鐩寸嚎涓?/li>
          <li><strong>鎶曞奖鏈熸湜</strong> 鈥?E(y) = v岬€渭锛岃川蹇冪殑鏍囬噺鎶曞奖</li>
          <li><strong>鎶曞奖鏂瑰樊</strong> 鈥?var(y) = v岬€危v锛屼簩娆″瀷褰㈠紡</li>
          <li><strong>妞渾鎶曞奖</strong> 鈥?椹皬璺濈d鐨勬き鍦嗘姇褰变负渭_Y 卤 d路蟽_Y绾挎</li>
          <li><strong>瑙掑害褰卞搷</strong> 鈥?涓嶅悓鎶曞奖鏂瑰悜瀵艰嚧涓嶅悓鐨勬柟宸紝鍙嶆槧鏁版嵁鍦ㄨ鏂瑰悜鐨勫垎鏁ｇ▼搴?/li>
        </ul>
      </div>
    </div>
  );
}
