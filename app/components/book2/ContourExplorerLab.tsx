'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type DirectionMode = 'z' | 'x' | 'y';
type CoordinateMode = 'cartesian' | 'polar';

const ContourExplorerLab = () => {
  const [directionMode, setDirectionMode] = useState<DirectionMode>('z');
  const [coordinateMode, setCoordinateMode] = useState<CoordinateMode>('cartesian');
  const [contourLevels, setContourLevels] = useState(8);
  const [slicePosition, setSlicePosition] = useState(0);
  const [showProjection, setShowProjection] = useState(false);
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(45);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成曲面数据
  const surfaceData = useMemo(() => {
    const points: Array<{x: number, y: number, z: number}> = [];
    const gridSize = 30;
    
    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        let x, y;
        
        if (coordinateMode === 'cartesian') {
          x = -2 + (i / gridSize) * 4;
          y = -2 + (j / gridSize) * 4;
        } else {
          // 极坐标
          const r = (i / gridSize) * 2;
          const theta = (j / gridSize) * 2 * Math.PI;
          x = r * Math.cos(theta);
          y = r * Math.sin(theta);
        }
        
        const z = Math.exp(-(x*x + y*y) / 2);
        points.push({ x, y, z });
      }
    }
    
    return points;
  }, [coordinateMode]);

  // 三维投影
  const project3D = (x: number, y: number, z: number) => {
    const elevRad = (elevation * Math.PI) / 180;
    const azimRad = (azimuth * Math.PI) / 180;
    
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const z1 = z;
    
    const y2 = y1 * Math.cos(elevRad) - z1 * Math.sin(elevRad);
    const z2 = y1 * Math.sin(elevRad) + z1 * Math.cos(elevRad);
    
    const scale = 80;
    const distance = 5;
    const perspective = distance / (distance - z2);
    
    return {
      x: 200 + x1 * scale * perspective,
      y: 200 - y2 * scale * perspective,
      z: z2
    };
  };

  // 生成等高线
  const contourLines = useMemo(() => {
    const lines: Array<Array<{x: number, y: number}>> = [];
    const levels = Array.from({ length: contourLevels }, (_, i) => 
      0.1 + (i / (contourLevels - 1)) * 0.9
    );
    
    levels.forEach(level => {
      const linePoints: Array<{x: number, y: number}> = [];
      
      for (let angle = 0; angle <= 2 * Math.PI; angle += 0.1) {
        // 对于高斯函数 exp(-(x²+y²)/2) = level
        // r² = -2ln(level)
        const r = Math.sqrt(-2 * Math.log(level));
        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);
        
        if (directionMode === 'z') {
          const proj = project3D(x, y, level);
          linePoints.push({ x: proj.x, y: proj.y });
        } else if (directionMode === 'x') {
          const proj = project3D(slicePosition, x, y * level);
          linePoints.push({ x: proj.x, y: proj.y });
        } else {
          const proj = project3D(x, slicePosition, y * level);
          linePoints.push({ x: proj.x, y: proj.y });
        }
      }
      
      if (linePoints.length > 0) {
        lines.push(linePoints);
      }
    });
    
    return lines;
  }, [contourLevels, directionMode, slicePosition, elevation, azimuth]);

  // 获取颜色
  const getContourColor = (index: number) => {
    const hue = 200 + (index / contourLevels) * 100;
    return `hsl(${hue}, 70%, 60%)`;
  };

  // 智能分析
  const analyzeContour = () => {
    const insights: string[] = [];
    const tips: string[] = [];
    
    if (directionMode === 'z') {
      insights.push('📊 z方向切片：水平等高线');
      tips.push('展示不同高度的等值曲线');
    } else if (directionMode === 'x') {
      insights.push('📐 x方向切片：垂直等高线');
      tips.push('观察yz平面的投影');
    } else {
      insights.push('📏 y方向切片：垂直等高线');
      tips.push('观察xz平面的投影');
    }
    
    if (coordinateMode === 'polar') {
      tips.push('极坐标：径向对称展示');
    }
    
    insights.push(`等高线层数：${contourLevels}`);
    
    return { insights, tips };
  };

  const analysis = analyzeContour();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🗺️ 等高线探索实验室（Contour Explorer Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          探索不同方向的空间等高线
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${directionMode}-${coordinateMode}-${contourLevels}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 坐标轴 */}
                <g opacity={0.3}>
                  <line x1={50} y1={200} x2={350} y2={200} stroke="#64748b" strokeWidth={1} />
                  <line x1={200} y1={50} x2={200} y2={350} stroke="#64748b" strokeWidth={1} />
                </g>

                {/* 等高线 */}
                {contourLines.map((line, i) => (
                  <motion.polyline
                    key={`contour-${i}`}
                    points={line.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke={getContourColor(i)}
                    strokeWidth={2}
                    opacity={0.8}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                  />
                ))}

                {/* 投影 */}
                {showProjection && (
                  <g opacity={0.3}>
                    {contourLines.map((line, i) => (
                      <polyline
                        key={`proj-${i}`}
                        points={line.map(p => `${p.x},${350}`).join(' ')}
                        fill="none"
                        stroke={getContourColor(i)}
                        strokeWidth={1}
                      />
                    ))}
                  </g>
                )}

                <text x={200} y={30} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#e2e8f0">
                  {directionMode === 'z' && 'z方向等高线（水平切片）'}
                  {directionMode === 'x' && 'x方向等高线（垂直切片）'}
                  {directionMode === 'y' && 'y方向等高线（垂直切片）'}
                </text>
                <text x={200} y={50} textAnchor="middle" fontSize={10} fill="#94a3b8">
                  {coordinateMode === 'polar' ? '极坐标' : '笛卡尔坐标'}
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-emerald-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg"
            >
              <h4 className="font-semibold text-emerald-900 mb-2">🔍 等高线洞察</h4>
              <div className="space-y-1 text-sm text-emerald-800">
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
              <div className="mt-2 space-y-1 text-sm text-emerald-700">
                {analysis.tips.map((tip, i) => (
                  <div key={i}>{tip}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg">
              <h4 className="font-semibold text-teal-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-teal-800">
                <li>• 切换切片方向，观察不同视角</li>
                <li>• 调整等高线层数，查看细节</li>
                <li>• 改变坐标系，理解极坐标优势</li>
                <li>• 开启投影，看等高线的平面映射</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 切片方向 */}
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-300">
              <h4 className="font-bold text-emerald-900 mb-3 text-lg">📐 切片方向</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'z', label: '📊 z方向', desc: '水平切片，俯视图' },
                  { value: 'x', label: '📏 x方向', desc: '垂直切片，侧视图' },
                  { value: 'y', label: '📐 y方向', desc: '垂直切片，正视图' }
                ].map(dir => (
                  <button
                    key={dir.value}
                    onClick={() => {
                      setDirectionMode(dir.value as DirectionMode);
                      handleParameterChange();
                    }}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      directionMode === dir.value
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'bg-white hover:bg-emerald-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{dir.label}</div>
                    <div className="text-xs opacity-75 mt-1">{dir.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 坐标系统 */}
            <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border-2 border-teal-300">
              <h4 className="font-bold text-teal-900 mb-3">🧭 坐标系统</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'cartesian', label: '📊 笛卡尔坐标', desc: '(x, y)直角坐标' },
                  { value: 'polar', label: '🧭 极坐标', desc: '(r, θ)径向坐标' }
                ].map(coord => (
                  <button
                    key={coord.value}
                    onClick={() => {
                      setCoordinateMode(coord.value as CoordinateMode);
                      handleParameterChange();
                    }}
                    className={`w-full p-2 rounded-lg text-left transition-all text-sm ${
                      coordinateMode === coord.value
                        ? 'bg-teal-500 text-white'
                        : 'bg-white hover:bg-teal-50'
                    }`}
                  >
                    <span className="font-semibold">{coord.label}</span>
                    <span className="text-xs opacity-75 ml-2">{coord.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 等高线层数 */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>等高线层数</span>
                <span className="font-mono">{contourLevels}</span>
              </div>
              <input
                type="range"
                min="4"
                max="15"
                step="1"
                value={contourLevels}
                onChange={(e) => {
                  setContourLevels(parseInt(e.target.value));
                  handleParameterChange();
                }}
                className="w-full"
              />
            </div>

            {/* 切片位置（x或y方向时） */}
            {(directionMode === 'x' || directionMode === 'y') && (
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>切片位置</span>
                  <span className="font-mono">{slicePosition.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={slicePosition}
                  onChange={(e) => {
                    setSlicePosition(parseFloat(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            )}

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-lg">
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

              <div className="p-3 bg-indigo-50 rounded-lg">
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

            {/* 投影显示 */}
            <div>
              <button
                onClick={() => {
                  setShowProjection(!showProjection);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showProjection ? 'bg-cyan-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showProjection ? '✓ 显示投影' : '○ 显示投影'}
              </button>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
          <h4 className="font-semibold text-emerald-900 mb-4 text-lg">📚 等高线理论</h4>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold text-slate-800 mb-1">等高线定义</div>
              <div className="text-sm text-slate-600 text-xs">
                等高线是函数值相等的点的集合。
                f(x,y,z) = c 定义了三维空间中的等值曲面。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🧭</div>
              <div className="font-semibold text-slate-800 mb-1">极坐标优势</div>
              <div className="text-sm text-slate-600 text-xs">
                对于径向对称函数，极坐标(r,θ)能更自然地展示等高线为同心圆的特征。
              </div>
            </div>

            <div className="p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <div className="font-semibold text-slate-800 mb-1">多方向切片</div>
              <div className="text-sm text-slate-600 text-xs">
                沿不同方向切片提供多角度观察，
                帮助全面理解三维数据结构。
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-emerald-100 rounded text-sm text-emerald-900">
            <strong>🎯 学习目标</strong>：理解等高线如何将三维数据降维展示。
            掌握不同方向切片和坐标系统的应用场景。
          </div>
        </div>

        {/* Python代码 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">Python实现</div>
          <pre>{`import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

${coordinateMode === 'cartesian' ?
  `# 笛卡尔坐标
x = np.linspace(-2, 2, 30)
y = np.linspace(-2, 2, 30)
X, Y = np.meshgrid(x, y)` :
  `# 极坐标
r = np.linspace(0, 2, 30)
theta = np.linspace(0, 2*np.pi, 30)
R, Theta = np.meshgrid(r, theta)
X = R * np.cos(Theta)
Y = R * np.sin(Theta)`
}

# 计算Z值
Z = np.exp(-(X**2 + Y**2) / 2)

# 创建3D图
fig = plt.figure()
ax = fig.add_subplot(111, projection='3d')

# 绘制等高线
${directionMode === 'z' ?
  `ax.contour(X, Y, Z, levels=${contourLevels}, zdir='z')` :
  directionMode === 'x' ?
  `ax.contour(Y, Z, X, levels=${contourLevels}, zdir='x', offset=${slicePosition})` :
  `ax.contour(X, Z, Y, levels=${contourLevels}, zdir='y', offset=${slicePosition})`
}

# 设置视角
ax.view_init(elev=${elevation}, azim=${azimuth})
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContourExplorerLab;
