'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

type ShapeType = 'circle' | 'ellipse' | 'rectangle' | 'polygon';

const PatchesLab = () => {
  const [shapeType, setShapeType] = useState<ShapeType>('circle');
  const [size, setSize] = useState(80);
  const [rotation, setRotation] = useState(0);
  const [sides, setSides] = useState(6);
  const [fillColor, setFillColor] = useState('#3b82f6');
  const [edgeColor, setEdgeColor] = useState('#1e40af');
  const [alpha, setAlpha] = useState(0.7);
  const [showFeedback, setShowFeedback] = useState(false);

  // 生成多边形顶点
  const generatePolygonPoints = (n: number, radius: number, rotation: number) => {
    const points = [];
    const angleStep = (2 * Math.PI) / n;
    const startAngle = (rotation * Math.PI) / 180;
    
    for (let i = 0; i < n; i++) {
      const angle = startAngle + i * angleStep;
      const x = 200 + radius * Math.cos(angle);
      const y = 200 + radius * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    
    return points.join(' ');
  };

  // 智能分析
  const analyzeShape = () => {
    const insights = [];
    const tips = [];
    
    if (shapeType === 'circle') {
      insights.push('⭕ 圆形：所有点到中心距离相等');
      insights.push(`📏 半径: ${size}px`);
      tips.push('旋转对圆形无影响（旋转对称）');
    } else if (shapeType === 'ellipse') {
      insights.push('🥚 椭圆：两个焦点，长短轴');
      insights.push(`📏 长轴: ${size}px, 短轴: ${size * 0.6}px`);
      tips.push(`旋转角度: ${rotation}°`);
    } else if (shapeType === 'rectangle') {
      insights.push('▭ 矩形：四个直角');
      insights.push(`📏 宽: ${size}px, 高: ${size * 0.6}px`);
      tips.push(`旋转角度: ${rotation}°`);
    } else {
      insights.push(`⬡ 正${sides}边形`);
      if (sides === 3) tips.push('三角形：最稳定的结构');
      else if (sides === 4) tips.push('正方形：四重旋转对称');
      else if (sides === 6) tips.push('正六边形：蜂巢结构');
      else tips.push(`${sides}重旋转对称`);
    }
    
    if (alpha < 0.3) {
      tips.push('⚠️ 透明度过低，图形几乎不可见');
    } else if (alpha > 0.9) {
      tips.push('✓ 不透明，完全遮挡背景');
    }
    
    return { insights, tips };
  };

  const analysis = analyzeShape();

  const handleParameterChange = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 300);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎨 Patches实验室（Patches Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          探索matplotlib patches的几何图形绘制
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            <motion.div
              key={`${shapeType}-${size}-${rotation}-${sides}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <svg width={400} height={400} className="border-2 border-slate-300 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100">
                {/* 网格背景 */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#cbd5e1" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid)" />

                {/* 中心十字参考线 */}
                <line x1="200" y1="0" x2="200" y2="400" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4" />
                <line x1="0" y1="200" x2="400" y2="200" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4" />

                {/* 绘制图形 */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={`shape-${shapeType}-${size}-${rotation}-${sides}`}
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: 1, opacity: alpha, rotate: rotation }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    style={{ transformOrigin: '200px 200px' }}
                  >
                    {shapeType === 'circle' && (
                      <circle
                        cx={200}
                        cy={200}
                        r={size}
                        fill={fillColor}
                        stroke={edgeColor}
                        strokeWidth={3}
                      />
                    )}
                    
                    {shapeType === 'ellipse' && (
                      <ellipse
                        cx={200}
                        cy={200}
                        rx={size}
                        ry={size * 0.6}
                        fill={fillColor}
                        stroke={edgeColor}
                        strokeWidth={3}
                      />
                    )}
                    
                    {shapeType === 'rectangle' && (
                      <rect
                        x={200 - size}
                        y={200 - size * 0.6}
                        width={size * 2}
                        height={size * 1.2}
                        fill={fillColor}
                        stroke={edgeColor}
                        strokeWidth={3}
                      />
                    )}
                    
                    {shapeType === 'polygon' && (
                      <polygon
                        points={generatePolygonPoints(sides, size, 0)}
                        fill={fillColor}
                        stroke={edgeColor}
                        strokeWidth={3}
                      />
                    )}
                  </motion.g>
                </AnimatePresence>

                {/* 中心点 */}
                <circle cx={200} cy={200} r={3} fill="#ef4444" />
                <text x={205} y={195} fontSize={10} fill="#64748b">中心</text>

                {/* 图形标签 */}
                <text x={200} y={30} textAnchor="middle" fontSize={14} fontWeight="bold" fill="#1e293b">
                  {shapeType === 'circle' && '圆形 (Circle)'}
                  {shapeType === 'ellipse' && '椭圆 (Ellipse)'}
                  {shapeType === 'rectangle' && '矩形 (Rectangle)'}
                  {shapeType === 'polygon' && `正${sides}边形 (Polygon)`}
                </text>
              </svg>

              {/* 即时反馈 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-pink-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* 洞察分析 */}
            <motion.div
              key={analysis.insights.join('-')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg"
            >
              <h4 className="font-semibold text-pink-900 mb-2">🔍 图形洞察</h4>
              <div className="space-y-1 text-sm text-pink-800">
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
              <div className="mt-2 space-y-1 text-sm text-pink-700">
                {analysis.tips.map((tip, i) => (
                  <div key={i}>{tip}</div>
                ))}
              </div>
            </motion.div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• 切换图形类型，观察不同形状特征</li>
                <li>• 调整旋转角度，理解旋转对称性</li>
                <li>• 改变透明度，观察图层叠加效果</li>
                <li>• 多边形：尝试不同边数（3-12）</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 图形类型选择 */}
            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl border-2 border-pink-300">
              <h4 className="font-bold text-pink-900 mb-3 text-lg">🎭 图形类型</h4>
              
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'circle', label: '⭕ 圆形', desc: 'Circle' },
                  { value: 'ellipse', label: '🥚 椭圆', desc: 'Ellipse' },
                  { value: 'rectangle', label: '▭ 矩形', desc: 'Rectangle' },
                  { value: 'polygon', label: '⬡ 多边形', desc: 'Polygon' }
                ].map(shape => (
                  <button
                    key={shape.value}
                    onClick={() => {
                      setShapeType(shape.value as ShapeType);
                      handleParameterChange();
                    }}
                    className={`p-3 rounded-lg text-left transition-all ${
                      shapeType === shape.value
                        ? 'bg-pink-500 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-pink-50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{shape.label}</div>
                    <div className="text-xs opacity-75 mt-1">{shape.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 参数控制 */}
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-blue-900">大小</label>
                  <span className="text-blue-700 font-mono">{size}px</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="150"
                  step="5"
                  value={size}
                  onChange={(e) => {
                    setSize(parseInt(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>

              {shapeType !== 'circle' && (
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-purple-900">旋转角度</label>
                    <span className="text-purple-700 font-mono">{rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="15"
                    value={rotation}
                    onChange={(e) => {
                      setRotation(parseInt(e.target.value));
                      handleParameterChange();
                    }}
                    className="w-full"
                  />
                </div>
              )}

              {shapeType === 'polygon' && (
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-green-900">边数</label>
                    <span className="text-green-700 font-mono">{sides}</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="1"
                    value={sides}
                    onChange={(e) => {
                      setSides(parseInt(e.target.value));
                      handleParameterChange();
                    }}
                    className="w-full"
                  />
                  <div className="mt-2 text-xs text-green-800">
                    {sides === 3 && '△ 三角形'}
                    {sides === 4 && '□ 正方形'}
                    {sides === 5 && '⬠ 正五边形'}
                    {sides === 6 && '⬡ 正六边形'}
                    {sides > 6 && `正${sides}边形`}
                  </div>
                </div>
              )}

              <div className="p-4 bg-amber-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="font-semibold text-amber-900">透明度 (alpha)</label>
                  <span className="text-amber-700 font-mono">{alpha.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={alpha}
                  onChange={(e) => {
                    setAlpha(parseFloat(e.target.value));
                    handleParameterChange();
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* 颜色选择 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-3">🎨 颜色</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-indigo-800 mb-1 block">填充颜色 (facecolor)</label>
                  <input
                    type="color"
                    value={fillColor}
                    onChange={(e) => {
                      setFillColor(e.target.value);
                      handleParameterChange();
                    }}
                    className="w-full h-10 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-sm text-indigo-800 mb-1 block">边框颜色 (edgecolor)</label>
                  <input
                    type="color"
                    value={edgeColor}
                    onChange={(e) => {
                      setEdgeColor(e.target.value);
                      handleParameterChange();
                    }}
                    className="w-full h-10 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 理论说明 */}
        <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📚 Patches理论</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">什么是Patches？</div>
                <div className="text-sm text-slate-600">
                  Patches是matplotlib中的2D图形对象，每个patch代表一个几何形状。
                  通过ax.add_patch()添加到坐标轴。
                  <div className="mt-2 text-xs bg-slate-50 p-2 rounded font-mono">
                    from matplotlib.patches import Circle
                    <br/>
                    circle = Circle((0, 0), radius=1)
                    <br/>
                    ax.add_patch(circle)
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">常用参数</div>
                <div className="text-sm text-slate-600 text-xs">
                  • <strong>xy</strong>：中心坐标或左下角坐标
                  <br/>
                  • <strong>facecolor</strong>：填充颜色
                  <br/>
                  • <strong>edgecolor</strong>：边框颜色
                  <br/>
                  • <strong>alpha</strong>：透明度 (0-1)
                  <br/>
                  • <strong>linewidth</strong>：边框宽度
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">旋转对称性</div>
                <div className="text-sm text-slate-600">
                  • <strong>圆形</strong>：无限旋转对称
                  <br/>
                  • <strong>正n边形</strong>：n重旋转对称
                  <br/>
                  • <strong>矩形</strong>：2重旋转对称（180°）
                  <br/>
                  • <strong>椭圆</strong>：2重旋转对称
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-slate-800 mb-2">应用场景</div>
                <div className="text-sm text-slate-600 text-xs">
                  ✓ 数据可视化标注
                  <br/>
                  ✓ 误差带、置信区间
                  <br/>
                  ✓ 几何艺术创作
                  <br/>
                  ✓ 算法可视化（如最小二乘）
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-indigo-100 rounded text-sm text-indigo-900">
            <strong>🎯 学习目标</strong>：通过动手调整参数，理解patches的核心属性。
            观察不同图形的特征，建立几何形状的直觉。
          </div>
        </div>

        {/* Python代码教学 */}
        <div className="mt-4 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python绘图代码（基于Ch12原文）</div>
          <pre>{`# ===== 示例1：使用patches绘制基本几何形状 =====
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import matplotlib.lines as mlines

# 创建画布
fig, axs = plt.subplots(3, 3, figsize=(6, 6))

# 定义各种形状
artists = [
    mpatches.Circle((0, 0), 0.1, ec="none"),  # 圆形
    mpatches.Rectangle((-0.025, -0.05), 0.05, 0.1, ec="none"),  # 矩形
    mpatches.Wedge((0, 0), 0.1, 30, 270, ec="none"),  # 楔形
    mpatches.RegularPolygon((0, 0), 5, radius=0.1),  # 正五边形
    mpatches.Ellipse((0, 0), 0.2, 0.1),  # 椭圆
    mpatches.Arrow(-0.05, -0.05, 0.1, 0.1, width=0.1),  # 箭头
    mpatches.FancyBboxPatch((-0.025, -0.05), 0.05, 0.1, 
                           boxstyle="Round", pad=0.02),  # 圆角矩形
    mlines.Line2D([-0.06, 0.0, 0.1], [0.05, -0.05, 0.05], lw=5),  # 折线
]

# 绘制每个形状
for i, (ax, artist) in enumerate(zip(axs.flat, artists)):
    artist.set(color=plt.cm.hsv(i / len(artists)))
    ax.add_artist(artist)
    ax.set(title=type(artist).__name__,
          aspect=1, xlim=(-.2, .2), ylim=(-.2, .2))
    ax.set_axis_off()

plt.show()


# ===== 示例2：正圆及外切、内接正多边形 =====
from matplotlib.patches import RegularPolygon, Circle
import numpy as np

fig, axs = plt.subplots(nrows=1, ncols=4, figsize=(12, 3))

for num_vertices, ax in zip([4, 5, 6, 8], axs.ravel()):
    # 内接多边形（半径为1）
    polygon_inner = RegularPolygon((0, 0), numVertices=num_vertices,
                                  radius=1, alpha=0.2, edgecolor='k')
    ax.add_patch(polygon_inner)
    
    # 外切多边形（半径调整）
    polygon_outer = RegularPolygon((0, 0), numVertices=num_vertices,
                                  radius=1/np.cos(np.pi/num_vertices),
                                  alpha=0.2, edgecolor='k')
    ax.add_patch(polygon_outer)
    
    # 正圆
    circle = Circle((0, 0), radius=1, facecolor='none', edgecolor='k')
    ax.add_patch(circle)
    
    ax.set_xlim(-1.5, 1.5)
    ax.set_ylim(-1.5, 1.5)
    ax.set_aspect('equal')
    ax.axis('off')
    ax.set_title(f'{num_vertices}边形')

plt.show()


# 💡 关键学习点：
# 1. mpatches模块提供丰富的几何形状
# 2. Circle, Rectangle, Polygon等基本形状
# 3. RegularPolygon的radius参数控制外接圆半径
# 4. 内接多边形半径 = r，外切多边形半径 = r/cos(π/n)
# 5. set_aspect('equal')保持纵横比`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatchesLab;
