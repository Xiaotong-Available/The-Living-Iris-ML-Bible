'use client';

import React, { useState, useMemo } from 'react';
import { Slider } from '@/components/ui/slider';

export default function CovarianceCalculatorEnhanced() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sampleSize, setSampleSize] = useState(5);
  const [showDetails, setShowDetails] = useState(true);

  // 鐢熸垚绀轰緥鏁版嵁
  const data = useMemo(() => {
    const X = Array(sampleSize).fill(0).map((_, i) => [
      4 + Math.sin(i) * 2 + Math.random() * 0.5,
      3 + Math.cos(i) * 1.5 + Math.random() * 0.5,
    ]);
    return X;
  }, [sampleSize]);

  // 璁＄畻鍧囧€?
  const mean = useMemo(() => {
    const D = data[0].length;
    const n = data.length;
    return Array(D).fill(0).map((_, j) => 
      data.reduce((sum, row) => sum + row[j], 0) / n
    );
  }, [data]);

  // 涓績鍖栨暟鎹?
  const centeredData = useMemo(() => {
    return data.map(row => row.map((val, j) => val - mean[j]));
  }, [data, mean]);

  // 璁＄畻鍗忔柟宸煩闃?
  const covMatrix = useMemo(() => {
    const n = centeredData.length;
    const D = centeredData[0].length;
    const cov = Array(D).fill(0).map(() => Array(D).fill(0));
    
    for (let i = 0; i < D; i++) {
      for (let j = 0; j < D; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) {
          sum += centeredData[k][i] * centeredData[k][j];
        }
        cov[i][j] = sum / (n - 1);
      }
    }
    
    return cov;
  }, [centeredData]);

  const steps = [
    {
      title: '姝ラ0锛氬師濮嬫暟鎹煩闃礨',
      description: `n=${sampleSize}涓牱鏈紝D=2涓壒寰乣,
      visual: (
        <div className="space-y-3">
          <div className="text-sm text-blue-700 font-bold mb-2">鏁版嵁鐭╅樀 X ({sampleSize}脳2)</div>
          <div className="overflow-x-auto">
            <table className="border-collapse mx-auto">
              <tbody>
                {data.map((row, i) => (
                  <tr key={i}>
                    {row.map((val, j) => (
                      <td 
                        key={j}
                        className="border-2 border-blue-300 px-4 py-2 text-center font-mono text-sm bg-blue-50"
                      >
                        {val.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-700">
            馃搳 姣忎竴琛屾槸涓€涓牱鏈紝姣忎竴鍒楁槸涓€涓壒寰?
          </div>
        </div>
      ),
      formula: <div className="font-mono text-sm">X 鈭?鈩?sup>{sampleSize}脳2</sup></div>
    },
    {
      title: '姝ラ1锛氳绠楀潎鍊煎悜閲徫?,
      description: '瀵规瘡涓€鍒楁眰骞冲潎鍊?,
      visual: (
        <div className="space-y-3">
          <div className="text-sm text-green-700 font-bold mb-2">鍧囧€煎悜閲忚绠?/div>
          <div className="grid md:grid-cols-2 gap-4">
            {mean.map((m, j) => (
              <div key={j} className="bg-green-50 rounded-lg p-4">
                <div className="font-bold text-green-700 mb-2">鐗瑰緛 {j + 1}</div>
                <div className="font-mono text-xs space-y-1">
                  {data.map((row, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-green-600">{row[j].toFixed(2)}</span>
                      {i < data.length - 1 && <span>+</span>}
                    </div>
                  ))}
                  <div className="border-t pt-1 mt-1 font-bold text-green-800">
                    = {(mean[j] * sampleSize).toFixed(2)} 梅 {sampleSize} = <span className="text-green-900">{m.toFixed(3)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-green-100 rounded-lg p-3 text-center">
            <span className="font-mono font-bold text-green-900">
              渭 = [{mean[0].toFixed(3)}, {mean[1].toFixed(3)}]<sup>T</sup>
            </span>
          </div>
        </div>
      ),
      formula: <div className="font-mono text-sm">渭 = E(X) = (1/n) 危 x岬?/div>
    },
    {
      title: '姝ラ2锛氫腑蹇冨寲鏁版嵁 X_c = X - 饾煓渭岬€',
      description: '姣忎釜鍏冪礌鍑忓幓瀵瑰簲鍒楃殑鍧囧€?,
      visual: (
        <div className="space-y-3">
          <div className="text-sm text-purple-700 font-bold mb-2">涓績鍖栫煩闃?X_c</div>
          <div className="overflow-x-auto">
            <table className="border-collapse mx-auto">
              <tbody>
                {centeredData.map((row, i) => (
                  <tr key={i}>
                    {row.map((val, j) => (
                      <td 
                        key={j}
                        className={`border-2 border-purple-300 px-4 py-2 text-center font-mono text-sm ${
                          Math.abs(val) < 0.001 ? 'bg-yellow-100 font-bold' : 'bg-purple-50'
                        }`}
                      >
                        {val.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-xs text-purple-700">
            馃挕 涓績鍖栧悗锛屾瘡鍒楃殑鍧囧€奸兘鏄?锛堥粍鑹查珮浜帴杩?鐨勫€硷級
          </div>
          <div className="grid md:grid-cols-2 gap-2 mt-2">
            <div className="bg-white rounded p-2 text-xs font-mono">
              鍘熷鍊? {data[0][0].toFixed(2)} - {mean[0].toFixed(2)} = {centeredData[0][0].toFixed(2)}
            </div>
            <div className="bg-white rounded p-2 text-xs font-mono">
              鍘熷鍊? {data[0][1].toFixed(2)} - {mean[1].toFixed(2)} = {centeredData[0][1].toFixed(2)}
            </div>
          </div>
        </div>
      ),
      formula: <div className="font-mono text-sm">X_c = X - 饾煓渭岬€, where 饾煓 鈭?鈩?sup>n脳1</sup></div>
    },
    {
      title: '姝ラ3锛氳绠?X_c岬€ @ X_c',
      description: '杞疆鍚庣殑鐭╅樀涔樻硶锛堟牸鎷夊鐭╅樀锛?,
      visual: (
        <div className="space-y-3">
          <div className="text-sm text-orange-700 font-bold mb-2">鐭╅樀涔樻硶鍙鍖?/div>
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="font-mono text-xs space-y-2">
              <div>浣嶇疆[0,0]锛堟柟宸?锛夛細</div>
              {centeredData.map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-orange-600">{row[0].toFixed(2)}</span>
                  <span>脳</span>
                  <span className="text-orange-600">{row[0].toFixed(2)}</span>
                  <span>=</span>
                  <span className="text-orange-700 font-bold">{(row[0] * row[0]).toFixed(3)}</span>
                  {i < centeredData.length - 1 && <span className="text-orange-500">+</span>}
                </div>
              ))}
              <div className="border-t pt-2 font-bold text-orange-900">
                姹傚拰 = {(covMatrix[0][0] * (sampleSize - 1)).toFixed(3)}
              </div>
            </div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="font-mono text-xs space-y-2">
              <div>浣嶇疆[0,1]锛堝崗鏂瑰樊锛夛細</div>
              {centeredData.map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-orange-600">{row[0].toFixed(2)}</span>
                  <span>脳</span>
                  <span className="text-orange-600">{row[1].toFixed(2)}</span>
                  <span>=</span>
                  <span className="text-orange-700 font-bold">{(row[0] * row[1]).toFixed(3)}</span>
                  {i < centeredData.length - 1 && <span className="text-orange-500">+</span>}
                </div>
              ))}
              <div className="border-t pt-2 font-bold text-orange-900">
                姹傚拰 = {(covMatrix[0][1] * (sampleSize - 1)).toFixed(3)}
              </div>
            </div>
          </div>
        </div>
      ),
      formula: <div className="font-mono text-sm">G = X_c岬€ @ X_c (鏍兼媺濮嗙煩闃?</div>
    },
    {
      title: '姝ラ4锛氶櫎浠?n-1)寰楀埌危',
      description: '璐濆灏斾慨姝ｏ細闄や互鏍锋湰鏁板噺1',
      visual: (
        <div className="space-y-3">
          <div className="text-sm text-indigo-700 font-bold mb-2">鏈€缁堝崗鏂瑰樊鐭╅樀 危</div>
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="text-xs text-indigo-600 mb-2">鏍兼媺濮嗙煩闃?/div>
              <div className="grid grid-cols-2 gap-1">
                <div className="bg-orange-50 rounded p-3 font-mono text-sm">
                  {(covMatrix[0][0] * (sampleSize - 1)).toFixed(2)}
                </div>
                <div className="bg-orange-50 rounded p-3 font-mono text-sm">
                  {(covMatrix[0][1] * (sampleSize - 1)).toFixed(2)}
                </div>
                <div className="bg-orange-50 rounded p-3 font-mono text-sm">
                  {(covMatrix[1][0] * (sampleSize - 1)).toFixed(2)}
                </div>
                <div className="bg-orange-50 rounded p-3 font-mono text-sm">
                  {(covMatrix[1][1] * (sampleSize - 1)).toFixed(2)}
                </div>
              </div>
            </div>
            
            <div className="text-2xl font-bold">梅</div>
            
            <div className="text-center">
              <div className="text-xs text-indigo-600 mb-2">n-1</div>
              <div className="bg-indigo-100 rounded-lg px-6 py-4 font-mono text-2xl font-bold">
                {sampleSize - 1}
              </div>
            </div>
            
            <div className="text-2xl font-bold">=</div>
            
            <div className="text-center">
              <div className="text-xs text-indigo-600 mb-2">鍗忔柟宸煩闃滴?/div>
              <div className="grid grid-cols-2 gap-1">
                <div className="bg-indigo-200 rounded p-3 font-mono text-sm font-bold">
                  {covMatrix[0][0].toFixed(3)}
                </div>
                <div className="bg-yellow-200 rounded p-3 font-mono text-sm font-bold">
                  {covMatrix[0][1].toFixed(3)}
                </div>
                <div className="bg-yellow-200 rounded p-3 font-mono text-sm font-bold">
                  {covMatrix[1][0].toFixed(3)}
                </div>
                <div className="bg-indigo-200 rounded p-3 font-mono text-sm font-bold">
                  {covMatrix[1][1].toFixed(3)}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
            <div className="grid md:grid-cols-2 gap-3 text-xs">
              <div className="bg-white rounded p-3">
                <span className="font-bold text-indigo-700">瀵硅绾匡紙钃濊壊锛夛細</span>鏂瑰樊<br/>
                蟽鈧伮?= {covMatrix[0][0].toFixed(3)}<br/>
                蟽鈧偮?= {covMatrix[1][1].toFixed(3)}
              </div>
              <div className="bg-white rounded p-3">
                <span className="font-bold text-yellow-700">闈炲瑙掔嚎锛堥粍鑹诧級锛?/span>鍗忔柟宸?br/>
                cov(X鈧?X鈧? = {covMatrix[0][1].toFixed(3)}<br/>
                瀵圭О鐭╅樀锛毼?= 危岬€ 鉁?
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border-l-4 border-green-400 rounded-r-lg p-3">
            <div className="text-xs text-green-700">
              <strong>鉁?璁＄畻瀹屾垚锛?/strong>涓轰粈涔堥櫎浠?n-1)鑰屼笉鏄痭锛熻繖鏄礉濉炲皵淇锛岃兘寰楀埌鏃犲亸浼拌銆?
            </div>
          </div>
        </div>
      ),
      formula: <div className="font-mono text-sm">危 = X_c岬€ @ X_c / (n-1)</div>
    }
  ];

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-blue-800 mb-2">馃搳 鍗忔柟宸煩闃佃绠楀櫒锛氬垎姝ュ彲瑙嗗寲</h3>
        <p className="text-sm text-blue-600">浠庡師濮嬫暟鎹埌鍗忔柟宸煩闃电殑瀹屾暣杩囩▼</p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-bold text-blue-700 mb-2 block">
              鏍锋湰鏁伴噺 n = {sampleSize}
            </label>
            <Slider
              value={[sampleSize]}
              onValueChange={(val) => setSampleSize(val[0])}
              min={3}
              max={10}
              step={1}
              className="mb-2"
            />
            <div className="text-xs text-slate-600">璋冩暣鏍锋湰鏁伴噺锛岃瀵熻绠楀彉鍖?/div>
          </div>
          
          <div>
            <label className="text-sm font-bold text-indigo-700 mb-2 block">
              褰撳墠姝ラ锛歿currentStep + 1}/5
            </label>
            <div className="flex gap-1 mb-2">
              {steps.map((_, i) => (
                <div 
                  key={i}
                  className={`flex-1 h-2 rounded cursor-pointer transition-all ${
                    i === currentStep 
                      ? 'bg-indigo-500 scale-110' 
                      : i < currentStep 
                      ? 'bg-green-500' 
                      : 'bg-slate-300'
                  }`}
                  onClick={() => setCurrentStep(i)}
                />
              ))}
            </div>
            <div className="text-xs text-slate-600">鐐瑰嚮杩涘害鏉″揩閫熻烦杞?/div>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
            disabled={currentStep === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            鈫?涓婁竴姝?
          </button>
          <button
            onClick={() => setCurrentStep(s => Math.min(steps.length - 1, s + 1))}
            disabled={currentStep === steps.length - 1}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            涓嬩竴姝?鈫?
          </button>
          <button
            onClick={() => setCurrentStep(0)}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            馃攧 閲嶇疆
          </button>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showDetails
                ? 'bg-purple-500 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showDetails ? '闅愯棌缁嗚妭' : '鏄剧ず缁嗚妭'}
          </button>
        </div>
      </div>

      {/* 褰撳墠姝ラ灞曠ず */}
      <div className="bg-white rounded-xl p-6 shadow-lg min-h-[400px]">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
            {currentStep + 1}
          </div>
          <div>
            <div className="font-bold text-lg text-blue-800">{steps[currentStep].title}</div>
            <div className="text-sm text-blue-600">{steps[currentStep].description}</div>
          </div>
        </div>

        {/* 鍏紡灞曠ず */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-3 mb-4 text-center">
          {steps[currentStep].formula}
        </div>

        {/* 鍙鍖栧唴瀹?*/}
        <div className="mt-6">
          {steps[currentStep].visual}
        </div>
      </div>

      {/* 鏁版嵁娴佸浘 */}
      {showDetails && (
        <div className="mt-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4">
          <div className="font-bold text-sm text-slate-700 mb-3">馃搱 鏁版嵁娴佺▼鍥撅細</div>
          <div className="flex items-center justify-center gap-2 text-xs flex-wrap">
            <div className={`px-3 py-2 rounded ${currentStep === 0 ? 'bg-blue-500 text-white font-bold' : 'bg-blue-100 text-blue-700'}`}>
              X ({sampleSize}脳2)
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentStep === 1 ? 'bg-green-500 text-white font-bold' : 'bg-green-100 text-green-700'}`}>
              渭 (2脳1)
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentStep === 2 ? 'bg-purple-500 text-white font-bold' : 'bg-purple-100 text-purple-700'}`}>
              X_c ({sampleSize}脳2)
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentStep === 3 ? 'bg-orange-500 text-white font-bold' : 'bg-orange-100 text-orange-700'}`}>
              X_c岬€ @ X_c (2脳2)
            </div>
            <span>鈫?/span>
            <div className={`px-3 py-2 rounded ${currentStep === 4 ? 'bg-indigo-500 text-white font-bold' : 'bg-indigo-100 text-indigo-700'}`}>
              危 (2脳2)
            </div>
          </div>
        </div>
      )}

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg p-3">
        <div className="text-xs text-blue-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?璋冩暣鏍锋湰鏁伴噺婊戝潡锛岃瀵熷崗鏂瑰樊鐭╅樀濡備綍鍙樺寲<br/>
          鈥?浣跨敤"涓婁竴姝?涓嬩竴姝?鎸夐挳閫愭鏌ョ湅璁＄畻杩囩▼<br/>
          鈥?鐐瑰嚮杩涘害鏉″彲浠ュ揩閫熻烦杞埌浠绘剰姝ラ<br/>
          鈥?姣忎竴姝ラ兘灞曠ず浜嗗畬鏁寸殑鏁板€艰绠楄繃绋?
        </div>
      </div>
    </div>
  );
}
