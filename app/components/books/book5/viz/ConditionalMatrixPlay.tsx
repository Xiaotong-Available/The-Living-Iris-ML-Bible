'use client';

import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export default function ConditionalMatrixPlay() {
  const [animationStep, setAnimationStep] = useState(0);
  const [speed, setSpeed] = useState(2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFormula, setShowFormula] = useState<'expectation' | 'variance'>('expectation');

  // 绀轰緥鍙傛暟
  const D = 3;
  const M = 2;

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 5);
    }, 1000 / speed);
    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  const MatrixBox = ({ 
    label, 
    dim, 
    color, 
    active 
  }: { 
    label: string; 
    dim: string; 
    color: string; 
    active: boolean;
  }) => (
    <div 
      className={`
        flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all duration-500
        ${active ? `${color} border-${color.split('-')[1]}-600 scale-110 shadow-lg` : 'bg-slate-100 border-slate-300 opacity-40'}
      `}
      style={{ minWidth: '80px', minHeight: '80px' }}
    >
      <div className={`font-bold text-sm ${active ? 'text-white' : 'text-slate-600'}`}>
        {label}
      </div>
      <div className={`text-xs mt-1 ${active ? 'text-white' : 'text-slate-500'}`}>
        {dim}
      </div>
    </div>
  );

  const OperatorSymbol = ({ symbol, active }: { symbol: string; active: boolean }) => (
    <div className={`text-2xl font-bold transition-all duration-500 ${active ? 'text-purple-600 scale-125' : 'text-slate-400'}`}>
      {symbol}
    </div>
  );

  const renderExpectationFormula = () => {
    const steps = [
      { matrices: ['result'], operators: [], description: '缁撴灉锛氭潯浠舵湡鏈?渭_纬|蠂=x' },
      { matrices: ['危_纬蠂'], operators: ['='], description: '绗?姝ワ細鍙栦簰鍗忔柟宸?危_纬蠂' },
      { matrices: ['危_纬蠂', '危_蠂蠂鈦宦?], operators: ['=', '@'], description: '绗?姝ワ細涔樹互閫嗙煩闃?危_蠂蠂鈦宦? },
      { matrices: ['危_纬蠂', '危_蠂蠂鈦宦?, '(x-渭_蠂)'], operators: ['=', '@', '@'], description: '绗?姝ワ細涔樹互鍋忓樊 (x-渭_蠂)' },
      { matrices: ['危_纬蠂', '危_蠂蠂鈦宦?, '(x-渭_蠂)', '渭_纬'], operators: ['=', '@', '@', '+'], description: '绗?姝ワ細鍔犱笂鍧囧€?渭_纬' },
    ];

    const currentStep = steps[animationStep];
    const matrixData = {
      'result': { label: '渭_纬|蠂=x', dim: `${M}脳1`, color: 'bg-green-500' },
      '危_纬蠂': { label: '危_纬蠂', dim: `${M}脳${D}`, color: 'bg-yellow-500' },
      '危_蠂蠂鈦宦?: { label: '危_蠂蠂鈦宦?, dim: `${D}脳${D}`, color: 'bg-blue-500' },
      '(x-渭_蠂)': { label: '(x-渭_蠂)', dim: `${D}脳1`, color: 'bg-blue-400' },
      '渭_纬': { label: '渭_纬', dim: `${M}脳1`, color: 'bg-green-400' },
    };

    return (
      <div className="space-y-4">
        {/* 鍔ㄧ敾灞曠ず鍖?*/}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {currentStep.matrices.map((matrix, idx) => (
              <React.Fragment key={matrix + idx}>
                {idx > 0 && <OperatorSymbol symbol={currentStep.operators[idx - 1]} active={true} />}
                <MatrixBox
                  label={matrixData[matrix as keyof typeof matrixData].label}
                  dim={matrixData[matrix as keyof typeof matrixData].dim}
                  color={matrixData[matrix as keyof typeof matrixData].color}
                  active={true}
                />
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 姝ラ璇存槑 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-400">
          <div className="flex items-center gap-2">
            <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
              {animationStep + 1}
            </div>
            <div className="text-sm font-medium text-purple-800">
              {currentStep.description}
            </div>
          </div>
        </div>

        {/* 缁村害楠岃瘉 */}
        {animationStep === 4 && (
          <div className="bg-green-50 rounded-lg p-3 border-l-4 border-green-400 animate-in slide-in-from-right">
            <div className="text-xs text-green-700">
              <strong>鉁?缁村害楠岃瘉锛?/strong><br/>
              ({M}脳{D}) @ ({D}脳{D}) @ ({D}脳1) + ({M}脳1) = <strong className="text-green-800">{M}脳1 鉁?/strong>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderVarianceFormula = () => {
    const steps = [
      { matrices: ['result'], operators: [], description: '缁撴灉锛氭潯浠舵柟宸?危_纬|蠂=x' },
      { matrices: ['危_纬纬'], operators: ['='], description: '绗?姝ワ細浠庡師鏂瑰樊 危_纬纬 寮€濮? },
      { matrices: ['危_纬纬', '危_纬蠂'], operators: ['=', '-'], description: '绗?姝ワ細鍑忓幓 危_纬蠂' },
      { matrices: ['危_纬纬', '危_纬蠂', '危_蠂蠂鈦宦?], operators: ['=', '-', '@'], description: '绗?姝ワ細涔樹互 危_蠂蠂鈦宦? },
      { matrices: ['危_纬纬', '危_纬蠂', '危_蠂蠂鈦宦?, '危_蠂纬'], operators: ['=', '-', '@', '@'], description: '绗?姝ワ細涔樹互 危_蠂纬' },
    ];

    const currentStep = steps[animationStep];
    const matrixData = {
      'result': { label: '危_纬|蠂=x', dim: `${M}脳${M}`, color: 'bg-purple-500' },
      '危_纬纬': { label: '危_纬纬', dim: `${M}脳${M}`, color: 'bg-green-500' },
      '危_纬蠂': { label: '危_纬蠂', dim: `${M}脳${D}`, color: 'bg-yellow-500' },
      '危_蠂蠂鈦宦?: { label: '危_蠂蠂鈦宦?, dim: `${D}脳${D}`, color: 'bg-blue-500' },
      '危_蠂纬': { label: '危_蠂纬', dim: `${D}脳${M}`, color: 'bg-yellow-400' },
    };

    return (
      <div className="space-y-4">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {currentStep.matrices.map((matrix, idx) => (
              <React.Fragment key={matrix + idx}>
                {idx > 0 && <OperatorSymbol symbol={currentStep.operators[idx - 1]} active={true} />}
                <MatrixBox
                  label={matrixData[matrix as keyof typeof matrixData].label}
                  dim={matrixData[matrix as keyof typeof matrixData].dim}
                  color={matrixData[matrix as keyof typeof matrixData].color}
                  active={true}
                />
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-l-4 border-indigo-400">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
              {animationStep + 1}
            </div>
            <div className="text-sm font-medium text-indigo-800">
              {currentStep.description}
            </div>
          </div>
        </div>

        {animationStep === 4 && (
          <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400 animate-in slide-in-from-right">
            <div className="text-xs text-blue-700">
              <strong>鉁?缁村害楠岃瘉锛?/strong><br/>
              ({M}脳{M}) - ({M}脳{D}) @ ({D}脳{D}) @ ({D}脳{M}) = <strong className="text-blue-800">{M}脳{M} 鉁?/strong><br/>
              <strong className="text-blue-800 mt-1 block">鍏抽敭鎬ц川锛氱粨鏋滀笉渚濊禆浜巟锛屾槸瀹氬€肩煩闃碉紒</strong>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-indigo-800 mb-2">馃幀 鐭╅樀杩愮畻鍔ㄧ敾婕旂ず鍣?/h3>
        <p className="text-sm text-indigo-600">瑙傜湅鏉′欢鏈熸湜鍜屾潯浠舵柟宸殑鐭╅樀杩愮畻鍒嗘灞曞紑</p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-bold text-purple-700 mb-2 block">
              閫夋嫨鍏紡
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => { setShowFormula('expectation'); setAnimationStep(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  showFormula === 'expectation'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                鏉′欢鏈熸湜 渭
              </button>
              <button
                onClick={() => { setShowFormula('variance'); setAnimationStep(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  showFormula === 'variance'
                    ? 'bg-purple-500 text-white shadow-lg'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                鏉′欢鏂瑰樊 危
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-indigo-700 mb-2 block">
              鍔ㄧ敾閫熷害: {speed}x
            </label>
            <Slider
              value={[speed]}
              onValueChange={(val) => setSpeed(val[0])}
              min={0.5}
              max={3}
              step={0.5}
              className="mb-2"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
              isPlaying
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isPlaying ? '鈴?鏆傚仠' : '鈻?鎾斁'}
          </button>
          <button
            onClick={() => setAnimationStep((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            鈫?涓婁竴姝?
          </button>
          <button
            onClick={() => setAnimationStep((prev) => Math.min(4, prev + 1))}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            涓嬩竴姝?鈫?
          </button>
          <button
            onClick={() => setAnimationStep(0)}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            馃攧 閲嶇疆
          </button>
        </div>
      </div>

      {/* 鍏紡鍔ㄧ敾 */}
      {showFormula === 'expectation' ? renderExpectationFormula() : renderVarianceFormula()}

      {/* 瀹屾暣鍏紡灞曠ず */}
      <div className="mt-6 bg-white rounded-xl p-4 shadow-sm">
        <div className="text-sm font-bold text-slate-700 mb-2">瀹屾暣鍏紡锛?/div>
        {showFormula === 'expectation' ? (
          <div className="font-mono text-center text-sm bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3">
            渭<sub>纬|蠂=x</sub> = 危<sub>纬蠂</sub> 危<sub>蠂蠂</sub><sup>-1</sup> (x - 渭<sub>蠂</sub>) + 渭<sub>纬</sub>
          </div>
        ) : (
          <div className="font-mono text-center text-sm bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3">
            危<sub>纬|蠂=x</sub> = 危<sub>纬纬</sub> - 危<sub>纬蠂</sub> 危<sub>蠂蠂</sub><sup>-1</sup> 危<sub>蠂纬</sub>
          </div>
        )}
      </div>

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
        <div className="text-xs text-indigo-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鐐瑰嚮"鏉′欢鏈熸湜渭"鎴?鏉′欢鏂瑰樊危"鍒囨崲涓嶅悓鍏紡<br/>
          鈥?鐐瑰嚮"鎾斁"瑙傜湅鑷姩婕旂ず锛屾垨鐢?涓婁竴姝?涓嬩竴姝?鎵嬪姩鎺у埗<br/>
          鈥?璋冩暣閫熷害婊戝潡鏀瑰彉鍔ㄧ敾鎾斁閫熷害<br/>
          鈥?瑙傚療姣忎竴姝ョ殑缁村害鍙樺寲锛岀悊瑙ｇ煩闃典箻娉曞浣曡繘琛?
        </div>
      </div>
    </div>
  );
}
