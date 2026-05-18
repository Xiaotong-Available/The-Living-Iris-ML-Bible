'use client';
import React, { useState, useMemo } from 'react';

interface CountryData {
  country: string;
  continent: string;
  gdp: number;
  lifeExp: number;
  population: number;
  year: number;
}

export default function GDPLifeExpectancyExplorer() {
  const [selectedYear, setSelectedYear] = useState(2007);
  const [showRegression, setShowRegression] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const gapminderData = useMemo(() => {
    const continents = ['Asia', 'Europe', 'Africa', 'Americas', 'Oceania'];
    const colors = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6'];
    
    const countries = [
      { name: 'China', continent: 'Asia', baseGDP: 1000, baseLife: 43, basePop: 556263527 },
      { name: 'India', continent: 'Asia', baseGDP: 600, baseLife: 37, basePop: 372000000 },
      { name: 'United States', continent: 'Americas', baseGDP: 13990, baseLife: 68, basePop: 157553000 },
      { name: 'Brazil', continent: 'Americas', baseGDP: 2000, baseLife: 50, basePop: 56602560 },
      { name: 'Japan', continent: 'Asia', baseGDP: 3500, baseLife: 63, basePop: 86459025 },
      { name: 'Germany', continent: 'Europe', baseGDP: 7500, baseLife: 67, basePop: 69145952 },
      { name: 'United Kingdom', continent: 'Europe', baseGDP: 9000, baseLife: 69, basePop: 50127000 },
      { name: 'France', continent: 'Europe', baseGDP: 8500, baseLife: 67, basePop: 42518000 },
      { name: 'Nigeria', continent: 'Africa', baseGDP: 400, baseLife: 36, basePop: 33119096 },
      { name: 'Egypt', continent: 'Africa', baseGDP: 900, baseLife: 41, basePop: 22404000 },
      { name: 'South Africa', continent: 'Africa', baseGDP: 1500, baseLife: 44, basePop: 14264000 },
      { name: 'Mexico', continent: 'Americas', baseGDP: 1800, baseLife: 50, basePop: 30144317 },
      { name: 'Canada', continent: 'Americas', baseGDP: 11000, baseLife: 69, basePop: 15082037 },
      { name: 'Australia', continent: 'Oceania', baseGDP: 10000, baseLife: 69, basePop: 8691000 },
      { name: 'Russia', continent: 'Europe', baseGDP: 2500, baseLife: 64, basePop: 110000000 },
      { name: 'Indonesia', continent: 'Asia', baseGDP: 800, baseLife: 37, basePop: 82052000 },
      { name: 'Pakistan', continent: 'Asia', baseGDP: 500, baseLife: 43, basePop: 39300000 },
      { name: 'Bangladesh', continent: 'Asia', baseGDP: 400, baseLife: 37, basePop: 46886859 },
      { name: 'Vietnam', continent: 'Asia', baseGDP: 600, baseLife: 40, basePop: 26246839 },
      { name: 'Philippines', continent: 'Asia', baseGDP: 700, baseLife: 47, basePop: 22438691 },
    ];

    const data: CountryData[] = [];
    
    for (let year = 1952; year <= 2007; year += 5) {
      countries.forEach(c => {
        const yearProgress = (year - 1952) / 55;
        const gdpGrowth = Math.pow(1 + 0.03, year - 1952);
        const lifeGrowth = yearProgress * 30;
        const popGrowth = Math.pow(1 + 0.015, year - 1952);
        
        let gdp = c.baseGDP * gdpGrowth * (0.9 + Math.random() * 0.2);
        let lifeExp = Math.min(85, c.baseLife + lifeGrowth + (Math.random() - 0.5) * 3);
        
        if (c.name === 'Rwanda' && year >= 1992 && year <= 1997) {
          lifeExp -= 20;
        }
        
        data.push({
          country: c.name,
          continent: c.continent,
          gdp,
          lifeExp,
          population: c.basePop * popGrowth,
          year,
        });
      });
    }
    
    return { data, continents, colors };
  }, []);

  const yearData = useMemo(() => {
    return gapminderData.data.filter(d => d.year === selectedYear);
  }, [gapminderData.data, selectedYear]);

  const regressionLine = useMemo(() => {
    if (!showRegression) return null;
    
    const logGDP = yearData.map(d => Math.log(d.gdp));
    const lifeExp = yearData.map(d => d.lifeExp);
    
    const n = logGDP.length;
    const sumX = logGDP.reduce((a, b) => a + b, 0);
    const sumY = lifeExp.reduce((a, b) => a + b, 0);
    const sumXY = logGDP.reduce((sum, x, i) => sum + x * lifeExp[i], 0);
    const sumX2 = logGDP.reduce((sum, x) => sum + x * x, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    return { slope, intercept };
  }, [yearData, showRegression]);

  const countryTrajectory = useMemo(() => {
    if (!selectedCountry) return [];
    return gapminderData.data.filter(d => d.country === selectedCountry);
  }, [selectedCountry, gapminderData.data]);

  const width = 700;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const gdpMin = 200;
  const gdpMax = 50000;
  const lifeMin = 30;
  const lifeMax = 85;

  const xScale = (gdp: number) => padding.left + (Math.log(gdp) - Math.log(gdpMin)) / (Math.log(gdpMax) - Math.log(gdpMin)) * chartWidth;
  const yScale = (life: number) => padding.top + chartHeight - ((life - lifeMin) / (lifeMax - lifeMin)) * chartHeight;

  const getColor = (continent: string) => {
    const idx = gapminderData.continents.indexOf(continent);
    return gapminderData.colors[idx];
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              GDP与预期寿命关系探索
            </h3>
            <p className="text-cyan-100 text-sm">
              数据讲故事：经济发展与健康水平
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">年份: {selectedYear}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">选择年份: {selectedYear}</label>
            </div>
            <input
              type="range"
              min="1952"
              max="2007"
              step="5"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1952</span>
              <span>2007</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowRegression(!showRegression)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                showRegression
                  ? 'bg-cyan-100 text-cyan-700 border-2 border-cyan-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {showRegression ? '✓' : '○'} 回归线
            </button>
            {selectedCountry && (
              <button
                onClick={() => setSelectedCountry(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                清除轨迹
              </button>
            )}
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
            <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
              人均GDP vs 预期寿命 ({selectedYear})
            </text>

            <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />
            <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#94a3b8" strokeWidth={2} />

            {regressionLine && (
              <line
                x1={xScale(gdpMin)}
                y1={yScale(regressionLine.intercept + regressionLine.slope * Math.log(gdpMin))}
                x2={xScale(gdpMax)}
                y2={yScale(regressionLine.intercept + regressionLine.slope * Math.log(gdpMax))}
                stroke="#6366f1"
                strokeWidth={2}
                strokeDasharray="5 5"
                opacity={0.7}
              />
            )}

            {countryTrajectory.length > 0 && (
              <>
                <path
                  d={countryTrajectory.map((d, i) => {
                    const x = xScale(d.gdp);
                    const y = yScale(d.lifeExp);
                    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  opacity={0.5}
                />
                {countryTrajectory.map((d, i) => (
                  <circle
                    key={i}
                    cx={xScale(d.gdp)}
                    cy={yScale(d.lifeExp)}
                    r={3}
                    fill="#8b5cf6"
                    opacity={0.6}
                  />
                ))}
              </>
            )}

            {yearData.map((d, i) => {
              const radius = Math.sqrt(d.population / 1000000) * 2;
              return (
                <circle
                  key={i}
                  cx={xScale(d.gdp)}
                  cy={yScale(d.lifeExp)}
                  r={Math.max(3, Math.min(radius, 20))}
                  fill={getColor(d.continent)}
                  opacity={0.7}
                  stroke="white"
                  strokeWidth={1}
                  className="cursor-pointer hover:opacity-100"
                  onClick={() => setSelectedCountry(d.country)}
                >
                  <title>{`${d.country}\nGDP: $${d.gdp.toFixed(0)}\n寿命: ${d.lifeExp.toFixed(1)}岁\n人口: ${(d.population / 1000000).toFixed(1)}M`}</title>
                </circle>
              );
            })}

            {[500, 1000, 5000, 10000, 50000].map(v => (
              <g key={v}>
                <line x1={xScale(v)} y1={padding.top + chartHeight} x2={xScale(v)} y2={padding.top + chartHeight + 5} stroke="#94a3b8" strokeWidth={1} />
                <text x={xScale(v)} y={padding.top + chartHeight + 20} textAnchor="middle" className="text-xs fill-slate-600">
                  {v >= 1000 ? `$${v/1000}k` : `$${v}`}
                </text>
              </g>
            ))}

            {[40, 50, 60, 70, 80].map(v => (
              <g key={v}>
                <line x1={padding.left - 5} y1={yScale(v)} x2={padding.left} y2={yScale(v)} stroke="#94a3b8" strokeWidth={1} />
                <text x={padding.left - 10} y={yScale(v) + 4} textAnchor="end" className="text-xs fill-slate-600">{v}</text>
              </g>
            ))}

            <text x={width / 2} y={height - 10} textAnchor="middle" className="text-xs fill-slate-700 font-medium">
              人均GDP (USD, 对数尺度)
            </text>
            <text x={15} y={height / 2} textAnchor="middle" transform={`rotate(-90, 15, ${height / 2})`} className="text-xs fill-slate-700 font-medium">
              预期寿命 (岁)
            </text>
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {gapminderData.continents.map((continent, i) => (
            <div key={continent} className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: gapminderData.colors[i] }}></div>
              <span className="text-xs font-medium text-slate-700">{continent}</span>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-200 mb-6">
          <h4 className="font-bold text-cyan-800 mb-4">📊 数据洞察</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-blue-700 mb-3 text-sm">整体趋势</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>正相关：</strong>人均GDP越高，预期寿命越长</div>
                <div>• <strong>对数关系：</strong>边际效益递减</div>
                <div>• <strong>收敛：</strong>高收入国家寿命差距缩小</div>
                <div>• <strong>发展：</strong>1952→2007年整体右上移动</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h5 className="font-semibold text-purple-700 mb-3 text-sm">异常案例</h5>
              <div className="text-xs text-slate-600 space-y-2">
                <div>• <strong>高GDP低寿命：</strong>资源诅咒或健康体系问题</div>
                <div>• <strong>低GDP高寿命：</strong>社会保障体系完善</div>
                <div>• <strong>非洲挑战：</strong>经济增长未充分转化为健康</div>
                <div>• <strong>时间轨迹：</strong>点击气泡查看国家发展路径</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>📈</span>
              <span className="text-sm">可视化元素</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• <strong>X轴：</strong>对数尺度GDP</div>
              <div>• <strong>Y轴：</strong>预期寿命</div>
              <div>• <strong>大小：</strong>人口数量</div>
              <div>• <strong>颜色：</strong>所属大洲</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
              <span>🔍</span>
              <span className="text-sm">探索功能</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• <strong>时间滑块：</strong>观察演变</div>
              <div>• <strong>回归线：</strong>整体趋势</div>
              <div>• <strong>点击气泡：</strong>国家轨迹</div>
              <div>• <strong>悬停：</strong>详细信息</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              <span className="text-sm">数据故事</span>
            </h4>
            <div className="text-xs text-slate-700 space-y-1">
              <div>• 经济≠健康自动改善</div>
              <div>• 政策和制度很关键</div>
              <div>• 发展模式多样化</div>
              <div>• 历史事件影响轨迹</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
          <div className="flex gap-3">
            <span className="text-cyan-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-cyan-800 mb-2">数据讲故事的艺术</div>
              <div className="text-xs text-cyan-700 space-y-1">
                <div>• <strong>Gapminder：</strong>Hans Rosling教授通过动态气泡图讲述全球发展故事</div>
                <div>• <strong>多维度：</strong>时间、空间、经济、健康多个维度融合在一张图中</div>
                <div>• <strong>交互性：</strong>允许观众自主探索数据，发现自己的故事</div>
                <div>• <strong>实现：</strong>Plotly、D3.js等工具可创建更丰富的交互式可视化</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
