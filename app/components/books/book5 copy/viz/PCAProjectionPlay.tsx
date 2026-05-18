'use client';
import { useState } from 'react';

export default function PCAProjectionPlay() {
  const [angle, setAngle] = useState(30);
  
  // Iris data statistics (centered)
  const mu1 = 0; // centered
  const mu2 = 0; // centered
  const sigma11 = 0.6856;
  const sigma22 = 0.1899;
  const sigma12 = -0.0424;
  
  // Eigenvalues and optimal angle
  const lambda1 = 0.6939;
  const lambda2 = 0.1817;
  const optimalAngle = -4.85;
  
  // Convert angle to radians
  const theta = (angle * Math.PI) / 180;
  
  // Rotation matrix V
  const v11 = Math.cos(theta);
  const v12 = -Math.sin(theta);
  const v21 = Math.sin(theta);
  const v22 = Math.cos(theta);
  
  // Transformed covariance: V^T * Sigma * V
  const sigma11_new = v11*v11*sigma11 + v21*v21*sigma22 + 2*v11*v21*sigma12;
  const sigma22_new = v12*v12*sigma11 + v22*v22*sigma22 + 2*v12*v22*sigma12;
  const sigma12_new = v11*v12*sigma11 + v21*v22*sigma22 + (v11*v22 + v12*v21)*sigma12;
  
  // Check if close to PCA angle
  const isPCA = Math.abs(angle - optimalAngle) < 1;
  
  // Predefined angles from figures
  const presetAngles = [
    { angle: 30, name: '30掳', fig: '鍥?6-17' },
    { angle: 45, name: '45掳', fig: '鍥?8-19' },
    { angle: -30, name: '-30掳', fig: '鍥?0-21' },
    { angle: optimalAngle, name: 'PCA', fig: '鍥?2-23' },
  ];

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攧 PCA涓绘垚鍒嗗垎鏋愶細鏁版嵁鏃嬭浆鍙鍖?
        </h3>
        <p className="text-sm text-slate-500">Principal Component Analysis: Data Rotation Visualization</p>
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
                  step="0.5"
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
                      Math.abs(angle - preset.angle) < 0.5
                        ? preset.name === 'PCA'
                          ? 'bg-red-500 text-white font-semibold'
                          : 'bg-green-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-2">
                {presetAngles.find(p => Math.abs(angle - p.angle) < 0.5)?.fig || '鑷畾涔夎搴?}
              </div>
            </div>
          </div>

          {isPCA && (
            <div className="bg-red-100 rounded-lg p-4 border-2 border-red-400">
              <div className="text-xs text-red-700 space-y-2">
                <div className="font-bold">猸?PCA鏈€浼樿搴︼紒</div>
                <div className="bg-white rounded p-2">
                  杩欐槸涓绘垚鍒嗘柟鍚戯紒<br/>
                  鍗忔柟宸煩闃靛瑙掑寲<br/>
                  var(Y鈧?鏈€澶?br/>
                  var(Y鈧?鏈€灏?br/>
                  cov(Y鈧?Y鈧? 鈮?0
                </div>
              </div>
            </div>
          )}

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>鏁版嵁鐘舵€侊細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                {angle > 0 ? '姝ｄ氦绯婚€嗘椂閽? : angle < 0 ? '姝ｄ氦绯婚『鏃堕拡' : '姝ｄ氦绯?}鏃嬭浆{Math.abs(angle).toFixed(1)}掳<br/>
                {angle > 0 ? '鏁版嵁椤烘椂閽? : angle < 0 ? '鏁版嵁閫嗘椂閽? : '鏁版嵁'}鏃嬭浆{Math.abs(angle).toFixed(1)}掳
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Rotation Matrix */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                姝ｄ氦鏃嬭浆鐭╅樀V
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4">
                  <div className="font-bold text-cyan-700 mb-2 text-sm">鏃嬭浆鐭╅樀</div>
                  <div className="text-xs text-cyan-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      V = [[cos(胃), -sin(胃)],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[sin(胃), cos(胃)]]<br/>
                      <br/>
                      V = [[{v11.toFixed(3)}, {v12.toFixed(3)}],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{v21.toFixed(3)}, {v22.toFixed(3)}]]
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm">鏁版嵁鍙樻崲</div>
                  <div className="text-xs text-blue-600 space-y-2">
                    <div className="bg-white rounded p-3 font-mono text-xs">
                      Y = X_c 路 V<br/>
                      <br/>
                      (鏃嬭浆涓績鍖栨暟鎹?
                    </div>
                    <div className="bg-blue-100 rounded p-2 text-[10px]">
                      鍦ㄦ柊鍧愭爣绯籚涓瀵熸暟鎹?
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transformed Covariance */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
              <div className="font-bold text-purple-700 mb-3 text-sm">鏃嬭浆鍚庣殑鍗忔柟宸煩闃滴new</div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 text-xs mb-1">蟽鈧佲倎_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma11_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    var(Y鈧?
                  </div>
                </div>

                <div className={`rounded p-3 ${
                  Math.abs(sigma12_new) < 0.01 ? 'bg-red-100' : 'bg-white'
                }`}>
                  <div className="font-bold text-purple-600 text-xs mb-1">蟽鈧佲倐_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma12_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    cov(Y鈧?Y鈧?
                    {Math.abs(sigma12_new) < 0.01 && <span className="text-red-700 font-bold"> 鈮?0!</span>}
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 text-xs mb-1">蟽鈧傗倐_new</div>
                  <div className="font-mono text-center text-lg">
                    {sigma22_new.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-center text-slate-500 mt-1">
                    var(Y鈧?
                  </div>
                </div>
              </div>

              <div className="mt-3 bg-white rounded p-3">
                <div className="text-xs text-purple-600">
                  <strong>鍗忔柟宸煩闃碉細</strong>
                  <div className="font-mono text-xs mt-1">
                    危_new = V岬€危V = [[{sigma11_new.toFixed(4)}, {sigma12_new.toFixed(4)}],<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[{sigma12_new.toFixed(4)}, {sigma22_new.toFixed(4)}]]
                  </div>
                </div>
              </div>
            </div>

            {/* Variance Analysis */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2 text-sm">鏂瑰樊鍒嗗竷</div>
                <div className="text-xs text-green-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>Y鈧佹柟鍚戞柟宸細</strong><br/>
                    <span className="font-mono">{sigma11_new.toFixed(4)}</span>
                    {sigma11_new > sigma22_new && <span className="text-green-700"> (杈冨ぇ)</span>}
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>Y鈧傛柟鍚戞柟宸細</strong><br/>
                    <span className="font-mono">{sigma22_new.toFixed(4)}</span>
                    {sigma22_new < sigma11_new && <span className="text-green-700"> (杈冨皬)</span>}
                  </div>
                  <div className="bg-green-100 rounded p-2">
                    <strong>鏂瑰樊鍜岋細</strong><br/>
                    <span className="font-mono">{(sigma11_new + sigma22_new).toFixed(4)}</span><br/>
                    <span className="text-[10px]">(鎭掔瓑浜?.8756)</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <div className="font-bold text-amber-700 mb-2 text-sm">妞渾鐘舵€?/div>
                <div className="text-xs text-amber-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>妞渾鏃嬭浆锛?/strong><br/>
                    {angle > 0 ? '椤烘椂閽? : angle < 0 ? '閫嗘椂閽? : '鏈棆杞?}{Math.abs(angle).toFixed(1)}掳
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>涓昏酱鏂瑰悜锛?/strong><br/>
                    {isPCA ? '瀵归綈鍧愭爣杞达紒' : '鍊炬枩鐘舵€?}
                  </div>
                  <div className="bg-amber-100 rounded p-2">
                    {isPCA ? (
                      <>
                        <strong>鉁?鏈€浼樼姸鎬侊紒</strong><br/>
                        妞渾涓昏酱骞宠浜庡潗鏍囪酱
                      </>
                    ) : (
                      <>
                        <strong>闈炴渶浼樼姸鎬?/strong><br/>
                        缁х画鏃嬭浆瀵绘壘鏈€浼樿搴?
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Figure References */}
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">馃搳 鍥?6-23鍙傝€?/div>
              <div className="text-xs text-indigo-600">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white rounded p-2">
                    <strong>鍥?6-17 (30掳)锛?/strong><br/>
                    姝ｄ氦绯婚€嗘椂閽?0掳<br/>
                    鏁版嵁椤烘椂閽堟棆杞?0掳
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>鍥?8-19 (45掳)锛?/strong><br/>
                    姝ｄ氦绯婚€嗘椂閽?5掳<br/>
                    鏁版嵁椤烘椂閽堟棆杞?5掳
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>鍥?0-21 (-30掳)锛?/strong><br/>
                    姝ｄ氦绯婚€嗘椂閽?30掳<br/>
                    鏁版嵁椤烘椂閽堟棆杞?30掳
                  </div>
                  <div className="bg-red-100 rounded p-2 border border-red-400">
                    <strong>鍥?2-23 (-4.85掳)锛?/strong><br/>
                    <span className="text-red-700 font-bold">PCA鏈€浼樿搴︼紒</span><br/>
                    绗竴銆佺浜屼富鎴愬垎鏂瑰悜
                  </div>
                </div>
              </div>
            </div>

            {/* PCA Properties */}
            {isPCA && (
              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                <div className="font-bold text-red-700 mb-2 text-sm">馃幆 PCA鐗规€э紙鏈€浼樿搴︽椂锛?/div>
                <div className="text-xs text-red-600 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white rounded p-2">
                      <strong>鉁?瀵硅鍖栵細</strong><br/>
                      危_new 鈮?[[位鈧? 0], [0, 位鈧俔]
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>鉁?鍘荤浉鍏筹細</strong><br/>
                      cov(Y鈧? Y鈧? 鈮?0
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>鉁?鏂瑰樊鏈€澶э細</strong><br/>
                      var(Y鈧? = {lambda1.toFixed(4)}
                    </div>
                    <div className="bg-white rounded p-2">
                      <strong>鉁?鏂瑰樊鏈€灏忥細</strong><br/>
                      var(Y鈧? = {lambda2.toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-white rounded p-3 mt-2">
                    <strong>涓绘垚鍒嗘柟鍚戯細</strong><br/>
                    v鈧?= 绗竴涓绘垚鍒嗭紙淇濈暀鏈€澶ф柟宸級<br/>
                    v鈧?= 绗簩涓绘垚鍒嗭紙淇濈暀娆″ぇ鏂瑰樊锛?
                  </div>
                </div>
              </div>
            )}

            {/* Interpretation */}
            <div className="bg-slate-100 rounded-lg p-4">
              <div className="font-bold text-slate-700 mb-2 text-sm">馃挕 鐞嗚В瑕佺偣</div>
              <div className="text-xs text-slate-600 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>鏁版嵁涓績鍖栵細</strong> X_c = X - E(X)锛岀Щ闄ゅ潎鍊?
                </div>
                <div className="bg-white rounded p-2">
                  <strong>鍧愭爣鏃嬭浆锛?/strong> 鍦ㄤ笉鍚岃搴︾殑姝ｄ氦绯讳腑瑙傚療鏁版嵁
                </div>
                <div className="bg-white rounded p-2">
                  <strong>瀵绘壘鏈€浼橈細</strong> 浣縱ar(Y鈧?鏈€澶с€乧ov(Y鈧?Y鈧?=0鐨勮搴?
                </div>
                <div className="bg-white rounded p-2">
                  <strong>PCA鏈川锛?/strong> 鎵惧埌鏁版嵁鍙樺寲鏈€澶х殑鏂瑰悜锛堜富鎴愬垎锛?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>鏃嬭浆涓嶅彉閲?/strong> 鈥?var(Y鈧? + var(Y鈧? = 0.8756锛屾棤璁哄浣曟棆杞?/li>
          <li><strong>鏈€浼樿搴?/strong> 鈥?胃 鈮?-4.85掳鏃讹紝鍗忔柟宸煩闃靛瑙掑寲</li>
          <li><strong>涓绘垚鍒嗘柟鍚?/strong> 鈥?v鈧佸拰v鈧傛槸鍗忔柟宸煩闃电殑鐗瑰緛鍚戦噺</li>
          <li><strong>鏂瑰樊鏋佸€?/strong> 鈥?鏈€浼樿搴︽椂var(Y鈧?鏈€澶э紝var(Y鈧?鏈€灏?/li>
          <li><strong>鍘荤浉鍏冲寲</strong> 鈥?cov(Y鈧?Y鈧?鍦ㄦ渶浼樿搴︽椂涓?</li>
          <li><strong>鎹釜瑙嗚</strong> 鈥?PCA鏈川鏄湪鏈€浼樺潗鏍囩郴涓瀵熸暟鎹?/li>
        </ul>
      </div>
    </div>
  );
}
