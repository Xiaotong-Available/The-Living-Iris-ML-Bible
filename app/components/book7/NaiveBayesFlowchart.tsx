'use client';
import React from 'react';

export default function NaiveBayesFlowchart() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          朴素贝叶斯分类流程（鸢尾花三分类）
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <svg width="700" height="600" viewBox="0 0 700 600">
            {/* 训练数据 */}
            <g transform="translate(50, 30)">
              <rect width="180" height="120" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="8" />
              <text x="90" y="25" fontSize="14" fill="#1e40af" textAnchor="middle" fontWeight="bold">训练数据</text>
              
              {/* 三类数据点示意 */}
              <g transform="translate(30, 45)">
                <circle cx="20" cy="0" r="4" fill="#ef4444" />
                <circle cx="30" cy="5" r="4" fill="#ef4444" />
                <circle cx="25" cy="-5" r="4" fill="#ef4444" />
                <text x="50" y="5" fontSize="11" fill="#ef4444">C₁ (Setosa)</text>
              </g>
              <g transform="translate(30, 70)">
                <circle cx="20" cy="0" r="4" fill="#3b82f6" />
                <circle cx="30" cy="5" r="4" fill="#3b82f6" />
                <circle cx="25" cy="-5" r="4" fill="#3b82f6" />
                <text x="50" y="5" fontSize="11" fill="#3b82f6">C₂ (Versicolor)</text>
              </g>
              <g transform="translate(30, 95)">
                <circle cx="20" cy="0" r="4" fill="#94a3b8" />
                <circle cx="30" cy="5" r="4" fill="#94a3b8" />
                <circle cx="25" cy="-5" r="4" fill="#94a3b8" />
                <text x="50" y="5" fontSize="11" fill="#94a3b8">C₃ (Virginica)</text>
              </g>
            </g>

            {/* 箭头 → 先验 */}
            <path d="M 140 150 L 140 200" stroke="#64748b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

            {/* 先验概率 */}
            <g transform="translate(50, 210)">
              <rect width="180" height="80" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="8" />
              <text x="90" y="25" fontSize="14" fill="#92400e" textAnchor="middle" fontWeight="bold">先验概率</text>
              <text x="90" y="45" fontSize="11" fill="#92400e" textAnchor="middle">p(C₁) = p(C₂) = p(C₃)</text>
              <text x="90" y="65" fontSize="11" fill="#92400e" textAnchor="middle">= 1/3</text>
            </g>

            {/* 箭头 → 似然 */}
            <path d="M 230 90 L 350 90 L 350 200" stroke="#64748b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

            {/* 似然概率（条件边际分布） */}
            <g transform="translate(260, 210)">
              <rect width="240" height="150" fill="#f3e8ff" stroke="#a855f7" strokeWidth="2" rx="8" />
              <text x="120" y="25" fontSize="14" fill="#6b21a8" textAnchor="middle" fontWeight="bold">似然概率（条件独立）</text>
              
              <text x="120" y="50" fontSize="11" fill="#6b21a8" textAnchor="middle">f(x₁, x₂ | C₁) = f(x₁|C₁) × f(x₂|C₁)</text>
              <text x="120" y="70" fontSize="11" fill="#6b21a8" textAnchor="middle">f(x₁, x₂ | C₂) = f(x₁|C₂) × f(x₂|C₂)</text>
              <text x="120" y="90" fontSize="11" fill="#6b21a8" textAnchor="middle">f(x₁, x₂ | C₃) = f(x₁|C₃) × f(x₂|C₃)</text>
              
              {/* 边际分布示意 */}
              <g transform="translate(30, 105)">
                <path d="M 0 0 Q 15 -10 30 0" fill="none" stroke="#a855f7" strokeWidth="1.5" />
                <text x="40" y="3" fontSize="9" fill="#6b21a8">f(x₁|Cₖ)</text>
              </g>
              <g transform="translate(120, 105)">
                <path d="M 0 0 Q 15 -10 30 0" fill="none" stroke="#a855f7" strokeWidth="1.5" />
                <text x="40" y="3" fontSize="9" fill="#6b21a8">f(x₂|Cₖ)</text>
              </g>
            </g>

            {/* 箭头 → 联合概率 */}
            <path d="M 140 290 L 140 380" stroke="#64748b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
            <path d="M 380 360 L 380 380 L 230 380" stroke="#64748b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

            {/* 联合概率 */}
            <g transform="translate(50, 390)">
              <rect width="180" height="120" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="8" />
              <text x="90" y="25" fontSize="14" fill="#065f46" textAnchor="middle" fontWeight="bold">联合概率</text>
              <text x="90" y="45" fontSize="10" fill="#065f46" textAnchor="middle">= 先验 × 似然</text>
              
              <text x="90" y="68" fontSize="10" fill="#065f46" textAnchor="middle">f(C₁, x) = p(C₁)·f(x|C₁)</text>
              <text x="90" y="88" fontSize="10" fill="#065f46" textAnchor="middle">f(C₂, x) = p(C₂)·f(x|C₂)</text>
              <text x="90" y="108" fontSize="10" fill="#065f46" textAnchor="middle">f(C₃, x) = p(C₃)·f(x|C₃)</text>
            </g>

            {/* 箭头 → 决策 */}
            <path d="M 230 450 L 380 450" stroke="#64748b" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />

            {/* 分类决策 */}
            <g transform="translate(390, 410)">
              <rect width="260" height="90" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" rx="8" />
              <text x="130" y="25" fontSize="14" fill="#991b1b" textAnchor="middle" fontWeight="bold">最大化后验概率 (MAP)</text>
              <text x="130" y="50" fontSize="12" fill="#991b1b" textAnchor="middle">ŷ = arg max f(Cₖ | x)</text>
              <text x="130" y="70" fontSize="11" fill="#991b1b" textAnchor="middle">∝ arg max f(Cₖ, x)</text>
            </g>

            {/* 箭头定义 */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" fill="#64748b" />
              </marker>
            </defs>

            {/* 标注 */}
            <g transform="translate(520, 30)">
              <rect width="160" height="140" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="5" />
              <text x="80" y="20" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold">流程关键步骤</text>
              <text x="10" y="45" fontSize="10" fill="#64748b">1. 计算先验概率</text>
              <text x="10" y="65" fontSize="10" fill="#64748b">2. 估计似然概率</text>
              <text x="20" y="82" fontSize="9" fill="#a855f7">（假设条件独立）</text>
              <text x="10" y="100" fontSize="10" fill="#64748b">3. 计算联合概率</text>
              <text x="10" y="120" fontSize="10" fill="#64748b">4. 比较并分类</text>
            </g>
          </svg>
        </div>
      </div>

      {/* 公式总结 */}
      <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
        <div className="text-sm text-purple-900 space-y-2">
          <p><strong>朴素贝叶斯分类公式链：</strong></p>
          <div className="space-y-1 ml-4">
            <div>• <strong>先验：</strong>p<sub>Y</sub>(C<sub>k</sub>) = count(C<sub>k</sub>) / count(Ω)</div>
            <div>• <strong>似然：</strong>f<sub>χ|Y</sub>(x | C<sub>k</sub>) = ∏<sub>j=1</sub><sup>D</sup> f<sub>X<sub>j</sub>|Y</sub>(x<sub>j</sub> | C<sub>k</sub>)  <span className="text-purple-600">[条件独立]</span></div>
            <div>• <strong>联合：</strong>f<sub>Y,χ</sub>(C<sub>k</sub>, x) = p<sub>Y</sub>(C<sub>k</sub>) · f<sub>χ|Y</sub>(x | C<sub>k</sub>)</div>
            <div>• <strong>决策：</strong>ŷ = arg max<sub>C<sub>k</sub></sub> f<sub>Y,χ</sub>(C<sub>k</sub>, x)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
