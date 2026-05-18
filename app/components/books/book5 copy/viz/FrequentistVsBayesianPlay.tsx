'use client';
import { useState } from 'react';

export default function FrequentistVsBayesianPlay() {
  const [activeTab, setActiveTab] = useState<'frequentist' | 'bayesian'>('frequentist');

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 缁熻鎺ㄦ柇锛氫袱澶у娲惧姣?
        </h3>
        <p className="text-sm text-slate-500">Frequentist vs Bayesian Inference</p>
      </div>

      {/* Tab Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveTab('frequentist')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'frequentist'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          馃數 棰戠巼瀛︽淳
          <div className="text-xs mt-1 opacity-90">Frequentist</div>
        </button>
        <button
          onClick={() => setActiveTab('bayesian')}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'bayesian'
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          馃煟 璐濆彾鏂娲?
          <div className="text-xs mt-1 opacity-90">Bayesian</div>
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        {activeTab === 'frequentist' && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="text-xl font-bold text-blue-700">棰戠巼瀛︽淳鎺ㄦ柇</h4>
              <p className="text-sm text-blue-600 mt-1">Frequentist Inference</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">鏍稿績瑙傜偣</div>
              <div className="text-sm text-blue-700 space-y-1">
                鈥?<strong>鍙傛暟鍥哄畾浣嗕笉鍙煡</strong> 鈥?鐪熷疄鍙傛暟鏄‘瀹氱殑甯告暟<br/>
                鈥?<strong>姒傜巼鏄鐜?/strong> 鈥?浜嬩欢姒傜巼鏄ぇ閲忛噸澶嶈瘯楠屼腑棰戠巼鐨勬瀬闄愬€?br/>
                鈥?<strong>"涓婂笣瑙嗚"</strong> 鈥?鐪熷疄鍙傛暟灏卞儚涓婂笣鑳界湅鍒扮殑鏈川
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">鍏抽敭鐗圭偣</div>
              <div className="text-sm text-blue-700 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>1. 鍙噸澶嶆€?/strong><br/>
                  寮鸿皟浜嬩欢鐨勫彲閲嶅鎬у拰鐙珛鎬?
                </div>
                <div className="bg-white rounded p-2">
                  <strong>2. 浠呯敤鏍锋湰鏁版嵁</strong><br/>
                  涓嶈€冭檻鍏堥獙姒傜巼锛屽彧鍩轰簬瑙傛祴鏁版嵁
                </div>
                <div className="bg-white rounded p-2">
                  <strong>3. 鍑忓皬鎶芥牱璇樊</strong><br/>
                  閫氳繃澧炲姞鏍锋湰閲忔彁楂樹及璁＄簿搴?
                </div>
              </div>
            </div>

            <div className="bg-blue-100 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">涓昏宸ュ叿</div>
              <div className="grid md:grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">鐐逛及璁?/strong><br/>
                  鏈€澶т技鐒朵及璁?MLE
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">鍖洪棿浼拌</strong><br/>
                  缃俊鍖洪棿 CI
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">鍋囪妫€楠?/strong><br/>
                  鏄捐憲鎬ф楠屻€乸鍊?
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-blue-700">缁撹绫诲瀷</strong><br/>
                  "鐪熸垨鍋?銆佸尯闂磋鐩?
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4">
              <div className="font-bold text-blue-800 mb-2">馃搻 鏁板琛ㄨ揪</div>
              <div className="text-sm text-blue-700 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  胃 = 鍥哄畾甯告暟锛堜笉鍙煡锛?
                </div>
                <div className="bg-white rounded p-3 font-mono text-center">
                  P(浜嬩欢) = lim<sub>n鈫掆垶</sub> (棰戞暟/n)
                </div>
                <div className="bg-white rounded p-3 text-center text-xs">
                  鏍锋湰鏁版嵁鏉ヨ嚜鍙傛暟胃浜х敓鐨勫垎甯?
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-500">
              <div className="text-xs text-blue-700">
                <strong>姣斿柣锛?/strong>鐪熷疄鍙傛暟灏卞儚涓€涓?strong>闅愯棌鐨勫疂绠?/strong>锛?br/>
                鎴戜滑鏃犳硶鐩存帴鎵撳紑鐪嬶紝鍙兘閫氳繃<strong>鍙嶅璇曢獙</strong>鏉ョ寽娴嬮噷闈㈡槸浠€涔堛€?
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bayesian' && (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="text-xl font-bold text-purple-700">璐濆彾鏂娲炬帹鏂?/h4>
              <p className="text-sm text-purple-600 mt-1">Bayesian Inference</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">鏍稿績瑙傜偣</div>
              <div className="text-sm text-purple-700 space-y-1">
                鈥?<strong>鍙傛暟涔熸槸闅忔満鍙橀噺</strong> 鈥?鍙傛暟鏈韩鏈嶄粠姒傜巼鍒嗗竷<br/>
                鈥?<strong>姒傜巼鏄俊蹇?/strong> 鈥?琛ㄨ揪瀵逛笉纭畾鎬х殑涓昏鍒ゆ柇<br/>
                鈥?<strong>鎵€鏈夊弬鏁伴兘鍙兘</strong> 鈥?鍙槸姒傜巼鏈夊ぇ鏈夊皬
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">鍏抽敭鐗圭偣</div>
              <div className="text-sm text-purple-700 space-y-2">
                <div className="bg-white rounded p-2">
                  <strong>1. 缁撳悎鍏堥獙鐭ヨ瘑</strong><br/>
                  鏁村悎杩囧幓鐨勭粡楠屽拰褰撳墠鏁版嵁
                </div>
                <div className="bg-white rounded p-2">
                  <strong>2. 鍙傛暟鏈夊垎甯?/strong><br/>
                  鍏堥獙鍒嗗竷 鈫?鍚庨獙鍒嗗竷
                </div>
                <div className="bg-white rounded p-2">
                  <strong>3. 璐濆彾鏂畾鐞?/strong><br/>
                  P(胃|鏁版嵁) 鈭?P(鏁版嵁|胃) 脳 P(胃)
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">涓昏宸ュ叿</div>
              <div className="grid md:grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">鍏堥獙鍒嗗竷</strong><br/>
                  Prior Distribution
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">鍚庨獙鍒嗗竷</strong><br/>
                  Posterior Distribution
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">MAP浼拌</strong><br/>
                  鏈€澶у悗楠屾鐜囦及璁?
                </div>
                <div className="bg-white rounded p-2">
                  <strong className="text-purple-700">MCMC</strong><br/>
                  钂欑壒鍗℃礇妯℃嫙
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4">
              <div className="font-bold text-purple-800 mb-2">馃搻 鏁板琛ㄨ揪</div>
              <div className="text-sm text-purple-700 space-y-2">
                <div className="bg-white rounded p-3 font-mono text-center">
                  胃 ~ 鏌愮姒傜巼鍒嗗竷
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-xs">
                  鍚庨獙 = (浼肩劧 脳 鍏堥獙) / 璇佹嵁
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-xs">
                  P(胃|X) = P(X|胃)P(胃) / P(X)
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3 border-l-4 border-purple-500">
              <div className="text-xs text-purple-700">
                <strong>姣斿柣锛?/strong>鐪熷疄鍙傛暟灏卞儚涓€涓?strong>姒傜巼浜?/strong>锛?br/>
                鎴戜滑鏍规嵁<strong>鍏堥獙鐭ヨ瘑鍜屾柊璇佹嵁</strong>涓嶆柇鏇存柊瀵瑰畠鐨勮鐭ャ€?
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Comparison Table */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-sm">
        <h4 className="text-lg font-bold text-slate-700 mb-4 text-center">鈿栵笍 涓ゅぇ瀛︽淳瀵规瘮</h4>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-4 py-2 text-left font-semibold text-slate-700">瀵规瘮缁村害</th>
                <th className="px-4 py-2 text-left font-semibold text-blue-700">棰戠巼瀛︽淳</th>
                <th className="px-4 py-2 text-left font-semibold text-purple-700">璐濆彾鏂娲?/th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">鍙傛暟鎬ц川</td>
                <td className="px-4 py-3 text-blue-700">鍥哄畾浣嗕笉鍙煡鐨勫父鏁?/td>
                <td className="px-4 py-3 text-purple-700">闅忔満鍙橀噺锛屾湁鍒嗗竷</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">姒傜巼鍚箟</td>
                <td className="px-4 py-3 text-blue-700">棰戠巼鐨勬瀬闄?/td>
                <td className="px-4 py-3 text-purple-700">淇″康绋嬪害</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">淇℃伅鏉ユ簮</td>
                <td className="px-4 py-3 text-blue-700">浠呮牱鏈暟鎹?/td>
                <td className="px-4 py-3 text-purple-700">鍏堥獙鐭ヨ瘑+鏍锋湰鏁版嵁</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">涓昏鏂规硶</td>
                <td className="px-4 py-3 text-blue-700">MLE銆佺疆淇″尯闂淬€佸亣璁炬楠?/td>
                <td className="px-4 py-3 text-purple-700">鍏堥獙銆佸悗楠屻€丮AP銆丮CMC</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">缁撹褰㈠紡</td>
                <td className="px-4 py-3 text-blue-700">"鐪熸垨鍋?銆佸尯闂磋鐩?/td>
                <td className="px-4 py-3 text-purple-700">鍚庨獙姒傜巼鍒嗗竷</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">涓昏鎬?/td>
                <td className="px-4 py-3 text-blue-700">瀹㈣锛屼笉鑰冭檻鍏堥獙</td>
                <td className="px-4 py-3 text-purple-700">鏁村悎涓昏鍏堥獙</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">鏍锋湰閲忓ぇ鏃?/td>
                <td className="px-4 py-3 text-green-600 font-medium" colSpan={2}>
                  娈婇€斿悓褰掞紒缁撴灉瓒嬩簬涓€鑷?
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="font-bold text-blue-800 mb-2 text-sm">馃挕 棰戠巼娲句紭鍔?/div>
          <div className="text-xs text-blue-700 space-y-1">
            鈥?瀹㈣鎬у己锛屾棤涓昏鍏堥獙<br/>
            鈥?鏂规硶鎴愮啛锛屽簲鐢ㄥ箍娉?br/>
            鈥?鍙噸澶嶆€ч獙璇?br/>
            鈥?鏄撲簬鐞嗚В鍜屽疄鏂?
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="font-bold text-purple-800 mb-2 text-sm">馃挕 璐濆彾鏂紭鍔?/div>
          <div className="text-xs text-purple-700 space-y-1">
            鈥?鏁村悎澶氭簮淇℃伅<br/>
            鈥?灏忔牱鏈篃鑳芥帹鏂?br/>
            鈥?涓嶇‘瀹氭€ч噺鍖栧畬鏁?br/>
            鈥?鏈哄櫒瀛︿範搴旂敤骞挎硾
          </div>
        </div>
      </div>

      {/* Book's Perspective */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-l-4 border-amber-400">
        <div className="flex items-start gap-3">
          <span className="text-2xl">馃摎</span>
          <div>
            <div className="font-bold text-amber-800 mb-2">鏈功瑙傜偣</div>
            <div className="text-sm text-amber-700">
              鍜屽父瑙佺殑姒傜巼缁熻鏁欐潗涓嶅悓锛屾湰涔?strong>"鍘?璐濆彾鏂娲撅紝"钖?棰戠巼瀛︽淳</strong>銆?br/>
              鈥?鏈珷鍜屼笅涓€绔犵畝瑕佷粙缁嶉鐜囧娲惧伐鍏?br/>
              鈥?涓嬩竴涓澘鍧楃敤<strong>浜旂珷鍐呭</strong>涓撻棬浠嬬粛璐濆彾鏂娲?br/>
              鈥?鏈哄櫒瀛︿範涓礉鍙舵柉缁熻搴旂敤瓒婃潵瓒婂箍娉?br/>
              鈥?璐濆彾鏂兘鏁村悎涓昏銆佸瑙備俊鎭紝杩欐槸棰戠巼娲惧仛涓嶅埌鐨?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
