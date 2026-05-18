'use client';
import { useState, useMemo } from 'react';

export default function EllipseAnalysisPlay() {
  const [muX, setMuX] = useState(0);
  const [muY, setMuY] = useState(0);
  const [sigmaX, setSigmaX] = useState(1);
  const [sigmaY, setSigmaY] = useState(2);
  const [rho, setRho] = useState(0.75);
  const [showRectangle, setShowRectangle] = useState(true);
  const [showTangentPoints, setShowTangentPoints] = useState(true);
  const [showAxes, setShowAxes] = useState(false);
  const [ellipseLevel, setEllipseLevel] = useState(1);

  const width = 600, height = 600;
  const margin = { top: 60, right: 60, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  // Grid range
  const xMin = muX - 4 * sigmaX;
  const xMax = muX + 4 * sigmaX;
  const yMin = muY - 4 * sigmaY;
  const yMax = muY + 4 * sigmaY;

  const scaleX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * chartW;
  const scaleY = (y: number) => margin.top + chartH - ((y - yMin) / (yMax - yMin)) * chartH;

  // Generate ellipse points using parametric form
  const ellipsePoints = useMemo(() => {
    const points = [];
    const numPoints = 200;
    
    for (let i = 0; i <= numPoints; i++) {
      const angle = (2 * Math.PI * i) / numPoints;
      
      // Standard ellipse parametric form
      const t = Math.sqrt(ellipseLevel);
      const cosTheta = Math.cos(angle);
      const sinTheta = Math.sin(angle);
      
      // Transform considering correlation
      const det = 1 - rho * rho;
      const a = sigmaX / Math.sqrt(det);
      const b = sigmaY / Math.sqrt(det);
      
      // Rotation angle
      const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
      
      // Local coordinates
      const xLocal = t * a * cosTheta;
      const yLocal = t * b * sinTheta;
      
      // Rotate
      const xRot = xLocal * Math.cos(rotAngle) - yLocal * Math.sin(rotAngle);
      const yRot = xLocal * Math.sin(rotAngle) + yLocal * Math.cos(rotAngle);
      
      // Translate to center
      const x = muX + xRot;
      const y = muY + yRot;
      
      points.push({ x, y });
    }
    
    return points;
  }, [muX, muY, sigmaX, sigmaY, rho, ellipseLevel]);

  // Rectangle corners (tangent rectangle)
  const rectangleCorners = useMemo(() => {
    return {
      left: muX - sigmaX,
      right: muX + sigmaX,
      top: muY + sigmaY,
      bottom: muY - sigmaY
    };
  }, [muX, muY, sigmaX, sigmaY]);

  // Four tangent points
  const tangentPoints = useMemo(() => {
    const A = { x: muX + rho * sigmaX, y: muY + sigmaY, label: 'A' };
    const B = { x: muX + sigmaX, y: muY + rho * sigmaY, label: 'B' };
    const C = { x: muX - rho * sigmaX, y: muY - sigmaY, label: 'C' };
    const D = { x: muX - sigmaX, y: muY - rho * sigmaY, label: 'D' };
    return [A, B, C, D];
  }, [muX, muY, sigmaX, sigmaY, rho]);

  // Major and minor axes
  const axes = useMemo(() => {
    const rotAngle = Math.atan2(2 * rho * sigmaX * sigmaY, sigmaX * sigmaX - sigmaY * sigmaY) / 2;
    
    // Major axis length
    const lambda1 = (sigmaX * sigmaX + sigmaY * sigmaY) / 2 + 
                    Math.sqrt(Math.pow((sigmaX * sigmaX - sigmaY * sigmaY) / 2, 2) + Math.pow(rho * sigmaX * sigmaY, 2));
    const majorLen = Math.sqrt(lambda1 * ellipseLevel);
    
    // Minor axis length
    const lambda2 = (sigmaX * sigmaX + sigmaY * sigmaY) / 2 - 
                    Math.sqrt(Math.pow((sigmaX * sigmaX - sigmaY * sigmaY) / 2, 2) + Math.pow(rho * sigmaX * sigmaY, 2));
    const minorLen = Math.sqrt(lambda2 * ellipseLevel);
    
    return {
      major: {
        start: { 
          x: muX - majorLen * Math.cos(rotAngle), 
          y: muY - majorLen * Math.sin(rotAngle) 
        },
        end: { 
          x: muX + majorLen * Math.cos(rotAngle), 
          y: muY + majorLen * Math.sin(rotAngle) 
        }
      },
      minor: {
        start: { 
          x: muX + minorLen * Math.sin(rotAngle), 
          y: muY - minorLen * Math.cos(rotAngle) 
        },
        end: { 
          x: muX - minorLen * Math.sin(rotAngle), 
          y: muY + minorLen * Math.cos(rotAngle) 
        }
      },
      angle: rotAngle * 180 / Math.PI
    };
  }, [muX, muY, sigmaX, sigmaY, rho, ellipseLevel]);

  // Angle theta for visualization
  const theta = Math.atan2(rho * sigmaY, sigmaX);
  const thetaDeg = theta * 180 / Math.PI;

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          ⭕ 用椭圆解剖二元高斯分布
        </h3>
        <p className="text-sm text-slate-500">Dissecting Bivariate Gaussian with Ellipse</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧控制 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">质心 (μ_X, μ_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">μ_X</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={muX}
                  onChange={(e) => setMuX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">μ_Y</label>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={muY}
                  onChange={(e) => setMuY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{muY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">标准差 (σ_X, σ_Y)</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-600">σ_X</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaX}
                  onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaX}</div>
              </div>
              <div>
                <label className="text-xs text-slate-600">σ_Y</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.25"
                  value={sigmaY}
                  onChange={(e) => setSigmaY(parseFloat(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-center font-mono">{sigmaY}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">相关系数 ρ</h4>
            <div>
              <input
                type="range"
                min="-0.95"
                max="0.95"
                step="0.05"
                value={rho}
                onChange={(e) => setRho(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center font-mono">{rho.toFixed(2)}</div>
              <div className="text-xs text-center text-slate-500 mt-1">
                {rho > 0 ? '正相关 (东北倾斜)' : rho < 0 ? '负相关 (西北倾斜)' : '独立 (正椭圆)'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">椭圆大小</h4>
            <div>
              <label className="text-xs text-slate-600">G(x,y) = {ellipseLevel}</label>
              <input
                type="range"
                min="1"
                max="4"
                step="1"
                value={ellipseLevel}
                onChange={(e) => setEllipseLevel(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="text-xs text-center text-slate-500 mt-1">
                {ellipseLevel === 1 && 'μ ± σ 水平'}
                {ellipseLevel === 2 && 'μ ± √2σ 水平'}
                {ellipseLevel === 3 && 'μ ± √3σ 水平'}
                {ellipseLevel === 4 && 'μ ± 2σ 水平'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示选项</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showRectangle}
                  onChange={(e) => setShowRectangle(e.target.checked)}
                  className="w-4 h-4 accent-orange-500"
                />
                <span className="text-sm">相切矩形</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTangentPoints}
                  onChange={(e) => setShowTangentPoints(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <span className="text-sm">四个切点</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={(e) => setShowAxes(e.target.checked)}
                  className="w-4 h-4 accent-red-500"
                />
                <span className="text-sm">长轴短轴</span>
              </label>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4">
            <div className="text-sm font-medium text-orange-800 mb-2">矩形尺寸</div>
            <div className="text-xs text-orange-700 space-y-1 font-mono">
              <div>宽度: 2σ_X = {(2 * sigmaX).toFixed(2)}</div>
              <div>高度: 2σ_Y = {(2 * sigmaY).toFixed(2)}</div>
            </div>
          </div>

          <div className="bg-amber-100 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-800 mb-2">切点角度 θ</div>
            <div className="text-xs text-amber-700 space-y-1">
              <div className="font-mono">tan(θ) = ρσ_Y / σ_X</div>
              <div className="font-mono">θ = {thetaDeg.toFixed(1)}°</div>
            </div>
          </div>
        </div>

        {/* 右侧可视化 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              椭圆与相切矩形
            </div>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              <defs>
                <pattern id="grid-ellipse" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#dc2626" />
                </marker>
              </defs>

              {/* Grid */}
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-ellipse)" />

              {/* Tangent rectangle */}
              {showRectangle && (
                <>
                  <rect
                    x={scaleX(rectangleCorners.left)}
                    y={scaleY(rectangleCorners.top)}
                    width={scaleX(rectangleCorners.right) - scaleX(rectangleCorners.left)}
                    height={scaleY(rectangleCorners.bottom) - scaleY(rectangleCorners.top)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="5,5"
                  />
                  
                  {/* Rectangle dimensions */}
                  <text
                    x={(scaleX(rectangleCorners.left) + scaleX(rectangleCorners.right)) / 2}
                    y={scaleY(rectangleCorners.bottom) + 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    2σ_X = {(2 * sigmaX).toFixed(2)}
                  </text>
                  <text
                    x={scaleX(rectangleCorners.left) - 10}
                    y={(scaleY(rectangleCorners.top) + scaleY(rectangleCorners.bottom)) / 2}
                    textAnchor="end"
                    fontSize="11"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    2σ_Y = {(2 * sigmaY).toFixed(2)}
                  </text>
                </>
              )}

              {/* Ellipse */}
              <path
                d={ellipsePoints.map((p, i) => 
                  `${i === 0 ? 'M' : 'L'} ${scaleX(p.x)} ${scaleY(p.y)}`
                ).join(' ') + ' Z'}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth={3}
              />

              {/* Major and minor axes */}
              {showAxes && (
                <>
                  <line
                    x1={scaleX(axes.major.start.x)}
                    y1={scaleY(axes.major.start.y)}
                    x2={scaleX(axes.major.end.x)}
                    y2={scaleY(axes.major.end.y)}
                    stroke="#dc2626"
                    strokeWidth={2}
                    markerEnd="url(#arrowhead)"
                  />
                  <line
                    x1={scaleX(axes.minor.start.x)}
                    y1={scaleY(axes.minor.start.y)}
                    x2={scaleX(axes.minor.end.x)}
                    y2={scaleY(axes.minor.end.y)}
                    stroke="#dc2626"
                    strokeWidth={2}
                    markerEnd="url(#arrowhead)"
                  />
                  <text
                    x={scaleX(axes.major.end.x) + 10}
                    y={scaleY(axes.major.end.y)}
                    fontSize="11"
                    fill="#dc2626"
                    fontWeight="bold"
                  >
                    长轴
                  </text>
                  <text
                    x={scaleX(axes.minor.end.x) + 10}
                    y={scaleY(axes.minor.end.y)}
                    fontSize="11"
                    fill="#dc2626"
                    fontWeight="bold"
                  >
                    短轴
                  </text>
                </>
              )}

              {/* Tangent points */}
              {showTangentPoints && tangentPoints.map((p, i) => (
                <g key={i}>
                  <circle
                    cx={scaleX(p.x)}
                    cy={scaleY(p.y)}
                    r={5}
                    fill="#ef4444"
                  />
                  <text
                    x={scaleX(p.x) + 10}
                    y={scaleY(p.y) - 10}
                    fontSize="12"
                    fill="#ef4444"
                    fontWeight="bold"
                  >
                    {p.label}
                  </text>
                </g>
              ))}

              {/* Center point */}
              <circle
                cx={scaleX(muX)}
                cy={scaleY(muY)}
                r={4}
                fill="#1e40af"
              />
              <text
                x={scaleX(muX) + 10}
                y={scaleY(muY) - 10}
                fontSize="11"
                fill="#1e40af"
                fontWeight="bold"
              >
                (μ_X, μ_Y)
              </text>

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

              {/* Axis labels */}
              <text
                x={margin.left + chartW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
              >
                X
              </text>
              <text
                x={15}
                y={margin.top + chartH / 2}
                textAnchor="middle"
                fontSize="12"
                fill="#374151"
                fontWeight="bold"
                transform={`rotate(-90 15 ${margin.top + chartH / 2})`}
              >
                Y
              </text>
            </svg>
          </div>

          {/* Tangent points formula */}
          {showTangentPoints && (
            <div className="mt-4 bg-red-50 rounded-lg p-4">
              <div className="text-sm font-medium text-red-700 mb-2">四个切点坐标</div>
              <div className="grid grid-cols-2 gap-2 text-xs text-red-600 font-mono">
                <div>A: ({(muX + rho * sigmaX).toFixed(2)}, {(muY + sigmaY).toFixed(2)})</div>
                <div>B: ({(muX + sigmaX).toFixed(2)}, {(muY + rho * sigmaY).toFixed(2)})</div>
                <div>C: ({(muX - rho * sigmaX).toFixed(2)}, {(muY - sigmaY).toFixed(2)})</div>
                <div>D: ({(muX - sigmaX).toFixed(2)}, {(muY - rho * sigmaY).toFixed(2)})</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>椭圆与二元高斯分布的关系：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>椭圆方程：</strong>令 G(x,y) = 常数，得到一系列同心椭圆</li>
          <li><strong>相切矩形：</strong>椭圆与长 2σ_X、宽 2σ_Y 的矩形相切（《数学要素》第9章）</li>
          <li><strong>四个切点：</strong>切点位置由 (μ, σ, ρ) 唯一确定</li>
          <li><strong>ρ 的作用：</strong>ρ &gt; 0 正相关（东北倾斜），ρ &lt; 0 负相关（西北倾斜），ρ = 0 正椭圆</li>
          <li><strong>马氏距离：</strong>√G(x,y) 是点 (x,y) 到中心的马氏距离</li>
          <li><strong>长短轴：</strong>与协方差矩阵的特征值和特征向量相关（PCA 基础）</li>
        </ul>
      </div>
    </div>
  );
}
