'use client';
import React, { useState, useMemo } from 'react';

export default function LinearRegressionLimitations() {
  const [failureCase, setFailureCase] = useState<'nonlinear' | 'heteroscedastic' | 'categorical'>('nonlinear');

  // 生成不同失效案例的数据
  const failureData = useMemo(() => {
    const data: { x: number; y: number }[] = [];
    
    if (failureCase === 'nonlinear') {
      // 非线性关系（曲线）
      for (let i = 0; i < 30; i++) {
        const x = (i / 30) * 6 - 1;
        const y = Math.exp(x * 0.5) + (Math.random() - 0.5) * 0.3;
        data.push({ x, y });
      }
    } else if (failureCase === 'heteroscedastic') {
      // 异方差（扇形散点）
      for (let i = 0; i < 40; i++) {
        const x = (i / 40) * 6 - 1;
        const y = 2 + x * 0.5 + (Math.random() - 0.5) * (1 + x * 0.4);
        data.push({ x, y });
      }
    } else {
      // 分类/分段数据
      for (let i = 0; i < 20; i++) {
        const x = (i / 20) * 6 - 1;
        const y = x < 2 ? 1 + (Math.random() - 0.5) * 0.2 : 3 + (Math.random() - 0.5) * 0.2;
        data.push({ x, y });
      }
    }
    
    return data;
  }, [failureCase]);

  // 线性拟合线（简化）
  const linearFit = useMemo(() => {
    const xMean = failureData.reduce((sum, p) => sum + p.x, 0) / failureData.length;
    const yMean = failureData.reduce((sum, p) => sum + p.y, 0) / failureData.length;
    
    let numerator = 0;
    let denominator = 0;
    failureData.forEach(p => {
      numerator += (p.x - xMean) * (p.y - yMean);
      denominator += (p.x - xMean) ** 2;
    });
    
    const slope = numerator / denominator;
    const intercept = yMean - slope * xMean;
    
    return { slope, intercept };
  }, [failureData]);

  // SVG渲染参数
  const width = 300;
  const height = 250;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const xMin = Math.min(...failureData.map(p => p.x)) - 0.5;
  const xMax = Math.max(...failureData.map(p => p.x)) + 0.5;
  const yMin = Math.min(...failureData.map(p => p.y)) - 0.5;
  const yMax = Math.max(...failureData.map(p => p.y)) + 0.5;

  const xScale = (x: number) => ((x - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (y: number) => chartHeight - ((y - yMin) / (yMax - yMin)) * chartHeight;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">线性回归的局限性</h3>
        <p className="text-slate-700">
          线性回归虽然简单，但并非万能。观察以下三种线性回归失效的案例。
        </p>
      </div>

      {/* 图1：线性回归数据关系 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
        <h4 className="text-lg font-bold text-slate-900 mb-4">图1. 最小二乘多元线性回归数据关系</h4>
        
        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
          <svg viewBox="0 0 500 300" className="w-full">
            {/* 输入特征 */}
            <g>
              <circle cx="50" cy="50" r="8" fill="#3b82f6" />
              <text x="20" y="55" fontSize="12" fill="#1e293b">x₁</text>
              
              <circle cx="50" cy="100" r="8" fill="#3b82f6" />
              <text x="20" y="105" fontSize="12" fill="#1e293b">x₂</text>
              
              <circle cx="50" cy="150" r="8" fill="#3b82f6" />
              <text x="20" y="155" fontSize="12" fill="#1e293b">x₃</text>
              
              <text x="35" y="190" fontSize="14" fill="#64748b">...</text>
              
              <circle cx="50" cy="250" r="8" fill="#3b82f6" />
              <text x="18" y="255" fontSize="12" fill="#1e293b">x_D</text>
            </g>

            {/* 常数项 */}
            <circle cx="50" cy="20" r="8" fill="#3b82f6" />
            <text x="30" y="25" fontSize="12" fill="#1e293b">1</text>

            {/* 系数 */}
            <g>
              <ellipse cx="150" cy="20" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="140" y="25" fontSize="12" fill="#4338ca">b₀</text>
              
              <ellipse cx="150" cy="50" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="140" y="55" fontSize="12" fill="#4338ca">b₁</text>
              
              <ellipse cx="150" cy="100" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="140" y="105" fontSize="12" fill="#4338ca">b₂</text>
              
              <ellipse cx="150" cy="150" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="140" y="155" fontSize="12" fill="#4338ca">b₃</text>
              
              <ellipse cx="150" cy="250" rx="25" ry="18" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
              <text x="137" y="255" fontSize="12" fill="#4338ca">b_D</text>
            </g>

            {/* 连接线 */}
            <g stroke="#94a3b8" strokeWidth="1.5">
              <line x1="58" y1="20" x2="125" y2="20" />
              <line x1="58" y1="50" x2="125" y2="50" />
              <line x1="58" y1="100" x2="125" y2="100" />
              <line x1="58" y1="150" x2="125" y2="150" />
              <line x1="58" y1="250" x2="125" y2="250" />
            </g>

            {/* 预测值 */}
            <g>
              <line x1="175" y1="20" x2="280" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="175" y1="50" x2="280" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="175" y1="100" x2="280" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="175" y1="150" x2="280" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="175" y1="250" x2="280" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              
              <circle cx="280" cy="140" r="10" fill="#c084fc" />
              <text x="270" y="145" fontSize="12" fill="#581c87">ŷ</text>
            </g>

            {/* 真实值和误差 */}
            <g>
              <line x1="280" y1="140" x2="280" y2="80" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
              <circle cx="280" cy="80" r="10" fill="#fca5a5" />
              <text x="270" y="85" fontSize="12" fill="#991b1b">y</text>
              
              <text x="290" y="110" fontSize="11" fill="#059669">ε = y - ŷ</text>
            </g>

            {/* 公式 */}
            <rect x="320" y="125" width="165" height="35" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
            <text x="330" y="145" fontSize="11" fill="#1e40af">ŷ = b₀ + b₁x₁ + b₂x₂ +</text>
            <text x="350" y="160" fontSize="11" fill="#1e40af">... + b_Dx_D</text>

            {/* 超平面说明 */}
            <text x="320" y="190" fontSize="9" fill="#64748b">Hyperplane spanned by</text>
            <text x="320" y="202" fontSize="9" fill="#64748b">column vectors of</text>
            <text x="320" y="214" fontSize="9" fill="#64748b">1, x₁, x₂, ..., x_D</text>
          </svg>
        </div>

        <div className="mt-4 bg-blue-50 rounded-lg p-3 border border-blue-200">
          <div className="text-sm text-blue-900">
            <strong>公式(1)：</strong>y = b₀ + b₁x₁ + b₂x₂ + ... + b<sub>D</sub>x<sub>D</sub> + ε
          </div>
          <div className="text-xs text-blue-800 mt-1">
            所有变量x₁, x₂, ..., x<sub>D</sub>的次数都是一次，这就是"线性"一词的来由
          </div>
        </div>
      </div>

      {/* 图2：特征线性组合 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
        <h4 className="text-lg font-bold text-slate-900 mb-4">图2. 特征线性组合</h4>
        
        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
          <svg viewBox="0 0 500 300" className="w-full">
            {/* 输入层 */}
            <g>
              <circle cx="50" cy="50" r="8" fill="#3b82f6" />
              <text x="20" y="55" fontSize="12" fill="#1e293b">x₁</text>
              
              <circle cx="50" cy="100" r="8" fill="#3b82f6" />
              <text x="20" y="105" fontSize="12" fill="#1e293b">x₂</text>
              
              <circle cx="50" cy="150" r="8" fill="#3b82f6" />
              <text x="20" y="155" fontSize="12" fill="#1e293b">x₃</text>
              
              <text x="35" y="200" fontSize="14" fill="#64748b">...</text>
              
              <circle cx="50" cy="250" r="8" fill="#3b82f6" />
              <text x="18" y="255" fontSize="12" fill="#1e293b">x_D</text>
            </g>

            {/* 特征组合层 */}
            <g>
              <ellipse cx="180" cy="70" rx="35" ry="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="165" y="75" fontSize="11" fill="#92400e">z₁</text>
              
              <ellipse cx="180" cy="130" rx="35" ry="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="165" y="135" fontSize="11" fill="#92400e">z₂</text>
              
              <text x="170" y="175" fontSize="14" fill="#64748b">...</text>
              
              <ellipse cx="180" cy="200" rx="35" ry="20" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
              <text x="165" y="205" fontSize="11" fill="#92400e">z_p</text>
            </g>

            {/* 连接线（复杂网络） */}
            <g stroke="#94a3b8" strokeWidth="1" opacity="0.6">
              {[50, 100, 150, 250].map(y1 => 
                [70, 130, 200].map(y2 => (
                  <line key={`${y1}-${y2}`} x1="58" y1={y1} x2="145" y2={y2} />
                ))
              )}
            </g>

            {/* 组合函数标注 */}
            <text x="220" y="75" fontSize="9" fill="#92400e">z₁ = φ₁(x₁, x₂, ..., x_D)</text>
            <text x="220" y="135" fontSize="9" fill="#92400e">z₂ = φ₂(x₁, x₂, ..., x_D)</text>
            <text x="220" y="205" fontSize="9" fill="#92400e">z_p = φ_p(x₁, x₂, ..., x_D)</text>

            {/* 输出层连接 */}
            <g stroke="#94a3b8" strokeWidth="1.5">
              <line x1="215" y1="70" x2="340" y2="140" />
              <line x1="215" y1="130" x2="340" y2="140" />
              <line x1="215" y1="200" x2="340" y2="140" />
            </g>

            {/* 预测值 */}
            <circle cx="340" cy="140" r="10" fill="#c084fc" />
            <text x="330" y="145" fontSize="12" fill="#581c87">ŷ</text>

            {/* 真实值和误差 */}
            <line x1="340" y1="140" x2="340" y2="80" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
            <circle cx="340" cy="80" r="10" fill="#fca5a5" />
            <text x="330" y="85" fontSize="12" fill="#991b1b">y</text>
            <text x="350" y="110" fontSize="11" fill="#059669">ε = y - ŷ</text>

            {/* 公式 */}
            <rect x="380" y="125" width="105" height="35" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
            <text x="385" y="145" fontSize="10" fill="#1e40af">ŷ = b₁z₁ + b₂z₂</text>
            <text x="400" y="158" fontSize="10" fill="#1e40af">+ ... + b_pz_p</text>
          </svg>
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
            <div className="text-sm text-yellow-900">
              <strong>公式(2-3)：</strong>z<sub>k</sub> = v<sub>k,1</sub>x₁ + v<sub>k,2</sub>x₂ + ... + v<sub>k,D</sub>x<sub>D</sub>
            </div>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
            <div className="text-sm text-blue-900">
              <strong>公式(4)：</strong>ŷ = Z(Z<sup>T</sup>Z)<sup>-1</sup>Z<sup>T</sup>y
            </div>
          </div>
        </div>

        <div className="mt-3 text-xs text-slate-700">
          通过特征线性组合，可以得到基于z₁, z₂, ..., z<sub>p</sub>的线性模型，再反推得到基于原始变量的模型
        </div>
      </div>

      {/* 图3：线性回归失效案例 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h4 className="text-lg font-bold text-slate-900 mb-4">图3. 线性回归失效的三个例子</h4>

        {/* 案例选择 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { type: 'nonlinear' as const, label: '非线性关系', desc: '曲线数据' },
            { type: 'heteroscedastic' as const, label: '异方差', desc: '扇形散点' },
            { type: 'categorical' as const, label: '分类/分段', desc: '离散跳变' }
          ].map(item => (
            <button
              key={item.type}
              onClick={() => setFailureCase(item.type)}
              className={`p-3 rounded-lg border-2 transition-all ${
                failureCase === item.type
                  ? 'bg-red-100 border-red-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className={`font-semibold text-sm mb-1 ${failureCase === item.type ? 'text-red-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-600">{item.desc}</div>
            </button>
          ))}
        </div>

        {/* 失效案例图表 */}
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="w-full">
            {/* 坐标轴 */}
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />
            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#475569" strokeWidth="2" />

            {/* 线性拟合线（红色，不恰当） */}
            <line
              x1={padding.left + xScale(xMin)}
              y1={padding.top + yScale(linearFit.intercept + linearFit.slope * xMin)}
              x2={padding.left + xScale(xMax)}
              y2={padding.top + yScale(linearFit.intercept + linearFit.slope * xMax)}
              stroke="#ef4444"
              strokeWidth="2"
            />

            {/* 数据点 */}
            {failureData.map((p, i) => (
              <circle
                key={i}
                cx={padding.left + xScale(p.x)}
                cy={padding.top + yScale(p.y)}
                r="4"
                fill="#3b82f6"
                opacity="0.7"
              />
            ))}

            {/* 坐标轴标签 */}
            <text x={padding.left + chartWidth / 2} y={height - 5} fontSize="12" fill="#64748b" textAnchor="middle">x</text>
            <text x={10} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 10, ${padding.top + chartHeight / 2})`} textAnchor="middle">y</text>
          </svg>

          <div className="mt-3 text-sm text-slate-700">
            <strong className="text-red-700">红色直线：</strong>线性拟合（不恰当）
            <strong className="ml-4 text-blue-700">蓝色圆点：</strong>实际数据
          </div>
        </div>

        <div className="mt-4 bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="font-semibold text-red-900 mb-2">
            {failureCase === 'nonlinear' && '❌ 非线性关系'}
            {failureCase === 'heteroscedastic' && '❌ 异方差问题'}
            {failureCase === 'categorical' && '❌ 分类/分段数据'}
          </div>
          <div className="text-sm text-red-800">
            {failureCase === 'nonlinear' && '数据呈现曲线趋势，线性模型无法捕捉这种非线性关系，需要使用多项式回归或其他非线性模型'}
            {failureCase === 'heteroscedastic' && '数据方差随x增大而增大（异方差），线性回归假设等方差，这里假设不成立'}
            {failureCase === 'categorical' && '数据呈现明显的分段/分类特征，线性模型无法描述这种离散跳变'}
          </div>
        </div>
      </div>

      {/* 底部说明 */}
      <div className="mt-6 bg-slate-50 rounded-xl p-4 border-2 border-slate-200">
        <p className="text-sm text-slate-900">
          <strong>🎯 核心思想：</strong>线性回归要求因变量与自变量之间存在线性关系，
          且满足一系列假设（如等方差、正态分布）。当数据不满足这些条件时，
          需要采用<strong>非线性回归方法</strong>来解决问题。
        </p>
      </div>
    </div>
  );
}
