'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Layers, Settings2, TrendingUp } from 'lucide-react';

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

export default function GeneralBetaPriorPlay() {
  const [viewMode, setViewMode] = useState<'custom' | 'ratio13' | 'ratio14'>('custom');
  const [alpha, setAlpha] = useState(4);
  const [beta, setBeta] = useState(6);

  // For ratio 1/3 cases
  const ratio13Pairs = [
    { alpha: 2, beta: 3 },
    { alpha: 3, beta: 5 },
    { alpha: 4, beta: 7 },
    { alpha: 8, beta: 15 },
    { alpha: 12, beta: 23 },
    { alpha: 16, beta: 31 }
  ];

  // For ratio 1/4 cases
  const ratio14Pairs = [
    { alpha: 2, beta: 4 },
    { alpha: 3, beta: 7 },
    { alpha: 4, beta: 10 },
    { alpha: 8, beta: 22 },
    { alpha: 12, beta: 34 },
    { alpha: 16, beta: 46 }
  ];

  const generateBetaData = (a: number, b: number, points = 100) => {
    const data = [];
    for (let i = 0; i <= points; i++) {
      const theta = i / points;
      const value = betaPDF(theta, a, b);
      data.push({ theta, value });
    }
    return data;
  };

  const getMean = (a: number, b: number) => a / (a + b);
  const getMode = (a: number, b: number) => {
    if (a > 1 && b > 1) return (a - 1) / (a + b - 2);
    return 0.5;
  };
  const getVariance = (a: number, b: number) => (a * b) / ((a + b) ** 2 * (a + b + 1));
  const getStdDev = (a: number, b: number) => Math.sqrt(getVariance(a, b));

  const currentData = generateBetaData(alpha, beta);
  const currentMode = getMode(alpha, beta);

  const BetaPlot = ({ 
    data, 
    color, 
    label,
    alpha,
    beta,
    height = 150,
    width = 250
  }: { 
    data: { theta: number; value: number }[], 
    color: string, 
    label: string,
    alpha: number,
    beta: number,
    height?: number,
    width?: number
  }) => {
    const maxValue = Math.max(...data.map(d => d.value), 0.1);
    const mode = getMode(alpha, beta);
    
    return (
      <div className="bg-white rounded-lg p-3">
        <div className="text-xs font-medium text-slate-600 mb-2">{label}</div>
        <svg width={width} height={height} className="border border-slate-200 rounded">
          <line x1="0" y1={height} x2={width} y2={height} stroke="#e2e8f0" strokeWidth="2" />
          
          <polyline
            points={data.map((d, i) => 
              `${d.theta * width},${height - (d.value / maxValue) * (height - 20)}`
            ).join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
          />
          
          {/* Mode line */}
          <line
            x1={mode * width}
            y1="0"
            x2={mode * width}
            y2={height}
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeDasharray="3,3"
          />
          
          <text x={width / 2} y={height - 2} fontSize="9" fill="#64748b" textAnchor="middle">胃</text>
          <text x="3" y={height - 2} fontSize="9" fill="#64748b">0</text>
          <text x={width - 3} y={height - 2} fontSize="9" fill="#64748b" textAnchor="end">1</text>
        </svg>
        <div className="text-xs text-slate-500 mt-1">
          浼楁暟: {mode.toFixed(3)} | 鍧囧€? {getMean(alpha, beta).toFixed(3)}
        </div>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Layers className="w-6 h-6 text-amber-600" />
          璧板湴楦″厰锛氭洿涓€鑸殑鎯呭喌
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Mode Selector */}
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode('custom')}
            variant={viewMode === 'custom' ? 'default' : 'outline'}
            size="sm"
          >
            <Settings2 className="w-4 h-4 mr-1" />
            鑷畾涔壩卞拰尾
          </Button>
          <Button
            onClick={() => setViewMode('ratio13')}
            variant={viewMode === 'ratio13' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            浼楁暟=1/3
          </Button>
          <Button
            onClick={() => setViewMode('ratio14')}
            variant={viewMode === 'ratio14' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            浼楁暟=1/4
          </Button>
        </div>

        {/* Custom Mode */}
        {viewMode === 'custom' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4">
                Beta(伪, 尾) 涓€鑸舰寮?
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  閫夌敤 <strong>Beta(伪, 尾)</strong> 浣滀负鍏堥獙鍒嗗竷锛屽叾涓?伪 鍜?尾 <strong>涓嶄竴瀹氱浉绛?/strong>銆?
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>螛</sub>(胃) = 胃<sup>伪-1</sup>(1-胃)<sup>尾-1</sup> / B(伪,尾)
                  </div>
                  <div className="text-xs text-center text-amber-700">
                    鍏紡(38)锛欱eta(伪, 尾) 涓€鑸舰寮?
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-slate-700 min-w-[80px]">鍙傛暟 伪:</span>
                      <Slider
                        value={[alpha]}
                        onValueChange={(v) => setAlpha(v[0])}
                        min={0.5}
                        max={20}
                        step={0.5}
                        className="flex-1"
                      />
                      <span className="text-sm font-bold text-amber-600 min-w-[50px]">
                        {alpha.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-slate-700 min-w-[80px]">鍙傛暟 尾:</span>
                      <Slider
                        value={[beta]}
                        onValueChange={(v) => setBeta(v[0])}
                        min={0.5}
                        max={20}
                        step={0.5}
                        className="flex-1"
                      />
                      <span className="text-sm font-bold text-orange-600 min-w-[50px]">
                        {beta.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <BetaPlot 
                    data={currentData} 
                    color="#f59e0b" 
                    label={`Beta(${alpha}, ${beta})`}
                    alpha={alpha}
                    beta={beta}
                    width={500}
                    height={200}
                  />
                </div>

                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="bg-amber-50 rounded p-2">
                    <strong>伪:</strong> {alpha.toFixed(1)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>尾:</strong> {beta.toFixed(1)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>浼楁暟:</strong> {alpha > 1 && beta > 1 ? currentMode.toFixed(3) : 'N/A'}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>鍧囧€?</strong> {getMean(alpha, beta).toFixed(3)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>鏍囧噯宸?</strong> {getStdDev(alpha, beta).toFixed(3)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>鏂瑰樊:</strong> {getVariance(alpha, beta).toFixed(4)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>伪+尾:</strong> {(alpha + beta).toFixed(1)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>伪/尾:</strong> {(alpha / beta).toFixed(3)}
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">浼楁暟鍏紡锛堝叕寮?9锛?/div>
                  <div className="font-mono text-xs bg-white rounded p-2 mb-2">
                    浼楁暟 = (伪-1) / (伪+尾-2), 褰?伪,尾 {'>'} 1
                  </div>
                  <div className="text-xs text-amber-700">
                    {'鈥?伪 > 尾锛氫紬鏁板亸鍙筹紙鍏斿瓙澶氾級'}<br/>
                    {'鈥?伪 < 尾锛氫紬鏁板亸宸︼紙楦″锛?}<br/>
                    {'鈥?伪 = 尾锛氫紬鏁?0.5锛堝绉帮級'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ratio 1/3 Mode */}
        {viewMode === 'ratio13' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-blue-800 mb-4">
                鍏斿瓙姣斾緥 = 1/3 鐨勪笉鍚岀‘淇″害
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-blue-700">
                  鍋囪鍐滃か璁や负鍏斿瓙姣斾緥涓?<strong>1/3</strong>锛屽垯浼楁暟搴旇绛変簬1/3銆?
                </div>

                <div className="bg-blue-50 rounded p-4 space-y-2">
                  <div className="font-mono text-xs bg-white rounded p-2">
                    浼楁暟 = (伪-1)/(伪+尾-2) = 1/3
                  </div>
                  <div className="text-center text-blue-400">鈬?/div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    尾 = 2伪 - 1
                  </div>
                  <div className="text-xs text-center text-blue-700">
                    鍏紡(40-41)锛毼卞拰尾鐨勫叧绯?
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                  <strong>馃挕 瑙傚療鍥?8锛?/strong>
                  杩欎簺鍥惧儚鏈変竴涓叡鍚岀壒鐐癸紝浼楁暟閮芥槸 1/3銆?
                  浣嗛殢鐫€伪澧炲ぇ锛堝悓鏃段?2伪-1锛夛紝鍒嗗竷瓒婃潵瓒婄粏楂橈紝纭俊搴﹁秺鏉ヨ秺楂樸€?
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {ratio13Pairs.map(({ alpha: a, beta: b }) => (
                    <BetaPlot
                      key={`${a}-${b}`}
                      data={generateBetaData(a, b)}
                      color="#3b82f6"
                      label={`Beta(${a}, ${b})`}
                      alpha={a}
                      beta={b}
                    />
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">鍙傛暟瀵规瘮</div>
                    <div className="text-xs text-blue-700 space-y-1">
                      {ratio13Pairs.map(({ alpha: a, beta: b }) => (
                        <div key={`${a}-${b}`}>
                          鈥?Beta({a}, {b}): 伪+尾={a+b}, 鏍囧噯宸?{getStdDev(a, b).toFixed(4)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">纭俊搴﹀彉鍖?/div>
                    <div className="text-xs text-cyan-700 space-y-1">
                      鈥?伪瓒婂ぇ锛屛蹭篃瓒婂ぇ<br/>
                      鈥?伪+尾瓒婂ぇ锛岀‘淇″害瓒婇珮<br/>
                      鈥?鏍囧噯宸秺灏忥紝鍒嗗竷瓒婄粏楂?br/>
                      鈥?浣嗕紬鏁板缁堜繚鎸佸湪1/3<br/>
                      鈥?鍏崇郴锛毼?= 2伪 - 1
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ratio 1/4 Mode */}
        {viewMode === 'ratio14' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-green-800 mb-4">
                鍏斿瓙姣斾緥 = 1/4 鐨勪笉鍚岀‘淇″害
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-green-700">
                  濡傛灉鍐滃か璁や负鍏斿瓙姣斾緥涓?<strong>1/4</strong>锛屽垯浼楁暟搴旇绛変簬1/4銆?
                </div>

                <div className="bg-green-50 rounded p-4 space-y-2">
                  <div className="font-mono text-xs bg-white rounded p-2">
                    浼楁暟 = (伪-1)/(伪+尾-2) = 1/4
                  </div>
                  <div className="text-center text-green-400">鈬?/div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    尾 = 3伪 - 2
                  </div>
                  <div className="text-xs text-center text-green-700">
                    鍏紡(42-43)锛毼卞拰尾鐨勫叧绯?
                  </div>
                </div>

                <div className="bg-green-100 rounded p-3 text-xs text-green-800">
                  <strong>馃挕 瑙傚療鍥?9锛?/strong>
                  婊¤冻鏉′欢 尾 = 3伪 - 2 鏃讹紝褰撐变笉鏂澶э紝鍏斿瓙鐨勬瘮渚嬭櫧鐒惰繕鏄?/4锛?
                  浣嗘槸鍏堥獙鍒嗗竷鍙樺緱瓒婂彂缁嗛珮锛岃繖浠ｈ〃鐫€<strong>纭俊绋嬪害鎻愰珮锛?淇″康"澧炲己</strong>銆?
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {ratio14Pairs.map(({ alpha: a, beta: b }) => (
                    <BetaPlot
                      key={`${a}-${b}`}
                      data={generateBetaData(a, b)}
                      color="#10b981"
                      label={`Beta(${a}, ${b})`}
                      alpha={a}
                      beta={b}
                    />
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">鍙傛暟瀵规瘮</div>
                    <div className="text-xs text-green-700 space-y-1">
                      {ratio14Pairs.map(({ alpha: a, beta: b }) => (
                        <div key={`${a}-${b}`}>
                          鈥?Beta({a}, {b}): 伪+尾={a+b}, 鏍囧噯宸?{getStdDev(a, b).toFixed(4)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">纭俊搴﹀彉鍖?/div>
                    <div className="text-xs text-emerald-700 space-y-1">
                      鈥?伪瓒婂ぇ锛屛蹭篃瓒婂ぇ<br/>
                      鈥?伪+尾瓒婂ぇ锛岀‘淇″害瓒婇珮<br/>
                      鈥?鏍囧噯宸秺灏忥紝鍒嗗竷瓒婄粏楂?br/>
                      鈥?浣嗕紬鏁板缁堜繚鎸佸湪1/4<br/>
                      鈥?鍏崇郴锛毼?= 3伪 - 2
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comparison */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-purple-800 mb-4">
            馃搳 涓嶅悓姣斾緥瀵规瘮
          </h3>

          <div className="bg-white rounded-xl p-5 space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-purple-50 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">瀵圭О鎯呭喌</div>
                <div className="text-xs text-purple-700">
                  鈥?伪 = 尾<br/>
                  鈥?浼楁暟 = 0.5<br/>
                  鈥?鍏充簬胃=0.5瀵圭О<br/>
                  鈥?渚嬶細Beta(4,4)
                </div>
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">浼楁暟=1/3</div>
                <div className="text-xs text-blue-700">
                  鈥?尾 = 2伪 - 1<br/>
                  鈥?鍋忓悜宸︿晶<br/>
                  鈥?楦″鍏斿皯<br/>
                  鈥?渚嬶細Beta(4,7)
                </div>
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">浼楁暟=1/4</div>
                <div className="text-xs text-green-700">
                  鈥?尾 = 3伪 - 2<br/>
                  鈥?鏇村亸宸︿晶<br/>
                  鈥?楦℃洿澶?br/>
                  鈥?渚嬶細Beta(4,10)
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
              <strong>馃幆 鏍稿績娲炲療锛?/strong>
              閫氳繃璋冭妭伪鍜屛茬殑鍏崇郴锛屽彲浠ヨ鍏堥獙鍒嗗竷鐨?strong>浼楁暟浣嶄簬浠绘剰鏈熸湜浣嶇疆</strong>銆?
              鍚屾椂锛岄€氳繃澧炲ぇ伪鍜屛茬殑鍊硷紙淇濇寔瀹冧滑鐨勬瘮渚嬪叧绯伙級锛屽彲浠ユ彁楂樺璇ヤ紬鏁颁綅缃殑<strong>纭俊搴?/strong>銆?
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            馃幆 20.5鑺傛牳蹇冩€荤粨
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-amber-700 mb-1">涓€鑸舰寮?/div>
              <div className="text-slate-600">Beta(伪,尾) 伪鈮犖?/div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">浼楁暟鍏紡</div>
              <div className="text-slate-600">(伪-1)/(伪+尾-2)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">浠绘剰姣斾緥</div>
              <div className="text-slate-600">璋冭妭伪鍜屛插叧绯?/div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">纭俊搴?/div>
              <div className="text-slate-600">伪+尾瓒婂ぇ瓒婄‘淇?/div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
