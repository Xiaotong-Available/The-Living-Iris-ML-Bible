'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const SpiralLineAnimator: React.FC = () => {
  const [spiralType, setSpiralType] = useState<'expanding' | 'conical'>('expanding');
  const [rotations, setRotations] = useState(24);
  const [elevation, setElevation] = useState(30);
  const [azimuth, setAzimuth] = useState(-135);
  const [animationProgress, setAnimationProgress] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setAnimationProgress(prev => {
          if (prev >= 1) {
            setIsAnimating(false);
            return 1;
          }
          return prev + 0.01;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isAnimating]);

  const generateSpiralData = () => {
    const numPoints = Math.floor(1000 * animationProgress);
    const theta = Array.from({ length: numPoints }, (_, i) => 
      (-rotations * Math.PI + i * (2 * rotations * Math.PI) / 1000)
    );
    const z = Array.from({ length: numPoints }, (_, i) => 
      -2 + (i * 4) / 1000
    );
    
    const points = theta.map((t, i) => {
      const r = spiralType === 'expanding' ? z[i]**2 + 1 : z[i] + 2;
      return {
        x: r * Math.sin(t),
        y: r * Math.cos(t),
        z: z[i]
      };
    });
    
    return points;
  };

  const spiralData = generateSpiralData();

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

  const handleReset = () => {
    setAnimationProgress(0);
    setIsAnimating(true);
  };

  return (
    <Card className="w-full shadow-xl border-2 border-cyan-200">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-cyan-900 mb-2">
            🌀 三维螺旋线动画器
          </h3>
          <p className="text-cyan-700 text-sm">
            参数方程生成的三维螺旋曲线 · 动态展示线图生成过程
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 可视化区域 */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border-2 border-slate-200">
              <svg width="100%" height="500" viewBox="-150 -150 300 300">
                {/* 坐标轴 */}
                <line x1="-120" y1="0" x2="120" y2="0" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2,2" />
                
                {/* 绘制螺旋线 */}
                {spiralData.length > 1 && (
                  <path
                    d={spiralData.map((point, i) => {
                      const proj = project3DTo2D(point.x, point.y, point.z);
                      const x = proj.x * 30;
                      const y = -proj.y * 30;
                      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="url(#spiralGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}
                
                {/* 当前点 */}
                {spiralData.length > 0 && animationProgress < 1 && (
                  <circle
                    cx={project3DTo2D(spiralData[spiralData.length - 1].x, spiralData[spiralData.length - 1].y, spiralData[spiralData.length - 1].z).x * 30}
                    cy={-project3DTo2D(spiralData[spiralData.length - 1].x, spiralData[spiralData.length - 1].y, spiralData[spiralData.length - 1].z).y * 30}
                    r="4"
                    fill="#f59e0b"
                  />
                )}
                
                {/* 渐变定义 */}
                <defs>
                  <linearGradient id="spiralGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0891b2" />
                    <stop offset="50%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              
              <div className="mt-3 text-center text-xs text-slate-600">
                进度: {(animationProgress * 100).toFixed(0)}%
              </div>
            </div>

            {/* 控制按钮 */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleReset}
                disabled={isAnimating}
                className="flex-1 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors"
              >
                {isAnimating ? '绘制中...' : '重新绘制'}
              </button>
              <button
                onClick={() => setAnimationProgress(1)}
                className="flex-1 px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
              >
                完整显示
              </button>
            </div>
          </div>

          {/* 参数控制 */}
          <div className="space-y-4">
            {/* 螺旋类型 */}
            <div className="p-4 bg-gradient-to-br from-cyan-50 to-sky-50 rounded-xl border-2 border-cyan-300">
              <h4 className="font-bold text-cyan-900 mb-3">🌊 螺旋类型</h4>
              
              <div className="space-y-2">
                {[
                  { value: 'expanding', label: '扩张型', desc: 'r = z² + 1' },
                  { value: 'conical', label: '圆锥型', desc: 'r = z + 2' }
                ].map(type => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setSpiralType(type.value as 'expanding' | 'conical');
                      setAnimationProgress(1);
                    }}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      spiralType === type.value
                        ? 'bg-cyan-500 text-white shadow-lg'
                        : 'bg-white hover:bg-cyan-50'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-xs opacity-75 mt-1 font-mono">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 旋转圈数 */}
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between mb-1 text-sm">
                <span>旋转圈数</span>
                <span className="font-mono">{rotations}</span>
              </div>
              <input
                type="range"
                min="1"
                max="48"
                step="1"
                value={rotations}
                onChange={(e) => {
                  setRotations(parseInt(e.target.value));
                  setAnimationProgress(1);
                }}
                className="w-full"
              />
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

            {/* 参数方程 */}
            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">📐 参数方程</h4>
              <div className="text-xs text-amber-800 space-y-1 font-mono bg-white p-2 rounded">
                <div>x = r · sin(θ)</div>
                <div>y = r · cos(θ)</div>
                <div>z = z(t)</div>
                <div className="mt-2 font-sans">
                  {spiralType === 'expanding' 
                    ? 'r = z² + 1 （半径随高度平方增长）'
                    : 'r = z + 2 （半径线性增长）'
                  }
                </div>
              </div>
            </div>

            {/* 学习要点 */}
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">💡 学习要点</h4>
              <ul className="text-xs text-green-800 space-y-1">
                <li>• plot3D()绘制三维曲线</li>
                <li>• 参数方程生成复杂曲线</li>
                <li>• θ控制旋转，z控制高度</li>
                <li>• r控制半径变化规律</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Python代码参考 */}
        <div className="mt-6 p-4 bg-slate-800 text-green-400 rounded-xl text-xs overflow-x-auto">
          <div className="font-bold mb-2 text-white">📚 Python实现参考</div>
          <pre>{`# 螺旋线参数方程
theta = np.linspace(-${rotations} * np.pi, ${rotations} * np.pi, 1000)
z = np.linspace(-2, 2, 1000)
r = ${spiralType === 'expanding' ? 'z**2 + 1' : 'z + 2'}  # 半径变化规律

x = r * np.sin(theta)
y = r * np.cos(theta)

# 绘制三维线图
fig = plt.figure(figsize=(5, 5))
ax = fig.add_subplot(projection='3d')
ax.plot(x, y, z)
ax.set_proj_type('ortho')
plt.show()`}</pre>
        </div>
      </CardContent>
    </Card>
  );
};

export default SpiralLineAnimator;
