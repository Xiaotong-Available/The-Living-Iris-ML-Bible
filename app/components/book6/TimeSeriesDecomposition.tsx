'use client';
import React, { useState, useMemo } from 'react';

type DecompositionModel = 'additive' | 'multiplicative';

export default function TimeSeriesDecomposition() {
  const [model, setModel] = useState<DecompositionModel>('additive');
  const [seasonPeriod, setSeasonPeriod] = useState(12);

  const timeSeriesData = useMemo(() => {
    const data: number[] = [];
    const length = 120;
    
    for (let t = 0; t < length; t++) {
      const trend = 100 + t * 0.5;
      const seasonal = 10 * Math.sin(2 * Math.PI * t / seasonPeriod);
      const cyclic = 5 * Math.sin(2 * Math.PI * t / 48);
      const irregular = (Math.random() - 0.5) * 3;
      
      if (model === 'additive') {
        data.push(trend + seasonal + cyclic + irregular);
      } else {
        data.push(trend * (1 + seasonal / 100) * (1 + cyclic / 100) * (1 + irregular / 100));
      }
    }
    
    return data;
  }, [model, seasonPeriod]);

  const decomposedData = useMemo(() => {
    const movingAverage = (data: number[], window: number): (number | null)[] => {
      const result: (number | null)[] = [];
      for (let i = 0; i < data.length; i++) {
        if (i < Math.floor(window / 2) || i >= data.length - Math.floor(window / 2)) {
          result.push(null);
        } else {
          let sum = 0;
          for (let j = i - Math.floor(window / 2); j <= i + Math.floor(window / 2); j++) {
            sum += data[j];
          }
          result.push(sum / window);
        }
      }
      return result;
    };

    const trend = movingAverage(timeSeriesData, seasonPeriod);
    
    const detrended: (number | null)[] = timeSeriesData.map((val, i) => {
      if (trend[i] === null) return null;
      if (model === 'additive') {
        return val - trend[i]!;
      } else {
        return val / trend[i]!;
      }
    });

    const seasonalByPeriod: Record<number, number[]> = {};
    detrended.forEach((val, i) => {
      if (val !== null) {
        const periodIdx = i % seasonPeriod;
        if (!seasonalByPeriod[periodIdx]) seasonalByPeriod[periodIdx] = [];
        seasonalByPeriod[periodIdx].push(val);
      }
    });

    const seasonalPattern: Record<number, number> = {};
    Object.keys(seasonalByPeriod).forEach(key => {
      const values = seasonalByPeriod[parseInt(key)];
      const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
      seasonalPattern[parseInt(key)] = avg;
    });

    if (model === 'multiplicative') {
      const avgSeasonal = Object.values(seasonalPattern).reduce((sum, v) => sum + v, 0) / Object.values(seasonalPattern).length;
      Object.keys(seasonalPattern).forEach(key => {
        seasonalPattern[parseInt(key)] = seasonalPattern[parseInt(key)] / avgSeasonal;
      });
    }

    const seasonal = timeSeriesData.map((_, i) => seasonalPattern[i % seasonPeriod] || 0);
    
    const irregular = timeSeriesData.map((val, i) => {
      if (trend[i] === null) return 0;
      if (model === 'additive') {
        return val - trend[i]! - seasonal[i];
      } else {
        return val / (trend[i]! * seasonal[i]);
      }
    });

    return {
      original: timeSeriesData,
      trend: trend.map(v => v || 0),
      seasonal,
      irregular,
    };
  }, [timeSeriesData, seasonPeriod, model]);

  const width = 700;
  const height = 180;
  const padding = { top: 30, right: 30, bottom: 30, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const renderComponent = (data: number[], title: string, color: string, yLabel: string) => {
    const yMin = Math.min(...data);
    const yMax = Math.max(...data);
    const yRange = yMax - yMin;
    const yPadding = yRange * 0.1;

    const xScale = (index: number) => padding.left + (index / (data.length - 1)) * chartWidth;
    const yScale = (value: number) => padding.top + chartHeight - ((value - (yMin - yPadding)) / (yRange + 2 * yPadding)) * chartHeight;

    return (
      <svg width={width} height={height} className="border border-slate-200 rounded-lg bg-white">
        <text x={width / 2} y={18} textAnchor="middle" className="text-xs font-bold fill-slate-700">
          {title}
        </text>

        <line x1={padding.left} y1={padding.top + chartHeight} x2={padding.left + chartWidth} y2={padding.top + chartHeight} stroke="#cbd5e1" strokeWidth={1} />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + chartHeight} stroke="#cbd5e1" strokeWidth={1} />

        {title.includes('Original') || title.includes('Trend') ? (
          <line x1={padding.left} y1={yScale((yMin + yMax) / 2)} x2={padding.left + chartWidth} y2={yScale((yMin + yMax) / 2)} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
        ) : null}

        <path
          d={data.map((value, i) => {
            const x = xScale(i);
            const y = yScale(value);
            return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
          }).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
        />

        {[0, 30, 60, 90, 119].map(i => (
          <g key={i}>
            <line x1={xScale(i)} y1={padding.top + chartHeight} x2={xScale(i)} y2={padding.top + chartHeight + 3} stroke="#94a3b8" strokeWidth={1} />
            <text x={xScale(i)} y={padding.top + chartHeight + 15} textAnchor="middle" className="text-xs fill-slate-500">{i}</text>
          </g>
        ))}

        {Array.from({ length: 4 }).map((_, i) => {
          const value = yMin - yPadding + ((i + 1) / 5) * (yRange + 2 * yPadding);
          return (
            <g key={i}>
              <text x={padding.left - 8} y={yScale(value) + 3} textAnchor="end" className="text-xs fill-slate-500">
                {value.toFixed(0)}
              </text>
            </g>
          );
        })}

        <text x={10} y={height / 2} textAnchor="middle" transform={`rotate(-90, 10, ${height / 2})`} className="text-xs fill-slate-600">
          {yLabel}
        </text>
      </svg>
    );
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              时间序列分解
            </h3>
            <p className="text-orange-100 text-sm">
              拆解趋势、季节、循环和随机成分
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">{model === 'additive' ? '加法模型' : '乘法模型'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">分解模型</label>
            </div>
            <div className="flex gap-2">
              {[
                { id: 'additive' as const, label: '加法模型', formula: 'X = T + S + I' },
                { id: 'multiplicative' as const, label: '乘法模型', formula: 'X = T × S × I' },
              ].map(({ id, label, formula }) => (
                <button
                  key={id}
                  onClick={() => setModel(id)}
                  className={`flex-1 flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                    model === id
                      ? 'bg-orange-100 text-orange-700 border-2 border-orange-400'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span className="text-sm font-bold">{label}</span>
                  <span className="text-xs font-mono">{formula}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700">
                季节周期: {seasonPeriod}个时间点
              </label>
              <span className="text-xs text-slate-500">调节周期长度</span>
            </div>
            <input
              type="range"
              min="6"
              max="24"
              step="3"
              value={seasonPeriod}
              onChange={(e) => setSeasonPeriod(parseInt(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>6 (短周期)</span>
              <span>24 (长周期)</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 mb-6">
          {renderComponent(decomposedData.original, 'Original - 原始时间序列 X(t)', '#3b82f6', 'X(t)')}
          {renderComponent(decomposedData.trend, 'Trend - 趋势成分 T(t)', '#10b981', 'T(t)')}
          {renderComponent(decomposedData.seasonal, 'Seasonal - 季节成分 S(t)', '#f59e0b', 'S(t)')}
          {renderComponent(decomposedData.irregular, 'Irregular - 随机成分 I(t)', '#ef4444', 'I(t)')}
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-200 mb-6">
          <h4 className="font-bold text-orange-800 mb-4">📐 时间序列分解模型</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">➕</span>
                <h5 className="font-semibold text-blue-700 text-sm">加法模型</h5>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 mb-3">
                <div className="font-mono text-sm text-center mb-2">X(t) = T(t) + S(t) + C(t) + I(t)</div>
                <div className="text-xs text-slate-600 text-center">各成分直接相加</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>适用：</strong>季节性波动幅度恒定</div>
                <div>• <strong>特点：</strong>季节成分不随趋势变化</div>
                <div>• <strong>例子：</strong>气温、降雨量</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">✖️</span>
                <h5 className="font-semibold text-purple-700 text-sm">乘法模型</h5>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 mb-3">
                <div className="font-mono text-sm text-center mb-2">X(t) = T(t) × S(t) × C(t) × I(t)</div>
                <div className="text-xs text-slate-600 text-center">各成分相乘组合</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• <strong>适用：</strong>季节性波动随趋势增大</div>
                <div>• <strong>特点：</strong>季节成分随趋势按比例变化</div>
                <div>• <strong>例子：</strong>销售额、股票价格</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
          <h4 className="font-bold text-blue-800 mb-4">🔍 四大成分详解</h4>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <h5 className="font-semibold text-green-700 text-sm">趋势 T(t)</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 长期总体变化方向</div>
                <div>• 持续上升或下降</div>
                <div>• 移动平均法提取</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <h5 className="font-semibold text-amber-700 text-sm">季节 S(t)</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 固定周期的重复模式</div>
                <div>• 如年度、季度、月度</div>
                <div>• 频率已知且恒定</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <h5 className="font-semibold text-purple-700 text-sm">循环 C(t)</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 长周期波动</div>
                <div>• 周期不固定</div>
                <div>• 与经济周期相关</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <h5 className="font-semibold text-red-700 text-sm">随机 I(t)</h5>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 不规则波动</div>
                <div>• 无法预测部分</div>
                <div>• 包含噪声和异常</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>✓</span>
              <span>分解的作用</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>理解数据：</strong>识别不同成分的贡献</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>季节调整：</strong>消除季节性影响</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>趋势分析：</strong>专注长期变化</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>预测：</strong>分别建模各成分</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
              <span>🛠️</span>
              <span>实现方法</span>
            </h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex gap-2">
                <span className="text-purple-500">•</span>
                <span><strong>移动平均：</strong>提取趋势成分</span>
              </div>
              <div className="flex gap-2">
                <span className="text-purple-500">•</span>
                <span><strong>去趋势：</strong>X(t) - T(t) 或 X(t) / T(t)</span>
              </div>
              <div className="flex gap-2">
                <span className="text-purple-500">•</span>
                <span><strong>周期平均：</strong>提取季节模式</span>
              </div>
              <div className="flex gap-2">
                <span className="text-purple-500">•</span>
                <span><strong>残差：</strong>去除趋势和季节后的部分</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-200">
          <div className="flex gap-3">
            <span className="text-orange-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-orange-800 mb-2">关键洞察</div>
              <div className="text-xs text-orange-700 space-y-1">
                <div>• <strong>模型选择：</strong>根据季节性波动是否随趋势变化选择加法或乘法模型</div>
                <div>• <strong>趋势平滑：</strong>移动平均窗口越大，趋势越平滑，但两端会丢失数据</div>
                <div>• <strong>季节周期：</strong>需要根据业务知识确定（年度=12个月，季度=4等）</div>
                <div>• <strong>Python实现：</strong>statsmodels.tsa.seasonal_decompose()</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
