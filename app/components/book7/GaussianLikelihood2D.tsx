'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function GaussianLikelihood2D() {
  const [selectedClass, setSelectedClass] = useState<1 | 2 | 3>(1);

  // 鸢尾花数据统计
  const classStats = {
    1: { 
      name: 'Setosa', 
      color: '#ef4444',
      mu1: 5.0, sigma1: 0.35,
      mu2: 3.4, sigma2: 0.38,
      data: [
        { x1: 5.1, x2: 3.5 }, { x1: 4.9, x2: 3.0 }, { x1: 4.7, x2: 3.2 },
        { x1: 4.6, x2: 3.1 }, { x1: 5.0, x2: 3.6 }, { x1: 5.4, x2: 3.9 },
        { x1: 4.6, x2: 3.4 }, { x1: 5.0, x2: 3.4 }, { x1: 4.4, x2: 2.9 },
        { x1: 4.9, x2: 3.1 }, { x1: 5.4, x2: 3.7 }, { x1: 4.8, x2: 3.4 }
      ]
    },
    2: { 
      name: 'Versicolor', 
      color: '#3b82f6',
      mu1: 5.9, sigma1: 0.52,
      mu2: 2.8, sigma2: 0.31,
      data: [
        { x1: 7.0, x2: 3.2 }, { x1: 6.4, x2: 3.2 }, { x1: 6.9, x2: 3.1 },
        { x1: 5.5, x2: 2.3 }, { x1: 6.5, x2: 2.8 }, { x1: 5.7, x2: 2.8 },
        { x1: 6.3, x2: 3.3 }, { x1: 4.9, x2: 2.4 }, { x1: 6.6, x2: 2.9 },
        { x1: 5.2, x2: 2.7 }, { x1: 5.9, x2: 3.0 }, { x1: 6.1, x2: 2.9 }
      ]
    },
    3: { 
      name: 'Virginica', 
      color: '#94a3b8',
      mu1: 6.6, sigma1: 0.64,
      mu2: 3.0, sigma2: 0.32,
      data: [
        { x1: 6.3, x2: 3.3 }, { x1: 5.8, x2: 2.7 }, { x1: 7.1, x2: 3.0 },
        { x1: 6.3, x2: 2.9 }, { x1: 6.5, x2: 3.0 }, { x1: 7.6, x2: 3.0 },
        { x1: 4.9, x2: 2.5 }, { x1: 7.3, x2: 2.9 }, { x1: 6.7, x2: 2.5 },
        { x1: 7.2, x2: 3.6 }, { x1: 6.5, x2: 3.2 }, { x1: 6.4, x2: 2.7 }
      ]
    }
  };

  const currentClass = classStats[selectedClass];

  // 生成高斯曲线
  const generateGaussianCurve = (mu: number, sigma: number, xMin: number, xMax: number) => {
    const points = [];
    for (let i = 0; i <= 100; i++) {
      const x = xMin + (xMax - xMin) * i / 100;
      const y = Math.exp(-Math.pow(x - mu, 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI));
      points.push({ x, y });
    }
    return points;
  };

  // 生成等高线椭圆
  const generateContours = () => {
    const contours = [];
    const levels = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2];
    
    for (const level of levels) {
      const rx = level * currentClass.sigma1 * 2;
      const ry = level * currentClass.sigma2 * 2;
      contours.push({ rx, ry, level });
    }
    return contours;
  };

  return (
    <div className="space-y-6">
      {/* 类别选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <label className="text-sm font-semibold text-slate-700 mb-2 block">
          选择类别
        </label>
        <div className="flex gap-2">
          {([1, 2, 3] as const).map(c => (
            <button
              key={c}
              onClick={() => setSelectedClass(c)}
              className={`flex-1 px-4 py-2 rounded text-sm font-medium transition-colors ${
                selectedClass === c
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              C{c} ({classStats[c].name})
            </button>
          ))}
        </div>
      </div>

      {/* 主可视化 */}
      <motion.div
        className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        key={selectedClass}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图 {21 + selectedClass}. 分类 C{selectedClass} 样本数据，假设条件独立，得到似然概率 f<sub>X₁,X₂|Y</sub>(x₁, x₂ | C{selectedClass})
        </h4>
        
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
          <svg width="800" height="800" viewBox="0 0 800 800" className="mx-auto">
            {/* 中心散点图和等高线 */}
            <g transform="translate(400, 400)">
              {/* 等高线椭圆 */}
              {generateContours().map((contour, idx) => (
                <ellipse
                  key={idx}
                  cx="0"
                  cy="0"
                  rx={contour.rx * 60}
                  ry={contour.ry * 60}
                  fill="none"
                  stroke={currentClass.color}
                  strokeWidth={idx === generateContours().length - 1 ? "2" : "1"}
                  opacity={0.3 + idx * 0.1}
                />
              ))}
              
              {/* 最内层填充 */}
              <ellipse
                cx="0"
                cy="0"
                rx={currentClass.sigma1 * 40}
                ry={currentClass.sigma2 * 40}
                fill={currentClass.color}
                opacity="0.3"
              />

              {/* 数据点 */}
              {currentClass.data.map((point, idx) => (
                <circle
                  key={idx}
                  cx={(point.x1 - currentClass.mu1) * 80}
                  cy={(currentClass.mu2 - point.x2) * 80}
                  r="3"
                  fill={currentClass.color}
                  opacity="0.8"
                />
              ))}

              {/* 坐标轴 */}
              <line x1="-300" y1="0" x2="300" y2="0" stroke="#64748b" strokeWidth="2" />
              <line x1="0" y1="-300" x2="0" y2="300" stroke="#64748b" strokeWidth="2" />
              
              {/* 箭头 */}
              <polygon points="300,0 290,5 290,-5" fill="#64748b" />
              <polygon points="0,-300 -5,-290 5,-290" fill="#64748b" />

              {/* 标注 */}
              <text x="320" y="5" fontSize="14" fill="#64748b" fontWeight="bold">x₁</text>
              <text x="5" y="-310" fontSize="14" fill="#64748b" fontWeight="bold">x₂</text>

              {/* 均值标记 */}
              <line x1="-10" y1="0" x2="10" y2="0" stroke={currentClass.color} strokeWidth="3" />
              <line x1="0" y1="-10" x2="0" y2="10" stroke={currentClass.color} strokeWidth="3" />
              <circle cx="0" cy="0" r="5" fill={currentClass.color} />

              {/* 公式标注 */}
              <text x="180" y="-250" fontSize="14" fill={currentClass.color} fontWeight="bold">
                f<tspan fontSize="10" dy="3">X₁,X₂|Y</tspan><tspan dy="-3">(x₁, x₂ | C{selectedClass})</tspan>
              </text>
            </g>

            {/* 顶部：x1的边际分布 */}
            <g transform="translate(400, 50)">
              <rect x="-300" y="-40" width="600" height="80" fill="white" fillOpacity="0.8" />
              
              {/* 高斯曲线 */}
              <path
                d={generateGaussianCurve(currentClass.mu1, currentClass.sigma1, currentClass.mu1 - 3*currentClass.sigma1, currentClass.mu1 + 3*currentClass.sigma1)
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(p.x - currentClass.mu1) * 80} ${-p.y * 200}`)
                  .join(' ')}
                fill={currentClass.color}
                fillOpacity="0.3"
                stroke={currentClass.color}
                strokeWidth="2"
              />
              
              {/* 面积=1标注 */}
              <text x="-250" y="-25" fontSize="12" fill={currentClass.color} fontWeight="bold">
                Area = 1
              </text>
              
              {/* 均值标注 */}
              <line x1="0" y1="5" x2="0" y2="-35" stroke={currentClass.color} strokeWidth="2" strokeDasharray="4,2" />
              <circle cx="0" cy="0" r="4" fill={currentClass.color} />
              <text x="10" y="-20" fontSize="11" fill={currentClass.color}>
                μ₁|C{selectedClass}
              </text>
              
              {/* 公式 */}
              <text x="0" y="35" fontSize="12" fill={currentClass.color} textAnchor="middle" fontWeight="bold">
                f<tspan fontSize="9" dy="2">X₁|Y</tspan><tspan dy="-2">(x₁ | C{selectedClass})</tspan>
              </text>
            </g>

            {/* 左侧：x2的边际分布 */}
            <g transform="translate(50, 400)">
              <rect x="-40" y="-300" width="80" height="600" fill="white" fillOpacity="0.8" />
              
              {/* 高斯曲线（旋转90度） */}
              <path
                d={generateGaussianCurve(currentClass.mu2, currentClass.sigma2, currentClass.mu2 - 3*currentClass.sigma2, currentClass.mu2 + 3*currentClass.sigma2)
                  .map((p, i) => `${i === 0 ? 'M' : 'L'} ${-p.y * 200} ${(currentClass.mu2 - p.x) * 80}`)
                  .join(' ')}
                fill={currentClass.color}
                fillOpacity="0.3"
                stroke={currentClass.color}
                strokeWidth="2"
              />
              
              {/* 面积=1标注 */}
              <text x="-30" y="-250" fontSize="12" fill={currentClass.color} fontWeight="bold" transform="rotate(-90, -30, -250)">
                Area = 1
              </text>
              
              {/* 均值标注 */}
              <line x1="-35" y1="0" x2="5" y2="0" stroke={currentClass.color} strokeWidth="2" strokeDasharray="4,2" />
              <circle cx="0" cy="0" r="4" fill={currentClass.color} />
              <text x="-25" y="-10" fontSize="11" fill={currentClass.color}>
                μ₂|C{selectedClass}
              </text>
              
              {/* 公式 */}
              <text x="-35" y="0" fontSize="12" fill={currentClass.color} textAnchor="middle" fontWeight="bold" transform="rotate(-90, -35, 0)">
                f<tspan fontSize="9" dy="2">X₂|Y</tspan><tspan dy="-2">(x₂ | C{selectedClass})</tspan>
              </text>
            </g>
          </svg>

          {/* 参数信息 */}
          <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="text-sm text-purple-900">
              <strong>💡 类别 C{selectedClass} ({currentClass.name}) 的参数：</strong>
              <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
                <div>
                  • <strong>x₁ 特征：</strong>μ<sub>1|C{selectedClass}</sub> = {currentClass.mu1.toFixed(2)}, σ<sub>1|C{selectedClass}</sub> = {currentClass.sigma1.toFixed(2)}
                </div>
                <div>
                  • <strong>x₂ 特征：</strong>μ<sub>2|C{selectedClass}</sub> = {currentClass.mu2.toFixed(2)}, σ<sub>2|C{selectedClass}</sub> = {currentClass.sigma2.toFixed(2)}
                </div>
                <div className="md:col-span-2">
                  • <strong>似然概率：</strong>f<sub>X₁,X₂|Y</sub>(x₁, x₂ | C{selectedClass}) = f<sub>X₁|Y</sub>(x₁|C{selectedClass}) × f<sub>X₂|Y</sub>(x₂|C{selectedClass})
                </div>
                <div className="md:col-span-2">
                  • <strong>正椭圆等高线：</strong>说明特征x₁和x₂在给定类别C{selectedClass}下条件独立
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 技术说明 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📊 高斯分布与条件独立（图22-24）：</strong></p>
          <div className="grid md:grid-cols-3 gap-3 mt-2">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-red-900 mb-1">图22: C₁</div>
              <div className="text-xs text-slate-700">正椭圆，μ₁={classStats[1].mu1}, μ₂={classStats[1].mu2}</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-blue-900 mb-1">图23: C₂</div>
              <div className="text-xs text-slate-700">正椭圆，μ₁={classStats[2].mu1}, μ₂={classStats[2].mu2}</div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-gray-900 mb-1">图24: C₃</div>
              <div className="text-xs text-slate-700">正椭圆，μ₁={classStats[3].mu1}, μ₂={classStats[3].mu2}</div>
            </div>
          </div>
          <p className="mt-2 text-xs">
            <strong>关键洞察：</strong>顶部和左侧显示x₁、x₂各自的边际分布（高斯曲线），中心的正椭圆等高线表明两个特征在给定类别下条件独立。
          </p>
        </div>
      </div>
    </div>
  );
}
