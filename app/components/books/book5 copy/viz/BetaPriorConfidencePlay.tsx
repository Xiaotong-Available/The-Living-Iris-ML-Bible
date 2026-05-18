'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { TrendingUp, Settings, Layers, Play, Pause } from 'lucide-react';

// Beta distribution PDF
const betaPDF = (x: number, alpha: number, beta: number): number => {
  if (x <= 0 || x >= 1) return 0;
  const logGamma = (z: number) => {
    return (z - 0.5) * Math.log(z) - z + 0.5 * Math.log(2 * Math.PI);
  };
  const logBeta = (a: number, b: number) => {
    return logGamma(a) + logGamma(b) - logGamma(a + b);
  };
  const logPDF = (alpha - 1) * Math.log(x) + (beta - 1) * Math.log(1 - x) - logBeta(alpha, beta);
  return Math.exp(logPDF);
};

export default function BetaPriorConfidencePlay() {
  const [viewMode, setViewMode] = useState<'confidence' | 'comparison' | 'simulation' | 'blend'>('confidence');
  const [alpha, setAlpha] = useState(4);
  const [samples, setSamples] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trueRatio, setTrueRatio] = useState(0.45);

  const alphaValues = [0.5, 1, 2, 4, 8, 16];
  
  const rabbits = samples.filter(s => s === 1).length;
  const chickens = samples.length - rabbits;
  const n = samples.length;
  const s = rabbits;

  // Distributions
  const priorAlpha = alpha;
  const priorBeta = alpha;
  const posteriorAlpha = s + alpha;
  const posteriorBeta = (n - s) + alpha;
  const likelihoodAlpha = s + 1;
  const likelihoodBeta = (n - s) + 1;

  const generateBetaData = (a: number, b: number, points = 100) => {
    const data = [];
    for (let i = 0; i <= points; i++) {
      const theta = i / points;
      const value = betaPDF(theta, a, b);
      data.push({ theta, value });
    }
    return data;
  };

  const priorData = generateBetaData(priorAlpha, priorBeta);
  const posteriorData = generateBetaData(posteriorAlpha, posteriorBeta);
  const likelihoodData = n > 0 ? generateBetaData(likelihoodAlpha, likelihoodBeta) : [];

  // Beta distribution statistics
  const getMean = (a: number, b: number) => a / (a + b);
  const getMode = (a: number, b: number) => {
    if (a > 1 && b > 1) return (a - 1) / (a + b - 2);
    return 0.5;
  };
  const getVariance = (a: number, b: number) => (a * b) / ((a + b) ** 2 * (a + b + 1));
  const getStdDev = (a: number, b: number) => Math.sqrt(getVariance(a, b));

  useEffect(() => {
    if (!isPlaying || samples.length >= 200) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      const newSample = Math.random() < trueRatio ? 1 : 0;
      setSamples(prev => [...prev, newSample]);
    }, 100);
    return () => clearTimeout(timer);
  }, [isPlaying, samples, trueRatio]);

  const BetaPlot = ({ 
    data, 
    color, 
    label, 
    showMean = false,
    showMode = false,
    height = 150,
    width = 400
  }: { 
    data: { theta: number; value: number }[], 
    color: string, 
    label: string,
    showMean?: boolean,
    showMode?: boolean,
    height?: number,
    width?: number
  }) => {
    const maxValue = Math.max(...data.map(d => d.value), 0.1);
    
    return (
      <div className="bg-white rounded-lg p-4">
        <div className="text-xs font-medium text-slate-600 mb-2">{label}</div>
        <svg width={width} height={height} className="border border-slate-200 rounded">
          <line x1="0" y1={height} x2={width} y2={height} stroke="#e2e8f0" strokeWidth="2" />
          <line x1="0" y1="0" x2="0" y2={height} stroke="#e2e8f0" strokeWidth="2" />
          
          <polyline
            points={data.map((d, i) => 
              `${d.theta * width},${height - (d.value / maxValue) * (height - 20)}`
            ).join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          
          {showMean && (
            <line
              x1={0.5 * width}
              y1="0"
              x2={0.5 * width}
              y2={height}
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
          )}
          
          {showMode && data.length > 0 && (
            <line
              x1={0.5 * width}
              y1="0"
              x2={0.5 * width}
              y2={height}
              stroke="#ef4444"
              strokeWidth="2"
            />
          )}
          
          <text x={width / 2} y={height - 2} fontSize="10" fill="#64748b" textAnchor="middle">胃</text>
          <text x="5" y={height - 2} fontSize="10" fill="#64748b">0</text>
          <text x={width - 5} y={height - 2} fontSize="10" fill="#64748b" textAnchor="end">1</text>
        </svg>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Settings className="w-6 h-6 text-purple-600" />
          璧板湴楦″厰锛氬緢鍙兘涓€鍗婁竴鍗?
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Mode Selector */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode('confidence')}
            variant={viewMode === 'confidence' ? 'default' : 'outline'}
            size="sm"
          >
            <Settings className="w-4 h-4 mr-1" />
            纭俊绋嬪害
          </Button>
          <Button
            onClick={() => setViewMode('comparison')}
            variant={viewMode === 'comparison' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            鍏堥獙vs浼肩劧
          </Button>
          <Button
            onClick={() => setViewMode('simulation')}
            variant={viewMode === 'simulation' ? 'default' : 'outline'}
            size="sm"
          >
            <Play className="w-4 h-4 mr-1" />
            钂欑壒鍗℃礇
          </Button>
          <Button
            onClick={() => setViewMode('blend')}
            variant={viewMode === 'blend' ? 'default' : 'outline'}
            size="sm"
          >
            <Layers className="w-4 h-4 mr-1" />
            鍒嗗竷绯呭悎
          </Button>
        </div>

        {/* Confidence Mode */}
        {viewMode === 'confidence' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-800 mb-4">
                Beta(伪, 伪) 鍏堥獙鍒嗗竷锛氫笉鍚岀‘淇＄▼搴?
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-purple-700">
                  鍐滃か璁や负楦″厰姣斾緥<strong>鎺ヨ繎1:1</strong>锛屽嵆鍏斿瓙姣斾緥涓?strong>50%</strong>銆?
                  浣嗘槸瀵硅繖涓瘮渚嬬殑<strong>纭俊绋嬪害涓嶅悓</strong>銆?
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>螛</sub>(胃) = 胃<sup>伪-1</sup>(1-胃)<sup>伪-1</sup> / B(伪,伪)
                  </div>
                  <div className="text-xs text-center text-purple-700">
                    鍏紡(22)锛欱eta(伪, 伪) 鍏堥獙鍒嗗竷
                  </div>
                </div>

                {/* Alpha selector */}
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-slate-700 min-w-[100px]">鍙傛暟 伪:</span>
                    <Slider
                      value={[alpha]}
                      onValueChange={(v) => setAlpha(v[0])}
                      min={0.5}
                      max={16}
                      step={0.5}
                      className="flex-1"
                    />
                    <span className="text-lg font-bold text-purple-600 min-w-[60px]">
                      {alpha.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Plot */}
                <div className="flex justify-center">
                  <BetaPlot 
                    data={priorData} 
                    color="#a855f7" 
                    label={`Beta(${alpha}, ${alpha})`}
                    showMean={true}
                    width={500}
                    height={200}
                  />
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-purple-50 rounded p-2">
                    <strong>鍧囧€?</strong> {getMean(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>浼楁暟:</strong> {alpha > 1 ? getMode(alpha, alpha).toFixed(4) : 'N/A'}
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>鏍囧噯宸?</strong> {getStdDev(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>鏂瑰樊:</strong> {getVariance(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>瀵圭О鎬?</strong> Beta(伪,伪)
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>宄板€间綅缃?</strong> 胃 = 0.5
                  </div>
                </div>

                {/* Quick presets */}
                <div className="grid grid-cols-3 gap-2">
                  {alphaValues.map(val => (
                    <Button
                      key={val}
                      onClick={() => setAlpha(val)}
                      variant={alpha === val ? 'default' : 'outline'}
                      size="sm"
                    >
                      伪 = {val}
                    </Button>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">伪 {'<'} 1</div>
                    <div className="text-xs text-blue-700">
                      鐗瑰埆"娓呭"瑙傜偣<br/>
                      鍐滃満瑕佷箞閮芥槸楦?br/>
                      瑕佷箞閮芥槸鍏?br/>
                      涓ょ姒傜巼楂?
                    </div>
                  </div>

                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">伪 = 1</div>
                    <div className="text-xs text-green-700">
                      Uniform(0,1)<br/>
                      涓嶆寔绔嬪満<br/>
                      鏃犱俊鎭厛楠?br/>
                      瀹屽叏骞冲潶
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">伪 {'>'} 1</div>
                    <div className="text-xs text-purple-700">
                      纭俊姣斾緥1:1<br/>
                      伪瓒婂ぇ瓒婄‘淇?br/>
                      鍒嗗竷瓒婄粏楂?br/>
                      鏂瑰樊瓒婂皬
                    </div>
                  </div>
                </div>

                {/* Variance plot */}
                <div className="bg-white rounded p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">
                    鍥?6锛欱eta(伪, 伪) 鏂瑰樊闅忓弬鏁拔卞彉鍖?
                  </div>
                  <svg width="500" height="150" className="border border-slate-200 rounded">
                    {alphaValues.map((val, idx) => {
                      const variance = getVariance(val, val);
                      const x = (val / 16) * 500;
                      const y = 150 - variance * 1000;
                      return (
                        <g key={val}>
                          <circle cx={x} cy={y} r="4" fill="#a855f7" />
                          <text x={x} y="145" fontSize="10" fill="#64748b" textAnchor="middle">
                            {val}
                          </text>
                        </g>
                      );
                    })}
                    <polyline
                      points={alphaValues.map(val => {
                        const variance = getVariance(val, val);
                        const x = (val / 16) * 500;
                        const y = 150 - variance * 1000;
                        return `${x},${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="2"
                    />
                    <line x1="0" y1="150" x2="500" y2="150" stroke="#e2e8f0" strokeWidth="2" />
                    <text x="250" y="140" fontSize="12" fill="#64748b" textAnchor="middle">伪</text>
                    <text x="10" y="20" fontSize="12" fill="#64748b">鏂瑰樊</text>
                  </svg>
                  <div className="text-xs text-slate-500 mt-2">
                    伪瓒婂ぇ锛屾柟宸秺灏忥紝鍒嗗竷瓒婄粏楂橈紝纭俊搴﹁秺楂?
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comparison Mode */}
        {viewMode === 'comparison' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-indigo-800 mb-4">
                鍏堥獙 vs 浼肩劧瀵规瘮
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-indigo-700">
                  瀵规瘮<strong>鍏堥獙鍒嗗竷 Beta(伪, 伪)</strong> 鍜?<strong>褰掍竴鍖栦技鐒跺垎甯?Beta(s+1, n-s+1)</strong>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-slate-700 min-w-[100px]">鍏堥獙鍙傛暟 伪:</span>
                    <Slider
                      value={[alpha]}
                      onValueChange={(v) => setAlpha(v[0])}
                      min={1}
                      max={16}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm font-bold text-indigo-600 min-w-[60px]">
                      伪 = {alpha}
                    </span>
                  </div>
                </div>

                {n > 0 && (
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-sm font-medium text-slate-700 mb-2">
                      鍥?9/20锛氬厛楠屻€佷技鐒躲€佸悗楠屽姣?
                    </div>
                    <svg width="500" height="200" className="border border-slate-200 rounded">
                      {/* Prior */}
                      <polyline
                        points={priorData.map((d, i) => 
                          `${d.theta * 500},${200 - (d.value / Math.max(...priorData.map(p => p.value))) * 160}`
                        ).join(' ')}
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                      />
                      
                      {/* Likelihood */}
                      <polyline
                        points={likelihoodData.map((d, i) => 
                          `${d.theta * 500},${200 - (d.value / Math.max(...likelihoodData.map(p => p.value))) * 160}`
                        ).join(' ')}
                        fill="none"
                        stroke="#9ca3af"
                        strokeWidth="2"
                      />
                      
                      {/* Posterior */}
                      <polyline
                        points={posteriorData.map((d, i) => 
                          `${d.theta * 500},${200 - (d.value / Math.max(...posteriorData.map(p => p.value))) * 160}`
                        ).join(' ')}
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="2.5"
                      />
                      
                      {/* MLE line */}
                      <line
                        x1={(s/n) * 500}
                        y1="0"
                        x2={(s/n) * 500}
                        y2="200"
                        stroke="#9ca3af"
                        strokeWidth="2"
                        strokeDasharray="2,2"
                      />
                      
                      <line x1="0" y1="200" x2="500" y2="200" stroke="#e2e8f0" strokeWidth="2" />
                      <text x="250" y="195" fontSize="10" fill="#64748b" textAnchor="middle">胃</text>
                    </svg>
                    
                    <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-pink-500 border-dashed border-2"></div>
                        <span>鍏堥獙 Beta({alpha},{alpha})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-gray-400"></div>
                        <span>浼肩劧 Beta({s+1},{n-s+1})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-indigo-500"></div>
                        <span>鍚庨獙 Beta({s+alpha},{n-s+alpha})</span>
                      </div>
                    </div>
                  </div>
                )}

                {n === 0 && (
                  <div className="bg-indigo-100 rounded p-4 text-center text-indigo-700 text-sm">
                    璇峰垏鎹㈠埌钂欑壒鍗℃礇妯″紡鐢熸垚鏍锋湰鏁版嵁
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-indigo-50 rounded p-4">
                    <div className="font-bold text-indigo-800 mb-2 text-sm">鍏堥獙鍒嗗竷鐗瑰緛</div>
                    <div className="text-xs text-indigo-700 space-y-1">
                      鈥?宄板€间綅缃細胃 = 0.5<br/>
                      鈥?伪瓒婂ぇ瓒婄粏楂?br/>
                      鈥?浠ｈ〃涓昏缁忛獙<br/>
                      鈥?涓庢牱鏈棤鍏?
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">浼肩劧鍒嗗竷鐗瑰緛</div>
                    <div className="text-xs text-blue-700 space-y-1">
                      鈥?宄板€硷細MLE = s/n<br/>
                      鈥?鍙湅鏁版嵁<br/>
                      鈥?棰戠巼娲捐鐐?br/>
                      鈥?涓庡厛楠屾棤鍏?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Simulation Mode */}
        {viewMode === 'simulation' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-green-800 mb-4">
                钂欑壒鍗℃礇妯℃嫙锛氳瀵熷悗楠屾紨鍖?
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-slate-700">鍏堥獙鍙傛暟 伪</div>
                    <Slider
                      value={[alpha]}
                      onValueChange={(v) => setAlpha(v[0])}
                      min={1}
                      max={16}
                      step={1}
                      disabled={samples.length > 0}
                    />
                    <div className="text-xs text-slate-500">褰撳墠: 伪 = {alpha}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium text-slate-700">鐪熷疄姣斾緥</div>
                    <Slider
                      value={[trueRatio]}
                      onValueChange={(v) => setTrueRatio(v[0])}
                      min={0}
                      max={1}
                      step={0.01}
                      disabled={samples.length > 0}
                    />
                    <div className="text-xs text-slate-500">褰撳墠: {(trueRatio * 100).toFixed(0)}%</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    disabled={samples.length >= 200}
                    variant={isPlaying ? 'destructive' : 'default'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                    {isPlaying ? '鏆傚仠' : '寮€濮?}
                  </Button>
                  <Button onClick={() => setSamples([])} variant="outline">
                    閲嶇疆
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="bg-slate-100 rounded p-2">
                    <strong>鏍锋湰鏁?n:</strong> {n}
                  </div>
                  <div className="bg-blue-100 rounded p-2">
                    <strong>鍏斿瓙 s:</strong> {s}
                  </div>
                  <div className="bg-orange-100 rounded p-2">
                    <strong>楦?n-s:</strong> {n-s}
                  </div>
                  <div className="bg-green-100 rounded p-2">
                    <strong>瑙傛祴:</strong> {n > 0 ? ((s/n)*100).toFixed(1) : '-'}%
                  </div>
                </div>

                {n > 0 && (
                  <div className="space-y-4">
                    <BetaPlot 
                      data={posteriorData} 
                      color="#10b981" 
                      label={`鍚庨獙鍒嗗竷 Beta(${posteriorAlpha}, ${posteriorBeta})`}
                      width={500}
                      height={180}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 rounded p-4">
                        <div className="font-bold text-green-800 mb-2 text-sm">鍚庨獙缁熻閲?/div>
                        <div className="text-xs text-green-700 space-y-1">
                          鈥?鍧囧€? {getMean(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          鈥?浼楁暟: {getMode(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          鈥?鏍囧噯宸? {getStdDev(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          鈥?鏂瑰樊: {getVariance(posteriorAlpha, posteriorBeta).toFixed(4)}
                        </div>
                      </div>

                      <div className="bg-emerald-50 rounded p-4">
                        <div className="font-bold text-emerald-800 mb-2 text-sm">瑙傚療</div>
                        <div className="text-xs text-emerald-700 space-y-1">
                          鈥?伪={alpha} (纭俊搴?<br/>
                          鈥?n={n} (鏍锋湰鏁?<br/>
                          鈥?鍚庨獙鍙楀厛楠屽拰鏁版嵁褰卞搷<br/>
                          鈥?鏍锋湰瓒婂锛屾暟鎹奖鍝嶈秺澶?
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Blend Mode */}
        {viewMode === 'blend' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4">
                鍚庨獙鏄厛楠屽拰浼肩劧鐨?绯呭悎"
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  鍚庨獙鍒嗗竷 <strong>Beta(s+伪, n-s+伪)</strong> 濂藉儚鏄?
                  鍏堥獙鍒嗗竷 <strong>Beta(伪, 伪)</strong> 鍜?
                  浼肩劧鍒嗗竷 <strong>Beta(s+1, n-s+1)</strong> 鐨勬煇绉?绯呭悎"锛?
                </div>

                <div className="bg-amber-50 rounded p-4 space-y-2">
                  <div className="font-mono text-sm">
                    鍏堥獙: Beta(伪, 伪)
                  </div>
                  <div className="text-center text-amber-400">+</div>
                  <div className="font-mono text-sm">
                    浼肩劧: Beta(s+1, n-s+1)
                  </div>
                  <div className="text-center text-amber-400">鈬?/div>
                  <div className="font-mono text-sm">
                    鍚庨獙: Beta(s+伪, n-s+伪)
                  </div>
                </div>

                {n > 0 && (
                  <div className="grid md:grid-cols-3 gap-4">
                    <BetaPlot 
                      data={priorData} 
                      color="#ec4899" 
                      label={`鍏堥獙 Beta(${alpha},${alpha})`}
                      width={200}
                      height={150}
                    />
                    <BetaPlot 
                      data={likelihoodData} 
                      color="#9ca3af" 
                      label={`浼肩劧 Beta(${s+1},${n-s+1})`}
                      width={200}
                      height={150}
                    />
                    <BetaPlot 
                      data={posteriorData} 
                      color="#6366f1" 
                      label={`鍚庨獙 Beta(${s+alpha},${n-s+alpha})`}
                      width={200}
                      height={150}
                    />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-amber-50 rounded p-4">
                    <div className="font-bold text-amber-800 mb-2 text-sm">绯呭悎鏈哄埗</div>
                    <div className="text-xs text-amber-700 space-y-1">
                      鈥?鍏堥獙鎻愪緵鍒濆淇″康<br/>
                      鈥?浼肩劧鎻愪緵鏁版嵁璇佹嵁<br/>
                      鈥?鍚庨獙鏁村悎涓よ€?br/>
                      鈥?伪鎺у埗鍏堥獙鏉冮噸<br/>
                      鈥?n鎺у埗鏁版嵁鏉冮噸
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">鏉冮噸瀵规瘮</div>
                    <div className="text-xs text-yellow-700 space-y-1">
                      鈥?伪澶?鈫?鍏堥獙褰卞搷澶?br/>
                      鈥?n澶?鈫?鏁版嵁褰卞搷澶?br/>
                      鈥?伪=1 鈫?鏃犱俊鎭厛楠?br/>
                      鈥?n鈫掆垶 鈫?鍚庨獙瓒嬪悜MLE<br/>
                      鈥?鍔ㄦ€佸钩琛?
                    </div>
                  </div>
                </div>

                {n === 0 && (
                  <div className="bg-amber-100 rounded p-4 text-center text-amber-700 text-sm">
                    璇峰垏鎹㈠埌钂欑壒鍗℃礇妯″紡鐢熸垚鏍锋湰浠ヨ瀵熺硡鍚堟晥鏋?
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            馃幆 20.4鑺傛牳蹇冩€荤粨
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">鍏堥獙</div>
              <div className="text-slate-600">Beta(伪,伪) 瀵圭О鍒嗗竷</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">纭俊搴?/div>
              <div className="text-slate-600">伪鈫?鈫?鏂瑰樊鈫?鈫?纭俊鈫?/div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">鍚庨獙</div>
              <div className="text-slate-600">Beta(s+伪, n-s+伪)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-amber-700 mb-1">绯呭悎</div>
              <div className="text-slate-600">鍏堥獙+浼肩劧鈫掑悗楠?/div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
