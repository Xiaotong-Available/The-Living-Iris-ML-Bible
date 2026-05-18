'use client';
import { useState, useMemo } from 'react';

// Iris dataset - sepal length and sepal width (150 samples)
const irisData = [
  // Setosa (50 samples)
  { x: 5.1, y: 3.5, species: 'setosa' }, { x: 4.9, y: 3.0, species: 'setosa' },
  { x: 4.7, y: 3.2, species: 'setosa' }, { x: 4.6, y: 3.1, species: 'setosa' },
  { x: 5.0, y: 3.6, species: 'setosa' }, { x: 5.4, y: 3.9, species: 'setosa' },
  { x: 4.6, y: 3.4, species: 'setosa' }, { x: 5.0, y: 3.4, species: 'setosa' },
  { x: 4.4, y: 2.9, species: 'setosa' }, { x: 4.9, y: 3.1, species: 'setosa' },
  { x: 5.4, y: 3.7, species: 'setosa' }, { x: 4.8, y: 3.4, species: 'setosa' },
  { x: 4.8, y: 3.0, species: 'setosa' }, { x: 4.3, y: 3.0, species: 'setosa' },
  { x: 5.8, y: 4.0, species: 'setosa' }, { x: 5.7, y: 4.4, species: 'setosa' },
  { x: 5.4, y: 3.9, species: 'setosa' }, { x: 5.1, y: 3.5, species: 'setosa' },
  { x: 5.7, y: 3.8, species: 'setosa' }, { x: 5.1, y: 3.8, species: 'setosa' },
  { x: 5.4, y: 3.4, species: 'setosa' }, { x: 5.1, y: 3.7, species: 'setosa' },
  { x: 4.6, y: 3.6, species: 'setosa' }, { x: 5.1, y: 3.3, species: 'setosa' },
  { x: 4.8, y: 3.4, species: 'setosa' }, { x: 5.0, y: 3.0, species: 'setosa' },
  { x: 5.0, y: 3.4, species: 'setosa' }, { x: 5.2, y: 3.5, species: 'setosa' },
  { x: 5.2, y: 3.4, species: 'setosa' }, { x: 4.7, y: 3.2, species: 'setosa' },
  { x: 4.8, y: 3.1, species: 'setosa' }, { x: 5.4, y: 3.4, species: 'setosa' },
  { x: 5.2, y: 4.1, species: 'setosa' }, { x: 5.5, y: 4.2, species: 'setosa' },
  { x: 4.9, y: 3.1, species: 'setosa' }, { x: 5.0, y: 3.2, species: 'setosa' },
  { x: 5.5, y: 3.5, species: 'setosa' }, { x: 4.9, y: 3.6, species: 'setosa' },
  { x: 4.4, y: 3.0, species: 'setosa' }, { x: 5.1, y: 3.4, species: 'setosa' },
  { x: 5.0, y: 3.5, species: 'setosa' }, { x: 4.5, y: 2.3, species: 'setosa' },
  { x: 4.4, y: 3.2, species: 'setosa' }, { x: 5.0, y: 3.5, species: 'setosa' },
  { x: 5.1, y: 3.8, species: 'setosa' }, { x: 4.8, y: 3.0, species: 'setosa' },
  { x: 5.1, y: 3.8, species: 'setosa' }, { x: 4.6, y: 3.2, species: 'setosa' },
  { x: 5.3, y: 3.7, species: 'setosa' }, { x: 5.0, y: 3.3, species: 'setosa' },
  // Versicolor (50 samples)
  { x: 7.0, y: 3.2, species: 'versicolor' }, { x: 6.4, y: 3.2, species: 'versicolor' },
  { x: 6.9, y: 3.1, species: 'versicolor' }, { x: 5.5, y: 2.3, species: 'versicolor' },
  { x: 6.5, y: 2.8, species: 'versicolor' }, { x: 5.7, y: 2.8, species: 'versicolor' },
  { x: 6.3, y: 3.3, species: 'versicolor' }, { x: 4.9, y: 2.4, species: 'versicolor' },
  { x: 6.6, y: 2.9, species: 'versicolor' }, { x: 5.2, y: 2.7, species: 'versicolor' },
  { x: 5.0, y: 2.0, species: 'versicolor' }, { x: 5.9, y: 3.0, species: 'versicolor' },
  { x: 6.0, y: 2.2, species: 'versicolor' }, { x: 6.1, y: 2.9, species: 'versicolor' },
  { x: 5.6, y: 2.9, species: 'versicolor' }, { x: 6.7, y: 3.1, species: 'versicolor' },
  { x: 5.6, y: 3.0, species: 'versicolor' }, { x: 5.8, y: 2.7, species: 'versicolor' },
  { x: 6.2, y: 2.2, species: 'versicolor' }, { x: 5.6, y: 2.5, species: 'versicolor' },
  { x: 5.9, y: 3.2, species: 'versicolor' }, { x: 6.1, y: 2.8, species: 'versicolor' },
  { x: 6.3, y: 2.5, species: 'versicolor' }, { x: 6.1, y: 2.8, species: 'versicolor' },
  { x: 6.4, y: 2.9, species: 'versicolor' }, { x: 6.6, y: 3.0, species: 'versicolor' },
  { x: 6.8, y: 2.8, species: 'versicolor' }, { x: 6.7, y: 3.0, species: 'versicolor' },
  { x: 6.0, y: 2.9, species: 'versicolor' }, { x: 5.7, y: 2.6, species: 'versicolor' },
  { x: 5.5, y: 2.4, species: 'versicolor' }, { x: 5.5, y: 2.4, species: 'versicolor' },
  { x: 5.8, y: 2.7, species: 'versicolor' }, { x: 6.0, y: 2.7, species: 'versicolor' },
  { x: 5.4, y: 3.0, species: 'versicolor' }, { x: 6.0, y: 3.4, species: 'versicolor' },
  { x: 6.7, y: 3.1, species: 'versicolor' }, { x: 6.3, y: 2.3, species: 'versicolor' },
  { x: 5.6, y: 3.0, species: 'versicolor' }, { x: 5.5, y: 2.5, species: 'versicolor' },
  { x: 5.5, y: 2.6, species: 'versicolor' }, { x: 6.1, y: 3.0, species: 'versicolor' },
  { x: 5.8, y: 2.6, species: 'versicolor' }, { x: 5.0, y: 2.3, species: 'versicolor' },
  { x: 5.6, y: 2.7, species: 'versicolor' }, { x: 5.7, y: 3.0, species: 'versicolor' },
  { x: 5.7, y: 2.9, species: 'versicolor' }, { x: 6.2, y: 2.9, species: 'versicolor' },
  { x: 5.1, y: 2.5, species: 'versicolor' }, { x: 5.7, y: 2.8, species: 'versicolor' },
  // Virginica (50 samples)
  { x: 6.3, y: 3.3, species: 'virginica' }, { x: 5.8, y: 2.7, species: 'virginica' },
  { x: 7.1, y: 3.0, species: 'virginica' }, { x: 6.3, y: 2.9, species: 'virginica' },
  { x: 6.5, y: 3.0, species: 'virginica' }, { x: 7.6, y: 3.0, species: 'virginica' },
  { x: 4.9, y: 2.5, species: 'virginica' }, { x: 7.3, y: 2.9, species: 'virginica' },
  { x: 6.7, y: 2.5, species: 'virginica' }, { x: 7.2, y: 3.6, species: 'virginica' },
  { x: 6.5, y: 3.2, species: 'virginica' }, { x: 6.4, y: 2.7, species: 'virginica' },
  { x: 6.8, y: 3.0, species: 'virginica' }, { x: 5.7, y: 2.5, species: 'virginica' },
  { x: 5.8, y: 2.8, species: 'virginica' }, { x: 6.4, y: 3.2, species: 'virginica' },
  { x: 6.5, y: 3.0, species: 'virginica' }, { x: 7.7, y: 3.8, species: 'virginica' },
  { x: 7.7, y: 2.6, species: 'virginica' }, { x: 6.0, y: 2.2, species: 'virginica' },
  { x: 6.9, y: 3.2, species: 'virginica' }, { x: 5.6, y: 2.8, species: 'virginica' },
  { x: 7.7, y: 2.8, species: 'virginica' }, { x: 6.3, y: 2.7, species: 'virginica' },
  { x: 6.7, y: 3.3, species: 'virginica' }, { x: 7.2, y: 3.2, species: 'virginica' },
  { x: 6.2, y: 2.8, species: 'virginica' }, { x: 6.1, y: 3.0, species: 'virginica' },
  { x: 6.4, y: 2.8, species: 'virginica' }, { x: 7.2, y: 3.0, species: 'virginica' },
  { x: 7.4, y: 2.8, species: 'virginica' }, { x: 7.9, y: 3.8, species: 'virginica' },
  { x: 6.4, y: 2.8, species: 'virginica' }, { x: 6.3, y: 2.8, species: 'virginica' },
  { x: 6.1, y: 2.6, species: 'virginica' }, { x: 7.7, y: 3.0, species: 'virginica' },
  { x: 6.3, y: 3.4, species: 'virginica' }, { x: 6.4, y: 3.1, species: 'virginica' },
  { x: 6.0, y: 3.0, species: 'virginica' }, { x: 6.9, y: 3.1, species: 'virginica' },
  { x: 6.7, y: 3.1, species: 'virginica' }, { x: 6.9, y: 3.1, species: 'virginica' },
  { x: 5.8, y: 2.7, species: 'virginica' }, { x: 6.8, y: 3.2, species: 'virginica' },
  { x: 6.7, y: 3.3, species: 'virginica' }, { x: 6.7, y: 3.0, species: 'virginica' },
  { x: 6.3, y: 2.5, species: 'virginica' }, { x: 6.5, y: 3.0, species: 'virginica' },
  { x: 6.2, y: 3.4, species: 'virginica' }, { x: 5.9, y: 3.0, species: 'virginica' }
];

export default function IrisBivariateGaussianPlay() {
  const [showSpecies, setShowSpecies] = useState(false);
  const [showContours, setShowContours] = useState(true);
  const [showMahalEllipses, setShowMahalEllipses] = useState(true);
  const [showRectangle, setShowRectangle] = useState(true);
  const [showMarginals, setShowMarginals] = useState(false);

  const width = 700, height = 600;
  const margin = { top: 60, right: 120, bottom: 80, left: 80 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Calculate statistics
  const stats = useMemo(() => {
    const n = irisData.length;
    const meanX = irisData.reduce((sum, d) => sum + d.x, 0) / n;
    const meanY = irisData.reduce((sum, d) => sum + d.y, 0) / n;
    
    // Covariance matrix
    let varX = 0, varY = 0, covXY = 0;
    irisData.forEach(d => {
      const dx = d.x - meanX;
      const dy = d.y - meanY;
      varX += dx * dx;
      varY += dy * dy;
      covXY += dx * dy;
    });
    varX /= (n - 1);
    varY /= (n - 1);
    covXY /= (n - 1);
    
    const sigmaX = Math.sqrt(varX);
    const sigmaY = Math.sqrt(varY);
    const rho = covXY / (sigmaX * sigmaY);
    
    return { meanX, meanY, sigmaX, sigmaY, rho, varX, varY, covXY };
  }, []);

  const xMin = 4, xMax = 8;
  const yMin = 1.5, yMax = 4.5;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate Mahalanobis distance ellipses
  const mahalEllipses = useMemo(() => {
    const levels = [1, 2, 3, 4];
    return levels.map(d => {
      const points = [];
      const numPoints = 100;
      
      for (let i = 0; i <= numPoints; i++) {
        const angle = (2 * Math.PI * i) / numPoints;
        
        // Ellipse in standardized space
        const u = d * Math.cos(angle);
        const v = d * Math.sin(angle);
        
        // Transform back to original space using covariance
        const det = 1 - stats.rho * stats.rho;
        const a = stats.sigmaX / Math.sqrt(det);
        const b = stats.sigmaY / Math.sqrt(det);
        
        const rotAngle = Math.atan2(2 * stats.rho * stats.sigmaX * stats.sigmaY, 
                                      stats.varX - stats.varY) / 2;
        
        const xLocal = a * u * Math.cos(rotAngle) - b * v * Math.sin(rotAngle);
        const yLocal = a * u * Math.sin(rotAngle) + b * v * Math.cos(rotAngle);
        
        points.push({ 
          x: stats.meanX + xLocal, 
          y: stats.meanY + yLocal 
        });
      }
      
      return { d, points };
    });
  }, [stats]);

  const speciesColors = {
    setosa: '#ef4444',
    versicolor: '#10b981',
    virginica: '#3b82f6'
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃尭 楦㈠熬鑺辨暟鎹細浜屽厓楂樻柉鍒嗗竷鎷熷悎
        </h3>
        <p className="text-sm text-slate-500">Iris Dataset - Bivariate Gaussian Fitting</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鍙傛暟浼拌</h4>
            <div className="text-xs text-slate-600 space-y-2 font-mono">
              <div className="bg-blue-50 rounded p-2">
                <div className="font-bold mb-1">璐ㄥ績 渭</div>
                <div>渭_X = {stats.meanX.toFixed(3)}</div>
                <div>渭_Y = {stats.meanY.toFixed(3)}</div>
              </div>
              <div className="bg-green-50 rounded p-2">
                <div className="font-bold mb-1">鏍囧噯宸?蟽</div>
                <div>蟽_X = {stats.sigmaX.toFixed(3)}</div>
                <div>蟽_Y = {stats.sigmaY.toFixed(3)}</div>
              </div>
              <div className="bg-purple-50 rounded p-2">
                <div className="font-bold mb-1">鐩稿叧绯绘暟</div>
                <div>蟻 = {stats.rho.toFixed(3)}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏄剧ず閫夐」</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSpecies}
                  onChange={(e) => setShowSpecies(e.target.checked)}
                  className="w-4 h-4 accent-rose-500"
                />
                <span className="text-sm">鍒嗙被鏍囩</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showContours}
                  onChange={(e) => setShowContours(e.target.checked)}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">PDF 绛夐珮绾?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMahalEllipses}
                  onChange={(e) => setShowMahalEllipses(e.target.checked)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">椹皬璺濈妞渾</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showRectangle}
                  onChange={(e) => setShowRectangle(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-sm">2蟽 鐩稿垏鐭╁舰</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMarginals}
                  onChange={(e) => setShowMarginals(e.target.checked)}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-sm">杈圭紭鍒嗗竷</span>
              </label>
            </div>
          </div>

          <div className="bg-rose-100 rounded-lg p-4">
            <div className="text-sm font-medium text-rose-800 mb-2">鏁版嵁闆嗕俊鎭?/div>
            <div className="text-xs text-rose-700 space-y-1">
              <div>鈥?鏍锋湰鏁伴噺锛?50</div>
              <div>鈥?X鈧? 鑺辫惣闀垮害 (Sepal length)</div>
              <div>鈥?X鈧? 鑺辫惣瀹藉害 (Sepal width)</div>
              <div>鈥?3涓墿绉嶅悇50涓牱鏈?/div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-800 mb-2">鎷熷悎璇存槑</div>
            <div className="text-xs text-blue-700">
              浣跨敤鎵€鏈?50涓牱鏈及璁′簩鍏冮珮鏂垎甯冪殑鍙傛暟锛堜笉鑰冭檻鍒嗙被鏍囩锛?
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              楦㈠熬鑺辫姳钀兼暟鎹?- 浜屽厓楂樻柉鍒嗗竷鎷熷悎锛堜笉鑰冭檻鍒嗙被锛?
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-iris" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-iris)" />

              {/* Tangent rectangle */}
              {showRectangle && (
                <rect
                  x={scaleX(stats.meanX - stats.sigmaX)}
                  y={scaleY(stats.meanY + stats.sigmaY)}
                  width={scaleX(stats.meanX + stats.sigmaX) - scaleX(stats.meanX - stats.sigmaX)}
                  height={scaleY(stats.meanY - stats.sigmaY) - scaleY(stats.meanY + stats.sigmaY)}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="5,5"
                  opacity={0.6}
                />
              )}

              {/* Mahalanobis ellipses */}
              {showMahalEllipses && mahalEllipses.map((ellipse, idx) => (
                <path
                  key={idx}
                  d={ellipse.points.map((p, i) => 
                    `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                  ).join(' ') + ' Z'}
                  fill="none"
                  stroke={`hsl(${220 - idx * 15}, 70%, 50%)`}
                  strokeWidth={2}
                  opacity={0.7}
                />
              ))}

              {/* Data points */}
              {irisData.map((d, i) => (
                <circle
                  key={i}
                  cx={scaleX(d.x)}
                  cy={scaleY(d.y)}
                  r={3}
                  fill={showSpecies ? speciesColors[d.species] : '#94a3b8'}
                  opacity={0.7}
                />
              ))}

              {/* Center point */}
              <circle
                cx={scaleX(stats.meanX)}
                cy={scaleY(stats.meanY)}
                r={5}
                fill="#dc2626"
                stroke="white"
                strokeWidth={2}
              />

              {/* Axes */}
              <line
                x1={margin.left}
                y1={margin.top + chartH}
                x2={margin.left + chartW}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />
              <line
                x1={margin.left}
                y1={margin.top}
                x2={margin.left}
                y2={margin.top + chartH}
                stroke="#374151"
                strokeWidth={2}
              />

              {/* Axis ticks and labels */}
              {Array.from({ length: 5 }, (_, i) => {
                const xVal = xMin + (xMax - xMin) * i / 4;
                const yVal = yMin + (yMax - yMin) * i / 4;
                return (
                  <g key={i}>
                    <line
                      x1={scaleX(xVal)}
                      y1={margin.top + chartH}
                      x2={scaleX(xVal)}
                      y2={margin.top + chartH + 5}
                      stroke="#374151"
                    />
                    <text
                      x={scaleX(xVal)}
                      y={margin.top + chartH + 20}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {xVal.toFixed(1)}
                    </text>
                    <line
                      x1={margin.left - 5}
                      y1={scaleY(yVal)}
                      x2={margin.left}
                      y2={scaleY(yVal)}
                      stroke="#374151"
                    />
                    <text
                      x={margin.left - 10}
                      y={scaleY(yVal)}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                      alignmentBaseline="middle"
                    >
                      {yVal.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text
                x={margin.left + chartW / 2}
                y={height - 20}
                textAnchor="middle"
                fontSize="13"
                fill="#374151"
                fontWeight="bold"
              >
                Sepal length, x鈧?(cm)
              </text>
              <text
                x={20}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="13"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 20 ${margin.top + chartH / 2})`}
              >
                Sepal width, x鈧?(cm)
              </text>

              {/* Legend for species */}
              {showSpecies && (
                <g transform={`translate(${margin.left + chartW + 10}, ${margin.top})`}>
                  <text x="0" y="0" fontSize="11" fill="#374151" fontWeight="bold">Species</text>
                  <circle cx="5" cy="15" r="4" fill={speciesColors.setosa} />
                  <text x="15" y="18" fontSize="10" fill="#374151">Setosa</text>
                  <circle cx="5" cy="32" r="4" fill={speciesColors.versicolor} />
                  <text x="15" y="35" fontSize="10" fill="#374151">Versicolor</text>
                  <circle cx="5" cy="49" r="4" fill={speciesColors.virginica} />
                  <text x="15" y="52" fontSize="10" fill="#374151">Virginica</text>
                </g>
              )}

              {/* Legend for Mahalanobis distances */}
              {showMahalEllipses && (
                <g transform={`translate(${margin.left + chartW + 10}, ${margin.top + 80})`}>
                  <text x="0" y="0" fontSize="11" fill="#374151" fontWeight="bold">Mahalanobis</text>
                  {[1, 2, 3, 4].map((d, idx) => (
                    <g key={d}>
                      <line
                        x1="0"
                        y1={12 + idx * 17}
                        x2="20"
                        y2={12 + idx * 17}
                        stroke={`hsl(${220 - idx * 15}, 70%, 50%)`}
                        strokeWidth={2}
                      />
                      <text x="25" y={15 + idx * 17} fontSize="10" fill="#374151">
                        d = {d}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* Additional info */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-800 mb-2">鍗忔柟宸煩闃?危</div>
              <div className="font-mono text-xs text-purple-700">
                <div>[{stats.varX.toFixed(3)}, {stats.covXY.toFixed(3)}]</div>
                <div>[{stats.covXY.toFixed(3)}, {stats.varY.toFixed(3)}]</div>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-sm font-medium text-indigo-800 mb-2">鏍锋湰鐐?PDF 鍊?/div>
              <div className="text-xs text-indigo-700">
                渚嬪: (6.5, 2.0) 澶?br/>
                f(6.5, 2.0) 鈮?0.0205
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏抽敭瑙傚療锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>璐熺浉鍏筹細</strong>蟻 鈮?-0.118锛岃姳钀奸暱搴﹀澶ф椂鑺辫惣瀹藉害鐣ユ湁鍑忓皬鐨勮秼鍔?/li>
          <li><strong>椹皬璺濈妞渾锛?/strong>d=1,2,3,4 瀵瑰簲涓嶅悓鐨勬鐜囧瘑搴︾瓑楂樼嚎</li>
          <li><strong>2蟽鐭╁舰锛?/strong>d=1 鐨勬き鍦嗕笌 2蟽_X 脳 2蟽_Y 鐭╁舰鐩稿垏浜庡洓涓偣</li>
          <li><strong>鎷熷悎璐ㄩ噺锛?/strong>瀹為檯鏁版嵁鍛堢幇涓変釜绨囷紙鐗╃锛夛紝浜屽厓楂樻柉鏄暣浣撶殑杩戜技</li>
          <li><strong>涓庣7绔犲姣旓細</strong>KDE鏂规硶鏇寸伒娲伙紝浜屽厓楂樻柉鍋囪鏇寸畝娲佷絾鍙楅檺</li>
        </ul>
      </div>
    </div>
  );
}
