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
      title: '先验分布', 
      subtitle: 'Prior Distribution',
      icon: <Shield className="w-5 h-5" />,
      color: 'blue',
      formula: 'f_Θ(θ)',
      description: '引入任何观测数据之前，参数Θ的概率分布'
    },
    { 
      id: 'likelihood', 
      title: '似然分布', 
      subtitle: 'Likelihood Distribution',
      icon: <Zap className="w-5 h-5" />,
      color: 'green',
      formula: 'f_{X|Θ}(x|θ)',
      description: '给定参数θ条件下，观察到数据X的分布'
    },
    { 
      id: 'joint', 
      title: '联合分布', 
      subtitle: 'Joint Distribution',
      icon: <Layers className="w-5 h-5" />,
      color: 'purple',
      formula: 'f_{X,Θ}(x,θ) = f_{X|Θ}(x|θ) · f_Θ(θ)',
      description: 'X和Θ的联合分布 = 似然 × 先验'
    },
    { 
      id: 'evidence', 
      title: '证据因子', 
      subtitle: 'Evidence',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'orange',
      formula: 'f_X(x) = ∫ f_{X,Θ}(x,θ) dθ',
      description: 'X的边缘分布，对θ积分消去θ，与θ无关'
    },
    { 
      id: 'posterior', 
      title: '后验分布', 
      subtitle: 'Posterior Distribution',
      icon: <Target className="w-5 h-5" />,
      color: 'red',
      formula: 'f_{Θ|X}(θ|x) = f_{X,Θ}(x,θ) / f_X(x)',
      description: '给定X=x条件下，Θ的条件概率分布'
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
          <text x={width / 2} y={height - 2} fontSize="10" fill="#64748b" textAnchor="middle">θ</text>
        </svg>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Layers className="w-6 h-6 text-purple-600" />
          一元贝叶斯公式详解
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
            概览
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
                贝叶斯推断五要素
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
                  贝叶斯定理推导流程
                </div>
                
                <div className="space-y-3">
                  {/* Step 1: Joint */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-purple-50 rounded p-3 text-center">
                      <div className="text-xs text-purple-600 mb-1">联合分布</div>
                      <div className="font-mono text-sm text-purple-900">
                        f<sub>X,Θ</sub>(x,θ) = f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">↓</div>

                  {/* Step 2: Evidence */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-orange-50 rounded p-3 text-center">
                      <div className="text-xs text-orange-600 mb-1">证据因子（对θ积分）</div>
                      <div className="font-mono text-sm text-orange-900">
                        f<sub>X</sub>(x) = ∫ f<sub>X,Θ</sub>(x,θ) dθ
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">↓</div>

                  {/* Step 3: Posterior */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-red-50 rounded p-3 text-center">
                      <div className="text-xs text-red-600 mb-1">后验分布（条件概率）</div>
                      <div className="font-mono text-sm text-red-900">
                        f<sub>Θ|X</sub>(θ|x) = f<sub>X,Θ</sub>(x,θ) / f<sub>X</sub>(x)
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">=</div>

                  {/* Final Formula */}
                  <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4">
                    <div className="text-center">
                      <div className="font-mono text-base text-indigo-900 mb-2">
                        f<sub>Θ|X</sub>(θ|x) = [f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)] / f<sub>X</sub>(x)
                      </div>
                      <div className="text-xs text-indigo-700">
                        后验 = (似然 × 先验) / 证据
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-2xl text-slate-400">∝</div>

                  {/* Proportional */}
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
                    <div className="text-center">
                      <div className="font-mono text-base text-green-900 mb-2">
                        f<sub>Θ|X</sub>(θ|x) ∝ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
                      </div>
                      <div className="text-xs text-green-700">
                        后验 ∝ 似然 × 先验
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-lg p-4">
                <h4 className="font-bold text-indigo-900 mb-2 text-sm">📌 关键要点</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 先验、后验是关于参数的分布</p>
                  <p>• 似然是给定参数下数据的分布</p>
                  <p>• 联合 = 似然 × 先验</p>
                  <p>• 证据通过积分消去参数θ</p>
                  <p>• 后验 = 联合 / 证据</p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">⚠️ 重要说明</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 统一使用f()表示所有分布</p>
                  <p>• 不区分PDF和PMF</p>
                  <p>• 积分可能没有解析解</p>
                  <p>• 需要数值积分或蒙特卡洛</p>
                  <p>• 正比关系在实际中常用</p>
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
                    <div className="text-sm font-bold text-slate-700 mb-2">数学表达式</div>
                    <div className="bg-slate-50 rounded p-3 font-mono text-sm text-slate-800">
                      {concept.formula}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-700 mb-2">定义</div>
                    <div className="text-sm text-slate-600">
                      {concept.description}
                    </div>
                  </div>

                  {/* Specific explanations */}
                  {concept.id === 'prior' && (
                    <div className="space-y-3">
                      <div className="bg-blue-50 rounded p-3 text-xs text-blue-800">
                        <strong>关键点：</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>Θ是随机变量，θ是变量</li>
                          <li>Θ = θ 代表随机变量Θ的取值为θ</li>
                          <li>先验分布独立于观测数据</li>
                          <li>代表"主观经验"或"初始信念"</li>
                        </ul>
                      </div>
                      <SimplePlot data={priorData} color="blue" label="先验分布 f_Θ(θ)" />
                    </div>
                  )}

                  {concept.id === 'likelihood' && (
                    <div className="space-y-3">
                      <div className="bg-green-50 rounded p-3 text-xs text-green-800">
                        <strong>关键点：</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>条件概率：给定θ，观察到X的分布</li>
                          <li>θ不同，似然分布不同</li>
                          <li>MLE的目标函数就是似然函数</li>
                          <li>对数似然：连乘变连加</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">观测数据 x:</span>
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
                        <SimplePlot data={likelihoodData} color="green" label={`似然分布 f_{X|Θ}(x=${x.toFixed(2)}|θ)`} />
                      </div>
                    </div>
                  )}

                  {concept.id === 'joint' && (
                    <div className="space-y-3">
                      <div className="bg-purple-50 rounded p-3 text-xs text-purple-800">
                        <strong>关键点：</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>联合 = 似然 × 先验</li>
                          <li>贝叶斯定理的基础</li>
                          <li>包含X和Θ的完整信息</li>
                          <li>公式(3)：f(x,θ) = f(x|θ)·f(θ)</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">观测数据 x:</span>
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
                        <SimplePlot data={jointData} color="purple" label={`联合分布 f_{X,Θ}(x=${x.toFixed(2)},θ)`} />
                      </div>
                    </div>
                  )}

                  {concept.id === 'evidence' && (
                    <div className="space-y-3">
                      <div className="bg-orange-50 rounded p-3 text-xs text-orange-800">
                        <strong>关键点：</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>对θ "偏积分"消去θ</li>
                          <li>结果与θ无关</li>
                          <li>也叫边缘分布</li>
                          <li>归一化常数</li>
                          <li>观测数据不影响先验选择</li>
                        </ul>
                      </div>
                      <div className="bg-white rounded p-4">
                        <div className="text-sm font-medium text-slate-700 mb-2">
                          证据因子值（给定x={x.toFixed(2)}）
                        </div>
                        <div className="text-3xl font-bold text-orange-600">
                          {generateEvidence(x).toFixed(4)}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          f<sub>X</sub>({x.toFixed(2)}) = ∫ f<sub>X,Θ</sub>({x.toFixed(2)},θ) dθ
                        </div>
                      </div>
                    </div>
                  )}

                  {concept.id === 'posterior' && (
                    <div className="space-y-3">
                      <div className="bg-red-50 rounded p-3 text-xs text-red-800">
                        <strong>关键点：</strong>
                        <ul className="mt-1 space-y-1 ml-4 list-disc">
                          <li>给定X=x条件下，Θ的条件概率</li>
                          <li>后验 = 联合 / 证据</li>
                          <li>整合"先验 + 样本数据"的结果</li>
                          <li>迭代中可作为新的先验</li>
                          <li>对参数的新"认识"</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-slate-700 min-w-[80px]">观测数据 x:</span>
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
                        <SimplePlot data={posteriorData} color="red" label={`后验分布 f_{Θ|X}(θ|x=${x.toFixed(2)})`} />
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
          <h3 className="text-lg font-bold text-teal-800 mb-4">🔑 正比关系</h3>
          
          <div className="bg-white rounded-xl p-5 space-y-4">
            <div className="text-sm text-teal-700">
              通过前两章的学习，我们知道<strong>后验与先验和似然乘积成正比</strong>：
            </div>

            <div className="bg-teal-50 rounded p-4">
              <div className="font-mono text-center text-base mb-2">
                f<sub>Θ|X</sub>(θ|x) ∝ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ)
              </div>
              <div className="text-xs text-center text-teal-700">
                公式(6)：后验 ∝ 似然 × 先验
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-teal-50 rounded p-4">
                <div className="font-bold text-teal-800 mb-2 text-sm">✓ 实用价值</div>
                <div className="text-xs text-teal-700 space-y-1">
                  • 避免计算复杂积分<br/>
                  • 证据因子仅作归一化<br/>
                  • 比较不同θ的相对大小<br/>
                  • 找到最大后验MAP
                </div>
              </div>

              <div className="bg-cyan-50 rounded p-4">
                <div className="font-bold text-cyan-800 mb-2 text-sm">⚠️ 局限性</div>
                <div className="text-xs text-cyan-700 space-y-1">
                  • 无法得到真正概率密度<br/>
                  • 蒙特卡洛模拟需完整公式<br/>
                  • 积分可能无解析解<br/>
                  • 需要数值方法（第22章）
                </div>
              </div>
            </div>

            <div className="bg-teal-100 rounded p-3 text-xs text-teal-800">
              <strong>💡 注意：</strong>
              本章例子中为了方便蒙特卡洛模拟，我们还是要完成 ∫ f<sub>X|Θ</sub>(x|θ) · f<sub>Θ</sub>(θ) dθ 积分。
              此外，这个积分很可能没有解析解（闭式解），可能需要用到数值积分或蒙特卡洛模拟。
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            🎯 20.2节核心总结
          </h4>
          <div className="grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white rounded p-3">
              <div className="font-bold text-indigo-700 mb-1">五个要素</div>
              <div className="text-slate-600">先验、似然、联合、证据、后验</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="font-bold text-purple-700 mb-1">核心公式</div>
              <div className="text-slate-600">后验 = (似然 × 先验) / 证据</div>
            </div>
            <div className="bg-white rounded p-3">
              <div className="font-bold text-green-700 mb-1">正比关系</div>
              <div className="text-slate-600">后验 ∝ 似然 × 先验</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
