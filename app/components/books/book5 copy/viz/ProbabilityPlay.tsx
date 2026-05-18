'use client';
import React, { useState, useMemo } from 'react';

export default function ProbabilityPlay() {
  const [selectedConcept, setSelectedConcept] = useState<'classical' | 'conditional' | 'bayes' | 'independence'>('classical');

  // Classical probability example - dice
  const diceOutcomes = 6;
  const [targetSum, setTargetSum] = useState(7);

  const diceProbability = useMemo(() => {
    let count = 0;
    for (let d1 = 1; d1 <= 6; d1++) {
      for (let d2 = 1; d2 <= 6; d2++) {
        if (d1 + d2 === targetSum) count++;
      }
    }
    return count / 36;
  }, [targetSum]);

  // Conditional probability example
  const [hasDisease, setHasDisease] = useState(0.01); // P(D)
  const [testSensitivity, setTestSensitivity] = useState(0.95); // P(+|D)
  const [testSpecificity, setTestSpecificity] = useState(0.90); // P(-|卢D)

  const conditionalProbs = useMemo(() => {
    const pD = hasDisease;
    const pNotD = 1 - hasDisease;
    const pPosGivenD = testSensitivity;
    const pPosGivenNotD = 1 - testSpecificity;
    
    // P(+) = P(+|D)P(D) + P(+|卢D)P(卢D)
    const pPos = pPosGivenD * pD + pPosGivenNotD * pNotD;
    
    // P(D|+) = P(+|D)P(D) / P(+) - Bayes theorem
    const pDGivenPos = (pPosGivenD * pD) / pPos;
    
    return {
      pPos,
      pDGivenPos,
      pPosGivenD,
      pPosGivenNotD
    };
  }, [hasDisease, testSensitivity, testSpecificity]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃幉 姒傜巼鏍稿績姒傚康
        </h3>
        <p className="text-sm text-slate-600">
          浜や簰寮忔帰绱㈡鐜囩殑鍩烘湰瀹氱悊
        </p>
      </div>

      {/* 姒傚康閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {[
          { key: 'classical', label: '鍙ゅ吀姒傜巼', icon: '馃幉' },
          { key: 'conditional', label: '鏉′欢姒傜巼', icon: '馃攢' },
          { key: 'bayes', label: '璐濆彾鏂畾鐞?, icon: '馃幆' },
          { key: 'independence', label: '鐙珛鎬?, icon: '鈿? }
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setSelectedConcept(key as any)}
            className={`py-3 px-3 rounded-lg text-sm font-medium transition-all ${
              selectedConcept === key
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="text-lg mb-1">{icon}</div>
            <div>{label}</div>
          </button>
        ))}
      </div>

      {/* 鍙ゅ吀姒傜巼 */}
      {selectedConcept === 'classical' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <h4 className="font-bold text-blue-800 mb-3">馃幉 鍙ゅ吀姒傜巼妯″瀷</h4>
            <p className="text-sm text-slate-700 mb-4">
              鏍锋湰绌洪棿鐢?n 涓瓑鍙兘浜嬩欢鏋勬垚锛屼簨浠?A 鐨勬鐜囷細
            </p>
            <div className="bg-white rounded-lg p-4 font-mono text-center text-lg mb-4">
              P(A) = n<sub>A</sub> / n
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-bold text-slate-800 mb-3">渚嬶細鎶曟幏涓や釜楠板瓙锛屽拰涓哄灏戯紵</h5>
              <div className="mb-4">
                <label className="text-sm font-medium text-slate-700 block mb-2">
                  鐩爣鍜屽€? {targetSum}
                </label>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={targetSum}
                  onChange={(e) => setTargetSum(parseInt(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded"
                />
              </div>

              <div className="grid grid-cols-6 gap-1 mb-4">
                {Array.from({ length: 6 }, (_, i) => i + 1).map(d1 => (
                  <div key={d1} className="col-span-1">
                    {Array.from({ length: 6 }, (_, j) => j + 1).map(d2 => (
                      <div
                        key={`${d1}-${d2}`}
                        className={`text-xs p-1 text-center border ${
                          d1 + d2 === targetSum 
                            ? 'bg-green-500 text-white font-bold' 
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {d1 + d2}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                <div className="font-bold text-green-800 mb-2">缁撴灉锛?/div>
                <p className="text-sm text-slate-700">
                  鈥?鏍锋湰绌洪棿澶у皬 n = 36锛堟墍鏈夊彲鑳界粨鏋滐級
                </p>
                <p className="text-sm text-slate-700">
                  鈥?婊¤冻鏉′欢鐨勭粨鏋滄暟 n<sub>A</sub> = {Math.round(diceProbability * 36)}
                </p>
                <p className="text-sm text-slate-700 font-bold mt-2">
                  鈥?P(鍜?{targetSum}) = {diceProbability.toFixed(4)} 鈮?{(diceProbability * 100).toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 鏉′欢姒傜巼 */}
      {selectedConcept === 'conditional' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
            <h4 className="font-bold text-purple-800 mb-3">馃攢 鏉′欢姒傜巼</h4>
            <p className="text-sm text-slate-700 mb-4">
              浜嬩欢 B 鍙戠敓鐨勬潯浠朵笅锛屼簨浠?A 鍙戠敓鐨勬鐜囷細
            </p>
            <div className="bg-white rounded-lg p-4 font-mono text-center text-lg mb-4">
              P(A|B) = P(A,B) / P(B)
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-bold text-slate-800 mb-3">瀹氫箟</h5>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>鈥?<strong>P(A,B)</strong>: 鑱斿悎姒傜巼</li>
                  <li>鈥?<strong>P(B)</strong>: 杈圭紭姒傜巼</li>
                  <li>鈥?<strong>P(A|B)</strong>: 鏉′欢姒傜巼</li>
                  <li className="text-blue-600 font-medium">鈥?鍓嶆彁锛歅(B) > 0</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h5 className="font-bold text-slate-800 mb-3">瀵圭О鎬?/h5>
                <div className="space-y-2 text-sm">
                  <div className="bg-slate-50 p-2 rounded font-mono text-xs">
                    P(A|B) = P(A,B) / P(B)
                  </div>
                  <div className="bg-slate-50 p-2 rounded font-mono text-xs">
                    P(B|A) = P(A,B) / P(A)
                  </div>
                  <p className="text-slate-600">
                    涓や釜鍏紡鍏卞悓瀵煎嚭<strong className="text-purple-600">璐濆彾鏂畾鐞?/strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 璐濆彾鏂畾鐞?*/}
      {selectedConcept === 'bayes' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6">
            <h4 className="font-bold text-green-800 mb-3">馃幆 璐濆彾鏂畾鐞?/h4>
            <div className="bg-white rounded-lg p-4 font-mono text-center mb-4">
              <div className="text-lg mb-2">P(A|B) = P(B|A) 脳 P(A) / P(B)</div>
              <div className="text-sm text-slate-600">鍚庨獙姒傜巼 = 浼肩劧 脳 鍏堥獙 / 璇佹嵁</div>
            </div>

            <div className="bg-white rounded-xl p-4 mb-4">
              <h5 className="font-bold text-slate-800 mb-3">渚嬶細鍖诲妫€娴?/h5>
              
              <div className="grid md:grid-cols-3 gap-3 mb-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <label className="text-xs font-medium text-blue-700 block mb-2">
                    鎮ｇ梾鐜?P(D): {(hasDisease * 100).toFixed(1)}%
                  </label>
                  <input
                    type="range"
                    min="0.001"
                    max="0.1"
                    step="0.001"
                    value={hasDisease}
                    onChange={(e) => setHasDisease(parseFloat(e.target.value))}
                    className="w-full h-1 bg-blue-200 rounded"
                  />
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                  <label className="text-xs font-medium text-green-700 block mb-2">
                    鐏垫晱搴?P(+|D): {(testSensitivity * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="1"
                    step="0.01"
                    value={testSensitivity}
                    onChange={(e) => setTestSensitivity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-green-200 rounded"
                  />
                </div>

                <div className="bg-purple-50 rounded-lg p-3">
                  <label className="text-xs font-medium text-purple-700 block mb-2">
                    鐗瑰紓搴?P(-|卢D): {(testSpecificity * 100).toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="1"
                    step="0.01"
                    value={testSpecificity}
                    onChange={(e) => setTestSpecificity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-purple-200 rounded"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
                  <div className="font-bold text-orange-800 mb-2">妫€娴嬮槼鎬х巼</div>
                  <div className="text-2xl font-bold text-orange-700">
                    {(conditionalProbs.pPos * 100).toFixed(2)}%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    P(+) = P(+|D)P(D) + P(+|卢D)P(卢D)
                  </div>
                </div>

                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                  <div className="font-bold text-red-800 mb-2">闃虫€ф椂鐪熸偅鐥?/div>
                  <div className="text-2xl font-bold text-red-700">
                    {(conditionalProbs.pDGivenPos * 100).toFixed(2)}%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    P(D|+) = P(+|D)P(D) / P(+)
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg">
                <p className="text-sm text-slate-700">
                  <strong className="text-yellow-700">馃挕 鍏抽敭娲炲療</strong>锛?
                  鍗充娇妫€娴嬪緢鍑嗙‘锛屽鏋滅柧鐥呮偅鐥呯巼寰堜綆锛屾娴嬮槼鎬ф椂鐪熸鎮ｇ梾鐨勬鐜囧彲鑳戒粛鐒朵笉楂橈紒
                  杩欏氨鏄?strong>鍩虹鐜囪艾璇?/strong>鐨勫吀鍨嬩緥瀛愩€?
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 鐙珛鎬?*/}
      {selectedConcept === 'independence' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6">
            <h4 className="font-bold text-orange-800 mb-3">鈿?浜嬩欢鐙珛鎬?/h4>
            <p className="text-sm text-slate-700 mb-4">
              濡傛灉浜嬩欢 A 鍜屼簨浠?B 鐙珛锛屽垯婊¤冻锛?
            </p>

            <div className="grid md:grid-cols-3 gap-3 mb-4">
              <div className="bg-white rounded-lg p-4">
                <div className="font-mono text-center text-sm mb-2">
                  P(A|B) = P(A)
                </div>
                <p className="text-xs text-slate-600 text-center">
                  B鍙戠敓涓嶅奖鍝岮鐨勬鐜?
                </p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-mono text-center text-sm mb-2">
                  P(B|A) = P(B)
                </div>
                <p className="text-xs text-slate-600 text-center">
                  A鍙戠敓涓嶅奖鍝岯鐨勬鐜?
                </p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="font-mono text-center text-sm mb-2">
                  P(A,B) = P(A)P(B)
                </div>
                <p className="text-xs text-slate-600 text-center">
                  鑱斿悎姒傜巼绛変簬杈圭紭姒傜巼涔嬬Н
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h5 className="font-bold text-slate-800 mb-3">渚嬪瓙瀵规瘮</h5>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4">
                  <div className="font-bold text-green-800 mb-2">鉁?鐙珛浜嬩欢</div>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>鈥?涓ゆ鎶涚‖甯佺殑缁撴灉</li>
                    <li>鈥?涓や釜楠板瓙鐨勭偣鏁?/li>
                    <li>鈥?涓嶅悓浜虹殑鐢熸棩</li>
                  </ul>
                  <div className="mt-3 bg-white rounded p-2 text-xs">
                    绗竴娆＄粨鏋?strong>涓嶅奖鍝?/strong>绗簩娆?
                  </div>
                </div>

                <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
                  <div className="font-bold text-red-800 mb-2">鉁?涓嶇嫭绔嬩簨浠?/div>
                  <ul className="text-sm text-slate-700 space-y-1">
                    <li>鈥?涓嶆斁鍥炴娊鏍?/li>
                    <li>鈥?涓€鍓墝涓繛缁娊鐗?/li>
                    <li>鈥?鐩稿叧鐨勫競鍦烘寚鏁?/li>
                  </ul>
                  <div className="mt-3 bg-white rounded p-2 text-xs">
                    绗竴娆＄粨鏋?strong>褰卞搷</strong>绗簩娆?
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <h5 className="font-bold text-blue-800 mb-2">鏉′欢鐙珛</h5>
              <p className="text-sm text-slate-700 mb-2">
                濡傛灉 A 鍜?B 鍦?C 鍙戠敓鏉′欢涓嬫潯浠剁嫭绔嬶細
              </p>
              <div className="bg-white rounded p-3 font-mono text-center text-sm">
                P(A,B|C) = P(A|C) 脳 P(B|C)
              </div>
              <p className="text-xs text-slate-600 mt-2">
                鍦ㄦ湸绱犺礉鍙舵柉鍒嗙被鍣ㄤ腑锛屽亣璁剧壒寰佸湪缁欏畾绫诲埆鏉′欢涓嬫潯浠剁嫭绔?
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>瀛︿範鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鐐瑰嚮椤堕儴鎸夐挳鍒囨崲涓嶅悓鐨勬鐜囨蹇?/li>
          <li>璋冩暣鍙傛暟瑙傚療姒傜巼璁＄畻缁撴灉鐨勫彉鍖?/li>
          <li>璐濆彾鏂畾鐞嗘槸鏈哄櫒瀛︿範鐨勯噸瑕佺悊璁哄熀纭€</li>
        </ul>
      </div>
    </div>
  );
}
