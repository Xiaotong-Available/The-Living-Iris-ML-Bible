'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Brain, Search, Smartphone, Home, Bed, Bath, Sofa, Coffee, BookOpen, Lightbulb } from 'lucide-react';

interface Location {
  name: string;
  icon: React.ReactNode;
  initialPrior: number;
  evidenceStrength: number;
}

export default function BayesianBrainPlay() {
  const [step, setStep] = useState(0);
  const [viewMode, setViewMode] = useState<'concept' | 'phone' | 'learning'>('concept');
  
  const locations: Location[] = [
    { name: '搴婂ご', icon: <Bed className="w-6 h-6" />, initialPrior: 0.35, evidenceStrength: 0.8 },
    { name: '鍗敓闂?, icon: <Bath className="w-6 h-6" />, initialPrior: 0.25, evidenceStrength: 0.6 },
    { name: '娌欏彂', icon: <Sofa className="w-6 h-6" />, initialPrior: 0.20, evidenceStrength: 0.7 },
    { name: '鍘ㄦ埧', icon: <Coffee className="w-6 h-6" />, initialPrior: 0.10, evidenceStrength: 0.3 },
    { name: '涔︽埧', icon: <BookOpen className="w-6 h-6" />, initialPrior: 0.10, evidenceStrength: 0.4 },
  ];

  const maxSteps = 3;

  const calculatePosterior = (location: Location, currentStep: number): number => {
    if (currentStep === 0) return location.initialPrior;
    
    // Simulate Bayesian update: posterior 鈭?likelihood 脳 prior
    const likelihood = location.name === '搴婂ご' ? 
      Math.pow(location.evidenceStrength, currentStep) : 
      Math.pow(1 - location.evidenceStrength, currentStep * 0.5);
    
    const rawPosterior = location.initialPrior * likelihood;
    return rawPosterior;
  };

  const getPosteriors = (currentStep: number) => {
    const posteriors = locations.map(loc => calculatePosterior(loc, currentStep));
    const sum = posteriors.reduce((a, b) => a + b, 0);
    return posteriors.map(p => p / sum);
  };

  const currentPosteriors = getPosteriors(step);
  const maxPosterior = Math.max(...currentPosteriors);

  const searchSteps = [
    { step: 0, action: '鍒濆鐘舵€?, thought: '鍩轰簬鏃ュ父缁忛獙锛屾墜鏈烘渶鍙兘鍦ㄥ摢锛?, color: 'bg-slate-100' },
    { step: 1, action: '搴婂ご娌℃壘鍒?, thought: '鏇存柊姒傜巼锛氭帓闄ゅ簥澶达紝鍗敓闂村彲鑳芥€т笂鍗?, color: 'bg-blue-100' },
    { step: 2, action: '鍗敓闂存病鎵惧埌', thought: '鍐嶆鏇存柊锛氭矙鍙戝彲鑳芥€уぇ骞呬笂鍗?, color: 'bg-purple-100' },
    { step: 3, action: '娌欏彂涓婃壘鍒帮紒', thought: '璐濆彾鏂帹鏂垚鍔燂紒', color: 'bg-green-100' },
  ];

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Brain className="w-6 h-6 text-indigo-600" />
          璐濆彾鏂帹鏂細浜鸿剳鐨勬€濈淮鏂瑰紡
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* View Mode Selector */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode('concept')}
            variant={viewMode === 'concept' ? 'default' : 'outline'}
            size="sm"
          >
            <Lightbulb className="w-4 h-4 mr-1" />
            姒傚康鍥?
          </Button>
          <Button
            onClick={() => setViewMode('phone')}
            variant={viewMode === 'phone' ? 'default' : 'outline'}
            size="sm"
          >
            <Search className="w-4 h-4 mr-1" />
            鎵炬墜鏈虹ず渚?
          </Button>
          <Button
            onClick={() => setViewMode('learning')}
            variant={viewMode === 'learning' ? 'default' : 'outline'}
            size="sm"
          >
            <Brain className="w-4 h-4 mr-1" />
            杩唬瀛︿範
          </Button>
        </div>

        {/* Concept View: Brain as Bayesian Machine */}
        {viewMode === 'concept' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
              <div className="text-center mb-8">
                <Brain className="w-16 h-16 mx-auto text-indigo-600 mb-4" />
                <h3 className="text-lg font-bold text-indigo-900 mb-2">
                  浜鸿剳锛氫竴鍙拌礉鍙舵柉鎺ㄦ柇鏈哄櫒
                </h3>
                <p className="text-sm text-indigo-700">
                  鍦ㄤ互寰€鐨勭粡楠岋紙鍏堥獙姒傜巼锛夊熀纭€涓婏紝缁撳悎鏂扮殑鏁版嵁锛屽緱鍒版柊鐨勬鐜囷紙鍚庨獙姒傜巼锛?
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">馃</span>
                    </div>
                    <h4 className="font-bold text-blue-900">鍏堥獙姒傜巼</h4>
                    <p className="text-xs text-blue-600 mt-1">Prior</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>鈥?鏃ュ父缁忛獙绉疮</p>
                    <p>鈥?涓昏淇″康</p>
                    <p>鈥?鍘嗗彶鏁版嵁</p>
                    <p>鈥?棰嗗煙鐭ヨ瘑</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">馃搳</span>
                    </div>
                    <h4 className="font-bold text-green-900">鏂版暟鎹?/h4>
                    <p className="text-xs text-green-600 mt-1">Data</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>鈥?褰撳墠瑙傚療</p>
                    <p>鈥?瀹炴椂杈撳叆</p>
                    <p>鈥?鐜鍙嶉</p>
                    <p>鈥?浼肩劧淇℃伅</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">馃幆</span>
                    </div>
                    <h4 className="font-bold text-purple-900">鍚庨獙姒傜巼</h4>
                    <p className="text-xs text-purple-600 mt-1">Posterior</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>鈥?鏇存柊鍚庣殑淇″康</p>
                    <p>鈥?铻嶅悎缁忛獙涓庢暟鎹?/p>
                    <p>鈥?鏂扮殑璁ょ煡</p>
                    <p>鈥?涓嬩竴娆″厛楠?/p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-lg p-4">
                <div className="flex items-center justify-center gap-4 text-sm font-mono">
                  <span className="text-purple-700">鍚庨獙</span>
                  <span className="text-slate-400">鈭?/span>
                  <span className="text-green-700">浼肩劧</span>
                  <span className="text-slate-400">脳</span>
                  <span className="text-blue-700">鍏堥獙</span>
                </div>
                <div className="text-center text-xs text-slate-500 mt-2">
                  Posterior 鈭?Likelihood 脳 Prior
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-blue-900 mb-2 text-sm">馃 璐濆彾鏂娲?/h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?鍙傛暟鏄殢鏈哄彉閲忥紝鏈夊垎甯?/p>
                  <p>鈥?鑰冭檻鍏堥獙鐭ヨ瘑鍜岀粡楠?/p>
                  <p>鈥?缁撴灉鏄鐜囧垎甯?/p>
                  <p>鈥?灏忔牱鏈椂鏇村彲闈?/p>
                  <p>鈥?鍙互杩唬鏇存柊</p>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-4">
                <h4 className="font-bold text-orange-900 mb-2 text-sm">馃搳 棰戠巼瀛︽淳</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?鍙傛暟鏄浐瀹氭湭鐭ュ€?/p>
                  <p>鈥?鍙緷璧栨牱鏈暟鎹?/p>
                  <p>鈥?缁撴灉鏄偣浼拌</p>
                  <p>鈥?闇€瑕佸ぇ鏍锋湰</p>
                  <p>鈥?鍦版寮忔悳绱?/p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Phone Search Example */}
        {viewMode === 'phone' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Smartphone className="w-8 h-8 text-blue-600" />
                <div>
                  <h3 className="font-bold text-blue-900">鎵炬墜鏈虹殑璐濆彾鏂帹鏂?/h3>
                  <p className="text-sm text-blue-600">鍩轰簬缁忛獙 + 鏈€鏂版暟鎹紝涓嶆柇鏇存柊鏈€鍙兘浣嶇疆</p>
                </div>
              </div>

              {/* Step Control */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-sm font-medium text-slate-700">鎼滅储姝ラ:</span>
                  <Slider
                    value={[step]}
                    onValueChange={(v) => setStep(v[0])}
                    min={0}
                    max={maxSteps}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-bold text-indigo-600 min-w-[80px]">
                    姝ラ {step}/{maxSteps}
                  </span>
                </div>
                <div className={`${searchSteps[step].color} rounded-lg p-3 text-sm`}>
                  <div className="font-bold text-slate-800">{searchSteps[step].action}</div>
                  <div className="text-slate-600 text-xs mt-1">{searchSteps[step].thought}</div>
                </div>
              </div>

              {/* Location Probabilities */}
              <div className="space-y-3">
                {locations.map((location, idx) => {
                  const probability = currentPosteriors[idx];
                  const isMax = probability === maxPosterior && step > 0;
                  
                  return (
                    <div
                      key={location.name}
                      className={`bg-white rounded-lg p-4 transition-all ${
                        isMax ? 'ring-2 ring-green-500 shadow-lg' : 'shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`${isMax ? 'text-green-600' : 'text-slate-600'}`}>
                            {location.icon}
                          </div>
                          <span className={`font-medium ${isMax ? 'text-green-900' : 'text-slate-700'}`}>
                            {location.name}
                          </span>
                          {isMax && step < maxSteps && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                              鏈€鍙兘
                            </span>
                          )}
                          {isMax && step === maxSteps && (
                            <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">
                              鉁?鎵惧埌浜嗭紒
                            </span>
                          )}
                        </div>
                        <span className={`text-sm font-bold ${isMax ? 'text-green-600' : 'text-slate-600'}`}>
                          {(probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            isMax ? 'bg-green-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${probability * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-lg p-4">
                <h4 className="font-bold text-indigo-900 mb-2 text-sm">馃幆 璐濆彾鏂帹鏂紭鍔?/h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?鍒╃敤鍘嗗彶缁忛獙锛堝厛楠岋級</p>
                  <p>鈥?缁撳悎鏈€鏂颁俊鎭紙鏁版嵁锛?/p>
                  <p>鈥?缁欏嚭姒傜巼鍒嗗竷锛屼笉鏄崟鐐?/p>
                  <p>鈥?鍙互杩唬鏇存柊</p>
                  <p>鈥?绗﹀悎浜虹被鎬濈淮鏂瑰紡</p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">鈿狅笍 棰戠巼娲惧仛娉?/h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?涓嶈€冭檻缁忛獙</p>
                  <p>鈥?鍙緷璧栧綋鍓嶆暟鎹?/p>
                  <p>鈥?濡傚悓鎵湴鏈哄櫒浜?/p>
                  <p>鈥?鍦版寮忛€愮偣鎵弿</p>
                  <p>鈥?鏁堢巼杈冧綆</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Iterative Learning View */}
        {viewMode === 'learning' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-purple-900 mb-2">
                  杩唬寮忚礉鍙舵柉瀛︿範
                </h3>
                <p className="text-sm text-purple-600">
                  鍚庨獙姒傜巼 鈫?鏂扮殑鍏堥獙姒傜巼 鈫?鏂扮殑鍚庨獙姒傜巼 ...
                </p>
              </div>

              <div className="space-y-4">
                {/* Iteration 0 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">杩唬 0</div>
                      <div className="font-bold text-blue-700">鍏堥獙</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-blue-100 rounded p-3 text-xs text-blue-900">
                        <strong>鍒濆缁忛獙锛?/strong>鏃ュ涓€鏃ユ壘鎵嬫満鐨勫巻鍙茬粡楠?
                        <div className="mt-1 text-blue-700">鈫?搴婂ご (35%), 鍗敓闂?(25%), 娌欏彂 (20%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">鈫?/div>
                </div>

                {/* Iteration 1 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">杩唬 1</div>
                      <div className="font-bold text-green-700">鏁版嵁</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-green-100 rounded p-3 text-xs text-green-900">
                        <strong>鏂版暟鎹細</strong>鏄ㄦ櫄鐫″墠鍦ㄥ簥涓婂埛鎵嬫満
                        <div className="mt-1 text-green-700">鈫?搴婂ご鍙兘鎬ф渶楂?/div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="bg-purple-100 rounded-lg px-4 py-2 text-xs font-mono text-purple-700">
                    璐濆彾鏂畾鐞嗭細鍚庨獙 鈭?浼肩劧 脳 鍏堥獙
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-purple-700">鍚庨獙</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 rounded p-3 text-xs text-purple-900">
                        <strong>鏇存柊鍚庯細</strong>搴婂ご姒傜巼澶у箙涓婂崌
                        <div className="mt-1 text-purple-700">鈫?搴婂ご (50%), 娌欏彂 (20%), 鍗敓闂?(15%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">鈫?/div>
                </div>

                {/* Iteration 2 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">杩唬 2</div>
                      <div className="font-bold text-blue-700">鏂板厛楠?/div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-blue-100 rounded p-3 text-xs text-blue-900">
                        <strong>鍓嶄竴娆″悗楠岋細</strong>鍙樻垚鏂扮殑鍏堥獙
                        <div className="mt-1 text-blue-700">鈫?搴婂ご (50%), 娌欏彂 (20%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">鈫?/div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-green-700">鏂版暟鎹?/div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-green-100 rounded p-3 text-xs text-green-900">
                        <strong>鏂拌瀵燂細</strong>搴婂ご娌℃壘鍒帮紒
                        <div className="mt-1 text-green-700">鈫?鎺掗櫎搴婂ご锛屽叾浠栦綅缃鐜囦笂鍗?/div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="bg-purple-100 rounded-lg px-4 py-2 text-xs font-mono text-purple-700">
                    鍐嶆搴旂敤璐濆彾鏂畾鐞?
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-purple-700">鏂板悗楠?/div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 rounded p-3 text-xs text-purple-900">
                        <strong>鍐嶆鏇存柊锛?/strong>娌欏彂鍙兘鎬ф渶楂?
                        <div className="mt-1 text-purple-700">鈫?娌欏彂 (45%), 鍗敓闂?(30%), 鍘ㄦ埧 (15%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-xl text-slate-400">...</div>
                </div>

                <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-2">馃帀</div>
                  <div className="font-bold text-green-900">寰幆寰€澶嶏紝鐩村埌鎵惧埌鎵嬫満锛?/div>
                  <div className="text-xs text-green-700 mt-1">
                    姣忎竴娆＄殑鍚庨獙閮芥垚涓轰笅涓€娆＄殑鍏堥獙
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-lg p-4">
              <h4 className="font-bold text-indigo-900 mb-3 text-sm">馃挕 鍏抽敭娲炲療</h4>
              <div className="grid md:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="bg-white rounded p-3">
                  <strong className="text-indigo-700">涓汉瀛︿範锛?/strong>
                  <p className="mt-1">浜虹敓鏉ュ氨鏄?瀛︿範鏈哄櫒"锛岄€氳繃涓嶆柇瀛︿範锛堟暟鎹緭鍏ワ級锛屾洿鏂板涓栫晫鐨勮鐭ワ紙鏇存柊妯″瀷鍙傛暟锛?/p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-purple-700">浜虹被杩涙锛?/strong>
                  <p className="mt-1">鍦ㄦ柊鏁版嵁褰卞搷涓嬶紝浜虹被涓€娆℃鍒涢€犮€佹帹缈汇€侀噸鏋勭煡璇嗕綋绯伙紝鎺ㄥ姩璁ょ煡杩涙</p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-blue-700">绉戝鍙戝睍锛?/strong>
                  <p className="mt-1">浠庡湴蹇冭鍒版棩蹇冭锛屼粠鐗涢】鍔涘鍒扮浉瀵硅锛岄兘鏄礉鍙舵柉鎺ㄦ柇鐨勮繃绋?/p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-green-700">鎸佺画鏇存柊锛?/strong>
                  <p className="mt-1">鍚庨獙鍙互浣滀负鏂扮殑鍏堥獙锛岀煡璇嗕綋绯诲惊鐜凯浠ｏ紝姘镐笉鍋滄</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            馃幆 璐濆彾鏂帹鏂牳蹇冩€濇兂
          </h4>
          <div className="grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">馃</div>
              <strong className="text-blue-700">鏇磋创鍚堜汉鑴?/strong>
              <p className="text-slate-600 mt-1">浜鸿剳杩愪綔鏂瑰紡灏辨槸璐濆彾鏂帹鏂?/p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">馃攧</div>
              <strong className="text-purple-700">杩唬鏇存柊</strong>
              <p className="text-slate-600 mt-1">鍚庨獙鍙樺厛楠岋紝鎸佺画瀛︿範杩涘寲</p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">馃搳</div>
              <strong className="text-green-700">鏁村悎淇℃伅</strong>
              <p className="text-slate-600 mt-1">缁忛獙 + 鏁版嵁 = 鏅烘収鍐崇瓥</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
