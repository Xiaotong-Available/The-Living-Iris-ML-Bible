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
          
          <text x={width / 2} y={height - 2} fontSize="10" fill="#64748b" textAnchor="middle">θ</text>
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
          走地鸡兔：很可能一半一半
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
            确信程度
          </Button>
          <Button
            onClick={() => setViewMode('comparison')}
            variant={viewMode === 'comparison' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            先验vs似然
          </Button>
          <Button
            onClick={() => setViewMode('simulation')}
            variant={viewMode === 'simulation' ? 'default' : 'outline'}
            size="sm"
          >
            <Play className="w-4 h-4 mr-1" />
            蒙特卡洛
          </Button>
          <Button
            onClick={() => setViewMode('blend')}
            variant={viewMode === 'blend' ? 'default' : 'outline'}
            size="sm"
          >
            <Layers className="w-4 h-4 mr-1" />
            分布糅合
          </Button>
        </div>

        {/* Confidence Mode */}
        {viewMode === 'confidence' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-800 mb-4">
                Beta(α, α) 先验分布：不同确信程度
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-purple-700">
                  农夫认为鸡兔比例<strong>接近1:1</strong>，即兔子比例为<strong>50%</strong>。
                  但是对这个比例的<strong>确信程度不同</strong>。
                </div>

                <div className="bg-purple-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>Θ</sub>(θ) = θ<sup>α-1</sup>(1-θ)<sup>α-1</sup> / B(α,α)
                  </div>
                  <div className="text-xs text-center text-purple-700">
                    公式(22)：Beta(α, α) 先验分布
                  </div>
                </div>

                {/* Alpha selector */}
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-slate-700 min-w-[100px]">参数 α:</span>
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
                    <strong>均值:</strong> {getMean(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>众数:</strong> {alpha > 1 ? getMode(alpha, alpha).toFixed(4) : 'N/A'}
                  </div>
                  <div className="bg-purple-50 rounded p-2">
                    <strong>标准差:</strong> {getStdDev(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>方差:</strong> {getVariance(alpha, alpha).toFixed(4)}
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>对称性:</strong> Beta(α,α)
                  </div>
                  <div className="bg-pink-50 rounded p-2">
                    <strong>峰值位置:</strong> θ = 0.5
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
                      α = {val}
                    </Button>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">α &lt; 1</div>
                    <div className="text-xs text-blue-700">
                      特别"清奇"观点<br/>
                      农场要么都是鸡<br/>
                      要么都是兔<br/>
                      两端概率高
                    </div>
                  </div>

                  <div className="bg-green-50 rounded p-4">
                    <div className="font-bold text-green-800 mb-2 text-sm">α = 1</div>
                    <div className="text-xs text-green-700">
                      Uniform(0,1)<br/>
                      不持立场<br/>
                      无信息先验<br/>
                      完全平坦
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded p-4">
                    <div className="font-bold text-purple-800 mb-2 text-sm">α &gt; 1</div>
                    <div className="text-xs text-purple-700">
                      确信比例1:1<br/>
                      α越大越确信<br/>
                      分布越细高<br/>
                      方差越小
                    </div>
                  </div>
                </div>

                {/* Variance plot */}
                <div className="bg-white rounded p-4">
                  <div className="text-sm font-medium text-slate-700 mb-2">
                    图16：Beta(α, α) 方差随参数α变化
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
                    <text x="250" y="140" fontSize="12" fill="#64748b" textAnchor="middle">α</text>
                    <text x="10" y="20" fontSize="12" fill="#64748b">方差</text>
                  </svg>
                  <div className="text-xs text-slate-500 mt-2">
                    α越大，方差越小，分布越细高，确信度越高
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
                先验 vs 似然对比
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-indigo-700">
                  对比<strong>先验分布 Beta(α, α)</strong> 和 <strong>归一化似然分布 Beta(s+1, n-s+1)</strong>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-slate-700 min-w-[100px]">先验参数 α:</span>
                    <Slider
                      value={[alpha]}
                      onValueChange={(v) => setAlpha(v[0])}
                      min={1}
                      max={16}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm font-bold text-indigo-600 min-w-[60px]">
                      α = {alpha}
                    </span>
                  </div>
                </div>

                {n > 0 && (
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-sm font-medium text-slate-700 mb-2">
                      图19/20：先验、似然、后验对比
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
                      <text x="250" y="195" fontSize="10" fill="#64748b" textAnchor="middle">θ</text>
                    </svg>
                    
                    <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-pink-500 border-dashed border-2"></div>
                        <span>先验 Beta({alpha},{alpha})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-gray-400"></div>
                        <span>似然 Beta({s+1},{n-s+1})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-indigo-500"></div>
                        <span>后验 Beta({s+alpha},{n-s+alpha})</span>
                      </div>
                    </div>
                  </div>
                )}

                {n === 0 && (
                  <div className="bg-indigo-100 rounded p-4 text-center text-indigo-700 text-sm">
                    请切换到蒙特卡洛模式生成样本数据
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-indigo-50 rounded p-4">
                    <div className="font-bold text-indigo-800 mb-2 text-sm">先验分布特征</div>
                    <div className="text-xs text-indigo-700 space-y-1">
                      • 峰值位置：θ = 0.5<br/>
                      • α越大越细高<br/>
                      • 代表主观经验<br/>
                      • 与样本无关
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded p-4">
                    <div className="font-bold text-blue-800 mb-2 text-sm">似然分布特征</div>
                    <div className="text-xs text-blue-700 space-y-1">
                      • 峰值：MLE = s/n<br/>
                      • 只看数据<br/>
                      • 频率派观点<br/>
                      • 与先验无关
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
                蒙特卡洛模拟：观察后验演化
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-slate-700">先验参数 α</div>
                    <Slider
                      value={[alpha]}
                      onValueChange={(v) => setAlpha(v[0])}
                      min={1}
                      max={16}
                      step={1}
                      disabled={samples.length > 0}
                    />
                    <div className="text-xs text-slate-500">当前: α = {alpha}</div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium text-slate-700">真实比例</div>
                    <Slider
                      value={[trueRatio]}
                      onValueChange={(v) => setTrueRatio(v[0])}
                      min={0}
                      max={1}
                      step={0.01}
                      disabled={samples.length > 0}
                    />
                    <div className="text-xs text-slate-500">当前: {(trueRatio * 100).toFixed(0)}%</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    disabled={samples.length >= 200}
                    variant={isPlaying ? 'destructive' : 'default'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                    {isPlaying ? '暂停' : '开始'}
                  </Button>
                  <Button onClick={() => setSamples([])} variant="outline">
                    重置
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="bg-slate-100 rounded p-2">
                    <strong>样本数 n:</strong> {n}
                  </div>
                  <div className="bg-blue-100 rounded p-2">
                    <strong>兔子 s:</strong> {s}
                  </div>
                  <div className="bg-orange-100 rounded p-2">
                    <strong>鸡 n-s:</strong> {n-s}
                  </div>
                  <div className="bg-green-100 rounded p-2">
                    <strong>观测:</strong> {n > 0 ? ((s/n)*100).toFixed(1) : '-'}%
                  </div>
                </div>

                {n > 0 && (
                  <div className="space-y-4">
                    <BetaPlot 
                      data={posteriorData} 
                      color="#10b981" 
                      label={`后验分布 Beta(${posteriorAlpha}, ${posteriorBeta})`}
                      width={500}
                      height={180}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 rounded p-4">
                        <div className="font-bold text-green-800 mb-2 text-sm">后验统计量</div>
                        <div className="text-xs text-green-700 space-y-1">
                          • 均值: {getMean(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          • 众数: {getMode(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          • 标准差: {getStdDev(posteriorAlpha, posteriorBeta).toFixed(4)}<br/>
                          • 方差: {getVariance(posteriorAlpha, posteriorBeta).toFixed(4)}
                        </div>
                      </div>

                      <div className="bg-emerald-50 rounded p-4">
                        <div className="font-bold text-emerald-800 mb-2 text-sm">观察</div>
                        <div className="text-xs text-emerald-700 space-y-1">
                          • α={alpha} (确信度)<br/>
                          • n={n} (样本数)<br/>
                          • 后验受先验和数据影响<br/>
                          • 样本越多，数据影响越大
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
                后验是先验和似然的"糅合"
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  后验分布 <strong>Beta(s+α, n-s+α)</strong> 好像是
                  先验分布 <strong>Beta(α, α)</strong> 和
                  似然分布 <strong>Beta(s+1, n-s+1)</strong> 的某种"糅合"！
                </div>

                <div className="bg-amber-50 rounded p-4 space-y-2">
                  <div className="font-mono text-sm">
                    先验: Beta(α, α)
                  </div>
                  <div className="text-center text-amber-400">+</div>
                  <div className="font-mono text-sm">
                    似然: Beta(s+1, n-s+1)
                  </div>
                  <div className="text-center text-amber-400">⇓</div>
                  <div className="font-mono text-sm">
                    后验: Beta(s+α, n-s+α)
                  </div>
                </div>

                {n > 0 && (
                  <div className="grid md:grid-cols-3 gap-4">
                    <BetaPlot 
                      data={priorData} 
                      color="#ec4899" 
                      label={`先验 Beta(${alpha},${alpha})`}
                      width={200}
                      height={150}
                    />
                    <BetaPlot 
                      data={likelihoodData} 
                      color="#9ca3af" 
                      label={`似然 Beta(${s+1},${n-s+1})`}
                      width={200}
                      height={150}
                    />
                    <BetaPlot 
                      data={posteriorData} 
                      color="#6366f1" 
                      label={`后验 Beta(${s+alpha},${n-s+alpha})`}
                      width={200}
                      height={150}
                    />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-amber-50 rounded p-4">
                    <div className="font-bold text-amber-800 mb-2 text-sm">糅合机制</div>
                    <div className="text-xs text-amber-700 space-y-1">
                      • 先验提供初始信念<br/>
                      • 似然提供数据证据<br/>
                      • 后验整合两者<br/>
                      • α控制先验权重<br/>
                      • n控制数据权重
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded p-4">
                    <div className="font-bold text-yellow-800 mb-2 text-sm">权重对比</div>
                    <div className="text-xs text-yellow-700 space-y-1">
                      • α大 → 先验影响大<br/>
                      • n大 → 数据影响大<br/>
                      • α=1 → 无信息先验<br/>
                      • n→∞ → 后验趋向MLE<br/>
                      • 动态平衡
                    </div>
                  </div>
                </div>

                {n === 0 && (
                  <div className="bg-amber-100 rounded p-4 text-center text-amber-700 text-sm">
                    请切换到蒙特卡洛模式生成样本以观察糅合效果
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            🎯 20.4节核心总结
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">先验</div>
              <div className="text-slate-600">Beta(α,α) 对称分布</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">确信度</div>
              <div className="text-slate-600">α↑ → 方差↓ → 确信↑</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">后验</div>
              <div className="text-slate-600">Beta(s+α, n-s+α)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-amber-700 mb-1">糅合</div>
              <div className="text-slate-600">先验+似然→后验</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
