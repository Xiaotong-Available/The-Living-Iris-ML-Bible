'use client';
import { useState } from 'react';

type CovarianceType = 'identity' | 'diagonal' | 'general';

export default function EllipsoidSlicePlay() {
  const [covType, setCovType] = useState<CovarianceType>('identity');
  const [showEllipseStructure, setShowEllipseStructure] = useState(false);

  const width = 400, height = 400;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Covariance matrices for different types
  const covMatrices = {
    identity: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    diagonal: [[4, 0, 0], [0, 1, 0], [0, 0, 2]],
    general: [[1, 0.6, -0.4], [0.6, 1.5, 1], [-0.4, 1, 2]]
  };

  const sliceLevels = [-2, -1, 0, 1, 2];

  // Generate 2D Gaussian ellipse for a given x3 slice
  const generateSliceEllipse = (x3: number, covMatrix: number[][], level: number = 1) => {
    const points = [];
    const numPoints = 50;
    
    // For identity matrix, it's a circle scaled by exp(-x3^2/2)
    const pdfAtSlice = Math.exp(-0.5 * x3 * x3);
    
    // Marginal covariance for x1, x2 given x3
    let sigma11 = covMatrix[0][0];
    let sigma22 = covMatrix[1][1];
    let sigma12 = covMatrix[0][1];
    
    // For simplicity, approximate the slice
    const a = level * Math.sqrt(sigma11) * Math.sqrt(pdfAtSlice);
    const b = level * Math.sqrt(sigma22) * Math.sqrt(pdfAtSlice);
    const rho = sigma12 / Math.sqrt(sigma11 * sigma22);
    
    const rotAngle = Math.atan2(2 * rho * Math.sqrt(sigma11 * sigma22), sigma11 - sigma22) / 2;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      points.push({ x: xRot, y: yRot });
    }
    
    return points;
  };

  // Generate 2D ellipse structure for bivariate case
  const generate2DEllipseStructure = () => {
    const sigma1 = 1, sigma2 = 1.5;
    const rho = 0.7;
    const mu1 = 0, mu2 = 0;
    
    // Ellipse
    const ellipsePoints = [];
    const numPoints = 50;
    const det = 1 - rho * rho;
    
    const rotAngle = Math.atan2(2 * rho * sigma1 * sigma2, sigma1 * sigma1 - sigma2 * sigma2) / 2;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      const a = sigma1 / Math.sqrt(det);
      const b = sigma2 / Math.sqrt(det);
      
      const xLocal = a * Math.cos(angle);
      const yLocal = b * Math.sin(angle);
      
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      ellipsePoints.push({ x: xRot, y: yRot });
    }
    
    // Rectangle ±σ
    const rect = {
      x: -sigma1,
      y: -sigma2,
      width: 2 * sigma1,
      height: 2 * sigma2
    };
    
    // Tangent points A, B, C, D
    const points = {
      A: { x: -sigma1, y: 0 },
      B: { x: 0, y: sigma2 },
      C: { x: sigma1, y: 0 },
      D: { x: 0, y: -sigma2 }
    };
    
    // Principal axes (approximate)
    const lambda1 = (sigma1 * sigma1 + sigma2 * sigma2) / 2 + Math.sqrt(Math.pow((sigma1 * sigma1 - sigma2 * sigma2) / 2, 2) + Math.pow(rho * sigma1 * sigma2, 2));
    const lambda2 = (sigma1 * sigma1 + sigma2 * sigma2) / 2 - Math.sqrt(Math.pow((sigma1 * sigma1 - sigma2 * sigma2) / 2, 2) + Math.pow(rho * sigma1 * sigma2, 2));
    
    const majorAxis = Math.sqrt(lambda1);
    const minorAxis = Math.sqrt(lambda2);
    
    const axes = {
      E: { x: -majorAxis * Math.cos(rotAngle), y: -majorAxis * Math.sin(rotAngle) },
      G: { x: majorAxis * Math.cos(rotAngle), y: majorAxis * Math.sin(rotAngle) },
      F: { x: -minorAxis * Math.sin(rotAngle), y: minorAxis * Math.cos(rotAngle) },
      H: { x: minorAxis * Math.sin(rotAngle), y: -minorAxis * Math.cos(rotAngle) }
    };
    
    return { ellipsePoints, rect, points, axes };
  };

  const scale2D = (val: number, range: number = 3) => {
    return margin.left + chartW / 2 + (val / range) * (chartW / 2);
  };

  const structure = showEllipseStructure ? generate2DEllipseStructure() : null;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🎯 椭圆、椭球、超椭球结构
        </h3>
        <p className="text-sm text-slate-500">Ellipse, Ellipsoid, and Hyper-ellipsoid Structures</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">可视化模式</h4>
            <div className="space-y-2">
              <button
                onClick={() => setShowEllipseStructure(true)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  showEllipseStructure
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                二元：椭圆结构
              </button>
              <button
                onClick={() => setShowEllipseStructure(false)}
                className={`w-full px-3 py-2 rounded text-sm ${
                  !showEllipseStructure
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                三元：椭球切片
              </button>
            </div>
          </div>

          {!showEllipseStructure && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">协方差矩阵</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setCovType('identity')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'identity'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  单位矩阵 I
                </button>
                <button
                  onClick={() => setCovType('diagonal')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'diagonal'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  对角矩阵
                </button>
                <button
                  onClick={() => setCovType('general')}
                  className={`w-full px-2 py-1 rounded text-xs ${
                    covType === 'general'
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  一般正定矩阵
                </button>
              </div>
            </div>
          )}

          <div className="bg-purple-100 rounded-lg p-4">
            <div className="text-xs text-purple-700 space-y-1">
              <div><strong>说明：</strong></div>
              {showEllipseStructure ? (
                <>
                  <div>• 椭圆中心：质心μ</div>
                  <div>• 虚线矩形：±σ标准差</div>
                  <div>• 蓝点A/B/C/D：切点</div>
                  <div>• 红线EG/FH：长轴/短轴</div>
                </>
              ) : (
                <>
                  <div>• 每个子图：x₃固定值的切片</div>
                  <div>• 等高线：f(x₁,x₂,x₃=c)</div>
                  <div>• 单位矩阵→圆</div>
                  <div>• 对角矩阵→正椭圆</div>
                  <div>• 一般矩阵→旋转椭圆</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {showEllipseStructure ? (
            /* 2D Ellipse Structure */
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-2 text-center">
                二元高斯分布：椭圆与±σ标准差长方形
              </div>

              <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
                <defs>
                  <pattern id="grid-ellipse" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                  </pattern>
                </defs>

                <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-ellipse)" />

                {structure && (
                  <g>
                    {/* ±σ Rectangle */}
                    <rect
                      x={scale2D(structure.rect.x)}
                      y={scale2D(-structure.rect.y - structure.rect.height)}
                      width={scale2D(structure.rect.x + structure.rect.width) - scale2D(structure.rect.x)}
                      height={scale2D(structure.rect.y) - scale2D(structure.rect.y + structure.rect.height)}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="5,5"
                    />

                    {/* Ellipse */}
                    <path
                      d={structure.ellipsePoints.map((p, i) => 
                        `${i === 0 ? 'M' : 'L'} ${scale2D(p.x)} ${scale2D(-p.y)}`
                      ).join(' ') + ' Z'}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                    />

                    {/* Tangent points A, B, C, D */}
                    {Object.entries(structure.points).map(([label, p]) => (
                      <g key={label}>
                        <circle
                          cx={scale2D(p.x)}
                          cy={scale2D(-p.y)}
                          r={4}
                          fill="#3b82f6"
                          stroke="white"
                          strokeWidth={2}
                        />
                        <text
                          x={scale2D(p.x)}
                          y={scale2D(-p.y) - 10}
                          textAnchor="middle"
                          fontSize="12"
                          fill="#3b82f6"
                          fontWeight="bold"
                        >
                          {label}
                        </text>
                      </g>
                    ))}

                    {/* Diagonal lines AC and BD */}
                    <line
                      x1={scale2D(structure.points.A.x)}
                      y1={scale2D(-structure.points.A.y)}
                      x2={scale2D(structure.points.C.x)}
                      y2={scale2D(-structure.points.C.y)}
                      stroke="#10b981"
                      strokeWidth={1.5}
                      strokeDasharray="3,3"
                    />
                    <line
                      x1={scale2D(structure.points.B.x)}
                      y1={scale2D(-structure.points.B.y)}
                      x2={scale2D(structure.points.D.x)}
                      y2={scale2D(-structure.points.D.y)}
                      stroke="#10b981"
                      strokeWidth={1.5}
                      strokeDasharray="3,3"
                    />

                    {/* Principal axes EG and FH */}
                    <line
                      x1={scale2D(structure.axes.E.x)}
                      y1={scale2D(-structure.axes.E.y)}
                      x2={scale2D(structure.axes.G.x)}
                      y2={scale2D(-structure.axes.G.y)}
                      stroke="#ef4444"
                      strokeWidth={2}
                    />
                    <line
                      x1={scale2D(structure.axes.F.x)}
                      y1={scale2D(-structure.axes.F.y)}
                      x2={scale2D(structure.axes.H.x)}
                      y2={scale2D(-structure.axes.H.y)}
                      stroke="#ef4444"
                      strokeWidth={2}
                    />

                    {/* Axis labels */}
                    <text x={scale2D(structure.axes.E.x)} y={scale2D(-structure.axes.E.y) - 8} textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">E</text>
                    <text x={scale2D(structure.axes.G.x)} y={scale2D(-structure.axes.G.y) - 8} textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">G</text>
                    <text x={scale2D(structure.axes.F.x) + 10} y={scale2D(-structure.axes.F.y)} textAnchor="start" fontSize="10" fill="#ef4444" fontWeight="bold">F</text>
                    <text x={scale2D(structure.axes.H.x) + 10} y={scale2D(-structure.axes.H.y)} textAnchor="start" fontSize="10" fill="#ef4444" fontWeight="bold">H</text>

                    {/* Center */}
                    <circle cx={scale2D(0)} cy={scale2D(0)} r={5} fill="#dc2626" stroke="white" strokeWidth={2} />
                    <text x={scale2D(0) + 15} y={scale2D(0) + 5} fontSize="12" fill="#dc2626" fontWeight="bold">O (μ)</text>
                  </g>
                )}

                {/* Axes */}
                <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#374151" strokeWidth={2} />
                <text x={margin.left + chartW / 2} y={height - 20} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold">x₁</text>
                <text x={20} y={margin.top + chartH / 2} textAnchor="middle" fontSize="12" fill="#374151" fontWeight="bold" transform={`rotate(-90 20 ${margin.top + chartH / 2})`}>x₂</text>
              </svg>
            </div>
          ) : (
            /* 3D Ellipsoid Slices */
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                三元高斯分布切片：f(x₁, x₂, x₃ = c)
              </div>

              <div className="grid grid-cols-5 gap-2">
                {sliceLevels.map((x3) => (
                  <div key={x3} className="bg-slate-50 rounded p-2">
                    <div className="text-xs text-center font-semibold text-slate-600 mb-2">
                      x₃ = {x3}
                    </div>
                    <svg viewBox="0 0 120 120" className="w-full">
                      <rect width="120" height="120" fill="white" />
                      
                      {/* Grid */}
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#e2e8f0" strokeWidth="0.5" />
                      <line x1="60" y1="10" x2="60" y2="110" stroke="#e2e8f0" strokeWidth="0.5" />
                      
                      {/* Ellipse contours */}
                      {[1, 1.5, 2].map((level, idx) => {
                        const points = generateSliceEllipse(x3, covMatrices[covType], level);
                        const scaleFactor = 40;
                        return (
                          <path
                            key={idx}
                            d={points.map((p, i) => 
                              `${i === 0 ? 'M' : 'L'} ${60 + p.x * scaleFactor} ${60 - p.y * scaleFactor}`
                            ).join(' ') + ' Z'}
                            fill="none"
                            stroke={idx === 0 ? '#8b5cf6' : '#c4b5fd'}
                            strokeWidth={idx === 0 ? 1.5 : 0.8}
                            opacity={idx === 0 ? 1 : 0.6}
                          />
                        );
                      })}
                      
                      {/* Center point */}
                      <circle cx="60" cy="60" r="2" fill="#dc2626" />
                      
                      {/* Axes */}
                      <line x1="10" y1="60" x2="110" y2="60" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="60" y1="110" x2="60" y2="10" stroke="#94a3b8" strokeWidth="1" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matrix display */}
          <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border-2 border-indigo-300">
            <div className="text-sm font-medium text-indigo-800 mb-2">
              {showEllipseStructure ? '椭圆结构要素' : '协方差矩阵 Σ'}
            </div>
            <div className="text-xs text-indigo-700 bg-white rounded p-3 space-y-2">
              {showEllipseStructure ? (
                <>
                  <div><strong>• 椭圆中心O：</strong>质心μ = (μ₁, μ₂)</div>
                  <div><strong>• 虚线矩形：</strong>±σ标准差构成，宽2σ₁，高2σ₂</div>
                  <div><strong>• 切点A/B/C/D：</strong>椭圆与矩形的4个切点</div>
                  <div><strong>• 对角线AC/BD：</strong>条件期望E[X₁|X₂]和E[X₂|X₁]</div>
                  <div><strong>• 长轴EG：</strong>通过中心最长线段（第一主成分）</div>
                  <div><strong>• 短轴FH：</strong>通过中心最短线段（第二主成分）</div>
                  <div className="text-purple-600 mt-2">
                    <strong>长短轴方向和长度需要特征值分解！</strong>
                  </div>
                </>
              ) : (
                <div className="font-mono text-xs">
                  {covType === 'identity' && (
                    <>
                      Σ = [[1, 0, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 1, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 0, 1]]<br/>
                      <div className="text-purple-600 mt-2">单位矩阵→切片是圆</div>
                    </>
                  )}
                  {covType === 'diagonal' && (
                    <>
                      Σ = [[4, 0, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 1, 0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 0, 2]]<br/>
                      <div className="text-purple-600 mt-2">对角矩阵→切片是正椭圆</div>
                    </>
                  )}
                  {covType === 'general' && (
                    <>
                      Σ = [[1.0, 0.6, -0.4],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0.6, 1.5, 1.0],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[-0.4, 1.0, 2.0]]<br/>
                      <div className="text-purple-600 mt-2">一般正定矩阵→切片是旋转椭圆</div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>二元椭圆结构</strong> — 椭圆与±σ矩形相切，对角线代表条件期望</li>
          <li><strong>长轴短轴</strong> — 通过特征值分解协方差矩阵获得，是PCA的基础</li>
          <li><strong>三元椭球切片</strong> — 固定x₃，观察f(x₁,x₂,x₃=c)的等高线</li>
          <li><strong>协方差类型</strong> — 单位矩阵→圆，对角矩阵→正椭圆，一般矩阵→旋转椭圆</li>
          <li><strong>嵌套结构</strong> — 不同马氏距离对应不同等高线，形成嵌套的椭圆/椭球</li>
        </ul>
      </div>
    </div>
  );
}
