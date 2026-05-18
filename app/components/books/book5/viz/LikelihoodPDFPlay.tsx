'use client';
import { useState, useMemo } from 'react';

export default function LikelihoodPDFPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showDataPoints, setShowDataPoints] = useState(true);
  const [selectedClass, setSelectedClass] = useState<number | null>(null);

  // Simulate iris sepal length data for 3 classes (50 samples each)
  const irisData = useMemo(() => {
    const c1: number[] = []; // Setosa: mean~5.0, std~0.35
    const c2: number[] = []; // Versicolor: mean~5.9, std~0.5
    const c3: number[] = []; // Virginica: mean~6.6, std~0.6
    
    for (let i = 0; i < 50; i++) {
      c1.push(4.5 + Math.random() * 1.0);
      c2.push(5.4 + Math.random() * 1.0);
      c3.push(6.1 + Math.random() * 1.0);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Gaussian kernel for KDE
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const z = (x - xi) / h;
    return (1 / (Math.sqrt(2 * Math.PI) * h)) * Math.exp(-0.5 * z * z);
  };

  // KDE estimate
  const kdeEstimate = (x: number, data: number[], h: number) => {
    let sum = 0;
    for (const xi of data) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / data.length;
  };

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = 4.0; x <= 8.0; x += 0.02) {
      points.push(x);
    }
    return points;
  }, []);

  const curveData = useMemo(() => {
    return xRange.map(x => ({
      x,
      pdf1: kdeEstimate(x, irisData.c1, bandwidth),
      pdf2: kdeEstimate(x, irisData.c2, bandwidth),
      pdf3: kdeEstimate(x, irisData.c3, bandwidth),
    }));
  }, [xRange, bandwidth, irisData]);

  const maxPDF = Math.max(...curveData.flatMap(d => [d.pdf1, d.pdf2, d.pdf3]));

  // Render single class chart
  const renderClassChart = (classNum: number, data: number[], pdfData: number[], color: string, title: string) => {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-3 text-center text-sm">
          {title}
        </h4>
        
        <svg width="100%" height="280" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid meet">
          {/* Background */}
          <rect width="400" height="280" fill="#fafafa" />
          
          {/* Grid */}
          {[0, 1, 2, 3, 4].map(i => (
            <line key={`grid-${i}`} x1="50" y1={50 + i * 50} x2="370" y2={50 + i * 50} stroke="#e5e7eb" strokeWidth="0.5" />
          ))}
          
          {/* Axes */}
          <line x1="50" y1="250" x2="370" y2="250" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="30" x2="50" y2="250" stroke="#475569" strokeWidth="2" />
          
          {/* PDF curve with fill */}
          <defs>
            <linearGradient id={`gradient-${classNum}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.6"/>
              <stop offset="100%" stopColor={color} stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          
          {/* Fill area */}
          <path
            d={`M 50 250 ${curveData.map((d, i) => {
              const x = 50 + ((d.x - 4) / 4) * 320;
              const y = 250 - (pdfData[i] / maxPDF) * 200;
              return `L ${x} ${y}`;
            }).join(' ')} L 370 250 Z`}
            fill={`url(#gradient-${classNum})`}
          />
          
          {/* PDF curve line */}
          <path
            d={curveData.map((d, i) => {
              const x = 50 + ((d.x - 4) / 4) * 320;
              const y = 250 - (pdfData[i] / maxPDF) * 200;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke={color}
            strokeWidth="2.5"
            fill="none"
          />
          
          {/* Data points (rug plot) */}
          {showDataPoints && data.map((xi, idx) => {
            const x = 50 + ((xi - 4) / 4) * 320;
            return (
              <line
                key={`point-${idx}`}
                x1={x}
                y1="248"
                x2={x}
                y2="255"
                stroke={color}
                strokeWidth="1.5"
                opacity="0.6"
              />
            );
          })}
          
          {/* Labels */}
          <text x="210" y="273" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="20" y="150" fontSize="11" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 20 150)">
            PDF
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 50 + ((val - 4) / 4) * 320;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="250" x2={x} y2="255" stroke="#475569" strokeWidth="1" />
                <text x={x} y="268" fontSize="10" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Area = 1 annotation */}
          <text x="310" y="60" fontSize="10" fill={color} fontWeight="bold">
            Area = 1
          </text>
          <text x="310" y="73" fontSize="9" fill="#64748b">
            n = 50
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          📊 似然概率：给定分类条件下的概率密度
        </h3>
        <p className="text-sm text-slate-500">Likelihood: PDF under Given Classification</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">带宽 h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1</span>
              <span>0.6</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">显示选项</h4>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showDataPoints}
              onChange={(e) => setShowDataPoints(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm">显示数据点 (rug plot)</span>
          </label>
        </div>
      </div>

      {/* Explanation */}
      <div className="mb-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div className="text-sm text-blue-900">
            <div className="font-bold mb-1">似然概率 f<sub>X|Y</sub>(x|C<sub>k</sub>)</div>
            <div>
              • 本身是<strong>条件概率</strong>，描述给定类别 Y=C<sub>k</sub> 中 X=x 出现的可能性<br/>
              • 是<strong>概率密度函数 PDF</strong><br/>
              • 采用<strong>高斯KDE</strong>估计得到<br/>
              • <strong>面积为1</strong>：∫f<sub>X|Y</sub>(x|C<sub>k</sub>)dx = 1
            </div>
          </div>
        </div>
      </div>

      {/* Three individual charts (Figure 2 a, b, c) */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {renderClassChart(
          1,
          irisData.c1,
          curveData.map(d => d.pdf1),
          '#ef4444',
          '(a) f_{X|Y}(x|C₁) - Setosa'
        )}
        {renderClassChart(
          2,
          irisData.c2,
          curveData.map(d => d.pdf2),
          '#10b981',
          '(b) f_{X|Y}(x|C₂) - Versicolor'
        )}
        {renderClassChart(
          3,
          irisData.c3,
          curveData.map(d => d.pdf3),
          '#8b5cf6',
          '(c) f_{X|Y}(x|C₃) - Virginica'
        )}
      </div>

      {/* Comparison chart (Figure 2d) */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          图2 (d)：比较三个似然概率 PDF 曲线
        </h4>
        
        <svg width="100%" height="350" viewBox="0 0 700 350" preserveAspectRatio="xMidYMid meet">
          {/* Background */}
          <defs>
            <pattern id="grid-likelihood" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="700" height="350" fill="url(#grid-likelihood)" />
          
          {/* Axes */}
          <line x1="60" y1="300" x2="660" y2="300" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="300" stroke="#475569" strokeWidth="2" />
          
          {/* PDF curves */}
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - (d.pdf1 / maxPDF) * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#ef4444"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - (d.pdf2 / maxPDF) * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#10b981"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          <path
            d={curveData.map((d, i) => {
              const x = 60 + ((d.x - 4) / 4) * 600;
              const y = 300 - (d.pdf3 / maxPDF) * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            stroke="#8b5cf6"
            strokeWidth="3"
            fill="none"
            opacity="0.8"
          />
          
          {/* Labels */}
          <text x="360" y="335" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="165" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 165)">
            PDF
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 60 + ((val - 4) / 4) * 600;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="300" x2={x} y2="308" stroke="#475569" strokeWidth="1" />
                <text x={x} y="323" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Y-axis ticks */}
          {[0, 0.5, 1.0, 1.5].map((val, idx) => {
            const y = 300 - idx * 83.3;
            return (
              <g key={`y-${val}`}>
                <line x1="55" y1={y} x2="60" y2={y} stroke="#475569" strokeWidth="1" />
                <text x="48" y={y + 4} fontSize="10" fill="#64748b" textAnchor="end">{val.toFixed(1)}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <g transform="translate(500, 50)">
            <text x="0" y="0" fontSize="12" fill="#64748b" fontWeight="bold">似然概率:</text>
            <line x1="0" y1="18" x2="40" y2="18" stroke="#ef4444" strokeWidth="3"/>
            <text x="45" y="22" fontSize="11" fill="#64748b">C₁ (Setosa)</text>
            <line x1="0" y1="38" x2="40" y2="38" stroke="#10b981" strokeWidth="3"/>
            <text x="45" y="42" fontSize="11" fill="#64748b">C₂ (Versicolor)</text>
            <line x1="0" y1="58" x2="40" y2="58" stroke="#8b5cf6" strokeWidth="3"/>
            <text x="45" y="62" fontSize="11" fill="#64748b">C₃ (Virginica)</text>
          </g>
          
          {/* Annotations */}
          <text x="150" y="80" fontSize="11" fill="#ef4444" fontWeight="bold">
            C₁: 峰值~5.0
          </text>
          <text x="350" y="120" fontSize="11" fill="#10b981" fontWeight="bold">
            C₂: 峰值~5.9
          </text>
          <text x="550" y="100" fontSize="11" fill="#8b5cf6" fontWeight="bold">
            C₃: 峰值~6.6
          </text>
        </svg>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="font-bold text-blue-800 mb-2 text-sm">理解似然概率</div>
          <div className="text-xs text-blue-700 space-y-1">
            • <strong>f<sub>X|Y</sub>(x|C₁)</strong>：仅使用C₁类50个样本的KDE估计<br/>
            • <strong>f<sub>X|Y</sub>(x|C₂)</strong>：仅使用C₂类50个样本的KDE估计<br/>
            • <strong>f<sub>X|Y</sub>(x|C₃)</strong>：仅使用C₃类50个样本的KDE估计<br/>
            • 每条曲线独立估计，互不影响
          </div>
        </div>

        <div className="bg-cyan-50 rounded-lg p-4 border-2 border-cyan-200">
          <div className="font-bold text-cyan-800 mb-2 text-sm">曲线特征</div>
          <div className="text-xs text-cyan-700 space-y-1">
            • <strong>Setosa (C₁)</strong>：花萼较短，峰值在5.0 cm左右<br/>
            • <strong>Versicolor (C₂)</strong>：花萼中等，峰值在5.9 cm左右<br/>
            • <strong>Virginica (C₃)</strong>：花萼较长，峰值在6.6 cm左右<br/>
            • 三条曲线有重叠→分类有不确定性
          </div>
        </div>
      </div>

      {/* Formula Box */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-blue-300">
        <div className="font-bold text-slate-700 mb-2 text-sm">📐 关键性质</div>
        <div className="text-sm text-slate-600">
          <div className="bg-blue-50 rounded p-3 mb-2">
            <strong>面积为1</strong>：∫<sub>-∞</sub><sup>+∞</sup> f<sub>X|Y</sub>(x|C<sub>k</sub>)dx = 1
          </div>
          <div className="text-xs">
            这是因为f<sub>X|Y</sub>(x|C<sub>k</sub>)是<strong>条件概率密度函数</strong>，<br/>
            表示在给定类别C<sub>k</sub>的条件下，x的概率密度分布。
          </div>
        </div>
      </div>
    </div>
  );
}
