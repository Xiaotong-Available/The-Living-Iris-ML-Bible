'use client';
import { useState, useMemo } from 'react';

export default function EvidenceFactorPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showJoint1, setShowJoint1] = useState(true);
  const [showJoint2, setShowJoint2] = useState(true);
  const [showJoint3, setShowJoint3] = useState(true);
  const [showEvidence, setShowEvidence] = useState(true);

  // Simulate iris sepal length data
  const irisData = useMemo(() => {
    const c1: number[] = [];
    const c2: number[] = [];
    const c3: number[] = [];
    
    for (let i = 0; i < 50; i++) {
      c1.push(4.5 + Math.random() * 1.0);
      c2.push(5.4 + Math.random() * 1.0);
      c3.push(6.1 + Math.random() * 1.0);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Gaussian kernel for KDE
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const z = (x - xi) / h;
    return (1 / (Math.sqrt(2 * Math.PI) * h)) * Math.exp(-0.5 * z * z);
  };

  // KDE estimate
  const kdeEstimate = (x: number, data: number[], h: number) => {
    let sum = 0;
    for (const xi of data) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / data.length;
  };

  // Likelihood
  const likelihood1 = (x: number) => kdeEstimate(x, irisData.c1, bandwidth);
  const likelihood2 = (x: number) => kdeEstimate(x, irisData.c2, bandwidth);
  const likelihood3 = (x: number) => kdeEstimate(x, irisData.c3, bandwidth);

  // Prior
  const prior1 = 1 / 3;
  const prior2 = 1 / 3;
  const prior3 = 1 / 3;

  // Joint
  const joint1 = (x: number) => likelihood1(x) * prior1;
  const joint2 = (x: number) => likelihood2(x) * prior2;
  const joint3 = (x: number) => likelihood3(x) * prior3;

  // Evidence: sum of all joints
  const evidence = (x: number) => joint1(x) + joint2(x) + joint3(x);

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = 4.0; x <= 8.0; x += 0.02) {
      points.push(x);
    }
    return points;
  }, []);

  const curveData = useMemo(() => {
    return xRange.map(x => ({
      x,
      j1: joint1(x),
      j2: joint2(x),
      j3: joint3(x),
      e: evidence(x),
    }));
  }, [xRange, bandwidth, irisData]);

  const maxValue = Math.max(...curveData.map(d => d.e));

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔍 证据因子：和分类无关
        </h3>
        <p className="text-sm text-slate-500">Evidence Factor: Independent of Classification</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">带宽 h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">显示选项</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint1} onChange={(e) => setShowJoint1(e.target.checked)} className="w-3 h-3" />
              <span>联合 C₁</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint2} onChange={(e) => setShowJoint2(e.target.checked)} className="w-3 h-3" />
              <span>联合 C₂</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint3} onChange={(e) => setShowJoint3(e.target.checked)} className="w-3 h-3" />
              <span>联合 C₃</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showEvidence} onChange={(e) => setShowEvidence(e.target.checked)} className="w-3 h-3" />
              <span>证据因子</span>
            </label>
          </div>
        </div>
      </div>

      {/* Formula */}
      <div className="mb-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4 border-2 border-amber-300">
        <h4 className="font-bold text-amber-800 mb-3 text-sm">📐 公式5-6：证据因子计算（全概率定理）</h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-sm mb-3">
            f<sub>X</sub>(x) = Σ<sub>k=1</sub><sup>3</sup> f<sub>X,Y</sub>(x,C<sub>k</sub>)
          </div>
          <div className="text-center text-xs text-amber-700 mb-3">
            展开为：
          </div>
          <div className="font-mono text-center text-xs bg-amber-50 rounded p-3">
            f<sub>X</sub>(x) = f<sub>X,Y</sub>(x,C₁) + f<sub>X,Y</sub>(x,C₂) + f<sub>X,Y</sub>(x,C₃)
          </div>
          <div className="mt-3 text-xs text-center text-amber-700">
            证据因子 = 三个联合概率之和
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          图5：叠加联合概率曲线，估算证据因子概率密度函数
        </h4>
        
        <svg width="100%" height="450" viewBox="0 0 700 450" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid-evidence" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
            </pattern>
            <linearGradient id="gradient-evidence" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          <rect width="700" height="450" fill="url(#grid-evidence)" />
          
          {/* Axes */}
          <line x1="60" y1="400" x2="660" y2="400" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="400" stroke="#475569" strokeWidth="2" />
          
          {/* Joint curves */}
          {showJoint1 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j1 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#ef4444"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {showJoint2 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j2 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#10b981"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {showJoint3 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j3 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#8b5cf6"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {/* Evidence curve with fill */}
          {showEvidence && (
            <>
              <path
                d={`M 60 400 ${curveData.map((d, i) => {
                  const x = 60 + ((d.x - 4) / 4) * 600;
                  const y = 400 - (d.e / maxValue) * 350;
                  return `L ${x} ${y}`;
                }).join(' ')} L 660 400 Z`}
                fill="url(#gradient-evidence)"
              />
              <path
                d={curveData.map((d, i) => {
                  const x = 60 + ((d.x - 4) / 4) * 600;
                  const y = 400 - (d.e / maxValue) * 350;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                stroke="#f59e0b"
                strokeWidth="4"
                fill="none"
              />
            </>
          )}
          
          {/* Labels */}
          <text x="360" y="435" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="215" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 215)">
            PDF
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 60 + ((val - 4) / 4) * 600;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="400" x2={x} y2="408" stroke="#475569" strokeWidth="1" />
                <text x={x} y="423" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <g transform="translate(500, 50)">
            <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">曲线:</text>
            {showJoint1 && (
              <>
                <line x1="0" y1="18" x2="30" y2="18" stroke="#ef4444" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="22" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C₁)</text>
              </>
            )}
            {showJoint2 && (
              <>
                <line x1="0" y1="35" x2="30" y2="35" stroke="#10b981" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="39" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C₂)</text>
              </>
            )}
            {showJoint3 && (
              <>
                <line x1="0" y1="52" x2="30" y2="52" stroke="#8b5cf6" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="56" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C₃)</text>
              </>
            )}
            {showEvidence && (
              <>
                <line x1="0" y1="72" x2="30" y2="72" stroke="#f59e0b" strokeWidth="4"/>
                <text x="35" y="76" fontSize="10" fill="#f59e0b" fontWeight="bold">f<tspan fontSize="8" baselineShift="sub">X</tspan>(x) Evidence</text>
              </>
            )}
          </g>
          
          {/* Annotations */}
          <text x="150" y="80" fontSize="11" fill="#ef4444" opacity="0.8">
            联合C₁
          </text>
          <text x="350" y="120" fontSize="11" fill="#10b981" opacity="0.8">
            联合C₂
          </text>
          <text x="550" y="100" fontSize="11" fill="#8b5cf6" opacity="0.8">
            联合C₃
          </text>
          {showEvidence && (
            <text x="320" y="180" fontSize="13" fill="#f59e0b" fontWeight="bold">
              证据因子 = 三条曲线叠加
            </text>
          )}
          
          {/* Area annotation */}
          {showEvidence && (
            <text x="580" y="350" fontSize="10" fill="#f59e0b" fontWeight="bold">
              Area = 1
            </text>
          )}
        </svg>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
          <div className="font-bold text-amber-800 mb-2 text-sm">证据因子定义</div>
          <div className="text-xs text-amber-700 space-y-1">
            • <strong>边缘概率密度函数</strong><br/>
            • X的边缘PDF，f<sub>X</sub>(x)<br/>
            • <strong>和分类无关</strong><br/>
            • 仅代表花萼长度的分布
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
          <div className="font-bold text-orange-800 mb-2 text-sm">全概率定理</div>
          <div className="text-xs text-orange-700 space-y-1">
            • C₁、C₂、C₃不相容分类<br/>
            • 对样本空间Ω形成分割<br/>
            • f<sub>X</sub>(x) = Σ f<sub>X,Y</sub>(x,C<sub>k</sub>)<br/>
            • 三条联合曲线相加
          </div>
        </div>
      </div>

      {/* Properties */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-amber-300">
        <div className="font-bold text-slate-700 mb-2 text-sm">📊 证据因子的性质</div>
        <div className="text-sm text-slate-600 space-y-2">
          <div className="bg-amber-50 rounded p-3">
            <strong>1. 是概率密度函数</strong><br/>
            f<sub>X</sub>(x) 也是PDF，描述所有鸢尾花（不分类）的花萼长度分布
          </div>
          <div className="bg-orange-50 rounded p-3">
            <strong>2. 面积为1</strong><br/>
            ∫ f<sub>X</sub>(x)dx = 1（所有概率密度的总和）
          </div>
          <div className="bg-amber-50 rounded p-3">
            <strong>3. 归一化因子</strong><br/>
            在贝叶斯公式中，f<sub>X</sub>(x)对联合概率进行归一化，得到后验概率
          </div>
          <div className="bg-orange-50 rounded p-3">
            <strong>4. 与分类无关</strong><br/>
            证据因子对所有类别C<sub>k</sub>都相同，因此在argmax操作时可以忽略
          </div>
        </div>
      </div>

      {/* Formula Box */}
      <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border-2 border-cyan-300">
        <div className="font-bold text-cyan-800 mb-2 text-sm">🔗 与全概率定理的关系</div>
        <div className="bg-white rounded p-3 text-xs text-cyan-700">
          <strong>全概率定理：</strong><br/>
          如果 C₁、C₂、C₃ 是样本空间 Ω 的一个分割（互不相容且完备），则：<br/>
          <div className="font-mono text-center my-2 text-sm">
            f<sub>X</sub>(x) = Σ<sub>k=1</sub><sup>3</sup> f<sub>X,Y</sub>(x,C<sub>k</sub>) = Σ<sub>k=1</sub><sup>3</sup> [f<sub>X|Y</sub>(x|C<sub>k</sub>) · p<sub>Y</sub>(C<sub>k</sub>)]
          </div>
          <div className="text-center">
            也就是说，<strong>似然概率</strong>和<strong>先验概率</strong>可以用来估算<strong>证据因子</strong>。
          </div>
        </div>
      </div>
    </div>
  );
}
