'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegularizationOverview() {
  const [regularizationType, setRegularizationType] = useState<'OLS' | 'L2' | 'L1' | 'ElasticNet'>('L2');
  const [alpha, setAlpha] = useState(0.8);
  const [viewAngle, setViewAngle] = useState(60);

  // 3D投影（简化版等距投影）
  const project3D = (x: number, y: number, z: number, angleX: number = viewAngle) => {
    const radX = (angleX * Math.PI) / 180;
    const radZ = (30 * Math.PI) / 180;
    
    const y1 = y * Math.cos(radX) - z * Math.sin(radX);
    const z1 = y * Math.sin(radX) + z * Math.cos(radX);
    
    const x2 = x * Math.cos(radZ) - y1 * Math.sin(radZ);
    const y2 = x * Math.sin(radZ) + y1 * Math.cos(radZ);
    
    return { x: x2, y: y2 };
  };

  // 生成3D网格曲面
  const generate3DMesh = (
    surfaceFunc: (b1: number, b2: number) => number,
    color: string,
    scale: number = 1,
    opacity: number = 0.6
  ) => {
    const meshLines: React.ReactElement[] = [];
    const range = 1.2;
    const step = 0.12;
    let pathIndex = 0;

    // 横向网格线
    for (let b2 = -range; b2 <= range; b2 += step) {
      const points: { x: number; y: number }[] = [];
      for (let b1 = -range; b1 <= range; b1 += step) {
        const z = surfaceFunc(b1, b2) * scale;
        const projected = project3D(b1 * 120, b2 * 120, z * 60);
        points.push(projected);
      }
      const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      meshLines.push(
        <path
          key={`h-${pathIndex++}`}
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity={opacity}
        />
      );
    }

    // 纵向网格线
    for (let b1 = -range; b1 <= range; b1 += step) {
      const points: { x: number; y: number }[] = [];
      for (let b2 = -range; b2 <= range; b2 += step) {
        const z = surfaceFunc(b1, b2) * scale;
        const projected = project3D(b1 * 120, b2 * 120, z * 60);
        points.push(projected);
      }
      const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      meshLines.push(
        <path
          key={`v-${pathIndex++}`}
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity={opacity}
        />
      );
    }

    return meshLines;
  };

  // OLS损失曲面：椭圆抛物面
  const olsSurface = (b1: number, b2: number) => b1 * b1 + 2 * b2 * b2;

  // L2正则项：圆锥
  const l2Regularizer = (b1: number, b2: number) => b1 * b1 + b2 * b2;

  // L1正则项：金字塔（双锥）
  const l1Regularizer = (b1: number, b2: number) => Math.abs(b1) + Math.abs(b2);

  // 弹性网络正则项
  const elasticNetRegularizer = (b1: number, b2: number, rho: number = 0.5) => 
    rho * l1Regularizer(b1, b2) + (1 - rho) * l2Regularizer(b1, b2);

  return (
    <div className="space-y-6">
      {/* 正则化类型选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-4 gap-3">
          {[
            { type: 'OLS' as const, label: 'OLS回归', icon: '📐', color: 'blue' },
            { type: 'L2' as const, label: 'L2正则（岭）', icon: '⭕', color: 'green' },
            { type: 'L1' as const, label: 'L1正则（套索）', icon: '◇', color: 'purple' },
            { type: 'ElasticNet' as const, label: '弹性网络', icon: '🔶', color: 'orange' }
          ].map(item => (
            <button
              key={item.type}
              onClick={() => setRegularizationType(item.type)}
              className={`p-3 rounded-lg border-2 transition-all ${
                regularizationType === item.type
                  ? 'bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold ${regularizationType === item.type ? 'text-blue-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* α参数控制 */}
      {regularizationType !== 'OLS' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200"
        >
          <label className="text-sm font-semibold text-indigo-900 mb-2 block">
            正则化强度 α = {alpha.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.1"
            value={alpha}
            onChange={(e) => setAlpha(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-indigo-700 mt-1">
            <span>弱正则化</span>
            <span>强正则化</span>
          </div>
        </motion.div>
      )}

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={regularizationType}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          <div className="mb-4">
            <h4 className="text-xl font-bold text-slate-900">
              {regularizationType === 'OLS' && '图1. OLS损失曲面（无正则化）'}
              {regularizationType === 'L2' && '图2. L2正则化：OLS曲面 + 圆锥正则项'}
              {regularizationType === 'L1' && '图3. L1正则化：OLS曲面 + 金字塔正则项'}
              {regularizationType === 'ElasticNet' && '图4. 弹性网络：OLS曲面 + 混合正则项'}
            </h4>
            <p className="text-sm text-slate-600 mt-1">
              {regularizationType === 'OLS' && '椭圆抛物面，最小值点为OLS解'}
              {regularizationType === 'L2' && '蓝色=OLS曲面，绿色=L2圆锥，橙色=总目标函数'}
              {regularizationType === 'L1' && '蓝色=OLS曲面，紫色=L1金字塔，橙色=总目标函数'}
              {regularizationType === 'ElasticNet' && '蓝色=OLS曲面，棕色=混合正则项，橙色=总目标函数'}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <svg width="800" height="500" viewBox="-300 -280 600 500">
              {/* 坐标轴 */}
              <g>
                {(() => {
                  const origin = project3D(0, 0, 0);
                  const xAxis = project3D(200, 0, 0);
                  const yAxis = project3D(0, 200, 0);
                  const zAxis = project3D(0, 0, 180);
                  return (
                    <>
                      <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                      <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                      <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                      <text x={xAxis.x + 15} y={xAxis.y + 5} fontSize="16" fill="#64748b" fontWeight="bold">b₁</text>
                      <text x={yAxis.x + 15} y={yAxis.y + 5} fontSize="16" fill="#64748b" fontWeight="bold">b₂</text>
                      <text x={zAxis.x + 10} y={zAxis.y - 10} fontSize="16" fill="#64748b" fontWeight="bold">f(b)</text>
                      
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
                        </marker>
                      </defs>
                    </>
                  );
                })()}
              </g>

              {/* OLS曲面（所有视图都显示） */}
              <g opacity="0.5">
                {generate3DMesh(olsSurface, '#3b82f6', 0.25, 0.4)}
              </g>

              {/* 正则项曲面 */}
              {regularizationType === 'L2' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {generate3DMesh(l2Regularizer, '#10b981', alpha * 0.2, 0.5)}
                </motion.g>
              )}

              {regularizationType === 'L1' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {generate3DMesh(l1Regularizer, '#a855f7', alpha * 0.3, 0.5)}
                </motion.g>
              )}

              {regularizationType === 'ElasticNet' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  {generate3DMesh((b1, b2) => elasticNetRegularizer(b1, b2, 0.5), '#92400e', alpha * 0.25, 0.5)}
                </motion.g>
              )}

              {/* 总目标函数曲面 */}
              {regularizationType === 'L2' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {generate3DMesh(
                    (b1, b2) => olsSurface(b1, b2) + alpha * l2Regularizer(b1, b2),
                    '#f59e0b',
                    0.18,
                    0.7
                  )}
                </motion.g>
              )}

              {regularizationType === 'L1' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {generate3DMesh(
                    (b1, b2) => olsSurface(b1, b2) + alpha * l1Regularizer(b1, b2),
                    '#f59e0b',
                    0.18,
                    0.7
                  )}
                </motion.g>
              )}

              {regularizationType === 'ElasticNet' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {generate3DMesh(
                    (b1, b2) => olsSurface(b1, b2) + alpha * elasticNetRegularizer(b1, b2, 0.5),
                    '#f59e0b',
                    0.18,
                    0.7
                  )}
                </motion.g>
              )}

              {/* 最小值点标注 */}
              {(() => {
                const minPoint = project3D(0, 0, 0);
                return (
                  <g>
                    <circle cx={minPoint.x} cy={minPoint.y} r="5" fill="#ef4444" />
                    <text x={minPoint.x + 10} y={minPoint.y - 5} fontSize="13" fill="#ef4444" fontWeight="bold">
                      {regularizationType === 'OLS' ? 'OLS解' : '正则化解'}
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* 说明 */}
            <div className={`mt-4 rounded-lg p-3 border ${
              regularizationType === 'OLS' ? 'bg-blue-50 border-blue-200' :
              regularizationType === 'L2' ? 'bg-green-50 border-green-200' :
              regularizationType === 'L1' ? 'bg-purple-50 border-purple-200' :
              'bg-orange-50 border-orange-200'
            }`}>
              <div className="text-sm">
                {regularizationType === 'OLS' && (
                  <>
                    <strong className="text-blue-900">OLS目标函数：</strong>
                    <span className="text-blue-800"> f(b) = ||y - Xb||²</span>
                    <br />
                    <span className="text-blue-800">椭圆抛物面，最小值点为OLS回归系数</span>
                  </>
                )}
                {regularizationType === 'L2' && (
                  <>
                    <strong className="text-green-900">L2正则化目标函数：</strong>
                    <span className="text-green-800"> f(b) = ||y - Xb||² + α||b||²₂</span>
                    <br />
                    <span className="text-blue-600">蓝色曲面</span> = OLS损失，
                    <span className="text-green-600"> 绿色圆锥</span> = L2正则项，
                    <span className="text-orange-600"> 橙色曲面</span> = 两者相加
                  </>
                )}
                {regularizationType === 'L1' && (
                  <>
                    <strong className="text-purple-900">L1正则化目标函数：</strong>
                    <span className="text-purple-800"> f(b) = ||y - Xb||² + α||b||₁</span>
                    <br />
                    <span className="text-blue-600">蓝色曲面</span> = OLS损失，
                    <span className="text-purple-600"> 紫色金字塔</span> = L1正则项（有尖点），
                    <span className="text-orange-600"> 橙色曲面</span> = 两者相加
                  </>
                )}
                {regularizationType === 'ElasticNet' && (
                  <>
                    <strong className="text-orange-900">弹性网络目标函数：</strong>
                    <span className="text-orange-800"> f(b) = ||y - Xb||² + α[ρ||b||₁ + (1-ρ)||b||²₂]</span>
                    <br />
                    <span className="text-blue-600">蓝色曲面</span> = OLS损失，
                    <span className="text-amber-700"> 棕色曲面</span> = 混合正则项，
                    <span className="text-orange-600"> 橙色曲面</span> = 两者相加
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
        <h4 className="text-lg font-bold text-indigo-900 mb-4">🎯 核心理解</h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
            <div className="font-semibold text-blue-900 mb-2">📐 OLS（无正则化）</div>
            <div className="text-sm text-blue-800">
              椭圆抛物面，无约束优化<br />
              ✗ 易过拟合，系数不稳定
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border-2 border-green-200">
            <div className="font-semibold text-green-900 mb-2">⭕ L2正则（岭回归）</div>
            <div className="text-sm text-green-800">
              + 圆锥正则项（光滑）<br />
              ✓ 系数收缩，提高稳定性<br />
              ✗ 不产生稀疏解
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
            <div className="font-semibold text-purple-900 mb-2">◇ L1正则（套索回归）</div>
            <div className="text-sm text-purple-800">
              + 金字塔正则项（有尖点）<br />
              ✓ 产生稀疏解，自动特征选择<br />
              ✗ 强相关特征只选一个
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
            <div className="font-semibold text-orange-900 mb-2">🔶 弹性网络</div>
            <div className="text-sm text-orange-800">
              + 混合正则项（L1+L2）<br />
              ✓ 结合两者优点<br />
              ✓ 处理强相关特征
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
