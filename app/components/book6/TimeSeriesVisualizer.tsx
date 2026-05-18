'use client';
import React, { useState, useMemo } from 'react';

type ViewMode = 'price' | 'normalized' | 'return';
type ReturnType = 'simple' | 'log';

export default function TimeSeriesVisualizer() {
  const [viewMode, setViewMode] = useState<ViewMode>('price');
  const [returnType, setReturnType] = useState<ReturnType>('log');
  const [selectedStocks, setSelectedStocks] = useState<string[]>(['TSLA', 'AAPL', 'AMZN']);

  const stockData = useMemo(() => {
    const stocks = ['TSLA', 'AAPL', 'AMZN', 'GOOGL', 'NVDA', 'FB', 'NFLX', 'TSM', 'COST'];
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316'];
    const days = 253;
    
    const data = stocks.map((symbol, idx) => {
      const prices: number[] = [];
      let basePrice = [86.05, 74.33, 1898.01, 1368.68, 239.51, 209.78, 329.81, 58.26, 281.10][idx];
      
      for (let i = 0; i < days; i++) {
        const trend = 1 + (i / days) * [7.2, 0.78, 0.72, 0.28, 1.18, 0.30, 0.64, 0.87, 0.34][idx];
        const volatility = [0.03, 0.015, 0.018, 0.012, 0.025, 0.018, 0.02, 0.02, 0.015][idx];
        const noise = (Math.random() - 0.5) * volatility;
        prices.push(basePrice * trend * (1 + noise));
      }
      
      return {
        symbol,
        color: colors[idx],
        prices,
        initialPrice: basePrice,
      };
    });
    
    return data;
  }, []);

  const processedData = useMemo(() => {
    return stockData.map(stock => {
      const normalized = stock.prices.map(p => p / stock.initialPrice);
      
      const returns: number[] = [];
      for (let i = 1; i < stock.prices.length; i++) {
        if (returnType === 'simple') {
          returns.push((stock.prices[i] - stock.prices[i-1]) / stock.prices[i-1] * 100);
        } else {
          returns.push(Math.log(stock.prices[i] / stock.prices[i-1]) * 100);
        }
      }
      
      return {
        ...stock,
        normalized,
        returns,
      };
    });
  }, [stockData, returnType]);

  const selectedData = useMemo(() => {
    return processedData.filter(s => selectedStocks.includes(s.symbol));
  }, [processedData, selectedStocks]);

  const chartData = useMemo(() => {
    if (viewMode === 'price') {
      return selectedData.map(s => ({ ...s, values: s.prices }));
    } else if (viewMode === 'normalized') {
      return selectedData.map(s => ({ ...s, values: s.normalized }));
    } else {
      return selectedData.map(s => ({ ...s, values: s.returns }));
    }
  }, [selectedData, viewMode]);

  const width = 700;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allValues = chartData.flatMap(d => d.values);
  const yMin = Math.min(...allValues);
  const yMax = Math.max(...allValues);
  const yRange = yMax - yMin;
  
  const xScale = (index: number) => padding.left + (index / 252) * chartWidth;
  const yScale = (value: number) => padding.top + chartHeight - ((value - yMin) / yRange) * chartHeight;

  const toggleStock = (symbol: string) => {
    if (selectedStocks.includes(symbol)) {
      if (selectedStocks.length > 1) {
        setSelectedStocks(selectedStocks.filter(s => s !== symbol));
      }
    } else {
      setSelectedStocks([...selectedStocks, symbol]);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              时间序列数据可视化
            </h3>
            <p className="text-blue-100 text-sm">
              股票价格走势与收益率分析
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">2020年度 (253天)</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2 flex-wrap">
          {[
            { id: 'price' as const, label: '原始价格', icon: '💰' },
            { id: 'normalized' as const, label: '归一化', icon: '📊' },
            { id: 'return' as const, label: '收益率', icon: '📈' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === id
                  ? 'bg-blue-100 text-blue-700 border-2 border-blue-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{icon}</span>
              <span className="text-sm">{label}</span>
            </button>
          ))}
        </div>

        {viewMode === 'return' && (
          <div className="mb-4 flex gap-2">
            {[
              { id: 'log' as const, label: '对数收益率 ln(St/St-1)' },
              { id: 'simple' as const, label: '简单收益率 (St-St-1)/St-1' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setReturnType(id)}
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  returnType === id
                    ? 'bg-cyan-100 text-cyan-700 border border-cyan-400'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="mb-4 flex flex-wrap gap-2">
          <span className="text-sm font-medium text-slate-700 mr-2">选择股票：</span>
          {processedData.map(stock => (
            <button
              key={stock.symbol}
              onClick={() => toggleStock(stock.symbol)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                selectedStocks.includes(stock.symbol)
                  ? 'text-white border-2'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
              style={selectedStocks.includes(stock.symbol) ? {
                backgroundColor: stock.color,
                borderColor: stock.color,
              } : {}}
            >
              {stock.symbol}
            </button>
          ))}
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              {viewMode === 'price' ? '股票价格走势' : viewMode === 'normalized' ? '归一化价格走势' : `${returnType === 'log' ? '对数' : '简单'}收益率`}
            </text>

            <line
              x1={padding.left}
              y1={padding.top + chartHeight}
              x2={padding.left + chartWidth}
              y2={padding.top + chartHeight}
              stroke="#94a3b8"
              strokeWidth={2}
            />
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={padding.top + chartHeight}
              stroke="#94a3b8"
              strokeWidth={2}
            />

            {viewMode === 'return' && (
              <line
                x1={padding.left}
                y1={yScale(0)}
                x2={padding.left + chartWidth}
                y2={yScale(0)}
                stroke="#ef4444"
                strokeWidth={1}
                strokeDasharray="4 2"
                opacity={0.5}
              />
            )}

            {[0, 63, 126, 189, 252].map(day => (
              <g key={day}>
                <line
                  x1={xScale(day)}
                  y1={padding.top + chartHeight}
                  x2={xScale(day)}
                  y2={padding.top + chartHeight + 5}
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
                <text
                  x={xScale(day)}
                  y={padding.top + chartHeight + 20}
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {['Jan', 'Apr', 'Jul', 'Oct', 'Dec'][Math.floor(day / 63)]}
                </text>
              </g>
            ))}

            {chartData.map((stock, stockIdx) => {
              const path = stock.values
                .map((value, i) => {
                  const x = xScale(i);
                  const y = yScale(value);
                  return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                })
                .join(' ');

              return (
                <g key={stock.symbol}>
                  <path
                    d={path}
                    fill="none"
                    stroke={stock.color}
                    strokeWidth={2}
                    opacity={0.8}
                  />
                </g>
              );
            })}

            {Array.from({ length: 6 }).map((_, i) => {
              const value = yMin + (i / 5) * yRange;
              return (
                <g key={i}>
                  <line
                    x1={padding.left - 5}
                    y1={yScale(value)}
                    x2={padding.left}
                    y2={yScale(value)}
                    stroke="#94a3b8"
                    strokeWidth={1}
                  />
                  <text
                    x={padding.left - 10}
                    y={yScale(value) + 4}
                    textAnchor="end"
                    className="text-xs fill-slate-600"
                  >
                    {viewMode === 'return' ? value.toFixed(1) : value.toFixed(0)}
                  </text>
                </g>
              );
            })}

            <text
              x={width / 2}
              y={height - 10}
              textAnchor="middle"
              className="text-xs fill-slate-700 font-medium"
            >
              2020年时间轴
            </text>
            <text
              x={15}
              y={height / 2}
              textAnchor="middle"
              transform={`rotate(-90, 15, ${height / 2})`}
              className="text-xs fill-slate-700 font-medium"
            >
              {viewMode === 'price' ? '价格 (USD)' : viewMode === 'normalized' ? '归一化价格' : '收益率 (%)'}
            </text>
          </svg>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
          <h4 className="font-bold text-blue-800 mb-4">📐 收益率计算公式</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">日损益 (PnL)</h5>
              <div className="bg-blue-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-sm">PnL<sub>t</sub> = S<sub>t</sub> - S<sub>t-1</sub></div>
              </div>
              <div className="text-xs text-slate-600">
                当日收盘价与前一日收盘价之差
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-cyan-700 mb-3 text-sm">简单收益率</h5>
              <div className="bg-cyan-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-sm">r<sub>t</sub> = (S<sub>t</sub> - S<sub>t-1</sub>) / S<sub>t-1</sub></div>
              </div>
              <div className="text-xs text-slate-600">
                日损益除以前一日收盘价
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">对数收益率</h5>
              <div className="bg-green-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-sm">r<sub>t</sub> = ln(S<sub>t</sub> / S<sub>t-1</sub>)</div>
              </div>
              <div className="text-xs text-slate-600">
                价格比值的自然对数
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>✓</span>
              <span>时间序列特点</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>时间戳：</strong>每个数据点对应唯一时间</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>顺序性：</strong>数据点不能随意打乱</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>连续性：</strong>时间间隔通常均匀</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>趋势性：</strong>可能包含长期趋势</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span>归一化的作用</span>
            </h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>消除量纲：</strong>不同价格股票可比较</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>统一起点：</strong>所有股票从1开始</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>相对增长：</strong>清晰展示涨跌幅度</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>公式：</strong>Normalized = S<sub>t</sub> / S<sub>0</sub></span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
          <div className="flex gap-3">
            <span className="text-blue-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-blue-800 mb-2">关键洞察</div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>• <strong>原始价格：</strong>直观展示股价水平，但不同股票难以对比</div>
                <div>• <strong>归一化价格：</strong>消除初始价格差异，清晰展示相对涨跌幅</div>
                <div>• <strong>对数收益率：</strong>金融分析常用，具有时间可加性，便于统计建模</div>
                <div>• <strong>应用：</strong>投资组合分析、风险管理、量化交易策略</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
