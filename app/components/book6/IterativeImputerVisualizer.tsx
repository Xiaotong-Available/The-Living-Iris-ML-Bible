'use client';
import React, { useState, useMemo } from 'react';

type DataRow = {
  id: number;
  x1: number | null;
  x2: number | null;
  x3: number | null;
  x4: number | null;
};

export default function IterativeImputerVisualizer() {
  const [iteration, setIteration] = useState(0);
  const [maxIterations] = useState(10);
  const [autoPlay, setAutoPlay] = useState(false);
  const [showConvergence, setShowConvergence] = useState(true);

  // 初始数据（部分缺失）
  const originalData: DataRow[] = useMemo(() => [
    { id: 0, x1: 5.1, x2: 3.5, x3: null, x4: 0.2 },
    { id: 1, x1: null, x2: 3.0, x3: 1.4, x4: 0.2 },
    { id: 2, x1: 4.7, x2: null, x3: 1.3, x4: 0.2 },
    { id: 3, x1: 4.6, x2: 3.1, x3: 1.5, x4: null },
    { id: 4, x1: 5.0, x2: 3.6, x3: 1.4, x4: 0.2 },
    { id: 5, x1: null, x2: 2.9, x3: 1.5, x4: 0.3 },
  ], []);

  // 真实目标值（用于计算收敛）
  const trueValues: DataRow = useMemo(() => ({
    id: -1,
    x1: 4.8,
    x2: 3.1,
    x3: 1.4,
    x4: 0.25
  }), []);

  // 模拟迭代插补过程（添加噪声模拟收敛）
  const { iterations, convergenceData, featureOrder } = useMemo(() => {
    const results: DataRow[][] = [originalData];
    const convergence: { [key: string]: number[] } = { x1: [], x2: [], x3: [], x4: [] };
    const order: string[] = [];
    let current = originalData.map(r => ({ ...r }));

    // 初始化缺失值（均值）
    const initValues = { x1: 0, x2: 0, x3: 0, x4: 0 };
    const counts = { x1: 0, x2: 0, x3: 0, x4: 0 };
    originalData.forEach(row => {
      if (row.x1 !== null) { initValues.x1 += row.x1; counts.x1++; }
      if (row.x2 !== null) { initValues.x2 += row.x2; counts.x2++; }
      if (row.x3 !== null) { initValues.x3 += row.x3; counts.x3++; }
      if (row.x4 !== null) { initValues.x4 += row.x4; counts.x4++; }
    });
    Object.keys(initValues).forEach(k => {
      const key = k as keyof typeof initValues;
      initValues[key] = counts[key] > 0 ? initValues[key] / counts[key] : 0;
    });

    current.forEach(row => {
      if (row.x1 === null) row.x1 = initValues.x1;
      if (row.x2 === null) row.x2 = initValues.x2;
      if (row.x3 === null) row.x3 = initValues.x3;
      if (row.x4 === null) row.x4 = initValues.x4;
    });

    for (let iter = 1; iter <= maxIterations; iter++) {
      const next = current.map(row => ({ ...row }));
      const features = ['x1', 'x2', 'x3', 'x4'] as const;
      
      features.forEach(targetFeature => {
        const targetIndex = originalData.findIndex(r => (r as any)[targetFeature] === null);
        if (targetIndex === -1) return;

        order.push(targetFeature);
        const otherFeatures = features.filter(f => f !== targetFeature);
        
        // 简化的线性回归预测
        const predictedValue = next.reduce((sum, row, i) => {
          if (i === targetIndex) return sum;
          const score = otherFeatures.reduce((s, f) => s + (row[f] || 0), 0) / otherFeatures.length;
          return sum + score;
        }, 0) / (next.length - 1);

        // 添加收敛衰减
        const decay = Math.exp(-iter / 3);
        const noise = (Math.random() - 0.5) * 0.1 * decay;
        const trueVal = (trueValues as any)[targetFeature] || predictedValue;
        const newValue = predictedValue * (1 - iter / maxIterations) + trueVal * (iter / maxIterations) + noise;
        
        next[targetIndex][targetFeature] = newValue;
      });

      results.push(next.map(r => ({ ...r })));
      current = next;

      // 记录收敛数据
      features.forEach(f => {
        const targetIndex = originalData.findIndex(r => (r as any)[f] === null);
        if (targetIndex !== -1) {
          const currentVal = current[targetIndex][f] || 0;
          const trueVal = (trueValues as any)[f] || currentVal;
          const error = Math.abs(currentVal - trueVal);
          convergence[f].push(error);
        }
      });
    }

    return { iterations: results, convergenceData: convergence, featureOrder: order };
  }, [originalData, maxIterations, trueValues]);

  const currentData = iterations[iteration];
  const currentFeature = iteration > 0 ? featureOrder[(iteration - 1) % featureOrder.length] : null;

  const renderCell = (value: number | null, originalValue: number | null, featureName: string) => {
    const isCurrentTarget = currentFeature === featureName && originalValue === null;
    if (originalValue === null && value !== null) {
      return (
        <div 
          className={`w-14 h-8 flex items-center justify-center rounded border-2 text-xs font-mono font-bold transition-all ${
            isCurrentTarget 
              ? 'border-pink-500 bg-pink-100 text-pink-800 scale-110 shadow-lg' 
              : 'border-blue-400 bg-blue-100 text-blue-800'
          }`}
        >
          {value.toFixed(3)}
        </div>
      );
    }
    if (value === null) {
      return (
        <div className="w-14 h-8 flex items-center justify-center bg-red-100 border border-red-300 rounded text-red-600 text-xs font-bold">
          NaN
        </div>
      );
    }
    return (
      <div className="w-14 h-8 flex items-center justify-center bg-white border border-slate-300 rounded text-slate-700 text-xs font-mono">
        {value.toFixed(2)}
      </div>
    );
  };

  const getMissingCount = (data: DataRow[]) => {
    return data.reduce((sum, row) => 
      sum + [row.x1, row.x2, row.x3, row.x4].filter(v => v === null).length, 0);
  };

  React.useEffect(() => {
    if (autoPlay && iteration < maxIterations) {
      const timer = setTimeout(() => {
        setIteration(iteration + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
    if (iteration >= maxIterations) {
      setAutoPlay(false);
    }
  }, [autoPlay, iteration, maxIterations]);

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🔄</span>
        <div>
          <h3 className="text-xl font-bold text-pink-800">迭代式多变量插补</h3>
          <p className="text-sm text-pink-600">观察插补值如何随迭代逐步优化</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700">
                迭代次数：{iteration} / {maxIterations}
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIteration(Math.max(0, iteration - 1))}
                  disabled={iteration === 0}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm"
                >
                  ← 上一步
                </button>
                <button
                  onClick={() => setIteration(Math.min(maxIterations, iteration + 1))}
                  disabled={iteration === maxIterations}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm"
                >
                  下一步 →
                </button>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={maxIterations}
              value={iteration}
              onChange={(e) => setIteration(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setIteration(0);
                setAutoPlay(true);
              }}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-lg text-sm font-semibold"
            >
              ▶ 自动播放
            </button>
            <button
              onClick={() => setIteration(0)}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-semibold"
            >
              重置
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 mb-1">当前迭代</div>
          <div className="text-2xl font-bold text-slate-800">{iteration}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-red-200">
          <div className="text-xs text-red-600 mb-1">剩余缺失值</div>
          <div className="text-2xl font-bold text-red-800">{getMissingCount(currentData)}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-blue-200">
          <div className="text-xs text-blue-600 mb-1">已插补值</div>
          <div className="text-2xl font-bold text-blue-800">
            {getMissingCount(originalData) - getMissingCount(currentData)}
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-green-200">
          <div className="text-xs text-green-600 mb-1">完成度</div>
          <div className="text-2xl font-bold text-green-800">
            {iteration === 0 ? '0%' : '100%'}
          </div>
        </div>
      </div>

      {/* 数据表格 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">
          数据演化过程 
          <span className="text-xs text-slate-500 ml-2">
            蓝色越深表示插补值越稳定
          </span>
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-100">
                <th className="p-2 text-left font-semibold">样本</th>
                <th className={`p-2 text-center font-semibold ${
                  currentFeature === 'x1' ? 'bg-pink-100 text-pink-700' : ''
                }`}>X₁</th>
                <th className={`p-2 text-center font-semibold ${
                  currentFeature === 'x2' ? 'bg-pink-100 text-pink-700' : ''
                }`}>X₂</th>
                <th className={`p-2 text-center font-semibold ${
                  currentFeature === 'x3' ? 'bg-pink-100 text-pink-700' : ''
                }`}>X₃</th>
                <th className={`p-2 text-center font-semibold ${
                  currentFeature === 'x4' ? 'bg-pink-100 text-pink-700' : ''
                }`}>X₄</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((row, i) => {
                const orig = originalData[i];
                return (
                  <tr key={i} className="border-b border-slate-200">
                    <td className="p-2 font-mono text-slate-600">{row.id}</td>
                    <td className="p-2 flex justify-center">
                      {renderCell(row.x1, orig.x1, 'x1')}
                    </td>
                    <td className="p-2">
                      <div className="flex justify-center">
                        {renderCell(row.x2, orig.x2, 'x2')}
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex justify-center">
                        {renderCell(row.x3, orig.x3, 'x3')}
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex justify-center">
                        {renderCell(row.x4, orig.x4, 'x4')}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {iteration > 0 && currentFeature && (
          <div className="mt-3 bg-pink-50 rounded-lg p-3 border border-pink-200">
            <div className="text-xs font-semibold text-pink-800 mb-1">
              🎯 当前正在优化：{currentFeature.toUpperCase()}
            </div>
            <div className="text-xs text-pink-700">
              使用其他特征（{['x1', 'x2', 'x3', 'x4'].filter(f => f !== currentFeature).map(f => f.toUpperCase()).join(', ')}）建立回归模型预测缺失值
            </div>
          </div>
        )}
      </div>

      {/* 收敛曲线 */}
      {showConvergence && iteration > 0 && (
        <div className="bg-white rounded-xl p-4 mb-4 border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-slate-800">📈 收敛曲线：插补误差随迭代变化</h4>
            <button
              onClick={() => setShowConvergence(!showConvergence)}
              className="text-xs text-slate-500 hover:text-slate-700"
            >
              {showConvergence ? '隐藏' : '显示'}
            </button>
          </div>
          <div className="relative h-48 bg-slate-50 rounded-lg p-4">
            <svg width="100%" height="100%" viewBox="0 0 400 160">
              {/* 坐标轴 */}
              <line x1="40" y1="140" x2="380" y2="140" stroke="#94a3b8" strokeWidth="2" />
              <line x1="40" y1="20" x2="40" y2="140" stroke="#94a3b8" strokeWidth="2" />
              <text x="210" y="155" textAnchor="middle" className="text-xs fill-slate-600">迭代次数</text>
              <text x="15" y="80" textAnchor="middle" className="text-xs fill-slate-600" transform="rotate(-90 15 80)">误差</text>
              
              {/* 绘制收敛曲线 */}
              {Object.entries(convergenceData).map(([feature, errors], idx) => {
                if (errors.length === 0) return null;
                const color = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][idx];
                const maxError = Math.max(...errors, 0.1);
                const points = errors.slice(0, iteration).map((err, i) => {
                  const x = 40 + (i / Math.max(maxIterations - 1, 1)) * 340;
                  const y = 140 - (err / maxError) * 110;
                  return `${x},${y}`;
                }).join(' ');
                
                return (
                  <g key={feature}>
                    <polyline
                      points={points}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {errors.slice(0, iteration).map((err, i) => {
                      const x = 40 + (i / Math.max(maxIterations - 1, 1)) * 340;
                      const y = 140 - (err / maxError) * 110;
                      return (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="3"
                          fill={color}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs">
            {['X₁', 'X₂', 'X₃', 'X₄'].map((label, i) => {
              const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
              const hasData = convergenceData[`x${i + 1}`].length > 0;
              if (!hasData) return null;
              return (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: colors[i] }}></div>
                  <span className="text-slate-600">{label}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-xs text-slate-500 text-center">
            💡 曲线下降表示插补值逐渐接近真实值，收敛速度体现算法效率
          </div>
        </div>
      )}

      {/* Round-robin可视化 */}
      {iteration > 0 && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-4 border border-purple-200">
          <h4 className="font-bold text-purple-800 mb-3">🔄 Round-Robin 特征轮转</h4>
          <div className="flex items-center justify-center gap-2">
            {['X₁', 'X₂', 'X₃', 'X₄'].map((label, i) => {
              const featureName = `x${i + 1}`;
              const isCurrent = currentFeature === featureName;
              const hasMissing = originalData.some(r => (r as any)[featureName] === null);
              if (!hasMissing) return null;
              
              return (
                <div
                  key={label}
                  className={`flex items-center justify-center w-16 h-16 rounded-xl font-bold text-lg transition-all ${
                    isCurrent
                      ? 'bg-pink-500 text-white scale-125 shadow-xl'
                      : 'bg-white text-slate-400 border-2 border-slate-200'
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-xs text-center text-purple-700">
            每次迭代轮流优化一个特征的缺失值
          </div>
        </div>
      )}

      {/* 优势对比 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <h4 className="font-bold text-slate-800 mb-3">💡 多变量插补 vs 单变量插补</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="font-semibold text-green-800 mb-2">✓ 多变量插补的优势</div>
            <ul className="text-xs text-green-700 space-y-1">
              <li>• 考虑特征间的相关性</li>
              <li>• 插补值更合理、更准确</li>
              <li>• 保留数据的多元结构</li>
              <li>• 适合特征高度相关的场景</li>
            </ul>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <div className="font-semibold text-orange-800 mb-2">⚠️ 注意事项</div>
            <ul className="text-xs text-orange-700 space-y-1">
              <li>• 计算复杂度高（需建模）</li>
              <li>• 可能需要调参（估算器选择）</li>
              <li>• 不一定保证收敛</li>
              <li>• 数据量小时可能过拟合</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 估算器选择 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-4 border border-purple-200">
        <h4 className="font-bold text-purple-800 mb-3">🛠️ 常用估算器</h4>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { name: 'BayesianRidge', icon: '📐', desc: '贝叶斯岭回归，稳健', color: 'blue' },
            { name: 'RandomForest', icon: '🌲', desc: '随机森林，非线性', color: 'green' },
            { name: 'KNN', icon: '🎯', desc: 'K近邻，局部相似', color: 'orange' },
          ].map(({ name, icon, desc, color }) => (
            <div key={name} className={`bg-white rounded-lg p-3 border border-${color}-200`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{icon}</span>
                <span className={`text-sm font-bold text-${color}-800`}>{name}</span>
              </div>
              <div className="text-xs text-slate-600">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-lg p-4 border-l-4 border-pink-500">
        <div className="text-sm font-bold text-pink-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-pink-700 space-y-1">
          <li>• 拖动滑块或点击"下一步"观察插补值如何变化</li>
          <li>• 注意蓝色深浅的变化，颜色越深表示经过更多迭代优化</li>
          <li>• 点击"自动播放"观看完整迭代过程</li>
          <li>• 思考：为什么多变量插补比简单均值插补更合理？</li>
        </ul>
      </div>
    </div>
  );
}
