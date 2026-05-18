'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CovType = 'tied' | 'spherical' | 'diag' | 'full';

interface ClusterData {
  center: [number, number];
  color: string;
  label: string;
}

const CovarianceTypeComparison: React.FC = () => {
  const [covType, setCovType] = useState<CovType>('full');
  const [showEllipses, setShowEllipses] = useState(true);
  const [showBoundary, setShowBoundary] = useState(true);

  const clusters: ClusterData[] = [
    { center: [5.5, 3.5], color: '#3b82f6', label: 'C₁' },
    { center: [6.5, 3.0], color: '#10b981', label: 'C₂' },
    { center: [5.8, 2.7], color: '#f59e0b', label: 'C₃' }
  ];

  const generateData = () => {
    const points: Array<{x: number, y: number, cluster: number}> = [];
    clusters.forEach((cluster, idx) => {
      for (let i = 0; i < 50; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const r = Math.random() * 0.4;
        
        let dx, dy;
        if (covType === 'spherical') {
          dx = r * Math.cos(angle);
          dy = r * Math.sin(angle);
        } else if (covType === 'tied') {
          const scale1 = 0.6;
          const scale2 = 0.3;
          const rotation = Math.PI / 6;
          dx = scale1 * r * Math.cos(angle) * Math.cos(rotation) - scale2 * r * Math.sin(angle) * Math.sin(rotation);
          dy = scale1 * r * Math.cos(angle) * Math.sin(rotation) + scale2 * r * Math.sin(angle) * Math.cos(rotation);
        } else if (covType === 'diag') {
          const scale1 = idx === 0 ? 0.5 : idx === 1 ? 0.4 : 0.35;
          const scale2 = idx === 0 ? 0.3 : idx === 1 ? 0.35 : 0.25;
          dx = scale1 * r * Math.cos(angle);
          dy = scale2 * r * Math.sin(angle);
        } else {
          const scale1 = idx === 0 ? 0.6 : idx === 1 ? 0.4 : 0.5;
          const scale2 = idx === 0 ? 0.3 : idx === 1 ? 0.35 : 0.2;
          const rotation = idx === 0 ? Math.PI / 4 : idx === 1 ? -Math.PI / 6 : Math.PI / 3;
          dx = scale1 * r * Math.cos(angle) * Math.cos(rotation) - scale2 * r * Math.sin(angle) * Math.sin(rotation);
          dy = scale1 * r * Math.cos(angle) * Math.sin(rotation) + scale2 * r * Math.sin(angle) * Math.cos(rotation);
        }
        
        points.push({
          x: cluster.center[0] + dx,
          y: cluster.center[1] + dy,
          cluster: idx
        });
      }
    });
    return points;
  };

  const points = generateData();

  const covTypeInfo = {
    tied: {
      name: 'Tied (共享)',
      sigmaDesc: 'Σ₁ = Σ₂ = Σ₃ (非对角)',
      ellipse: '任意椭圆（大小方向相同）',
      boundary: '直线',
      color: 'from-blue-500 to-cyan-500',
      gda: '第三类GDA'
    },
    spherical: {
      name: 'Spherical (球形)',
      sigmaDesc: 'Σₖ = σₖ²I (各簇不同)',
      ellipse: '正圆（大小不同）',
      boundary: '圆弧',
      color: 'from-green-500 to-emerald-500',
      gda: '第四类GDA'
    },
    diag: {
      name: 'Diag (对角)',
      sigmaDesc: 'Σₖ = diag(σₖ₁², σₖ₂²)',
      ellipse: '正椭圆（各簇不同）',
      boundary: '正圆锥曲线',
      color: 'from-amber-500 to-orange-500',
      gda: '第五类GDA'
    },
    full: {
      name: 'Full (完全)',
      sigmaDesc: 'Σₖ 无限制',
      ellipse: '任意椭圆（各簇不同）',
      boundary: '任意圆锥曲线',
      color: 'from-purple-500 to-pink-500',
      gda: '第六类GDA'
    }
  };

  const currentInfo = covTypeInfo[covType];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${currentInfo.color} rounded-xl flex items-center justify-center`}>
            <span className="text-white text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">四类协方差矩阵对比</h3>
            <p className="text-slate-500">不同协方差假设产生不同的决策边界</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-slate-50 to-zinc-50 rounded-xl p-6 border-2 border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {(Object.keys(covTypeInfo) as CovType[]).map((type) => (
            <button
              key={type}
              onClick={() => setCovType(type)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                covType === type
                  ? `bg-gradient-to-r ${covTypeInfo[type].color} text-white shadow-lg`
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {covTypeInfo[type].name}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showEllipses}
              onChange={(e) => setShowEllipses(e.target.checked)}
              className="w-4 h-4"
            />
            显示椭圆等高线
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={showBoundary}
              onChange={(e) => setShowBoundary(e.target.checked)}
              className="w-4 h-4"
            />
            显示决策边界
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">
            GMM聚类可视化 - {currentInfo.name}
          </h4>
          
          <svg width="100%" height="500" viewBox="0 0 500 500">
            <rect x="0" y="0" width="500" height="500" fill="#f8fafc" />

            <line x1="50" y1="450" x2="450" y2="450" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="50" y1="50" x2="50" y2="450" stroke="#cbd5e1" strokeWidth="2" />

            {[4.5, 5.0, 5.5, 6.0, 6.5, 7.0].map((val) => (
              <g key={`x-${val}`}>
                <text
                  x={50 + (val - 4) * 120}
                  y="470"
                  textAnchor="middle"
                  className="text-xs fill-slate-600"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            {[2.0, 2.5, 3.0, 3.5, 4.0].map((val) => (
              <g key={`y-${val}`}>
                <text
                  x="35"
                  y={450 - (val - 2) * 100 + 5}
                  textAnchor="end"
                  className="text-xs fill-slate-600"
                >
                  {val.toFixed(1)}
                </text>
              </g>
            ))}

            <text x="250" y="490" textAnchor="middle" className="text-sm fill-slate-700 font-semibold">
              Sepal length (cm)
            </text>
            <text
              x="20"
              y="250"
              textAnchor="middle"
              className="text-sm fill-slate-700 font-semibold"
              transform="rotate(-90 20 250)"
            >
              Sepal width (cm)
            </text>

            {showBoundary && (
              <AnimatePresence mode="wait">
                <motion.g
                  key={covType}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  exit={{ opacity: 0 }}
                >
                  {covType === 'tied' && (
                    <>
                      <line x1="150" y1="50" x2="250" y2="450" stroke="#6366f1" strokeWidth="2" />
                      <line x1="280" y1="50" x2="350" y2="450" stroke="#6366f1" strokeWidth="2" />
                    </>
                  )}
                  {covType === 'spherical' && (
                    <>
                      <path
                        d="M 200 250 Q 200 150, 280 200"
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M 320 280 Q 380 260, 360 350"
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                      />
                    </>
                  )}
                  {covType === 'diag' && (
                    <>
                      <path
                        d="M 180 100 Q 220 200, 240 350"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M 300 120 Q 350 220, 340 380"
                        stroke="#f59e0b"
                        strokeWidth="2"
                        fill="none"
                      />
                    </>
                  )}
                  {covType === 'full' && (
                    <>
                      <path
                        d="M 160 150 Q 200 220, 230 320"
                        stroke="#8b5cf6"
                        strokeWidth="2"
                        fill="none"
                      />
                      <path
                        d="M 310 100 Q 360 200, 350 350"
                        stroke="#8b5cf6"
                        strokeWidth="2"
                        fill="none"
                      />
                    </>
                  )}
                </motion.g>
              </AnimatePresence>
            )}

            <AnimatePresence mode="wait">
              <motion.g
                key={covType}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {points.map((point, idx) => (
                  <motion.circle
                    key={idx}
                    cx={50 + (point.x - 4) * 120}
                    cy={450 - (point.y - 2) * 100}
                    r="3"
                    fill={clusters[point.cluster].color}
                    opacity="0.6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.002 }}
                  />
                ))}
              </motion.g>
            </AnimatePresence>

            {showEllipses && clusters.map((cluster, idx) => {
              const cx = 50 + (cluster.center[0] - 4) * 120;
              const cy = 450 - (cluster.center[1] - 2) * 100;
              
              let rx, ry, rotation;
              if (covType === 'spherical') {
                rx = ry = 40;
                rotation = 0;
              } else if (covType === 'tied') {
                rx = 60;
                ry = 30;
                rotation = 30;
              } else if (covType === 'diag') {
                rx = idx === 0 ? 50 : idx === 1 ? 40 : 35;
                ry = idx === 0 ? 30 : idx === 1 ? 35 : 25;
                rotation = 0;
              } else {
                rx = idx === 0 ? 60 : idx === 1 ? 40 : 50;
                ry = idx === 0 ? 30 : idx === 1 ? 35 : 20;
                rotation = idx === 0 ? 45 : idx === 1 ? -30 : 60;
              }

              return (
                <g key={idx}>
                  <motion.ellipse
                    cx={cx}
                    cy={cy}
                    rx={rx}
                    ry={ry}
                    fill="none"
                    stroke={cluster.color}
                    strokeWidth="2"
                    strokeDasharray="4,4"
                    transform={`rotate(${rotation} ${cx} ${cy})`}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.8, delay: idx * 0.2 }}
                  />
                  
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r="6"
                    fill={cluster.color}
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.2 + 0.5 }}
                  />

                  <motion.text
                    x={cx}
                    y={cy - 55}
                    textAnchor="middle"
                    className="text-sm font-bold"
                    fill={cluster.color}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.2 + 0.5 }}
                  >
                    μ{idx + 1}
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-4">参数特性</h4>
          
          <div className="space-y-4">
            <motion.div
              key={covType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-gradient-to-r ${currentInfo.color} bg-opacity-10 rounded-lg p-4 border-2`}
              style={{ borderColor: `var(--tw-gradient-from)` }}
            >
              <h5 className="text-lg font-bold mb-3">{currentInfo.name}</h5>
              <div className="grid gap-3 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-slate-700">协方差矩阵：</strong><br/>
                  <code className="text-purple-700">{currentInfo.sigmaDesc}</code>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-slate-700">等高线形状：</strong><br/>
                  {currentInfo.ellipse}
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-slate-700">决策边界：</strong><br/>
                  {currentInfo.boundary}
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-slate-700">对应GDA：</strong><br/>
                  {currentInfo.gda}
                </div>
              </div>
            </motion.div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h5 className="text-sm font-semibold text-blue-800 mb-3">🔍 详细解释</h5>
              <div className="text-xs text-slate-700 space-y-2">
                {covType === 'tied' && (
                  <>
                    <div><strong>tied：</strong>所有簇共享一个协方差矩阵Σ</div>
                    <div>• 椭圆等高线大小、方向相同</div>
                    <div>• 决策边界为直线（二次项消去）</div>
                    <div>• 参数最少，适合簇形状相似的数据</div>
                  </>
                )}
                {covType === 'spherical' && (
                  <>
                    <div><strong>spherical：</strong>Σₖ = σₖ²I，对角且元素相等</div>
                    <div>• 等高线为正圆</div>
                    <div>• 决策边界为圆弧</div>
                    <div>• 类似K-Means，但各簇半径可不同</div>
                  </>
                )}
                {covType === 'diag' && (
                  <>
                    <div><strong>diag：</strong>Σₖ为对角矩阵，特征条件独立</div>
                    <div>• 等高线为正椭圆（轴对齐）</div>
                    <div>• 决策边界为正圆锥曲线</div>
                    <div>• 各簇可有不同长短轴比例</div>
                  </>
                )}
                {covType === 'full' && (
                  <>
                    <div><strong>full：</strong>Σₖ无限制，完全自由</div>
                    <div>• 等高线为任意椭圆</div>
                    <div>• 决策边界为任意圆锥曲线</div>
                    <div>• 参数最多，灵活性最强</div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h5 className="text-sm font-semibold text-green-800 mb-3">📈 复杂度对比</h5>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span>tied:</span>
                  <div className="flex-1 mx-3 bg-slate-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '25%'}}></div>
                  </div>
                  <span className="text-green-700 font-semibold">D(D+1)/2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>spherical:</span>
                  <div className="flex-1 mx-3 bg-slate-200 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{width: '40%'}}></div>
                  </div>
                  <span className="text-amber-700 font-semibold">K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>diag:</span>
                  <div className="flex-1 mx-3 bg-slate-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                  <span className="text-orange-700 font-semibold">K×D</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>full:</span>
                  <div className="flex-1 mx-3 bg-slate-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{width: '100%'}}></div>
                  </div>
                  <span className="text-red-700 font-semibold">K×D(D+1)/2</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-3">
                K=簇数, D=特征维度。参数越多，模型越灵活，但计算量越大。
              </p>
            </div>

            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <h5 className="text-sm font-semibold text-amber-800 mb-3">⚖️ 选择建议</h5>
              <div className="text-xs text-slate-700 space-y-2">
                <div>• <strong>tied：</strong>簇形状相似，样本量小</div>
                <div>• <strong>spherical：</strong>簇近似球形，计算效率优先</div>
                <div>• <strong>diag：</strong>特征独立，中等复杂度</div>
                <div>• <strong>full：</strong>簇形状差异大，样本量充足</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
        <p className="text-sm text-indigo-900">
          <strong>🎯 K-Means是GMM特例：</strong>
          K-Means相当于spherical且σ₁=σ₂=σ₃的极限情况。
          GMM通过不同协方差假设，可以适应各种簇形状：从球形到任意椭圆。
          选择合适的协方差类型，需要在模型灵活性和计算复杂度之间权衡，
          通常用AIC/BIC准则进行选择。
        </p>
      </div>
    </div>
  );
};

export default CovarianceTypeComparison;
