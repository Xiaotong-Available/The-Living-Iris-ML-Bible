'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'scatter' | 'surface' | 'contour';

const ThreeDVisualizationLab = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('scatter');
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(45);
  const [numPoints, setNumPoints] = useState(50);
  const [colorMode, setColorMode] = useState<'height' | 'distance' | 'uniform'>('height');
  const [showProjection, setShowProjection] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成三维数据点
  const data3D = useMemo(() => {
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.random() * Math.PI;
      const r = 0.5 + Math.random() * 0.5;
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      points.push({ x, y, z });
    }
    return points;
  }, [numPoints]);

  // 三维到二维投影（透视投影）
  const project3D = (x: number, y: number, z: number) => {
    // 旋转变换
    const elevRad = (elevation * Math.PI) / 180;
    const azimRad = (azimuth * Math.PI) / 180;
    
    // 绕z轴旋转（方位角）
    const x1 = x * Math.cos(azimRad) - y * Math.sin(azimRad);
    const y1 = x * Math.sin(azimRad) + y * Math.cos(azimRad);
    const z1 = z;
    
    // 绕x轴旋转（仰角）
    const y2 = y1 * Math.cos(elevRad) - z1 * Math.sin(elevRad);
    const z2 = y1 * Math.sin(elevRad) + z1 * Math.cos(elevRad);
    
    // 透视投影
    const scale = 150;
    const distance = 3;
    const perspective = distance / (distance - z2);
    
    return {
      x: 200 + x1 * scale * perspective,
      y: 200 - y2 * scale * perspective,
      z: z2
    };
  };

  // 获取颜色
  const getColor = (point: { x: number; y: number; z: number }) => {
    if (colorMode === 'height') {
      const hue = 200 + point.z * 100;
      return `hsl(${hue}, 70%, 60%)`;
    } else if (colorMode === 'distance') {
      const dist = Math.sqrt(point.x ** 2 + point.y ** 2 + point.z ** 2);
      const hue = dist * 200;
      return `hsl(${hue}, 70%, 60%)`;
    } else {
      return '#3b82f6';
    }
  };

  // 智能分析
  const analyzeView = () => {
    const insights = [];
    const tips = [];
    
    if (elevation < 15) {
      insights.push('📐 低仰角：接近平视角度');
      tips.push('适合观察水平分布');
    } else if (elevation > 75) {
      insights.push('📐 高仰角：接近俯视');
      tips.push('适合观察投影轮廓');
    } else {
      insights.push('📐 中等仰角：平衡的三维视角');
    }
    
    if (azimuth % 90 === 0) {
      insights.push('🧭 正交视角：对齐坐标轴');
    }
    
    if (colorMode === 'height') {
      tips.push('颜色编码高度信息（z轴）');
    } else if (colorMode === 'distance') {
      tips.push('颜色编码到原点距离');
    }
    
    return { insights, tips };
  };

  const analysis = analyzeView();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  // 排序点（由远到近）
  const sortedData = useMemo(() => {
    return [...data3D]
      .map(p => ({ ...p, projected: project3D(p.x, p.y, p.z) }))
      .sort((a, b) => a.projected.z - b.projected.z);
  }, [data3D, elevation, azimuth]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎲 三维可视化实验室（3D Visualization Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          探索三维数据的可视化和视角控制
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${elevation}-${azimuth}-${numPoints}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-900 to-slate-800">
                {/* 坐标轴 */}
                <g opacity={0.3}>
                  {/* X轴 */}
                  <line
                    {...project3D(0, 0, 0)}
                    {...project3D(1, 0, 0)}
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                  <text {...project3D(1.1, 0, 0)} fill="#ef4444" fontSize={12}>X</text>
                  
                  {/* Y轴 */}
                  <line
                    {...project3D(0, 0, 0)}
                    {...project3D(0, 1, 0)}
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                  <text {...project3D(0, 1.1, 0)} fill="#10b981" fontSize={12}>Y</text>
                  
                  {/* Z轴 */}
                  <line
                    {...project3D(0, 0, 0)}
                    {...project3D(0, 0, 1)}
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <text {...project3D(0, 0, 1.1)} fill="#3b82f6" fontSize={12}>Z</text>
                </g>

                {/* 绘制数据点 */}
                {sortedData.map((point, i) => {
                  const color = getColor(point);
                  const size = 4 + point.projected.z * 2;
                  
                  return (
                    <motion.g key={i}>
                      {/* 投影到底面 */}
                      {showProjection && (
                        <circle
                          cx={point.projected.x}
                          cy={200 - project3D(point.x, point.y, -1).y + 200}
                          r={2}
                          fill={color}
                          opacity={0.2}
                        />
                      )}
                      
                      {/* 数据点 */}
                      <motion.circle
                        cx={point.projected.x}
                        cy={point.projected.y}
                        r={size}
                        fill={color}
                        stroke="white"
                        strokeWidth={1}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.8 }}
                        transition={{ delay: i * 0.01, duration: 0.3 }}
                      />
                    </motion.g>
                  );
                })}

                {/* 视角信息 */}
                <text x={200} y={30} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#e2e8f0">
                  仰角: {elevation}° | 方位角: {azimuth}°
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-indigo-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg"
            >
              <h4 className="font-semibold text-indigo-900 mb-2">🔍 视角洞察</h4>
              <div className="space-y-1 text-sm text-indigo-800">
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
              <div className="mt-2 space-y-1 text-sm text-indigo-700">
                {analysis.tips.map((tip, i) => (
                  <div key={i}>{tip}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• 调整仰角，观察从平视到俯视的变化</li>
                <li>• 旋转方位角，从不同角度观察数据</li>
                <li>• 改变颜色编码，发现不同维度的模式</li>
                <li>• 开启投影，理解三维到二维的映射</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 视角控制 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-300">
              <h4 className="font-bold text-indigo-900 mb-3 text-lg">👁️ 视角控制</h4>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-indigo-900">仰角 (elevation)</label>
                    <span className="text-indigo-700 font-mono">{elevation}°</span>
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
                  <div className="flex justify-between text-xs text-indigo-700 mt-1">
                    <span>平视(0°)</span>
                    <span>俯视(90°)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-indigo-900">方位角 (azimuth)</label>
                    <span className="text-indigo-700 font-mono">{azimuth}°</span>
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
                  <div className="flex justify-between text-xs text-indigo-700 mt-1">
                    <span>0°</span>
                    <span>180°</span>
                    <span>360°</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 数据控制 */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <label className="font-semibold text-blue-900">数据点数量</label>
                <span className="text-blue-700 font-mono">{numPoints}</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="10"
                value={numPoints}
                onChange={(e) => {
                  setNumPoints(parseInt(e.target.value));
                  handleParameterChange();
                }}
                className="w-full"
              />
            </div>

            {/* 颜色模式 */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-300">
              <h4 className="font-bold text-purple-900 mb-3">🎨 颜色编码</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'height', label: '📏 高度', desc: 'z轴编码' },
                  { value: 'distance', label: '📍 距离', desc: '到原点距离' },
                  { value: 'uniform', label: '🔵 统一', desc: '单一颜色' }
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => {
                      setColorMode(mode.value as typeof colorMode);
                      handleParameterChange();
                    }}
                    className={`w-full p-2 rounded-lg text-left transition-all text-sm ${
                      colorMode === mode.value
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

            {/* 显示选项 */}
            <div>
              <button
                onClick={() => {
                  setShowProjection(!showProjection);
                  handleParameterChange();
                }}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showProjection ? 'bg-green-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showProjection ? '✓ 显示投影' : '○ 显示投影'}
              </button>
            </div>

            {/* 预设视角 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📷 预设视角</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: '正面', elev: 0, azim: 0 },
                  { name: '顶部', elev: 90, azim: 0 },
                  { name: '侧面', elev: 0, azim: 90 },
                  { name: '等角', elev: 30, azim: 45 }
                ].map(preset => (
                  <button
                    key={preset.name}
                    onClick={() => {
                      setElevation(preset.elev);
                      setAzimuth(preset.azim);
                      handleParameterChange();
                    }}
                    className="px-3 py-2 bg-white hover:bg-amber-100 rounded text-sm font-semibold text-amber-900 transition-colors"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 三维可视化理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">坐标系统</div>
                <div className="text-sm text-slate-600">
                  右手坐标系：拇指指向x轴，食指指向y轴，中指指向z轴。
                  <div className="mt-2 text-xs">
                    • x轴：水平方向（红色）
                    <br/>
                    • y轴：深度方向（绿色）
                    <br/>
                    • z轴：垂直方向（蓝色）
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">视角参数</div>
                <div className="text-sm text-slate-600 text-xs">
                  • <strong>elevation</strong>：仰角，控制垂直旋转
                  <br/>
                  • <strong>azimuth</strong>：方位角，控制水平旋转
                  <br/>
                  • 组合使用可观察数据的所有角度
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">投影变换</div>
                <div className="text-sm text-slate-600 text-xs">
                  三维数据通过透视投影映射到二维屏幕：
                  <br/>
                  1. 旋转变换（视角调整）
                  <br/>
                  2. 透视投影（深度感）
                  <br/>
                  3. 屏幕映射（像素坐标）
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">应用场景</div>
                <div className="text-sm text-slate-600 text-xs">
                  ✓ 科学数据可视化
                  <br/>
                  ✓ 机器学习特征空间
                  <br/>
                  ✓ 地理信息系统
                  <br/>
                  ✓ 医学影像分析
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整视角，理解三维可视化的投影原理。
            观察不同视角下数据的呈现方式，建立三维空间的直觉。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch13原文）</div>
          <pre>{`# ===== 示例1：三维散点图（鸢尾花数据） =====
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.datasets import load_iris

# 加载鸢尾花数据
iris_sns = sns.load_dataset("iris")
x1 = iris_sns['sepal_length']
x2 = iris_sns['sepal_width']
x3 = iris_sns['petal_length']

# 创建三维散点图
fig = plt.figure()
ax = fig.add_subplot(projection='3d')
ax.scatter(x1, x2, x3)

# 设置坐标轴
ax.set_xlabel('Sepal length, $x_1$ (cm)')
ax.set_ylabel('Sepal width, $x_2$ (cm)')
ax.set_zlabel('Petal length, $x_3$ (cm)')
ax.set_proj_type('ortho')  # 正交投影
ax.view_init(azim=-135, elev=30)  # 视角
ax.set_box_aspect([1, 1, 1])  # 纵横比

# 设置背景和范围
ax.w_xaxis.set_pane_color((1.0, 1.0, 1.0, 1.0))
ax.w_yaxis.set_pane_color((1.0, 1.0, 1.0, 1.0))
ax.w_zaxis.set_pane_color((1.0, 1.0, 1.0, 1.0))
ax.set_xlim(4, 8)
ax.set_ylim(2, 5)
ax.set_zlim(1, 7)

plt.show()


# ===== 示例2：三维投影（沿z轴） =====
fig = plt.figure()
ax = fig.add_subplot(projection='3d')

# zdir='z', zs=1：投影到z=1平面
ax.scatter(x1, x2, zdir='z', zs=1)

ax.set_xlabel('Sepal length, $x_1$ (cm)')
ax.set_ylabel('Sepal width, $x_2$ (cm)')
ax.set_zlabel('Petal length, $x_3$ (cm)')
ax.set_proj_type('ortho')
ax.view_init(azim=-135, elev=30)
ax.set_xlim(4, 8)
ax.set_ylim(2, 5)
ax.set_zlim(1, 7)

plt.show()


# ===== 示例3：按类别着色 =====
labels = iris_sns['species'].copy()
labels[labels == 'setosa'] = 0
labels[labels == 'versicolor'] = 1
labels[labels == 'virginica'] = 2

fig = plt.figure()
ax = fig.add_subplot(projection='3d')
scatter = ax.scatter(x1, x2, x3, c=labels, cmap='rainbow')

ax.set_xlabel('Sepal length, $x_1$ (cm)')
ax.set_ylabel('Sepal width, $x_2$ (cm)')
ax.set_zlabel('Petal length, $x_3$ (cm)')
ax.set_proj_type('ortho')
ax.view_init(azim=-135, elev=30)

plt.colorbar(scatter, ax=ax, shrink=0.5)
plt.show()


# 💡 关键学习点：
# 1. projection='3d'：创建三维坐标系
# 2. scatter()：三维散点图
# 3. zdir/zs参数：控制投影方向和位置
# 4. view_init()：设置视角（azim水平角，elev仰角）
# 5. set_proj_type('ortho')：正交投影（无透视畸变）`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThreeDVisualizationLab;
