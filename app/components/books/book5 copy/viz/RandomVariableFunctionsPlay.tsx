'use client';
import { useState } from 'react';

export default function RandomVariableFunctionsPlay() {
  const [transformMode, setTransformMode] = useState<'linear' | 'nonlinear'>('linear');
  const [selectedTransform, setSelectedTransform] = useState('demean');

  // Mock iris data statistics (sepal length and width)
  const mu1 = 5.843; // mean sepal length
  const mu2 = 3.057; // mean sepal width
  const sigma1 = 0.828; // std sepal length
  const sigma2 = 0.436; // std sepal width

  // Sample data points (simplified for visualization)
  const sampleX1 = [5.1, 4.9, 7.0, 6.4, 5.8];
  const sampleX2 = [3.5, 3.0, 3.2, 3.2, 2.7];

  // Compute transformations
  const computeTransform = (x1: number, x2: number, type: string) => {
    switch(type) {
      case 'demean1': return x1 - mu1;
      case 'demean2': return x2 - mu2;
      case 'sum': return x1 + x2;
      case 'diff': return x1 - x2;
      case 'product': return x1 * x2;
      case 'ratio': return x1 / x2;
      case 'square1': return x1 * x1;
      case 'log1': return Math.log(x1);
      default: return 0;
    }
  };

  const linearTransforms = [
    { id: 'demean1', name: 'X鈧?- E(X鈧?', desc: '鑺辫惣闀垮害鍘诲潎鍊?, formula: `X鈧?- ${mu1.toFixed(3)}` },
    { id: 'demean2', name: 'X鈧?- E(X鈧?', desc: '鑺辫惣瀹藉害鍘诲潎鍊?, formula: `X鈧?- ${mu2.toFixed(3)}` },
    { id: 'sum', name: 'X鈧?+ X鈧?, desc: '鑺辫惣闀垮害+瀹藉害', formula: 'X鈧?+ X鈧? },
    { id: 'diff', name: 'X鈧?- X鈧?, desc: '鑺辫惣闀垮害-瀹藉害', formula: 'X鈧?- X鈧? },
  ];

  const nonlinearTransforms = [
    { id: 'product', name: 'X鈧?脳 X鈧?, desc: '鑺辫惣闀垮害脳瀹藉害', formula: 'X鈧?脳 X鈧? },
    { id: 'ratio', name: 'X鈧?/ X鈧?, desc: '鑺辫惣闀垮害/瀹藉害', formula: 'X鈧?/ X鈧? },
    { id: 'square1', name: 'X鈧伮?, desc: '鑺辫惣闀垮害骞虫柟', formula: 'X鈧伮? },
    { id: 'log1', name: 'ln(X鈧?', desc: '鑺辫惣闀垮害瀵规暟', formula: 'ln(X鈧?' },
  ];

  const currentTransforms = transformMode === 'linear' ? linearTransforms : nonlinearTransforms;
  const currentTransform = currentTransforms.find(t => t.id === selectedTransform) || currentTransforms[0];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃幉 闅忔満鍙橀噺鐨勫嚱鏁帮細浠ラ涪灏捐姳涓轰緥
        </h3>
        <p className="text-sm text-slate-500">Functions of Random Variables: Iris Dataset Example</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙樻崲绫诲瀷</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setTransformMode('linear');
                  setSelectedTransform('demean1');
                }}
                className={`w-full px-3 py-2 rounded text-xs ${
                  transformMode === 'linear'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                绾挎€у彉鎹?
              </button>
              <button
                onClick={() => {
                  setTransformMode('nonlinear');
                  setSelectedTransform('product');
                }}
                className={`w-full px-3 py-2 rounded text-xs ${
                  transformMode === 'nonlinear'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                闈炵嚎鎬у彉鎹?
              </button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${transformMode === 'linear' ? 'bg-blue-100' : 'bg-purple-100'}`}>
            <h4 className={`font-bold mb-3 text-sm ${transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'}`}>
              閫夋嫨鍏蜂綋鍙樻崲
            </h4>
            <div className="space-y-2">
              {currentTransforms.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTransform(t.id)}
                  className={`w-full px-2 py-2 rounded text-xs text-left ${
                    selectedTransform === t.id
                      ? transformMode === 'linear' 
                        ? 'bg-blue-500 text-white font-semibold'
                        : 'bg-purple-500 text-white font-semibold'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">{t.name}</div>
                  <div className="text-[10px] opacity-80">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-xs text-amber-700 space-y-2">
              <div><strong>楦㈠熬鑺辨暟鎹細</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X鈧? 鑺辫惣闀垮害<br/>
                X鈧? 鑺辫惣瀹藉害<br/>
                E(X鈧? = {mu1.toFixed(3)}<br/>
                E(X鈧? = {mu2.toFixed(3)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Current Transform Display */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className={`text-sm font-medium mb-4 text-center ${
                transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
              }`}>
                褰撳墠鍙樻崲锛歿currentTransform.name}
              </div>

              <div className={`rounded-lg p-4 ${
                transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
              }`}>
                <div className={`font-bold mb-2 text-sm ${
                  transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                }`}>
                  鍙樻崲鍏紡
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-lg">
                  Y = {currentTransform.formula}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className={`rounded-lg p-3 ${
                  transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
                }`}>
                  <div className={`font-bold mb-2 text-xs ${
                    transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                  }`}>
                    鏍锋湰璁＄畻绀轰緥
                  </div>
                  <div className="bg-white rounded p-2 space-y-1 text-[10px] font-mono">
                    {sampleX1.slice(0, 3).map((x1, i) => {
                      const x2 = sampleX2[i];
                      const y = computeTransform(x1, x2, selectedTransform);
                      return (
                        <div key={i}>
                          ({x1.toFixed(1)}, {x2.toFixed(1)}) 鈫?{y.toFixed(3)}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={`rounded-lg p-3 ${
                  transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
                }`}>
                  <div className={`font-bold mb-2 text-xs ${
                    transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                  }`}>
                    鍙樻崲鐗规€?
                  </div>
                  <div className="bg-white rounded p-2 text-[10px]">
                    {transformMode === 'linear' ? (
                      <div className="space-y-1">
                        <div>鉁?淇濇寔绾挎€у叧绯?/div>
                        <div>鉁?鏈熸湜鍙姞鎬?/div>
                        <div>鉁?鏂瑰樊鍙娴?/div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div>鈥?鏀瑰彉鍒嗗竷褰㈢姸</div>
                        <div>鈥?鏈熸湜涓嶅彲鍔?/div>
                        <div>鈥?寮曞叆闈炵嚎鎬?/div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Transformation Types Comparison */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">绾挎€у彉鎹㈢ず渚?/div>
                <div className="text-xs text-blue-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>鍘诲潎鍊硷細</strong>X鈧?- E(X鈧?<br/>
                    <span className="text-[10px]">涓績鍖栨暟鎹紝鏈熸湜鍙樹负0</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>鏍囧噯鍖栵細</strong>(X鈧?- E(X鈧?)/蟽鈧?br/>
                    <span className="text-[10px]">Z-score锛屾湡鏈?鏂瑰樊1</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>绾挎€х粍鍚堬細</strong>aX鈧?+ bX鈧?br/>
                    <span className="text-[10px]">鍔犳潈姹傚拰锛屼豢灏勫彉鎹?/span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2 text-sm">闈炵嚎鎬у彉鎹㈢ず渚?/div>
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>涔樼Н锛?/strong>X鈧?脳 X鈧?br/>
                    <span className="text-[10px]">闈㈢Н銆佷氦浜掍綔鐢?/span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>姣斾緥锛?/strong>X鈧?/ X鈧?br/>
                    <span className="text-[10px]">褰㈢姸鎸囨爣銆佸綊涓€鍖?/span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>瀵规暟锛?/strong>ln(X鈧?<br/>
                    <span className="text-[10px]">鍘嬬缉灏哄害銆佺ǔ瀹氭柟宸?/span>
                  </div>
                </div>
              </div>
            </div>

            {/* Applications */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-2 text-sm">楦㈠熬鑺辨暟鎹簲鐢?/div>
              <div className="text-xs text-green-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>鐗瑰緛宸ョ▼鐩殑锛?/strong>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>鍙戠幇<strong>鏂扮殑绾挎€у叧绯?/strong></li>
                    <li>鎻愰珮<strong>鍒嗙被鍒ゅ埆鑳藉姏</strong></li>
                    <li>鏀瑰杽<strong>姝ｆ€佹€?/strong></li>
                    <li>璇嗗埆<strong>绂荤兢鍊?/strong></li>
                  </ul>
                </div>
                <div className="bg-white rounded p-3">
                  <strong>鍥?灞曠ず鍐呭锛?/strong><br/>
                  缁忚繃6绉嶅彉鎹㈠悗寰楀埌鐨勬垚瀵圭壒寰佹暎鐐瑰浘锛屽睍鐜颁笉鍚屽彉鎹㈠鏁版嵁鍒嗗竷鍜屽叧绯荤殑褰卞搷銆?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>绾挎€у彉鎹?/strong> 鈥?鏈熸湜E(aX+b) = aE(X)+b锛屾柟宸畍ar(aX+b) = a虏var(X)</li>
          <li><strong>闈炵嚎鎬у彉鎹?/strong> 鈥?鏈熸湜銆佹柟宸渶閲嶆柊璁＄畻锛屽垎甯冨舰鐘跺彲鑳芥敼鍙?/li>
          <li><strong>鍘诲潎鍊?/strong> 鈥?涓績鍖栨暟鎹紝E(X-渭) = 0</li>
          <li><strong>鏍囧噯鍖?/strong> 鈥?Z-score锛孍(Z)=0, var(Z)=1</li>
          <li><strong>涔樼Н/姣斾緥</strong> 鈥?鍒涘缓浜や簰鐗瑰緛锛岄潪绾挎€у叧绯?/li>
          <li><strong>瀵规暟鍙樻崲</strong> 鈥?绋冲畾鏂瑰樊锛屾敼鍠勬鎬佹€?/li>
        </ul>
      </div>
    </div>
  );
}
