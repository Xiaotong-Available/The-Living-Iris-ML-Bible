'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SixTypesGDA() {
  const [selectedType, setSelectedType] = useState<number>(1);
  const [showBoundary, setShowBoundary] = useState(true);

  // 六类GDA定义
  const gdaTypes = [
    {
      id: 1,
      name: '第一类（I）',
      sigma: 'Σ₁ = Σ₂ = σ²I',
      shape: '正圆，形状相同',
      boundary: '直线',
      color: '#3b82f6',
      Sigma1: [[1, 0], [0, 1]],
      Sigma2: [[1, 0], [0, 1]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    },
    {
      id: 2,
      name: '第二类（II）',
      sigma: 'Σ₁ = Σ₂, 对角阵',
      shape: '正椭圆，形状相同',
      boundary: '直线',
      color: '#8b5cf6',
      Sigma1: [[1, 0], [0, 2]],
      Sigma2: [[1, 0], [0, 2]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    },
    {
      id: 3,
      name: '第三类（III）',
      sigma: 'Σ₁ = Σ₂, 非对角阵',
      shape: '任意椭圆，形状相同',
      boundary: '直线',
      color: '#06b6d4',
      Sigma1: [[1.5, 0.8], [0.8, 1.5]],
      Sigma2: [[1.5, 0.8], [0.8, 1.5]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    },
    {
      id: 4,
      name: '第四类（IV）',
      sigma: 'Σ₁ ≠ Σ₂, 类内σ相同',
      shape: '正圆，大小不同',
      boundary: '二次曲线',
      color: '#f59e0b',
      Sigma1: [[0.8, 0], [0, 0.8]],
      Sigma2: [[1.5, 0], [0, 1.5]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    },
    {
      id: 5,
      name: '第五类（V）',
      sigma: 'Σ₁ ≠ Σ₂, 对角阵(GNB)',
      shape: '正椭圆，大小不同',
      boundary: '二次曲线',
      color: '#10b981',
      Sigma1: [[0.8, 0], [0, 1.2]],
      Sigma2: [[1.5, 0], [0, 2.5]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    },
    {
      id: 6,
      name: '第六类（VI）',
      sigma: 'Σ₁ ≠ Σ₂, 无限制',
      shape: '任意椭圆，大小不同',
      boundary: '圆锥曲线',
      color: '#ef4444',
      Sigma1: [[1.2, 0.5], [0.5, 1.8]],
      Sigma2: [[2.0, -0.8], [-0.8, 1.2]],
      mu1: [-1.5, 0],
      mu2: [1.5, 0]
    }
  ];

  const currentType = gdaTypes[selectedType - 1];

  // 生成椭圆等高线（简化版）
  const generateEllipse = (mu: number[], Sigma: number[][], scale: number) => {
    const points = [];
    const steps = 60;
    
    // 计算特征值和特征向量（简化）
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
      const x = scale * Math.sqrt(lambda1) * Math.cos(t);
      const y = scale * Math.sqrt(lambda2) * Math.sin(t);
      
      // 旋转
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
    const scale = 60;
    const centerX = 200;
    const centerY = 200;
    return {
      x: centerX + x * scale,
      y: centerY - y * scale
    };
  };

  // 生成决策边界
  const generateBoundary = () => {
    const type = currentType.id;
    const points = [];
    
    if (type <= 3) {
      // LDA - 直线
      for (let x = -4; x <= 4; x += 0.1) {
        points.push({ x, y: 0 });
      }
    } else {
      // QDA - 二次曲线
      for (let x = -4; x <= 4; x += 0.1) {
        const y = 0.3 * (x * x - 1);
        points.push({ x, y });
      }
    }
    
    return points;
  };

  return (
    <div className="space-y-6">
      {/* 类型选择器 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          选择GDA类型
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {gdaTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                selectedType === type.id
                  ? 'bg-indigo-600 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <div className="font-bold">{type.name}</div>
              <div className="text-xs mt-1 opacity-80">{type.boundary}</div>
            </button>
          ))}
        </div>
        
        <div className="mt-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showBoundary}
              onChange={(e) => setShowBoundary(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-slate-700">显示决策边界</span>
          </label>
        </div>
      </div>

      {/* 主可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={selectedType}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          {currentType.name}：{currentType.shape}
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <svg width="400" height="400" viewBox="0 0 400 400" className="mx-auto">
            {/* 网格背景 */}
            <g opacity="0.1">
              {[-3, -2, -1, 0, 1, 2, 3].map(val => (
                <g key={`grid-${val}`}>
                  <line
                    {...toSVG(val, -3)}
                    {...toSVG(val, 3)}
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                  <line
                    {...toSVG(-3, val)}
                    {...toSVG(3, val)}
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                </g>
              ))}
            </g>

            {/* C1椭圆 - 多层等高线 */}
            {[1.5, 2.0, 2.5].map((scale, idx) => {
              const ellipse1 = generateEllipse(currentType.mu1, currentType.Sigma1, scale);
              return (
                <path
                  key={`c1-${idx}`}
                  d={ellipse1.map((p, i) => {
                    const svg = toSVG(p.x, p.y);
                    return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                  }).join(' ') + ' Z'}
                  fill={idx === 0 ? currentType.color : 'none'}
                  fillOpacity={idx === 0 ? 0.2 : 0}
                  stroke={currentType.color}
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={1 - idx * 0.2}
                />
              );
            })}

            {/* C2椭圆 - 多层等高线 */}
            {[1.5, 2.0, 2.5].map((scale, idx) => {
              const ellipse2 = generateEllipse(currentType.mu2, currentType.Sigma2, scale);
              return (
                <path
                  key={`c2-${idx}`}
                  d={ellipse2.map((p, i) => {
                    const svg = toSVG(p.x, p.y);
                    return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                  }).join(' ') + ' Z'}
                  fill={idx === 0 ? '#8b5cf6' : 'none'}
                  fillOpacity={idx === 0 ? 0.2 : 0}
                  stroke="#8b5cf6"
                  strokeWidth={idx === 0 ? 2 : 1}
                  opacity={1 - idx * 0.2}
                />
              );
            })}

            {/* 决策边界 */}
            {showBoundary && (
              <path
                d={generateBoundary().map((p, i) => {
                  const svg = toSVG(p.x, p.y);
                  return `${i === 0 ? 'M' : 'L'} ${svg.x} ${svg.y}`;
                }).join(' ')}
                fill="none"
                stroke="#1e40af"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
            )}

            {/* 质心标记 */}
            <circle
              {...toSVG(currentType.mu1[0], currentType.mu1[1])}
              r="5"
              fill={currentType.color}
            />
            <circle
              {...toSVG(currentType.mu2[0], currentType.mu2[1])}
              r="5"
              fill="#8b5cf6"
            />

            {/* 坐标轴 */}
            <line x1="50" y1="200" x2="350" y2="200" stroke="#64748b" strokeWidth="2" />
            <line x1="200" y1="50" x2="200" y2="350" stroke="#64748b" strokeWidth="2" />
            
            <text x="360" y="205" fontSize="12" fill="#64748b">x₁</text>
            <text x="205" y="45" fontSize="12" fill="#64748b">x₂</text>

            {/* 标签 */}
            <text {...toSVG(currentType.mu1[0] - 0.3, currentType.mu1[1] + 0.5)} fontSize="12" fill={currentType.color} fontWeight="bold">
              μ₁, Σ₁
            </text>
            <text {...toSVG(currentType.mu2[0] + 0.3, currentType.mu2[1] + 0.5)} fontSize="12" fill="#8b5cf6" fontWeight="bold">
              μ₂, Σ₂
            </text>
          </svg>

          {/* 说明 */}
          <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-sm text-purple-900">
              <strong>💡 {currentType.name}特点：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>• <strong>协方差矩阵：</strong>{currentType.sigma}</div>
                <div>• <strong>等高线形状：</strong>{currentType.shape}</div>
                <div>• <strong>决策边界：</strong>{currentType.boundary}</div>
                <div>• <strong>类别：</strong>{currentType.id <= 3 ? 'LDA（线性判别分析）' : 'QDA（二次判别分析）'}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 对比说明 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📊 六类GDA关键区别：</strong></p>
          <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-blue-900 mb-1">LDA（I-III）</div>
              <div className="text-slate-700">
                • Σ₁ = Σ₂：协方差矩阵相同<br/>
                • 决策边界：直线<br/>
                • 椭圆形状：完全相同
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-1">QDA（IV-VI）</div>
              <div className="text-slate-700">
                • Σ₁ ≠ Σ₂：协方差矩阵不同<br/>
                • 决策边界：二次曲线<br/>
                • 椭圆形状：大小或方向不同
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
