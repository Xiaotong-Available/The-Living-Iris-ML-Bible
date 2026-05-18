'use client';
import React, { useState, useMemo } from 'react';

type TransformType = 'original' | 'demean' | 'standardize' | 'normalize';
type VisualizationType = 'heatmap' | 'kde' | 'violin' | 'parallel';

export default function DataTransformationVisualizer() {
  const [transformType, setTransformType] = useState<TransformType>('original');
  const [vizType, setVizType] = useState<VisualizationType>('heatmap');

  // 模拟鸢尾花数据（150个样本，4个特征）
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
      data.push({
        sepalLength: 4.3 + Math.random() * 3.5 + species * 0.8,
        sepalWidth: 2.0 + Math.random() * 2.0 - species * 0.2,
        petalLength: 1.0 + Math.random() * 5.2 + species * 1.8,
        petalWidth: 0.1 + Math.random() * 2.2 + species * 0.8,
        species,
      });
    }
    return data;
  }, []);

  const featureNames = ['Sepal length', 'Sepal width', 'Petal length', 'Petal width'];

  // 计算统计量
  const statistics = useMemo(() => {
    const features = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'] as const;
    return features.map(key => {
      const values = irisData.map(d => d[key]);
      const mean = values.reduce((s, v) => s + v, 0) / values.length;
      const std = Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length);
      const min = Math.min(...values);
      const max = Math.max(...values);
      return { mean, std, min, max, range: max - min };
    });
  }, [irisData]);

  // 数据转换
  const transformedData = useMemo(() => {
    const features = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'] as const;
    
    return irisData.map(row => {
      const transformed: any = { species: row.species };
      
      features.forEach((key, idx) => {
        const value = row[key];
        const { mean, std, min, range } = statistics[idx];
        
        switch (transformType) {
          case 'demean':
            transformed[key] = value - mean;
            break;
          case 'standardize':
            transformed[key] = (value - mean) / std;
            break;
          case 'normalize':
            transformed[key] = (value - min) / range;
            break;
          default:
            transformed[key] = value;
        }
      });
      
      return transformed;
    });
  }, [irisData, statistics, transformType]);

  // 计算转换后的范围用于可视化
  const dataRange = useMemo(() => {
    const features = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'] as const;
    const allValues = features.flatMap(key => transformedData.map(d => d[key]));
    return {
      min: Math.min(...allValues),
      max: Math.max(...allValues),
    };
  }, [transformedData]);

  // 计算KDE（简化版）
  const kdeData = useMemo(() => {
    const features = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'] as const;
    const bandwidth = 0.3;
    const points = 100;
    
    return features.map(key => {
      const values = transformedData.map(d => d[key]);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const step = (max - min) / (points - 1);
      
      const curve: Array<{ x: number; y: number }> = [];
      for (let i = 0; i < points; i++) {
        const x = min + i * step;
        let density = 0;
        values.forEach(v => {
          const diff = (x - v) / bandwidth;
          density += Math.exp(-0.5 * diff * diff);
        });
        density = density / (values.length * bandwidth * Math.sqrt(2 * Math.PI));
        curve.push({ x, y: density });
      }
      
      return curve;
    });
  }, [transformedData]);

  const svgWidth = 600;
  const svgHeight = 400;
  const padding = { left: 80, right: 40, top: 40, bottom: 60 };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🔄</span>
        <div>
          <h3 className="text-xl font-bold text-indigo-800">数据转换可视化器</h3>
          <p className="text-sm text-indigo-600">对比原始数据与三种转换方法</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">转换方法</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'original', label: '原始数据', color: 'slate' },
                { value: 'demean', label: '中心化', color: 'blue' },
                { value: 'standardize', label: '标准化', color: 'green' },
                { value: 'normalize', label: '归一化', color: 'purple' },
              ].map(({ value, label, color }) => (
                <button
                  key={value}
                  onClick={() => setTransformType(value as TransformType)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    transformType === value
                      ? `bg-${color}-500 text-white`
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">可视化方式</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'kde', label: 'KDE分布' },
                { value: 'parallel', label: '平行坐标' },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setVizType(value as VisualizationType)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    vizType === value
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 统计信息卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {statistics.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-lg p-3 border border-indigo-200">
            <div className="text-xs text-indigo-600 mb-1">{featureNames[idx]}</div>
            <div className="text-sm font-mono">
              <div className="text-xs text-slate-600">μ = {stat.mean.toFixed(3)}</div>
              <div className="text-xs text-slate-600">σ = {stat.std.toFixed(3)}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 公式说明 */}
      <div className="bg-white rounded-xl p-4 mb-4 border-2 border-indigo-200">
        <h4 className="font-bold text-indigo-800 mb-2">当前转换公式</h4>
        <div className="bg-indigo-50 rounded-lg p-3 font-mono text-center">
          {transformType === 'original' && <span>Y = X （原始数据）</span>}
          {transformType === 'demean' && <span>Y = X - mean(X) （去均值）</span>}
          {transformType === 'standardize' && <span>Z = (X - μ) / σ （标准化）</span>}
          {transformType === 'normalize' && <span>Y = (X - min) / (max - min) （归一化）</span>}
        </div>
      </div>

      {/* SVG可视化 */}
      <div className="bg-white rounded-xl p-4">
        {vizType === 'kde' && (
          <svg width={svgWidth} height={svgHeight}>
            {/* 坐标轴 */}
            <line 
              x1={padding.left} 
              y1={padding.top + svgHeight - padding.top - padding.bottom} 
              x2={svgWidth - padding.right} 
              y2={padding.top + svgHeight - padding.top - padding.bottom} 
              stroke="#94a3b8" 
              strokeWidth="2" 
            />
            <line 
              x1={padding.left} 
              y1={padding.top} 
              x2={padding.left} 
              y2={svgHeight - padding.bottom} 
              stroke="#94a3b8" 
              strokeWidth="2" 
            />

            {/* KDE曲线 */}
            {kdeData.map((curve, idx) => {
              const color = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'][idx];
              const xMin = Math.min(...curve.map(p => p.x));
              const xMax = Math.max(...curve.map(p => p.x));
              const yMax = Math.max(...curve.map(p => p.y));
              
              const scaleX = (x: number) => {
                return padding.left + ((x - xMin) / (xMax - xMin)) * (svgWidth - padding.left - padding.right);
              };
              const scaleY = (y: number) => {
                return padding.top + (svgHeight - padding.top - padding.bottom) - (y / yMax) * (svgHeight - padding.top - padding.bottom) * 0.8;
              };

              const pathData = curve.map((p, i) => 
                `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
              ).join(' ');

              return (
                <g key={idx}>
                  <path
                    d={pathData}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    opacity="0.8"
                  />
                  <text
                    x={svgWidth - padding.right - 10}
                    y={padding.top + 20 + idx * 20}
                    textAnchor="end"
                    className="text-xs"
                    fill={color}
                  >
                    {featureNames[idx]}
                  </text>
                </g>
              );
            })}

            <text
              x={svgWidth / 2}
              y={svgHeight - 10}
              textAnchor="middle"
              className="text-sm fill-slate-600"
            >
              特征值
            </text>
            <text
              x={20}
              y={svgHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90 20 ${svgHeight / 2})`}
              className="text-sm fill-slate-600"
            >
              概率密度
            </text>
          </svg>
        )}

        {vizType === 'parallel' && (
          <svg width={svgWidth} height={svgHeight}>
            {/* 绘制4条垂直轴 */}
            {featureNames.map((name, idx) => {
              const x = padding.left + idx * ((svgWidth - padding.left - padding.right) / 3);
              return (
                <g key={idx}>
                  <line
                    x1={x}
                    y1={padding.top}
                    x2={x}
                    y2={svgHeight - padding.bottom}
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y={svgHeight - padding.bottom + 30}
                    textAnchor="middle"
                    className="text-xs fill-slate-600 font-semibold"
                  >
                    {name}
                  </text>
                </g>
              );
            })}

            {/* 绘制数据折线 */}
            {transformedData.slice(0, 150).map((row, rowIdx) => {
              const features = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'] as const;
              const color = ['#3b82f6', '#10b981', '#f59e0b'][row.species];
              
              const points = features.map((key, idx) => {
                const x = padding.left + idx * ((svgWidth - padding.left - padding.right) / 3);
                const normalizedValue = (row[key] - dataRange.min) / (dataRange.max - dataRange.min);
                const y = padding.top + (1 - normalizedValue) * (svgHeight - padding.top - padding.bottom);
                return { x, y };
              });

              const pathData = points.map((p, i) => 
                `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
              ).join(' ');

              return (
                <path
                  key={rowIdx}
                  d={pathData}
                  fill="none"
                  stroke={color}
                  strokeWidth="1"
                  opacity="0.3"
                />
              );
            })}

            {/* 图例 */}
            {['Setosa', 'Versicolor', 'Virginica'].map((name, idx) => (
              <g key={idx}>
                <line
                  x1={svgWidth - padding.right - 100}
                  y1={padding.top + 10 + idx * 20}
                  x2={svgWidth - padding.right - 80}
                  y2={padding.top + 10 + idx * 20}
                  stroke={['#3b82f6', '#10b981', '#f59e0b'][idx]}
                  strokeWidth="2"
                />
                <text
                  x={svgWidth - padding.right - 75}
                  y={padding.top + 14 + idx * 20}
                  className="text-xs fill-slate-600"
                >
                  {name}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg p-4 border-l-4 border-indigo-500 mt-4">
        <div className="text-sm font-bold text-indigo-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-indigo-700 space-y-1">
          <li>• 观察中心化后，所有特征的均值都变为0，但形状不变</li>
          <li>• 标准化后，所有特征的均值为0，标准差为1，适合PCA</li>
          <li>• 归一化后，所有特征的取值范围都在[0,1]，适合神经网络</li>
          <li>• 平行坐标图中，三个品种的分离程度反映分类难度</li>
        </ul>
      </div>
    </div>
  );
}
