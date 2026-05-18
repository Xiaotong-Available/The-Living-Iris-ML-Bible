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
    { name: '床头', icon: <Bed className="w-6 h-6" />, initialPrior: 0.35, evidenceStrength: 0.8 },
    { name: '卫生间', icon: <Bath className="w-6 h-6" />, initialPrior: 0.25, evidenceStrength: 0.6 },
    { name: '沙发', icon: <Sofa className="w-6 h-6" />, initialPrior: 0.20, evidenceStrength: 0.7 },
    { name: '厨房', icon: <Coffee className="w-6 h-6" />, initialPrior: 0.10, evidenceStrength: 0.3 },
    { name: '书房', icon: <BookOpen className="w-6 h-6" />, initialPrior: 0.10, evidenceStrength: 0.4 },
  ];

  const maxSteps = 3;

  const calculatePosterior = (location: Location, currentStep: number): number => {
    if (currentStep === 0) return location.initialPrior;
    
    // Simulate Bayesian update: posterior ∝ likelihood × prior
    const likelihood = location.name === '床头' ? 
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
    { step: 0, action: '初始状态', thought: '基于日常经验，手机最可能在哪？', color: 'bg-slate-100' },
    { step: 1, action: '床头没找到', thought: '更新概率：排除床头，卫生间可能性上升', color: 'bg-blue-100' },
    { step: 2, action: '卫生间没找到', thought: '再次更新：沙发可能性大幅上升', color: 'bg-purple-100' },
    { step: 3, action: '沙发上找到！', thought: '贝叶斯推断成功！', color: 'bg-green-100' },
  ];

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Brain className="w-6 h-6 text-indigo-600" />
          贝叶斯推断：人脑的思维方式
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
            概念图
          </Button>
          <Button
            onClick={() => setViewMode('phone')}
            variant={viewMode === 'phone' ? 'default' : 'outline'}
            size="sm"
          >
            <Search className="w-4 h-4 mr-1" />
            找手机示例
          </Button>
          <Button
            onClick={() => setViewMode('learning')}
            variant={viewMode === 'learning' ? 'default' : 'outline'}
            size="sm"
          >
            <Brain className="w-4 h-4 mr-1" />
            迭代学习
          </Button>
        </div>

        {/* Concept View: Brain as Bayesian Machine */}
        {viewMode === 'concept' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8">
              <div className="text-center mb-8">
                <Brain className="w-16 h-16 mx-auto text-indigo-600 mb-4" />
                <h3 className="text-lg font-bold text-indigo-900 mb-2">
                  人脑：一台贝叶斯推断机器
                </h3>
                <p className="text-sm text-indigo-700">
                  在以往的经验（先验概率）基础上，结合新的数据，得到新的概率（后验概率）
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">🧠</span>
                    </div>
                    <h4 className="font-bold text-blue-900">先验概率</h4>
                    <p className="text-xs text-blue-600 mt-1">Prior</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>• 日常经验积累</p>
                    <p>• 主观信念</p>
                    <p>• 历史数据</p>
                    <p>• 领域知识</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">📊</span>
                    </div>
                    <h4 className="font-bold text-green-900">新数据</h4>
                    <p className="text-xs text-green-600 mt-1">Data</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>• 当前观察</p>
                    <p>• 实时输入</p>
                    <p>• 环境反馈</p>
                    <p>• 似然信息</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h4 className="font-bold text-purple-900">后验概率</h4>
                    <p className="text-xs text-purple-600 mt-1">Posterior</p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>• 更新后的信念</p>
                    <p>• 融合经验与数据</p>
                    <p>• 新的认知</p>
                    <p>• 下一次先验</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-lg p-4">
                <div className="flex items-center justify-center gap-4 text-sm font-mono">
                  <span className="text-purple-700">后验</span>
                  <span className="text-slate-400">∝</span>
                  <span className="text-green-700">似然</span>
                  <span className="text-slate-400">×</span>
                  <span className="text-blue-700">先验</span>
                </div>
                <div className="text-center text-xs text-slate-500 mt-2">
                  Posterior ∝ Likelihood × Prior
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-blue-900 mb-2 text-sm">🧠 贝叶斯学派</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 参数是随机变量，有分布</p>
                  <p>• 考虑先验知识和经验</p>
                  <p>• 结果是概率分布</p>
                  <p>• 小样本时更可靠</p>
                  <p>• 可以迭代更新</p>
                </div>
              </div>

              <div className="bg-orange-50 rounded-lg p-4">
                <h4 className="font-bold text-orange-900 mb-2 text-sm">📊 频率学派</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 参数是固定未知值</p>
                  <p>• 只依赖样本数据</p>
                  <p>• 结果是点估计</p>
                  <p>• 需要大样本</p>
                  <p>• 地毯式搜索</p>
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
                  <h3 className="font-bold text-blue-900">找手机的贝叶斯推断</h3>
                  <p className="text-sm text-blue-600">基于经验 + 最新数据，不断更新最可能位置</p>
                </div>
              </div>

              {/* Step Control */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-sm font-medium text-slate-700">搜索步骤:</span>
                  <Slider
                    value={[step]}
                    onValueChange={(v) => setStep(v[0])}
                    min={0}
                    max={maxSteps}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-bold text-indigo-600 min-w-[80px]">
                    步骤 {step}/{maxSteps}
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
                              最可能
                            </span>
                          )}
                          {isMax && step === maxSteps && (
                            <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">
                              ✓ 找到了！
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
                <h4 className="font-bold text-indigo-900 mb-2 text-sm">🎯 贝叶斯推断优势</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 利用历史经验（先验）</p>
                  <p>• 结合最新信息（数据）</p>
                  <p>• 给出概率分布，不是单点</p>
                  <p>• 可以迭代更新</p>
                  <p>• 符合人类思维方式</p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">⚠️ 频率派做法</h4>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• 不考虑经验</p>
                  <p>• 只依赖当前数据</p>
                  <p>• 如同扫地机器人</p>
                  <p>• 地毯式逐点扫描</p>
                  <p>• 效率较低</p>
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
                  迭代式贝叶斯学习
                </h3>
                <p className="text-sm text-purple-600">
                  后验概率 → 新的先验概率 → 新的后验概率 ...
                </p>
              </div>

              <div className="space-y-4">
                {/* Iteration 0 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">迭代 0</div>
                      <div className="font-bold text-blue-700">先验</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-blue-100 rounded p-3 text-xs text-blue-900">
                        <strong>初始经验：</strong>日复一日找手机的历史经验
                        <div className="mt-1 text-blue-700">→ 床头 (35%), 卫生间 (25%), 沙发 (20%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">↓</div>
                </div>

                {/* Iteration 1 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">迭代 1</div>
                      <div className="font-bold text-green-700">数据</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-green-100 rounded p-3 text-xs text-green-900">
                        <strong>新数据：</strong>昨晚睡前在床上刷手机
                        <div className="mt-1 text-green-700">→ 床头可能性最高</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="bg-purple-100 rounded-lg px-4 py-2 text-xs font-mono text-purple-700">
                    贝叶斯定理：后验 ∝ 似然 × 先验
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-purple-700">后验</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 rounded p-3 text-xs text-purple-900">
                        <strong>更新后：</strong>床头概率大幅上升
                        <div className="mt-1 text-purple-700">→ 床头 (50%), 沙发 (20%), 卫生间 (15%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">↓</div>
                </div>

                {/* Iteration 2 */}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="text-xs text-slate-500 mb-1">迭代 2</div>
                      <div className="font-bold text-blue-700">新先验</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-blue-100 rounded p-3 text-xs text-blue-900">
                        <strong>前一次后验：</strong>变成新的先验
                        <div className="mt-1 text-blue-700">→ 床头 (50%), 沙发 (20%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-2xl text-slate-400">↓</div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-green-700">新数据</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-green-100 rounded p-3 text-xs text-green-900">
                        <strong>新观察：</strong>床头没找到！
                        <div className="mt-1 text-green-700">→ 排除床头，其他位置概率上升</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="bg-purple-100 rounded-lg px-4 py-2 text-xs font-mono text-purple-700">
                    再次应用贝叶斯定理
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-24 text-center">
                      <div className="font-bold text-purple-700">新后验</div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-purple-100 rounded p-3 text-xs text-purple-900">
                        <strong>再次更新：</strong>沙发可能性最高
                        <div className="mt-1 text-purple-700">→ 沙发 (45%), 卫生间 (30%), 厨房 (15%), ...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="text-xl text-slate-400">...</div>
                </div>

                <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4 text-center">
                  <div className="text-2xl mb-2">🎉</div>
                  <div className="font-bold text-green-900">循环往复，直到找到手机！</div>
                  <div className="text-xs text-green-700 mt-1">
                    每一次的后验都成为下一次的先验
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-lg p-4">
              <h4 className="font-bold text-indigo-900 mb-3 text-sm">💡 关键洞察</h4>
              <div className="grid md:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="bg-white rounded p-3">
                  <strong className="text-indigo-700">个人学习：</strong>
                  <p className="mt-1">人生来就是"学习机器"，通过不断学习（数据输入），更新对世界的认知（更新模型参数）</p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-purple-700">人类进步：</strong>
                  <p className="mt-1">在新数据影响下，人类一次次创造、推翻、重构知识体系，推动认知进步</p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-blue-700">科学发展：</strong>
                  <p className="mt-1">从地心说到日心说，从牛顿力学到相对论，都是贝叶斯推断的过程</p>
                </div>
                <div className="bg-white rounded p-3">
                  <strong className="text-green-700">持续更新：</strong>
                  <p className="mt-1">后验可以作为新的先验，知识体系循环迭代，永不停止</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            🎯 贝叶斯推断核心思想
          </h4>
          <div className="grid md:grid-cols-3 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">🧠</div>
              <strong className="text-blue-700">更贴合人脑</strong>
              <p className="text-slate-600 mt-1">人脑运作方式就是贝叶斯推断</p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">🔄</div>
              <strong className="text-purple-700">迭代更新</strong>
              <p className="text-slate-600 mt-1">后验变先验，持续学习进化</p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="text-2xl mb-2">📊</div>
              <strong className="text-green-700">整合信息</strong>
              <p className="text-slate-600 mt-1">经验 + 数据 = 智慧决策</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
