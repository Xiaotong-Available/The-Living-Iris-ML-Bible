'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type KernelStep = 'distance' | 'distance_squared' | 'gaussian';

const KernelComputation: React.FC = () => {
  const [kernelStep, setKernelStep] = useState<KernelStep>('distance');
  const [gamma, setGamma] = useState(1);

  // 示例数据点
  const points = [
    { id: 'x1', x: 100, y: 100, color: '#3b82f6' },
    { id: 'x2', x: 250, y: 120, color: '#10b981' },
    { id: 'x3', x: 180, y: 200, color: '#f59e0b' },
    { id: 'x4', x: 300, y: 180, color: '#ef4444' }
  ];

  // 计算欧氏距离
  const calculateDistance = (p1: typeof points[0], p2: typeof points[0]) => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy) / 50; // 归一化显示
  };

  // 计算欧氏距离平方
  const calculateDistanceSquared = (p1: typeof points[0], p2: typeof points[0]) => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return (dx * dx + dy * dy) / 2500;
  };

  // 计算高斯核
  const calculateGaussianKernel = (distSquared: number) => {
    return Math.exp(-gamma * distSquared);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🧮</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">核矩阵计算</h3>
            <p className="text-slate-500">从欧氏距离到高斯核</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { id: 'distance' as KernelStep, name: '欧氏距离', desc: '图5' },
          { id: 'distance_squared' as KernelStep, name: '距离平方', desc: '图6' },
          { id: 'gaussian' as KernelStep, name: '高斯核', desc: '图7' }
        ].map((step) => (
          <button
            key={step.id}
            onClick={() => setKernelStep(step.id)}
            className={`px-4 py-3 rounded-lg text-left transition-all ${
              kernelStep === step.id
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="font-semibold text-sm">{step.name}</div>
            <div className="text-xs opacity-80">{step.desc}</div>
          </button>
        ))}
      </div>

      {kernelStep === 'distance' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
            <h4 className="text-lg font-bold text-blue-800 mb-4">图5：成对欧氏距离矩阵</h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3">样本点可视化</div>
                <svg width="100%" height="250" viewBox="0 0 400 250">
                  <rect width="400" height="250" fill="#f0f9ff" rx="4" />
                  
                  {/* 绘制距离线 */}
                  {points.map((p1, i) => 
                    points.slice(i + 1).map((p2, j) => {
                      const dist = calculateDistance(p1, p2);
                      return (
                        <g key={`${i}-${i + j + 1}`}>
                          <line
                            x1={p1.x}
                            y1={p1.y}
                            x2={p2.x}
                            y2={p2.y}
                            stroke="#cbd5e1"
                            strokeWidth="1"
                            strokeDasharray="3,3"
                          />
                          <text
                            x={(p1.x + p2.x) / 2}
                            y={(p1.y + p2.y) / 2 - 5}
                            className="text-xs fill-slate-600"
                            textAnchor="middle"
                          >
                            {dist.toFixed(2)}
                          </text>
                        </g>
                      );
                    })
                  )}
                  
                  {/* 绘制点 */}
                  {points.map((p) => (
                    <g key={p.id}>
                      <circle cx={p.x} cy={p.y} r="8" fill={p.color} stroke="white" strokeWidth="2" />
                      <text x={p.x} y={p.y - 15} className="text-xs font-bold" fill={p.color} textAnchor="middle">
                        {p.id}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="text-sm font-semibold text-slate-700 mb-3">欧氏距离矩阵</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-blue-100">
                        <th className="p-2 border border-blue-200"></th>
                        {points.map(p => (
                          <th key={p.id} className="p-2 border border-blue-200 font-semibold">{p.id}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {points.map((p1, i) => (
                        <tr key={p1.id}>
                          <th className="p-2 border border-blue-200 bg-blue-100 font-semibold">{p1.id}</th>
                          {points.map((p2, j) => {
                            const dist = i === j ? 0 : calculateDistance(p1, p2);
                            const isSymmetric = i !== j;
                            return (
                              <td
                                key={p2.id}
                                className={`p-2 border border-blue-200 text-center font-mono ${
                                  i === j ? 'bg-blue-50' : 'bg-white'
                                }`}
                                style={{
                                  backgroundColor: isSymmetric
                                    ? `rgba(59, 130, 246, ${Math.min(dist / 5, 0.3)})`
                                    : undefined
                                }}
                              >
                                {dist.toFixed(2)}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-3 text-xs text-slate-700 bg-blue-50 p-2 rounded">
                  <strong>对称性：</strong>距离矩阵是对称的，||x⁽ⁱ⁾ - x⁽ʲ⁾|| = ||x⁽ʲ⁾ - x⁽ⁱ⁾||
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-lg p-4 border border-blue-200">
              <div className="text-sm font-semibold text-blue-700 mb-2">L2范数（欧氏距离）</div>
              <div className="font-mono text-xs bg-blue-50 p-2 rounded inline-block">
                ||x⁽ⁱ⁾ - x⁽ʲ⁾||₂ = √[(x₁⁽ⁱ⁾ - x₁⁽ʲ⁾)² + (x₂⁽ⁱ⁾ - x₂⁽ʲ⁾)² + ... + (xD⁽ⁱ⁾ - xD⁽ʲ⁾)²]
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {kernelStep === 'distance_squared' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="text-lg font-bold text-purple-800 mb-4">图6：欧氏距离平方</h4>
            
            <svg width="100%" height="300" viewBox="0 0 800 300">
              {/* X矩阵 */}
              <rect x="50" y="100" width="100" height="100" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="100" y="145" textAnchor="middle" className="text-lg font-bold fill-blue-700">X</text>
              <text x="100" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <text x="175" y="155" textAnchor="middle" className="text-xl fill-slate-700">@</text>
              
              {/* Xᵀ矩阵 */}
              <rect x="210" y="110" width="80" height="80" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" rx="4" />
              <text x="250" y="145" textAnchor="middle" className="text-base font-bold fill-blue-700">Xᵀ</text>
              <text x="250" y="165" textAnchor="middle" className="text-xs fill-slate-600">D × n</text>
              
              <text x="315" y="155" textAnchor="middle" className="text-2xl fill-slate-700">=</text>
              
              {/* XXᵀ */}
              <rect x="350" y="100" width="100" height="100" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="400" y="145" textAnchor="middle" className="text-lg font-bold fill-purple-700">XXᵀ</text>
              <text x="400" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="400" y="185" textAnchor="middle" className="text-xs fill-purple-600">内积矩阵</text>
              
              <text x="480" y="155" textAnchor="middle" className="text-2xl fill-slate-700">→</text>
              
              {/* 距离平方矩阵 */}
              <rect x="520" y="100" width="100" height="100" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="570" y="140" textAnchor="middle" className="text-sm font-bold fill-amber-700">||x⁽ⁱ⁾-x⁽ʲ⁾||²</text>
              <text x="570" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="570" y="185" textAnchor="middle" className="text-xs fill-amber-600">距离平方</text>

              {/* 转换标注 */}
              <rect x="480" y="210" width="140" height="60" fill="#fef2f2" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" rx="4" />
              <text x="550" y="230" textAnchor="middle" className="text-xs font-bold fill-red-700">转换公式</text>
              <text x="550" y="250" textAnchor="middle" className="text-xs fill-slate-700">
                ||xⁱ-xʲ||² = xⁱ·xⁱ + xʲ·xʲ - 2xⁱ·xʲ
              </text>
            </svg>

            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-3">距离平方矩阵</div>
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-purple-100">
                      <th className="p-2 border border-purple-200"></th>
                      {points.map(p => (
                        <th key={p.id} className="p-2 border border-purple-200 font-semibold">{p.id}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {points.map((p1, i) => (
                      <tr key={p1.id}>
                        <th className="p-2 border border-purple-200 bg-purple-100 font-semibold">{p1.id}</th>
                        {points.map((p2, j) => {
                          const distSq = i === j ? 0 : calculateDistanceSquared(p1, p2);
                          return (
                            <td
                              key={p2.id}
                              className="p-2 border border-purple-200 text-center font-mono"
                              style={{
                                backgroundColor: i !== j
                                  ? `rgba(168, 85, 247, ${Math.min(distSq / 20, 0.4)})`
                                  : '#faf5ff'
                              }}
                            >
                              {distSq.toFixed(2)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-3">平方的作用</div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>
                    <strong className="text-purple-600">1. 去掉根号：</strong>
                    简化计算，避免开方运算
                  </div>
                  <div>
                    <strong className="text-purple-600">2. 保持单调性：</strong>
                    距离大的点，平方后仍然大
                  </div>
                  <div>
                    <strong className="text-purple-600">3. 为高斯核准备：</strong>
                    exp(-γ||xⁱ-xʲ||²) 需要距离平方
                  </div>
                  <div className="mt-3 p-2 bg-purple-50 rounded">
                    <strong className="text-purple-700">公式：</strong><br/>
                    <code className="font-mono text-xs">||xⁱ-xʲ||² = (xⁱ-xʲ)·(xⁱ-xʲ)</code><br/>
                    <code className="font-mono text-xs">= xⁱ·xⁱ + xʲ·xʲ - 2xⁱ·xʲ</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {kernelStep === 'gaussian' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="text-lg font-bold text-green-800 mb-4">图7：高斯核矩阵</h4>
            
            <div className="mb-4 bg-white rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-semibold text-green-700">高斯核参数 γ: {gamma.toFixed(2)}</div>
                <div className="text-xs text-slate-600">调节γ查看核矩阵变化</div>
              </div>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={gamma}
                onChange={(e) => setGamma(parseFloat(e.target.value))}
                className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.1 (宽)</span>
                <span>3.0 (窄)</span>
              </div>
            </div>

            <svg width="100%" height="200" viewBox="0 0 800 200">
              {/* 距离平方 → 高斯核 */}
              <rect x="100" y="60" width="150" height="80" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="175" y="95" textAnchor="middle" className="text-sm font-bold fill-amber-700">||xⁱ-xʲ||²</text>
              <text x="175" y="115" textAnchor="middle" className="text-xs fill-slate-600">距离平方矩阵</text>
              
              <text x="280" y="105" textAnchor="middle" className="text-2xl fill-slate-700">→</text>
              
              <rect x="310" y="50" width="130" height="45" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="2" rx="4" />
              <text x="375" y="75" textAnchor="middle" className="text-xs font-bold fill-sky-700">
                exp(-γ · ||xⁱ-xʲ||²)
              </text>
              
              <text x="375" y="115" textAnchor="middle" className="text-2xl fill-slate-700">↓</text>
              
              <rect x="310" y="130" width="130" height="50" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="375" y="150" textAnchor="middle" className="text-sm font-bold fill-green-700">K(xⁱ, xʲ)</text>
              <text x="375" y="168" textAnchor="middle" className="text-xs fill-slate-600">高斯核矩阵</text>
              
              {/* 核函数性质 */}
              <rect x="480" y="50" width="280" height="130" fill="#fef2f2" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" rx="4" />
              <text x="620" y="75" textAnchor="middle" className="text-sm font-bold fill-red-700">核函数性质</text>
              <text x="620" y="100" textAnchor="middle" className="text-xs fill-slate-700">
                • 距离近 → 核值大 (接近1)
              </text>
              <text x="620" y="120" textAnchor="middle" className="text-xs fill-slate-700">
                • 距离远 → 核值小 (接近0)
              </text>
              <text x="620" y="140" textAnchor="middle" className="text-xs fill-slate-700">
                • 对角线 = 1 (自己与自己)
              </text>
              <text x="620" y="160" textAnchor="middle" className="text-xs fill-red-600 font-semibold">
                将"距离"转化为"亲近度"
              </text>
            </svg>

            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="text-sm font-semibold text-green-700 mb-3">高斯核矩阵 K</div>
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-green-100">
                      <th className="p-2 border border-green-200"></th>
                      {points.map(p => (
                        <th key={p.id} className="p-2 border border-green-200 font-semibold">{p.id}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {points.map((p1, i) => (
                      <tr key={p1.id}>
                        <th className="p-2 border border-green-200 bg-green-100 font-semibold">{p1.id}</th>
                        {points.map((p2, j) => {
                          const distSq = calculateDistanceSquared(p1, p2);
                          const kernel = calculateGaussianKernel(distSq);
                          return (
                            <td
                              key={p2.id}
                              className="p-2 border border-green-200 text-center font-mono"
                              style={{
                                backgroundColor: `rgba(34, 197, 94, ${kernel})`,
                                color: kernel > 0.5 ? 'white' : 'black'
                              }}
                            >
                              {kernel.toFixed(3)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-2 text-xs text-slate-600">
                  颜色深度 = 核值大小
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="text-sm font-semibold text-green-700 mb-3">γ参数的影响</div>
                <svg width="100%" height="180" viewBox="0 0 300 180">
                  <line x1="30" y1="140" x2="270" y2="140" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="30" y1="20" x2="30" y2="140" stroke="#cbd5e1" strokeWidth="1" />
                  
                  {/* 高斯曲线 */}
                  {[0.5, 1, 2].map((g, idx) => {
                    const color = ['#10b981', '#3b82f6', '#ef4444'][idx];
                    const path = Array.from({ length: 50 }, (_, i) => {
                      const x = 30 + i * 4.8;
                      const dist = (i - 25) / 10;
                      const y = 140 - 100 * Math.exp(-g * dist * dist);
                      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                    }).join(' ');
                    
                    return (
                      <path
                        key={g}
                        d={path}
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        opacity={gamma === g ? 1 : 0.4}
                      />
                    );
                  })}
                  
                  <text x="150" y="165" textAnchor="middle" className="text-xs fill-slate-600">
                    距离
                  </text>
                  <text x="10" y="90" className="text-xs fill-slate-700 font-semibold" transform="rotate(-90 10 90)">
                    核值
                  </text>
                  
                  {/* 图例 */}
                  <rect x="200" y="30" width="15" height="3" fill="#10b981" />
                  <text x="220" y="35" className="text-xs fill-slate-600">γ=0.5</text>
                  
                  <rect x="200" y="45" width="15" height="3" fill="#3b82f6" />
                  <text x="220" y="50" className="text-xs fill-slate-600">γ=1.0</text>
                  
                  <rect x="200" y="60" width="15" height="3" fill="#ef4444" />
                  <text x="220" y="65" className="text-xs fill-slate-600">γ=2.0</text>
                </svg>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-lg p-4 border border-green-200">
              <div className="text-sm font-semibold text-green-700 mb-2">高斯核公式</div>
              <div className="font-mono text-xs bg-green-50 p-3 rounded">
                K(xⁱ, xʲ) = exp(-γ · ||xⁱ - xʲ||²)<br/>
                <span className="text-slate-600 mt-2 inline-block">
                  • γ越大，核函数越窄，只有非常近的点才有高相似度<br/>
                  • γ越小，核函数越宽，较远的点也能有较高相似度
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
        <p className="text-sm text-orange-900">
          <strong>🔑 核技巧的本质：</strong>
          高斯核K(xⁱ, xʲ)隐式地计算了高维空间中的内积φ(xⁱ)·φ(xʲ)，但我们无需显式计算映射φ(x)。
          这样既能处理非线性，又避免了"维度灾难"！
        </p>
      </div>
    </div>
  );
};

export default KernelComputation;
