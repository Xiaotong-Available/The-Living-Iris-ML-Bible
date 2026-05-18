'use client';
import React, { useState, useMemo } from 'react';

export default function PairplotVisualizer() {
  const [viewMode, setViewMode] = useState<'upper' | 'lower' | 'diag'>('upper');

  const irisData = useMemo(() => {
    const data: Array<{
      sepalLength: number;
      sepalWidth: number;
      petalLength: number;
      petalWidth: number;
      species: number;
    }> = [];
    
    for (let i = 0; i < 150; i++) {
      const species = i < 50 ? 0 : i < 100 ? 1 : 2;
      const noise = () => (Math.random() - 0.5) * 0.3;
      
      if (species === 0) {
        data.push({
          sepalLength: 5.0 + noise(),
          sepalWidth: 3.4 + noise(),
          petalLength: 1.5 + noise(),
          petalWidth: 0.2 + noise(),
          species: 0,
        });
      } else if (species === 1) {
        data.push({
          sepalLength: 5.9 + noise(),
          sepalWidth: 2.8 + noise(),
          petalLength: 4.3 + noise(),
          petalWidth: 1.3 + noise(),
          species: 1,
        });
      } else {
        data.push({
          sepalLength: 6.5 + noise(),
          sepalWidth: 3.0 + noise(),
          petalLength: 5.5 + noise(),
          petalWidth: 2.0 + noise(),
          species: 2,
        });
      }
    }
    return data;
  }, []);

  const features = [
    { key: 'sepalLength' as const, label: 'Sepal length' },
    { key: 'sepalWidth' as const, label: 'Sepal width' },
    { key: 'petalLength' as const, label: 'Petal length' },
    { key: 'petalWidth' as const, label: 'Petal width' },
  ];

  const speciesColors = ['#3b82f6', '#10b981', '#f59e0b'];
  const speciesNames = ['Setosa', 'Versicolor', 'Virginica'];

  const scales = useMemo(() => {
    const result: Record<string, { min: number; max: number }> = {};
    features.forEach(({ key }) => {
      const values = irisData.map(d => d[key]);
      result[key] = {
        min: Math.min(...values),
        max: Math.max(...values),
      };
    });
    return result;
  }, [irisData, features]);

  const normalize = (value: number, key: keyof typeof scales) => {
    const { min, max } = scales[key];
    return ((value - min) / (max - min)) * 100;
  };

  const calculateKDE2D = (xValues: number[], yValues: number[], gridSize = 20) => {
    const xMin = Math.min(...xValues);
    const xMax = Math.max(...xValues);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);
    
    const bandwidth = 0.3;
    const grid: number[][] = [];
    
    for (let i = 0; i <= gridSize; i++) {
      grid[i] = [];
      const y = yMin + (i / gridSize) * (yMax - yMin);
      for (let j = 0; j <= gridSize; j++) {
        const x = xMin + (j / gridSize) * (xMax - xMin);
        let density = 0;
        for (let k = 0; k < xValues.length; k++) {
          const dx = (x - xValues[k]) / bandwidth;
          const dy = (y - yValues[k]) / bandwidth;
          density += Math.exp(-0.5 * (dx * dx + dy * dy));
        }
        grid[i][j] = density / (xValues.length * bandwidth * bandwidth * 2 * Math.PI);
      }
    }
    return grid;
  };

  const renderScatter = (xKey: keyof typeof scales, yKey: keyof typeof scales, size: number) => {
    return (
      <svg width={size} height={size} className="border border-slate-200">
        <rect width={size} height={size} fill="white" />
        
        {irisData.map((d, i) => {
          const x = (normalize(d[xKey], xKey) / 100) * size;
          const y = size - (normalize(d[yKey], yKey) / 100) * size;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={2.5}
              fill={speciesColors[d.species]}
              opacity={0.6}
            />
          );
        })}
      </svg>
    );
  };

  const renderKDEContour = (xKey: keyof typeof scales, yKey: keyof typeof scales, size: number) => {
    const xValues = irisData.map(d => d[xKey]);
    const yValues = irisData.map(d => d[yKey]);
    const grid = calculateKDE2D(xValues, yValues, 15);
    
    const maxDensity = Math.max(...grid.flat());
    const levels = [0.1, 0.3, 0.5, 0.7, 0.9].map(l => l * maxDensity);

    return (
      <svg width={size} height={size} className="border border-slate-200">
        <defs>
          <linearGradient id={`kde-gradient-${xKey}-${yKey}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width={size} height={size} fill="white" />
        
        {grid.map((row, i) => 
          row.map((density, j) => {
            if (density > levels[0]) {
              const x = (j / (grid[0].length - 1)) * size;
              const y = (i / (grid.length - 1)) * size;
              const cellSize = size / grid[0].length;
              const opacity = Math.min(density / maxDensity * 0.8, 0.5);
              return (
                <rect
                  key={`${i}-${j}`}
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  fill="#3b82f6"
                  opacity={opacity}
                />
              );
            }
            return null;
          })
        )}
      </svg>
    );
  };

  const renderHistogram = (key: keyof typeof scales, size: number) => {
    const values = irisData.map(d => d[key]);
    const bins = 20;
    const { min, max } = scales[key];
    const binWidth = (max - min) / bins;
    
    const histogram = Array(bins).fill(0);
    values.forEach(v => {
      const binIndex = Math.min(Math.floor((v - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);

    return (
      <svg width={size} height={size} className="border border-slate-200">
        <rect width={size} height={size} fill="white" />
        
        {histogram.map((count, i) => {
          const barHeight = (count / maxCount) * size * 0.8;
          const x = (i / bins) * size;
          const barWidth = size / bins;
          const y = size - barHeight;
          
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth - 1}
              height={barHeight}
              fill="#3b82f6"
              opacity={0.7}
            />
          );
        })}
      </svg>
    );
  };

  const cellSize = 140;

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              成对特征分析图（Pairplot）
            </h3>
            <p className="text-purple-100 text-sm">
              多特征散点图矩阵，发现多维离群值
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs font-mono">150 samples</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* View Mode Selector */}
        <div className="mb-6 flex gap-2">
          {[
            { id: 'upper' as const, label: '上三角：散点图', icon: '⚫', color: 'blue' },
            { id: 'lower' as const, label: '下三角：KDE等高线', icon: '🌊', color: 'purple' },
            { id: 'diag' as const, label: '对角线：直方图', icon: '📊', color: 'green' },
          ].map(({ id, label, icon, color }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === id
                  ? `bg-${color}-100 text-${color}-700 border-2 border-${color}-400`
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{icon}</span>
              <span className="text-sm">{label}</span>
            </button>
          ))}
        </div>

        {/* Pairplot Grid */}
        <div className="mb-6 overflow-x-auto">
          <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${features.length}, ${cellSize}px)` }}>
            {features.map((rowFeature, i) => 
              features.map((colFeature, j) => {
                const isDiagonal = i === j;
                const isUpper = j > i;
                const isLower = j < i;
                
                let shouldHighlight = false;
                if (viewMode === 'diag' && isDiagonal) shouldHighlight = true;
                if (viewMode === 'upper' && isUpper) shouldHighlight = true;
                if (viewMode === 'lower' && isLower) shouldHighlight = true;

                return (
                  <div 
                    key={`${i}-${j}`}
                    className={`relative transition-all ${shouldHighlight ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    {isDiagonal ? (
                      <>
                        {renderHistogram(rowFeature.key, cellSize)}
                        <div className="absolute top-1 left-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-slate-700">
                          {rowFeature.label}
                        </div>
                      </>
                    ) : isUpper ? (
                      <>
                        {renderScatter(colFeature.key, rowFeature.key, cellSize)}
                        {i === 0 && (
                          <div className="absolute top-1 left-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-slate-700">
                            {colFeature.label}
                          </div>
                        )}
                        {j === features.length - 1 && (
                          <div className="absolute bottom-1 right-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-slate-700">
                            {rowFeature.label}
                          </div>
                        )}
                      </>
                    ) : (
                      renderKDEContour(colFeature.key, rowFeature.key, cellSize)
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mb-4">
          {speciesNames.map((name, i) => (
            <div key={name} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: speciesColors[i] }}
              />
              <span className="text-sm font-medium text-slate-700">{name}</span>
            </div>
          ))}
        </div>

        {/* Explanation */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">⚫</span>
              <h4 className="font-bold text-blue-800">上三角：散点图</h4>
            </div>
            <p className="text-xs text-slate-600">
              展示两个特征之间的关系，每个点代表一个样本，颜色表示品种
            </p>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🌊</span>
              <h4 className="font-bold text-purple-800">下三角：KDE等高线</h4>
            </div>
            <p className="text-xs text-slate-600">
              核密度估计显示数据分布密度，颜色深浅表示数据点的密集程度
            </p>
          </div>

          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">📊</span>
              <h4 className="font-bold text-green-800">对角线：直方图</h4>
            </div>
            <p className="text-xs text-slate-600">
              展示单个特征的分布情况，可以发现单变量的离群值
            </p>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex gap-3">
            <span className="text-purple-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-purple-800 mb-2">关键洞察</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>多维视角：</strong>同时观察4个特征的6种成对组合，全面发现异常模式</div>
                <div>• <strong>离群点识别：</strong>在散点图中远离主体分布的点可能是离群值</div>
                <div>• <strong>相关性分析：</strong>花瓣长度和花瓣宽度高度相关，散点图呈现线性关系</div>
                <div>• <strong>品种分离：</strong>Setosa（蓝色）在多数特征上与其他品种明显分离</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
