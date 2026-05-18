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
        <text x="5" y="15" fontSize="12" fill="#64748b">f(θ)</text>
        <text x={width - 20} y={height - 5} fontSize="12" fill="#64748b">θ</text>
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
          走地鸡兔：比例完全不确定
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
            蒙特卡洛模拟
          </Button>
          <Button
            onClick={() => setViewMode('prior')}
            variant={viewMode === 'prior' ? 'default' : 'outline'}
            size="sm"
          >
            先验分布
          </Button>
          <Button
            onClick={() => setViewMode('likelihood')}
            variant={viewMode === 'likelihood' ? 'default' : 'outline'}
            size="sm"
          >
            似然函数
          </Button>
          <Button
            onClick={() => setViewMode('posterior')}
            variant={viewMode === 'posterior' ? 'default' : 'outline'}
            size="sm"
          >
            后验分布
          </Button>
          <Button
            onClick={() => setViewMode('evolution')}
            variant={viewMode === 'evolution' ? 'default' : 'outline'}
            size="sm"
          >
            演化过程
          </Button>
        </div>

        {/* Simulation Mode */}
        {viewMode === 'simulation' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-indigo-900 mb-4">
                贝叶斯推断蒙特卡洛模拟
              </h3>

              {/* Controls */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">真实兔子比例 θ</div>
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
                  <div className="text-sm font-medium text-slate-700 mb-2">抽样速度</div>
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
                  {isPlaying ? '暂停' : '开始'}
                </Button>
                <Button onClick={reset} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-1" />
                  重置
                </Button>
                <Button onClick={() => addManualSample(false)} variant="outline" disabled={samples.length >= maxSamples}>
                  <Bird className="w-4 h-4 mr-1" />
                  抓到鸡
                </Button>
                <Button onClick={() => addManualSample(true)} variant="outline" disabled={samples.length >= maxSamples}>
                  <Rabbit className="w-4 h-4 mr-1" />
                  抓到兔
                </Button>
              </div>

              {/* Stats */}
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-indigo-600">{samples.length}</div>
                  <div className="text-xs text-slate-600">总样本数 n</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{rabbits}</div>
                  <div className="text-xs text-slate-600">兔子数 s</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">{chickens}</div>
                  <div className="text-xs text-slate-600">鸡数 n-s</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {samples.length > 0 ? (currentRatio * 100).toFixed(1) : '-'}%
                  </div>
                  <div className="text-xs text-slate-600">观测比例</div>
                </div>
              </div>

              {/* Sample Visualization */}
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="text-sm font-medium text-slate-700 mb-2">
                  抽样结果（红点=鸡，蓝点=兔）
                </div>
                <div className="flex flex-wrap gap-1">
                  {samples.map((sample, idx) => (
                    <div
                      key={idx}
                      className={`w-3 h-3 rounded-full ${sample === 1 ? 'bg-blue-500' : 'bg-red-500'}`}
                      title={`#${idx + 1}: ${sample === 1 ? '兔' : '鸡'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Posterior Plot */}
              {samples.length > 0 && (
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">
                    后验分布 Beta({posteriorAlpha}, {posteriorBeta})
                  </div>
                  <div className="flex justify-center">
                    <SimpleBetaPlot data={posteriorData} color="#8b5cf6" showTrueValue={true} />
                  </div>
                  <div className="text-xs text-slate-500 mt-2 text-center">
                    <span className="text-red-500">虚线</span> = 真实值 ({(trueRatio * 100).toFixed(0)}%) | 
                    <span className="text-green-500 ml-2">实线</span> = 观测值 ({(currentRatio * 100).toFixed(1)}%)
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
              <h3 className="text-lg font-bold text-blue-800 mb-4">先验分布 Uniform(0,1)</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-blue-700">
                  农夫完全不确定鸡兔的比例，我们选择<strong>连续均匀分布 Uniform(0, 1)</strong> 为先验分布。
                </div>

                <div className="bg-blue-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>Θ</sub>(θ) = 1, θ ∈ [0,1]
                  </div>
                  <div className="text-xs text-center text-blue-700">
                    公式(7)：均匀先验
                  </div>
                </div>

                <div className="flex justify-center">
                  <SimpleBetaPlot data={priorData} color="#3b82f6" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">含义</div>
                    <div className="text-xs text-blue-700">
                      • 兔子比例θ可以是[0,1]任意值<br/>
                      • 所有可能性相同<br/>
                      • 完全不确定<br/>
                      • 无信息先验
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded p-4">
                    <div className="font-bold text-indigo-800 mb-2 text-sm">特殊性</div>
                    <div className="text-xs text-indigo-700">
                      • Uniform(0,1) = Beta(1,1)<br/>
                      • 平坦分布<br/>
                      • 先验不提供信息<br/>
                      • 完全依赖数据
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                  <strong>💡 无信息先验：</strong>
                  没有先验信息，或者先验分布不清楚，也不要紧！
                  我们可以用常数或均匀分布作为先验分布。
                  这种情况也叫<strong>无信息先验 (uninformative prior)</strong>。
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Likelihood */}
        {viewMode === 'likelihood' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-green-800 mb-4">似然函数：伯努利分布</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-green-700">
                  给定 Θ = θ 条件下，X₁, X₂, ..., X<sub>n</sub> 服从 <strong>IID 的伯努利分布 Bernoulli(θ)</strong>。
                </div>

                <div className="bg-green-50 rounded p-4 space-y-2">
                  <div className="font-mono text-sm">
                    f<sub>X<sub>i</sub>|Θ</sub>(x<sub>i</sub>|θ) = θ<sup>x<sub>i</sub></sup>(1-θ)<sup>1-x<sub>i</sub></sup>
                  </div>
                  <div className="text-xs text-center text-green-700">
                    公式(8)：单次抽样的似然
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">符号说明</div>
                    <div className="text-xs text-green-700">
                      • θ：兔子比例，[0,1]<br/>
                      • 1-θ：鸡的比例<br/>
                      • x<sub>i</sub> = 0：抓到鸡<br/>
                      • x<sub>i</sub> = 1：抓到兔<br/>
                      • θ是未知量
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">IID假设</div>
                    <div className="text-xs text-emerald-700">
                      • 独立同分布<br/>
                      • 每次抽样独立<br/>
                      • 服从同一分布<br/>
                      • 忽略对总体影响<br/>
                      • 伯努利过程
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded p-4">
                  <div className="font-bold text-green-800 mb-2 text-sm">联合似然</div>
                  <div className="font-mono text-xs mb-2">
                    f(x₁,...,x<sub>n</sub>,θ) = θ<sup>s</sup>(1-θ)<sup>n-s</sup>
                  </div>
                  <div className="text-xs text-green-700">
                    其中 s = Σx<sub>i</sub> 是n次抽取中兔子的总数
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
              <h3 className="text-lg font-bold text-purple-800 mb-4">后验分布 Beta(s+1, n-s+1)</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-purple-700">
                  利用贝叶斯定理整合"先验概率 + 样本数据"得到<strong>后验概率为 Beta(s+1, n-s+1) 分布</strong>。
                </div>

                <div className="bg-purple-50 rounded p-4 space-y-3">
                  <div>
                    <div className="font-mono text-xs">
                      f<sub>Θ|X</sub>(θ|x) = [θ<sup>s</sup>(1-θ)<sup>n-s</sup>] / B(s+1, n-s+1)
                    </div>
                    <div className="text-xs text-center text-purple-700 mt-1">
                      公式(14)：后验分布
                    </div>
                  </div>
                  
                  <div className="text-center text-purple-400">=</div>
                  
                  <div>
                    <div className="font-mono text-xs">
                      Beta(s+1, n-s+1)
                    </div>
                    <div className="text-xs text-center text-purple-700 mt-1">
                      后验是Beta分布！
                    </div>
                  </div>
                </div>

                {samples.length > 0 ? (
                  <div className="flex justify-center">
                    <SimpleBetaPlot data={posteriorData} color="#a855f7" showTrueValue={true} />
                  </div>
                ) : (
                  <div className="bg-purple-100 rounded p-4 text-center text-purple-700 text-sm">
                    请先运行蒙特卡洛模拟以观察后验分布
                  </div>
                )}

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">Beta函数</div>
                    <div className="text-xs text-purple-700">
                      B(s+1, n-s+1)<br/>
                      = s!·(n-s)!/(n+1)!<br/>
                      归一化常数
                    </div>
                  </div>

                  <div className="bg-pink-50 rounded p-4">
                    <div className="font-bold text-pink-800 mb-2 text-sm">惊奇发现</div>
                    <div className="text-xs text-pink-700">
                      后验是Beta分布<br/>
                      先验也是Beta(1,1)<br/>
                      共轭先验！
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">参数更新</div>
                    <div className="text-xs text-purple-700">
                      α: 1 → s+1<br/>
                      β: 1 → n-s+1<br/>
                      数据塑造后验
                    </div>
                  </div>
                </div>

                <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
                  <strong>🎯 关键结论：</strong>
                  先验 Uniform(0,1) = Beta(1,1) + 样本(s, n-s) → 后验 Beta(s+1, n-s+1)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Evolution */}
        {viewMode === 'evolution' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4">后验分布演化过程</h3>
              
              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  观察随着样本数据不断导入，<strong>后验概率分布曲线的渐变过程</strong>。
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-amber-50 rounded p-4">
                    <div className="font-bold text-amber-800 mb-2 text-sm">📊 两个细节</div>
                    <div className="text-xs text-amber-700 space-y-2">
                      <div>
                        <strong>1. 分布变细高</strong><br/>
                        后验标准差不断变小。<br/>
                        样本增多，对比例越发"确信"。
                      </div>
                      <div>
                        <strong>2. 峰值逼近真值</strong><br/>
                        后验最大值位置逐渐逼近真实比例。<br/>
                        观测比例趋于稳定。
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 rounded p-4">
                    <div className="font-bold text-orange-800 mb-2 text-sm">🔄 迭代更新</div>
                    <div className="text-xs text-orange-700 space-y-1">
                      • 每次新数据到来<br/>
                      • 后验分布更新<br/>
                      • 越来越"确信"<br/>
                      • 分布越来越窄<br/>
                      • 峰值越来越准<br/>
                      • 持续学习过程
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
                        <strong>标准差:</strong> {samples.length > 1 ? (Math.sqrt((posteriorAlpha * posteriorBeta) / ((posteriorAlpha + posteriorBeta) ** 2 * (posteriorAlpha + posteriorBeta + 1)))).toFixed(4) : '-'}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>众数:</strong> {samples.length > 2 ? ((posteriorAlpha - 1) / (posteriorAlpha + posteriorBeta - 2)).toFixed(4) : '-'}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>均值:</strong> {(posteriorAlpha / (posteriorAlpha + posteriorBeta)).toFixed(4)}
                      </div>
                      <div className="bg-amber-50 rounded p-2">
                        <strong>样本数:</strong> {samples.length}
                      </div>
                    </div>
                  </div>
                )}

                {samples.length === 0 && (
                  <div className="bg-amber-100 rounded p-4 text-center text-amber-700 text-sm">
                    请先运行蒙特卡洛模拟以观察演化过程
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            🎯 20.3节核心总结
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">先验</div>
              <div className="text-slate-600">Uniform(0,1) = Beta(1,1)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">似然</div>
              <div className="text-slate-600">Bernoulli(θ) IID</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">后验</div>
              <div className="text-slate-600">Beta(s+1, n-s+1)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-orange-700 mb-1">特点</div>
              <div className="text-slate-600">无信息先验</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
