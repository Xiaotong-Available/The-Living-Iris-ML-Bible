'use client';
import React, { useState } from 'react';

export default function PCAStepsPlay() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      num: 1,
      title: '鍘熷鏁版嵁鐭╅樀',
      desc: '鏀堕泦鏍锋湰鏁版嵁锛屽舰鎴?X (n脳D)',
      formula: 'X_{n脳D}',
      details: 'n涓牱鏈紝姣忎釜鏍锋湰D涓壒寰?,
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200',
      lightBg: 'bg-blue-50',
      icon: '馃搳'
    },
    {
      num: 2,
      title: '鏁版嵁涓績鍖?,
      desc: '璁＄畻鍧囧€煎苟鍘讳腑蹇冨寲',
      formula: 'X_c = X - E(X)',
      details: '灏嗘暟鎹川蹇冪Щ鍒板師鐐癸紝E(X_c) = 0',
      bgColor: 'bg-green-500',
      textColor: 'text-green-600',
      borderColor: 'border-green-200',
      lightBg: 'bg-green-50',
      icon: '馃幆'
    },
    {
      num: 3,
      title: '璁＄畻鍗忔柟宸煩闃?,
      desc: '搴﹂噺鐗瑰緛闂寸殑鐩稿叧鎬?,
      formula: '危 = (X_c^T X_c) / (n-1)',
      details: '危_{D脳D} 涓哄疄瀵圭О鐭╅樀',
      bgColor: 'bg-purple-500',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200',
      lightBg: 'bg-purple-50',
      icon: '馃搱'
    },
    {
      num: 4,
      title: '鐗瑰緛鍊煎垎瑙?,
      desc: '鍒嗚В鍗忔柟宸煩闃?,
      formula: '危 = V螞V^T',
      details: 'V: 鐗瑰緛鍚戦噺鐭╅樀锛屛? 鐗瑰緛鍊煎瑙掔煩闃?,
      bgColor: 'bg-orange-500',
      textColor: 'text-orange-600',
      borderColor: 'border-orange-200',
      lightBg: 'bg-orange-50',
      icon: '馃敩'
    },
    {
      num: 5,
      title: '鐗瑰緛鍊兼帓搴?,
      desc: '閫夋嫨鍓峱涓渶澶х壒寰佸€?,
      formula: '位鈧?鈮?位鈧?鈮?... 鈮?位_D',
      details: '鐗瑰緛鍊艰秺澶э紝瀵瑰簲鏂瑰悜鏂瑰樊瓒婂ぇ',
      bgColor: 'bg-red-500',
      textColor: 'text-red-600',
      borderColor: 'border-red-200',
      lightBg: 'bg-red-50',
      icon: '馃搲'
    },
    {
      num: 6,
      title: '闄嶇淮鎶曞奖',
      desc: '鎶曞奖鍒颁富鎴愬垎绌洪棿',
      formula: 'Z_{n脳p} = X_c V_{D脳p}',
      details: '寰楀埌p缁撮檷缁存暟鎹紝p < D',
      bgColor: 'bg-pink-500',
      textColor: 'text-pink-600',
      borderColor: 'border-pink-200',
      lightBg: 'bg-pink-50',
      icon: '馃幀'
    }
  ];

  const currentStepData = steps[currentStep];

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃攧 PCA鍏娴佺▼锛氫粠鏁版嵁鍒伴檷缁?
        </h3>
        <p className="text-sm text-slate-600">
          閫愭鐞嗚В涓绘垚鍒嗗垎鏋愮殑瀹屾暣娴佺▼
        </p>
      </div>

      {/* 姝ラ杩涘害鏉?*/}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <button
                onClick={() => setCurrentStep(idx)}
                className={`flex flex-col items-center ${
                  currentStep === idx ? 'scale-110' : 'scale-100'
                } transition-transform`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${
                    currentStep === idx
                      ? step.bgColor
                      : currentStep > idx
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`}
                >
                  {step.num}
                </div>
                <div className="text-xs text-slate-600 mt-1 text-center max-w-[60px]">
                  姝ラ{step.num}
                </div>
              </button>
              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 rounded ${
                    currentStep > idx ? 'bg-green-400' : 'bg-gray-300'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 褰撳墠姝ラ璇︽儏 */}
      <div className={`${currentStepData.lightBg} border-2 ${currentStepData.borderColor} rounded-xl p-6 mb-4`}>
        <div className="flex items-start gap-4">
          <div className="text-6xl">{currentStepData.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className={`${currentStepData.bgColor} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                姝ラ {currentStepData.num}
              </span>
              <h4 className={`text-xl font-bold ${currentStepData.textColor}`}>
                {currentStepData.title}
              </h4>
            </div>
            <p className="text-slate-700 mb-3">{currentStepData.desc}</p>
            <div className="bg-white rounded-lg p-3 border border-slate-200 mb-2">
              <div className="text-xs text-slate-500 mb-1">鏁板琛ㄨ揪寮忥細</div>
              <div className="font-mono text-lg text-slate-800">{currentStepData.formula}</div>
            </div>
            <div className="text-sm text-slate-600">
              馃挕 {currentStepData.details}
            </div>
          </div>
        </div>
      </div>

      {/* 瀵艰埅鎸夐挳 */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className={`px-6 py-2 rounded-lg font-medium ${
            currentStep === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          鈫?涓婁竴姝?
        </button>

        <div className="text-sm text-slate-600">
          {currentStep + 1} / {steps.length}
        </div>

        <button
          onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
          disabled={currentStep === steps.length - 1}
          className={`px-6 py-2 rounded-lg font-medium ${
            currentStep === steps.length - 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          涓嬩竴姝?鈫?
        </button>
      </div>

      {/* 鎵€鏈夋楠ゆ瑙?*/}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <h4 className="text-sm font-bold text-slate-700 mb-3">馃搵 瀹屾暣娴佺▼姒傝</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`p-2 rounded-lg text-left text-xs border-2 transition-all ${
                currentStep === idx
                  ? `${step.borderColor} ${step.lightBg}`
                  : 'border-transparent bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{step.icon}</span>
                <div>
                  <div className="font-bold text-slate-800">{step.num}. {step.title}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{step.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浣跨敤鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鐐瑰嚮杩涘害鏉′笂鐨勬楠ょ紪鍙峰揩閫熻烦杞?/li>
          <li>浣跨敤"涓婁竴姝?/"涓嬩竴姝?鎸夐挳椤哄簭瀛︿範</li>
          <li>姣忎釜姝ラ閮芥湁鏁板鍏紡鍜岃缁嗚鏄?/li>
          <li>搴曢儴姒傝鍙揩閫熸煡鐪嬫墍鏈夋楠?/li>
        </ul>
      </div>
    </div>
  );
}
