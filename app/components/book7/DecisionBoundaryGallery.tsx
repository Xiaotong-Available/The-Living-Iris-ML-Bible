'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DecisionBoundaryGallery() {
  const [selectedBoundary, setSelectedBoundary] = useState<number | null>(null);

  // 12种决策边界形态（对应图4）
  const boundaryTypes = [
    { id: 1, name: '直线边界（相等圆）', type: 'LDA', shape: 'line', angle: 45, offset: 0 },
    { id: 2, name: '直线边界（相等椭圆）', type: 'LDA', shape: 'line', angle: 60, offset: 0 },
    { id: 3, name: '直线边界（旋转椭圆）', type: 'LDA', shape: 'line', angle: 30, offset: 0 },
    { id: 4, name: '圆形边界', type: 'QDA', shape: 'circle', radius: 40 },
    { id: 5, name: '椭圆边界（竖直）', type: 'QDA', shape: 'ellipse', rotation: 0, rx: 30, ry: 50 },
    { id: 6, name: '椭圆边界（旋转）', type: 'QDA', shape: 'ellipse', rotation: 45, rx: 35, ry: 55 },
    { id: 7, name: '抛物线边界（开口右）', type: 'QDA', shape: 'parabola', direction: 'right' },
    { id: 8, name: '抛物线边界（开口上）', type: 'QDA', shape: 'parabola', direction: 'up' },
    { id: 9, name: '双曲线边界（横向）', type: 'QDA', shape: 'hyperbola', direction: 'horizontal' },
    { id: 10, name: '双曲线边界（竖向）', type: 'QDA', shape: 'hyperbola', direction: 'vertical' },
    { id: 11, name: '双曲线边界（旋转）', type: 'QDA', shape: 'hyperbola', direction: 'rotated' },
    { id: 12, name: '直线边界（水平垂直）', type: 'LDA', shape: 'line', angle: 0, offset: 0 }
  ];

  // 生成决策边界路径
  const generateBoundary = (config: any) => {
    const centerX = 50;
    const centerY = 50;
    
    switch (config.shape) {
      case 'line':
        const angle = (config.angle * Math.PI) / 180;
        const length = 70;
        const x1 = centerX - length * Math.cos(angle);
        const y1 = centerY - length * Math.sin(angle);
        const x2 = centerX + length * Math.cos(angle);
        const y2 = centerY + length * Math.sin(angle);
        return `M ${x1} ${y1} L ${x2} ${y2}`;
      
      case 'circle':
        return `M ${centerX - config.radius} ${centerY} A ${config.radius} ${config.radius} 0 1 1 ${centerX + config.radius} ${centerY} A ${config.radius} ${config.radius} 0 1 1 ${centerX - config.radius} ${centerY}`;
      
      case 'ellipse':
        const rot = config.rotation || 0;
        return `M ${centerX - config.rx} ${centerY} A ${config.rx} ${config.ry} ${rot} 1 1 ${centerX + config.rx} ${centerY} A ${config.rx} ${config.ry} ${rot} 1 1 ${centerX - config.rx} ${centerY}`;
      
      case 'parabola':
        if (config.direction === 'right') {
          return `M ${centerX - 30} ${centerY - 40} Q ${centerX + 20} ${centerY} ${centerX - 30} ${centerY + 40}`;
        } else {
          return `M ${centerX - 40} ${centerY + 30} Q ${centerX} ${centerY - 20} ${centerX + 40} ${centerY + 30}`;
        }
      
      case 'hyperbola':
        if (config.direction === 'horizontal') {
          return `M ${centerX - 50} ${centerY - 30} Q ${centerX - 20} ${centerY} ${centerX - 50} ${centerY + 30} M ${centerX + 50} ${centerY - 30} Q ${centerX + 20} ${centerY} ${centerX + 50} ${centerY + 30}`;
        } else if (config.direction === 'vertical') {
          return `M ${centerX - 30} ${centerY - 50} Q ${centerX} ${centerY - 20} ${centerX + 30} ${centerY - 50} M ${centerX - 30} ${centerY + 50} Q ${centerX} ${centerY + 20} ${centerX + 30} ${centerY + 50}`;
        } else {
          return `M ${centerX - 40} ${centerY - 40} Q ${centerX} ${centerY} ${centerX - 40} ${centerY + 40} M ${centerX + 40} ${centerY - 40} Q ${centerX} ${centerY} ${centerX + 40} ${centerY + 40}`;
        }
      
      default:
        return '';
    }
  };

  // 生成高斯等高线（简化）
  const generateContours = (centerX: number, centerY: number, color: string) => {
    return [20, 30, 40].map((r, idx) => (
      <circle
        key={idx}
        cx={centerX}
        cy={centerY}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity={0.4 - idx * 0.1}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* 画廊网格 */}
      <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
        <h4 className="text-xl font-bold text-slate-900 mb-4">
          图4：判别分析常见决策边界形态（12种）
        </h4>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {boundaryTypes.map((boundary) => (
            <motion.div
              key={boundary.id}
              className={`relative cursor-pointer rounded-lg border-2 transition-all ${
                selectedBoundary === boundary.id
                  ? 'border-indigo-600 shadow-lg scale-105'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow'
              }`}
              onClick={() => setSelectedBoundary(boundary.id)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="aspect-square p-2">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                  {/* 背景 */}
                  <rect width="100" height="100" fill="#f8fafc" />
                  
                  {/* C1等高线（左/下） */}
                  <g>
                    {generateContours(30, boundary.shape === 'parabola' && boundary.direction === 'up' ? 65 : 50, '#3b82f6')}
                    <circle cx={30} cy={boundary.shape === 'parabola' && boundary.direction === 'up' ? 65 : 50} r="3" fill="#3b82f6" />
                  </g>
                  
                  {/* C2等高线（右/上） */}
                  <g>
                    {generateContours(70, boundary.shape === 'parabola' && boundary.direction === 'up' ? 65 : 50, '#ef4444')}
                    <circle cx={70} cy={boundary.shape === 'parabola' && boundary.direction === 'up' ? 65 : 50} r="3" fill="#ef4444" />
                  </g>
                  
                  {/* 决策边界 */}
                  <path
                    d={generateBoundary(boundary)}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              
              {/* 标签 */}
              <div className="px-2 pb-2">
                <div className="text-xs font-semibold text-slate-700 text-center">
                  {boundary.id}. {boundary.name}
                </div>
                <div className={`text-xs text-center mt-1 font-bold ${
                  boundary.type === 'LDA' ? 'text-blue-600' : 'text-orange-600'
                }`}>
                  {boundary.type}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 详细说明 */}
      {selectedBoundary && (
        <motion.div
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-xl p-6 border-2 border-indigo-200">
            <h5 className="text-lg font-bold text-indigo-900 mb-4">
              详细说明：{boundaryTypes[selectedBoundary - 1].name}
            </h5>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* 放大视图 */}
              <div>
                <svg width="300" height="300" viewBox="0 0 100 100" className="border-2 border-slate-200 rounded-lg">
                  <rect width="100" height="100" fill="#f8fafc" />
                  
                  {/* 网格 */}
                  <g opacity="0.1">
                    {[20, 40, 60, 80].map(val => (
                      <g key={val}>
                        <line x1={val} y1="0" x2={val} y2="100" stroke="#64748b" strokeWidth="0.5" />
                        <line x1="0" y1={val} x2="100" y2={val} stroke="#64748b" strokeWidth="0.5" />
                      </g>
                    ))}
                  </g>
                  
                  {/* C1等高线 */}
                  <g>
                    {generateContours(30, 50, '#3b82f6')}
                    <circle cx="30" cy="50" r="4" fill="#3b82f6" />
                    <text x="30" y="65" fontSize="6" fill="#3b82f6" textAnchor="middle" fontWeight="bold">C₁</text>
                  </g>
                  
                  {/* C2等高线 */}
                  <g>
                    {generateContours(70, 50, '#ef4444')}
                    <circle cx="70" cy="50" r="4" fill="#ef4444" />
                    <text x="70" y="65" fontSize="6" fill="#ef4444" textAnchor="middle" fontWeight="bold">C₂</text>
                  </g>
                  
                  {/* 决策边界 */}
                  <path
                    d={generateBoundary(boundaryTypes[selectedBoundary - 1])}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                  />
                </svg>
              </div>

              {/* 特征说明 */}
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="font-semibold text-blue-900 mb-2">类型</div>
                  <div className="text-sm text-blue-800">
                    {boundaryTypes[selectedBoundary - 1].type === 'LDA' 
                      ? '线性判别分析（LDA）- Σ₁ = Σ₂' 
                      : '二次判别分析（QDA）- Σ₁ ≠ Σ₂'}
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                  <div className="font-semibold text-green-900 mb-2">决策边界形态</div>
                  <div className="text-sm text-green-800">
                    {boundaryTypes[selectedBoundary - 1].shape === 'line' && '直线'}
                    {boundaryTypes[selectedBoundary - 1].shape === 'circle' && '圆'}
                    {boundaryTypes[selectedBoundary - 1].shape === 'ellipse' && '椭圆'}
                    {boundaryTypes[selectedBoundary - 1].shape === 'parabola' && '抛物线'}
                    {boundaryTypes[selectedBoundary - 1].shape === 'hyperbola' && '双曲线'}
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="font-semibold text-purple-900 mb-2">数学形式</div>
                  <div className="text-sm text-purple-800">
                    {boundaryTypes[selectedBoundary - 1].type === 'LDA' 
                      ? 'wᵀx + b = 0（一次方程）' 
                      : 'xᵀAx + bᵀx + c = 0（二次方程）'}
                  </div>
                </div>

                <div className="bg-amber-50 rounded-lg p-3">
                  <div className="font-semibold text-amber-900 mb-2">应用场景</div>
                  <div className="text-sm text-amber-800">
                    {boundaryTypes[selectedBoundary - 1].type === 'LDA' 
                      ? '两类数据协方差相同，分布形状相似，适合简单线性分离' 
                      : '两类数据协方差不同，分布形状差异大，需要更复杂的边界'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 分类总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <div className="text-sm text-indigo-900 space-y-2">
          <p><strong>📊 决策边界形态分类：</strong></p>
          <div className="grid md:grid-cols-2 gap-3 mt-2 text-xs">
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-blue-900 mb-2">LDA（3种）</div>
              <div className="text-slate-700 space-y-1">
                <div>• 直线边界（相等圆/椭圆）</div>
                <div>• 直线边界（旋转椭圆）</div>
                <div>• 直线边界（水平/垂直）</div>
                <div className="mt-2 text-blue-700">
                  <strong>条件：</strong>Σ₁ = Σ₂
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="font-semibold text-orange-900 mb-2">QDA（9种）</div>
              <div className="text-slate-700 space-y-1">
                <div>• 圆形边界（1种）</div>
                <div>• 椭圆边界（2种：竖直/旋转）</div>
                <div>• 抛物线边界（2种：开口方向）</div>
                <div>• 双曲线边界（3种：横/竖/旋转）</div>
                <div className="mt-2 text-orange-700">
                  <strong>条件：</strong>Σ₁ ≠ Σ₂
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-indigo-200 text-xs">
            <strong>关键洞察：</strong>决策边界形态完全由协方差矩阵Σ₁和Σ₂的关系决定。LDA的直线边界是QDA二次曲线的特殊退化情况。
          </div>
        </div>
      </div>
    </div>
  );
}
