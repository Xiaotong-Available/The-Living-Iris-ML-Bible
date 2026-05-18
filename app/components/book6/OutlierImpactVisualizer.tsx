'use client';
import React, { useState, useMemo } from 'react';

type Point = { x: number; y: number; isOutlier: boolean; id: number };

export default function OutlierImpactVisualizer() {
  const [showRegression, setShowRegression] = useState(true);
  const [activeMetric, setActiveMetric] = useState<'mean' | 'variance' | 'regression'>('regression');

  // 生成基础数据点（正常点）
  const basePoints: Point[] = useMemo(() => {
    const points: Point[] = [];
    for (let i = 0; i < 30; i++) {
      points.push({
        id: i,
        x: 2 + i * 0.2 + (Math.random() - 0.5) * 0.3,
        y: 3 + i * 0.15 + (Math.random() - 0.5) * 0.8,
        isOutlier: false
      });
    }
    return points;
  }, []);

  const [outliers, setOutliers] = useState<Point[]>([
    { id: 100, x: 8, y: 8, isOutlier: true },
    { id: 101, x: 3, y: 7.5, isOutlier: true },
  ]);

  const allPoints = [...basePoints, ...outliers];
  const normalPoints = basePoints;

  // 计算统计量
  const stats = useMemo(() => {
    const calcStats = (points: Point[]) => {
      const n = points.length;
      const meanX = points.reduce((s, p) => s + p.x, 0) / n;
      const meanY = points.reduce((s, p) => s + p.y, 0) / n;
      const varX = points.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / n;
      const varY = points.reduce((s, p) => s + (p.y - meanY) ** 2, 0) / n;
      
      // 线性回归
      const covXY = points.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / n;
      const slope = covXY / varX;
      const intercept = meanY - slope * meanX;
      
      return { meanX, meanY, varX, varY, slope, intercept };
    };
    
    return {
      withOutliers: calcStats(allPoints),
      withoutOutliers: calcStats(normalPoints)
    };
  }, [allPoints, normalPoints]);

  const removeOutlier = (id: number) => {
    setOutliers(outliers.filter(o => o.id !== id));
  };

  const addOutlier = () => {
    const newId = Math.max(...outliers.map(o => o.id), 100) + 1;
    setOutliers([...outliers, {
      id: newId,
      x: 2 + Math.random() * 6,
      y: 2 + Math.random() * 6,
      isOutlier: true
    }]);
  };

  return (
    <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🎯</span>
        <div>
          <h3 className="text-xl font-bold text-red-800">离群值影响可视化器</h3>
          <p className="text-sm text-red-600">实时观察离群点如何"破坏"统计分析</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showRegression}
              onChange={(e) => setShowRegression(e.target.checked)}
              id="showReg"
            />
            <label htmlFor="showReg" className="text-sm font-semibold text-slate-700">
              显示回归线
            </label>
          </div>
          <button
            onClick={addOutlier}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-semibold"
          >
            + 添加离群点
          </button>
          <button
            onClick={() => setOutliers([])}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-semibold"
          >
            清除所有离群点
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-700 mr-2">观察指标：</span>
          {[
            { value: 'regression', label: '回归线', icon: '📈' },
            { value: 'mean', label: '均值中心', icon: '🎯' },
            { value: 'variance', label: '方差范围', icon: '📊' },
          ].map(({ value, label, icon }) => (
            <button
              key={value}
              onClick={() => setActiveMetric(value as any)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeMetric === value
                  ? 'bg-red-100 border-2 border-red-500 text-red-800'
                  : 'bg-slate-100 border border-slate-300 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>
      </div>

      {/* 散点图 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-slate-700">交互式散点图</h4>
          <div className="text-xs text-slate-500">点击离群点可删除</div>
        </div>
        <svg width="100%" height="400" viewBox="0 0 500 400" className="border border-slate-200 rounded-lg">
          {/* 坐标轴 */}
          <line x1="50" y1="350" x2="450" y2="350" stroke="#94a3b8" strokeWidth="2" />
          <line x1="50" y1="350" x2="50" y2="50" stroke="#94a3b8" strokeWidth="2" />
          
          {/* 回归线 - 无离群点 */}
          {showRegression && (
            <line
              x1="50"
              y1={350 - (stats.withoutOutliers.slope * 0 + stats.withoutOutliers.intercept) * 35}
              x2="450"
              y2={350 - (stats.withoutOutliers.slope * 10 + stats.withoutOutliers.intercept) * 35}
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
          )}
          
          {/* 回归线 - 有离群点 */}
          {showRegression && outliers.length > 0 && (
            <line
              x1="50"
              y1={350 - (stats.withOutliers.slope * 0 + stats.withOutliers.intercept) * 35}
              x2="450"
              y2={350 - (stats.withOutliers.slope * 10 + stats.withOutliers.intercept) * 35}
              stroke="#ef4444"
              strokeWidth="3"
            />
          )}

          {/* 均值中心 */}
          {activeMetric === 'mean' && (
            <>
              <circle
                cx={50 + stats.withoutOutliers.meanX * 40}
                cy={350 - stats.withoutOutliers.meanY * 35}
                r="8"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="2,2"
              />
              {outliers.length > 0 && (
                <circle
                  cx={50 + stats.withOutliers.meanX * 40}
                  cy={350 - stats.withOutliers.meanY * 35}
                  r="8"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3"
                />
              )}
            </>
          )}

          {/* 方差椭圆 */}
          {activeMetric === 'variance' && (
            <>
              <ellipse
                cx={50 + stats.withoutOutliers.meanX * 40}
                cy={350 - stats.withoutOutliers.meanY * 35}
                rx={Math.sqrt(stats.withoutOutliers.varX) * 40}
                ry={Math.sqrt(stats.withoutOutliers.varY) * 35}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4,4"
                opacity="0.6"
              />
              {outliers.length > 0 && (
                <ellipse
                  cx={50 + stats.withOutliers.meanX * 40}
                  cy={350 - stats.withOutliers.meanY * 35}
                  rx={Math.sqrt(stats.withOutliers.varX) * 40}
                  ry={Math.sqrt(stats.withOutliers.varY) * 35}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2"
                  opacity="0.6"
                />
              )}
            </>
          )}

          {/* 数据点 */}
          {allPoints.map((point) => (
            <g key={point.id}>
              <circle
                cx={50 + point.x * 40}
                cy={350 - point.y * 35}
                r={point.isOutlier ? 8 : 5}
                fill={point.isOutlier ? '#ef4444' : '#3b82f6'}
                stroke={point.isOutlier ? '#991b1b' : '#1e40af'}
                strokeWidth={point.isOutlier ? 2 : 1}
                className={point.isOutlier ? 'cursor-pointer hover:opacity-70' : ''}
                onClick={() => point.isOutlier && removeOutlier(point.id)}
              />
              {point.isOutlier && (
                <text
                  x={50 + point.x * 40}
                  y={350 - point.y * 35 - 15}
                  textAnchor="middle"
                  className="text-xs fill-red-700 font-bold"
                >
                  ⚠️
                </text>
              )}
            </g>
          ))}
        </svg>

        <div className="mt-3 flex items-center justify-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span className="text-slate-600">正常数据点</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-slate-600">离群点</span>
          </div>
          {showRegression && (
            <>
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-green-500" style={{ borderTop: '2px dashed #10b981' }}></div>
                <span className="text-slate-600">无离群点回归线</span>
              </div>
              {outliers.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-0.5 bg-red-500"></div>
                  <span className="text-slate-600">有离群点回归线</span>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* 统计对比 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
          <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2">
            <span>✓</span>
            <span>无离群点统计</span>
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">均值X：</span>
              <span className="font-mono font-bold text-green-700">{stats.withoutOutliers.meanX.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">均值Y：</span>
              <span className="font-mono font-bold text-green-700">{stats.withoutOutliers.meanY.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">方差X：</span>
              <span className="font-mono font-bold text-green-700">{stats.withoutOutliers.varX.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">方差Y：</span>
              <span className="font-mono font-bold text-green-700">{stats.withoutOutliers.varY.toFixed(3)}</span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="text-slate-600">回归斜率：</span>
              <span className="font-mono font-bold text-green-700">{stats.withoutOutliers.slope.toFixed(3)}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border-2 border-red-300">
          <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
            <span>⚠️</span>
            <span>含离群点统计（{outliers.length}个）</span>
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">均值X：</span>
              <span className="font-mono font-bold text-red-700">
                {stats.withOutliers.meanX.toFixed(3)}
                <span className="text-xs ml-2 text-orange-600">
                  ({(stats.withOutliers.meanX - stats.withoutOutliers.meanX > 0 ? '+' : '')}
                  {((stats.withOutliers.meanX - stats.withoutOutliers.meanX) / stats.withoutOutliers.meanX * 100).toFixed(1)}%)
                </span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">均值Y：</span>
              <span className="font-mono font-bold text-red-700">
                {stats.withOutliers.meanY.toFixed(3)}
                <span className="text-xs ml-2 text-orange-600">
                  ({(stats.withOutliers.meanY - stats.withoutOutliers.meanY > 0 ? '+' : '')}
                  {((stats.withOutliers.meanY - stats.withoutOutliers.meanY) / stats.withoutOutliers.meanY * 100).toFixed(1)}%)
                </span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">方差X：</span>
              <span className="font-mono font-bold text-red-700">
                {stats.withOutliers.varX.toFixed(3)}
                <span className="text-xs ml-2 text-orange-600">
                  ({(stats.withOutliers.varX - stats.withoutOutliers.varX > 0 ? '+' : '')}
                  {((stats.withOutliers.varX - stats.withoutOutliers.varX) / stats.withoutOutliers.varX * 100).toFixed(1)}%)
                </span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">方差Y：</span>
              <span className="font-mono font-bold text-red-700">
                {stats.withOutliers.varY.toFixed(3)}
                <span className="text-xs ml-2 text-orange-600">
                  ({(stats.withOutliers.varY - stats.withoutOutliers.varY > 0 ? '+' : '')}
                  {((stats.withOutliers.varY - stats.withoutOutliers.varY) / stats.withoutOutliers.varY * 100).toFixed(1)}%)
                </span>
              </span>
            </div>
            <div className="flex justify-between border-t pt-2">
              <span className="text-slate-600">回归斜率：</span>
              <span className="font-mono font-bold text-red-700">
                {stats.withOutliers.slope.toFixed(3)}
                <span className="text-xs ml-2 text-orange-600">
                  ({(stats.withOutliers.slope - stats.withoutOutliers.slope > 0 ? '+' : '')}
                  {((stats.withOutliers.slope - stats.withoutOutliers.slope) / stats.withoutOutliers.slope * 100).toFixed(1)}%)
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-lg p-4 border-l-4 border-red-500">
        <div className="text-sm font-bold text-red-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-red-700 space-y-1">
          <li>• 点击"添加离群点"，观察统计指标的变化百分比</li>
          <li>• 切换不同指标（回归线/均值/方差），理解离群点的多维度影响</li>
          <li>• 点击红色离群点可删除，观察统计量如何恢复</li>
          <li>• 注意：即使1-2个离群点，也可能让方差增加100%+</li>
        </ul>
      </div>
    </div>
  );
}
