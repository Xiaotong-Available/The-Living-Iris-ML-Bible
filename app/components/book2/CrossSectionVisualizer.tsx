'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const CrossSectionVisualizer: React.FC = () => {
  const [sectionType, setSectionType] = useState<'xy' | 'xz' | 'yz'>('xy');
  const [sectionLevel, setSectionLevel] = useState(0);
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(-120);
  const [showPlane, setShowPlane] = useState(true);

  // MATLAB peaks function
  const peaksFunction = (x: number, y: number) => {
    const term1 = 3 * Math.pow(1 - x, 2) * Math.exp(-Math.pow(x, 2) - Math.pow(y + 1, 2));
    const term2 = -10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-Math.pow(x, 2) - Math.pow(y, 2));
    const term3 = -1 / 3 * Math.exp(-Math.pow(x + 1, 2) - Math.pow(y, 2));
    return term1 + term2 + term3;
  };

  const generateSurfaceData = () => {
    const resolution = 30;
    const points: Array<{ x: number; y: number; z: number }> = [];
    
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const x = -3 + (i * 6) / resolution;
        const y = -3 + (j * 6) / resolution;
        const z = peaksFunction(x, y);
        points.push({ x, y, z });
      }
    }
    
    return { points, resolution };
  };

  const generateCrossSection = () => {
    const points: Array<{ x: number; y: number; z: number }> = [];
    const numPoints = 100;
    
    for (let i = 0; i <= numPoints; i++) {
      const t = -3 + (i * 6) / numPoints;
      let x, y, z;
      
      if (sectionType === 'xy') {
        // 平行于xy平面，固定z
        x = t;
        y = -3 + ((i % 10) * 6) / 10; // 简化显示
        z = sectionLevel;
      } else if (sectionType === 'xz') {
        // 平行于xz平面，固定y
        x = t;
        y = sectionLevel;
        z = peaksFunction(x, y);
      } else {
        // 平行于yz平面，固定x
        x = sectionLevel;
        y = t;
        z = peaksFunction(x, y);
      }
      
      points.push({ x, y, z });
    }
    
    return points;
  };

  const project3DTo2D = (x: number, y: number, z: number) => {
    const azimRad = (azimuth * Math.PI) / 180;
    const elevRad = (elevation * Math.PI) / 180;
    
    const cosAz = Math.cos(azimRad);
    const sinAz = Math.sin(azimRad);
    const cosEl = Math.cos(elevRad);
    const sinEl = Math.sin(elevRad);
    
    const x2 = -sinAz * x + cosAz * y;
    const y2 = -cosAz * sinEl * x - sinAz * sinEl * y + cosEl * z;
    
    return { x: x2, y: y2 };
  };

  const surfaceData = generateSurfaceData();
  const crossSectionData = generateCrossSection();

  // 生成剖切平面的四个角点
  const generatePlaneCorners = () => {
    if (sectionType === 'xy') {
      return [
        { x: -3, y: -3, z: sectionLevel },
        { x: 3, y: -3, z: sectionLevel },
        { x: 3, y: 3, z: sectionLevel },
        { x: -3, y: 3, z: sectionLevel }
      ];
    } else if (sectionType === 'xz') {
      return [
        { x: -3, y: sectionLevel, z: -8 },
        { x: 3, y: sectionLevel, z: -8 },
        { x: 3, y: sectionLevel, z: 8 },
        { x: -3, y: sectionLevel, z: 8 }
      ];
    } else {
      return [
        { x: sectionLevel, y: -3, z: -8 },
        { x: sectionLevel, y: 3, z: -8 },
        { x: sectionLevel, y: 3, z: 8 },
        { x: sectionLevel, y: -3, z: 8 }
      ];
    }
  };

  const planeCorners = generatePlaneCorners();

  return (
    <Card className="w-full shadow-xl border-2 border-rose-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-rose-900 mb-2">
            ✂️ 剖面线可视化器
          </h3>
          <p className="text-rose-700 text-sm">
            沿不同方向切割曲面 · 观察横截面和纵切面特征
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-200 -150 400 300">
                {/* 绘制曲面网格 */}
                {Array.from({ length: surfaceData.resolution + 1 }).map((_, i) => {
                  const rowPoints: Array<{ x: number; y: number }> = [];
                  for (let j = 0; j <= surfaceData.resolution; j++) {
                    const point = surfaceData.points[i * (surfaceData.resolution + 1) + j];
                    const proj = project3DTo2D(point.x, point.y, point.z);
                    rowPoints.push({ x: proj.x * 30, y: -proj.y * 30 });
                  }
                  return (
                    <path
                      key={`row-${i}`}
                      d={rowPoints.map((p, idx) => idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="0.3"
                      opacity="0.4"
                    />
                  );
                })}

                {/* 绘制剖切平面 */}
                {showPlane && (() => {
                  const projCorners = planeCorners.map(c => project3DTo2D(c.x, c.y, c.z));
                  return (
                    <path
                      d={`M ${projCorners[0].x * 30} ${-projCorners[0].y * 30} 
                         L ${projCorners[1].x * 30} ${-projCorners[1].y * 30}
                         L ${projCorners[2].x * 30} ${-projCorners[2].y * 30}
                         L ${projCorners[3].x * 30} ${-projCorners[3].y * 30} Z`}
                      fill="#3b82f6"
                      opacity="0.15"
                      stroke="#3b82f6"
                      strokeWidth="1.5"
                    />
                  );
                })()}

                {/* 绘制剖面线（仅在xz和yz模式） */}
                {(sectionType === 'xz' || sectionType === 'yz') && (
                  <path
                    d={crossSectionData.map((point, i) => {
                      const proj = project3DTo2D(point.x, point.y, point.z);
                      return i === 0 ? `M ${proj.x * 30} ${-proj.y * 30}` : `L ${proj.x * 30} ${-proj.y * 30}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3"
                  />
                )}

                {/* 绘制等高线（在xy模式） */}
                {sectionType === 'xy' && (() => {
                  const contourPoints: Array<{ x: number; y: number }> = [];
                  for (let i = 0; i <= 50; i++) {
                    for (let j = 0; j <= 50; j++) {
                      const x = -3 + (i * 6) / 50;
                      const y = -3 + (j * 6) / 50;
                      const z = peaksFunction(x, y);
                      
                      if (Math.abs(z - sectionLevel) < 0.3) {
                        const proj = project3DTo2D(x, y, z);
                        contourPoints.push({ x: proj.x * 30, y: -proj.y * 30 });
                      }
                    }
                  }
                  
                  return contourPoints.map((p, idx) => (
                    <circle key={idx} cx={p.x} cy={p.y} r="1.5" fill="#ef4444" />
                  ));
                })()}
              </svg>
              
              <div className="mt-3 text-center text-xs text-slate-600">
                剖切方向: {sectionType === 'xy' ? '平行于XY平面 (固定Z)' : sectionType === 'xz' ? '平行于XZ平面 (固定Y)' : '平行于YZ平面 (固定X)'}
              </div>
            </div>

            {/* 显示控制 */}
            <div className="mt-4">
              <button
                onClick={() => setShowPlane(!showPlane)}
                className={`w-full px-4 py-2 rounded-lg font-semibold transition-colors ${
                  showPlane ? 'bg-blue-500 text-white' : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {showPlane ? '✓ 显示剖切平面' : '○ 显示剖切平面'}
              </button>
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* 剖切方向 */}
            <div className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border-2 border-rose-300">
              <h4 className="font-bold text-rose-900 mb-3">📐 剖切方向</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'xy', label: '平行XY平面', desc: '横截面 (固定Z)' },
                  { value: 'xz', label: '平行XZ平面', desc: '纵切面 (固定Y)' },
                  { value: 'yz', label: '平行YZ平面', desc: '纵切面 (固定X)' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setSectionType(type.value as 'xy' | 'xz' | 'yz');
                      setSectionLevel(0);
                    }}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      sectionType === type.value
                        ? 'bg-rose-500 text-white shadow-lg'
                        : 'bg-white hover:bg-rose-50'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 剖切位置 */}
            <div className="p-3 bg-red-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>
                  {sectionType === 'xy' ? 'Z位置' : sectionType === 'xz' ? 'Y位置' : 'X位置'}
                </span>
                <span className="font-mono">{sectionLevel.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={sectionType === 'xy' ? '-8' : '-3'}
                max={sectionType === 'xy' ? '8' : '3'}
                step="0.5"
                value={sectionLevel}
                onChange={(e) => setSectionLevel(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-red-700 mt-1">
                调整剖切面的位置
              </div>
            </div>

            {/* 视角控制 */}
            <div className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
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
                  onChange={(e) => setElevation(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex justify-between mb-1 text-sm">
                  <span>方位角</span>
                  <span className="font-mono">{azimuth}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="15"
                  value={azimuth}
                  onChange={(e) => setAzimuth(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* 剖面说明 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📊 剖面类型</h4>
              <div className="text-xs text-amber-800 space-y-2">
                <div><strong>横截面</strong>：平行于XY平面</div>
                <div className="ml-2">固定Z值，观察XY平面上的等高线</div>
                <div className="mt-2"><strong>纵切面</strong>：平行于XZ或YZ</div>
                <div className="ml-2">固定X或Y值，观察曲面剖面</div>
              </div>
            </div>

            {/* 学习要点 */}
            <div className="p-4 bg-cyan-50 rounded-lg">
              <h4 className="font-semibold text-cyan-900 mb-2">💡 学习要点</h4>
              <ul className="text-xs text-cyan-800 space-y-1">
                <li>• 剖面揭示曲面内部结构</li>
                <li>• 等高线：同高度点的连线</li>
                <li>• 切面曲线：局部形态分析</li>
                <li>• 辅助理解复杂三维形状</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`# 生成曲面数据
xx, yy = np.meshgrid(np.linspace(-3, 3, 121), np.linspace(-3, 3, 121))
ff = peaks_function(xx, yy)

fig, ax = plt.subplots(subplot_kw={'projection': '3d'})

# 绘制网格曲面
ax.plot_wireframe(xx, yy, ff, color=[0.6, 0.6, 0.6], 
                 rstride=5, cstride=5, linewidth=0.25)

${sectionType === 'xy' ? `# 平行于XY平面的剖面（横截面）
z_level = ${sectionLevel}
xx_, yy_ = np.meshgrid(np.linspace(-3, 3, 2), np.linspace(-3, 3, 2))
zz_ = np.zeros_like(xx_) + z_level

# 绘制剖切平面
ax.plot_surface(xx_, yy_, zz_, color='b', alpha=0.1)

# 绘制等高线
ax.contour(xx, yy, ff, levels=[z_level], colors='r', linewidths=1)` 
: sectionType === 'xz' ? `# 平行于XZ平面的剖面（纵切面）
y_level = ${sectionLevel}
xx_, zz_ = np.meshgrid(np.linspace(-3, 3, 2), np.linspace(-8, 8, 2))

# 绘制剖切平面
ax.plot_surface(xx_, xx_*0 + y_level, zz_, color='b', alpha=0.1)

# 绘制剖面线
x_array = np.linspace(-3, 3, 101)
y_array = x_array*0 + y_level
ax.plot(x_array, y_array, peaks_function(x_array, y_array), color='r', lw=1)`
: `# 平行于YZ平面的剖面（纵切面）
x_level = ${sectionLevel}
yy_, zz_ = np.meshgrid(np.linspace(-3, 3, 2), np.linspace(-8, 8, 2))

# 绘制剖切平面
ax.plot_surface(yy_*0 + x_level, yy_, zz_, color='b', alpha=0.1)

# 绘制剖面线
y_array = np.linspace(-3, 3, 101)
x_array = y_array*0 + x_level
ax.plot(x_array, y_array, peaks_function(x_array, y_array), color='r', lw=1)`}

ax.view_init(azim=${azimuth}, elev=${elevation})
ax.set_proj_type('ortho')
plt.show()

# 💡 应用场景：
# - 分析复杂曲面的局部特征
# - CT/MRI医学成像的切片分析
# - 地质勘探的剖面图
# - 工程设计的截面分析`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default CrossSectionVisualizer;
