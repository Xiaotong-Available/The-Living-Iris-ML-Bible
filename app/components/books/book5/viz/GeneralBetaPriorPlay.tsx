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
          
          <text x={width / 2} y={height - 2} fontSize="9" fill="#64748b" textAnchor="middle">θ</text>
          <text x="3" y={height - 2} fontSize="9" fill="#64748b">0</text>
          <text x={width - 3} y={height - 2} fontSize="9" fill="#64748b" textAnchor="end">1</text>
        </svg>
        <div className="text-xs text-slate-500 mt-1">
          众数: {mode.toFixed(3)} | 均值: {getMean(alpha, beta).toFixed(3)}
        </div>
      </div>
    );
  };

  return (
    <Card className="w-full max-w-6xl mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Layers className="w-6 h-6 text-amber-600" />
          走地鸡兔：更一般的情况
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
            自定义α和β
          </Button>
          <Button
            onClick={() => setViewMode('ratio13')}
            variant={viewMode === 'ratio13' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            众数=1/3
          </Button>
          <Button
            onClick={() => setViewMode('ratio14')}
            variant={viewMode === 'ratio14' ? 'default' : 'outline'}
            size="sm"
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            众数=1/4
          </Button>
        </div>

        {/* Custom Mode */}
        {viewMode === 'custom' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4">
                Beta(α, β) 一般形式
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-amber-700">
                  选用 <strong>Beta(α, β)</strong> 作为先验分布，其中 α 和 β <strong>不一定相等</strong>。
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-mono text-center text-sm mb-2">
                    f<sub>Θ</sub>(θ) = θ<sup>α-1</sup>(1-θ)<sup>β-1</sup> / B(α,β)
                  </div>
                  <div className="text-xs text-center text-amber-700">
                    公式(38)：Beta(α, β) 一般形式
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-slate-700 min-w-[80px]">参数 α:</span>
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
                      <span className="text-sm font-medium text-slate-700 min-w-[80px]">参数 β:</span>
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
                    <strong>α:</strong> {alpha.toFixed(1)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>β:</strong> {beta.toFixed(1)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>众数:</strong> {alpha > 1 && beta > 1 ? currentMode.toFixed(3) : 'N/A'}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>均值:</strong> {getMean(alpha, beta).toFixed(3)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>标准差:</strong> {getStdDev(alpha, beta).toFixed(3)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>方差:</strong> {getVariance(alpha, beta).toFixed(4)}
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <strong>α+β:</strong> {(alpha + beta).toFixed(1)}
                  </div>
                  <div className="bg-orange-50 rounded p-2">
                    <strong>α/β:</strong> {(alpha / beta).toFixed(3)}
                  </div>
                </div>

                <div className="bg-amber-50 rounded p-4">
                  <div className="font-bold text-amber-800 mb-2 text-sm">众数公式（公式39）</div>
                  <div className="font-mono text-xs bg-white rounded p-2 mb-2">
                    众数 = (α-1) / (α+β-2), 当 α,β &gt; 1
                  </div>
                  <div className="text-xs text-amber-700">
                    • α &gt; β：众数偏右（兔子多）<br/>
                    • α &lt; β：众数偏左（鸡多）<br/>
                    • α = β：众数=0.5（对称）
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
                兔子比例 = 1/3 的不同确信度
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-blue-700">
                  假设农夫认为兔子比例为 <strong>1/3</strong>，则众数应该等于1/3。
                </div>

                <div className="bg-blue-50 rounded p-4 space-y-2">
                  <div className="font-mono text-xs bg-white rounded p-2">
                    众数 = (α-1)/(α+β-2) = 1/3
                  </div>
                  <div className="text-center text-blue-400">⇓</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    β = 2α - 1
                  </div>
                  <div className="text-xs text-center text-blue-700">
                    公式(40-41)：α和β的关系
                  </div>
                </div>

                <div className="bg-blue-100 rounded p-3 text-xs text-blue-800">
                  <strong>💡 观察图28：</strong>
                  这些图像有一个共同特点，众数都是 1/3。
                  但随着α增大（同时β=2α-1），分布越来越细高，确信度越来越高。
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
                    <div className="font-bold text-blue-800 mb-2 text-sm">参数对比</div>
                    <div className="text-xs text-blue-700 space-y-1">
                      {ratio13Pairs.map(({ alpha: a, beta: b }) => (
                        <div key={`${a}-${b}`}>
                          • Beta({a}, {b}): α+β={a+b}, 标准差={getStdDev(a, b).toFixed(4)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded p-4">
                    <div className="font-bold text-cyan-800 mb-2 text-sm">确信度变化</div>
                    <div className="text-xs text-cyan-700 space-y-1">
                      • α越大，β也越大<br/>
                      • α+β越大，确信度越高<br/>
                      • 标准差越小，分布越细高<br/>
                      • 但众数始终保持在1/3<br/>
                      • 关系：β = 2α - 1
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
                兔子比例 = 1/4 的不同确信度
              </h3>

              <div className="bg-white rounded-xl p-5 space-y-4">
                <div className="text-sm text-green-700">
                  如果农夫认为兔子比例为 <strong>1/4</strong>，则众数应该等于1/4。
                </div>

                <div className="bg-green-50 rounded p-4 space-y-2">
                  <div className="font-mono text-xs bg-white rounded p-2">
                    众数 = (α-1)/(α+β-2) = 1/4
                  </div>
                  <div className="text-center text-green-400">⇓</div>
                  <div className="font-mono text-xs bg-white rounded p-2">
                    β = 3α - 2
                  </div>
                  <div className="text-xs text-center text-green-700">
                    公式(42-43)：α和β的关系
                  </div>
                </div>

                <div className="bg-green-100 rounded p-3 text-xs text-green-800">
                  <strong>💡 观察图29：</strong>
                  满足条件 β = 3α - 2 时，当α不断增大，兔子的比例虽然还是1/4，
                  但是先验分布变得越发细高，这代表着<strong>确信程度提高，"信念"增强</strong>。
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
                    <div className="font-bold text-green-800 mb-2 text-sm">参数对比</div>
                    <div className="text-xs text-green-700 space-y-1">
                      {ratio14Pairs.map(({ alpha: a, beta: b }) => (
                        <div key={`${a}-${b}`}>
                          • Beta({a}, {b}): α+β={a+b}, 标准差={getStdDev(a, b).toFixed(4)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded p-4">
                    <div className="font-bold text-emerald-800 mb-2 text-sm">确信度变化</div>
                    <div className="text-xs text-emerald-700 space-y-1">
                      • α越大，β也越大<br/>
                      • α+β越大，确信度越高<br/>
                      • 标准差越小，分布越细高<br/>
                      • 但众数始终保持在1/4<br/>
                      • 关系：β = 3α - 2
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
            📊 不同比例对比
          </h3>

          <div className="bg-white rounded-xl p-5 space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-purple-50 rounded p-4">
                <div className="font-bold text-purple-800 mb-2 text-sm">对称情况</div>
                <div className="text-xs text-purple-700">
                  • α = β<br/>
                  • 众数 = 0.5<br/>
                  • 关于θ=0.5对称<br/>
                  • 例：Beta(4,4)
                </div>
              </div>

              <div className="bg-blue-50 rounded p-4">
                <div className="font-bold text-blue-800 mb-2 text-sm">众数=1/3</div>
                <div className="text-xs text-blue-700">
                  • β = 2α - 1<br/>
                  • 偏向左侧<br/>
                  • 鸡多兔少<br/>
                  • 例：Beta(4,7)
                </div>
              </div>

              <div className="bg-green-50 rounded p-4">
                <div className="font-bold text-green-800 mb-2 text-sm">众数=1/4</div>
                <div className="text-xs text-green-700">
                  • β = 3α - 2<br/>
                  • 更偏左侧<br/>
                  • 鸡更多<br/>
                  • 例：Beta(4,10)
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded p-3 text-xs text-purple-800">
              <strong>🎯 核心洞察：</strong>
              通过调节α和β的关系，可以让先验分布的<strong>众数位于任意期望位置</strong>。
              同时，通过增大α和β的值（保持它们的比例关系），可以提高对该众数位置的<strong>确信度</strong>。
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl p-4">
          <h4 className="font-bold text-slate-800 mb-3 text-sm text-center">
            🎯 20.5节核心总结
          </h4>
          <div className="grid md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-amber-700 mb-1">一般形式</div>
              <div className="text-slate-600">Beta(α,β) α≠β</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-blue-700 mb-1">众数公式</div>
              <div className="text-slate-600">(α-1)/(α+β-2)</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-green-700 mb-1">任意比例</div>
              <div className="text-slate-600">调节α和β关系</div>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <div className="font-bold text-purple-700 mb-1">确信度</div>
              <div className="text-slate-600">α+β越大越确信</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
