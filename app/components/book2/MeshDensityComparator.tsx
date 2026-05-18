'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const MeshDensityComparator: React.FC = () => {
  const [meshDensity, setMeshDensity] = useState(21);
  const [showSurface, setShowSurface] = useState(true);
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(-135);

  // MATLAB peaks function
  const peaksFunction = (x: number, y: number) => {
    const term1 = 3 * Math.pow(1 - x, 2) * Math.exp(-Math.pow(x, 2) - Math.pow(y + 1, 2));
    const term2 = -10 * (x / 5 - Math.pow(x, 3) - Math.pow(y, 5)) * Math.exp(-Math.pow(x, 2) - Math.pow(y, 2));
    const term3 = -1 / 3 * Math.exp(-Math.pow(x + 1, 2) - Math.pow(y, 2));
    return term1 + term2 + term3;
  };

  const generateMeshData = () => {
    const points: Array<{ x: number; y: number; z: number }> = [];
    const step = 6 / (meshDensity - 1);

    for (let i = 0; i < meshDensity; i++) {
      for (let j = 0; j < meshDensity; j++) {
        const x = -3 + i * step;
        const y = -3 + j * step;
        const z = showSurface ? peaksFunction(x, y) : 0;
        points.push({ x, y, z });
      }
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

  const meshData = generateMeshData();

  // 生成网格线
  const generateGridLines = () => {
    const lines: Array<Array<{ x: number; y: number }>> = [];

    // 横向线
    for (let i = 0; i < meshDensity; i++) {
      const line: Array<{ x: number; y: number }> = [];
      for (let j = 0; j < meshDensity; j++) {
        const point = meshData[i * meshDensity + j];
        const proj = project3DTo2D(point.x, point.y, point.z);
        line.push({ x: proj.x * 30, y: -proj.y * 30 });
      }
      lines.push(line);
    }

    // 纵向线
    for (let j = 0; j < meshDensity; j++) {
      const line: Array<{ x: number; y: number }> = [];
      for (let i = 0; i < meshDensity; i++) {
        const point = meshData[i * meshDensity + j];
        const proj = project3DTo2D(point.x, point.y, point.z);
        line.push({ x: proj.x * 30, y: -proj.y * 30 });
      }
      lines.push(line);
    }

    return lines;
  };

  const gridLines = generateGridLines();

  return (
    <Card className="w-full shadow-xl border-2 border-indigo-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-indigo-900 mb-2">
            🕸️ 网格密度对比器
          </h3>
          <p className="text-indigo-700 text-sm">
            调整网格密度观察曲面精细程度 · 理解meshgrid的作用
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-200 -150 400 300">
                {/* 坐标轴 */}
                <line x1="-180" y1="0" x2="180" y2="0" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                <line x1="0" y1="-130" x2="0" y2="130" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                
                {/* 绘制网格线 */}
                {gridLines.map((line, lineIdx) => (
                  <path
                    key={lineIdx}
                    d={line.map((p, i) => i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(' ')}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="0.5"
                    opacity="0.6"
                  />
                ))}
                
                {/* 绘制网格交点 */}
                {meshData.map((point, idx) => {
                  const proj = project3DTo2D(point.x, point.y, point.z);
                  return (
                    <circle
                      key={idx}
                      cx={proj.x * 30}
                      cy={-proj.y * 30}
                      r="1.5"
                      fill="#4f46e5"
                    />
                  );
                })}
              </svg>
              
              <div className="mt-3 text-center text-xs text-slate-600">
                网格点数: {meshDensity} × {meshDensity} = {meshDensity * meshDensity} 个点
              </div>
            </div>

            {/* 预设密度 */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                { label: '粗糙', value: 11 },
                { label: '中等', value: 21 },
                { label: '精细', value: 51 },
                { label: '极细', value: 101 }
              ].map(preset => (
                <button
                  key={preset.value}
                  onClick={() => setMeshDensity(preset.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    meshDensity === preset.value
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* 显示模式 */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl border-2 border-indigo-300">
              <h4 className="font-bold text-indigo-900 mb-3">📊 显示模式</h4>
              
              <div className="space-y-2">
                {[
                  { value: false, label: '平面网格', desc: 'z = 0' },
                  { value: true, label: 'Peaks曲面', desc: 'z = f(x,y)' }
                ].map(mode => (
                  <button
                    key={mode.label}
                    onClick={() => setShowSurface(mode.value)}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      showSurface === mode.value
                        ? 'bg-indigo-500 text-white shadow-lg'
                        : 'bg-white hover:bg-indigo-50'
                    }`}
                  >
                    <div className="font-semibold">{mode.label}</div>
                    <div className="text-xs opacity-75 mt-1">{mode.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 网格密度滑块 */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>网格密度</span>
                <span className="font-mono">{meshDensity}</span>
              </div>
              <input
                type="range"
                min="5"
                max="101"
                step="2"
                value={meshDensity}
                onChange={(e) => setMeshDensity(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-blue-700 mt-1">
                <span>粗糙</span>
                <span>精细</span>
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

            {/* 网格说明 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 网格原理</h4>
              <div className="text-xs text-amber-800 space-y-1">
                <div>• meshgrid生成XY坐标网格</div>
                <div>• 密度越高，曲面越平滑</div>
                <div>• 但计算量也随之增加</div>
                <div>• 需要权衡精度和性能</div>
              </div>
            </div>

            {/* 密度对比 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">💡 观察要点</h4>
              <ul className="text-xs text-green-800 space-y-1">
                <li>• 11×11：网格粗糙，看到棱角</li>
                <li>• 21×21：中等精度，常用配置</li>
                <li>• 51×51：较精细，曲面平滑</li>
                <li>• 101×101：极精细，计算量大</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`# 网格生成
num = ${meshDensity}  # 网格密度
x_array = np.linspace(-3, 3, num)
y_array = np.linspace(-3, 3, num)
xx, yy = np.meshgrid(x_array, y_array)

# MATLAB peaks函数
f_xy = 3*(1-x)**2*exp(-(x**2) - (y+1)**2) \\
    - 10*(x/5 - x**3 - y**5)*exp(-x**2-y**2) \\
    - 1/3*exp(-(x+1)**2 - y**2)

# 计算Z值
zz = ${showSurface ? 'f_xy(xx, yy)' : 'xx * 0  # 平面'}

# 绘制网格曲面
fig, ax = plt.subplots(subplot_kw={'projection': '3d'})
ax.plot_wireframe(xx, yy, zz, color=[0.5, 0.5, 0.5], linewidth=0.25)
ax.set_proj_type('ortho')
ax.view_init(azim=${azimuth}, elev=${elevation})
plt.show()

# 💡 网格密度影响：
# - 太稀疏：曲面不平滑，有明显棱角
# - 适中：平滑且计算快速（通常用21-51）
# - 太密集：计算慢，内存占用大`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default MeshDensityComparator;
