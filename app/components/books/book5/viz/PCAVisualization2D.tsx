'use client';
import React, { useState, useMemo } from 'react';

export default function PCAVisualization2D() {
  const [dataPattern, setDataPattern] = useState<'correlated' | 'diagonal' | 'circular'>('correlated');
  const [showPCs, setShowPCs] = useState(true);
  const [showProjection, setShowProjection] = useState(false);

  // 生成不同模式的2D数据
  const data = useMemo(() => {
    const points = [];
    const n = 80;
    
    for (let i = 0; i < n; i++) {
      let x, y;
      
      switch (dataPattern) {
        case 'correlated':
          // 强相关数据
          x = Math.random() * 10 - 5;
          y = 0.8 * x + (Math.random() - 0.5) * 2;
          break;
        case 'diagonal':
          // 对角分布
          const t = Math.random() * 8 - 4;
          x = t + (Math.random() - 0.5) * 1;
          y = t + (Math.random() - 0.5) * 1;
          break;
        case 'circular':
          // 圆形分布
          const angle = Math.random() * Math.PI * 2;
          const r = Math.random() * 3 + 1;
          x = r * Math.cos(angle);
          y = r * Math.sin(angle);
          break;
      }
      
      points.push({ x, y });
    }
    
    return points;
  }, [dataPattern]);

  // 计算协方差矩阵和主成分
  const pcaResult = useMemo(() => {
    const n = data.length;
    
    // 计算均值
    const meanX = data.reduce((sum, p) => sum + p.x, 0) / n;
    const meanY = data.reduce((sum, p) => sum + p.y, 0) / n;
    
    // 中心化
    const centered = data.map(p => ({ x: p.x - meanX, y: p.y - meanY }));
    
    // 计算协方差矩阵
    const cov11 = centered.reduce((sum, p) => sum + p.x * p.x, 0) / (n - 1);
    const cov12 = centered.reduce((sum, p) => sum + p.x * p.y, 0) / (n - 1);
    const cov22 = centered.reduce((sum, p) => sum + p.y * p.y, 0) / (n - 1);
    
    // 特征值（简化计算）
    const trace = cov11 + cov22;
    const det = cov11 * cov22 - cov12 * cov12;
    const lambda1 = trace / 2 + Math.sqrt(trace * trace / 4 - det);
    const lambda2 = trace / 2 - Math.sqrt(trace * trace / 4 - det);
    
    // 第一主成分方向
    let pc1X = cov12;
    let pc1Y = lambda1 - cov11;
    const norm1 = Math.sqrt(pc1X * pc1X + pc1Y * pc1Y);
    pc1X /= norm1;
    pc1Y /= norm1;
    
    // 第二主成分方向（垂直于第一主成分）
    const pc2X = -pc1Y;
    const pc2Y = pc1X;
    
    // 方差贡献
    const totalVar = lambda1 + lambda2;
    const explained1 = (lambda1 / totalVar) * 100;
    const explained2 = (lambda2 / totalVar) * 100;
    
    return {
      meanX,
      meanY,
      pc1: { x: pc1X, y: pc1Y, lambda: lambda1, explained: explained1 },
      pc2: { x: pc2X, y: pc2Y, lambda: lambda2, explained: explained2 },
      centered
    };
  }, [data]);

  // SVG配置
  const width = 600;
  const height = 500;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  
  const scale = 50;
  const xScale = (x: number) => margin.left + plotWidth / 2 + x * scale;
  const yScale = (y: number) => margin.top + plotHeight / 2 - y * scale;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          🎯 PCA二维可视化：主成分方向
        </h3>
        <p className="text-sm text-slate-600">
          观察不同数据分布下的主成分方向和方差贡献
        </p>
      </div>

      {/* 数据模式选择 */}
      <div className="flex gap-2 mb-4">
        {[
          { key: 'correlated', label: '📈 强相关', desc: 'ρ≈0.8' },
          { key: 'diagonal', label: '📐 对角分布', desc: 'ρ≈1' },
          { key: 'circular', label: '⭕ 圆形分布', desc: 'ρ≈0' }
        ].map(({ key, label, desc }) => (
          <button
            key={key}
            onClick={() => setDataPattern(key as typeof dataPattern)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              dataPattern === key
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div>{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">PC1方差贡献</div>
          <div className="text-xl font-bold text-blue-800">
            {pcaResult.pc1.explained.toFixed(1)}%
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-600 font-medium">PC2方差贡献</div>
          <div className="text-xl font-bold text-green-800">
            {pcaResult.pc2.explained.toFixed(1)}%
          </div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">样本数</div>
          <div className="text-xl font-bold text-purple-800">{data.length}</div>
        </div>
      </div>

      {/* 主可视化区域 */}
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
        {/* 网格 */}
        <g>
          {[-4, -2, 0, 2, 4].map(val => (
            <React.Fragment key={val}>
              <line
                x1={xScale(val)}
                y1={margin.top}
                x2={xScale(val)}
                y2={height - margin.bottom}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
              <line
                x1={margin.left}
                y1={yScale(val)}
                x2={width - margin.right}
                y2={yScale(val)}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
            </React.Fragment>
          ))}
        </g>

        {/* 坐标轴 */}
        <line
          x1={margin.left}
          y1={yScale(0)}
          x2={width - margin.right}
          y2={yScale(0)}
          stroke="#666"
          strokeWidth="2"
        />
        <line
          x1={xScale(0)}
          y1={margin.top}
          x2={xScale(0)}
          y2={height - margin.bottom}
          stroke="#666"
          strokeWidth="2"
        />

        {/* 主成分向量 */}
        {showPCs && (
          <>
            {/* PC1 */}
            <g>
              <line
                x1={xScale(0)}
                y1={yScale(0)}
                x2={xScale(pcaResult.pc1.x * 3)}
                y2={yScale(pcaResult.pc1.y * 3)}
                stroke="#ef4444"
                strokeWidth="3"
                markerEnd="url(#arrowRed)"
              />
              <line
                x1={xScale(0)}
                y1={yScale(0)}
                x2={xScale(-pcaResult.pc1.x * 3)}
                y2={yScale(-pcaResult.pc1.y * 3)}
                stroke="#ef4444"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
              <text
                x={xScale(pcaResult.pc1.x * 3.5)}
                y={yScale(pcaResult.pc1.y * 3.5)}
                className="text-sm font-bold fill-red-600"
              >
                PC1
              </text>
            </g>

            {/* PC2 */}
            <g>
              <line
                x1={xScale(0)}
                y1={yScale(0)}
                x2={xScale(pcaResult.pc2.x * 2)}
                y2={yScale(pcaResult.pc2.y * 2)}
                stroke="#3b82f6"
                strokeWidth="3"
                markerEnd="url(#arrowBlue)"
              />
              <line
                x1={xScale(0)}
                y1={yScale(0)}
                x2={xScale(-pcaResult.pc2.x * 2)}
                y2={yScale(-pcaResult.pc2.y * 2)}
                stroke="#3b82f6"
                strokeWidth="3"
                strokeDasharray="5,5"
              />
              <text
                x={xScale(pcaResult.pc2.x * 2.5)}
                y={yScale(pcaResult.pc2.y * 2.5)}
                className="text-sm font-bold fill-blue-600"
              >
                PC2
              </text>
            </g>
          </>
        )}

        {/* 投影线 */}
        {showProjection && (
          <g opacity="0.3">
            {data.slice(0, 20).map((p, i) => {
              const cx = p.x - pcaResult.meanX;
              const cy = p.y - pcaResult.meanY;
              const proj = cx * pcaResult.pc1.x + cy * pcaResult.pc1.y;
              const projX = proj * pcaResult.pc1.x;
              const projY = proj * pcaResult.pc1.y;
              
              return (
                <line
                  key={i}
                  x1={xScale(cx)}
                  y1={yScale(cy)}
                  x2={xScale(projX)}
                  y2={yScale(projY)}
                  stroke="#10b981"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
              );
            })}
          </g>
        )}

        {/* 数据点 */}
        {data.map((point, i) => (
          <circle
            key={i}
            cx={xScale(point.x - pcaResult.meanX)}
            cy={yScale(point.y - pcaResult.meanY)}
            r="4"
            fill="#8b5cf6"
            opacity="0.6"
            stroke="white"
            strokeWidth="1"
          />
        ))}

        {/* 箭头标记 */}
        <defs>
          <marker
            id="arrowRed"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
          </marker>
          <marker
            id="arrowBlue"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
          </marker>
        </defs>

        {/* 标签 */}
        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-sm fill-slate-700">
          x₁ (特征1)
        </text>
        <text
          x={20}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 20, ${height / 2})`}
          className="text-sm fill-slate-700"
        >
          x₂ (特征2)
        </text>
        <text x={width / 2} y={25} textAnchor="middle" className="text-base fill-slate-800 font-bold">
          主成分分析：中心化数据
        </text>
      </svg>

      {/* 控制按钮 */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setShowPCs(!showPCs)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showPCs ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showPCs ? '✓' : '○'} 显示主成分方向
        </button>
        <button
          onClick={() => setShowProjection(!showProjection)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showProjection ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showProjection ? '✓' : '○'} 显示投影线
        </button>
      </div>

      {/* 说明 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>💡 <strong>观察要点</strong>：</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li><strong>PC1（红色）</strong>：指向数据方差最大的方向</li>
          <li><strong>PC2（蓝色）</strong>：与PC1正交，指向次大方差方向</li>
          <li><strong>强相关数据</strong>：PC1贡献{'>'} 90%，PC2很小</li>
          <li><strong>圆形分布</strong>：PC1和PC2贡献接近50%</li>
        </ul>
      </div>
    </div>
  );
}
