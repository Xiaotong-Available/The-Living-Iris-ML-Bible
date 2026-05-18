'use client';

import React, { useState } from 'react';

export default function SymmetryComparator() {
  const [showSwap, setShowSwap] = useState(false);
  const [highlightPair, setHighlightPair] = useState<number | null>(null);

  const formulaPairs = [
    {
      forward: { symbol: '纬|蠂=x', expectation: '渭_纬|蠂=x', variance: '危_纬|蠂=x' },
      reverse: { symbol: '蠂|纬=y', expectation: '渭_蠂|纬=y', variance: '危_蠂|纬=y' },
      description: '鏉′欢鍒嗗竷'
    },
    {
      forward: { part1: '危_纬蠂', part2: '危_蠂蠂鈦宦?, part3: '(x - 渭_蠂)', part4: '渭_纬' },
      reverse: { part1: '危_蠂纬', part2: '危_纬纬鈦宦?, part3: '(y - 渭_纬)', part4: '渭_蠂' },
      description: '鏉′欢鏈熸湜'
    },
    {
      forward: { part1: '危_纬纬', part2: '危_纬蠂', part3: '危_蠂蠂鈦宦?, part4: '危_蠂纬' },
      reverse: { part1: '危_蠂蠂', part2: '危_蠂纬', part3: '危_纬纬鈦宦?, part4: '危_纬蠂' },
      description: '鏉′欢鏂瑰樊'
    }
  ];

  const renderExpectationFormula = (side: 'forward' | 'reverse', isHighlighted: boolean) => {
    const data = side === 'forward' ? formulaPairs[1].forward : formulaPairs[1].reverse;
    const colors = {
      part1: side === 'forward' ? 'text-yellow-600' : 'text-yellow-600',
      part2: side === 'forward' ? 'text-blue-600' : 'text-purple-600',
      part3: side === 'forward' ? 'text-blue-600' : 'text-purple-600',
      part4: side === 'forward' ? 'text-green-600' : 'text-blue-600',
    };

    return (
      <div className={`font-mono text-sm transition-all duration-500 ${isHighlighted ? 'scale-105' : ''}`}>
        <span className={colors.part1}><strong>{data.part1}</strong></span>
        {' '}
        <span className={colors.part2}><strong>{data.part2}</strong></span>
        {' '}
        <span className={colors.part3}><strong>{data.part3}</strong></span>
        {' + '}
        <span className={colors.part4}><strong>{data.part4}</strong></span>
      </div>
    );
  };

  const renderVarianceFormula = (side: 'forward' | 'reverse', isHighlighted: boolean) => {
    const data = side === 'forward' ? formulaPairs[2].forward : formulaPairs[2].reverse;
    const colors = {
      part1: side === 'forward' ? 'text-green-600' : 'text-blue-600',
      part2: side === 'forward' ? 'text-yellow-600' : 'text-yellow-600',
      part3: side === 'forward' ? 'text-blue-600' : 'text-purple-600',
      part4: side === 'forward' ? 'text-yellow-600' : 'text-yellow-600',
    };

    return (
      <div className={`font-mono text-sm transition-all duration-500 ${isHighlighted ? 'scale-105' : ''}`}>
        <span className={colors.part1}><strong>{data.part1}</strong></span>
        {' - '}
        <span className={colors.part2}><strong>{data.part2}</strong></span>
        {' '}
        <span className={colors.part3}><strong>{data.part3}</strong></span>
        {' '}
        <span className={colors.part4}><strong>{data.part4}</strong></span>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">馃攧 瀵圭О鎬у彲瑙嗗寲鍣?/h3>
        <p className="text-sm text-purple-600">鍏紡(24)-(26) 鈫?鍏紡(27)-(29) 鐨勫畬缇庡绉?/p>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setShowSwap(!showSwap)}
          className={`px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-lg ${
            showSwap
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-105'
              : 'bg-white text-purple-700 hover:bg-purple-50'
          }`}
        >
          {showSwap ? '馃攧 姝ｅ湪浜掓崲 蠂 鈫?纬' : '鐐瑰嚮浜掓崲 蠂 鍜?纬'}
        </button>
        <button
          onClick={() => setHighlightPair(null)}
          className="px-4 py-3 rounded-lg font-medium text-sm bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
        >
          閲嶇疆楂樹寒
        </button>
      </div>

      {/* 瀵规瘮灞曠ず */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* 宸︿晶锛氭鍚戞潯浠跺垎甯?(24)-(26) */}
        <div className={`bg-white rounded-xl p-5 shadow-lg border-2 transition-all ${
          showSwap ? 'border-blue-300 opacity-60' : 'border-blue-500'
        }`}>
          <div className="text-center mb-4">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-bold">
              鍏紡(24)-(26)
            </div>
            <div className="text-sm text-blue-700 mt-2">缁欏畾 <strong>蠂 = x</strong></div>
          </div>

          {/* 鏉′欢鍒嗗竷 */}
          <div 
            className={`p-3 rounded-lg mb-3 cursor-pointer transition-all ${
              highlightPair === 0 ? 'bg-blue-100 ring-2 ring-blue-400' : 'bg-blue-50 hover:bg-blue-100'
            }`}
            onClick={() => setHighlightPair(0)}
          >
            <div className="text-xs text-blue-600 font-bold mb-1">鏉′欢鍒嗗竷</div>
            <div className="font-mono text-sm text-center">
              {'{'}纬 | 蠂 = x{'}'} ~ N(<span className="text-green-600"><strong>渭<sub>纬|蠂=x</sub></strong></span>, <span className="text-purple-600"><strong>危<sub>纬|蠂=x</sub></strong></span>)
            </div>
          </div>

          {/* 鏉′欢鏈熸湜 */}
          <div 
            className={`p-3 rounded-lg mb-3 cursor-pointer transition-all ${
              highlightPair === 1 ? 'bg-green-100 ring-2 ring-green-400' : 'bg-green-50 hover:bg-green-100'
            }`}
            onClick={() => setHighlightPair(1)}
          >
            <div className="text-xs text-green-600 font-bold mb-1">鍏紡(25)锛氭潯浠舵湡鏈?/div>
            <div className="text-center">
              <span className="text-green-600 font-bold">渭<sub>纬|蠂=x</sub></span> = {renderExpectationFormula('forward', highlightPair === 1)}
            </div>
          </div>

          {/* 鏉′欢鏂瑰樊 */}
          <div 
            className={`p-3 rounded-lg cursor-pointer transition-all ${
              highlightPair === 2 ? 'bg-purple-100 ring-2 ring-purple-400' : 'bg-purple-50 hover:bg-purple-100'
            }`}
            onClick={() => setHighlightPair(2)}
          >
            <div className="text-xs text-purple-600 font-bold mb-1">鍏紡(26)锛氭潯浠舵柟宸?/div>
            <div className="text-center">
              <span className="text-purple-600 font-bold">危<sub>纬|蠂=x</sub></span> = {renderVarianceFormula('forward', highlightPair === 2)}
            </div>
          </div>
        </div>

        {/* 鍙充晶锛氬弽鍚戞潯浠跺垎甯?(27)-(29) */}
        <div className={`bg-white rounded-xl p-5 shadow-lg border-2 transition-all ${
          showSwap ? 'border-pink-500 scale-105' : 'border-pink-300 opacity-60'
        }`}>
          <div className="text-center mb-4">
            <div className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-lg font-bold">
              鍏紡(27)-(29)
            </div>
            <div className="text-sm text-pink-700 mt-2">缁欏畾 <strong>纬 = y</strong></div>
          </div>

          {/* 鏉′欢鍒嗗竷 */}
          <div 
            className={`p-3 rounded-lg mb-3 cursor-pointer transition-all ${
              highlightPair === 0 ? 'bg-pink-100 ring-2 ring-pink-400' : 'bg-pink-50 hover:bg-pink-100'
            }`}
            onClick={() => setHighlightPair(0)}
          >
            <div className="text-xs text-pink-600 font-bold mb-1">鏉′欢鍒嗗竷</div>
            <div className="font-mono text-sm text-center">
              {'{'}蠂 | 纬 = y{'}'} ~ N(<span className="text-blue-600"><strong>渭<sub>蠂|纬=y</sub></strong></span>, <span className="text-indigo-600"><strong>危<sub>蠂|纬=y</sub></strong></span>)
            </div>
          </div>

          {/* 鏉′欢鏈熸湜 */}
          <div 
            className={`p-3 rounded-lg mb-3 cursor-pointer transition-all ${
              highlightPair === 1 ? 'bg-blue-100 ring-2 ring-blue-400' : 'bg-blue-50 hover:bg-blue-100'
            }`}
            onClick={() => setHighlightPair(1)}
          >
            <div className="text-xs text-blue-600 font-bold mb-1">鍏紡(28)锛氭潯浠舵湡鏈?/div>
            <div className="text-center">
              <span className="text-blue-600 font-bold">渭<sub>蠂|纬=y</sub></span> = {renderExpectationFormula('reverse', highlightPair === 1)}
            </div>
          </div>

          {/* 鏉′欢鏂瑰樊 */}
          <div 
            className={`p-3 rounded-lg cursor-pointer transition-all ${
              highlightPair === 2 ? 'bg-indigo-100 ring-2 ring-indigo-400' : 'bg-indigo-50 hover:bg-indigo-100'
            }`}
            onClick={() => setHighlightPair(2)}
          >
            <div className="text-xs text-indigo-600 font-bold mb-1">鍏紡(29)锛氭潯浠舵柟宸?/div>
            <div className="text-center">
              <span className="text-indigo-600 font-bold">危<sub>蠂|纬=y</sub></span> = {renderVarianceFormula('reverse', highlightPair === 2)}
            </div>
          </div>
        </div>
      </div>

      {/* 浜掓崲鍔ㄧ敾鎻愮ず */}
      {showSwap && (
        <div className="mt-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 border-2 border-purple-400 animate-in slide-in-from-bottom">
          <div className="flex items-center justify-center gap-4">
            <div className="text-4xl">蠂</div>
            <div className="flex flex-col items-center">
              <div className="text-2xl animate-bounce">鈫?/div>
              <div className="text-xs font-bold text-purple-700">浜掓崲</div>
            </div>
            <div className="text-4xl">纬</div>
          </div>
          <div className="text-center mt-3 text-sm text-purple-800">
            <strong>瑙傚療锛?/strong>褰?蠂 鍜?纬 浜掓崲鏃讹紝鍏紡(24)-(26) 瀹岀編鍙樻崲涓?鍏紡(27)-(29)
          </div>
        </div>
      )}

      {/* 瀵圭О鎬цВ閲?*/}
      <div className="mt-6 grid md:grid-cols-3 gap-3">
        <div className="bg-yellow-50 rounded-lg p-3 border-l-4 border-yellow-400">
          <div className="text-xs font-bold text-yellow-800 mb-1">馃帹 棰滆壊瀵瑰簲</div>
          <div className="text-xs text-yellow-700">
            鐩稿悓棰滆壊鐨勯」鍦ㄤ袱涓叕寮忎腑鎵紨瀵圭О鐨勮鑹?
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
          <div className="text-xs font-bold text-blue-800 mb-1">馃攧 鍙橀噺浜掓崲</div>
          <div className="text-xs text-blue-700">
            蠂 鈫?纬, 纬 鈫?蠂<br/>
            x 鈫?y, y 鈫?x
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-400">
          <div className="text-xs font-bold text-green-800 mb-1">鉁?瀹岀編瀵圭О</div>
          <div className="text-xs text-green-700">
            澶氬厓楂樻柉鍒嗗竷鐨勪紭闆呮€ц川
          </div>
        </div>
      </div>

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg p-3">
        <div className="text-xs text-purple-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鐐瑰嚮"浜掓崲 蠂 鍜?纬"鐪嬩袱缁勫叕寮忓浣曞搴?br/>
          鈥?鐐瑰嚮浠绘剰鍏紡鍧楅珮浜搴旂殑閰嶅鍏紡<br/>
          鈥?瑙傚療棰滆壊缂栫爜锛岀悊瑙ｅ绉板叧绯?br/>
          鈥?杩欑瀵圭О鎬ф槸澶氬厓楂樻柉鍒嗗竷鐨勬牳蹇冩€ц川
        </div>
      </div>
    </div>
  );
}
