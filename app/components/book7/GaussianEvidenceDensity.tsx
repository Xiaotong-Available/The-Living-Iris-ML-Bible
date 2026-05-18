'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GaussianEvidenceDensity() {
  const [showLabels, setShowLabels] = useState(true);

  // 类别参数
  const classParams = {
    C1: { name: 'Setosa', color: '#ef4444', mu1: 5.0, sigma1: 0.35, mu2: 3.4, sigma2: 0.38, prior: 1/3 },
    C2: { name: 'Versicolor', color: '#3b82f6', mu1: 5.9, sigma1: 0.52, mu2: 2.8, sigma2: 0.31, prior: 1/3 },
    C3: { name: 'Virginica', color: '#94a3b8', mu1: 6.6, sigma1: 0.64, mu2: 3.0, sigma2: 0.32, prior: 1/3 }
  };

  // 生成等高线
  const generateContours = (cls: 'C1' | 'C2' | 'C3', centerX: number, centerY: number) => {
    const params = classParams[cls];
    const contours = [];
    const levels = [1.0, 1.5, 2.0, 2.5, 3.0];
    
    for (const level of levels) {
      const rx = level * params.sigma1 * 25;
      const ry = level * params.sigma2 * 25;
      contours.push(
        <ellipse
          key={level}
          cx={centerX}
          cy={centerY}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={params.color}
          strokeWidth="1"
          opacity={0.6 - level * 0.1}
        />
      );
    }
    
    // 中心填充
    contours.push(
      <ellipse
        key="center"
        cx={centerX}
        cy={centerY}
        rx={params.sigma1 * 15}
        ry={params.sigma2 * 15}
        fill={params.color}
        opacity="0.4"
      />
    );
    
    return contours;
  };

  return (
    <div className="space-y-6">
      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showLabels}
            onChange={(e) => setShowLabels(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-slate-700">显示公式标注</span>
        </label>
      </div>

      {/* 证据子概率可视化 */}
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图29. 估算证据子概率密度，基于高斯分布
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <svg width="900" height="700" viewBox="0 0 900 700" className="mx-auto">
            {/* C1 独立图 */}
            <g>
              <rect x="550" y="30" width="280" height="200" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="8" />
              <text x="690" y="55" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                f<tspan fontSize="10" dy="2">X₁,X₂|Y</tspan><tspan dy="-2">(x₁, x₂ | C₁)</tspan>
              </text>
              
              {generateContours('C1', 690, 135)}
              
              {/* 数据点 */}
              {Array.from({ length: 12 }, (_, i) => (
                <circle
                  key={i}
                  cx={690 + (Math.random() - 0.5) * 30}
                  cy={135 + (Math.random() - 0.5) * 25}
                  r="1.5"
                  fill="#ef4444"
                  opacity="0.6"
                />
              ))}
            </g>

            {/* 主合成图（左侧大图） */}
            <g>
              <rect x="30" y="280" width="400" height="380" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="8" />
              <text x="230" y="310" fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">
                f<tspan fontSize="10" dy="2">X₁,X₂</tspan><tspan dy="-2">(x₁, x₂)</tspan>
              </text>
              
              {/* C1等高线 */}
              {generateContours('C1', 150, 400)}
              
              {/* C2等高线（偏移） */}
              {generateContours('C2', 280, 500)}
              
              {/* C3等高线（偏移） */}
              {generateContours('C3', 320, 430)}
              
              {/* 数据点 */}
              {Array.from({ length: 15 }, (_, i) => (
                <circle key={`c1-${i}`} cx={150 + (Math.random() - 0.5) * 35} cy={400 + (Math.random() - 0.5) * 30} r="2" fill="#ef4444" opacity="0.6" />
              ))}
              {Array.from({ length: 15 }, (_, i) => (
                <circle key={`c2-${i}`} cx={280 + (Math.random() - 0.5) * 50} cy={500 + (Math.random() - 0.5) * 35} r="2" fill="#3b82f6" opacity="0.6" />
              ))}
              {Array.from({ length: 15 }, (_, i) => (
                <circle key={`c3-${i}`} cx={320 + (Math.random() - 0.5) * 55} cy={430 + (Math.random() - 0.5) * 35} r="2" fill="#94a3b8" opacity="0.6" />
              ))}
              
              {showLabels && (
                <>
                  <text x="150" y="390" fontSize="11" fill="#ef4444" fontWeight="bold" textAnchor="middle">
                    f(x₁, x₂, C₁)
                  </text>
                  <text x="280" y="490" fontSize="11" fill="#3b82f6" fontWeight="bold" textAnchor="middle">
                    f(x₁, x₂, C₂)
                  </text>
                  <text x="320" y="420" fontSize="11" fill="#94a3b8" fontWeight="bold" textAnchor="middle">
                    f(x₁, x₂, C₃)
                  </text>
                </>
              )}
            </g>

            {/* C2 图 */}
            <g>
              <rect x="550" y="280" width="280" height="180" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="8" />
              <text x="690" y="305" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                f<tspan fontSize="10" dy="2">X₁,X₂|Y</tspan><tspan dy="-2">(x₁, x₂ | C₂)</tspan>
              </text>
              
              {generateContours('C2', 690, 375)}
              
              {Array.from({ length: 12 }, (_, i) => (
                <circle
                  key={i}
                  cx={690 + (Math.random() - 0.5) * 45}
                  cy={375 + (Math.random() - 0.5) * 30}
                  r="1.5"
                  fill="#3b82f6"
                  opacity="0.6"
                />
              ))}
            </g>

            {/* C3 图 */}
            <g>
              <rect x="550" y="480" width="280" height="180" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="8" />
              <text x="690" y="505" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                f<tspan fontSize="10" dy="2">X₁,X₂|Y</tspan><tspan dy="-2">(x₁, x₂ | C₃)</tspan>
              </text>
              
              {generateContours('C3', 690, 575)}
              
              {Array.from({ length: 12 }, (_, i) => (
                <circle
                  key={i}
                  cx={690 + (Math.random() - 0.5) * 50}
                  cy={575 + (Math.random() - 0.5) * 30}
                  r="1.5"
                  fill="#94a3b8"
                  opacity="0.6"
                />
              ))}
            </g>

            {/* 加号和等号 */}
            <g>
              <text x="480" y="140" fontSize="40" fill="#10b981" fontWeight="bold">+</text>
              <text x="480" y="380" fontSize="40" fill="#10b981" fontWeight="bold">+</text>
              <text x="480" y="580" fontSize="40" fill="#10b981" fontWeight="bold">+</text>
              <text x="250" y="250" fontSize="40" fill="#10b981" fontWeight="bold">=</text>
            </g>

            {/* 箭头 */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
              </marker>
            </defs>
            
            <line x1="520" y1="120" x2="450" y2="320" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <line x1="520" y1="370" x2="450" y2="420" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <line x1="520" y1="570" x2="450" y2="540" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)" />

            {/* 图例 */}
            <g transform="translate(50, 50)">
              <rect x="0" y="0" width="180" height="140" fill="white" stroke="#cbd5e1" strokeWidth="1" rx="4" />
              <text x="90" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">类别</text>
              
              {[
                { label: 'Setosa, C₁', color: classParams.C1.color, y: 45 },
                { label: 'Versicolor, C₂', color: classParams.C2.color, y: 75 },
                { label: 'Virginica, C₃', color: classParams.C3.color, y: 105 }
              ].map((item, idx) => (
                <g key={idx}>
                  <circle cx="20" cy={item.y} r="5" fill={item.color} opacity="0.7" />
                  <text x="35" y={item.y + 4} fontSize="11" fill="#475569">{item.label}</text>
                </g>
              ))}
            </g>

            {/* 标题 */}
            <text x="450" y="25" fontSize="18" fill="#10b981" textAnchor="middle" fontWeight="bold">
              证据子概率 = Σ 所有类别的联合概率
            </text>
          </svg>

          {/* 说明 */}
          <div className="mt-4 bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="text-sm text-green-900">
              <strong>💡 证据子概率（图29）：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>
                  • <strong>公式：</strong>f<sub>X₁,X₂</sub>(x₁, x₂) = Σ<sub>k</sub> f<sub>X₁,X₂,Y</sub>(x₁, x₂, C<sub>k</sub>)
                </div>
                <div>
                  • <strong>含义：</strong>所有类别联合概率的总和
                </div>
                <div>
                  • <strong>归一化：</strong>证据因子使后验概率和为1
                </div>
                <div>
                  • <strong>分类时：</strong>证据对所有类别相同，可以忽略
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 理论说明 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>📐 贝叶斯定理完整推导：</strong></p>
          <div className="ml-4 space-y-1 text-xs">
            <div>1️⃣ <strong>后验概率：</strong>f<sub>Y|X</sub>(C<sub>k</sub> | x₁, x₂) = f<sub>X₁,X₂,Y</sub>(x₁, x₂, C<sub>k</sub>) / f<sub>X₁,X₂</sub>(x₁, x₂)</div>
            <div>2️⃣ <strong>联合概率：</strong>f<sub>X₁,X₂,Y</sub>(x₁, x₂, C<sub>k</sub>) = p(C<sub>k</sub>) × f(x₁|C<sub>k</sub>) × f(x₂|C<sub>k</sub>)</div>
            <div>3️⃣ <strong>证据因子：</strong>f<sub>X₁,X₂</sub>(x₁, x₂) = f(x₁, x₂, C₁) + f(x₁, x₂, C₂) + f(x₁, x₂, C₃)</div>
            <div>4️⃣ <strong>最大化：</strong>ŷ = arg max<sub>k</sub> f(x₁, x₂, C<sub>k</sub>) （忽略证据因子）</div>
          </div>
          <div className="mt-3 pt-3 border-t border-purple-200">
            <strong>关键洞察：</strong>图29直观展示了三个类别的联合概率如何"叠加"形成证据子概率密度。
          </div>
        </div>
      </div>
    </div>
  );
}
