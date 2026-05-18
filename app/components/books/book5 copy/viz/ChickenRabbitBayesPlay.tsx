'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw, Rabbit, Bird } from 'lucide-react';

// Beta distribution PDF
const betaPDF = (x: number, alpha: number, beta: number): number => {
  if (x <= 0 || x >= 1) return 0;
  const logBeta = (a: number, b: number) => {
    // Stirling approximation for log(gamma)
    const logGamma = (z: number) => {
      return (z - 0.5) * Math.log(z) - z + 0.5 * Math.log(2 * Math.PI);
    };
    return logGamma(a) + logGamma(b) - logGamma(a + b);
  };
  
  const logPDF = (alpha - 1) * Math.log(x) + (beta - 1) * Math.log(1 - x) - logBeta(alpha, beta);
  return Math.exp(logPDF);
};

export default function ChickenRabbitBayesPlay() {
  const [viewMode, setViewMode] = useState<'simulation' | 'prior' | 'likelihood' | 'posterior' | 'evolution'>('simulation');
  const [samples, setSamples] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [trueRatio, setTrueRatio] = useState(0.45);
  const [maxSamples, setMaxSamples] = useState(200);

  const rabbits = samples.filter(s => s === 1).length;
  const chickens = samples.length - rabbits;
  const currentRatio = samples.length > 0 ? rabbits / samples.length : 0;

  // Posterior is Beta(rabbits + 1, chickens + 1)
  const posteriorAlpha = rabbits + 1;
  const posteriorBeta = chickens + 1;

  // Generate Beta distribution data
  const generateBetaData = (alpha: number, beta: number, points = 100) => {
    const data = [];
    for (let i = 0; i <= points; i++) {
      const theta = i / points;
      const value = betaPDF(theta, alpha, beta);
      data.push({ theta, value });
    }
    return data;
  };

  const priorData = generateBetaData(1, 1);
  const posteriorData = generateBetaData(posteriorAlpha, posteriorBeta);

  useEffect(() => {
    if (!isPlaying || samples.length >= maxSamples) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      const newSample = Math.random() < trueRatio ? 1 : 0;
      setSamples(prev => [...prev, newSample]);
    }, 1000 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, samples, speed, trueRatio, maxSamples]);

  const reset = () => {
    setSamples([]);
    setIsPlaying(false);
  };

  const addManualSample = (isRabbit: boolean) => {
    if (samples.length < maxSamples) {
      setSamples(prev => [...prev, isRabbit ? 1 : 0]);
    }
  };

  const SimpleBetaPlot = ({ data, color, showTrueValue = false }: { data: { theta: number; value: number }[], color: string, showTrueValue?: boolean }) => {
    const maxValue = Math.max(...data.map(d => d.value), 0.1);
    const height = 150;
    const width = 400;
    
    return (
      <svg width={width} height={height} className="border border-slate-200 rounded bg-white">
        {/* Grid */}
        <line x1="0" y1={height} x2={width} y2={height} stroke="#e2e8f0" strokeWidth="2" />
        <line x1="0" y1="0" x2="0" y2={height} stroke="#e2e8f0" strokeWidth="2" />
        
        {/* Curve */}
        <polyline
          points={data.map((d, i) => 
            `${(d.theta) * width},${height - (d.value / maxValue) * (height - 20)}`
          ).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
        />
        
        {/* True value line */}
        {showTrueValue && (
          <line
            x1={trueRatio * width}
            y1="0"
            x2={trueRatio * width}
            y2={height}
            stroke="#ef4444"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
        )}
        
        {/* Current ratio line */}
        {samples.length > 0 && (
          <line
            x1={currentRatio * width}
            y1="0"
            x2={currentRatio * width}
            y2={height}
            stroke="#10b981"
            strokeWidth="2"
          />
        )}
        
        {/* Labels */}
        <text x="5" y="15" fontSize="12" fill="#64748b">f(胃)</text>
        <text x={width - 20} y={height - 5} fontSize="12" fill="#64748b">胃</text>
        <text x={width / 2} y={height - 5} fontSize="12" fill="#64748b" textAnchor="middle">0.5</text>
        <text x="5" y={height - 5} fontSize="12" fill="#64748b">0</text>
        <text x={width - 5} y={height - 5} fontSize="12" fill="#64748b" textAnchor="end">1</text>
      </svg>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Rabbit className="w-6 h-6 text-indigo-600" />
          璧板湴楦″厰锛氭瘮渚嬪畬鍏ㄤ笉纭畾
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Mode Selector */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode('simulation')}
            variant={viewMode === 'simulation' ? 'default' : 'outline'}
            size="sm"
          >
            <Play className="w-4 h-4 mr-1" />
            钂欑壒鍗℃礇妯℃嫙
          </Button>
          <Button
            onClick={() => setViewMode('prior')}
            variant={viewMode === 'prior' ? 'default' : 'outline'}
            size="sm"
          >
            鍏堥獙鍒嗗竷
          </Button>
          <Button
            onClick={() => setViewMode('likelihood')}
            variant={viewMode === 'likelihood' ? 'default' : 'outline'}
            size="sm"
          >
            浼肩劧鍑芥暟
          </Button>
          <Button
            onClick={() => setViewMode('posterior')}
            variant={viewMode === 'posterior' ? 'default' : 'outline'}
            size="sm"
          >
            鍚庨獙鍒嗗竷
          </Button>
          <Button
            onClick={() => setViewMode('evolution')}
            variant={viewMode === 'evolution' ? 'default' : 'outline'}
            size="sm"
          >
            婕斿寲杩囩▼
          </Button>
        </div>

        {/* Simulation Mode */}
        {viewMode === 'simulation' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-indigo-900 mb-4">
                璐濆彾鏂帹鏂挋鐗瑰崱娲涙ā鎷?
              </h3>

              {/* Controls */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">鐪熷疄鍏斿瓙姣斾緥 胃</div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[trueRatio]}
                      onValueChange={(v) => setTrueRatio(v[0])}
                      min={0}
                      max={1}
                      step={0.01}
                      className="flex-1"
                      disabled={samples.length > 0}
                    />
                    <span className="text-lg font-bold text-indigo-600 min-w-[60px]">
                      {(trueRatio * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">鎶芥牱閫熷害</div>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[speed]}
                      onValueChange={(v) => setSpeed(v[0])}
                      min={1}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm font-medium text-slate-600 min-w-[60px]">
                      {speed}/s
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mb-6">
                <Button
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={samples.length >= maxSamples}
                  variant={isPlaying ? 'destructive' : 'default'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                  {isPlaying ? '鏆傚仠' : '寮€濮?}
                </Button>
                <Button onClick={reset} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-1" />
                  閲嶇疆
                </Button>
                <Button onClick={() => addManualSample(false)} variant="outline" disabled={samples.length >= maxSamples}>
                  <Bird className="w-4 h-4 mr-1" />
                  鎶撳埌楦?
                </Button>
                <Button onClick={() => addManualSample(true)} variant="outline" disabled={samples.length >= maxSamples}>
                  <Rabbit className="w-4 h-4 mr-1" />
                  鎶撳埌鍏?
                </Button>
              </div>

              {/* Stats */}
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-indigo-600">{samples.length}</div>
                  <div className="text-xs text-slate-600">鎬绘牱鏈暟 n</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{rabbits}</div>
                  <div className="text-xs text-slate-600">鍏斿瓙鏁?s</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{chickens}</div>
                  <div className="text-xs text-slate-600">楦℃暟 n-s</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {samples.length > 0 ? (currentRatio * 100).toFixed(1) : '-'}%
                  </div>
                  <div className="text-xs text-slate-600">瑙傛祴姣斾緥</div>
                </div>
              </div>

              {/* Sample Visualization */}
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="text-sm font-medium text-slate-700 mb-2">
                  鎶芥牱缁撴灉锛堢孩鐐?楦★紝钃濈偣=鍏旓級
                </div>
                <div className="flex flex-wrap gap-1">
                  {samples.map((sample, idx) => (
                    <div
                      key={idx}
                      className={`w-3 h-3 rounded-full ${sample === 1 ? 'bg-blue-500' : 'bg-red-500'}`}
                      title={`#${idx + 1}: ${sample === 1 ? '鍏? : '楦?}`}
                    />
                  ))}
                </div>
              </div>

              {/* Posterior Plot */}
              {samples.length > 0 && (
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">
                    鍚庨獙鍒嗗竷 Beta({posteriorAlpha}, {posteriorBeta})
                  </div>
                  <div className="flex justify-center">
                    <SimpleBetaPlot data={posteriorData} color="#8b5cf6" showTrueValue={true} />
                  </div>
                  <div className="text-xs text-slate-500 mt-2 text-center">
                    <span className="text-red-500">铏氱嚎</span> = 鐪熷疄鍊?({(trueRatio * 100).toFixed(0)}%) | 
                    <span className="text-green-500 ml-2">瀹炵嚎</span> = 瑙傛祴鍊?({(currentRatio * 100).toFixed(1)}%)
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Prior Distribution */}
        {viewMode === 'prior' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-800 mb-4">鍏堥獙鍒嗗竷 Uniform(0,1)</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-blue-700">
                  鍐滃か瀹屽叏涓嶇‘瀹氶浮鍏旂殑姣斾緥锛屾垜浠€夋嫨<strong>杩炵画鍧囧寑鍒嗗竷 Uniform(0, 1)</strong> 涓哄厛楠屽垎甯冦€?
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>螛</sub>(胃) = 1, 胃 鈭?[0,1]
                  </div>
                  <div className="text-xs text-center text-blue-700">
                    鍏紡(7)锛氬潎鍖€鍏堥獙
                  </div>
                </div>

                <div className="flex justify-center">
                  <SimpleBetaPlot data={priorData} color="#3b82f6" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">鍚箟</div>
                    <div className="text-xs text-blue-700">
                      鈥?鍏斿瓙姣斾緥胃鍙互鏄痆0,1]浠绘剰鍊?br/>
                      鈥?鎵€鏈夊彲鑳芥€х浉鍚?br/>
                      鈥?瀹屽叏涓嶇‘瀹?br/>
                      鈥?鏃犱俊鎭厛楠?
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded p-4">
                    <div className="font-bold text-indigo-800 mb-2 text-sm">鐗规畩鎬?/div>
                    <div className="text-xs text-indigo-700">
                      鈥?Uniform(0,1) = Beta(1,1)<br/>
                      鈥?骞冲潶鍒嗗竷<br/>
                      鈥?鍏堥獙涓嶆彁渚涗俊鎭?br/>
                      鈥?瀹屽叏渚濊禆鏁版嵁
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                  <strong>馃挕 鏃犱俊鎭厛楠岋細</strong>
                  娌℃湁鍏堥獙淇℃伅锛屾垨鑰呭厛楠屽垎甯冧笉娓呮锛屼篃涓嶈绱э紒
                  鎴戜滑鍙互鐢ㄥ父鏁版垨鍧囧寑鍒嗗竷浣滀负鍏堥獙鍒嗗竷銆?
                  杩欑鎯呭喌涔熷彨<strong>鏃犱俊鎭厛楠?(uninformative prior)</strong>銆?
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Likelihood */}
        {viewMode === 'likelihood' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-green-800 mb-4">浼肩劧鍑芥暟锛氫集鍔埄鍒嗗竷</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-green-700">
                  缁欏畾 螛 = 胃 鏉′欢涓嬶紝X鈧? X鈧? ..., X<sub>n</sub> 鏈嶄粠 <strong>IID 鐨勪集鍔埄鍒嗗竷 Bernoulli(胃)</strong>銆?
                </div>

                <div className="bg-green-50 rounded p-4 space-y-2">
                  <div className="font-mono text-sm">
                    f<sub>X<sub>i</sub>|螛</sub>(x<sub>i</sub>|胃) = 胃<sup>x<sub>i</sub></sup>(1-胃)<sup>1-x<sub>i</sub></sup>
                  </div>
                  <div className="text-xs text-center text-green-700">
                    鍏紡(8)锛氬崟娆℃娊鏍风殑浼肩劧
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">绗﹀彿璇存槑</div>
                    <div className="text-xs text-green-700">
                      鈥?胃锛氬厰瀛愭瘮渚嬶紝[0,1]<br/>
                      鈥?1-胃锛氶浮鐨勬瘮渚?br/>
                      鈥?x<sub>i</sub> = 0锛氭姄鍒伴浮<br/>
                      鈥?x<sub>i</sub> = 1锛氭姄鍒板厰<br/>
                      鈥?胃鏄湭鐭ラ噺
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">IID鍋囪</div>
                    <div className="text-xs text-emerald-700">
                      鈥?鐙珛鍚屽垎甯?br/>
                      鈥?姣忔鎶芥牱鐙珛<br/>
                      鈥?鏈嶄粠鍚屼竴鍒嗗竷<br/>
                      鈥?蹇界暐瀵规€讳綋褰卞搷<br/>
                      鈥?浼姫鍒╄繃绋?
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">鑱斿悎浼肩劧</div>
                  <div className="font-mono text-xs mb-2">
                    f(x鈧?...,x<sub>n</sub>,胃) = 胃<sup>s</sup>(1-胃)<sup>n-s</sup>
                  </div>
                  <div className="text-xs text-green-700">
                    鍏朵腑 s = 危x<sub>i</sub> 鏄痭娆℃娊鍙栦腑鍏斿瓙鐨勬€绘暟
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Posterior */}
        {viewMode === 'posterior' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-800 mb-4">鍚庨獙鍒嗗竷 Beta(s+1, n-s+1)</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-purple-700">
                  鍒╃敤璐濆彾鏂畾鐞嗘暣鍚?鍏堥獙姒傜巼 + 鏍锋湰鏁版嵁"寰楀埌<strong>鍚庨獙姒傜巼涓?Beta(s+1, n-s+1) 鍒嗗竷</strong>銆?
                </div>

                <div className="bg-purple-50 rounded p-4 space-y-3">
                  <div>
                    <div className="font-mono text-xs">
                      f<sub>螛|X</sub>(胃|x) = [胃<sup>s</sup>(1-胃)<sup>n-s</sup>] / B(s+1, n-s+1)
                    </div>
                    <div className="text-xs text-center text-purple-700 mt-1">
                      鍏紡(14)锛氬悗楠屽垎甯?
                    </div>
                  </div>
                  
                  <div className="text-center text-purple-400">=</div>
                  
                  <div>
                    <div className="font-mono text-xs">
                      Beta(s+1, n-s+1)
                    </div>
                    <div className="text-xs text-center text-purple-700 mt-1">
                      鍚庨獙鏄疊eta鍒嗗竷锛?
                    </div>
                  </div>
                </div>

                {samples.length > 0 ? (
                  <div className="flex justify-center">
                    <SimpleBetaPlot data={posteriorData} color="#a855f7" showTrueValue={true} />
                  </div>
                ) : (
                  <div className="bg-purple-100 rounded p-4 text-center text-purple-700 text-sm">
                    璇峰厛杩愯钂欑壒鍗℃礇妯℃嫙浠ヨ瀵熷悗楠屽垎甯?
                  </div>
                )}

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">Beta鍑芥暟</div>
                    <div className="text-xs text-purple-700">
                      B(s+1, n-s+1)<br/>
                      = s!路(n-s)!/(n+1)!<br/>
                      褰掍竴鍖栧父鏁?
                    </div>
                  </div>

                  <div className="bg-pink-50 rounded p-4">
                    <div className="font-bold text-pink-800 mb-2 text-sm">鎯婂鍙戠幇</div>
                    <div className="text-xs text-pink-700">
                      鍚庨獙鏄疊eta鍒嗗竷<br/>
                      鍏堥獙涔熸槸Beta(1,1)<br/>
                      鍏辫江鍏堥獙锛?
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">鍙傛暟鏇存柊</div>
                    <div className="text-xs text-purple-700">
                      伪: 1 鈫?s+1<br/>
                      尾: 1 鈫?n-s+1<br/>
                      鏁版嵁濉戦€犲悗楠?
                    </div>
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                  <strong>馃幆 鍏抽敭缁撹锛?/strong>
                  鍏堥獙 Uniform(0,1) = Beta(1,1) + 鏍锋湰(s, n-s) 鈫?鍚庨獙 Beta(s+1, n-s+1)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Evolution */}
        {viewMode === 'evolution' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4">鍚庨獙鍒嗗竷婕斿寲杩囩▼</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  瑙傚療闅忕潃鏍锋湰鏁版嵁涓嶆柇瀵煎叆锛?strong>鍚庨獙姒傜巼鍒嗗竷鏇茬嚎鐨勬笎鍙樿繃绋?/strong>銆?
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-amber-50 rounded p-4">
                    <div className="font-bold text-amber-800 mb-2 text-sm">馃搳 涓や釜缁嗚妭</div>
                    <div className="text-xs text-amber-700 space-y-2">
                      <div>
                        <strong>1. 鍒嗗竷鍙樼粏楂?/strong><br/>
                        鍚庨獙鏍囧噯宸笉鏂彉灏忋€?br/>
                        鏍锋湰澧炲锛屽姣斾緥瓒婂彂"纭俊"銆?
                      </div>
                      <div>
                        <strong>2. 宄板€奸€艰繎鐪熷€?/strong><br/>
                        鍚庨獙鏈€澶у€间綅缃€愭笎閫艰繎鐪熷疄姣斾緥銆?br/>
                        瑙傛祴姣斾緥瓒嬩簬绋冲畾銆?
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4">
                    <div className="font-bold text-orange-800 mb-2 text-sm">馃攧 杩唬鏇存柊</div>
                    <div className="text-xs text-orange-700 space-y-1">
                      鈥?姣忔鏂版暟鎹埌鏉?br/>
                      鈥?鍚庨獙鍒嗗竷鏇存柊<br/>
                      鈥?瓒婃潵瓒?纭俊"<br/>
                      鈥?鍒嗗竷瓒婃潵瓒婄獎<br/>
                      鈥?宄板€艰秺鏉ヨ秺鍑?br/>
                      鈥?鎸佺画瀛︿範杩囩▼
                    </div>
                  </div>
                </div>

                {samples.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex justify-center">
                      <SimpleBetaPlot data={posteriorData} color="#f59e0b" showTrueValue={true} />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-amber-50 rounded p-2">
                        <strong>鏍囧噯宸?</strong> {samples.length > 1 ? (Math.sqrt((posteriorAlpha * posteriorBeta) / ((posteriorAlpha + posteriorBeta) ** 2 * (posteriorAlpha + posteriorBeta + 1)))).toFixed(4) : '-'}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>浼楁暟:</strong> {samples.length > 2 ? ((posteriorAlpha - 1) / (posteriorAlpha + posteriorBeta - 2)).toFixed(4) : '-'}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>鍧囧€?</strong> {(posteriorAlpha / (posteriorAlpha + posteriorBeta)).toFixed(4)}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>鏍锋湰鏁?</strong> {samples.length}
                      </div>
                    </div>
                  </div>
                )}

                {samples.length === 0 && (
                  <div className="bg-amber-100 rounded p-4 text-center text-amber-700 text-sm">
                    璇峰厛杩愯钂欑壒鍗℃礇妯℃嫙浠ヨ瀵熸紨鍖栬繃绋?
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            馃幆 20.3鑺傛牳蹇冩€荤粨
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">鍏堥獙</div>
              <div className="text-slate-600">Uniform(0,1) = Beta(1,1)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">浼肩劧</div>
              <div className="text-slate-600">Bernoulli(胃) IID</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">鍚庨獙</div>
              <div className="text-slate-600">Beta(s+1, n-s+1)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-orange-700 mb-1">鐗圭偣</div>
              <div className="text-slate-600">鏃犱俊鎭厛楠?/div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
