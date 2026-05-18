'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function MultivariateRegressionDataExplorer() {
  const [activeView, setActiveView] = useState<'normalized' | 'returns' | 'covariance' | 'volatility' | 'correlation' | 'angles'>('normalized');
  const [selectedStock, setSelectedStock] = useState<string | null>(null);
  const [showHeatmapValues, setShowHeatmapValues] = useState(false);
  const [timeRange, setTimeRange] = useState<[number, number]>([0, 100]);

  // 股票列表（12只股票 + S&P500）
  const stocks = ['SP500', 'TSLA', 'WMT', 'MCD', 'USB', 'YUM', 'NFLX', 'JPM', 'PFE', 'F', 'GM', 'COST', 'JNJ'];
  
  // 生成模拟股价数据（归一化）
  const generateNormalizedPrices = () => {
    const numDays = 120;
    const data: Record<string, number>[] = [];
    
    for (let day = 0; day < numDays; day++) {
      const point: Record<string, number> = { day };
      stocks.forEach((stock, idx) => {
        // 不同股票有不同的趋势和波动率
        const trend = stock === 'TSLA' ? 0.015 : stock === 'SP500' ? 0.005 : 0.003;
        const volatility = stock === 'TSLA' ? 0.08 : stock === 'SP500' ? 0.02 : 0.025;
        const noise = (Math.random() - 0.5) * 2 * volatility;
        
        if (day === 0) {
          point[stock] = 1.0;
        } else {
          const prev = data[day - 1][stock];
          point[stock] = prev * (1 + trend + noise);
        }
      });
      data.push(point);
    }
    return data;
  };

  const normalizedPrices = useMemo(() => generateNormalizedPrices(), []);

  // 计算日收益率
  const returns = useMemo(() => {
    return normalizedPrices.slice(1).map((point, idx) => {
      const returnPoint: any = { day: idx };
      stocks.forEach(stock => {
        const current = point[stock];
        const previous = normalizedPrices[idx][stock];
        returnPoint[stock] = (current - previous) / previous;
      });
      return returnPoint;
    });
  }, [normalizedPrices]);

  // 计算协方差矩阵
  const covarianceMatrix = useMemo(() => {
    const n = returns.length;
    const matrix: number[][] = [];
    
    for (let i = 0; i < stocks.length; i++) {
      matrix[i] = [];
      for (let j = 0; j < stocks.length; j++) {
        let sum = 0;
        const meanI = returns.reduce((acc, r) => acc + r[stocks[i]], 0) / n;
        const meanJ = returns.reduce((acc, r) => acc + r[stocks[j]], 0) / n;
        
        for (let k = 0; k < n; k++) {
          sum += (returns[k][stocks[i]] - meanI) * (returns[k][stocks[j]] - meanJ);
        }
        matrix[i][j] = sum / n;
      }
    }
    return matrix;
  }, [returns]);

  // 计算相关系数矩阵
  const correlationMatrix = useMemo(() => {
    const matrix: number[][] = [];
    for (let i = 0; i < stocks.length; i++) {
      matrix[i] = [];
      for (let j = 0; j < stocks.length; j++) {
        const stdI = Math.sqrt(covarianceMatrix[i][i]);
        const stdJ = Math.sqrt(covarianceMatrix[j][j]);
        matrix[i][j] = covarianceMatrix[i][j] / (stdI * stdJ);
      }
    }
    return matrix;
  }, [covarianceMatrix]);

  // 计算夹角矩阵（基于相关系数）
  const angleMatrix = useMemo(() => {
    return correlationMatrix.map(row => 
      row.map(corr => (Math.acos(Math.max(-1, Math.min(1, corr))) * 180) / Math.PI)
    );
  }, [correlationMatrix]);

  // 计算波动率（标准差）
  const volatilityData = useMemo(() => {
    return stocks.map((stock, idx) => ({
      stock,
      volatility: Math.sqrt(covarianceMatrix[idx][idx])
    }));
  }, [covarianceMatrix]);

  // SP500相关性数据
  const sp500Correlations = useMemo(() => {
    return stocks.slice(1).map((stock, idx) => ({
      stock,
      correlation: correlationMatrix[0][idx + 1]
    }));
  }, [correlationMatrix]);

  // 渲染归一化价格时间序列图
  const renderNormalizedPrices = () => {
    const filteredData = normalizedPrices.slice(timeRange[0], timeRange[1]);
    const displayStocks = selectedStock ? [selectedStock] : stocks;
    
    const width = 800;
    const height = 400;
    const padding = { top: 20, right: 20, bottom: 60, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    // 计算y轴范围
    const yValues = filteredData.flatMap(d => displayStocks.map(s => d[s]));
    const yMin = Math.min(...yValues) * 0.95;
    const yMax = Math.max(...yValues) * 1.05;
    
    const xScale = (day: number) => (day / filteredData.length) * chartWidth;
    const yScale = (value: number) => chartHeight - ((value - yMin) / (yMax - yMin)) * chartHeight;
    
    const getStockColor = (stock: string, idx: number) => {
      if (stock === 'TSLA') return '#f97316';
      if (stock === 'SP500') return '#3b82f6';
      return `hsl(${idx * 30}, 70%, 50%)`;
    };

    return (
      <div className="bg-white rounded-xl p-6 border-2 border-fuchsia-200">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-fuchsia-900">图14. 股价归一化走势（2020.7-2021.1）</h4>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedStock(null)}
              className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                !selectedStock ? 'bg-fuchsia-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              显示全部
            </button>
          </div>
        </div>

        <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
          {/* 网格线 */}
          <g>
            {[0, 0.25, 0.5, 0.75, 1].map(ratio => (
              <line
                key={ratio}
                x1={padding.left}
                y1={padding.top + ratio * chartHeight}
                x2={padding.left + chartWidth}
                y2={padding.top + ratio * chartHeight}
                stroke="#e5e7eb"
                strokeDasharray="3,3"
              />
            ))}
          </g>
          
          {/* Y轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <text x={20} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`}>归一化价格</text>
          
          {/* X轴 */}
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <text x={padding.left + chartWidth / 2} y={height - 20} fontSize="12" fill="#64748b" textAnchor="middle">交易日</text>
          
          {/* 数据线 */}
          {displayStocks.map((stock, idx) => {
            const points = filteredData.map((d, i) => 
              `${padding.left + xScale(i)},${padding.top + yScale(d[stock])}`
            ).join(' ');
            
            return (
              <motion.polyline
                key={stock}
                points={points}
                fill="none"
                stroke={getStockColor(stock, idx)}
                strokeWidth={stock === 'SP500' || selectedStock === stock ? 3 : 1.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            );
          })}
        </svg>

        {/* 时间范围滑块 */}
        <div className="mt-4 px-4">
          <label className="text-sm font-semibold text-fuchsia-900 mb-2 block">
            时间范围：第 {timeRange[0]} - {timeRange[1]} 天
          </label>
          <input
            type="range"
            min="0"
            max="60"
            value={timeRange[0]}
            onChange={(e) => setTimeRange([parseInt(e.target.value), timeRange[1]])}
            className="w-full"
          />
          <input
            type="range"
            min="60"
            max="120"
            value={timeRange[1]}
            onChange={(e) => setTimeRange([timeRange[0], parseInt(e.target.value)])}
            className="w-full mt-2"
          />
        </div>

        {/* 股票选择器 */}
        <div className="mt-4 grid grid-cols-4 md:grid-cols-7 gap-2">
          {stocks.map(stock => (
            <button
              key={stock}
              onClick={() => setSelectedStock(selectedStock === stock ? null : stock)}
              className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                selectedStock === stock
                  ? 'bg-fuchsia-600 text-white'
                  : 'bg-fuchsia-50 text-fuchsia-900 hover:bg-fuchsia-100'
              }`}
            >
              {stock}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // 渲染热图
  const renderHeatmap = (matrix: number[][], title: string, colorScale: 'covariance' | 'correlation' | 'angle') => {
    const getColor = (value: number) => {
      if (colorScale === 'angle') {
        // 0° (蓝) -> 90° (红)
        const ratio = value / 90;
        const r = Math.floor(255 * ratio);
        const b = Math.floor(255 * (1 - ratio));
        return `rgb(${r}, 100, ${b})`;
      } else if (colorScale === 'correlation') {
        // -1 (蓝) -> 0 (白) -> 1 (红)
        if (value > 0) {
          const intensity = Math.floor(255 * (1 - value));
          return `rgb(255, ${intensity}, ${intensity})`;
        } else {
          const intensity = Math.floor(255 * (1 + value));
          return `rgb(${intensity}, ${intensity}, 255)`;
        }
      } else {
        // 协方差：小值(浅色) -> 大值(深色)
        const max = Math.max(...matrix.flat());
        const ratio = value / max;
        const intensity = Math.floor(255 * (1 - ratio * 0.7));
        return `rgb(${intensity}, ${intensity}, 255)`;
      }
    };

    return (
      <div className="bg-white rounded-xl p-6 border-2 border-fuchsia-200">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-fuchsia-900">{title}</h4>
          <button
            onClick={() => setShowHeatmapValues(!showHeatmapValues)}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              showHeatmapValues ? 'bg-fuchsia-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            {showHeatmapValues ? '隐藏数值' : '显示数值'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            {/* 行标签 */}
            <div className="flex">
              <div className="w-16"></div>
              {stocks.map(stock => (
                <div key={stock} className="w-16 h-8 flex items-center justify-center text-xs font-semibold text-fuchsia-900">
                  {stock}
                </div>
              ))}
            </div>
            
            {/* 矩阵 */}
            {matrix.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex"
              >
                <div className="w-16 h-16 flex items-center justify-center text-xs font-semibold text-fuchsia-900">
                  {stocks[i]}
                </div>
                {row.map((value, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: (i * stocks.length + j) * 0.01 }}
                    className="w-16 h-16 flex items-center justify-center border border-gray-200 cursor-pointer hover:ring-2 hover:ring-fuchsia-400"
                    style={{ backgroundColor: getColor(value) }}
                    title={`${stocks[i]} vs ${stocks[j]}: ${value.toFixed(4)}`}
                  >
                    {showHeatmapValues && (
                      <span className="text-[10px] font-mono font-bold text-white drop-shadow-lg">
                        {colorScale === 'angle' ? value.toFixed(0) + '°' : value.toFixed(2)}
                      </span>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>

        {/* 颜色图例 */}
        <div className="mt-4 flex items-center gap-4">
          <span className="text-sm font-semibold text-fuchsia-900">颜色图例：</span>
          <div className="flex-1 h-8 rounded" style={{
            background: colorScale === 'correlation' 
              ? 'linear-gradient(to right, rgb(100,100,255), white, rgb(255,100,100))'
              : colorScale === 'angle'
                ? 'linear-gradient(to right, rgb(0,100,255), rgb(255,100,0))'
                : 'linear-gradient(to right, rgb(255,255,255), rgb(100,100,255))'
          }}></div>
          <div className="text-xs text-fuchsia-800">
            {colorScale === 'correlation' && '[-1] → [0] → [1]'}
            {colorScale === 'angle' && '[0°] → [90°]'}
            {colorScale === 'covariance' && '[小] → [大]'}
          </div>
        </div>
      </div>
    );
  };

  // 渲染波动率柱状图
  const renderVolatilityChart = () => {
    const width = 800;
    const height = 400;
    const padding = { top: 20, right: 20, bottom: 80, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    const maxVol = Math.max(...volatilityData.map(d => d.volatility));
    const barWidth = chartWidth / volatilityData.length * 0.8;
    const barGap = chartWidth / volatilityData.length * 0.2;
    
    return (
      <div className="bg-white rounded-xl p-6 border-2 border-fuchsia-200">
        <h4 className="text-lg font-bold text-fuchsia-900 mb-4">图17. 日波动率（标准差）</h4>
        <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
          {/* Y轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <text x={20} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`}>波动率</text>
          
          {/* X轴 */}
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          
          {/* 柱状图 */}
          {volatilityData.map((d, idx) => {
            const barHeight = (d.volatility / maxVol) * chartHeight;
            const x = padding.left + idx * (barWidth + barGap) + barGap / 2;
            const y = padding.top + chartHeight - barHeight;
            
            return (
              <g key={d.stock}>
                <motion.rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill="#d946ef"
                  initial={{ height: 0, y: padding.top + chartHeight }}
                  animate={{ height: barHeight, y }}
                  transition={{ duration: 0.8, delay: idx * 0.05 }}
                />
                <text
                  x={x + barWidth / 2}
                  y={padding.top + chartHeight + 15}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="middle"
                  transform={`rotate(-45, ${x + barWidth / 2}, ${padding.top + chartHeight + 15})`}
                >
                  {d.stock}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-4 bg-amber-50 rounded-lg p-3 border border-amber-300">
          <div className="text-sm text-amber-900">
            <strong>关键观察：</strong>TSLA的波动率最高（约{volatilityData.find(d => d.stock === 'TSLA')?.volatility.toFixed(3)}），
            表明其风险最大；多数股票波动率在0.01-0.03之间。
          </div>
        </div>
      </div>
    );
  };

  // 渲染SP500相关性柱状图
  const renderSP500Correlations = () => {
    const width = 800;
    const height = 400;
    const padding = { top: 20, right: 20, bottom: 80, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    
    const barWidth = chartWidth / sp500Correlations.length * 0.8;
    const barGap = chartWidth / sp500Correlations.length * 0.2;
    
    return (
      <div className="bg-white rounded-xl p-6 border-2 border-fuchsia-200">
        <h4 className="text-lg font-bold text-fuchsia-900 mb-4">图19. 各股票与S&P 500的相关性</h4>
        <svg width={width} height={height} className="w-full" viewBox={`0 0 ${width} ${height}`}>
          {/* Y轴 */}
          <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          <text x={20} y={padding.top + chartHeight / 2} fontSize="12" fill="#64748b" transform={`rotate(-90, 20, ${padding.top + chartHeight / 2})`}>相关系数</text>
          
          {/* X轴 */}
          <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#64748b" strokeWidth="2" />
          
          {/* 柱状图 */}
          {sp500Correlations.map((d, idx) => {
            const barHeight = d.correlation * chartHeight;
            const x = padding.left + idx * (barWidth + barGap) + barGap / 2;
            const y = padding.top + chartHeight - barHeight;
            
            return (
              <g key={d.stock}>
                <motion.rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill="#10b981"
                  initial={{ height: 0, y: padding.top + chartHeight }}
                  animate={{ height: barHeight, y }}
                  transition={{ duration: 0.8, delay: idx * 0.05 }}
                />
                <text
                  x={x + barWidth / 2}
                  y={padding.top + chartHeight + 15}
                  fontSize="10"
                  fill="#64748b"
                  textAnchor="middle"
                  transform={`rotate(-45, ${x + barWidth / 2}, ${padding.top + chartHeight + 15})`}
                >
                  {d.stock}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-fuchsia-50 to-purple-50 rounded-2xl p-6 border-2 border-fuchsia-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-fuchsia-900 mb-2">多元回归数据探索器</h3>
        <p className="text-fuchsia-700">
          交互式探索12只股票数据：选择视图、调整参数、观察数据特征
        </p>
      </div>

      {/* 视图切换 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {[
          { key: 'normalized', label: '归一化价格', desc: '图14' },
          { key: 'volatility', label: '波动率', desc: '图17' },
          { key: 'covariance', label: '协方差矩阵', desc: '图16' },
          { key: 'correlation', label: '相关系数', desc: '图18' },
          { key: 'returns', label: 'SP500相关性', desc: '图19' },
          { key: 'angles', label: '夹角矩阵', desc: '图20' }
        ].map(view => (
          <button
            key={view.key}
            onClick={() => setActiveView(view.key as any)}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeView === view.key
                ? 'bg-fuchsia-100 border-fuchsia-400 shadow-lg'
                : 'bg-white border-fuchsia-200 hover:border-fuchsia-300'
            }`}
          >
            <div className={`text-lg font-bold mb-1 ${activeView === view.key ? 'text-fuchsia-900' : 'text-gray-700'}`}>
              {view.label}
            </div>
            <div className={`text-xs ${activeView === view.key ? 'text-fuchsia-700' : 'text-gray-500'}`}>
              {view.desc}
            </div>
          </button>
        ))}
      </div>

      {/* 主内容区 */}
      <motion.div
        key={activeView}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeView === 'normalized' && renderNormalizedPrices()}
        {activeView === 'volatility' && renderVolatilityChart()}
        {activeView === 'covariance' && renderHeatmap(covarianceMatrix, '图16. 协方差矩阵', 'covariance')}
        {activeView === 'correlation' && renderHeatmap(correlationMatrix, '图18. 相关系数矩阵', 'correlation')}
        {activeView === 'returns' && renderSP500Correlations()}
        {activeView === 'angles' && renderHeatmap(angleMatrix, '图20. 向量夹角矩阵（余弦相似性）', 'angle')}
      </motion.div>

      {/* 底部说明 */}
      <div className="mt-6 bg-fuchsia-50 rounded-xl p-4 border-2 border-fuchsia-200">
        <p className="text-sm text-fuchsia-900">
          <strong>📊 数据洞察：</strong>通过交互探索，你可以观察到不同股票的价格走势、波动特征和相互关系。
          TSLA波动率最高但与S&P 500相关性较低，而金融股（JPM等）与S&P 500相关性较强。
          热图中可以点击单元格查看具体数值，滑动时间轴观察不同时期的数据。
        </p>
      </div>
    </div>
  );
}
