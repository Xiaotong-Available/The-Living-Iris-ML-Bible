'use client';
import React, { useState, useMemo } from 'react';

type InterpolationMethod = 'forward' | 'backward' | 'linear';

export default function MissingValueInterpolation() {
  const [missingIndices, setMissingIndices] = useState<number[]>([8, 15, 22]);
  const [selectedMethod, setSelectedMethod] = useState<InterpolationMethod>('linear');

  const originalData = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < 30; i++) {
      const trend = 100 + i * 2;
      const seasonal = 10 * Math.sin(i * 0.5);
      const noise = (Math.random() - 0.5) * 5;
      data.push(trend + seasonal + noise);
    }
    return data;
  }, []);

  const dataWithMissing = useMemo(() => {
    return originalData.map((val, idx) => 
      missingIndices.includes(idx) ? null : val
    );
  }, [originalData, missingIndices]);

  const interpolatedData = useMemo(() => {
    const result = [...dataWithMissing];
    
    missingIndices.forEach(idx => {
      if (selectedMethod === 'forward') {
        let prevIdx = idx - 1;
        while (prevIdx >= 0 && result[prevIdx] === null) prevIdx--;
        if (prevIdx >= 0) result[idx] = result[prevIdx];
      } else if (selectedMethod === 'backward') {
        let nextIdx = idx + 1;
        while (nextIdx < result.length && result[nextIdx] === null) nextIdx++;
        if (nextIdx < result.length) result[idx] = result[nextIdx];
      } else if (selectedMethod === 'linear') {
        let prevIdx = idx - 1;
        while (prevIdx >= 0 && result[prevIdx] === null) prevIdx--;
        let nextIdx = idx + 1;
        while (nextIdx < result.length && result[nextIdx] === null) nextIdx++;
        
        if (prevIdx >= 0 && nextIdx < result.length) {
          const prevVal = result[prevIdx]!;
          const nextVal = result[nextIdx]!;
          const ratio = (idx - prevIdx) / (nextIdx - prevIdx);
          result[idx] = prevVal + ratio * (nextVal - prevVal);
        }
      }
    });
    
    return result;
  }, [dataWithMissing, missingIndices, selectedMethod]);

  const errors = useMemo(() => {
    return missingIndices.map(idx => ({
      index: idx,
      original: originalData[idx],
      interpolated: interpolatedData[idx] || 0,
      error: Math.abs(originalData[idx] - (interpolatedData[idx] || 0)),
    }));
  }, [originalData, interpolatedData, missingIndices]);

  const avgError = errors.reduce((sum, e) => sum + e.error, 0) / errors.length;

  const width = 450;
  const height = 300;
  const padding = { top: 40, right: 30, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allValues = originalData.filter(v => v !== null);
  const yMin = Math.min(...allValues) - 5;
  const yMax = Math.max(...allValues) + 5;
  const yRange = yMax - yMin;

  const xScale = (index: number) => padding.left + (index / (originalData.length - 1)) * chartWidth;
  const yScale = (value: number) => padding.top + chartHeight - ((value - yMin) / yRange) * chartHeight;

  const renderChart = (data: (number | null)[], title: string, showInterpolated: boolean = false) => (
    <svg width={width} height={height} className="border-2 border-slate-200 rounded-lg bg-white">
      <text x={width / 2} y={20} textAnchor="middle" className="text-sm font-bold fill-slate-700">
        {title}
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

      {showInterpolated && originalData.map((val, i) => {
        if (missingIndices.includes(i) && interpolatedData[i] !== null) {
          return (
            <line
              key={`guide-${i}`}
              x1={xScale(i)}
              y1={yScale(val)}
              x2={xScale(i)}
              y2={yScale(interpolatedData[i]!)}
              stroke="#ef4444"
              strokeWidth={1}
              strokeDasharray="3 3"
              opacity={0.5}
            />
          );
        }
        return null;
      })}

      <path
        d={data.map((val, i) => {
          if (val === null) return '';
          const x = xScale(i);
          const y = yScale(val);
          return i === 0 || data[i-1] === null ? `M ${x} ${y}` : `L ${x} ${y}`;
        }).join(' ')}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
      />

      {data.map((val, i) => {
        if (val !== null) {
          const isMissing = missingIndices.includes(i);
          return (
            <circle
              key={i}
              cx={xScale(i)}
              cy={yScale(val)}
              r={isMissing && showInterpolated ? 5 : 3}
              fill={isMissing && showInterpolated ? '#ef4444' : '#3b82f6'}
              stroke="white"
              strokeWidth={1}
            />
          );
        }
        return null;
      })}

      {data.map((val, i) => {
        if (val === null) {
          return (
            <g key={`missing-${i}`}>
              <circle
                cx={xScale(i)}
                cy={yScale(yMin + yRange * 0.5)}
                r={4}
                fill="none"
                stroke="#ef4444"
                strokeWidth={2}
              />
              <text
                x={xScale(i)}
                y={yScale(yMin + yRange * 0.5) - 10}
                textAnchor="middle"
                className="text-xs fill-red-600 font-bold"
              >
                ?
              </text>
            </g>
          );
        }
        return null;
      })}

      {showInterpolated && originalData.map((val, i) => {
        if (missingIndices.includes(i)) {
          return (
            <circle
              key={`original-${i}`}
              cx={xScale(i)}
              cy={yScale(val)}
              r={3}
              fill="#10b981"
              stroke="white"
              strokeWidth={1}
              opacity={0.7}
            />
          );
        }
        return null;
      })}

      {[0, 5, 10, 15, 20, 25, 29].map(i => (
        <g key={i}>
          <line
            x1={xScale(i)}
            y1={padding.top + chartHeight}
            x2={xScale(i)}
            y2={padding.top + chartHeight + 5}
            stroke="#94a3b8"
            strokeWidth={1}
          />
          <text
            x={xScale(i)}
            y={padding.top + chartHeight + 20}
            textAnchor="middle"
            className="text-xs fill-slate-600"
          >
            {i}
          </text>
        </g>
      ))}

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
              {value.toFixed(0)}
            </text>
          </g>
        );
      })}

      <text
        x={width / 2}
        y={height - 5}
        textAnchor="middle"
        className="text-xs fill-slate-600"
      >
        时间点
      </text>
      <text
        x={15}
        y={height / 2}
        textAnchor="middle"
        transform={`rotate(-90, 15, ${height / 2})`}
        className="text-xs fill-slate-600"
      >
        价格水平
      </text>
    </svg>
  );

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-purple-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              时间序列缺失值插值
            </h3>
            <p className="text-purple-100 text-sm">
              对比三种插值方法的效果
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-xs">
              <div className="font-mono">误差: {avgError.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 flex gap-2 flex-wrap">
          {[
            { id: 'forward' as const, label: '向前填充 (ffill)', icon: '⬅️', desc: '用前值填充' },
            { id: 'backward' as const, label: '向后填充 (bfill)', icon: '➡️', desc: '用后值填充' },
            { id: 'linear' as const, label: '线性插值', icon: '📐', desc: '线性估计' },
          ].map(({ id, label, icon, desc }) => (
            <button
              key={id}
              onClick={() => setSelectedMethod(id)}
              className={`flex flex-col items-center gap-1 px-4 py-3 rounded-lg font-medium transition-all ${
                selectedMethod === id
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-400'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{icon}</span>
                <span className="text-sm font-bold">{label}</span>
              </div>
              <span className="text-xs text-slate-500">{desc}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col items-center">
            <h4 className="text-sm font-bold text-slate-800 mb-3">原始数据（含缺失值）</h4>
            {renderChart(dataWithMissing, '缺失值标记为红色圆圈', false)}
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-sm font-bold text-slate-800 mb-3">插值后的数据</h4>
            {renderChart(interpolatedData, `${selectedMethod === 'forward' ? '向前填充' : selectedMethod === 'backward' ? '向后填充' : '线性插值'}结果`, true)}
            <div className="mt-2 flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>已知值</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>插值</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>真实值</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 mb-6">
          <h4 className="font-bold text-purple-800 mb-4">📊 插值误差统计</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-purple-300">
                  <th className="p-2 text-left text-purple-700">缺失位置</th>
                  <th className="p-2 text-right text-purple-700">真实值</th>
                  <th className="p-2 text-right text-purple-700">插值</th>
                  <th className="p-2 text-right text-purple-700">绝对误差</th>
                  <th className="p-2 text-right text-purple-700">相对误差</th>
                </tr>
              </thead>
              <tbody>
                {errors.map((err, i) => (
                  <tr key={i} className="border-b border-purple-200">
                    <td className="p-2 font-mono text-slate-700">t = {err.index}</td>
                    <td className="p-2 text-right font-mono text-slate-700">{err.original.toFixed(2)}</td>
                    <td className="p-2 text-right font-mono text-slate-700">{err.interpolated.toFixed(2)}</td>
                    <td className="p-2 text-right font-mono text-red-600">{err.error.toFixed(2)}</td>
                    <td className="p-2 text-right font-mono text-orange-600">{(err.error / err.original * 100).toFixed(1)}%</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-purple-400 font-bold">
                  <td className="p-2 text-purple-700" colSpan={3}>平均绝对误差</td>
                  <td className="p-2 text-right text-red-700 font-mono">{avgError.toFixed(2)}</td>
                  <td className="p-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 mb-6">
          <h4 className="font-bold text-blue-800 mb-4">📐 插值方法原理</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">⬅️</span>
                <h5 className="font-semibold text-purple-700 text-sm">向前填充</h5>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">x<sub>missing</sub> = x<sub>t-1</sub></div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 用缺失值前一个已知值填充</div>
                <div>• 假设值保持不变</div>
                <div>• pandas: df.ffill()</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">➡️</span>
                <h5 className="font-semibold text-pink-700 text-sm">向后填充</h5>
              </div>
              <div className="bg-pink-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">x<sub>missing</sub> = x<sub>t+1</sub></div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 用缺失值后一个已知值填充</div>
                <div>• 从未来借用信息</div>
                <div>• pandas: df.bfill()</div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">📐</span>
                <h5 className="font-semibold text-blue-700 text-sm">线性插值</h5>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center mb-2">
                <div className="font-mono text-xs">x = x₁ + α(x₂ - x₁)</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>• 前后值线性估计</div>
                <div>• α为时间距离比例</div>
                <div>• pandas: df.interpolate()</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300">
            <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
              <span>🎯</span>
              <span>方法选择建议</span>
            </h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>向前填充：</strong>数据平稳无趋势</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>向后填充：</strong>特殊场景（如反向回测）</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>线性插值：</strong>有趋势的时间序列</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>季节调整：</strong>有周期性的数据</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-300">
            <h4 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
              <span>⚠️</span>
              <span>注意事项</span>
            </h4>
            <div className="text-sm text-slate-700 space-y-2">
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>时间特性：</strong>必须考虑数据的时序性</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>缺失模式：</strong>分析缺失是随机还是系统性</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>数据特征：</strong>根据趋势、周期选择方法</span>
              </div>
              <div className="flex gap-2">
                <span className="text-orange-500">•</span>
                <span><strong>验证：</strong>通过留一法验证插值精度</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex gap-3">
            <span className="text-purple-500 text-xl">💡</span>
            <div>
              <div className="font-bold text-purple-800 mb-2">关键洞察</div>
              <div className="text-xs text-purple-700 space-y-1">
                <div>• <strong>红色虚线：</strong>连接真实值与插值，直观展示误差</div>
                <div>• <strong>线性插值：</strong>通常在有趋势的序列中表现最好</div>
                <div>• <strong>向前/向后：</strong>适用于数据变化缓慢的场景</div>
                <div>• <strong>实践：</strong>实际应用中可结合多种方法，或使用更高级的插值（样条、ARIMA预测）</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
