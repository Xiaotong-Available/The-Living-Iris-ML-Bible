'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

const BinomialDistributionVisualizer = dynamic(() => import('./components/BinomialDistributionVisualizer'), { ssr: false });
const DiscreteDistributionComparison = dynamic(() => import('./components/DiscreteDistributionComparison'), { ssr: false });
const ContinuousDistributionExplorer = dynamic(() => import('./components/ContinuousDistributionExplorer'), { ssr: false });
const RandomWalkSimulator = dynamic(() => import('./components/RandomWalkSimulator'), { ssr: false });

export default function Chapter20() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-teal-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第20章
            </span>
            <span className="px-3 py-1 bg-emerald-500/30 rounded-full text-sm">
              概率论基础
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">概率入门</h1>
          <p className="text-2xl text-teal-100 mb-2">Probability Intro</p>
          <p className="text-teal-200">探索随机现象的数学规律：概率基础、概率分布</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-teal-900 mb-3">📚 本章导览</h2>
          <p className="text-slate-700 mb-3">
            概率论是研究随机现象数量规律的数学分支。本章将介绍概率的基本概念，通过二项式树和抛硬币实验，直观理解概率分布和大数定律。
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-teal-700">20.1 二项式树与二项分布</div>
              <div className="text-sm text-slate-600">二项式系数、二项分布概率</div>
            </div>
            <div className="bg-white p-3 rounded">
              <div className="font-semibold text-emerald-700">20.2 抛硬币实验</div>
              <div className="text-sm text-slate-600">随机试验、大数定律</div>
            </div>
          </div>
        </div>

        <section className="mb-16" id="section-20-1">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.1 二项式树与二项分布
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-blue-700">二项式树</strong>是二项分布的图形化表示，用于展示二项试验的可能结果及其层级结构。每一层代表一次试验，节点表示可能的结果。
            </p>
            <p className="text-slate-700">
              在 n 次独立的伯努利试验中，每次试验只有两种可能结果（成功或失败），成功的概率为 p，则成功 k 次的概率服从<strong className="text-blue-700">二项分布</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二项分布的数学定义</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                P(X = k) = C(n, k) · p<sup>k</sup> · (1-p)<sup>n-k</sup>
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>其中 C(n, k) = n! / (k! · (n-k)!)</div>
                <div>n：试验次数</div>
                <div>k：成功次数，k = 0, 1, 2, ..., n</div>
                <div>p：单次试验成功的概率</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (1) 二项分布概率质量函数</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-slate-800 mb-2">二项式系数 C(n, k)</h4>
                <p className="text-sm text-slate-700 mb-2">
                  表示从 n 次试验中选择 k 次成功的组合数，也称为"n 选 k"
                </p>
                <div className="font-mono text-sm bg-white p-2 rounded">
                  C(5, 2) = 5!/(2!·3!) = 10
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-slate-800 mb-2">杨辉三角</h4>
                <p className="text-sm text-slate-700 mb-2">
                  二项式系数可通过杨辉三角递推计算
                </p>
                <div className="font-mono text-xs text-center leading-relaxed">
                  <div>1</div>
                  <div>1 1</div>
                  <div>1 2 1</div>
                  <div>1 3 3 1</div>
                  <div>1 4 6 4 1</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二项式树可视化（n = 5）</h3>
            
            <svg viewBox="0 0 1000 700" className="w-full h-auto border border-slate-200 rounded">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                二项式树结构：n = 5 层
              </text>
              
              <g transform="translate(300, 350)">
                <line x1="-20" y1="0" x2="380" y2="0" stroke="#cbd5e1" strokeWidth="1"/>
                <line x1="0" y1="250" x2="0" y2="-250" stroke="#cbd5e1" strokeWidth="1"/>
                
                <text x="380" y="15" className="text-xs fill-slate-600">层数</text>
                <text x="-30" y="-240" className="text-xs fill-slate-600">位置</text>

                {(() => {
                  const elements: React.ReactElement[] = [];
                  for (let i = 0; i < 5; i++) {
                    const numNodes = i + 1;
                    for (let j = 0; j < numNodes; j++) {
                      const x = i * 80;
                      const y = (j - i/2) * 80;
                      
                      if (i < 4) {
                        elements.push(
                          <line
                            key={`line-${i}-${j}-0`}
                            x1={x}
                            y1={y}
                            x2={x + 80}
                            y2={y + 40}
                            stroke="#10b981"
                            strokeWidth="2"
                            opacity="0.6"
                          />
                        );
                        elements.push(
                          <line
                            key={`line-${i}-${j}-1`}
                            x1={x}
                            y1={y}
                            x2={x + 80}
                            y2={y - 40}
                            stroke="#10b981"
                            strokeWidth="2"
                            opacity="0.6"
                          />
                        );
                      }
                      
                      elements.push(
                        <circle
                          key={`node-${i}-${j}`}
                          cx={x}
                          cy={y}
                          r="6"
                          fill="#0099FF"
                          stroke="#fff"
                          strokeWidth="2"
                        />
                      );
                    }
                  }
                  return elements;
                })()}

                {[0, 1, 2, 3, 4].map((i) => (
                  <text key={`label-${i}`} x={i * 80} y="270" className="text-xs fill-slate-600" textAnchor="middle">
                    第 {i} 层
                  </text>
                ))}
              </g>

              <g transform="translate(700, 350)">
                <rect x="-80" y="-250" width="160" height="500" fill="#f1f5f9" rx="8"/>
                <text x="0" y="-270" className="text-sm fill-slate-700 font-semibold" textAnchor="middle">
                  二项式系数
                </text>
                
                {[1, 5, 10, 10, 5, 1].map((coeff, i) => {
                  const y = (i - 2.5) * 80;
                  const barWidth = coeff * 8;
                  return (
                    <g key={i}>
                      <rect
                        x="0"
                        y={y - 12}
                        width={barWidth}
                        height="24"
                        fill="#3b82f6"
                        opacity="0.8"
                      />
                      <text
                        x={barWidth + 10}
                        y={y + 5}
                        className="text-sm fill-slate-700 font-mono"
                      >
                        {coeff}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              二项式树展示了试验的所有可能路径，每层的节点数对应二项式系数
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">不同概率下的二项分布</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 p-3 rounded text-center">
                <div className="font-semibold text-blue-900 mb-1">p = 0.5（对称）</div>
                <div className="text-xs text-slate-600">成功和失败概率相等</div>
              </div>
              <div className="bg-purple-50 p-3 rounded text-center">
                <div className="font-semibold text-purple-900 mb-1">p = 0.6（右偏）</div>
                <div className="text-xs text-slate-600">成功概率较高</div>
              </div>
              <div className="bg-orange-50 p-3 rounded text-center">
                <div className="font-semibold text-orange-900 mb-1">p = 0.3（左偏）</div>
                <div className="text-xs text-slate-600">成功概率较低</div>
              </div>
            </div>

            <svg viewBox="0 0 1200 400" className="w-full h-auto border border-slate-200 rounded">
              <text x="600" y="25" className="text-base fill-slate-700 font-semibold" textAnchor="middle">
                二项分布概率直方图对比（n = 5）
              </text>

              {[
                { x: 100, p: 0.5, color: '#3b82f6', label: 'p = 0.5' },
                { x: 500, p: 0.6, color: '#a855f7', label: 'p = 0.6' },
                { x: 900, p: 0.3, color: '#f97316', label: 'p = 0.3' }
              ].map(({ x, p, color, label }) => {
                const n = 5;
                const probs: number[] = [];
                for (let k = 0; k <= n; k++) {
                  const coeff = [1, 5, 10, 10, 5, 1][k];
                  const prob = coeff * Math.pow(p, k) * Math.pow(1 - p, n - k);
                  probs.push(prob);
                }
                const maxProb = Math.max(...probs);

                return (
                  <g key={x}>
                    <line x1={x - 50} y1="320" x2={x + 250} y2="320" stroke="#cbd5e1" strokeWidth="1"/>
                    <line x1={x} y1="330" x2={x} y2="70" stroke="#cbd5e1" strokeWidth="1"/>
                    
                    <text x={x + 100} y="50" className="text-sm fill-slate-700 font-semibold" textAnchor="middle">
                      {label}
                    </text>

                    {probs.map((prob, k) => {
                      const barHeight = (prob / maxProb) * 220;
                      const barX = x + k * 35 + 10;
                      return (
                        <g key={k}>
                          <rect
                            x={barX}
                            y={320 - barHeight}
                            width="25"
                            height={barHeight}
                            fill={color}
                            opacity="0.8"
                          />
                          <text
                            x={barX + 12.5}
                            y="345"
                            className="text-xs fill-slate-600"
                            textAnchor="middle"
                          >
                            {k}
                          </text>
                        </g>
                      );
                    })}
                    
                    <text x={x + 100} y="370" className="text-xs fill-slate-600" textAnchor="middle">
                      成功次数 k
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              观察：p = 0.5 时分布对称；p &gt; 0.5 时右偏；p &lt; 0.5 时左偏
            </p>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-6">
            <h4 className="font-semibold text-indigo-900 mb-2">💡 关键洞察</h4>
            <ul className="text-sm text-slate-700 space-y-1">
              <li>• <strong>二项式系数</strong>决定了每种结果出现的"路径数"</li>
              <li>• <strong>概率 p</strong> 影响分布的形状和中心位置</li>
              <li>• 当 n 很大时，二项分布近似于<strong>正态分布</strong>（中心极限定理）</li>
              <li>• 二项分布的期望值为 E(X) = np，方差为 Var(X) = np(1-p)</li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-20-2">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.2 抛硬币实验与大数定律
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-green-700">抛硬币实验</strong>是概率论中最经典的随机试验。通过重复抛掷硬币，我们可以观察到随机现象的统计规律性。
            </p>
            <p className="text-slate-700">
              <strong className="text-green-700">大数定律</strong>表明：当试验次数足够多时，事件发生的频率会稳定在其概率附近。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">实验设置</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <div className="text-3xl text-center mb-2">🎲</div>
                <div className="font-semibold text-slate-800 text-center mb-1">试验次数</div>
                <div className="text-2xl font-mono text-blue-600 text-center">100</div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <div className="text-3xl text-center mb-2">🔴</div>
                <div className="font-semibold text-slate-800 text-center mb-1">正面（1）</div>
                <div className="text-sm text-slate-600 text-center">红色圆点标记</div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <div className="text-3xl text-center mb-2">🔵</div>
                <div className="font-semibold text-slate-800 text-center mb-1">反面（0）</div>
                <div className="text-sm text-slate-600 text-center">蓝色叉号标记</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">抛硬币结果可视化</h3>
            
            <svg viewBox="0 0 1000 600" className="w-full h-auto border border-slate-200 rounded">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                100次抛硬币实验结果
              </text>

              <g transform="translate(80, 150)">
                <line x1="0" y1="0" x2="850" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="0" x2="0" y2="100" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="-15" y="5" className="text-xs fill-slate-600" textAnchor="end">1</text>
                <text x="-15" y="105" className="text-xs fill-slate-600" textAnchor="end">0</text>
                <text x="425" y="-15" className="text-sm fill-slate-600 font-semibold" textAnchor="middle">
                  抛掷结果序列
                </text>
                <text x="425" y="125" className="text-xs fill-slate-600" textAnchor="middle">
                  试验次数
                </text>

                {(() => {
                  const results: number[] = [];
                  const points: React.ReactElement[] = [];
                  for (let i = 0; i < 100; i++) {
                    results.push(Math.random() > 0.5 ? 1 : 0);
                  }
                  
                  results.forEach((result, i) => {
                    const x = i * 8.4;
                    const y = result === 1 ? 0 : 100;
                    const color = result === 1 ? '#ef4444' : '#3b82f6';
                    const marker = result === 1 ? 'circle' : 'x';
                    
                    if (marker === 'circle') {
                      points.push(
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="3"
                          fill={color}
                        />
                      );
                    } else {
                      points.push(
                        <g key={i}>
                          <line x1={x-2} y1={y-2} x2={x+2} y2={y+2} stroke={color} strokeWidth="2"/>
                          <line x1={x-2} y1={y+2} x2={x+2} y2={y-2} stroke={color} strokeWidth="2"/>
                        </g>
                      );
                    }
                    
                    if (i > 0) {
                      const prevX = (i - 1) * 8.4;
                      const prevY = results[i - 1] === 1 ? 0 : 100;
                      points.push(
                        <line
                          key={`line-${i}`}
                          x1={prevX}
                          y1={prevY}
                          x2={x}
                          y2={y}
                          stroke="#cbd5e1"
                          strokeWidth="0.5"
                        />
                      );
                    }
                  });
                  return points;
                })()}
              </g>

              <g transform="translate(80, 320)">
                <line x1="0" y1="0" x2="850" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="-100" x2="0" y2="100" stroke="#cbd5e1" strokeWidth="2"/>
                
                <line x1="0" y1="0" x2="850" y2="0" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                
                <text x="-15" y="-95" className="text-xs fill-slate-600" textAnchor="end">1</text>
                <text x="-15" y="5" className="text-xs fill-slate-600" textAnchor="end">0.5</text>
                <text x="-15" y="105" className="text-xs fill-slate-600" textAnchor="end">0</text>
                <text x="425" y="-115" className="text-sm fill-slate-600 font-semibold" textAnchor="middle">
                  累计均值收敛曲线
                </text>
                <text x="425" y="125" className="text-xs fill-slate-600" textAnchor="middle">
                  试验次数
                </text>

                {(() => {
                  const results: number[] = [];
                  const cumMeans: number[] = [];
                  let cumSum = 0;
                  
                  for (let i = 0; i < 100; i++) {
                    const result = Math.random() > 0.5 ? 1 : 0;
                    results.push(result);
                    cumSum += result;
                    cumMeans.push(cumSum / (i + 1));
                  }
                  
                  const pathData = cumMeans.map((mean, i) => {
                    const x = i * 8.4;
                    const y = -mean * 200 + 100;
                    return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
                  }).join(' ');
                  
                  return (
                    <path
                      d={pathData}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                    />
                  );
                })()}
                
                <text x="860" y="5" className="text-xs fill-red-600">理论值 0.5</text>
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              上图：每次抛掷的结果；下图：正面出现的累计比例，随着试验次数增加逐渐收敛到 0.5
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">大数定律的数学表达</h3>
            
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                累计均值 = (Σ 结果<sub>i</sub>) / k
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>当 k → ∞ 时，累计均值 → 理论概率 p</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (2) 大数定律（弱形式）</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-green-900 mb-2">📊 频率的稳定性</h4>
                <p className="text-sm text-slate-700">
                  虽然单次试验结果不确定，但大量重复后，事件发生的频率趋于稳定
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 概率的频率解释</h4>
                <p className="text-sm text-slate-700">
                  概率可理解为事件在大量试验中出现的频率的极限值
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
            <h4 className="font-semibold text-yellow-900 mb-2">⚠️ 常见误区</h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>
                • <strong>赌徒谬误</strong>：前面连续出现多次正面，不代表下一次更可能出现反面。每次试验都是独立的。
              </li>
              <li>
                • <strong>小数定律</strong>：少量试验的结果可能严重偏离理论概率，大数定律需要足够多的试验次数。
              </li>
              <li>
                • <strong>收敛速度</strong>：累计均值收敛到理论概率是渐近过程，短期内仍有较大波动。
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <BinomialDistributionVisualizer />
        </section>

        <section className="mb-16" id="section-20-3">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.3 离散型概率分布
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-purple-700">离散型随机变量</strong>的取值是有限个或可数无限个。离散型概率分布描述了每个可能取值对应的概率。
            </p>
            <p className="text-slate-700">
              常见的离散型分布包括：<strong className="text-purple-700">伯努利分布、二项分布、泊松分布</strong>等。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">伯努利分布（Bernoulli Distribution）</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                P(X = 1) = p,  P(X = 0) = 1 - p
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>X ∈ {'{'} 0, 1 {'}'}，表示单次试验的结果</div>
                <div>p ∈ [0, 1]，成功的概率</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (3) 伯努利分布</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-2">📊 分布特征</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 期望：E(X) = p</div>
                  <div>• 方差：Var(X) = p(1-p)</div>
                  <div>• 最简单的离散分布</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-purple-900 mb-2">💡 应用场景</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 单次抛硬币</div>
                  <div>• 产品检验（合格/不合格）</div>
                  <div>• 二元分类问题</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">泊松分布（Poisson Distribution）</h3>
            
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                P(X = k) = (λ<sup>k</sup> · e<sup>-λ</sup>) / k!
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>k = 0, 1, 2, 3, ...</div>
                <div>λ &gt; 0：单位时间（或空间）内事件发生的平均次数</div>
                <div>e ≈ 2.71828：自然常数</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (4) 泊松分布</p>
            </div>

            <svg viewBox="0 0 1000 500" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                不同参数λ的泊松分布
              </text>

              <g transform="translate(80, 400)">
                <line x1="0" y1="0" x2="840" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="0" x2="0" y2="-320" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="420" y="40" className="text-sm fill-slate-600" textAnchor="middle">k（事件发生次数）</text>
                <text x="-40" y="-160" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -40, -160)">
                  概率 P(X=k)
                </text>

                {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((k) => (
                  <g key={k}>
                    <line x1={k * 40} y1="0" x2={k * 40} y2="5" stroke="#cbd5e1" strokeWidth="1"/>
                    <text x={k * 40} y="20" className="text-xs fill-slate-600" textAnchor="middle">{k}</text>
                  </g>
                ))}

                {[
                  { lambda: 2, color: '#3b82f6', label: 'λ=2' },
                  { lambda: 5, color: '#10b981', label: 'λ=5' },
                  { lambda: 10, color: '#f59e0b', label: 'λ=10' }
                ].map(({ lambda, color, label }, idx) => {
                  const factorial = (n: number): number => n <= 1 ? 1 : n * factorial(n - 1);
                  const poissonProb = (k: number, l: number) => {
                    return Math.pow(l, k) * Math.exp(-l) / factorial(k);
                  };

                  const points: React.ReactElement[] = [];
                  for (let k = 0; k <= 20; k++) {
                    const prob = poissonProb(k, lambda);
                    const x = k * 40;
                    const y = -prob * 800;
                    
                    points.push(
                      <rect
                        key={`bar-${idx}-${k}`}
                        x={x - 6 + idx * 4}
                        y={y}
                        width="3"
                        height={-y}
                        fill={color}
                        opacity="0.7"
                      />
                    );
                  }
                  
                  points.push(
                    <text
                      key={`label-${idx}`}
                      x={700 + idx * 60}
                      y={-280 + idx * 25}
                      className="text-sm font-semibold"
                      fill={color}
                    >
                      {label}
                    </text>
                  );
                  
                  return points;
                })}
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              λ越大，分布越分散，峰值向右移动
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-green-900 mb-2">📈 分布特征</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• E(X) = λ</div>
                  <div>• Var(X) = λ</div>
                  <div>• 期望与方差相等</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 典型应用</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 单位时间内到达人数</div>
                  <div>• 放射性衰变次数</div>
                  <div>• 网站访问量</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-purple-900 mb-2">🔗 与二项分布关系</h4>
                <div className="text-sm text-slate-700">
                  当n很大、p很小、np=λ时，二项分布近似泊松分布
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">几何分布（Geometric Distribution）</h3>
            
            <div className="bg-orange-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                P(X = k) = (1-p)<sup>k-1</sup> · p
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>k = 1, 2, 3, ...（首次成功的试验次数）</div>
                <div>p：单次试验成功的概率</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (5) 几何分布</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-orange-900 mb-2">📊 分布特征</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• E(X) = 1/p</div>
                  <div>• Var(X) = (1-p)/p²</div>
                  <div>• 无记忆性</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-red-900 mb-2">💼 应用示例</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 直到首次成功的试验次数</div>
                  <div>• 设备首次故障的时间</div>
                  <div>• 等待时间问题</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
            <h4 className="font-semibold text-indigo-900 mb-2">💡 离散分布对比</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-3 py-2 text-left">分布类型</th>
                    <th className="px-3 py-2 text-left">应用场景</th>
                    <th className="px-3 py-2 text-left">期望</th>
                    <th className="px-3 py-2 text-left">方差</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">伯努利</td>
                    <td className="px-3 py-2">单次二元试验</td>
                    <td className="px-3 py-2 font-mono">p</td>
                    <td className="px-3 py-2 font-mono">p(1-p)</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">二项</td>
                    <td className="px-3 py-2">n次独立试验</td>
                    <td className="px-3 py-2 font-mono">np</td>
                    <td className="px-3 py-2 font-mono">np(1-p)</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">泊松</td>
                    <td className="px-3 py-2">稀有事件计数</td>
                    <td className="px-3 py-2 font-mono">λ</td>
                    <td className="px-3 py-2 font-mono">λ</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">几何</td>
                    <td className="px-3 py-2">首次成功试验</td>
                    <td className="px-3 py-2 font-mono">1/p</td>
                    <td className="px-3 py-2 font-mono">(1-p)/p²</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <DiscreteDistributionComparison />
        </section>

        <section className="mb-16" id="section-20-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.4 连续型概率分布
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-cyan-700">连续型随机变量</strong>的取值是某个区间上的所有实数。连续型分布用概率密度函数（PDF）来描述。
            </p>
            <p className="text-slate-700">
              常见的连续型分布包括：<strong className="text-cyan-700">均匀分布、正态分布、指数分布</strong>等。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">均匀分布（Uniform Distribution）</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                f(x) = 1/(b-a),  a ≤ x ≤ b
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>在区间 [a, b] 上等可能取值</div>
                <div>区间外概率密度为 0</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (6) 均匀分布概率密度函数</p>
            </div>

            <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                均匀分布 U(2, 8)
              </text>

              <g transform="translate(150, 300)">
                <line x1="-20" y1="0" x2="700" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="20" x2="0" y2="-220" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="340" y="40" className="text-sm fill-slate-600" textAnchor="middle">x</text>
                <text x="-40" y="-100" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -40, -100)">
                  f(x)
                </text>

                {[0, 2, 4, 6, 8, 10].map((val) => (
                  <g key={val}>
                    <line x1={val * 60} y1="0" x2={val * 60} y2="5" stroke="#cbd5e1" strokeWidth="1"/>
                    <text x={val * 60} y="25" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}

                <path
                  d="M 0,0 L 120,0 L 120,-180 L 480,-180 L 480,0 L 600,0"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                />
                
                <rect
                  x="120"
                  y="-180"
                  width="360"
                  height="180"
                  fill="#3b82f6"
                  opacity="0.2"
                />

                <text x="300" y="-190" className="text-sm fill-blue-700 font-semibold" textAnchor="middle">
                  f(x) = 1/6
                </text>
                
                <line x1="120" y1="0" x2="120" y2="-180" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                <line x1="480" y1="0" x2="480" y2="-180" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                
                <text x="120" y="-195" className="text-xs fill-red-600" textAnchor="middle">a=2</text>
                <text x="480" y="-195" className="text-xs fill-red-600" textAnchor="middle">b=8</text>
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              均匀分布在区间内各点的概率密度相等
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-2">📊 分布特征</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• E(X) = (a+b)/2</div>
                  <div>• Var(X) = (b-a)²/12</div>
                  <div>• 对称分布</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-green-900 mb-2">🎯 应用场景</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 随机数生成</div>
                  <div>• 等待时间（已知范围）</div>
                  <div>• 舍入误差</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-purple-900 mb-2">💡 性质</h4>
                <div className="text-sm text-slate-700">
                  任意子区间概率仅与区间长度有关
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">正态分布（Normal Distribution）</h3>
            
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                f(x) = (1 / (σ√(2π))) · e<sup>-(x-μ)²/(2σ²)</sup>
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>μ：均值（期望），决定分布的中心位置</div>
                <div>σ：标准差，决定分布的离散程度</div>
                <div>记作 X ~ N(μ, σ²)</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (7) 正态分布概率密度函数</p>
            </div>

            <svg viewBox="0 0 1000 500" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                不同参数的正态分布
              </text>

              <g transform="translate(100, 400)">
                <line x1="-20" y1="0" x2="820" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="400" y1="20" x2="400" y2="-320" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="400" y="40" className="text-sm fill-slate-600" textAnchor="middle">x</text>
                <text x="-40" y="-160" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -40, -160)">
                  f(x)
                </text>

                {[
                  { mu: 0, sigma: 1, color: '#3b82f6', label: 'μ=0, σ=1' },
                  { mu: 0, sigma: 1.5, color: '#10b981', label: 'μ=0, σ=1.5' },
                  { mu: 2, sigma: 1, color: '#f59e0b', label: 'μ=2, σ=1' }
                ].map(({ mu, sigma, color, label }, idx) => {
                  const points: string[] = [];
                  for (let i = 0; i <= 800; i += 4) {
                    const x = (i - 400) / 50;
                    const normalPdf = (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
                                     Math.exp(-Math.pow(x - mu, 2) / (2 * sigma * sigma));
                    const y = -normalPdf * 600;
                    points.push(`${i},${y}`);
                  }
                  
                  return (
                    <g key={idx}>
                      <polyline
                        points={points.join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth="2.5"
                      />
                      <text
                        x={620}
                        y={-260 + idx * 30}
                        className="text-sm font-semibold"
                        fill={color}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
                
                <line x1="400" y1="0" x2="400" y2="-300" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.5"/>
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              μ控制中心位置，σ控制曲线宽度（分散程度）
            </p>

            <div className="bg-yellow-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-yellow-900 mb-2">🔔 正态分布的重要性</h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• <strong>中心极限定理</strong>：大量独立随机变量之和近似服从正态分布</li>
                <li>• <strong>自然界普遍存在</strong>：身高、测量误差、考试成绩等</li>
                <li>• <strong>68-95-99.7规则</strong>：约68%数据在μ±σ内，95%在μ±2σ内，99.7%在μ±3σ内</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-green-900 mb-2">📈 标准正态分布</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• μ = 0, σ = 1</div>
                  <div>• 记作 Z ~ N(0, 1)</div>
                  <div>• 标准化：Z = (X - μ) / σ</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 应用领域</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 统计推断</div>
                  <div>• 质量控制</div>
                  <div>• 机器学习</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">指数分布（Exponential Distribution）</h3>
            
            <div className="bg-orange-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                f(x) = λ · e<sup>-λx</sup>,  x ≥ 0
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>λ &gt; 0：速率参数</div>
                <div>描述事件发生的时间间隔</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (8) 指数分布概率密度函数</p>
            </div>

            <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                不同参数λ的指数分布
              </text>

              <g transform="translate(100, 350)">
                <line x1="-20" y1="0" x2="820" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="20" x2="0" y2="-280" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="400" y="40" className="text-sm fill-slate-600" textAnchor="middle">x</text>
                <text x="-40" y="-140" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -40, -140)">
                  f(x)
                </text>

                {[
                  { lambda: 0.5, color: '#3b82f6', label: 'λ=0.5' },
                  { lambda: 1, color: '#10b981', label: 'λ=1' },
                  { lambda: 2, color: '#f59e0b', label: 'λ=2' }
                ].map(({ lambda, color, label }, idx) => {
                  const points: string[] = [];
                  for (let i = 0; i <= 800; i += 4) {
                    const x = i / 100;
                    const expPdf = lambda * Math.exp(-lambda * x);
                    const y = -expPdf * 100;
                    points.push(`${i * 1},${y}`);
                  }
                  
                  return (
                    <g key={idx}>
                      <polyline
                        points={points.join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth="2.5"
                      />
                      <text
                        x={620}
                        y={-240 + idx * 30}
                        className="text-sm font-semibold"
                        fill={color}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              λ越大，衰减越快，事件发生越频繁
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-orange-900 mb-2">📊 分布特征</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• E(X) = 1/λ</div>
                  <div>• Var(X) = 1/λ²</div>
                  <div>• 无记忆性</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-red-900 mb-2">🎯 应用场景</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <div>• 排队等待时间</div>
                  <div>• 设备寿命</div>
                  <div>• 放射性衰变时间</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-semibold text-purple-900 mb-2">🔗 与泊松分布关系</h4>
                <div className="text-sm text-slate-700">
                  泊松过程中事件间隔时间服从指数分布
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
            <h4 className="font-semibold text-indigo-900 mb-2">💡 连续分布对比</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-white">
                  <tr>
                    <th className="px-3 py-2 text-left">分布类型</th>
                    <th className="px-3 py-2 text-left">应用场景</th>
                    <th className="px-3 py-2 text-left">期望</th>
                    <th className="px-3 py-2 text-left">方差</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">均匀分布</td>
                    <td className="px-3 py-2">等可能区间</td>
                    <td className="px-3 py-2 font-mono">(a+b)/2</td>
                    <td className="px-3 py-2 font-mono">(b-a)²/12</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">正态分布</td>
                    <td className="px-3 py-2">自然现象测量</td>
                    <td className="px-3 py-2 font-mono">μ</td>
                    <td className="px-3 py-2 font-mono">σ²</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-3 py-2 font-semibold">指数分布</td>
                    <td className="px-3 py-2">时间间隔</td>
                    <td className="px-3 py-2 font-mono">1/λ</td>
                    <td className="px-3 py-2 font-mono">1/λ²</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <ContinuousDistributionExplorer />
        </section>

        <section className="mb-16" id="section-20-5">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.5 概率分布的期望与方差
          </h2>

          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              <strong className="text-rose-700">期望</strong>（均值）和<strong className="text-rose-700">方差</strong>是描述概率分布特征的两个最重要的数字特征。
            </p>
            <p className="text-slate-700">
              期望反映分布的中心位置，方差反映分布的离散程度。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">期望（Expected Value）</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-900 mb-3">离散型随机变量</h4>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-center font-mono text-lg mb-3">
                    E(X) = Σ x<sub>i</sub> · P(X = x<sub>i</sub>)
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    所有可能取值与其概率的加权和
                  </div>
                  <p className="text-center text-sm text-slate-600 mt-3">公式 (9) 离散型期望</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-green-900 mb-3">连续型随机变量</h4>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-center font-mono text-lg mb-3">
                    E(X) = ∫ x · f(x) dx
                  </div>
                  <div className="text-center text-slate-600 text-sm">
                    在整个定义域上积分
                  </div>
                  <p className="text-center text-sm text-slate-600 mt-3">公式 (10) 连续型期望</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-3">📝 期望计算示例：骰子投掷</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-700 mb-2">
                    投掷一个公平骰子，X 表示点数：
                  </div>
                  <div className="font-mono text-sm bg-white p-3 rounded">
                    E(X) = 1×(1/6) + 2×(1/6) + 3×(1/6) + 4×(1/6) + 5×(1/6) + 6×(1/6)
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">3.5</div>
                    <div className="text-sm text-slate-600">期望值</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">方差（Variance）</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                Var(X) = E[(X - E(X))²] = E(X²) - [E(X)]²
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>衡量随机变量与其期望的偏离程度</div>
                <div>标准差 σ = √Var(X)</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (11) 方差定义</p>
            </div>

            <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                期望相同但方差不同的分布
              </text>

              <g transform="translate(100, 350)">
                <line x1="-20" y1="0" x2="820" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="400" y1="20" x2="400" y2="-280" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="400" y="40" className="text-sm fill-slate-600" textAnchor="middle">x</text>
                <text x="400" y="-290" className="text-sm fill-slate-600 font-semibold" textAnchor="middle">
                  E(X) = 0（期望相同）
                </text>

                <line x1="400" y1="0" x2="400" y2="-260" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>
                <text x="410" y="-265" className="text-xs fill-red-600">μ = 0</text>

                {[
                  { sigma: 0.8, color: '#3b82f6', label: 'σ²=0.64（小方差）', scale: 1.5 },
                  { sigma: 1.5, color: '#10b981', label: 'σ²=2.25（大方差）', scale: 1 }
                ].map(({ sigma, color, label, scale }, idx) => {
                  const points: string[] = [];
                  for (let i = 0; i <= 800; i += 4) {
                    const x = (i - 400) / 80;
                    const normalPdf = (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
                                     Math.exp(-Math.pow(x, 2) / (2 * sigma * sigma));
                    const y = -normalPdf * 150 * scale;
                    points.push(`${i},${y}`);
                  }
                  
                  return (
                    <g key={idx}>
                      <polyline
                        points={points.join(' ')}
                        fill={color}
                        fillOpacity="0.2"
                        stroke={color}
                        strokeWidth="2.5"
                      />
                      <text
                        x={100}
                        y={-220 + idx * 35}
                        className="text-sm font-semibold"
                        fill={color}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
            <p className="text-center text-sm text-slate-600 mt-3">
              方差越大，分布越分散；方差越小，数据越集中
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">期望与方差的性质</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">期望的性质</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="font-mono bg-white p-2 rounded">
                    <strong>线性性：</strong> E(aX + b) = aE(X) + b
                  </div>
                  <div className="font-mono bg-white p-2 rounded">
                    <strong>可加性：</strong> E(X + Y) = E(X) + E(Y)
                  </div>
                  <div className="font-mono bg-white p-2 rounded">
                    <strong>常数：</strong> E(c) = c
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">方差的性质</h4>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="font-mono bg-white p-2 rounded">
                    Var(aX + b) = a²Var(X)
                  </div>
                  <div className="font-mono bg-white p-2 rounded">
                    Var(X + Y) = Var(X) + Var(Y) + 2Cov(X,Y)
                  </div>
                  <div className="font-mono bg-white p-2 rounded">
                    <strong>独立时：</strong> Var(X + Y) = Var(X) + Var(Y)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">常见分布的期望与方差总结</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-100 to-purple-100">
                    <th className="px-4 py-3 text-left border">分布类型</th>
                    <th className="px-4 py-3 text-left border">参数</th>
                    <th className="px-4 py-3 text-center border">期望 E(X)</th>
                    <th className="px-4 py-3 text-center border">方差 Var(X)</th>
                    <th className="px-4 py-3 text-left border">特点</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-t bg-blue-50">
                    <td colSpan={5} className="px-4 py-2 font-semibold border bg-blue-100">
                      离散型分布
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-2 font-semibold border">伯努利</td>
                    <td className="px-4 py-2 font-mono border">p</td>
                    <td className="px-4 py-2 font-mono text-center border">p</td>
                    <td className="px-4 py-2 font-mono text-center border">p(1-p)</td>
                    <td className="px-4 py-2 border">单次试验</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-2 font-semibold border">二项</td>
                    <td className="px-4 py-2 font-mono border">n, p</td>
                    <td className="px-4 py-2 font-mono text-center border">np</td>
                    <td className="px-4 py-2 font-mono text-center border">np(1-p)</td>
                    <td className="px-4 py-2 border">n次独立试验</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-2 font-semibold border">泊松</td>
                    <td className="px-4 py-2 font-mono border">λ</td>
                    <td className="px-4 py-2 font-mono text-center border">λ</td>
                    <td className="px-4 py-2 font-mono text-center border">λ</td>
                    <td className="px-4 py-2 border">期望=方差</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-2 font-semibold border">几何</td>
                    <td className="px-4 py-2 font-mono border">p</td>
                    <td className="px-4 py-2 font-mono text-center border">1/p</td>
                    <td className="px-4 py-2 font-mono text-center border">(1-p)/p²</td>
                    <td className="px-4 py-2 border">首次成功</td>
                  </tr>
                  <tr className="border-t bg-green-50">
                    <td colSpan={5} className="px-4 py-2 font-semibold border bg-green-100">
                      连续型分布
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-2 font-semibold border">均匀</td>
                    <td className="px-4 py-2 font-mono border">a, b</td>
                    <td className="px-4 py-2 font-mono text-center border">(a+b)/2</td>
                    <td className="px-4 py-2 font-mono text-center border">(b-a)²/12</td>
                    <td className="px-4 py-2 border">对称分布</td>
                  </tr>
                  <tr className="border-t bg-slate-50">
                    <td className="px-4 py-2 font-semibold border">正态</td>
                    <td className="px-4 py-2 font-mono border">μ, σ²</td>
                    <td className="px-4 py-2 font-mono text-center border">μ</td>
                    <td className="px-4 py-2 font-mono text-center border">σ²</td>
                    <td className="px-4 py-2 border">钟形曲线</td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-2 font-semibold border">指数</td>
                    <td className="px-4 py-2 font-mono border">λ</td>
                    <td className="px-4 py-2 font-mono text-center border">1/λ</td>
                    <td className="px-4 py-2 font-mono text-center border">1/λ²</td>
                    <td className="px-4 py-2 border">无记忆性</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">切比雪夫不等式</h3>
            
            <div className="bg-yellow-50 p-4 rounded-lg mb-4">
              <div className="text-center font-mono text-lg mb-3">
                P(|X - μ| ≥ kσ) ≤ 1/k²
              </div>
              <div className="text-center text-slate-600 space-y-1">
                <div>对于任意分布，随机变量偏离期望k个标准差的概率至多为1/k²</div>
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (12) 切比雪夫不等式</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">k = 2</div>
                <div className="text-sm text-slate-700 mb-2">P(|X-μ| ≥ 2σ) ≤ 1/4</div>
                <div className="text-xs text-slate-600">至少75%数据在μ±2σ内</div>
              </div>
              <div className="bg-slate-50 p-4 rounded text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">k = 3</div>
                <div className="text-sm text-slate-700 mb-2">P(|X-μ| ≥ 3σ) ≤ 1/9</div>
                <div className="text-xs text-slate-600">至少89%数据在μ±3σ内</div>
              </div>
              <div className="bg-slate-50 p-4 rounded text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">k = 4</div>
                <div className="text-sm text-slate-700 mb-2">P(|X-μ| ≥ 4σ) ≤ 1/16</div>
                <div className="text-xs text-slate-600">至少94%数据在μ±4σ内</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-500 p-4">
            <h4 className="font-semibold text-orange-900 mb-2">🎯 实际应用价值</h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>
                • <strong>风险评估</strong>：期望表示平均收益，方差表示风险大小
              </li>
              <li>
                • <strong>质量控制</strong>：通过期望和方差监控生产过程的稳定性
              </li>
              <li>
                • <strong>投资组合</strong>：优化期望收益与风险（方差）的平衡
              </li>
              <li>
                • <strong>异常检测</strong>：识别偏离期望过多（超过3σ）的异常值
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16" id="section-20-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            20.6 随机中有规律
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-3">
              本节还是用<strong className="text-indigo-700">二叉树网格</strong>讨论随机和确定之间的辩证关系。
            </p>
            <p className="text-slate-700">
              在给定的二叉树网格中，登山者在不同节点"随机""确定向左走、向下走、得到的结果就是一种<strong className="text-indigo-700">随机漫步（random walk）</strong>。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">随机漫步实验</h3>
            
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="text-slate-700 mb-3">
                <strong className="text-blue-900">图 15</strong> 所示为 20 步二叉树网格。根据帕斯卡，我们知道从起点终点，这个网格对应 2<sup>20</sup> (1048576) 条路径。图 15 还<span className="text-blue-700 font-semibold">随意绘出</span>是登山者"可能"走的 2、4、8、16 条随机路径。
              </p>
              <p className="text-slate-700 mb-3">
                随着路径数量增多，我们似乎可以预感，到达终点时登山者在中间的可能性会高于两端。
              </p>
              <p className="text-slate-700">
                为了验证这一直觉，并想对准确确定登山者到达终点位置的规律，我们不断增加随机路径的数量，并根据终点位置直方图制率直方图。如图 16 所示，50、100、5000 条随机路径条件下，登山者终点位置概率直方图。
              </p>
            </div>

            <svg viewBox="0 0 1200 900" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="600" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                图 15. 随机漫步，2、4、8、16 条路径
              </text>

              {[
                { rows: 2, offsetX: 100, offsetY: 120, label: '2条路径', colors: ['#ef4444', '#8b5cf6'] },
                { rows: 4, offsetX: 700, offsetY: 120, label: '4条路径', colors: ['#ef4444', '#10b981', '#f59e0b', '#8b5cf6'] },
                { rows: 8, offsetX: 100, offsetY: 520, label: '8条路径', colors: ['#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316'] },
                { rows: 16, offsetX: 700, offsetY: 520, label: '16条路径', colors: ['#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#3b82f6', '#14b8a6', '#a855f7', '#eab308', '#22c55e', '#f43f5e', '#06b6d4', '#fb923c'] }
              ].map(({ rows, offsetX, offsetY, label, colors }, gridIdx) => {
                const paths: React.ReactElement[] = [];
                const steps = 20;
                const stepX = 12;
                const stepY = 15;
                
                for (let pathIdx = 0; pathIdx < rows; pathIdx++) {
                  let x = offsetX + 200;
                  let y = offsetY + 50;
                  const pathPoints: string[] = [`${x},${y}`];
                  
                  for (let step = 0; step < steps; step++) {
                    const goRight = Math.random() > 0.5;
                    x += stepX;
                    y += goRight ? stepY : -stepY;
                    pathPoints.push(`${x},${y}`);
                  }
                  
                  paths.push(
                    <polyline
                      key={`path-${gridIdx}-${pathIdx}`}
                      points={pathPoints.join(' ')}
                      fill="none"
                      stroke={colors[pathIdx % colors.length]}
                      strokeWidth="2"
                      opacity="0.7"
                    />
                  );
                }
                
                paths.push(
                  <text
                    key={`label-${gridIdx}`}
                    x={offsetX + 200}
                    y={offsetY + 20}
                    className="text-sm font-semibold fill-slate-700"
                    textAnchor="middle"
                  >
                    {label}
                  </text>
                );
                
                paths.push(
                  <text
                    key={`arrow-${gridIdx}`}
                    x={offsetX + 440}
                    y={offsetY + 50}
                    className="text-2xl fill-green-600"
                  >
                    ⇒
                  </text>
                );
                
                return paths;
              })}
            </svg>

            <svg viewBox="0 0 1200 350" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="600" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                图 16. 随机漫步终点位置概率直方图，50、100、5000 条路径，纵轴代表密度
              </text>

              {[
                { n: 50, offsetX: 100, label: '(a) 50条' },
                { n: 100, offsetX: 450, label: '(b) 100条' },
                { n: 5000, offsetX: 800, label: '(c) 5000条' }
              ].map(({ n, offsetX, label }) => {
                const positions: number[] = [];
                for (let i = 0; i < n; i++) {
                  let pos = 0;
                  for (let step = 0; step < 20; step++) {
                    pos += Math.random() > 0.5 ? 1 : -1;
                  }
                  positions.push(pos);
                }
                
                const bins: { [key: number]: number } = {};
                positions.forEach(pos => {
                  bins[pos] = (bins[pos] || 0) + 1;
                });
                
                const maxCount = Math.max(...Object.values(bins));
                const bars: React.ReactElement[] = [];
                
                for (let pos = -20; pos <= 20; pos += 2) {
                  const count = bins[pos] || 0;
                  const height = (count / maxCount) * 200;
                  const x = offsetX + (pos + 20) * 3;
                  
                  bars.push(
                    <rect
                      key={`bar-${offsetX}-${pos}`}
                      x={x}
                      y={280 - height}
                      width="5"
                      height={height}
                      fill="#3b82f6"
                      stroke="#1e40af"
                      strokeWidth="0.5"
                    />
                  );
                }
                
                bars.push(
                  <line key={`axis-x-${offsetX}`} x1={offsetX} y1="280" x2={offsetX + 120} y2="280" stroke="#cbd5e1" strokeWidth="1.5" />
                );
                bars.push(
                  <line key={`axis-y-${offsetX}`} x1={offsetX} y1="80" x2={offsetX} y2="280" stroke="#cbd5e1" strokeWidth="1.5" />
                );
                bars.push(
                  <text key={`label-x-${offsetX}`} x={offsetX + 60} y="300" className="text-xs fill-slate-600" textAnchor="middle">Finishing location</text>
                );
                bars.push(
                  <text key={`label-y-${offsetX}`} x={offsetX - 10} y="75" className="text-xs fill-slate-600" textAnchor="end">Density</text>
                );
                bars.push(
                  <text key={`title-${offsetX}`} x={offsetX + 60} y="65" className="text-sm fill-slate-700 font-semibold" textAnchor="middle">{label}</text>
                );
                
                return bars;
              })}
            </svg>

            <p className="text-slate-700 text-sm mt-3">
              实际上，一叉树网格只限了登山者向上或向下运动的步幅，直至让登山者在行为本身得到了解，让登山者任意地由左至右网格的限制，让登山者行为更自由得很多，我们可以得到图 17。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">不受限的随机漫步</h3>
            
            <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                图 17. 不受限二叉树网格限制的随机漫步
              </text>

              <g transform="translate(100, 200)">
                <line x1="0" y1="0" x2="650" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                
                {Array.from({ length: 200 }).map((_, pathIdx) => {
                  let y = 0;
                  const pathPoints: string[] = [`0,0`];
                  
                  for (let step = 1; step <= 100; step++) {
                    y += (Math.random() - 0.5) * 8;
                    y = Math.max(-180, Math.min(180, y));
                    pathPoints.push(`${step * 6.5},${y}`);
                  }
                  
                  return (
                    <polyline
                      key={`walk-${pathIdx}`}
                      points={pathPoints.join(' ')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="0.8"
                      opacity="0.15"
                    />
                  );
                })}
                
                {(() => {
                  let y = 0;
                  const pathPoints: string[] = [`0,0`];
                  
                  for (let step = 1; step <= 100; step++) {
                    y += (Math.random() - 0.5) * 8;
                    y = Math.max(-180, Math.min(180, y));
                    pathPoints.push(`${step * 6.5},${y}`);
                  }
                  
                  return (
                    <polyline
                      points={pathPoints.join(' ')}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                      opacity="0.9"
                    />
                  );
                })()}
                
                <text x="720" y="0" className="text-2xl fill-green-600">⇒</text>
              </g>

              <g transform="translate(820, 200)">
                <line x1="0" y1="-180" x2="0" y2="180" stroke="#cbd5e1" strokeWidth="2"/>
                
                {Array.from({ length: 41 }).map((_, idx) => {
                  const y = -180 + idx * 9;
                  const normal = Math.exp(-Math.pow(y / 60, 2) / 2);
                  const width = normal * 80;
                  
                  return (
                    <rect
                      key={`hist-${idx}`}
                      x="0"
                      y={y - 4}
                      width={width}
                      height="8"
                      fill="#3b82f6"
                      stroke="#1e40af"
                      strokeWidth="0.5"
                      opacity="0.7"
                    />
                  );
                })}
                
                <text x="40" y="-195" className="text-xs fill-slate-600" textAnchor="middle">Density</text>
              </g>
            </svg>

            <p className="text-slate-700 text-sm mb-3">
              单看图中任意一条或几条路径，我们很难抓住任何规律；但是随着随机路径的数量不断增多，运动的规律就不言自明了。
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">生活中的随机漫步</h3>
            
            <div className="bg-orange-50 p-4 rounded-lg mb-4">
              <p className="text-slate-700 mb-3">
                <strong className="text-orange-900">举个例子。</strong>图 18 左图所示为一段时间内某只股票日收益率，纤细以上趋势上涨为股价下跌。单看某几天的股价涨跌很难抓住任何规律，但是，把一段时间内股价的日收益率数据绘制成直方图，如图 18 右图，我们就可以发现股价涨跌规律的筛板。
              </p>
            </div>

            <svg viewBox="0 0 1000 400" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                图 18. 股价日收益率和一段时间内的分布情况
              </text>

              <g transform="translate(100, 250)">
                <line x1="0" y1="0" x2="500" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="-100" x2="500" y2="-100" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3"/>
                
                <text x="250" y="30" className="text-sm fill-slate-600" textAnchor="middle">Year</text>
                <text x="-20" y="-50" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -20, -50)">Daily Return</text>
                
                {Array.from({ length: 500 }).map((_, idx) => {
                  const y = (Math.random() - 0.5) * 60 + (Math.random() - 0.5) * 20;
                  return (
                    <circle
                      key={`point-${idx}`}
                      cx={idx}
                      cy={y}
                      r="1.5"
                      fill="#3b82f6"
                      opacity="0.4"
                    />
                  );
                })}
              </g>

              <g transform="translate(680, 250)">
                <line x1="0" y1="-100" x2="0" y2="100" stroke="#cbd5e1" strokeWidth="2"/>
                
                {Array.from({ length: 21 }).map((_, idx) => {
                  const y = -100 + idx * 10;
                  const normal = Math.exp(-Math.pow(y / 35, 2) / 2);
                  const width = normal * 120;
                  
                  return (
                    <rect
                      key={`return-hist-${idx}`}
                      x="0"
                      y={y - 4.5}
                      width={width}
                      height="9"
                      fill="#64748b"
                      stroke="#475569"
                      strokeWidth="0.8"
                      opacity="0.7"
                    />
                  );
                })}
                
                <text x="60" y="120" className="text-xs fill-slate-600" textAnchor="middle">Density</text>
              </g>
            </svg>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
              <p className="text-sm text-slate-700">
                <span className="text-blue-700 font-semibold">💡 当然，</span>为了得出更有意义的结论，我们还需要学习更多的概率统计工具。本系列丛书《概率统计》和《数据科学》两本书中亦组更多概率统计知识，以及如何将其应用到解决实际问题分析和预测测试中。
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">高斯分布</h3>
            
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <p className="text-slate-700 mb-3">
                <strong className="text-purple-900">观察图 16、图 17、图 18 右方图。</strong>似乎某种神秘的钟形曲线，或者一条神秘的曲线。呼之欲出，这就是"宇宙钟形线"——<strong className="text-purple-700 text-lg">高斯分布（Gaussian distribution）</strong>。
              </p>
              <p className="text-slate-700">
                高斯分布是众多概率分布中极为有用的一种。所谓<strong className="text-purple-700">概率分布（probability distribution）</strong>描述随机变量取值的概率规律。
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
              <p className="text-slate-700 mb-3">
                下式是高斯分布的<strong className="text-blue-700">概率密度函数（probability density function, PDF）</strong>曲线解析式：
              </p>
              <div className="bg-white p-4 rounded-lg text-center mb-3">
                <div className="text-xl font-mono">
                  f<sub>X</sub>(x) = (1 / (σ√(2π))) exp(-1/2 · ((x-μ)/σ)²)
                </div>
                <div className="text-right text-slate-600 text-sm mt-2">(17)</div>
              </div>
              <p className="text-slate-700 text-sm">
                其中，<em>μ</em> 为均值，<em>σ</em> 为标准差；下一章将介绍均值和标准差。
              </p>
              <p className="text-slate-700 text-sm mt-2">
                满足 (17) 的高斯分布常记做 <strong>N(μ, σ²)</strong>。连续型随机变量的概率密度函数 PDF 描述随机变量在某个确定的取值点附近的可能性的函数。
              </p>
            </div>

            <div className="bg-slate-50 border-l-4 border-slate-500 p-4 mb-4">
              <p className="text-sm text-slate-700">
                (17) 实际上就是本书第 12 章介绍的高斯函数通过函数变换得到的解析式。
              </p>
            </div>

            <svg viewBox="0 0 1000 500" className="w-full h-auto border border-slate-200 rounded mb-4">
              <text x="500" y="30" className="text-lg fill-slate-700 font-semibold" textAnchor="middle">
                图 19. 三个不同参数的高斯分布概率密度函数曲线
              </text>

              <g transform="translate(100, 400)">
                <line x1="-20" y1="0" x2="820" y2="0" stroke="#cbd5e1" strokeWidth="2"/>
                <line x1="0" y1="20" x2="0" y2="-320" stroke="#cbd5e1" strokeWidth="2"/>
                
                <text x="400" y="35" className="text-sm fill-slate-600" textAnchor="middle">x</text>
                <text x="-30" y="-160" className="text-sm fill-slate-600" textAnchor="middle" transform="rotate(-90, -30, -160)">
                  PDF f<tspan fontSize="10" dy="2">X</tspan>(x)
                </text>

                {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((val) => (
                  <g key={val}>
                    <line x1={(val + 3) * 100} y1="0" x2={(val + 3) * 100} y2="5" stroke="#cbd5e1" strokeWidth="1"/>
                    <text x={(val + 3) * 100} y="20" className="text-xs fill-slate-600" textAnchor="middle">{val}</text>
                  </g>
                ))}

                {[
                  { mu: 0, sigma: 1, color: '#3b82f6', label: 'N(0, 1)' },
                  { mu: 2, sigma: 1.5, color: '#f59e0b', label: 'N(2, 3)' },
                  { mu: -1, sigma: 0.5, color: '#10b981', label: 'N(-1, 0.5)' }
                ].map(({ mu, sigma, color, label }, idx) => {
                  const points: string[] = [];
                  for (let i = -300; i <= 800; i += 2) {
                    const x = i / 100;
                    const normalPdf = (1 / (sigma * Math.sqrt(2 * Math.PI))) * 
                                     Math.exp(-Math.pow(x - mu, 2) / (2 * sigma * sigma));
                    const y = -normalPdf * 400;
                    points.push(`${i + 300},${y}`);
                  }
                  
                  return (
                    <g key={idx}>
                      <polyline
                        points={points.join(' ')}
                        fill="none"
                        stroke={color}
                        strokeWidth="3"
                      />
                      <line
                        x1={(mu + 3) * 100}
                        y1="0"
                        x2={(mu + 3) * 100}
                        y2="-300"
                        stroke={color}
                        strokeWidth="1.5"
                        strokeDasharray="5,5"
                      />
                      <text
                        x={(mu + 3) * 100}
                        y="-310"
                        className="text-xs font-semibold"
                        fill={color}
                        textAnchor="middle"
                      >
                        μ = {mu}
                      </text>
                      <text
                        x={650}
                        y={-280 + idx * 25}
                        className="text-sm font-semibold"
                        fill={color}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            <p className="text-slate-700 text-sm">
              <strong className="text-purple-900">图 19</strong> 所示为三个不同参数的高斯分布概率密度函数曲线。高斯分布，形态上极类似感；公式优雅简洁，包含数学中两个重要数不无理数 <em>e</em> 和 <em>π</em>。高斯分布可以解释自然界很多现象的规律：有人大、高斯分布伊始宇宙定律中的重要一环——打破数学板块之间的壁垒，将它们有机联系。
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 border-l-4 border-indigo-500 p-6">
            <h4 className="font-semibold text-indigo-900 mb-3 text-lg">✨ 随机中的规律之美</h4>
            <div className="space-y-3 text-sm text-slate-700">
              <p>
                去书店文具用品店，将拿起卷尺、代数、几何、数据引导知识联系起来，去素又将帮助三角的赋有角到非叙重复的<strong className="text-indigo-700">概率与统计的重要目标之一</strong>——打破数学板块之间的壁垒，特它们有机联系。
              </p>
              <p className="font-semibold text-purple-900">
                希望大家通过本章的学习能够感悟有关概率和随机机的直观含义。随着，关系列丛书中内容的不断深入，大家不但能够获取解释随机现象规律的数学工具，还能将它们应用在解决实际数据科学和机器学习具体问题之中。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <RandomWalkSimulator />
        </section>

        <section className="mb-16">
          <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-4xl">📋</span>
              章节总结
            </h2>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">核心内容回顾</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">1️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">二项分布</div>
                    <div className="text-slate-600 text-sm">
                      P(X = k) = C(n,k) · p<sup>k</sup> · (1-p)<sup>n-k</sup>，描述 n 次独立试验中成功 k 次的概率
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">2️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">二项式系数</div>
                    <div className="text-slate-600 text-sm">
                      C(n,k) = n!/(k!·(n-k)!)，表示组合数，可通过杨辉三角计算
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">3️⃣</span>
                  <div>
                    <div className="font-semibold text-slate-800 mb-1">大数定律</div>
                    <div className="text-slate-600 text-sm">
                      大量重复试验后，事件发生的频率稳定在其概率附近
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">关键公式速查</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-blue-900 mb-2">二项分布</div>
                  <div className="font-mono text-sm">
                    P(X=k) = C(n,k)p<sup>k</sup>(1-p)<sup>n-k</sup>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-green-900 mb-2">期望与方差</div>
                  <div className="font-mono text-sm space-y-1">
                    <div>E(X) = np</div>
                    <div>Var(X) = np(1-p)</div>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-purple-900 mb-2">二项式系数</div>
                  <div className="font-mono text-sm">
                    C(n,k) = n!/(k!(n-k)!)
                  </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded">
                  <div className="font-semibold text-orange-900 mb-2">累计均值</div>
                  <div className="font-mono text-sm">
                    (Σx<sub>i</sub>)/n → p (n→∞)
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-4">实际应用</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border-l-4 border-blue-500 pl-3">
                  <div className="font-semibold text-blue-900 mb-1">质量控制</div>
                  <div className="text-xs text-slate-600">产品合格率检验，抽样检测</div>
                </div>
                <div className="border-l-4 border-green-500 pl-3">
                  <div className="font-semibold text-green-900 mb-1">医学研究</div>
                  <div className="text-xs text-slate-600">药物有效率评估，临床试验</div>
                </div>
                <div className="border-l-4 border-purple-500 pl-3">
                  <div className="font-semibold text-purple-900 mb-1">金融分析</div>
                  <div className="text-xs text-slate-600">风险评估，期权定价</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch19" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch19 优化入门
          </Link>
          <Link 
            href="/book3/ch21" 
            className="px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch21 统计入门 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
