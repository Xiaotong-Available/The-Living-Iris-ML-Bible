'use client';
import React, { useState, useMemo } from 'react';

type ViewMode = 'stacked-bar' | 'area' | 'sunburst' | 'anomaly';

interface ContinentData {
  continent: string;
  year: number;
  population: number;
  ratio: number;
}

interface CountryData {
  country: string;
  continent: string;
  population: number;
  year: number;
}

export default function PopulationAnalysis() {
  const [viewMode, setViewMode] = useState<ViewMode>('stacked-bar');
  const [selectedYear, setSelectedYear] = useState(2007);

  const populationData = useMemo(() => {
    const continents = ['Asia', 'Europe', 'Africa', 'Americas', 'Oceania'];
    const colors = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6'];
    
    const basePopulation = {
      'Asia': 1395357351,
      'Africa': 237640501,
      'Americas': 345152446,
      'Europe': 418120846,
      'Oceania': 10686006,
    };

    const data: ContinentData[] = [];
    
    for (let year = 1952; year <= 2007; year += 5) {
      const yearProgress = (year - 1952) / 55;
      let total = 0;
      
      const yearData = continents.map(continent => {
        const growthRate = continent === 'Africa' ? 0.025 : 
                          continent === 'Asia' ? 0.015 :
                          continent === 'Americas' ? 0.014 :
                          continent === 'Europe' ? 0.003 : 0.013;
        
        const pop = basePopulation[continent as keyof typeof basePopulation] * Math.pow(1 + growthRate, year - 1952);
        total += pop;
        
        return { continent, year, population: pop, ratio: 0 };
      });

      yearData.forEach(d => {
        d.ratio = d.population / total;
        data.push(d);
      });
    }

    return { data, continents, colors };
  }, []);

  const countryData = useMemo(() => {
    const countries: CountryData[] = [
      { country: 'China', continent: 'Asia', population: 1318683096, year: 2007 },
      { country: 'India', continent: 'Asia', population: 1110396331, year: 2007 },
      { country: 'United States', continent: 'Americas', population: 301139947, year: 2007 },
      { country: 'Indonesia', continent: 'Asia', population: 223547000, year: 2007 },
      { country: 'Brazil', continent: 'Americas', population: 190010647, year: 2007 },
      { country: 'Pakistan', continent: 'Asia', population: 169270617, year: 2007 },
      { country: 'Bangladesh', continent: 'Asia', population: 150448339, year: 2007 },
      { country: 'Nigeria', continent: 'Africa', population: 135031164, year: 2007 },
      { country: 'Japan', continent: 'Asia', population: 127467972, year: 2007 },
      { country: 'Mexico', continent: 'Americas', population: 108700891, year: 2007 },
      { country: 'Russia', continent: 'Europe', population: 141377752, year: 2007 },
      { country: 'Germany', continent: 'Europe', population: 82400996, year: 2007 },
      { country: 'France', continent: 'Europe', population: 61083916, year: 2007 },
      { country: 'United Kingdom', continent: 'Europe', population: 60776238, year: 2007 },
      { country: 'Egypt', continent: 'Africa', population: 80264543, year: 2007 },
      { country: 'Ethiopia', continent: 'Africa', population: 76511887, year: 2007 },
      { country: 'South Africa', continent: 'Africa', population: 43997828, year: 2007 },
      { country: 'Canada', continent: 'Americas', population: 33390141, year: 2007 },
      { country: 'Australia', continent: 'Oceania', population: 20434176, year: 2007 },
    ];
    return countries;
  }, []);

  const anomalyData = useMemo(() => {
    return [
      { country: 'Kuwait', continent: 'Asia', year: 1962, change: 60.5, reason: '石油繁荣' },
      { country: 'Equatorial Guinea', continent: 'Africa', year: 1997, change: 45.3, reason: '石油发现' },
      { country: 'West Bank and Gaza', continent: 'Asia', year: 2002, change: -15.2, reason: '冲突' },
      { country: 'Rwanda', continent: 'Africa', year: 1997, change: 35.8, reason: '种族屠杀后恢复' },
      { country: 'Cambodia', continent: 'Asia', year: 1997, change: 42.1, reason: '战争结束' },
    ];
  }, []);

  const width = 700;
  const height = 450;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const renderStackedBar = () => {
    const years = Array.from(new Set(populationData.data.map(d => d.year))).sort();
    const barWidth = chartWidth / years.length * 0.8;
    
    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          各大洲人口随年份变化 - 堆积柱状图
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {years.map((year, yearIdx) => {
          const yearData = populationData.data.filter(d => d.year === year);
          let cumulativeHeight = 0;
          const x = padding.left + yearIdx * (chartWidth / years.length) + (chartWidth / years.length - barWidth) / 2;

          return (
            <g key={year}>
              {yearData.map((d, i) => {
                const barHeight = d.ratio * chartHeight;
                const y = padding.top + chartHeight - cumulativeHeight - barHeight;
                cumulativeHeight += barHeight;
                const color = populationData.colors[populationData.continents.indexOf(d.continent)];

                return (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    fill={color}
                    opacity={0.8}
                    stroke="white"
                    strokeWidth={1}
                  >
                    <title>{`${d.continent}\n${year}\n${(d.population / 1e9).toFixed(2)}B\n${(d.ratio * 100).toFixed(1)}%`}</title>
                  </rect>
                );
              })}
              {yearIdx % 2 === 0 && (
                <text x={x + barWidth / 2} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">
                  {year}
                </text>
              )}
            </g>
          );
        })}

        {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(ratio => (
          <g key={ratio}>
            <line x1={padding.left - 5} y1={padding.top + chartHeight * (1 - ratio)} x2={padding.left} y2={padding.top + chartHeight * (1 - ratio)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={padding.top + chartHeight * (1 - ratio) + 4} textAnchor="end" className="text-xs fill-slate-600">
              {(ratio * 100).toFixed(0)}%
            </text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">人口占比</text>
      </svg>
    );
  };

  const renderAreaChart = () => {
    const years = Array.from(new Set(populationData.data.map(d => d.year))).sort();
    
    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          各大洲人口占比变化 - 面积图
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        {populationData.continents.map((continent, continentIdx) => {
          const continentData = populationData.data.filter(d => d.continent === continent);
          
          const topPath = continentData.map((d, i) => {
            const x = padding.left + (years.indexOf(d.year) / (years.length - 1)) * chartWidth;
            
            let cumulativeRatio = 0;
            populationData.data.filter(dd => dd.year === d.year).forEach(dd => {
              if (populationData.continents.indexOf(dd.continent) < continentIdx) {
                cumulativeRatio += dd.ratio;
              }
            });
            
            const y = padding.top + chartHeight * (1 - cumulativeRatio - d.ratio);
            return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
          }).join(' ');

          const bottomPath = continentData.slice().reverse().map((d, i) => {
            const x = padding.left + (years.indexOf(d.year) / (years.length - 1)) * chartWidth;
            
            let cumulativeRatio = 0;
            populationData.data.filter(dd => dd.year === d.year).forEach(dd => {
              if (populationData.continents.indexOf(dd.continent) < continentIdx) {
                cumulativeRatio += dd.ratio;
              }
            });
            
            const y = padding.top + chartHeight * (1 - cumulativeRatio);
            return `L ${x} ${y}`;
          }).join(' ');

          const closePath = 'Z';
          const fullPath = topPath + bottomPath + closePath;

          return (
            <path
              key={continent}
              d={fullPath}
              fill={populationData.colors[continentIdx]}
              opacity={0.7}
              stroke="white"
              strokeWidth={1}
            />
          );
        })}

        {years.filter((_, i) => i % 2 === 0).map(year => {
          const x = padding.left + (years.indexOf(year) / (years.length - 1)) * chartWidth;
          return (
            <g key={year}>
              <line x1={x} y1={padding.top + chartHeight} x2={x} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
              <text x={x} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{year}</text>
            </g>
          );
        })}

        {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(ratio => (
          <g key={ratio}>
            <line x1={padding.left - 5} y1={padding.top + chartHeight * (1 - ratio)} x2={padding.left} y2={padding.top + chartHeight * (1 - ratio)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={padding.top + chartHeight * (1 - ratio) + 4} textAnchor="end" className="text-xs fill-slate-600">
              {(ratio * 100).toFixed(0)}%
            </text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">人口占比</text>
      </svg>
    );
  };

  const renderSunburst = () => {
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(chartWidth, chartHeight) / 2 - 20;
    
    const continentTotals = populationData.continents.map(continent => ({
      continent,
      total: countryData.filter(c => c.continent === continent).reduce((sum, c) => sum + c.population, 0),
    }));
    
    const globalTotal = continentTotals.reduce((sum, c) => sum + c.total, 0);
    
    let startAngle = -Math.PI / 2;
    
    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          2007年全球人口分布 - 太阳爆炸图
        </text>

        {continentTotals.map((cont, contIdx) => {
          const angle = (cont.total / globalTotal) * 2 * Math.PI;
          const endAngle = startAngle + angle;
          
          const innerRadius = radius * 0.4;
          const outerRadius = radius * 0.7;
          
          const x1 = centerX + innerRadius * Math.cos(startAngle);
          const y1 = centerY + innerRadius * Math.sin(startAngle);
          const x2 = centerX + outerRadius * Math.cos(startAngle);
          const y2 = centerY + outerRadius * Math.sin(startAngle);
          const x3 = centerX + outerRadius * Math.cos(endAngle);
          const y3 = centerY + outerRadius * Math.sin(endAngle);
          const x4 = centerX + innerRadius * Math.cos(endAngle);
          const y4 = centerY + innerRadius * Math.sin(endAngle);
          
          const largeArc = angle > Math.PI ? 1 : 0;
          
          const path = [
            `M ${x1} ${y1}`,
            `L ${x2} ${y2}`,
            `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x3} ${y3}`,
            `L ${x4} ${y4}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x1} ${y1}`,
            'Z'
          ].join(' ');
          
          const continentStartAngle = startAngle;
          startAngle = endAngle;
          
          const continentCountries = countryData.filter(c => c.continent === cont.continent);
          let countryStartAngle = continentStartAngle;
          
          return (
            <g key={cont.continent}>
              <path
                d={path}
                fill={populationData.colors[contIdx]}
                opacity={0.8}
                stroke="white"
                strokeWidth={2}
              >
                <title>{`${cont.continent}\n${(cont.total / 1e9).toFixed(2)}B\n${(cont.total / globalTotal * 100).toFixed(1)}%`}</title>
              </path>

              {continentCountries.map((country, countryIdx) => {
                const countryAngle = (country.population / cont.total) * angle;
                const countryEndAngle = countryStartAngle + countryAngle;
                
                const innerR = outerRadius;
                const outerR = radius;
                
                const cx1 = centerX + innerR * Math.cos(countryStartAngle);
                const cy1 = centerY + innerR * Math.sin(countryStartAngle);
                const cx2 = centerX + outerR * Math.cos(countryStartAngle);
                const cy2 = centerY + outerR * Math.sin(countryStartAngle);
                const cx3 = centerX + outerR * Math.cos(countryEndAngle);
                const cy3 = centerY + outerR * Math.sin(countryEndAngle);
                const cx4 = centerX + innerR * Math.cos(countryEndAngle);
                const cy4 = centerY + innerR * Math.sin(countryEndAngle);
                
                const largeCArc = countryAngle > Math.PI ? 1 : 0;
                
                const countryPath = [
                  `M ${cx1} ${cy1}`,
                  `L ${cx2} ${cy2}`,
                  `A ${outerR} ${outerR} 0 ${largeCArc} 1 ${cx3} ${cy3}`,
                  `L ${cx4} ${cy4}`,
                  `A ${innerR} ${innerR} 0 ${largeCArc} 0 ${cx1} ${cy1}`,
                  'Z'
                ].join(' ');
                
                countryStartAngle = countryEndAngle;
                
                return (
                  <path
                    key={country.country}
                    d={countryPath}
                    fill={populationData.colors[contIdx]}
                    opacity={0.5}
                    stroke="white"
                    strokeWidth={1}
                  >
                    <title>{`${country.country}\n${(country.population / 1e6).toFixed(1)}M`}</title>
                  </path>
                );
              })}
            </g>
          );
        })}

        <circle cx={centerX} cy={centerY} r={radius * 0.4} fill="white" stroke="#cbd5e1" strokeWidth={2} />
        <text x={centerX} y={centerY} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          全球人口
        </text>
        <text x={centerX} y={centerY + 20} textAnchor="middle" className="text-xs fill-slate-600">
          {(globalTotal / 1e9).toFixed(2)}B
        </text>
      </svg>
    );
  };

  const renderAnomaly = () => {
    const xMin = 1950;
    const xMax = 2010;
    const yMin = -20;
    const yMax = 70;

    const xScale = (year: number) => padding.left + ((year - xMin) / (xMax - xMin)) * chartWidth;
    const yScale = (change: number) => padding.top + chartHeight - ((change - yMin) / (yMax - yMin)) * chartHeight;

    return (
      <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
          人口变化异常检测 (5年百分比变化)
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

        <line x1={padding.left} y1={yScale(0)} x2={padding.left + chartWidth} y2={yScale(0)} stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" opacity={0.5} />

        <rect x={padding.left} y={padding.top} width={chartWidth} height={yScale(35) - padding.top} fill="#10b981" opacity={0.1} />
        <rect x={padding.left} y={yScale(-10)} width={chartWidth} height={padding.top + chartHeight - yScale(-10)} fill="#ef4444" opacity={0.1} />

        {anomalyData.map((d, i) => {
          const color = populationData.colors[populationData.continents.indexOf(d.continent)];
          return (
            <g key={i}>
              <circle
                cx={xScale(d.year)}
                cy={yScale(d.change)}
                r={8}
                fill={color}
                opacity={0.8}
                stroke="white"
                strokeWidth={2}
              />
              <text
                x={xScale(d.year) + 15}
                y={yScale(d.change) + 4}
                className="text-xs fill-slate-700 font-medium"
              >
                {d.country}
              </text>
            </g>
          );
        })}

        {[1960, 1970, 1980, 1990, 2000].map(year => (
          <g key={year}>
            <line x1={xScale(year)} y1={padding.top + chartHeight} x2={xScale(year)} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
            <text x={xScale(year)} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">{year}</text>
          </g>
        ))}

        {[-20, 0, 20, 40, 60].map(val => (
          <g key={val}>
            <line x1={padding.left - 5} y1={yScale(val)} x2={padding.left} y2={yScale(val)} stroke="#94a3b8" strokeWidth={1} />
            <text x={padding.left - 10} y={yScale(val) + 4} textAnchor="end" className="text-xs fill-slate-600">{val}%</text>
          </g>
        ))}

        <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">年份</text>
        <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">人口变化 (%)</text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-indigo-200 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              全球人口分析
            </h3>
            <p className="text-indigo-100 text-sm">
              多维度可视化人口变化趋势
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">1952-2007</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { id: 'stacked-bar' as const, label: '堆积柱状图', icon: '📊' },
            { id: 'area' as const, label: '面积图', icon: '📈' },
            { id: 'sunburst' as const, label: '太阳爆炸图', icon: '☀️' },
            { id: 'anomaly' as const, label: '异常检测', icon: '⚠️' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg font-medium transition-all ${
                viewMode === id
                  ? 'bg-indigo-100 text-indigo-700 border-2 border-indigo-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-xs text-center">{label}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-center mb-6">
          {viewMode === 'stacked-bar' && renderStackedBar()}
          {viewMode === 'area' && renderAreaChart()}
          {viewMode === 'sunburst' && renderSunburst()}
          {viewMode === 'anomaly' && renderAnomaly()}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {populationData.continents.map((continent, i) => (
            <div key={continent} className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: populationData.colors[i] }}></div>
              <span className="text-xs font-medium text-slate-700">{continent}</span>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200 mb-6">
          <h4 className="font-bold text-indigo-800 mb-4">📊 可视化方法对比</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">堆积柱状图 & 面积图</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>用途：</strong>展示各大洲人口占比随时间变化</div>
                <div>• <strong>优势：</strong>清晰展示相对比例和总量变化</div>
                <div>• <strong>洞察：</strong>亚洲人口占比从40%→61%</div>
                <div>• <strong>趋势：</strong>非洲增速最快，欧洲占比下降</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">太阳爆炸图 & 异常检测</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>太阳爆炸图：</strong>层级结构（大洲→国家）</div>
                <div>• <strong>交互性：</strong>鼠标悬停查看详细数据</div>
                <div>• <strong>异常检测：</strong>识别极端人口变化事件</div>
                <div>• <strong>案例：</strong>战争、石油、冲突影响人口</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔍</span>
              <span className="text-sm">关键发现</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• <strong>中国+印度：</strong>占全球37%</div>
              <div>• <strong>非洲崛起：</strong>增速最快大洲</div>
              <div>• <strong>欧洲老龄化：</strong>占比持续下降</div>
              <div>• <strong>美洲稳定：</strong>占比保持14%左右</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span className="text-sm">数据洞察</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 人口增长呈指数趋势</div>
              <div>• 经济发展影响人口结构</div>
              <div>• 战争冲突造成异常波动</div>
              <div>• 资源发现改变人口流动</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>📚</span>
              <span className="text-sm">实现工具</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• Plotly: px.bar(), px.area()</div>
              <div>• Plotly: px.sunburst()</div>
              <div>• Pandas: groupby(), pivot()</div>
              <div>• NumPy: 百分比变化计算</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
          <div className="flex gap-3">
            <span className="text-indigo-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-indigo-800 mb-2">人口数据的价值</div>
              <div className="text-xs text-indigo-700 space-y-1">
                <div>• <strong>政策制定：</strong>人口数据是公共政策的基础（教育、医疗、养老）</div>
                <div>• <strong>经济预测：</strong>人口结构影响劳动力供给和消费需求</div>
                <div>• <strong>资源配置：</strong>人口分布指导基础设施建设和资源调配</div>
                <div>• <strong>历史记录：</strong>异常变化往往对应重大历史事件</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
