'use client';
import React, { useState } from 'react';

export default function MulticollinearityDashboard() {
  const [correlation, setCorrelation] = useState(0.5);

  // 根据相关性计算各种指标
  const calculateMetrics = (rho: number) => {
    const rSquared = rho * rho;
    const vif = 1 / (1 - rSquared);
    const conditionNumber = Math.sqrt(1 / (1 - rSquared));
    const det = 1 - rSquared;
    
    return {
      rSquared,
      vif,
      conditionNumber,
      det,
      severity: vif > 10 ? 'severe' : vif > 5 ? 'moderate' : 'mild'
    };
  };

  const metrics = calculateMetrics(correlation);

  // 生成协方差矩阵可视化
  const CovarianceMatrix = ({ rho }: { rho: number }) => {
    const matrix = [
      [1, rho],
      [rho, 1]
    ];
    
    return (
      <div className="grid grid-cols-2 gap-1">
        {matrix.map((row, i) => (
          row.map((val, j) => {
            const intensity = Math.abs(val);
            const bgColor = val > 0 
              ? `rgba(59, 130, 246, ${intensity})` 
              : `rgba(239, 68, 68, ${intensity})`;
            
            return (
              <div
                key={`${i}-${j}`}
                className="aspect-square flex items-center justify-center rounded border border-gray-300"
                style={{ backgroundColor: bgColor }}
              >
                <span className={`text-sm font-mono font-semibold ${
                  intensity > 0.5 ? 'text-white' : 'text-gray-700'
                }`}>
                  {val.toFixed(2)}
                </span>
              </div>
            );
          })
        ))}
      </div>
    );
  };

  // 散点图可视化
  const ScatterPlot = ({ rho }: { rho: number }) => {
    const points: Array<{ x: number; y: number }> = [];
    const n = 50;
    
    for (let i = 0; i < n; i++) {
      const x = Math.random() * 2 - 1;
      const noise = (Math.random() - 0.5) * Math.sqrt(1 - rho * rho) * 0.5;
      const y = rho * x + noise;
      points.push({ x, y });
    }

    return (
      <svg viewBox="0 0 200 200" className="w-full border border-gray-200 rounded bg-white">
        {/* 坐标轴 */}
        <line x1="10" y1="190" x2="190" y2="190" stroke="#94a3b8" strokeWidth="1" />
        <line x1="10" y1="190" x2="10" y2="10" stroke="#94a3b8" strokeWidth="1" />
        
        {/* 数据点 */}
        {points.map((p, i) => {
          const px = 100 + p.x * 80;
          const py = 100 - p.y * 80;
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r="2.5"
              fill="#3b82f6"
              opacity="0.6"
            />
          );
        })}
        
        {/* 回归线 */}
        <line
          x1="20"
          y1={100 - rho * 80 * (-0.9)}
          x2="180"
          y2={100 - rho * 80 * 0.9}
          stroke="#ef4444"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">多重共线性诊断仪表板</h3>
        <p className="text-amber-700 text-sm">
          探索自变量间相关性如何影响VIF、条件数等共线性指标，理解多重共线性的危害
        </p>
      </div>

      {/* 相关性滑块 */}
      <div className="bg-white rounded-xl p-6 border-2 border-amber-200 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold text-amber-900">调整自变量相关性</h4>
          <div className="text-2xl font-bold text-amber-700">ρ = {correlation.toFixed(2)}</div>
        </div>
        
        <input
          type="range"
          min="-0.99"
          max="0.99"
          step="0.01"
          value={correlation}
          onChange={(e) => setCorrelation(parseFloat(e.target.value))}
          className="w-full h-3 bg-gradient-to-r from-blue-300 via-gray-200 to-red-300 rounded-lg appearance-none cursor-pointer"
        />
        
        <div className="flex justify-between text-xs text-amber-700 mt-2">
          <span>强负相关 (-1)</span>
          <span>无相关 (0)</span>
          <span>强正相关 (+1)</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 可视化 */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
            <h5 className="font-semibold text-amber-900 mb-3">相关性散点图</h5>
            <ScatterPlot rho={correlation} />
            <div className="text-xs text-amber-700 mt-2 text-center">
              X₁与X₂的相关系数：{correlation.toFixed(2)}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
            <h5 className="font-semibold text-amber-900 mb-3">相关性矩阵热图</h5>
            <CovarianceMatrix rho={correlation} />
            <div className="flex justify-between text-xs text-amber-700 mt-2">
              <span>X₁</span>
              <span>X₂</span>
            </div>
          </div>
        </div>

        {/* 指标面板 */}
        <div className="space-y-4">
          {/* VIF */}
          <div className={`rounded-xl p-4 border-2 ${
            metrics.severity === 'severe' 
              ? 'bg-red-50 border-red-300'
              : metrics.severity === 'moderate'
              ? 'bg-yellow-50 border-yellow-300'
              : 'bg-green-50 border-green-300'
          }`}>
            <div className="flex justify-between items-center mb-2">
              <h5 className="font-semibold text-gray-900">VIF（方差膨胀因子）</h5>
              {metrics.severity === 'severe' && <span className="text-red-600 text-xs">⚠️ 严重</span>}
              {metrics.severity === 'moderate' && <span className="text-yellow-600 text-xs">⚠️ 中度</span>}
              {metrics.severity === 'mild' && <span className="text-green-600 text-xs">✓ 良好</span>}
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {metrics.vif.toFixed(2)}
            </div>
            <div className="font-mono text-xs bg-white rounded p-2 mb-2">
              VIF = 1 / (1 - R²) = 1 / (1 - {metrics.rSquared.toFixed(3)})
            </div>
            <div className="text-xs text-gray-700">
              <div>• VIF {'<'} 5: 可接受</div>
              <div>• 5 {'<'} VIF {'<'} 10: 中度共线性</div>
              <div>• VIF {'>'} 10: 严重共线性</div>
            </div>
          </div>

          {/* 条件数 */}
          <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
            <h5 className="font-semibold text-amber-900 mb-2">条件数 (Condition Number)</h5>
            <div className="text-2xl font-bold text-amber-700 mb-2">
              {metrics.conditionNumber.toFixed(2)}
            </div>
            <div className="font-mono text-xs bg-amber-50 rounded p-2 mb-2">
              Cond.No = √(λₘₐₓ / λₘᵢₙ)
            </div>
            <div className="text-xs text-amber-800">
              条件数 {'<'} 30 通常认为无严重共线性问题
            </div>
          </div>

          {/* R²和行列式 */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border border-amber-200">
              <div className="text-xs text-amber-700 mb-1">R² (拟合优度)</div>
              <div className="text-xl font-bold text-amber-900">{metrics.rSquared.toFixed(3)}</div>
            </div>
            <div className="bg-white rounded-lg p-3 border border-amber-200">
              <div className="text-xs text-amber-700 mb-1">det(X'X)</div>
              <div className="text-xl font-bold text-amber-900">{metrics.det.toFixed(3)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 影响说明 */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border-2 border-red-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">⚠️</span>
            <h5 className="font-semibold text-red-900">系数不稳定</h5>
          </div>
          <p className="text-sm text-red-800">
            参数估计的方差变大，标准误增加，导致系数估计不可靠
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">📉</span>
            <h5 className="font-semibold text-orange-900">t统计量降低</h5>
          </div>
          <p className="text-sm text-orange-800">
            标准误变大导致t值减小，可能无法通过显著性检验
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border-2 border-yellow-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🔄</span>
            <h5 className="font-semibold text-yellow-900">符号颠倒</h5>
          </div>
          <p className="text-sm text-yellow-800">
            系数符号可能与实际关系相反，经济含义不合理
          </p>
        </div>
      </div>

      {/* 解决方案 */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <span className="text-xl">💡</span>
          <span>共线性解决方案</span>
        </h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">1. 增加样本量</div>
              <div className="text-sm text-blue-800">更多数据可以降低参数估计的方差</div>
            </div>

            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">2. 剔除冗余变量</div>
              <div className="text-sm text-blue-800">删除高度相关的自变量之一</div>
            </div>

            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">3. 主成分回归(PCR)</div>
              <div className="text-sm text-blue-800">用主成分替代原始变量</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">4. 岭回归(Ridge)</div>
              <div className="text-sm text-blue-800">引入L2正则化惩罚项</div>
            </div>

            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">5. LASSO回归</div>
              <div className="text-sm text-blue-800">L1正则化自动进行特征选择</div>
            </div>

            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <div className="font-semibold text-blue-900 mb-1">6. 弹性网络(Elastic Net)</div>
              <div className="text-sm text-blue-800">结合Ridge和LASSO的优点</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
        <p className="text-sm text-orange-900">
          <strong>🔍 探索提示：</strong>拖动滑块改变相关性ρ，观察VIF和条件数的变化。
          当|ρ|接近1时，VIF急剧增大，表明严重的多重共线性。
          散点图展示两个自变量的相关程度，热图显示相关性矩阵。
        </p>
      </div>
    </div>
  );
}
