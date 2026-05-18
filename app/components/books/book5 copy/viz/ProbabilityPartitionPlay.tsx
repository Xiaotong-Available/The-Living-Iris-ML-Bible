'use client';
import { useState } from 'react';

type DimensionType = '1d' | '2d' | '3d';
type VariableType = 'discrete' | 'continuous' | 'mixed';

export default function ProbabilityPartitionPlay() {
  const [dimension, setDimension] = useState<DimensionType>('1d');
  const [varType, setVarType] = useState<VariableType>('discrete');

  const renderVisualization = () => {
    const width = 600;
    const height = 400;
    const margin = { top: 40, right: 40, bottom: 60, left: 60 };

    if (dimension === '1d') {
      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
          <defs>
            <linearGradient id="grad1d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {varType === 'discrete' ? (
            <>
              <text x={width / 2} y={30} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#374151">
                涓€鍏冪鏁ｉ殢鏈哄彉閲忥細危 p(x) = 1
              </text>
              
              {/* Discrete bars */}
              {[1, 2, 3, 4, 5, 6].map((i) => {
                const x = margin.left + (i - 0.5) * ((width - margin.left - margin.right) / 6);
                const h = 100 + Math.random() * 150;
                const y = height - margin.bottom - h;
                return (
                  <g key={i}>
                    <rect
                      x={x - 20}
                      y={y}
                      width={40}
                      height={h}
                      fill="url(#grad1d)"
                      stroke="#1f2937"
                      strokeWidth={2}
                    />
                    <text x={x} y={height - margin.bottom + 20} textAnchor="middle" fontSize="12" fill="#64748b">
                      x{i}
                    </text>
                    <text x={x} y={y - 10} textAnchor="middle" fontSize="11" fill="#3b82f6" fontWeight="bold">
                      p{i}
                    </text>
                  </g>
                );
              })}

              {/* Axis */}
              <line
                x1={margin.left}
                y1={height - margin.bottom}
                x2={width - margin.right}
                y2={height - margin.bottom}
                stroke="#374151"
                strokeWidth={2}
              />
              <text x={width / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                X
              </text>

              {/* Sum = 1 label */}
              <text x={width - 80} y={80} fontSize="18" fontWeight="bold" fill="#ef4444">
                危 = 1
              </text>
            </>
          ) : (
            <>
              <text x={width / 2} y={30} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#374151">
                涓€鍏冭繛缁殢鏈哄彉閲忥細鈭?f(x) dx = 1
              </text>

              {/* Continuous curve */}
              <path
                d={Array.from({ length: 100 }, (_, i) => {
                  const x = margin.left + (i / 99) * (width - margin.left - margin.right);
                  const t = i / 99;
                  const y = height - margin.bottom - 50 - 150 * Math.exp(-Math.pow((t - 0.5) * 3, 2));
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={3}
              />

              {/* Area under curve */}
              <path
                d={
                  `M ${margin.left} ${height - margin.bottom} ` +
                  Array.from({ length: 100 }, (_, i) => {
                    const x = margin.left + (i / 99) * (width - margin.left - margin.right);
                    const t = i / 99;
                    const y = height - margin.bottom - 50 - 150 * Math.exp(-Math.pow((t - 0.5) * 3, 2));
                    return `L ${x} ${y}`;
                  }).join(' ') +
                  ` L ${width - margin.right} ${height - margin.bottom} Z`
                }
                fill="url(#grad1d)"
                opacity={0.3}
              />

              {/* Axis */}
              <line
                x1={margin.left}
                y1={height - margin.bottom}
                x2={width - margin.right}
                y2={height - margin.bottom}
                stroke="#374151"
                strokeWidth={2}
              />
              <text x={width / 2} y={height - 10} textAnchor="middle" fontSize="14" fill="#374151">
                X
              </text>
              <text x={margin.left - 30} y={height / 2} textAnchor="middle" fontSize="14" fill="#374151"
                transform={`rotate(-90, ${margin.left - 30}, ${height / 2})`}>
                f(x)
              </text>

              {/* Area = 1 label */}
              <text x={width / 2} y={height - margin.bottom - 200} fontSize="16" fontWeight="bold" fill="#ef4444"
                textAnchor="middle">
                Area = 1
              </text>
            </>
          )}
        </svg>
      );
    } else if (dimension === '2d') {
      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
          <defs>
            <radialGradient id="grad2d">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
            </radialGradient>
          </defs>

          <text x={width / 2} y={30} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#374151">
            {varType === 'discrete' ? '浜屽厓绂绘暎锛毼Ｎ?p(x鈧?x鈧? = 1' : 
             varType === 'continuous' ? '浜屽厓杩炵画锛氣埆鈭?f(x鈧?x鈧? dx鈧乨x鈧?= 1' :
             '娣峰悎锛毼ｂ埆 鎴?鈭?}
          </text>

          {varType === 'discrete' ? (
            <>
              {/* Discrete grid */}
              {Array.from({ length: 5 }, (_, i) =>
                Array.from({ length: 5 }, (_, j) => {
                  const x = margin.left + 30 + i * 90;
                  const y = margin.top + 30 + j * 60;
                  const size = 10 + Math.random() * 15;
                  return (
                    <circle
                      key={`${i}-${j}`}
                      cx={x}
                      cy={y}
                      r={size}
                      fill="#3b82f6"
                      opacity={0.7}
                      stroke="#1f2937"
                      strokeWidth={1}
                    />
                  );
                })
              )}
            </>
          ) : varType === 'continuous' ? (
            <>
              {/* Continuous contours */}
              {[0.3, 0.5, 0.7, 0.9].map((level, idx) => (
                <ellipse
                  key={idx}
                  cx={width / 2}
                  cy={height / 2}
                  rx={150 * level}
                  ry={100 * level}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  opacity={0.6}
                />
              ))}
              <ellipse
                cx={width / 2}
                cy={height / 2}
                rx={150 * 0.9}
                ry={100 * 0.9}
                fill="url(#grad2d)"
              />
            </>
          ) : (
            <>
              {/* Mixed: discrete X1, continuous X2 */}
              {[1, 2, 3, 4].map((i) => {
                const x = margin.left + 50 + (i - 1) * 110;
                return (
                  <g key={i}>
                    <path
                      d={`M ${x} ${margin.top + 50} Q ${x + 20} ${height / 2} ${x} ${height - margin.bottom - 20}`}
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                    />
                    <text x={x} y={height - margin.bottom + 20} fontSize="11" fill="#64748b" textAnchor="middle">
                      x鈧?{i}
                    </text>
                  </g>
                );
              })}
            </>
          )}

          {/* Axes */}
          <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom}
            stroke="#374151" strokeWidth={2} />
          <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom}
            stroke="#374151" strokeWidth={2} />
          <text x={width - 40} y={height - margin.bottom - 10} fontSize="14" fill="#374151">X鈧?/text>
          <text x={margin.left + 10} y={margin.top + 20} fontSize="14" fill="#374151">X鈧?/text>

          {/* Volume/Sum = 1 label */}
          <text x={width - 100} y={70} fontSize="16" fontWeight="bold" fill="#ef4444">
            {varType === 'discrete' ? '危危 = 1' : varType === 'continuous' ? 'Volume = 1' : 'Mixed = 1'}
          </text>
        </svg>
      );
    } else {
      // 3D
      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
          <defs>
            <linearGradient id="grad3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          <text x={width / 2} y={30} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#374151">
            涓夊厓闅忔満鍙橀噺锛氬垎灞傚垏鐗?
          </text>

          {/* 3D layers visualization */}
          {[0, 1, 2].map((layer) => {
            const offsetY = 80 + layer * 70;
            const scale = 1 - layer * 0.15;
            const cx = width / 2;
            const cy = offsetY + 50;
            const colors = ['#ef4444', '#3b82f6', '#10b981'];
            const labels = ['C鈧?, 'C鈧?, 'C鈧?];

            return (
              <g key={layer}>
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={120 * scale}
                  ry={60 * scale}
                  fill={colors[layer]}
                  opacity={0.4}
                  stroke="#1f2937"
                  strokeWidth={2}
                />
                <text x={cx + 140} y={cy + 5} fontSize="14" fontWeight="bold" fill={colors[layer]}>
                  Y = {labels[layer]}
                </text>
                <text x={cx + 140} y={cy + 20} fontSize="11" fill="#64748b">
                  p(Y) = 1/3
                </text>
              </g>
            );
          })}

          {/* Axis indicators */}
          <text x={width / 2 - 100} y={height - 30} fontSize="14" fill="#374151">X鈧?/text>
          <text x={width / 2 + 100} y={height - 30} fontSize="14" fill="#374151">X鈧?/text>
          <text x={50} y={150} fontSize="14" fill="#374151">Y (discrete)</text>

          {/* Sum label */}
          <text x={width - 120} y={80} fontSize="16" fontWeight="bold" fill="#ef4444">
            危 p(Y) = 1
          </text>
        </svg>
      );
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃幉 鍐嶈皥濡備綍鍒嗗壊 "1"</h3>
        <p className="text-sm text-slate-500">姒傜巼绌洪棿鐨勫垏鐗囥€佸垏鍧椼€佸垏涓濄€佸垏鏉?/p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 宸︿晶鎺у埗 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">缁村害閫夋嫨</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={dimension === '1d'}
                  onChange={() => setDimension('1d')}
                  className="w-4 h-4 accent-blue-500"
                />
                <span className="text-sm">涓€鍏冿紙1D锛?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={dimension === '2d'}
                  onChange={() => setDimension('2d')}
                  className="w-4 h-4 accent-purple-500"
                />
                <span className="text-sm">浜屽厓锛?D锛?/span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={dimension === '3d'}
                  onChange={() => setDimension('3d')}
                  className="w-4 h-4 accent-pink-500"
                />
                <span className="text-sm">涓夊厓锛?D锛?/span>
              </label>
            </div>
          </div>

          {dimension !== '3d' && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-bold text-slate-700 mb-3">鍙橀噺绫诲瀷</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={varType === 'discrete'}
                    onChange={() => setVarType('discrete')}
                    className="w-4 h-4 accent-blue-500"
                  />
                  <span className="text-sm">绂绘暎</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={varType === 'continuous'}
                    onChange={() => setVarType('continuous')}
                    className="w-4 h-4 accent-green-500"
                  />
                  <span className="text-sm">杩炵画</span>
                </label>
                {dimension === '2d' && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={varType === 'mixed'}
                      onChange={() => setVarType('mixed')}
                      className="w-4 h-4 accent-purple-500"
                    />
                    <span className="text-sm">娣峰悎</span>
                  </label>
                )}
              </div>
            </div>
          )}

          {/* 鍏紡鍗＄墖 */}
          <div className="bg-indigo-100 rounded-lg p-4">
            <div className="text-sm font-medium text-indigo-800 mb-2">鏍稿績鍘熷垯</div>
            <div className="text-xs text-indigo-700">
              {dimension === '1d' && varType === 'discrete' && '绂绘暎锛毼?p(x) = 1'}
              {dimension === '1d' && varType === 'continuous' && '杩炵画锛氣埆 f(x) dx = 1'}
              {dimension === '2d' && varType === 'discrete' && '绂绘暎锛毼Ｎ?p(x鈧?x鈧? = 1'}
              {dimension === '2d' && varType === 'continuous' && '杩炵画锛氣埆鈭?f(x鈧?x鈧? dx鈧乨x鈧?= 1'}
              {dimension === '2d' && varType === 'mixed' && '娣峰悎锛毼ｂ埆 鎴?鈭?= 1'}
              {dimension === '3d' && '鍒嗗眰锛毼?p(Y=C岬? = 1'}
            </div>
          </div>
        </div>

        {/* 鍙充晶鍙鍖?*/}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            {renderVisualization()}
          </div>

          {/* 璇存槑鍗＄墖 */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-700 mb-1">鍒囩墖/鍒囧潡</div>
              <div className="text-xs text-blue-600">
                鏍锋湰绌洪棿姒傜巼鍊间负 1锛岃鍒嗗壊鎴愯嫢骞查儴鍒?
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm font-medium text-purple-700 mb-1">姹傚拰/绉垎</div>
              <div className="text-xs text-purple-600">
                绂绘暎鐢?危锛岃繛缁敤 鈭紝缁撴灉閮芥槸 1
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 搴曢儴璇存槑 */}
      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鏍稿績鎬濇兂锛?/strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>涓€鍏?/strong>锛氬湪涓€涓淮搴︿笂鍒囧壊姒傜巼鍊?1</li>
          <li><strong>浜屽厓</strong>锛氬湪涓や釜缁村害涓婂垏鍓诧紝鍙互"鎶樺彔"鏌愪釜缁村害寰楀埌杈圭紭鍒嗗竷</li>
          <li><strong>涓夊厓鍙婁互涓?/strong>锛氬彲浠ュ垎灞傘€佸垏鐗囷紝閫愭闄嶇淮</li>
          <li><strong>娣峰悎褰㈠紡</strong>锛氱鏁ｅ拰杩炵画鍙橀噺鍙互娣峰悎锛屽楦㈠熬鑺辨暟鎹紙杩炵画鐗瑰緛+绂绘暎鏍囩锛?/li>
        </ul>
      </div>
    </div>
  );
}
