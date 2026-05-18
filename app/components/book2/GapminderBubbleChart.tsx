'use client';

import React, { useState } from 'react';

export default function GapminderBubbleChart() {
  const [year, setYear] = useState(2000);
  const [showLabels, setShowLabels] = useState(true);

  // 模拟Gapminder数据（简化版）
  const countries = [
    { name: 'China', continent: 'Asia', color: '#ef4444' },
    { name: 'India', continent: 'Asia', color: '#ef4444' },
    { name: 'USA', continent: 'Americas', color: '#3b82f6' },
    { name: 'Brazil', continent: 'Americas', color: '#3b82f6' },
    { name: 'Japan', continent: 'Asia', color: '#ef4444' },
    { name: 'Germany', continent: 'Europe', color: '#10b981' },
    { name: 'UK', continent: 'Europe', color: '#10b981' },
    { name: 'France', continent: 'Europe', color: '#10b981' },
    { name: 'Nigeria', continent: 'Africa', color: '#f59e0b' },
    { name: 'Egypt', continent: 'Africa', color: '#f59e0b' },
  ];

  // 根据年份生成数据
  const getData = (y: number) => {
    const yearProgress = (y - 1960) / (2020 - 1960);
    
    return countries.map(country => {
      let gdp, life, pop;
      
      if (country.name === 'China') {
        gdp = 500 + yearProgress * 15000;
        life = 45 + yearProgress * 30;
        pop = 650 + yearProgress * 750;
      } else if (country.name === 'India') {
        gdp = 400 + yearProgress * 7000;
        life = 40 + yearProgress * 30;
        pop = 450 + yearProgress * 950;
      } else if (country.name === 'USA') {
        gdp = 15000 + yearProgress * 45000;
        life = 70 + yearProgress * 10;
        pop = 180 + yearProgress * 150;
      } else if (country.name === 'Brazil') {
        gdp = 1000 + yearProgress * 14000;
        life = 55 + yearProgress * 20;
        pop = 70 + yearProgress * 140;
      } else if (country.name === 'Japan') {
        gdp = 8000 + yearProgress * 32000;
        life = 68 + yearProgress * 16;
        pop = 90 + yearProgress * 37;
      } else if (country.name === 'Germany') {
        gdp = 10000 + yearProgress * 36000;
        life = 69 + yearProgress * 12;
        pop = 73 + yearProgress * 10;
      } else if (country.name === 'UK') {
        gdp = 9000 + yearProgress * 35000;
        life = 71 + yearProgress * 10;
        pop = 52 + yearProgress * 15;
      } else if (country.name === 'France') {
        gdp = 9500 + yearProgress * 35000;
        life = 70 + yearProgress * 12;
        pop = 45 + yearProgress * 22;
      } else if (country.name === 'Nigeria') {
        gdp = 300 + yearProgress * 5000;
        life = 38 + yearProgress * 18;
        pop = 45 + yearProgress * 160;
      } else {
        gdp = 400 + yearProgress * 6000;
        life = 43 + yearProgress * 28;
        pop = 28 + yearProgress * 72;
      }
      
      return {
        ...country,
        gdp: Math.round(gdp),
        lifeExpectancy: Math.round(life * 10) / 10,
        population: Math.round(pop)
      };
    });
  };

  const data = getData(year);

  const toSVG = (gdp: number, life: number, pop: number) => ({
    x: Math.log10(gdp) * 80 - 100,
    y: 450 - (life - 30) * 6,
    r: Math.sqrt(pop) / 2.5
  });

  return (
    <div className="w-full bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-pink-800 mb-2">
          7.5 Plotly气泡图：Gapminder数据可视化
        </h3>
        <p className="text-sm text-pink-600">探索全球健康、财富与人口的关系演变</p>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              年份：{year}
            </label>
            <input
              type="range"
              min="1960"
              max="2020"
              step="10"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full h-3 bg-pink-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1960</span>
              <span>2020</span>
            </div>
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="w-4 h-4 text-pink-600"
              />
              <span className="text-sm font-semibold text-slate-700">显示国家名称</span>
            </label>
          </div>
        </div>
      </div>

      {/* 气泡图 */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 600 500" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="80" y1="450" x2="550" y2="450" stroke="#94a3b8" strokeWidth="2" />
          <line x1="80" y1="50" x2="80" y2="450" stroke="#94a3b8" strokeWidth="2" />
          
          {/* X轴刻度（对数刻度） */}
          {[500, 1000, 5000, 10000, 50000].map((val, i) => {
            const x = 80 + Math.log10(val) * 80 - 100;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="450" x2={x} y2="455" stroke="#94a3b8" strokeWidth="1" />
                <text x={x} y="470" textAnchor="middle" className="text-xs fill-slate-600">
                  {val >= 1000 ? `$${val / 1000}k` : `$${val}`}
                </text>
              </g>
            );
          })}

          {/* Y轴刻度 */}
          {[30, 40, 50, 60, 70, 80].map((val) => {
            const y = 450 - (val - 30) * 6;
            return (
              <g key={`y-${val}`}>
                <line x1="75" y1={y} x2="80" y2={y} stroke="#94a3b8" strokeWidth="1" />
                <text x="65" y={y + 4} textAnchor="end" className="text-xs fill-slate-600">
                  {val}
                </text>
              </g>
            );
          })}

          {/* 轴标签 */}
          <text x="315" y="495" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
            GDP per Capita (对数刻度)
          </text>
          <text x="20" y="250" textAnchor="middle" transform="rotate(-90, 20, 250)" className="text-sm fill-slate-700 font-semibold">
            Life Expectancy (years)
          </text>

          {/* 气泡 */}
          {data.map((country, idx) => {
            const bubble = toSVG(country.gdp, country.lifeExpectancy, country.population);
            return (
              <g key={idx}>
                <circle
                  cx={bubble.x}
                  cy={bubble.y}
                  r={bubble.r}
                  fill={country.color}
                  opacity="0.6"
                  stroke={country.color}
                  strokeWidth="2"
                  className="transition-all duration-300"
                >
                  <title>{`${country.name}\nGDP: $${country.gdp}\n预期寿命: ${country.lifeExpectancy}岁\n人口: ${country.population}M`}</title>
                </circle>
                {showLabels && bubble.r > 15 && (
                  <text
                    x={bubble.x}
                    y={bubble.y + 4}
                    textAnchor="middle"
                    className="text-xs fill-slate-800 font-semibold pointer-events-none"
                  >
                    {country.name}
                  </text>
                )}
              </g>
            );
          })}

          {/* 图例 */}
          <g transform="translate(450, 70)">
            <rect x="0" y="0" width="140" height="130" fill="white" stroke="#e2e8f0" strokeWidth="1" rx="4" />
            <text x="10" y="20" className="text-xs fill-slate-700 font-bold">洲际</text>
            
            {[
              { name: 'Asia', color: '#ef4444', label: '亚洲' },
              { name: 'Americas', color: '#3b82f6', label: '美洲' },
              { name: 'Europe', color: '#10b981', label: '欧洲' },
              { name: 'Africa', color: '#f59e0b', label: '非洲' }
            ].map((continent, idx) => (
              <g key={continent.name} transform={`translate(10, ${35 + idx * 22})`}>
                <circle cx="8" cy="0" r="6" fill={continent.color} opacity="0.6" />
                <text x="20" y="4" className="text-xs fill-slate-700">{continent.label}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 bg-slate-800 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码（Plotly）：</div>
        <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`import plotly.express as px

# 加载Gapminder数据
df = px.data.gapminder()
df_year = df[df['year'] == ${year}]

# 创建气泡图
fig = px.scatter(df_year, 
                 x="gdpPercap", 
                 y="lifeExp",
                 size="pop",  # 气泡大小 = 人口
                 color="continent",  # 颜色 = 洲际
                 hover_name="country",
                 log_x=True,  # X轴对数刻度
                 size_max=60,
                 title=f'Gapminder ${year}')

fig.show()`}
        </pre>
      </div>

      {/* 说明 */}
      <div className="mt-4 bg-pink-50 border-l-4 border-pink-400 rounded-r-lg p-3">
        <div className="text-sm text-pink-800">
          <strong>💡 气泡图的三个维度：</strong><br/>
          • <strong>X轴</strong>：人均GDP（财富水平，对数刻度）<br/>
          • <strong>Y轴</strong>：预期寿命（健康水平）<br/>
          • <strong>气泡大小</strong>：人口数量<br/>
          • <strong>颜色</strong>：所属洲际<br/>
          • 拖动年份滑块观察全球发展趋势
        </div>
      </div>
    </div>
  );
}
