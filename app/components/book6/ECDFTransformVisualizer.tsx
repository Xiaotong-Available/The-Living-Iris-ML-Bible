'use client';
import React, { useState, useMemo } from 'react';

export default function ECDFTransformVisualizer() {
  const [selectedFeatureX, setSelectedFeatureX] = useState(0);
  const [selectedFeatureY, setSelectedFeatureY] = useState(1);
  const [showContour, setShowContour] = useState(true);

  // 模拟鸢尾花数据
  const irisData = useMemo(() => {
    const data: Array<{
      features: number[];
      species: number;
    }> = [];
    
    for (let i = 0; i < 150; i++) {
      const species = i < 50 ? 0 : i < 100 ? 1 : 2;
      data.push({
        features: [
          4.3 + Math.random() * 3.5 + species * 0.8,  // Sepal length
          2.0 + Math.random() * 2.0 - species * 0.2,  // Sepal width
          1.0 + Math.random() * 5.2 + species * 1.8,  // Petal length
          0.1 + Math.random() * 2.2 + species * 0.8,  // Petal width
        ],
        species,
      });
    }
    
    return data;
  }, []);

  const featureNames = ['花萼长度', '花萼宽度', '花瓣长度', '花瓣宽度'];
  const featureNamesEn = ['Sepal length', 'Sepal width', 'Petal length', 'Petal width'];

  // 计算ECDF
  const computeECDF = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    const n = sorted.length;
    
    return sorted.map((value, index) => ({
      x: value,
      y: (index + 1) / n,
    }));
  };

  // 计算每个特征的ECDF
  const ecdfData = useMemo(() => {
    return [0, 1, 2, 3].map(featureIdx => {
      const values = irisData.map(d => d.features[featureIdx]);
      return computeECDF(values);
    });
  }, [irisData]);

  // 将原始数据转换为ECDF值
  const ecdfTransformed = useMemo(() => {
    return irisData.map(row => {
      const transformed = row.features.map((value, featureIdx) => {
        const ecdf = ecdfData[featureIdx];
        // 找到value对应的ECDF值
        let ecdfValue = 0;
        for (let i = 0; i < ecdf.length; i++) {
          if (value <= ecdf[i].x) {
            ecdfValue = ecdf[i].y;
            break;
          }
        }
        return ecdfValue;
      });
      
      return {
        original: row.features,
        ecdf: transformed,
        species: row.species,
      };
    });
  }, [irisData, ecdfData]);

  const svgWidth = 300;
  const svgHeight = 250;
  const padding = { left: 60, right: 20, top: 30, bottom: 50 };

  // 渲染单个ECDF曲线
  const renderECDFCurve = (featureIdx: number) => {
    const ecdf = ecdfData[featureIdx];
    const plotWidth = svgWidth - padding.left - padding.right;
    const plotHeight = svgHeight - padding.top - padding.bottom;
    
    const xMin = Math.min(...ecdf.map(p => p.x));
    const xMax = Math.max(...ecdf.map(p => p.x));
    
    const scaleX = (x: number) => padding.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const scaleY = (y: number) => padding.top + (1 - y) * plotHeight;

    return (
      <svg width={svgWidth} height={svgHeight}>
        <text x={svgWidth / 2} y={20} textAnchor="middle" className="text-sm font-semibold fill-slate-700">
          {featureNames[featureIdx]}
        </text>

        {/* 坐标轴 */}
        <line x1={padding.left} y1={padding.top + plotHeight} x2={svgWidth - padding.right} y2={padding.top + plotHeight} stroke="#94a3b8" strokeWidth="2" />
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + plotHeight} stroke="#94a3b8" strokeWidth="2" />

        {/* ECDF曲线 */}
        <path
          d={ecdf.map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`).join(' ')}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
        />

        {/* Y轴刻度 */}
        {[0, 0.25, 0.5, 0.75, 1].map(y => (
          <g key={y}>
            <line x1={padding.left - 5} y1={scaleY(y)} x2={padding.left} y2={scaleY(y)} stroke="#94a3b8" strokeWidth="1" />
            <text x={padding.left - 10} y={scaleY(y) + 4} textAnchor="end" className="text-xs fill-slate-600">
              {y.toFixed(2)}
            </text>
          </g>
        ))}

        {/* 轴标签 */}
        <text x={svgWidth / 2} y={svgHeight - 10} textAnchor="middle" className="text-xs fill-slate-600">
          特征值
        </text>
        <text x={15} y={svgHeight / 2} textAnchor="middle" transform={`rotate(-90 15 ${svgHeight / 2})`} className="text-xs fill-slate-600">
          累积概率
        </text>
      </svg>
    );
  };

  // 渲染散点图
  const renderScatterPlot = () => {
    const scatterWidth = 400;
    const scatterHeight = 400;
    const scatterPadding = { left: 60, right: 60, top: 40, bottom: 60 };
    const plotWidth = scatterWidth - scatterPadding.left - scatterPadding.right;
    const plotHeight = scatterHeight - scatterPadding.top - scatterPadding.bottom;

    const scaleX = (x: number) => scatterPadding.left + x * plotWidth;
    const scaleY = (y: number) => scatterPadding.top + (1 - y) * plotHeight;

    const colors = ['#3b82f6', '#10b981', '#f59e0b'];
    const speciesNames = ['Setosa', 'Versicolor', 'Virginica'];

    return (
      <svg width={scatterWidth} height={scatterHeight}>
        <text x={scatterWidth / 2} y={20} textAnchor="middle" className="text-lg font-bold fill-slate-700">
          ECDF散点图
        </text>

        {/* 网格 */}
        {[0, 0.25, 0.5, 0.75, 1].map(v => (
          <g key={v}>
            <line x1={scaleX(v)} y1={scatterPadding.top} x2={scaleX(v)} y2={scatterHeight - scatterPadding.bottom} stroke="#e2e8f0" strokeWidth="1" />
            <line x1={scatterPadding.left} y1={scaleY(v)} x2={scatterWidth - scatterPadding.right} y2={scaleY(v)} stroke="#e2e8f0" strokeWidth="1" />
          </g>
        ))}

        {/* 坐标轴 */}
        <line x1={scatterPadding.left} y1={scatterHeight - scatterPadding.bottom} x2={scatterWidth - scatterPadding.right} y2={scatterHeight - scatterPadding.bottom} stroke="#475569" strokeWidth="2" />
        <line x1={scatterPadding.left} y1={scatterPadding.top} x2={scatterPadding.left} y2={scatterHeight - scatterPadding.bottom} stroke="#475569" strokeWidth="2" />

        {/* 数据点 */}
        {ecdfTransformed.map((row, idx) => (
          <circle
            key={idx}
            cx={scaleX(row.ecdf[selectedFeatureX])}
            cy={scaleY(row.ecdf[selectedFeatureY])}
            r="4"
            fill={colors[row.species]}
            opacity="0.6"
          />
        ))}

        {/* 轴标签 */}
        <text x={scatterWidth / 2} y={scatterHeight - 10} textAnchor="middle" className="text-sm fill-slate-600 font-semibold">
          {featureNamesEn[selectedFeatureX]} ECDF
        </text>
        <text x={20} y={scatterHeight / 2} textAnchor="middle" transform={`rotate(-90 20 ${scatterHeight / 2})`} className="text-sm fill-slate-600 font-semibold">
          {featureNamesEn[selectedFeatureY]} ECDF
        </text>

        {/* 图例 */}
        {speciesNames.map((name, idx) => (
          <g key={idx}>
            <circle cx={scatterWidth - 100} cy={scatterPadding.top + 10 + idx * 20} r="5" fill={colors[idx]} />
            <text x={scatterWidth - 90} y={scatterPadding.top + 14 + idx * 20} className="text-xs fill-slate-600">
              {name}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📊</span>
        <div>
          <h3 className="text-xl font-bold text-blue-800">ECDF转换可视化器</h3>
          <p className="text-sm text-blue-600">将数据映射到[0,1]区间的累积概率</p>
        </div>
      </div>

      {/* ECDF原理说明 */}
      <div className="bg-white rounded-xl p-4 mb-4 border-2 border-blue-200">
        <h4 className="font-bold text-blue-800 mb-2">📐 ECDF转换原理</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-3">
            <div className="font-semibold text-blue-700 mb-2">定义</div>
            <div className="text-sm text-slate-600 space-y-1">
              <div>• ECDF(x) = P(X ≤ x)</div>
              <div>• 非参数方法，无需假设分布</div>
              <div>• 单调递增函数</div>
              <div>• 取值范围：[0, 1]</div>
            </div>
          </div>
          <div className="bg-cyan-50 rounded-lg p-3">
            <div className="font-semibold text-cyan-700 mb-2">用途</div>
            <div className="text-sm text-slate-600 space-y-1">
              <div>• 数据归一化到[0,1]</div>
              <div>• 保持数据的相对顺序</div>
              <div>• 适用于任意分布</div>
              <div>• sklearn: QuantileTransformer</div>
            </div>
          </div>
        </div>
      </div>

      {/* 四个特征的ECDF曲线 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <h4 className="font-semibold text-slate-700 mb-3">鸢尾花四个特征的ECDF曲线</h4>
        <div className="grid md:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map(idx => (
            <div key={idx} className="border border-slate-200 rounded-lg p-2">
              {renderECDFCurve(idx)}
            </div>
          ))}
        </div>
      </div>

      {/* 散点图控制 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-2 gap-4 mb-3">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">X轴特征</label>
            <div className="grid grid-cols-2 gap-2">
              {featureNames.map((name, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedFeatureX(idx)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    selectedFeatureX === idx
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">Y轴特征</label>
            <div className="grid grid-cols-2 gap-2">
              {featureNames.map((name, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedFeatureY(idx)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    selectedFeatureY === idx
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          {renderScatterPlot()}
        </div>
      </div>

      {/* ECDF vs 其他方法 */}
      <div className="grid md:grid-cols-3 gap-3 mb-4">
        {[
          { method: 'ECDF', pro: '非参数，适用任意分布', con: '不平滑，阶梯状' },
          { method: '归一化', pro: '简单快速', con: '受离群值影响大' },
          { method: 'Box-Cox', pro: '改善正态性', con: '需要数据>0' },
        ].map(({ method, pro, con }) => (
          <div key={method} className="bg-white rounded-lg p-3 border border-blue-200">
            <div className="font-semibold text-blue-700 mb-2">{method}</div>
            <div className="text-xs text-green-600 mb-1">✓ {pro}</div>
            <div className="text-xs text-red-600">✗ {con}</div>
          </div>
        ))}
      </div>

      {/* 关键洞察 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
        <h4 className="font-bold text-blue-800 mb-2">💡 关键洞察</h4>
        <div className="text-sm text-blue-700 space-y-1">
          <div>• <strong>映射到[0,1]：</strong>ECDF将任意分布的数据映射到均匀分布的[0,1]区间</div>
          <div>• <strong>保序性：</strong>原始数据的大小顺序在转换后保持不变</div>
          <div>• <strong>分位数转换：</strong>ECDF(x)实际上是x的分位数（cumulative percentile）</div>
          <div>• <strong>Copula理论：</strong>ECDF转换是连接函数（Copula）理论的基础</div>
        </div>
      </div>

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 border-l-4 border-blue-500 mt-4">
        <div className="text-sm font-bold text-blue-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• 观察ECDF曲线的"阶梯"越陡，说明数据在该区域越密集</li>
          <li>• 切换不同特征对，观察ECDF散点图中三个品种的分离程度</li>
          <li>• ECDF转换后，所有特征的取值范围都统一为[0,1]</li>
          <li>• 对比花萼长度和花瓣长度的ECDF曲线形状差异</li>
        </ul>
      </div>
    </div>
  );
}
