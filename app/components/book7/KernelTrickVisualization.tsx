'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KernelTrickVisualization() {
  const [kernelType, setKernelType] = useState<'polynomial' | 'rbf'>('rbf');
  const [showMapping, setShowMapping] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(30);

  // 2D原始数据（环形分布）
  const generateCircularData = () => {
    const innerClass = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * 2 * Math.PI;
      const r = 0.8 + Math.random() * 0.3;
      return {
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        label: 1,
        id: `inner-${i}`
      };
    });

    const outerClass = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * 2 * Math.PI;
      const r = 2 + Math.random() * 0.4;
      return {
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        label: -1,
        id: `outer-${i}`
      };
    });

    return [...innerClass, ...outerClass];
  };

  const data = generateCircularData();

  // 核函数映射到3D
  const kernelMapping = (x: number, y: number) => {
    if (kernelType === 'rbf') {
      // RBF核：高斯曲面
      const r2 = x * x + y * y;
      return Math.exp(-r2 / 2);
    } else {
      // 多项式核
      return (x * x + y * y);
    }
  };

  const toSVG2D = (x: number, y: number) => {
    const scale = 60;
    return {
      x: 200 + x * scale,
      y: 200 - y * scale
    };
  };

  const toSVG3D = (x: number, y: number, z: number, angle: number) => {
    const scale = 50;
    const angleRad = (angle * Math.PI) / 180;
    
    // 3D旋转和投影
    const x3d = x * Math.cos(angleRad) - y * Math.sin(angleRad);
    const y3d = x * Math.sin(angleRad) + y * Math.cos(angleRad);
    const z3d = z;
    
    return {
      x: 250 + x3d * scale,
      y: 250 - z3d * scale * 2 - y3d * scale * 0.5
    };
  };

  // 生成核曲面网格
  const generateKernelSurface = () => {
    const points = [];
    const gridSize = 20;
    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const x = -3 + (i / gridSize) * 6;
        const y = -3 + (j / gridSize) * 6;
        const z = kernelMapping(x, y);
        points.push({ x, y, z });
      }
    }
    return points;
  };

  const surfacePoints = generateKernelSurface();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              核函数类型
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setKernelType('rbf')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  kernelType === 'rbf'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                RBF核
              </button>
              <button
                onClick={() => setKernelType('polynomial')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  kernelType === 'polynomial'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                多项式核
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              3D视角：{rotationAngle}°
            </label>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={rotationAngle}
              onChange={(e) => setRotationAngle(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showMapping}
                onChange={(e) => setShowMapping(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-slate-700">显示映射箭头</span>
            </label>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 text-xs">
          <div className="font-semibold text-purple-900 mb-1">当前核函数：</div>
          {kernelType === 'rbf' ? (
            <div className="font-mono text-slate-800">
              K(x, x') = exp(-||x - x'||² / 2σ²)　（高斯径向基函数）
            </div>
          ) : (
            <div className="font-mono text-slate-800">
              K(x, x') = (x · x' + c)ᵈ　（多项式核函数）
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 左侧：2D原始空间 */}
        <AnimatePresence mode="wait">
          <motion.div
            key="2d-space"
            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h5 className="text-md font-bold text-blue-900 mb-3">2D原始特征空间</h5>
            
            <svg width="400" height="400" viewBox="0 0 400 400" className="bg-white rounded-lg">
              {/* 坐标轴 */}
              <line x1="20" y1="200" x2="380" y2="200" stroke="#cbd5e1" strokeWidth="2" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="#cbd5e1" strokeWidth="2" />
              <text x="385" y="205" fontSize="12" fill="#64748b">x₁</text>
              <text x="205" y="15" fontSize="12" fill="#64748b">x₂</text>

              {/* 数据点 */}
              {data.map((point) => {
                const svg = toSVG2D(point.x, point.y);
                return (
                  <circle
                    key={point.id}
                    cx={svg.x}
                    cy={svg.y}
                    r="6"
                    fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                    stroke="white"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                );
              })}

              {/* 说明 */}
              <text x="200" y="390" fontSize="12" fill="#64748b" textAnchor="middle">
                ❌ 线性不可分（无法用直线分离）
              </text>
            </svg>

            <div className="mt-3 bg-white rounded-lg p-3 text-xs text-slate-700">
              <div className="font-semibold text-blue-900 mb-1">原始空间问题：</div>
              <div>• 红色点（内圈）和蓝色点（外圈）形成环形分布</div>
              <div>• 无法找到一条直线将两类数据分离</div>
              <div>• 典型的线性不可分问题</div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 右侧：3D核空间 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`3d-${kernelType}-${rotationAngle}`}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-200"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h5 className="text-md font-bold text-purple-900 mb-3">3D核特征空间</h5>
            
            <svg width="400" height="400" viewBox="0 0 500 500" className="bg-white rounded-lg">
              {/* 核曲面（网格） */}
              {surfacePoints.map((point, idx) => {
                if (idx % 21 !== 20 && Math.floor(idx / 21) !== 20) {
                  const svg = toSVG3D(point.x, point.y, point.z, rotationAngle);
                  const nextX = surfacePoints[idx + 1];
                  const nextY = surfacePoints[idx + 21];
                  
                  if (nextX && nextY) {
                    const svgX = toSVG3D(nextX.x, nextX.y, nextX.z, rotationAngle);
                    const svgY = toSVG3D(nextY.x, nextY.y, nextY.z, rotationAngle);
                    
                    return (
                      <g key={idx}>
                        <line
                          x1={svg.x}
                          y1={svg.y}
                          x2={svgX.x}
                          y2={svgX.y}
                          stroke={kernelType === 'rbf' ? '#c084fc' : '#f472b6'}
                          strokeWidth="0.5"
                          opacity="0.3"
                        />
                        <line
                          x1={svg.x}
                          y1={svg.y}
                          x2={svgY.x}
                          y2={svgY.y}
                          stroke={kernelType === 'rbf' ? '#c084fc' : '#f472b6'}
                          strokeWidth="0.5"
                          opacity="0.3"
                        />
                      </g>
                    );
                  }
                }
                return null;
              })}

              {/* 映射后的数据点 */}
              {data.map((point) => {
                const z = kernelMapping(point.x, point.y);
                const svg = toSVG3D(point.x, point.y, z, rotationAngle);
                
                return (
                  <g key={point.id}>
                    {showMapping && (
                      <line
                        x1={svg.x}
                        y1={450}
                        x2={svg.x}
                        y2={svg.y}
                        stroke={point.label === 1 ? '#ef4444' : '#3b82f6'}
                        strokeWidth="1"
                        strokeDasharray="3,3"
                        opacity="0.4"
                      />
                    )}
                    <circle
                      cx={svg.x}
                      cy={svg.y}
                      r="7"
                      fill={point.label === 1 ? '#ef4444' : '#3b82f6'}
                      stroke="white"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {/* 决策超平面（水平面） */}
              <line
                x1="100"
                y1="280"
                x2="400"
                y2="280"
                stroke="#10b981"
                strokeWidth="3"
                opacity="0.7"
              />
              <text x="250" y="270" fontSize="12" fill="#10b981" fontWeight="bold" textAnchor="middle">
                决策超平面
              </text>

              {/* 坐标轴标注 */}
              <text x="250" y="490" fontSize="11" fill="#64748b" textAnchor="middle">
                核曲面投影
              </text>
            </svg>

            <div className="mt-3 bg-white rounded-lg p-3 text-xs text-slate-700">
              <div className="font-semibold text-purple-900 mb-1">核空间优势：</div>
              <div>• 数据被映射到高维核曲面上</div>
              <div>• 在3D空间中，红点（下）蓝点（上）</div>
              <div>• 可以用一个水平面（绿线）轻松分离</div>
              <div>• ✓ 线性可分！</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
        <h5 className="text-md font-bold text-indigo-900 mb-3">🎯 核技巧核心思想</h5>
        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-indigo-900 mb-1">升维映射</div>
            <div className="text-slate-700 space-y-1">
              <div>• φ: 𝓡² → 𝓡³（或更高维）</div>
              <div>• 将原始数据映射到核空间</div>
              <div>• 线性不可分 → 线性可分</div>
              <div>• 虚线箭头显示映射过程</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-indigo-900 mb-1">核函数</div>
            <div className="text-slate-700 space-y-1">
              <div>• K(x, x') = ⟨φ(x), φ(x')⟩</div>
              <div>• 无需显式计算φ(x)</div>
              <div>• 只需计算内积</div>
              <div>• 核技巧（kernel trick）</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="font-semibold text-indigo-900 mb-1">常用核函数</div>
            <div className="text-slate-700 space-y-1">
              <div>• 线性核：K = x·x'</div>
              <div>• 多项式核：K = (x·x'+c)ᵈ</div>
              <div>• RBF核：K = exp(-γ||x-x'||²)</div>
              <div>• Sigmoid核</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
