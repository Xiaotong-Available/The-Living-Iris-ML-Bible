'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { TrendingUp, Zap, Layers, Shield, Target } from 'lucide-react';

export default function BayesianFormulaPlay() {
  const [viewMode, setViewMode] = useState<'overview' | 'prior' | 'likelihood' | 'joint' | 'evidence' | 'posterior'>('overview');
  const [theta, setTheta] = useState(0.5);
  const [x, setX] = useState(0.5);

  // Generate sample distributions
  const generatePrior = (t: number) => {
    // Uniform distribution [0,1]
    return 1.0;
  };

  const generateLikelihood = (t: number, xVal: number) => {
    // Normal-like distribution centered around x
    const sigma = 0.15;
    return Math.exp(-Math.pow(t - xVal, 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
  };

  const generateJoint = (t: number, xVal: number) => {
    return generateLikelihood(t, xVal) * generatePrior(t);
  };

  const generateEvidence = (xVal: number) => {
    // Integrate joint over theta
    let sum = 0;
    const steps = 100;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      sum += generateJoint(t, xVal) / steps;
    }
    return sum;
  };

  const generatePosterior = (t: number, xVal: number) => {
    const evidence = generateEvidence(xVal);
    return evidence > 0 ? generateJoint(t, xVal) / evidence : 0;
  };

  // Plot points
  const plotPoints = 100;
  const thetaValues = Array.from({ length: plotPoints }, (_, i) => i / (plotPoints - 1));

  const priorData = thetaValues.map(t => ({ t, value: generatePrior(t) }));
  const likelihoodData = thetaValues.map(t => ({ t, value: generateLikelihood(t, x) }));
  const jointData = thetaValues.map(t => ({ t, value: generateJoint(t, x) }));
  const posteriorData = thetaValues.map(t => ({ t, value: generatePosterior(t, x) }));

  const concepts = [
    { 
      id: 'prior', 
      title: '鍏堥獙鍒嗗竷', 
      subtitle: 'Prior Distribution',
      icon: <Shield className="w-5 h-5" />,
      color: 'blue',
      formula: 'f_螛(胃)',
      description: '寮曞叆浠讳綍瑙傛祴鏁版嵁涔嬪墠锛屽弬鏁拔樼殑姒傜巼鍒嗗竷'
    },
    { 
      id: 'likelihood', 
      title: '浼肩劧鍒嗗竷', 
      subtitle: 'Likelihood Distribution',
      icon: <Zap className="w-5 h-5" />,
      color: 'green',
      formula: 'f_{X|螛}(x|胃)',
      description: '缁欏畾鍙傛暟胃鏉′欢涓嬶紝瑙傚療鍒版暟鎹甔鐨勫垎甯?
    },
    { 
      id: 'joint', 
      title: '鑱斿悎鍒嗗竷', 
      subtitle: 'Joint Distribution',
      icon: <Layers className="w-5 h-5" />,
      color: 'purple',
      formula: 'f_{X,螛}(x,胃) = f_{X|螛}(x|胃) 路 f_螛(胃)',
      description: 'X鍜屛樼殑鑱斿悎鍒嗗竷 = 浼肩劧 脳 鍏堥獙'
    },
    { 
      id: 'evidence', 
      title: '璇佹嵁鍥犲瓙', 
      subtitle: 'Evidence',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'orange',
      formula: 'f_X(x) = 鈭?f_{X,螛}(x,胃) d胃',
      description: 'X鐨勮竟缂樺垎甯冿紝瀵刮哥Н鍒嗘秷鍘晃革紝涓幬告棤鍏?
    },
    { 
      id: 'posterior', 
      title: '鍚庨獙鍒嗗竷', 
      subtitle: 'Posterior Distribution',
      icon: <Target className="w-5 h-5" />,
      color: 'red',
      formula: 'f_{螛|X}(胃|x) = f_{X,螛}(x,胃) / f_X(x)',
      description: '缁欏畾X=x鏉′欢涓嬶紝螛鐨勬潯浠舵鐜囧垎甯?
    },
  ];

  const getColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500',
      red: 'bg-red-500',
    };
    return colors[color] || 'bg-slate-500';
  };

  const getBorderColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'border-blue-300',
      green: 'border-green-300',
      purple: 'border-purple-300',
      orange: 'border-orange-300',
      red: 'border-red-300',
    };
    return colors[color] || 'border-slate-300';
  };

  const getBgColor = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'from-blue-50 to-indigo-50',
      green: 'from-green-50 to-emerald-50',
      purple: 'from-purple-50 to-pink-50',
      orange: 'from-orange-50 to-amber-50',
      red: 'from-red-50 to-rose-50',
    };
    return colors[color] || 'from-slate-50 to-slate-100';
  };

  const SimplePlot = ({ data, color, label }: { data: { t: number; value: number }[], color: string, label: string }) => {
    const maxValue = Math.max(...data.map(d => d.value), 0.1);
    const height = 120;
    const width = 300;
    
    return (
      <div className="bg-white rounded-lg p-4">
        <div className="text-xs font-medium text-slate-600 mb-2">{label}</div>
        <svg width={width} height={height} className="border border-slate-200 rounded">
          <polyline
            points={data.map((d, i) => 
              `${(i / (data.length - 1)) * width},${height - (d.value / maxValue) * (height - 10)}`
            ).join(' ')}
            fill="none"
            stroke={`rgb(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : color === 'purple' ? '168, 85, 247' : color === 'orange' ? '251, 146, 60' : '239, 68, 68'})`}
            strokeWidth="2"
          />
          <line x1="0" y1={height} x2={width} y2={height} stroke="#e2e8f0" strokeWidth="1" />
          <line x1="0" y1="0" x2="0" y2={height} stroke="#e2e8f0" strokeWidth="1" />
          <text x={width / 2} y={height - 2} fontSize="10" fill="#64748b" textAnchor="middle">胃</text>
        </svg>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Layers className="w-6 h-6 text-purple-600" />
          涓€鍏冭礉鍙舵柉鍏紡璇﹁В
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Mode Selector */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode('overview')}
            variant={viewMode === 'overview' ? 'default' : 'outline'}
            size="sm"
          >
            姒傝
          </Button>
          {concepts.map(concept => (
            <Button
              key={concept.id}
              onClick={() => setViewMode(concept.id as any)}
              variant={viewMode === concept.id ? 'default' : 'outline'}
              size="sm"
            >
              {concept.icon}
              <span className="ml-1">{concept.title}</span>
            </Button>
          ))}
        </div>

        {/* Overview Mode */}
        {viewMode === 'overview' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
              <h3 className="text-lg font-bold text-indigo-900 mb-6 text-center">
                璐濆彾鏂帹鏂簲瑕佺礌
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {concepts.map((concept, idx) => (
                  <div
                    key={concept.id}
                    className={`bg-gradient-to-r ${getBgColor(concept.color)} rounded-lg p-4 border-2 ${getBorderColor(concept.color)}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 ${getColor(concept.color)} rounded-lg flex items-center justify-center text-white`}>
                        {concept.icon}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{concept.title}</div>
                        <div className="text-xs text-slate-500">{concept.subtitle}</div>
                      </div>
                    </div>
                    <div className="font-mono text-xs bg-white rounded p-2 mb-2">
                      {concept.formula}
                    </div>
                    <div className="text-xs text-slate-600">
                      {concept.description}
                    </div>
                  </div>
                ))}
              </div>

              {/* Formula Flow */}
              <div className="bg-white rounded-xl p-6">
                <div className="text-center text-sm font-bold text-slate-800 mb-4">
                  璐濆彾鏂畾鐞嗘帹瀵兼祦绋?
                </div>
                
                <div className="space-y-3">
                  {/* Step 1: Joint */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-purple-50 rounded p-3 text-center">
                      <div className="text-xs text-purple-600 mb-1">鑱斿悎鍒嗗竷</div>
                      <div className="font-mono text-sm text-purple-900">
                        f<sub>X,螛</sub>(x,胃) = f<sub>X|螛</sub>(x|胃) 路 f<sub>螛</sub>(胃)
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">鈫?/div>

                  {/* Step 2: Evidence */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-orange-50 rounded p-3 text-center">
                      <div className="text-xs text-orange-600 mb-1">璇佹嵁鍥犲瓙锛堝胃绉垎锛?/div>
                      <div className="font-mono text-sm text-orange-900">
                        f<sub>X</sub>(x) = 鈭?f<sub>X,螛</sub>(x,胃) d胃
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">鈫?/div>

                  {/* Step 3: Posterior */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-red-50 rounded p-3 text-center">
                      <div className="text-xs text-red-600 mb-1">鍚庨獙鍒嗗竷锛堟潯浠舵鐜囷級</div>
                      <div className="font-mono text-sm text-red-900">
                        f<sub>螛|X</sub>(胃|x) = f<sub>X,螛</sub>(x,胃) / f<sub>X</sub>(x)
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">=</div>

                  {/* Final Formula */}
                  <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
                    <div className="text-center">
                      <div className="font-mono text-base text-indigo-900 mb-2">
                        f<sub>螛|X</sub>(胃|x) = [f<sub>X|螛</sub>(x|胃) 路 f<sub>螛</sub>(胃)] / f<sub>X</sub>(x)
                      </div>
                      <div className="text-xs text-indigo-700">
                        鍚庨獙 = (浼肩劧 脳 鍏堥獙) / 璇佹嵁
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">鈭?/div>

                  {/* Proportional */}
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
                    <div className="text-center">
                      <div className="font-mono text-base text-green-900 mb-2">
                        f<sub>螛|X</sub>(胃|x) 鈭?f<sub>X|螛</sub>(x|胃) 路 f<sub>螛</sub>(胃)
                      </div>
                      <div className="text-xs text-green-700">
                        鍚庨獙 鈭?浼肩劧 脳 鍏堥獙
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-lg p-4">
                <h4 className="font-bold text-indigo-900 mb-2 text-sm">馃搶 鍏抽敭瑕佺偣</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?鍏堥獙銆佸悗楠屾槸鍏充簬鍙傛暟鐨勫垎甯?/p>
                  <p>鈥?浼肩劧鏄粰瀹氬弬鏁颁笅鏁版嵁鐨勫垎甯?/p>
                  <p>鈥?鑱斿悎 = 浼肩劧 脳 鍏堥獙</p>
                  <p>鈥?璇佹嵁閫氳繃绉垎娑堝幓鍙傛暟胃</p>
                  <p>鈥?鍚庨獙 = 鑱斿悎 / 璇佹嵁</p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">鈿狅笍 閲嶈璇存槑</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>鈥?缁熶竴浣跨敤f()琛ㄧず鎵€鏈夊垎甯?/p>
                  <p>鈥?涓嶅尯鍒哖DF鍜孭MF</p>
                  <p>鈥?绉垎鍙兘娌℃湁瑙ｆ瀽瑙?/p>
                  <p>鈥?闇€瑕佹暟鍊肩Н鍒嗘垨钂欑壒鍗℃礇</p>
                  <p>鈥?姝ｆ瘮鍏崇郴鍦ㄥ疄闄呬腑甯哥敤</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Individual Concept Views */}
        {viewMode !== 'overview' && (
          <div className="space-y-6">
            {concepts.filter(c => c.id === viewMode).map(concept => (
              <div key={concept.id} className={`bg-gradient-to-r ${getBgColor(concept.color)} rounded-xl p-6 border-2 ${getBorderColor(concept.color)}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 ${getColor(concept.color)} rounded-xl flex items-center justify-center text-white`}>
                    {concept.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{concept.title}</h3>
                    <p className="text-sm text-slate-500">{concept.subtitle}</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 space-y-4">
                  <div>
                    <div className="text-sm font-bold text-slate-700 mb-2">鏁板琛ㄨ揪寮?/div>
                    <div className="bg-slate-50 rounded p-3 font-mono text-sm text-slate-800">
                      {concept.formula}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-700 mb-2">瀹氫箟</div>
                    <div className="text-sm text-slate-600">
                      {concept.description}
                    </div>
                  </div>

                  {/* Specific explanations */}
                  {concept.id === 'prior' && (
                    <div className="space-y-3">
                      <div className="bg-blue-50 rounded p-3 text-xs text-blue-800">
                        <strong>鍏抽敭鐐癸細</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>螛鏄殢鏈哄彉閲忥紝胃鏄彉閲?/li>
                          <li>螛 = 胃 浠ｈ〃闅忔満鍙橀噺螛鐨勫彇鍊间负胃</li>
                          <li>鍏堥獙鍒嗗竷鐙珛浜庤娴嬫暟鎹?/li>
                          <li>浠ｈ〃"涓昏缁忛獙"鎴?鍒濆淇″康"</li>
                        </ul>
                      </div>
                      <SimplePlot data={priorData} color="blue" label="鍏堥獙鍒嗗竷 f_螛(胃)" />
                    </div>
                  )}

                  {concept.id === 'likelihood' && (
                    <div className="space-y-3">
                      <div className="bg-green-50 rounded p-3 text-xs text-green-800">
                        <strong>鍏抽敭鐐癸細</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>鏉′欢姒傜巼锛氱粰瀹毼革紝瑙傚療鍒癤鐨勫垎甯?/li>
                          <li>胃涓嶅悓锛屼技鐒跺垎甯冧笉鍚?/li>
                          <li>MLE鐨勭洰鏍囧嚱鏁板氨鏄技鐒跺嚱鏁?/li>
                          <li>瀵规暟浼肩劧锛氳繛涔樺彉杩炲姞</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">瑙傛祴鏁版嵁 x:</span>
                          <Slider
                            value={[x]}
                            onValueChange={(v) => setX(v[0])}
                            min={0}
                            max={1}
                            step={0.01}
                            className="flex-1"
                          />
                          <span className="text-sm font-bold text-green-600 min-w-[60px]">{x.toFixed(2)}</span>
                        </div>
                        <SimplePlot data={likelihoodData} color="green" label={`浼肩劧鍒嗗竷 f_{X|螛}(x=${x.toFixed(2)}|胃)`} />
                      </div>
                    </div>
                  )}

                  {concept.id === 'joint' && (
                    <div className="space-y-3">
                      <div className="bg-purple-50 rounded p-3 text-xs text-purple-800">
                        <strong>鍏抽敭鐐癸細</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>鑱斿悎 = 浼肩劧 脳 鍏堥獙</li>
                          <li>璐濆彾鏂畾鐞嗙殑鍩虹</li>
                          <li>鍖呭惈X鍜屛樼殑瀹屾暣淇℃伅</li>
                          <li>鍏紡(3)锛歠(x,胃) = f(x|胃)路f(胃)</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">瑙傛祴鏁版嵁 x:</span>
                          <Slider
                            value={[x]}
                            onValueChange={(v) => setX(v[0])}
                            min={0}
                            max={1}
                            step={0.01}
                            className="flex-1"
                          />
                          <span className="text-sm font-bold text-purple-600 min-w-[60px]">{x.toFixed(2)}</span>
                        </div>
                        <SimplePlot data={jointData} color="purple" label={`鑱斿悎鍒嗗竷 f_{X,螛}(x=${x.toFixed(2)},胃)`} />
                      </div>
                    </div>
                  )}

                  {concept.id === 'evidence' && (
                    <div className="space-y-3">
                      <div className="bg-orange-50 rounded p-3 text-xs text-orange-800">
                        <strong>鍏抽敭鐐癸細</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>瀵刮?"鍋忕Н鍒?娑堝幓胃</li>
                          <li>缁撴灉涓幬告棤鍏?/li>
                          <li>涔熷彨杈圭紭鍒嗗竷</li>
                          <li>褰掍竴鍖栧父鏁?/li>
                          <li>瑙傛祴鏁版嵁涓嶅奖鍝嶅厛楠岄€夋嫨</li>
                        </ul>
                      </div>
                      <div className="bg-white rounded p-4">
                        <div className="text-sm font-medium text-slate-700 mb-2">
                          璇佹嵁鍥犲瓙鍊硷紙缁欏畾x={x.toFixed(2)}锛?
                        </div>
                        <div className="text-3xl font-bold text-orange-600">
                          {generateEvidence(x).toFixed(4)}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          f<sub>X</sub>({x.toFixed(2)}) = 鈭?f<sub>X,螛</sub>({x.toFixed(2)},胃) d胃
                        </div>
                      </div>
                    </div>
                  )}

                  {concept.id === 'posterior' && (
                    <div className="space-y-3">
                      <div className="bg-red-50 rounded p-3 text-xs text-red-800">
                        <strong>鍏抽敭鐐癸細</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>缁欏畾X=x鏉′欢涓嬶紝螛鐨勬潯浠舵鐜?/li>
                          <li>鍚庨獙 = 鑱斿悎 / 璇佹嵁</li>
                          <li>鏁村悎"鍏堥獙 + 鏍锋湰鏁版嵁"鐨勭粨鏋?/li>
                          <li>杩唬涓彲浣滀负鏂扮殑鍏堥獙</li>
                          <li>瀵瑰弬鏁扮殑鏂?璁よ瘑"</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">瑙傛祴鏁版嵁 x:</span>
                          <Slider
                            value={[x]}
                            onValueChange={(v) => setX(v[0])}
                            min={0}
                            max={1}
                            step={0.01}
                            className="flex-1"
                          />
                          <span className="text-sm font-bold text-red-600 min-w-[60px]">{x.toFixed(2)}</span>
                        </div>
                        <SimplePlot data={posteriorData} color="red" label={`鍚庨獙鍒嗗竷 f_{螛|X}(胃|x=${x.toFixed(2)})`} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Proportional Relationship */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-300">
          <h3 className="text-lg font-bold text-teal-800 mb-4">馃攽 姝ｆ瘮鍏崇郴</h3>
          
          <div className="bg-white rounded-xl p-5 space-y-4">
            <div className="text-sm text-teal-700">
              閫氳繃鍓嶄袱绔犵殑瀛︿範锛屾垜浠煡閬?strong>鍚庨獙涓庡厛楠屽拰浼肩劧涔樼Н鎴愭姣?/strong>锛?
            </div>

            <div className="bg-teal-50 rounded p-4">
              <div className="font-mono text-center text-base mb-2">
                f<sub>螛|X</sub>(胃|x) 鈭?f<sub>X|螛</sub>(x|胃) 路 f<sub>螛</sub>(胃)
              </div>
              <div className="text-xs text-center text-teal-700">
                鍏紡(6)锛氬悗楠?鈭?浼肩劧 脳 鍏堥獙
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-teal-50 rounded p-4">
                <div className="font-bold text-teal-800 mb-2 text-sm">鉁?瀹炵敤浠峰€?/div>
                <div className="text-xs text-teal-700 space-y-1">
                  鈥?閬垮厤璁＄畻澶嶆潅绉垎<br/>
                  鈥?璇佹嵁鍥犲瓙浠呬綔褰掍竴鍖?br/>
                  鈥?姣旇緝涓嶅悓胃鐨勭浉瀵瑰ぇ灏?br/>
                  鈥?鎵惧埌鏈€澶у悗楠孧AP
                </div>
              </div>

              <div className="bg-cyan-50 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">鈿狅笍 灞€闄愭€?/div>
                <div className="text-xs text-cyan-700 space-y-1">
                  鈥?鏃犳硶寰楀埌鐪熸姒傜巼瀵嗗害<br/>
                  鈥?钂欑壒鍗℃礇妯℃嫙闇€瀹屾暣鍏紡<br/>
                  鈥?绉垎鍙兘鏃犺В鏋愯В<br/>
                  鈥?闇€瑕佹暟鍊兼柟娉曪紙绗?2绔狅級
                </div>
              </div>
            </div>

            <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
              <strong>馃挕 娉ㄦ剰锛?/strong>
              鏈珷渚嬪瓙涓负浜嗘柟渚胯挋鐗瑰崱娲涙ā鎷燂紝鎴戜滑杩樻槸瑕佸畬鎴?鈭?f<sub>X|螛</sub>(x|胃) 路 f<sub>螛</sub>(胃) d胃 绉垎銆?
              姝ゅ锛岃繖涓Н鍒嗗緢鍙兘娌℃湁瑙ｆ瀽瑙ｏ紙闂紡瑙ｏ級锛屽彲鑳介渶瑕佺敤鍒版暟鍊肩Н鍒嗘垨钂欑壒鍗℃礇妯℃嫙銆?
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            馃幆 20.2鑺傛牳蹇冩€荤粨
          </h4>
          <div className="grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white rounded p-3">
              <div className="font-bold text-indigo-700 mb-1">浜斾釜瑕佺礌</div>
              <div className="text-slate-600">鍏堥獙銆佷技鐒躲€佽仈鍚堛€佽瘉鎹€佸悗楠?/div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="font-bold text-purple-700 mb-1">鏍稿績鍏紡</div>
              <div className="text-slate-600">鍚庨獙 = (浼肩劧 脳 鍏堥獙) / 璇佹嵁</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="font-bold text-green-700 mb-1">姝ｆ瘮鍏崇郴</div>
              <div className="text-slate-600">鍚庨獙 鈭?浼肩劧 脳 鍏堥獙</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
