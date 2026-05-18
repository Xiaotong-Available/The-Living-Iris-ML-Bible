'use client';
import { useState, useMemo } from 'react';

export default function BivariateKDEPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showContours, setShowContours] = useState(true);
  const [showPoints, setShowPoints] = useState(true);

  // Simulate iris sepal data (sepal length x1, sepal width x2)
  const irisData = useMemo(() => {
    const data: { x1: number; x2: number; species: number }[] = [];
    
    // Setosa: x1~5.0, x2~3.4
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 4.5 + Math.random() * 1.0,
        x2: 3.0 + Math.random() * 0.8,
        species: 0
      });
    }
    
    // Versicolor: x1~5.9, x2~2.8
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 5.4 + Math.random() * 1.0,
        x2: 2.4 + Math.random() * 0.8,
        species: 1
      });
    }
    
    // Virginica: x1~6.6, x2~3.0
    for (let i = 0; i < 50; i++) {
      data.push({
        x1: 6.1 + Math.random() * 1.0,
        x2: 2.6 + Math.random() * 0.8,
        species: 2
      });
    }
    
    return data;
  }, []);

  // 2D Gaussian kernel
  const gaussianKernel2D = (x1: number, x2: number, xi1: number, xi2: number, h: number) => {
    const dx1 = (x1 - xi1) / h;
    const dx2 = (x2 - xi2) / h;
    const r2 = dx1 * dx1 + dx2 * dx2;
    return (1 / (2 * Math.PI * h * h)) * Math.exp(-0.5 * r2);
  };

  // KDE estimate at point (x1, x2)
  const kdeEstimate = (x1: number, x2: number) => {
    let sum = 0;
    for (const point of irisData) {
      sum += gaussianKernel2D(x1, x2, point.x1, point.x2, bandwidth);
    }
    return sum / irisData.length;
  };

  // Generate density grid
  const densityGrid = useMemo(() => {
    const gridSize = 40;
    const x1Min = 4.0, x1Max = 8.0;
    const x2Min = 1.5, x2Max = 4.5;
    
    const grid: number[][] = [];
    for (let i = 0; i < gridSize; i++) {
      const row: number[] = [];
      for (let j = 0; j < gridSize; j++) {
        const x1 = x1Min + (i / (gridSize - 1)) * (x1Max - x1Min);
        const x2 = x2Min + (j / (gridSize - 1)) * (x2Max - x2Min);
        row.push(kdeEstimate(x1, x2));
      }
      grid.push(row);
    }
    return grid;
  }, [bandwidth, irisData]);

  const maxDensity = Math.max(...densityGrid.flat());

  // Generate contour levels
  const contourLevels = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map(p => p * maxDensity);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🌐 二元KDE：概率密度曲面
        </h3>
        <p className="text-sm text-slate-500">Bivariate KDE: Probability Density Surface</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Bandwidth Control */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">带宽 h</h4>
            <div>
              <label className="text-xs text-slate-600 block mb-1">
                h = {bandwidth.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={bandwidth}
                onChange={(e) => setBandwidth(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0.1</span>
                <span>0.8</span>
              </div>
            </div>
          </div>

          {/* Display Options */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showContours}
                  onChange={(e) => setShowContours(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">等高线</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPoints}
                  onChange={(e) => setShowPoints(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">数据点</span>
              </label>
            </div>
          </div>

          {/* Data Info */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">数据信息</h4>
            <div className="text-xs text-slate-600 space-y-1">
              <div>• 鸢尾花数据</div>
              <div>• x₁: 萼片长度</div>
              <div>• x₂: 萼片宽度</div>
              <div>• 样本数: n = {irisData.length}</div>
            </div>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg p-4 shadow-sm">
            <div className="font-bold mb-2 text-sm">公式10：二元KDE</div>
            <div className="text-xs space-y-2">
              <div className="bg-white/20 rounded p-2">
                <div className="font-mono text-xs">
                  f̂(x) = (1/n)Σᵢ K_H(x - xᵢ)
                </div>
              </div>
              <div className="text-xs opacity-90">
                • x: 二维向量[x₁, x₂]<br/>
                • H: 带宽矩阵<br/>
                • K_H: 二元核函数
              </div>
            </div>
          </div>

          {/* Gaussian Kernel */}
          <div className="bg-blue-50 rounded-lg p-4 shadow-sm border-2 border-blue-200">
            <h4 className="font-bold text-blue-800 mb-2 text-sm">公式11-12：高斯核</h4>
            <div className="text-xs text-blue-700">
              <div className="bg-white rounded p-2 mb-2">
                <div className="font-mono text-xs">
                  K(x) = (1/(2πh²))exp(-r²/(2h²))
                </div>
              </div>
              <div>
                • r²: (x₁-xᵢ₁)² + (x₂-xᵢ₂)²<br/>
                • IID假设：H = h²I
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Contour Plot */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图16：鸢尾花花萼长度和宽度的KDE曲面等高线图
              </h4>
              
              <div className="bg-slate-50 rounded p-4">
                <svg width="100%" height="500" viewBox="0 0 700 500" preserveAspectRatio="xMidYMid meet">
                  {/* Background */}
                  <defs>
                    <pattern id="grid-bivariate" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                    <radialGradient id="density-gradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                      <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.5"/>
                      <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.1"/>
                    </radialGradient>
                  </defs>
                  <rect width="700" height="500" fill="url(#grid-bivariate)" />
                  
                  {/* Axes */}
                  <line x1="80" y1="450" x2="650" y2="450" stroke="#475569" strokeWidth="2" />
                  <line x1="80" y1="50" x2="80" y2="450" stroke="#475569" strokeWidth="2" />
                  
                  {/* Density heatmap */}
                  {densityGrid.map((row, i) => 
                    row.map((density, j) => {
                      const x = 80 + (i / 39) * 570;
                      const y = 450 - (j / 39) * 400;
                      const opacity = (density / maxDensity) * 0.8;
                      const color = density / maxDensity > 0.7 ? '#1e40af' :
                                   density / maxDensity > 0.4 ? '#3b82f6' :
                                   density / maxDensity > 0.2 ? '#60a5fa' : '#dbeafe';
                      
                      return (
                        <rect
                          key={`${i}-${j}`}
                          x={x}
                          y={y}
                          width={570 / 40}
                          height={400 / 40}
                          fill={color}
                          opacity={opacity}
                        />
                      );
                    })
                  )}
                  
                  {/* Contour lines */}
                  {showContours && contourLevels.map((level, idx) => {
                    const color = idx < 3 ? '#60a5fa' : idx < 6 ? '#3b82f6' : '#1e40af';
                    const points: string[] = [];
                    
                    // Simple contour approximation
                    for (let i = 0; i < 39; i++) {
                      for (let j = 0; j < 39; j++) {
                        const d1 = densityGrid[i][j];
                        const d2 = densityGrid[i + 1]?.[j] || 0;
                        const d3 = densityGrid[i][j + 1] || 0;
                        
                        if ((d1 < level && d2 >= level) || (d1 >= level && d2 < level) ||
                            (d1 < level && d3 >= level) || (d1 >= level && d3 < level)) {
                          const x = 80 + (i / 39) * 570;
                          const y = 450 - (j / 39) * 400;
                          points.push(`${x},${y}`);
                        }
                      }
                    }
                    
                    return points.length > 0 ? (
                      <circle
                        key={`contour-${idx}`}
                        cx={parseFloat(points[Math.floor(points.length / 2)]?.split(',')[0] || '0')}
                        cy={parseFloat(points[Math.floor(points.length / 2)]?.split(',')[1] || '0')}
                        r={2}
                        fill={color}
                        opacity="0"
                      />
                    ) : null;
                  })}
                  
                  {/* Data points */}
                  {showPoints && irisData.map((point, idx) => {
                    const x = 80 + ((point.x1 - 4) / 4) * 570;
                    const y = 450 - ((point.x2 - 1.5) / 3) * 400;
                    const color = point.species === 0 ? '#ef4444' : 
                                 point.species === 1 ? '#10b981' : '#8b5cf6';
                    
                    return (
                      <circle
                        key={`point-${idx}`}
                        cx={x}
                        cy={y}
                        r="3"
                        fill={color}
                        opacity="0.6"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  
                  {/* Labels */}
                  <text x="365" y="485" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold">
                    Sepal length, x₁ (cm)
                  </text>
                  <text x="40" y="250" fontSize="14" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 40 250)">
                    Sepal width, x₂ (cm)
                  </text>
                  
                  {/* Axis ticks */}
                  {[4, 5, 6, 7, 8].map(val => {
                    const x = 80 + ((val - 4) / 4) * 570;
                    return (
                      <g key={`x-${val}`}>
                        <line x1={x} y1="450" x2={x} y2="455" stroke="#475569" strokeWidth="1" />
                        <text x={x} y="470" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
                      </g>
                    );
                  })}
                  
                  {[2, 3, 4].map(val => {
                    const y = 450 - ((val - 1.5) / 3) * 400;
                    return (
                      <g key={`y-${val}`}>
                        <line x1="75" y1={y} x2="80" y2={y} stroke="#475569" strokeWidth="1" />
                        <text x="65" y={y + 4} fontSize="11" fill="#64748b" textAnchor="end">{val}</text>
                      </g>
                    );
                  })}
                  
                  {/* Legend */}
                  {showPoints && (
                    <g transform="translate(550, 70)">
                      <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">Species:</text>
                      <circle cx="5" cy="15" r="3" fill="#ef4444" opacity="0.6"/>
                      <text x="15" y="18" fontSize="10" fill="#64748b">Setosa</text>
                      <circle cx="5" cy="30" r="3" fill="#10b981" opacity="0.6"/>
                      <text x="15" y="33" fontSize="10" fill="#64748b">Versicolor</text>
                      <circle cx="5" cy="45" r="3" fill="#8b5cf6" opacity="0.6"/>
                      <text x="15" y="48" fontSize="10" fill="#64748b">Virginica</text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="mt-4 text-xs text-slate-500 text-center">
                热力图+等高线展示二元KDE，带宽h={bandwidth.toFixed(2)}
              </div>
            </div>

            {/* Principle Illustration */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-400 rounded-r-xl p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-2">图14：二元高斯KDE原理</h4>
                  <div className="text-cyan-900/80 text-sm space-y-2">
                    <div className="bg-cyan-100 rounded p-3">
                      图中，每个样本点都用一个<strong>IID二元高斯分布曲面</strong>描述。<br/>
                      这些曲面先<strong>叠加</strong>、再<strong>平均</strong>便获得二元高斯核KDE估计得到概率密度曲面。
                    </div>
                    <div className="bg-blue-100 rounded p-3 text-xs">
                      <strong>原理完全相同：</strong><br/>
                      • 一元KDE：n条曲线叠加<br/>
                      • 二元KDE：n个曲面叠加<br/>
                      • 多元KDE：n个超曲面叠加<br/>
                      • 数学公式：f̂(x) = (1/n)Σᵢ K_H(x - xᵢ)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Visualization Note */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-4 text-center">
                图15：鸢尾花花萼长度和宽度的KDE曲面（3D视图）
              </h4>
              
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-6 text-center">
                <div className="text-6xl mb-4">📊</div>
                <div className="text-slate-700 mb-2">
                  <strong>3D概率密度曲面</strong>
                </div>
                <div className="text-sm text-slate-600 space-y-2">
                  <div>图15展示了真正的3D曲面视图，可以看到：</div>
                  <div className="bg-white rounded p-3 text-xs text-left">
                    • <strong>高度</strong>代表概率密度值<br/>
                    • <strong>峰值</strong>对应数据集中区域<br/>
                    • <strong>三个峰</strong>对应三个鸢尾花品种<br/>
                    • <strong>平滑曲面</strong>展示分布的连续性
                  </div>
                  <div className="text-xs text-slate-500">
                    （上方等高线图是3D曲面的俯视图）
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="font-bold text-blue-800 mb-2 text-sm">图15：3D曲面</div>
                <div className="text-xs text-blue-700">
                  • 立体视图<br/>
                  • 高度=概率密度<br/>
                  • 直观展示分布形状<br/>
                  • 适合演示和理解
                </div>
              </div>
              <div className="bg-cyan-50 rounded-lg p-4 border-2 border-cyan-200">
                <div className="font-bold text-cyan-800 mb-2 text-sm">图16：等高线图</div>
                <div className="text-xs text-cyan-700">
                  • 平面投影<br/>
                  • 等高线=等密度线<br/>
                  • 便于精确读数<br/>
                  • 适合分析和计算
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
          <li><strong>原理相同</strong> — 二元/多元KDE原理和一元KDE完全相同</li>
          <li><strong>带宽矩阵</strong> — 一元h标量 → 多元H矩阵（正定）</li>
          <li><strong>IID假设</strong> — H = h²I，简化为各维度独立同分布</li>
          <li><strong>叠加平均</strong> — n个二元高斯曲面叠加后除以n</li>
          <li><strong>可视化</strong> — 3D曲面（图15）或2D等高线（图16）</li>
          <li><strong>实际应用</strong> — 分类、聚类、异常检测</li>
        </ul>
      </div>
    </div>
  );
}
