'use client';
import { useState } from 'react';

export default function RandomVariableFunctionsPlay() {
  const [transformMode, setTransformMode] = useState<'linear' | 'nonlinear'>('linear');
  const [selectedTransform, setSelectedTransform] = useState('demean');

  // Mock iris data statistics (sepal length and width)
  const mu1 = 5.843; // mean sepal length
  const mu2 = 3.057; // mean sepal width
  const sigma1 = 0.828; // std sepal length
  const sigma2 = 0.436; // std sepal width

  // Sample data points (simplified for visualization)
  const sampleX1 = [5.1, 4.9, 7.0, 6.4, 5.8];
  const sampleX2 = [3.5, 3.0, 3.2, 3.2, 2.7];

  // Compute transformations
  const computeTransform = (x1: number, x2: number, type: string) => {
    switch(type) {
      case 'demean1': return x1 - mu1;
      case 'demean2': return x2 - mu2;
      case 'sum': return x1 + x2;
      case 'diff': return x1 - x2;
      case 'product': return x1 * x2;
      case 'ratio': return x1 / x2;
      case 'square1': return x1 * x1;
      case 'log1': return Math.log(x1);
      default: return 0;
    }
  };

  const linearTransforms = [
    { id: 'demean1', name: 'X₁ - E(X₁)', desc: '花萼长度去均值', formula: `X₁ - ${mu1.toFixed(3)}` },
    { id: 'demean2', name: 'X₂ - E(X₂)', desc: '花萼宽度去均值', formula: `X₂ - ${mu2.toFixed(3)}` },
    { id: 'sum', name: 'X₁ + X₂', desc: '花萼长度+宽度', formula: 'X₁ + X₂' },
    { id: 'diff', name: 'X₁ - X₂', desc: '花萼长度-宽度', formula: 'X₁ - X₂' },
  ];

  const nonlinearTransforms = [
    { id: 'product', name: 'X₁ × X₂', desc: '花萼长度×宽度', formula: 'X₁ × X₂' },
    { id: 'ratio', name: 'X₁ / X₂', desc: '花萼长度/宽度', formula: 'X₁ / X₂' },
    { id: 'square1', name: 'X₁²', desc: '花萼长度平方', formula: 'X₁²' },
    { id: 'log1', name: 'ln(X₁)', desc: '花萼长度对数', formula: 'ln(X₁)' },
  ];

  const currentTransforms = transformMode === 'linear' ? linearTransforms : nonlinearTransforms;
  const currentTransform = currentTransforms.find(t => t.id === selectedTransform) || currentTransforms[0];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎲 随机变量的函数：以鸢尾花为例
        </h3>
        <p className="text-sm text-slate-500">Functions of Random Variables: Iris Dataset Example</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">变换类型</h4>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setTransformMode('linear');
                  setSelectedTransform('demean1');
                }}
                className={`w-full px-3 py-2 rounded text-xs ${
                  transformMode === 'linear'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                线性变换
              </button>
              <button
                onClick={() => {
                  setTransformMode('nonlinear');
                  setSelectedTransform('product');
                }}
                className={`w-full px-3 py-2 rounded text-xs ${
                  transformMode === 'nonlinear'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                非线性变换
              </button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${transformMode === 'linear' ? 'bg-blue-100' : 'bg-purple-100'}`}>
            <h4 className={`font-bold mb-3 text-sm ${transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'}`}>
              选择具体变换
            </h4>
            <div className="space-y-2">
              {currentTransforms.map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTransform(t.id)}
                  className={`w-full px-2 py-2 rounded text-xs text-left ${
                    selectedTransform === t.id
                      ? transformMode === 'linear' 
                        ? 'bg-blue-500 text-white font-semibold'
                        : 'bg-purple-500 text-white font-semibold'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">{t.name}</div>
                  <div className="text-[10px] opacity-80">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-xs text-amber-700 space-y-2">
              <div><strong>鸢尾花数据：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X₁: 花萼长度<br/>
                X₂: 花萼宽度<br/>
                E(X₁) = {mu1.toFixed(3)}<br/>
                E(X₂) = {mu2.toFixed(3)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Current Transform Display */}
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className={`text-sm font-medium mb-4 text-center ${
                transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
              }`}>
                当前变换：{currentTransform.name}
              </div>

              <div className={`rounded-lg p-4 ${
                transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
              }`}>
                <div className={`font-bold mb-2 text-sm ${
                  transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                }`}>
                  变换公式
                </div>
                <div className="bg-white rounded p-3 font-mono text-center text-lg">
                  Y = {currentTransform.formula}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className={`rounded-lg p-3 ${
                  transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
                }`}>
                  <div className={`font-bold mb-2 text-xs ${
                    transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                  }`}>
                    样本计算示例
                  </div>
                  <div className="bg-white rounded p-2 space-y-1 text-[10px] font-mono">
                    {sampleX1.slice(0, 3).map((x1, i) => {
                      const x2 = sampleX2[i];
                      const y = computeTransform(x1, x2, selectedTransform);
                      return (
                        <div key={i}>
                          ({x1.toFixed(1)}, {x2.toFixed(1)}) → {y.toFixed(3)}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={`rounded-lg p-3 ${
                  transformMode === 'linear' ? 'bg-blue-50' : 'bg-purple-50'
                }`}>
                  <div className={`font-bold mb-2 text-xs ${
                    transformMode === 'linear' ? 'text-blue-700' : 'text-purple-700'
                  }`}>
                    变换特性
                  </div>
                  <div className="bg-white rounded p-2 text-[10px]">
                    {transformMode === 'linear' ? (
                      <div className="space-y-1">
                        <div>✓ 保持线性关系</div>
                        <div>✓ 期望可加性</div>
                        <div>✓ 方差可预测</div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div>• 改变分布形状</div>
                        <div>• 期望不可加</div>
                        <div>• 引入非线性</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Transformation Types Comparison */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="font-bold text-blue-700 mb-2 text-sm">线性变换示例</div>
                <div className="text-xs text-blue-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>去均值：</strong>X₁ - E(X₁)<br/>
                    <span className="text-[10px]">中心化数据，期望变为0</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>标准化：</strong>(X₁ - E(X₁))/σ₁<br/>
                    <span className="text-[10px]">Z-score，期望0方差1</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>线性组合：</strong>aX₁ + bX₂<br/>
                    <span className="text-[10px]">加权求和，仿射变换</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="font-bold text-purple-700 mb-2 text-sm">非线性变换示例</div>
                <div className="text-xs text-purple-600 space-y-2">
                  <div className="bg-white rounded p-2">
                    <strong>乘积：</strong>X₁ × X₂<br/>
                    <span className="text-[10px]">面积、交互作用</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>比例：</strong>X₁ / X₂<br/>
                    <span className="text-[10px]">形状指标、归一化</span>
                  </div>
                  <div className="bg-white rounded p-2">
                    <strong>对数：</strong>ln(X₁)<br/>
                    <span className="text-[10px]">压缩尺度、稳定方差</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Applications */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
              <div className="font-bold text-green-700 mb-2 text-sm">鸢尾花数据应用</div>
              <div className="text-xs text-green-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>特征工程目的：</strong>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>发现<strong>新的线性关系</strong></li>
                    <li>提高<strong>分类判别能力</strong></li>
                    <li>改善<strong>正态性</strong></li>
                    <li>识别<strong>离群值</strong></li>
                  </ul>
                </div>
                <div className="bg-white rounded p-3">
                  <strong>图1展示内容：</strong><br/>
                  经过6种变换后得到的成对特征散点图，展现不同变换对数据分布和关系的影响。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>线性变换</strong> — 期望E(aX+b) = aE(X)+b，方差var(aX+b) = a²var(X)</li>
          <li><strong>非线性变换</strong> — 期望、方差需重新计算，分布形状可能改变</li>
          <li><strong>去均值</strong> — 中心化数据，E(X-μ) = 0</li>
          <li><strong>标准化</strong> — Z-score，E(Z)=0, var(Z)=1</li>
          <li><strong>乘积/比例</strong> — 创建交互特征，非线性关系</li>
          <li><strong>对数变换</strong> — 稳定方差，改善正态性</li>
        </ul>
      </div>
    </div>
  );
}
