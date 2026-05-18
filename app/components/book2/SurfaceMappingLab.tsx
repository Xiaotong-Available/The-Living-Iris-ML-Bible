'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type SurfaceType = 'gaussian' | 'dirichlet' | 'wave' | 'saddle';
type MappingMode = 'height' | 'fourth-dim' | 'gradient';

const SurfaceMappingLab = () => {
  const [surfaceType, setSurfaceType] = useState<SurfaceType>('gaussian');
  const [mappingMode, setMappingMode] = useState<MappingMode>('height');
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(45);
  const [meshDensity, setMeshDensity] = useState(15);
  const [showCrossSection, setShowCrossSection] = useState(false);
  const [crossSectionPos, setCrossSectionPos] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  // 参数
  const [alpha, setAlpha] = useState(2);

  // 生成曲面数据
  const surfaceData = useMemo(() => {
    const points: Array<{x: number, y: number, z: number, fourth?: number}> = [];
    const step = 4 / meshDensity;
    
    for (let i = 0; i <= meshDensity; i++) {
      for (let j = 0; j <= meshDensity; j++) {
        const x = -2 + i * step;
        const y = -2 + j * step;
        let z = 0;
        let fourth = 0;
        
        if (surfaceType === 'gaussian') {
          z = Math.exp(-(x*x + y*y) / 2);
          fourth = x*x + y*y; // 到中心距离的平方
        } else if (surfaceType === 'dirichlet') {
          // 简化的Dirichlet表示（三角形单纯形投影）
          if (x >= 0 && y >= 0 && x + y <= 2) {
            const p1 = x / 2;
            const p2 = y / 2;
            const p3 = 1 - p1 - p2;
            if (p3 >= 0) {
              z = Math.pow(p1, alpha-1) * Math.pow(p2, alpha-1) * Math.pow(p3, alpha-1);
              fourth = p1 * p2 * p3; // 概率乘积
            }
          }
        } else if (surfaceType === 'wave') {
          const r = Math.sqrt(x*x + y*y);
          z = Math.sin(r * 2) * Math.exp(-r / 2);
          fourth = r; // 半径
        } else if (surfaceType === 'saddle') {
          z = (x*x - y*y) / 4;
          fourth = Math.abs(x * y); // 乘积的绝对值
        }
        
        points.push({ x, y, z, fourth });
      }
    }
    
    return points;
  }, [surfaceType, meshDensity, alpha]);

  // 三维投影
  const project3D = (x: number, y: number, z: number) => {
    const elevRad = (elevation * Math.PI) / 180;
    const azimRad = (azimuth * Math.PI) / 180;
    
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const z1 = z;
    
    const y2 = y1 * Math.cos(elevRad) - z1 * Math.sin(elevRad);
    const z2 = y1 * Math.sin(elevRad) + z1 * Math.cos(elevRad);
    
    const scale = 70;
    const distance = 5;
    const perspective = distance / (distance - z2);
    
    return {
      x: 200 + x1 * scale * perspective,
      y: 200 - y2 * scale * perspective,
      z: z2
    };
  };

  // 获取颜色
  const getColor = (point: {x: number, y: number, z: number, fourth?: number}) => {
    if (mappingMode === 'height') {
      const normalized = (point.z + 1) / 2;
      const hue = 200 + normalized * 100;
      return `hsl(${hue}, 70%, 60%)`;
    } else if (mappingMode === 'fourth-dim' && point.fourth !== undefined) {
      const maxFourth = surfaceType === 'dirichlet' ? 0.2 : 4;
      const normalized = Math.min(point.fourth / maxFourth, 1);
      const hue = normalized * 280;
      return `hsl(${hue}, 70%, 60%)`;
    } else if (mappingMode === 'gradient') {
      const grad = Math.sqrt(point.x*point.x + point.y*point.y);
      const hue = (grad / 3) * 360;
      return `hsl(${hue}, 70%, 60%)`;
    }
    return '#3b82f6';
  };

  // 智能分析
  const analyzeSurface = () => {
    const insights: string[] = [];
    const tips: string[] = [];
    
    if (surfaceType === 'gaussian') {
      insights.push('🔔 高斯曲面：钟形对称');
      tips.push('中心最高，径向对称衰减');
    } else if (surfaceType === 'dirichlet') {
      insights.push('🎨 Dirichlet分布：单纯形');
      tips.push(`α=${alpha}控制集中度`);
    } else if (surfaceType === 'wave') {
      insights.push('🌊 波形曲面：振荡衰减');
      tips.push('中心向外传播的波纹');
    } else if (surfaceType === 'saddle') {
      insights.push('🏔️ 鞍点曲面：双曲面');
      tips.push('原点是鞍点');
    }
    
    if (mappingMode === 'fourth-dim') {
      tips.push('颜色编码第四维信息');
    }
    
    return { insights, tips };
  };

  const analysis = analyzeSurface();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  // 投影排序
  const projectedPoints = useMemo(() => {
    return surfaceData
      .map(p => ({ ...p, proj: project3D(p.x, p.y, p.z) }))
      .sort((a, b) => a.proj.z - b.proj.z);
  }, [surfaceData, elevation, azimuth]);

  // 横截面点
  const crossSectionPoints = useMemo(() => {
    if (!showCrossSection) return [];
    const threshold = 0.1;
    return projectedPoints.filter(p => Math.abs(p.x - crossSectionPos) < threshold);
  }, [projectedPoints, showCrossSection, crossSectionPos]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🕸️ 曲面映射实验室（Surface Mapping Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          探索网格曲面和高维数据映射
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${surfaceType}-${mappingMode}-${elevation}-${azimuth}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 坐标轴 */}
                <g opacity={0.3}>
                  <line {...project3D(-2, 0, 0)} {...project3D(2, 0, 0)} stroke="#ef4444" strokeWidth={1} />
                  <line {...project3D(0, -2, 0)} {...project3D(0, 2, 0)} stroke="#10b981" strokeWidth={1} />
                  <line {...project3D(0, 0, -0.5)} {...project3D(0, 0, 1)} stroke="#3b82f6" strokeWidth={1} />
                </g>

                {/* 绘制曲面点 */}
                {projectedPoints.map((point, i) => {
                  const color = getColor(point);
                  const size = 2.5;
                  
                  return (
                    <motion.circle
                      key={`point-${i}`}
                      cx={point.proj.x}
                      cy={point.proj.y}
                      r={size}
                      fill={color}
                      opacity={0.7}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.001, duration: 0.2 }}
                    />
                  );
                })}

                {/* 横截面 */}
                {showCrossSection && crossSectionPoints.length > 0 && (
                  <g>
                    <motion.polyline
                      points={crossSectionPoints.map(p => `${p.proj.x},${p.proj.y}`).join(' ')}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </g>
                )}

                <text x={200} y={30} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#e2e8f0">
                  {surfaceType === 'gaussian' && 'z = exp(-(x²+y²)/2)'}
                  {surfaceType === 'dirichlet' && 'Dirichlet(α, α, α)'}
                  {surfaceType === 'wave' && 'z = sin(r·2)·exp(-r/2)'}
                  {surfaceType === 'saddle' && 'z = (x²-y²)/4'}
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-violet-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg"
            >
              <h4 className="font-semibold text-violet-900 mb-2">🔍 曲面洞察</h4>
              <div className="space-y-1 text-sm text-violet-800">
                {analysis.insights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 space-y-1 text-sm text-violet-700">
                {analysis.tips.map((tip, i) => (
                  <div key={i}>{tip}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 切换曲面类型，观察不同形态</li>
                <li>• 改变映射模式，理解第四维编码</li>
                <li>• 调整视角，从多角度观察</li>
                <li>• 开启横截面，分析剖面特征</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 曲面类型 */}
            <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border-2 border-violet-300">
              <h4 className="font-bold text-violet-900 mb-3 text-lg">🌊 曲面类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'gaussian', label: '🔔 高斯', desc: '钟形曲面' },
                  { value: 'dirichlet', label: '🎨 Dirichlet', desc: '单纯形分布' },
                  { value: 'wave', label: '🌊 波形', desc: '振荡衰减' },
                  { value: 'saddle', label: '🏔️ 鞍点', desc: '马鞍形' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setSurfaceType(type.value as SurfaceType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      surfaceType === type.value
                        ? 'bg-violet-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-violet-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 映射模式 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3">🌈 颜色映射</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'height', label: '📏 高度映射', desc: 'z值→颜色' },
                  { value: 'fourth-dim', label: '🎨 第四维映射', desc: '额外维度→颜色' },
                  { value: 'gradient', label: '📐 梯度映射', desc: '距离→颜色' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => {
                      setMappingMode(mode.value as MappingMode);
                      handleParameterChange();
                    }}
                    className={`w-full p-2 rounded-lg text-left transition-all text-sm ${
                      mappingMode === mode.value
                        ? 'bg-purple-500 text-white'
                        : 'bg-white hover:bg-purple-50'
                    }`}
                  >
                    <span className="font-semibold">{mode.label}</span>
                    <span className="text-xs opacity-75 ml-2">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>仰角</span>
                  <span className="font-mono">{elevation}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  step="5"
                  value={elevation}
                  onChange={(e) => {
                    setElevation(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>方位角</span>
                  <span className="font-mono">{azimuth}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={azimuth}
                  onChange={(e) => {
                    setAzimuth(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* Dirichlet参数 */}
            {surfaceType === 'dirichlet' && (
              <div className="p-3 bg-pink-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>参数 α</span>
                  <span className="font-mono">{alpha.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={alpha}
                  onChange={(e) => {
                    setAlpha(parseFloat(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            )}

            {/* 网格密度 */}
            <div className="p-3 bg-amber-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>网格密度</span>
                <span className="font-mono">{meshDensity}</span>
              </div>
              <input
                type="range"
                min="10"
                max="25"
                step="5"
                value={meshDensity}
                onChange={(e) => {
                  setMeshDensity(parseInt(e.target.value));
                  handleParameterChange();
                }}
                className="w-full"
              />
            </div>

            {/* 横截面控制 */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowCrossSection(!showCrossSection);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showCrossSection ? 'bg-amber-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showCrossSection ? '✓ 显示横截面' : '○ 显示横截面'}
              </button>

              {showCrossSection && (
                <div className="p-3 bg-amber-50 rounded-lg">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>截面位置</span>
                    <span className="font-mono">{crossSectionPos.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-2"
                    max="2"
                    step="0.5"
                    value={crossSectionPos}
                    onChange={(e) => {
                      setCrossSectionPos(parseFloat(e.target.value));
                      handleParameterChange();
                    }}
                    className="w-full"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border-2 border-violet-200">
          <h4 className="font-semibold text-violet-900 mb-4 text-lg">📚 高维映射理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🌈</div>
              <div className="font-semibold text-slate-800 mb-1">第四维映射</div>
              <div className="text-sm text-slate-600 text-xs">
                三维空间已被(x,y,z)占据，第四维数据通过颜色编码展示。
                实现4D数据的3D可视化。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">✂️</div>
              <div className="font-semibold text-slate-800 mb-1">剖面分析</div>
              <div className="text-sm text-slate-600 text-xs">
                横截面切片揭示曲面内部结构，
                橙色线标示切面轮廓。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold text-slate-800 mb-1">Dirichlet分布</div>
              <div className="text-sm text-slate-600 text-xs">
                单纯形上的分布，α参数控制集中度。
                α&gt;1聚集，α&lt;1稀疏。
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-violet-100 rounded text-sm text-violet-900">
            <strong>🎯 学习目标</strong>：理解高维数据如何通过颜色映射到三维空间。
            掌握剖面分析技术，从不同角度观察复杂结构。
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D
${surfaceType === 'dirichlet' ? 'from scipy.stats import dirichlet' : ''}

# 生成网格
x = np.linspace(-2, 2, ${meshDensity})
y = np.linspace(-2, 2, ${meshDensity})
X, Y = np.meshgrid(x, y)

# 计算Z值
${surfaceType === 'gaussian' ?
  `Z = np.exp(-(X**2 + Y**2) / 2)
Fourth = X**2 + Y**2  # 第四维数据` :
  surfaceType === 'wave' ?
  `R = np.sqrt(X**2 + Y**2)
Z = np.sin(R * 2) * np.exp(-R / 2)
Fourth = R  # 第四维数据` :
  surfaceType === 'saddle' ?
  `Z = (X**2 - Y**2) / 4
Fourth = np.abs(X * Y)  # 第四维数据` :
  `# Dirichlet分布（简化示例）
# 完整实现需要单纯形坐标转换`
}

# 创建3D图
fig = plt.figure(figsize=(10, 8))
ax = fig.add_subplot(111, projection='3d')

${mappingMode === 'fourth-dim' ?
  `# 第四维映射到颜色
colors = plt.cm.viridis(Fourth / Fourth.max())
surf = ax.plot_surface(X, Y, Z, facecolors=colors)` :
  `# 高度映射到颜色
surf = ax.plot_surface(X, Y, Z, cmap='viridis')`
}

# 设置视角
ax.view_init(elev=${elevation}, azim=${azimuth})
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default SurfaceMappingLab;
