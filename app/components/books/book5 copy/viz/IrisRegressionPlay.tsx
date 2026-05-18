'use client';

import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export default function IrisRegressionPlay() {
  const [selectedFeatures, setSelectedFeatures] = useState([true, true, true]);
  const [calculationStep, setCalculationStep] = useState(0);
  const [inputValues, setInputValues] = useState([5.8, 3.0, 3.8]);
  const [showPrediction, setShowPrediction] = useState(false);

  // 楦㈠熬鑺辨暟鎹粺璁￠噺
  const featureNames = ['鑺辫惣闀垮害', '鑺辫惣瀹藉害', '鑺辩摚闀垮害'];
  const featureMeans = [5.843, 3.057, 3.758];
  const targetMean = 1.199;
  const targetName = '鑺辩摚瀹藉害';

  // 鍗忔柟宸悜閲?危_Y蠂锛堢畝鍖栫ず渚嬶級
  const covVector = [0.516, -0.122, 1.296];
  
  // 璁＄畻鍥炲綊绯绘暟锛堢畝鍖栵紝瀹為檯闇€瑕佸崗鏂瑰樊鐭╅樀鐨勯€嗭級
  const regressionCoeffs = [-0.207, 0.223, 0.524];
  const intercept = -0.240;

  const getActiveFeatures = () => {
    return selectedFeatures
      .map((selected, idx) => selected ? idx : -1)
      .filter(idx => idx !== -1);
  };

  const calculatePrediction = () => {
    const activeIndices = getActiveFeatures();
    let prediction = intercept;
    activeIndices.forEach(idx => {
      prediction += regressionCoeffs[idx] * inputValues[idx];
    });
    return prediction.toFixed(3);
  };

  const renderFeatureSelector = () => (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="font-bold text-blue-700 mb-3">閫夋嫨鐗瑰緛锛堣嚜鍙橀噺蠂锛?/div>
      <div className="grid md:grid-cols-3 gap-3">
        {featureNames.map((name, idx) => (
          <button
            key={idx}
            onClick={() => {
              const newSelection = [...selectedFeatures];
              newSelection[idx] = !newSelection[idx];
              setSelectedFeatures(newSelection);
              setCalculationStep(0);
            }}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedFeatures[idx]
                ? 'bg-blue-500 text-white border-blue-600 shadow-lg'
                : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
            }`}
          >
            <div className="font-bold text-sm">{name}</div>
            <div className="text-xs mt-1">渭 = {featureMeans[idx]}</div>
            {selectedFeatures[idx] && <div className="text-xs mt-1">鉁?宸查€?/div>}
          </button>
        ))}
      </div>
      <div className="mt-3 bg-green-50 rounded p-2 border-l-4 border-green-400">
        <div className="text-xs text-green-700">
          <strong>鐩爣鍙橀噺Y锛?/strong>{targetName} (渭 = {targetMean})
        </div>
      </div>
    </div>
  );

  const renderCalculationSteps = () => {
    const activeIndices = getActiveFeatures();
    const D = activeIndices.length;

    if (D === 0) {
      return (
        <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
          <div className="text-sm text-yellow-700">
            鈿狅笍 璇疯嚦灏戦€夋嫨涓€涓壒寰佹潵鏋勫缓鍥炲綊妯″瀷
          </div>
        </div>
      );
    }

    const steps = [
      {
        title: '姝ラ1锛氱‘瀹氱淮搴?,
        content: (
          <div className="space-y-2">
            <div className="bg-blue-50 rounded p-3">
              <strong>D = {D}</strong> 锛堣嚜鍙橀噺涓暟锛?br/>
              <strong>M = 1</strong> 锛堝洜鍙橀噺涓暟锛?
            </div>
          </div>
        )
      },
      {
        title: '姝ラ2锛氬崗鏂瑰樊鍚戦噺 危_Y蠂',
        content: (
          <div className="space-y-2">
            <div className="bg-yellow-50 rounded p-3">
              <div className="font-mono text-sm">
                危_Y蠂 = [{activeIndices.map(idx => covVector[idx].toFixed(3)).join(', ')}]
              </div>
              <div className="text-xs mt-2 text-slate-600">
                杩欐槸{targetName}涓庢墍閫夌壒寰佺殑鍗忔柟宸紙1脳{D}琛屽悜閲忥級
              </div>
            </div>
          </div>
        )
      },
      {
        title: '姝ラ3锛氳绠楀洖褰掔郴鏁?b',
        content: (
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded p-4">
              <div className="font-mono text-sm mb-2">
                <strong>b</strong> = 危_Y蠂 路 危_蠂蠂<sup>-1</sup>
              </div>
              <div className="bg-white rounded p-3 border-l-4 border-green-400">
                <strong>缁撴灉锛?/strong><br/>
                <div className="font-mono mt-1">
                  b = [{activeIndices.map(idx => regressionCoeffs[idx].toFixed(3)).join(', ')}]
                </div>
              </div>
              <div className="text-xs mt-2 text-slate-600">
                {D}涓洖褰掔郴鏁?
              </div>
            </div>
          </div>
        )
      },
      {
        title: '姝ラ4锛氳绠楀父鏁伴」 b鈧€',
        content: (
          <div className="space-y-2">
            <div className="bg-amber-50 rounded p-4">
              <div className="font-mono text-sm mb-2">
                b鈧€ = 渭_Y - <strong>b</strong> 路 <strong>渭_蠂</strong>
              </div>
              <div className="bg-white rounded p-3 border-l-4 border-amber-400">
                <div className="font-mono text-xs">
                  = {targetMean} - [{activeIndices.map(idx => regressionCoeffs[idx].toFixed(3)).join(', ')}] 路 [{activeIndices.map(idx => featureMeans[idx]).join(', ')}]岬€
                </div>
                <div className="mt-2">
                  <strong>缁撴灉锛?/strong> b鈧€ = <span className="text-amber-700 font-bold">{intercept}</span>
                </div>
              </div>
            </div>
          </div>
        )
      },
      {
        title: '姝ラ5锛氬洖褰掓柟绋?,
        content: (
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded p-4 border-2 border-purple-300">
              <div className="font-bold mb-2">鏈€缁堝洖褰掓柟绋嬶細</div>
              <div className="bg-white rounded p-3 font-mono text-sm">
                y = {activeIndices.map((idx, i) => 
                  `${regressionCoeffs[idx] >= 0 && i > 0 ? '+' : ''}${regressionCoeffs[idx].toFixed(3)}路x${idx + 1}`
                ).join(' ')} {intercept >= 0 ? '+' : ''}{intercept}
              </div>
              <div className="mt-3 text-xs text-purple-700">
                鍏朵腑锛?br/>
                {activeIndices.map((idx, i) => (
                  <div key={idx}>x{idx + 1} = {featureNames[idx]}</div>
                ))}
                y = {targetName}
              </div>
            </div>
          </div>
        )
      }
    ];

    return (
      <div className="space-y-4">
        {/* 姝ラ瀵艰埅 */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCalculationStep(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                calculationStep === idx
                  ? 'bg-purple-500 text-white shadow-lg scale-105'
                  : calculationStep > idx
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              {calculationStep > idx ? '鉁? : idx + 1}
            </button>
          ))}
        </div>

        {/* 褰撳墠姝ラ */}
        <div className="bg-white rounded-xl p-5 shadow-sm border-2 border-purple-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
              {calculationStep + 1}
            </div>
            <div className="font-bold text-lg text-purple-800">
              {steps[calculationStep].title}
            </div>
          </div>
          {steps[calculationStep].content}
        </div>

        {/* 鎺у埗鎸夐挳 */}
        <div className="flex gap-2">
          <button
            onClick={() => setCalculationStep(Math.max(0, calculationStep - 1))}
            disabled={calculationStep === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            鈫?涓婁竴姝?
          </button>
          <button
            onClick={() => setCalculationStep(Math.min(4, calculationStep + 1))}
            disabled={calculationStep === 4}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            涓嬩竴姝?鈫?
          </button>
          {calculationStep === 4 && (
            <button
              onClick={() => setShowPrediction(!showPrediction)}
              className="ml-auto px-6 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transition-all"
            >
              {showPrediction ? '闅愯棌棰勬祴鍣? : '馃幆 璇曡瘯棰勬祴'}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderPredictionTool = () => {
    const activeIndices = getActiveFeatures();
    
    return (
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300 animate-in slide-in-from-bottom">
        <div className="text-center mb-4">
          <h4 className="text-lg font-bold text-cyan-800">馃幆 瀹炴椂棰勬祴宸ュ叿</h4>
          <p className="text-sm text-cyan-600">璋冩暣鐗瑰緛鍊硷紝鐪嬮娴嬪浣曞彉鍖?/p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          {activeIndices.map(idx => (
            <div key={idx} className="bg-white rounded-lg p-3">
              <label className="text-sm font-bold text-blue-700 mb-2 block">
                {featureNames[idx]} = {inputValues[idx].toFixed(1)}
              </label>
              <Slider
                value={[inputValues[idx]]}
                onValueChange={(val) => {
                  const newValues = [...inputValues];
                  newValues[idx] = val[0];
                  setInputValues(newValues);
                }}
                min={0}
                max={10}
                step={0.1}
              />
              <div className="text-xs text-slate-500 mt-1">
                鍧囧€? {featureMeans[idx]}
              </div>
            </div>
          ))}
        </div>

        {/* 璁＄畻杩囩▼灞曠ず */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="font-bold text-sm text-slate-700 mb-2">璁＄畻杩囩▼锛?/div>
          <div className="font-mono text-xs space-y-1 text-slate-600">
            {activeIndices.map((idx, i) => (
              <div key={idx}>
                {i === 0 ? 'y = ' : '  + '}
                {regressionCoeffs[idx].toFixed(3)} 脳 {inputValues[idx].toFixed(1)} = {(regressionCoeffs[idx] * inputValues[idx]).toFixed(3)}
              </div>
            ))}
            <div>  + {intercept.toFixed(3)} (甯告暟椤?</div>
            <div className="border-t pt-1 mt-2 font-bold text-slate-800">
              = {calculatePrediction()}
            </div>
          </div>
        </div>

        {/* 棰勬祴缁撴灉 */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-4 text-white text-center">
          <div className="text-sm font-medium mb-1">棰勬祴鐨剓targetName}</div>
          <div className="text-3xl font-bold">{calculatePrediction()} cm</div>
        </div>

        <div className="mt-3 bg-amber-50 rounded p-2 border-l-4 border-amber-400">
          <div className="text-xs text-amber-700">
            馃挕 灏濊瘯鏀瑰彉杈撳叆鍊硷紝瑙傚療棰勬祴濡備綍瀹炴椂鍙樺寲锛?
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-blue-800 mb-2">馃尭 楦㈠熬鑺卞洖褰掕绠楀櫒</h3>
        <p className="text-sm text-blue-600">浠庢暟鎹埌妯″瀷鐨勫畬鏁磋绠楁祦绋?/p>
      </div>

      {/* 鐗瑰緛閫夋嫨 */}
      {renderFeatureSelector()}

      {/* 璁＄畻姝ラ */}
      <div className="mt-6">
        {renderCalculationSteps()}
      </div>

      {/* 棰勬祴宸ュ叿 */}
      {showPrediction && (
        <div className="mt-6">
          {renderPredictionTool()}
        </div>
      )}

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg p-3">
        <div className="text-xs text-blue-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鐐瑰嚮鐗瑰緛鍗＄墖閫夋嫨/鍙栨秷鐗瑰緛<br/>
          鈥?浣跨敤姝ラ鎸夐挳鏌ョ湅瀹屾暣璁＄畻娴佺▼<br/>
          鈥?鍦ㄦ渶鍚庝竴姝ョ偣鍑?璇曡瘯棰勬祴"鎵撳紑瀹炴椂棰勬祴宸ュ叿<br/>
          鈥?鎷栧姩婊戝潡鏀瑰彉杈撳叆鍊硷紝鐪嬮娴嬪浣曞疄鏃舵洿鏂?
        </div>
      </div>
    </div>
  );
}
