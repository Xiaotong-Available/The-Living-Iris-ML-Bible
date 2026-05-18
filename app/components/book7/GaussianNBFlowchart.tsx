'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GaussianNBFlowchart() {
  const [highlightStep, setHighlightStep] = useState<number | null>(null);

  const irisData = {
    C1: { color: '#ef4444', name: 'Setosa' },
    C2: { color: '#3b82f6', name: 'Versicolor' },
    C3: { color: '#94a3b8', name: 'Virginica' }
  };

  return (
    <div className="space-y-6">
      {/* 流程图 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图21. 高斯朴素贝叶斯分类流程图
        </h4>
        
        <div className="bg-white rounded-xl p-8 border-2 border-green-200">
          <svg width="900" height="1100" viewBox="0 0 900 1100" className="mx-auto">
            {/* 训练数据 */}
            <g>
              <rect x="320" y="20" width="260" height="120" fill="white" stroke="#64748b" strokeWidth="2" rx="8" />
              <text x="450" y="50" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                Training data
              </text>
              
              {/* 数据点可视化 */}
              <g>
                {[...Array(15)].map((_, i) => (
                  <circle
                    key={`red-${i}`}
                    cx={330 + Math.random() * 70}
                    cy={70 + Math.random() * 50}
                    r="2"
                    fill="#ef4444"
                  />
                ))}
                {[...Array(15)].map((_, i) => (
                  <circle
                    key={`blue-${i}`}
                    cx={410 + Math.random() * 70}
                    cy={70 + Math.random() * 50}
                    r="2"
                    fill="#3b82f6"
                  />
                ))}
                {[...Array(15)].map((_, i) => (
                  <circle
                    key={`gray-${i}`}
                    cx={490 + Math.random() * 70}
                    cy={70 + Math.random() * 50}
                    r="2"
                    fill="#94a3b8"
                  />
                ))}
              </g>
            </g>

            {/* 箭头向下分三类 */}
            <line x1="360" y1="140" x2="200" y2="190" stroke="#10b981" strokeWidth="2" />
            <line x1="450" y1="140" x2="450" y2="190" stroke="#10b981" strokeWidth="2" />
            <line x1="540" y1="140" x2="700" y2="190" stroke="#10b981" strokeWidth="2" />

            {/* 三个类别的先验概率 */}
            {[
              { x: 100, label: 'C₁', color: '#ef4444', prior: 'p_Y(C₁)' },
              { x: 350, label: 'C₂', color: '#3b82f6', prior: 'p_Y(C₂)' },
              { x: 600, label: 'C₃', color: '#94a3b8', prior: 'p_Y(C₃)' }
            ].map((cls, idx) => (
              <g key={idx}>
                {/* 饼图 */}
                <circle cx={cls.x + 50} cy="220" r="30" fill="white" stroke="#64748b" strokeWidth="1" />
                <path
                  d={`M ${cls.x + 50} 220 L ${cls.x + 50} 190 A 30 30 0 0 1 ${cls.x + 76} 235 Z`}
                  fill={cls.color}
                  opacity="0.6"
                />
                <text x={cls.x + 50} y="270" fontSize="12" fill="#64748b" textAnchor="middle">
                  {cls.prior}
                </text>

                {/* 类别框 */}
                <rect x={cls.x} y="290" width="200" height="100" fill="white" stroke="#64748b" strokeWidth="2" rx="8" />
                <text x={cls.x + 100} y="320" fontSize="16" fill={cls.color} textAnchor="middle" fontWeight="bold">
                  {cls.label}
                </text>
                
                {/* 数据点 */}
                {[...Array(20)].map((_, i) => (
                  <circle
                    key={i}
                    cx={cls.x + 20 + Math.random() * 160}
                    cy={330 + Math.random() * 40}
                    r="1.5"
                    fill={cls.color}
                    opacity="0.6"
                  />
                ))}

                {/* 箭头 */}
                <line x1={cls.x + 100} y1="390" x2={cls.x + 100} y2="430" stroke="#10b981" strokeWidth="2" />
                <polygon points={`${cls.x + 100},430 ${cls.x + 95},420 ${cls.x + 105},420`} fill="#10b981" />

                {/* 边际分布 */}
                <g>
                  <rect x={cls.x} y="450" width="200" height="100" fill={cls.color} fillOpacity="0.1" stroke={cls.color} strokeWidth="2" rx="8" />
                  <text x={cls.x + 100} y="475" fontSize="11" fill={cls.color} textAnchor="middle" fontWeight="bold">
                    f_X1|Y(x₁ | {cls.label})
                  </text>
                  
                  {/* 高斯曲线 x1 */}
                  <path
                    d={`M ${cls.x + 20} 530 Q ${cls.x + 100} 490 ${cls.x + 180} 530`}
                    fill="none"
                    stroke={cls.color}
                    strokeWidth="2"
                  />
                  <circle cx={cls.x + 100} cy="495" r="3" fill={cls.color} />

                  {/* 箭头 */}
                  <line x1={cls.x + 100} y1="550" x2={cls.x + 100} y2="590" stroke="#10b981" strokeWidth="2" />
                  <polygon points={`${cls.x + 100},590 ${cls.x + 95},580 ${cls.x + 105},580`} fill="#10b981" />

                  {/* x2边际分布 */}
                  <rect x={cls.x} y="610" width="200" height="100" fill={cls.color} fillOpacity="0.1" stroke={cls.color} strokeWidth="2" rx="8" />
                  <text x={cls.x + 100} y="635" fontSize="11" fill={cls.color} textAnchor="middle" fontWeight="bold">
                    f_X2|Y(x₂ | {cls.label})
                  </text>
                  
                  {/* 高斯曲线 x2 */}
                  <path
                    d={`M ${cls.x + 20} 690 Q ${cls.x + 100} 655 ${cls.x + 180} 690`}
                    fill="none"
                    stroke={cls.color}
                    strokeWidth="2"
                  />
                  <circle cx={cls.x + 100} cy="660" r="3" fill={cls.color} />

                  {/* 箭头 */}
                  <line x1={cls.x + 100} y1="710" x2={cls.x + 100} y2="750" stroke="#10b981" strokeWidth="2" />
                  <polygon points={`${cls.x + 100},750 ${cls.x + 95},740 ${cls.x + 105},740`} fill="#10b981" />

                  {/* 似然概率 */}
                  <rect x={cls.x} y="770" width="200" height="120" fill="white" stroke={cls.color} strokeWidth="2" rx="8" />
                  <text x={cls.x + 100} y="795" fontSize="10" fill={cls.color} textAnchor="middle" fontWeight="bold">
                    f_X1,X2|Y(x₁, x₂ | {cls.label}) =
                  </text>
                  <text x={cls.x + 100} y="815" fontSize="10" fill={cls.color} textAnchor="middle">
                    p_Y({cls.label})·f_X1|Y(x₁|{cls.label})·f_X2|Y(x₂|{cls.label})
                  </text>
                  
                  {/* 等高线椭圆 */}
                  <ellipse cx={cls.x + 100} cy="850" rx="40" ry="25" fill="none" stroke={cls.color} strokeWidth="1" />
                  <ellipse cx={cls.x + 100} cy="850" rx="30" ry="18" fill="none" stroke={cls.color} strokeWidth="1" />
                  <ellipse cx={cls.x + 100} cy="850" rx="20" ry="12" fill="none" stroke={cls.color} strokeWidth="1" />
                  <ellipse cx={cls.x + 100} cy="850" rx="10" ry="6" fill={cls.color} fillOpacity="0.4" />
                  
                  <text x={cls.x + 100} y="880" fontSize="9" fill="#64748b" textAnchor="middle">
                    f_X1,X2|Y(x₁, x₂ | {cls.label})
                  </text>
                </g>
              </g>
            ))}

            {/* 汇聚到决策边界 */}
            <line x1="200" y1="900" x2="350" y2="950" stroke="#10b981" strokeWidth="2" />
            <line x1="450" y1="900" x2="450" y2="950" stroke="#10b981" strokeWidth="2" />
            <line x1="700" y1="900" x2="550" y2="950" stroke="#10b981" strokeWidth="2" />

            <polygon points="350,950 345,940 355,940" fill="#10b981" />
            <polygon points="450,950 445,940 455,940" fill="#10b981" />
            <polygon points="550,950 545,940 555,940" fill="#10b981" />

            {/* 最终决策 */}
            <rect x="200" y="970" width="500" height="100" fill="white" stroke="#64748b" strokeWidth="3" rx="8" />
            <text x="450" y="1000" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
              决策边界
            </text>
            
            {/* 散点和决策边界 */}
            <g>
              {[...Array(10)].map((_, i) => (
                <circle key={`final-red-${i}`} cx={220 + Math.random() * 80} cy={1020 + Math.random() * 30} r="2" fill="#ef4444" />
              ))}
              {[...Array(10)].map((_, i) => (
                <circle key={`final-blue-${i}`} cx={340 + Math.random() * 80} cy={1020 + Math.random() * 30} r="2" fill="#3b82f6" />
              ))}
              {[...Array(10)].map((_, i) => (
                <circle key={`final-gray-${i}`} cx={460 + Math.random() * 80} cy={1020 + Math.random() * 30} r="2" fill="#94a3b8" />
              ))}
              
              <path d="M 310 1010 Q 380 1030 430 1050" fill="none" stroke="#1e40af" strokeWidth="2" strokeDasharray="4,2" />
              <path d="M 540 1010 Q 520 1030 500 1050" fill="none" stroke="#1e40af" strokeWidth="2" strokeDasharray="4,2" />
            </g>
          </svg>

          {/* 说明 */}
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-red-50 rounded-lg p-3 border border-red-200">
              <div className="text-sm text-red-900">
                <strong>C₁ (Setosa)：</strong>
                <div className="text-xs mt-1">计算先验、x₁和x₂的边际分布，得到似然概率</div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="text-sm text-blue-900">
                <strong>C₂ (Versicolor)：</strong>
                <div className="text-xs mt-1">同样计算先验和边际分布，形成椭圆等高线</div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div className="text-sm text-gray-900">
                <strong>C₃ (Virginica)：</strong>
                <div className="text-xs mt-1">三个类别的似然概率汇聚形成决策边界</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 流程说明 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p><strong>📊 高斯朴素贝叶斯分类完整流程：</strong></p>
          <div className="ml-4 space-y-1 text-xs">
            <div>1️⃣ <strong>划分训练数据：</strong>按类别C₁、C₂、C₃分组</div>
            <div>2️⃣ <strong>计算先验概率：</strong>p<sub>Y</sub>(C<sub>k</sub>) = 类别k样本数 / 总样本数</div>
            <div>3️⃣ <strong>估计边际分布：</strong>f<sub>X<sub>j</sub>|Y</sub>(x<sub>j</sub> | C<sub>k</sub>) ～ N(μ, σ²)，用高斯分布估计每个特征</div>
            <div>4️⃣ <strong>计算似然概率：</strong>f<sub>X₁,X₂|Y</sub>(x₁, x₂ | C<sub>k</sub>) = f<sub>X₁|Y</sub>(x₁|C<sub>k</sub>) · f<sub>X₂|Y</sub>(x₂|C<sub>k</sub>)</div>
            <div>5️⃣ <strong>特征条件独立：</strong>等高线为正椭圆，说明x₁和x₂在给定类别下独立</div>
            <div>6️⃣ <strong>决策边界：</strong>比较三个类别的联合概率，取最大值</div>
          </div>
        </div>
      </div>
    </div>
  );
}
