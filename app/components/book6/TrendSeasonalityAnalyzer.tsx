'use client';
import React, { useState, useMemo } from 'react';

type ViewMode = 'original' | 'yoy' | 'mom' | 'boxplot-year' | 'boxplot-month';

export default function TrendSeasonalityAnalyzer() {
  const [viewMode, setViewMode] = useState<ViewMode>('original');

  const unemploymentData = useMemo(() => {
    const years = [];
    const startYear = 2000;
    const endYear = 2020;
    
    for (let year = startYear; year <= endYear; year++) {
      for (let month = 0; month < 12; month++) {
        const trend = 5 + (year - startYear) * 0.1;
        const seasonal = 0.5 * Math.sin((month - 0) * Math.PI / 6);
        const januarySpike = month === 0 ? 0.8 : 0;
        const crisis2008 = year >= 2008 && year <= 2010 ? (year - 2007) * 1.5 : 0;
        const covid2020 = year === 2020 && month >= 2 && month <= 4 ? 8 : 0;
        const noise = (Math.random() - 0.5) * 0.3;
        
        const rate = Math.max(3, trend + seasonal + januarySpike + crisis2008 + covid2020 + noise);
        
        years.push({
          year,
          month,
          monthName: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month],
          rate,
          date: `${year}-${String(month + 1).padStart(2, '0')}`,
        });
      }
    }
    
    return years;
  }, []);

  const processedData = useMemo(() => {
    const yoyData = unemploymentData.map((d, i) => {
      if (i >= 12) {
        const prevYearRate = unemploymentData[i - 12].rate;
        return { ...d, yoy: d.rate - prevYearRate };
      }
      return { ...d, yoy: 0 };
    });

    const momData = unemploymentData.map((d, i) => {
      if (i > 0 && unemploymentData[i-1].year === d.year) {
        const prevMonthRate = unemploymentData[i - 1].rate;
        return { ...d, mom: d.rate - prevMonthRate };
      }
      return { ...d, mom: 0 };
    });

    return { yoyData, momData };
  }, [unemploymentData]);

  const boxplotData = useMemo(() => {
    const byYear: Record<number, number[]> = {};
    const byMonth: Record<number, number[]> = {};
    
    unemploymentData.forEach(d => {
      if (!byYear[d.year]) byYear[d.year] = [];
      if (!byMonth[d.month]) byMonth[d.month] = [];
      byYear[d.year].push(d.rate);
      byMonth[d.month].push(d.rate);
    });

    const calculateBoxplot = (values: number[]) => {
      const sorted = [...values].sort((a, b) => a - b);
      const q1 = sorted[Math.floor(sorted.length * 0.25)];
      const q2 = sorted[Math.floor(sorted.length * 0.5)];
      const q3 = sorted[Math.floor(sorted.length * 0.75)];
      const min = Math.min(...sorted);
      const max = Math.max(...sorted);
      return { min, q1, q2, q3, max, values: sorted };
    };

    const yearBoxplots = Object.keys(byYear).map(year => ({
      year: parseInt(year),
      ...calculateBoxplot(byYear[parseInt(year)]),
    }));

    const monthBoxplots = Object.keys(byMonth).map(month => ({
      month: parseInt(month),
      monthName: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][parseInt(month)],
      ...calculateBoxplot(byMonth[parseInt(month)]),
    }));

    return { yearBoxplots, monthBoxplots };
  }, [unemploymentData]);

  const width = 700;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const renderOriginal = () => {
    const yMin = 2;
    const yMax = 16;
    const xScale = (i: number) => padding.left + (i / unemploymentData.length) * chartWidth;
    const yScale = (v: number) => padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          失业率原始数据 (2000-2020)
        </text>

        <rect x={xScale(unemploymentData.findIndex(d => d.year === 2008 && d.month === 0))} y={padding.top} 
              width={xScale(36) - xScale(0)} height={chartHeight} fill="#fecaca" opacity={0.2} />
        <rect x={xScale(unemploymentData.findIndex(d => d.year === 2020 && d.month === 2))} y={padding.top} 
              width={xScale(3) - xScale(0)} height={chartHeight} fill="#fca5a5" opacity={0.3} />

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        <path
          d={unemploymentData.map((d, i) => {
            const x = xScale(i);
            const y = yScale(d.rate);
            return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
          }).join(' ')}
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
        />

        {[2000, 2005, 2010, 2015, 2020].map(year => {
          const i = unemploymentData.findIndex(d => d.year === year && d.month === 0);
          return (
            <g key={year}>
              <line x1={xScale(i)} y1={padding.top + chartHeight} x2={xScale(i)} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
              <text x={xScale(i)} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{year}</text>
            </g>
          );
        })}

        {[4, 6, 8, 10, 12, 14].map(v => (
          <g key={v}>
            <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">失业率 (%)</text>
      </svg>
    );
  };

  const renderYoY = () => {
    const monthColors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6'];
    
    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          失业率按月同比 (Year-over-Year)
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {processedData.yoyData.slice(12).map((d, idx) => {
          const baseIdx = idx + 12;
          const x = padding.left + (baseIdx / unemploymentData.length) * chartWidth;
          const yMin = 2;
          const yMax = 12;
          const y = padding.top + chartHeight - ((d.rate - yMin) / (yMax - yMin)) * chartHeight;
          
          if (idx > 0 && processedData.yoyData[baseIdx - 1].year === d.year) {
            const prevX = padding.left + ((baseIdx - 1) / unemploymentData.length) * chartWidth;
            const prevY = padding.top + chartHeight - ((processedData.yoyData[baseIdx - 1].rate - yMin) / (yMax - yMin)) * chartHeight;
            
            return (
              <line key={idx} x1={prevX} y1={prevY} x2={x} y2={y} stroke={monthColors[d.month]} strokeWidth={1.5} opacity={0.7} />
            );
          }
          return null;
        })}

        {[2005, 2010, 2015, 2020].map(year => {
          const i = unemploymentData.findIndex(d => d.year === year && d.month === 0);
          const x = padding.left + (i / unemploymentData.length) * chartWidth;
          return (
            <g key={year}>
              <line x1={x} y1={padding.top + chartHeight} x2={x} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
              <text x={x} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{year}</text>
            </g>
          );
        })}

        {[4, 6, 8, 10].map(v => {
          const yMin = 2;
          const yMax = 12;
          const y = padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;
          return (
            <g key={v}>
              <line x1={padding.left - 5} y1={y} x2={padding.left} y2={y} stroke="#94a3b8" strokeWidth={1} />
              <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
            </g>
          );
        })}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">失业率 (%)</text>
      </svg>
    );
  };

  const renderMoM = () => {
    const years = Array.from(new Set(unemploymentData.map(d => d.year))).filter(y => y >= 2000);
    const colorScale = (year: number) => {
      const t = (year - 2000) / 20;
      const r = Math.floor(59 + t * (239 - 59));
      const g = Math.floor(130 + t * (68 - 130));
      const b = Math.floor(246 + t * (68 - 246));
      return `rgb(${r}, ${g}, ${b})`;
    };

    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          失业率年内环比 (Month-over-Month)
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {years.map(year => {
          const yearData = unemploymentData.filter(d => d.year === year);
          const path = yearData.map((d, i) => {
            const x = padding.left + (d.month / 11) * chartWidth;
            const yMin = 2;
            const yMax = 12;
            const y = padding.top + chartHeight - ((d.rate - yMin) / (yMax - yMin)) * chartHeight;
            return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
          }).join(' ');
          
          return <path key={year} d={path} fill="none" stroke={colorScale(year)} strokeWidth={1.5} opacity={0.6} />;
        })}

        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
          <g key={i}>
            <line x1={padding.left + (i / 11) * chartWidth} y1={padding.top + chartHeight} x2={padding.left + (i / 11) * chartWidth} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left + (i / 11) * chartWidth} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{m}</text>
          </g>
        ))}

        {[4, 6, 8, 10].map(v => {
          const yMin = 2;
          const yMax = 12;
          const y = padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;
          return (
            <g key={v}>
              <line x1={padding.left - 5} y1={y} x2={padding.left} y2={y} stroke="#94a3b8" strokeWidth={1} />
              <text x={padding.left - 10} y={y + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
            </g>
          );
        })}

        <text x={width / 2} y={height - 30} textAnchor="middle" className="text-xs fill-slate-700 font-medium">月份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">失业率 (%)</text>
      </svg>
    );
  };

  const renderBoxplotYear = () => {
    const boxWidth = chartWidth / boxplotData.yearBoxplots.length * 0.8;
    const yMin = 2;
    const yMax = 16;
    const yScale = (v: number) => padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          年度失业率箱型图
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {boxplotData.yearBoxplots.map((d, i) => {
          const x = padding.left + (i + 0.5) / boxplotData.yearBoxplots.length * chartWidth;
          
          return (
            <g key={d.year}>
              <line x1={x} y1={yScale(d.min)} x2={x} y2={yScale(d.q1)} stroke="#64748b" strokeWidth={1} />
              <line x1={x} y1={yScale(d.q3)} x2={x} y2={yScale(d.max)} stroke="#64748b" strokeWidth={1} />
              <rect x={x - boxWidth / 2} y={yScale(d.q3)} width={boxWidth} height={yScale(d.q1) - yScale(d.q3)} fill="#3b82f6" opacity={0.6} stroke="#1e40af" strokeWidth={1} />
              <line x1={x - boxWidth / 2} y1={yScale(d.q2)} x2={x + boxWidth / 2} y2={yScale(d.q2)} stroke="#dc2626" strokeWidth={2} />
              <line x1={x - boxWidth / 4} y1={yScale(d.min)} x2={x + boxWidth / 4} y2={yScale(d.min)} stroke="#64748b" strokeWidth={1} />
              <line x1={x - boxWidth / 4} y1={yScale(d.max)} x2={x + boxWidth / 4} y2={yScale(d.max)} stroke="#64748b" strokeWidth={1} />
              
              {i % 5 === 0 && (
                <text x={x} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{d.year}</text>
              )}
            </g>
          );
        })}

        {[4, 6, 8, 10, 12, 14].map(v => (
          <g key={v}>
            <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">失业率 (%)</text>
      </svg>
    );
  };

  const renderBoxplotMonth = () => {
    const boxWidth = chartWidth / 12 * 0.7;
    const yMin = 2;
    const yMax = 12;
    const yScale = (v: number) => padding.top + chartHeight - ((v - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          月份失业率箱型图
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {boxplotData.monthBoxplots.map((d, i) => {
          const x = padding.left + (i + 0.5) / 12 * chartWidth;
          const isJanuary = i === 0;
          
          return (
            <g key={d.month}>
              <line x1={x} y1={yScale(d.min)} x2={x} y2={yScale(d.q1)} stroke="#64748b" strokeWidth={1} />
              <line x1={x} y1={yScale(d.q3)} x2={x} y2={yScale(d.max)} stroke="#64748b" strokeWidth={1} />
              <rect x={x - boxWidth / 2} y={yScale(d.q3)} width={boxWidth} height={yScale(d.q1) - yScale(d.q3)} fill={isJanuary ? '#ef4444' : '#3b82f6'} opacity={0.6} stroke={isJanuary ? '#b91c1c' : '#1e40af'} strokeWidth={isJanuary ? 2 : 1} />
              <line x1={x - boxWidth / 2} y1={yScale(d.q2)} x2={x + boxWidth / 2} y2={yScale(d.q2)} stroke={isJanuary ? '#7c2d12' : '#dc2626'} strokeWidth={2} />
              <line x1={x - boxWidth / 4} y1={yScale(d.min)} x2={x + boxWidth / 4} y2={yScale(d.min)} stroke="#64748b" strokeWidth={1} />
              <line x1={x - boxWidth / 4} y1={yScale(d.max)} x2={x + boxWidth / 4} y2={yScale(d.max)} stroke="#64748b" strokeWidth={1} />
              
              <text x={x} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{d.monthName}</text>
            </g>
          );
        })}

        {[4, 6, 8, 10].map(v => (
          <g key={v}>
            <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">月份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">失业率 (%)</text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-green-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              时间序列趋势与季节性分析
            </h3>
            <p className="text-green-100 text-sm">
              失业率数据的多维度可视化
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">2000-2020年</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-2 md:grid-cols-5 gap-2">
          {[
            { id: 'original' as const, label: '原始数据', icon: '📊' },
            { id: 'yoy' as const, label: '按月同比', icon: '📅' },
            { id: 'mom' as const, label: '年内环比', icon: '📈' },
            { id: 'boxplot-year' as const, label: '年度箱型图', icon: '📦' },
            { id: 'boxplot-month' as const, label: '月份箱型图', icon: '📮' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg font-medium transition-all ${
                viewMode === id
                  ? 'bg-green-100 text-green-700 border-2 border-green-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-xs text-center">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-center mb-6">
          {viewMode === 'original' && renderOriginal()}
          {viewMode === 'yoy' && renderYoY()}
          {viewMode === 'mom' && renderMoM()}
          {viewMode === 'boxplot-year' && renderBoxplotYear()}
          {viewMode === 'boxplot-month' && renderBoxplotMonth()}
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 mb-6">
          <h4 className="font-bold text-green-800 mb-4">📐 分析方法说明</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">同比 (YoY)</h5>
              <div className="bg-blue-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">YoY<sub>t</sub> = X<sub>t</sub> - X<sub>t-12</sub></div>
              </div>
              <div className="text-xs text-slate-600">
                与历史同时期比较，如2020年7月与2019年7月对比
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-cyan-700 mb-3 text-sm">环比 (MoM)</h5>
              <div className="bg-cyan-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">MoM<sub>t</sub> = X<sub>t</sub> - X<sub>t-1</sub></div>
              </div>
              <div className="text-xs text-slate-600">
                与上一时期比较，如2020年7月与2020年6月对比
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-green-700 mb-3 text-sm">箱型图聚合</h5>
              <div className="bg-green-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">Q1, Q2, Q3, IQR</div>
              </div>
              <div className="text-xs text-slate-600">
                按年份或月份聚合，展示分布特征和变化幅度
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔍</span>
              <span>关键发现</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-blue-500">•</span>
                <span><strong>2008金融危机：</strong>失业率急剧攀升</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-500">•</span>
                <span><strong>2020疫情：</strong>失业率出现前所未见的大起大落</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-500">•</span>
                <span><strong>季节性模式：</strong>一月份失业率显著升高</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-500">•</span>
                <span><strong>春季回落：</strong>春天失业率往往较低</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span>分析技巧</span>
            </h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>原始数据：</strong>观察整体趋势和异常事件</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>同比：</strong>消除季节性，发现年度变化</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>环比：</strong>发现年内周期模式</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>箱型图：</strong>聚合统计，对比不同时期</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex gap-3">
            <span className="text-green-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-green-800 mb-2">关键洞察</div>
              <div className="text-xs text-green-700 space-y-1">
                <div>• <strong>趋势 vs 季节性：</strong>原始数据既包含长期趋势，也包含年度周期模式</div>
                <div>• <strong>同比分析：</strong>通过按月分色，清晰展示不同月份的历史对比</div>
                <div>• <strong>月份箱型图：</strong>一月份的红色箱型图显著高于其他月份，验证了季节性假设</div>
                <div>• <strong>应用：</strong>经济分析、政策制定、劳动力市场预测</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
