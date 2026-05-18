'use client';
import React from 'react';

export default function MembershipScoreDemo() {
  const scenarios = [
    { posteriorC1: 0.7, label: '(a) 70% 属于 C₁' },
    { posteriorC1: 0.5, label: '(b) 决策边界' },
    { posteriorC1: 0.3, label: '(c) 30% 属于 C₁' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h5 className="text-lg font-bold text-slate-800 mb-4">成员值示意图</h5>
        
        <div className="grid md:grid-cols-3 gap-6">
          {scenarios.map((scenario, idx) => {
            const posteriorC2 = 1 - scenario.posteriorC1;
            const predicted = scenario.posteriorC1 > 0.5 ? 'C₁' : scenario.posteriorC1 < 0.5 ? 'C₂' : '边界';
            
            return (
              <div key={idx} className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg p-4 border-2 border-slate-300">
                <div className="text-center mb-3">
                  <div className="text-sm font-semibold text-slate-700">{scenario.label}</div>
                </div>

                <svg width="200" height="150" viewBox="0 0 200 150">
                  {/* C1区域 */}
                  <rect
                    x="10"
                    y="20"
                    width={180 * scenario.posteriorC1}
                    height="60"
                    fill="#ef4444"
                    opacity="0.6"
                  />
                  <text
                    x={10 + 90 * scenario.posteriorC1}
                    y="55"
                    fontSize="16"
                    fill="white"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    C₁
                  </text>

                  {/* C2区域 */}
                  <rect
                    x={10 + 180 * scenario.posteriorC1}
                    y="20"
                    width={180 * posteriorC2}
                    height="60"
                    fill="#3b82f6"
                    opacity="0.6"
                  />
                  <text
                    x={10 + 180 * scenario.posteriorC1 + 90 * posteriorC2}
                    y="55"
                    fontSize="16"
                    fill="white"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    C₂
                  </text>

                  {/* 分界线 */}
                  <line
                    x1={10 + 180 * scenario.posteriorC1}
                    y1="20"
                    x2={10 + 180 * scenario.posteriorC1}
                    y2="80"
                    stroke="#64748b"
                    strokeWidth="2"
                  />

                  {/* 百分比标注 */}
                  <text x="100" y="100" fontSize="12" fill="#ef4444" textAnchor="middle">
                    f(C₁|x) = {scenario.posteriorC1.toFixed(1)} ({(scenario.posteriorC1 * 100).toFixed(0)}%)
                  </text>
                  <text x="100" y="115" fontSize="12" fill="#3b82f6" textAnchor="middle">
                    f(C₂|x) = {posteriorC2.toFixed(1)} ({(posteriorC2 * 100).toFixed(0)}%)
                  </text>

                  {/* 预测结果 */}
                  <text x="100" y="135" fontSize="13" fill="#10b981" textAnchor="middle" fontWeight="bold">
                    预测: {predicted}
                  </text>
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {/* 说明 */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="text-sm text-blue-900 space-y-2">
          <p><strong>成员值（Membership Score）含义：</strong></p>
          <div className="ml-4 space-y-1">
            <div>• 后验概率f<sub>Y|χ</sub>(C<sub>k</sub> | x)取值在[0, 1]之间</div>
            <div>• 表示样本x属于类别C<sub>k</sub>的可能性或"成员资格"</div>
            <div>• <strong>(a) f(C₁|x) = 0.7:</strong> 70%属于C₁ → 预测C₁</div>
            <div>• <strong>(b) f(C₁|x) = 0.5:</strong> 骑墙派 → 决策边界上</div>
            <div>• <strong>(c) f(C₁|x) = 0.3:</strong> 30%属于C₁ → 预测C₂</div>
          </div>
          <p className="mt-2">
            <strong>二分类性质：</strong>f(C₁|x) + f(C₂|x) = 1
          </p>
        </div>
      </div>
    </div>
  );
}
