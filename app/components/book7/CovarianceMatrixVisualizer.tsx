'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CovarianceMatrixVisualizer() {
  const [selectedType, setSelectedType] = useState<number>(1);

  // 六类协方差矩阵定义
  const covarianceTypes = [
    {
      id: 1,
      name: 'I',
      description: 'Σ₁ = Σ₂ = σ²I',
      Sigma1: [[1, 0], [0, 1]],
      Sigma2: [[1, 0], [0, 1]],
      condition: 'Σ₁ = Σ₂',
      color: '#3b82f6'
    },
    {
      id: 2,
      name: 'II',
      description: 'Σ₁ = Σ₂, 对角阵',
      Sigma1: [[1, 0], [0, 2]],
      Sigma2: [[1, 0], [0, 2]],
      condition: 'Σ₁ = Σ₂',
      color: '#8b5cf6'
    },
    {
      id: 3,
      name: 'III',
      description: 'Σ₁ = Σ₂, 非对角',
      Sigma1: [[1.5, 0.8], [0.8, 1.5]],
      Sigma2: [[1.5, 0.8], [0.8, 1.5]],
      condition: 'Σ₁ = Σ₂',
      color: '#06b6d4'
    },
    {
      id: 4,
      name: 'IV',
      description: 'Σ₁ ≠ Σ₂, 对角',
      Sigma1: [[0.8, 0], [0, 0.8]],
      Sigma2: [[1.5, 0], [0, 1.5]],
      condition: 'Σ₁ ≠ Σ₂',
      color: '#f59e0b'
    },
    {
      id: 5,
      name: 'V (GNB)',
      description: 'Σ₁ ≠ Σ₂, 对角',
      Sigma1: [[0.8, 0], [0, 1.2]],
      Sigma2: [[1.5, 0], [0, 2.5]],
      condition: 'Σ₁ ≠ Σ₂',
      color: '#10b981'
    },
    {
      id: 6,
      name: 'VI',
      description: 'Σ₁ ≠ Σ₂, 无限制',
      Sigma1: [[1.2, 0.5], [0.5, 1.8]],
      Sigma2: [[2.0, -0.8], [-0.8, 1.2]],
      condition: 'Σ₁ ≠ Σ₂',
      color: '#ef4444'
    }
  ];

  const currentType = covarianceTypes[selectedType - 1];

  // 渲染协方差矩阵热图
  const renderMatrixHeatmap = (Sigma: number[][], title: string, offsetX: number) => {
    const cellSize = 40;
    const max = Math.max(...Sigma.flat().map(Math.abs));
    
    return (
      <g transform={`translate(${offsetX}, 0)`}>
        {/* 标题 */}
        <text x="40" y="-10" fontSize="14" fill="#64748b" fontWeight="bold" textAnchor="middle">
          {title}
        </text>
        
        {/* 矩阵框 */}
        <rect x="0" y="0" width="80" height="80" fill="white" stroke="#cbd5e1" strokeWidth="2" rx="4" />
        
        {/* 单元格 */}
        {Sigma.map((row, i) => 
          row.map((val, j) => {
            const intensity = Math.abs(val) / max;
            const color = val >= 0 
              ? `rgba(59, 130, 246, ${intensity})` 
              : `rgba(239, 68, 68, ${intensity})`;
            
            return (
              <g key={`${i}-${j}`}>
                <rect
                  x={j * cellSize}
                  y={i * cellSize}
                  width={cellSize}
                  height={cellSize}
                  fill={color}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={j * cellSize + cellSize / 2}
                  y={i * cellSize + cellSize / 2 + 5}
                  fontSize="12"
                  fill={intensity > 0.5 ? 'white' : '#1e293b'}
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })
        )}
        
        {/* 矩阵标签 */}
        <text x="-15" y="20" fontSize="11" fill="#64748b">[</text>
        <text x="-15" y="60" fontSize="11" fill="#64748b">[</text>
        <text x="95" y="20" fontSize="11" fill="#64748b">]</text>
        <text x="95" y="60" fontSize="11" fill="#64748b">]</text>
      </g>
    );
  };

  // 生成椭圆等高线
  const generateEllipse = (Sigma: number[][], mu: number[], scale: number) => {
    const points = [];
    const steps = 60;
    
    const a = Sigma[0][0];
    const b = Sigma[0][1];
    const d = Sigma[1][1];
    
    const trace = a + d;
    const det = a * d - b * b;
    const lambda1 = (trace + Math.sqrt(trace * trace - 4 * det)) / 2;
    const lambda2 = (trace - Math.sqrt(trace * trace - 4 * det)) / 2;
    
    const angle = Math.abs(b) < 0.001 ? 0 : Math.atan2(lambda1 - a, b);
    
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 2 * Math.PI;
      const x = scale * Math.sqrt(Math.max(0, lambda1)) * Math.cos(t);
      const y = scale * Math.sqrt(Math.max(0, lambda2)) * Math.sin(t);
      
      const xRot = x * Math.cos(angle) - y * Math.sin(angle);
      const yRot = x * Math.sin(angle) + y * Math.cos(angle);
      
      points.push({
        x: mu[0] + xRot,
        y: mu[1] + yRot
      });
    }
    
    return points;
  };

  // 坐标转换
  const toSVG = (x: number, y: number) => {
    const scale = 50;
    const centerX = 100;
    const centerY = 100;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale
    };
  };

  return (
    <div className="space-y-6">
      {/* 类型选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          选择GDA类型
        </label>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {covarianceTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-3 py-2 rounded text-sm font-bold transition-all ${
                selectedType === type.id
                  ? 'bg-indigo-600 text-white scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>
      </div>

      {/* 主可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={selectedType}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          类型 {currentType.name}：协方差矩阵与椭圆等高线对应关系
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
          <div className="grid md:grid-cols-2 gap-8">
            {/* 左侧：协方差矩阵热图 */}
            <div>
              <h5 className="text-lg font-bold text-indigo-900 mb-4">协方差矩阵热图</h5>
              <svg width="400" height="200" viewBox="0 0 400 200">
                {/* Σ₁ */}
                {renderMatrixHeatmap(currentType.Sigma1, 'Σ₁', 50)}
                
                {/* Σ₂ */}
                {renderMatrixHeatmap(currentType.Sigma2, 'Σ₂', 250)}
                
                {/* 等号或不等号 */}
                <text
                  x="200"
                  y="50"
                  fontSize="24"
                  fill={currentType.condition === 'Σ₁ = Σ₂' ? '#10b981' : '#f59e0b'}
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {currentType.condition === 'Σ₁ = Σ₂' ? '=' : '≠'}
                </text>
                
                {/* 说明 */}
                <text x="200" y="120" fontSize="12" fill="#64748b" textAnchor="middle">
                  对角线元素：方差 (σ₁², σ₂²)
                </text>
                <text x="200" y="140" fontSize="12" fill="#64748b" textAnchor="middle">
                  非对角元素：协方差 (ρσ₁σ₂)
                </text>
                <text x="200" y="160" fontSize="11" fill="#64748b" textAnchor="middle">
                  蓝色：正值 | 红色：负值 | 颜色深浅：绝对值大小
                </text>
              </svg>

              {/* 矩阵解释 */}
              <div className="mt-4 bg-indigo-50 rounded-lg p-3 text-sm">
                <div className="font-semibold text-indigo-900 mb-2">协方差矩阵结构：</div>
                <div className="text-indigo-800 space-y-1 text-xs">
                  <div>• <strong>对角元素：</strong>Σ₁₁ = σ₁², Σ₂₂ = σ₂²（特征方差）</div>
                  <div>• <strong>非对角元素：</strong>Σ₁₂ = Σ₂₁ = ρσ₁σ₂（协方差）</div>
                  <div>• <strong>对角阵：</strong>非对角元素为0（特征独立）</div>
                  <div>• <strong>单位阵倍数：</strong>σ₁ = σ₂且ρ = 0</div>
                </div>
              </div>
            </div>

            {/* 右侧：椭圆等高线 */}
            <div>
              <h5 className="text-lg font-bold text-indigo-900 mb-4">椭圆等高线</h5>
              <svg width="400" height="400" viewBox="0 0 200 200">
                {/* 背景网格 */}
                <g opacity="0.1">
                  {[-2, -1, 0, 1, 2].map(val => (
                    <g key={`grid-${val}`}>
                      <line {...toSVG(val, -2)} {...toSVG(val, 2)} stroke="#64748b" strokeWidth="1" />
                      <line {...toSVG(-2, val)} {...toSVG(2, val)} stroke="#64748b" strokeWidth="1" />
                    </g>
                  ))}
                </g>

                {/* C1椭圆 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateEllipse(currentType.Sigma1, [-0.8, 0], scale);
                  return (
                    <path
                      key={`c1-${idx}`}
                      d={ellipse.map((p, i) => {
                        const svg = toSVG(p.x, p.y);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#3b82f6' : 'none'}
                      fillOpacity={idx === 0 ? 0.2 : 0}
                      stroke="#3b82f6"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* C2椭圆 */}
                {[1.0, 1.5, 2.0].map((scale, idx) => {
                  const ellipse = generateEllipse(currentType.Sigma2, [0.8, 0], scale);
                  return (
                    <path
                      key={`c2-${idx}`}
                      d={ellipse.map((p, i) => {
                        const svg = toSVG(p.x, p.y);
                        return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                      }).join(' ') + ' Z'}
                      fill={idx === 0 ? '#ef4444' : 'none'}
                      fillOpacity={idx === 0 ? 0.2 : 0}
                      stroke="#ef4444"
                      strokeWidth={idx === 0 ? 2 : 1}
                      opacity={0.8 - idx * 0.2}
                    />
                  );
                })}

                {/* 质心 */}
                <circle {...toSVG(-0.8, 0)} r="4" fill="#3b82f6" />
                <circle {...toSVG(0.8, 0)} r="4" fill="#ef4444" />

                {/* 坐标轴 */}
                <line x1="10" y1="100" x2="190" y2="100" stroke="#64748b" strokeWidth="2" />
                <line x1="100" y1="10" x2="100" y2="190" stroke="#64748b" strokeWidth="2" />
                
                <text x="185" y="95" fontSize="10" fill="#64748b">x₁</text>
                <text x="105" y="15" fontSize="10" fill="#64748b">x₂</text>
              </svg>

              {/* 椭圆解释 */}
              <div className="mt-4 bg-purple-50 rounded-lg p-3 text-sm">
                <div className="font-semibold text-purple-900 mb-2">椭圆形状规律：</div>
                <div className="text-purple-800 space-y-1 text-xs">
                  <div>• <strong>正圆：</strong>σ₁ = σ₂且ρ = 0（对角阵，方差相等）</div>
                  <div>• <strong>正椭圆：</strong>σ₁ ≠ σ₂且ρ = 0（对角阵）</div>
                  <div>• <strong>旋转椭圆：</strong>ρ ≠ 0（非对角阵，特征相关）</div>
                  <div>• <strong>长轴方向：</strong>由特征向量决定</div>
                </div>
              </div>
            </div>
          </div>

          {/* 底部说明 */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border-l-4 border-blue-500">
            <div className="text-sm text-blue-900">
              <strong>💡 类型 {currentType.name} 特点：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>
                  • <strong>描述：</strong>{currentType.description}
                </div>
                <div>
                  • <strong>条件：</strong>{currentType.condition}
                </div>
                <div>
                  • <strong>决策边界：</strong>{currentType.id <= 3 ? '直线（LDA）' : '二次曲线（QDA）'}
                </div>
                <div>
                  • <strong>对角化：</strong>{currentType.Sigma1[0][1] === 0 ? '对角阵（特征独立）' : '非对角阵（特征相关）'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 理论总结 */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
        <div className="text-sm text-green-900 space-y-2">
          <p><strong>📊 协方差矩阵→椭圆形状映射：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">矩阵对角化</div>
              <div className="text-slate-700">
                非对角元素=0 → 正椭圆<br/>
                非对角元素≠0 → 旋转椭圆
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">特征值比例</div>
              <div className="text-slate-700">
                λ₁/λ₂ → 椭圆长短轴比<br/>
                λ₁ = λ₂ → 正圆
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-green-900 mb-1">特征向量方向</div>
              <div className="text-slate-700">
                特征向量 → 椭圆主轴方向<br/>
                旋转角度 = arctan(...)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
