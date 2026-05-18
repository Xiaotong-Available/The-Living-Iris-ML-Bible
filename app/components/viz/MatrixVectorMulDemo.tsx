'use client';

export default function MatrixVectorMulDemo() {
  const A = [[1, 2], [3, 4], [5, 6]];
  const x = [2, 3];
  const y = A.map(row => row[0] * x[0] + row[1] * x[1]);
  
  const cellSize = 40;
  const width = 480;
  const height = 160;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Matrix A */}
        <text x={60} y={15} fontSize="12" fill="#374151" fontWeight="500">A (3×2)</text>
        <g transform="translate(20, 25)">
          <path d="M 5 0 L -5 0 L -5 124 L 5 124" fill="none" stroke="#374151" strokeWidth="2" />
          {A.map((row, i) => 
            row.map((val, j) => (
              <g key={`a-${i}-${j}`}>
                <rect x={j * cellSize} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="3" />
                <text x={j * cellSize + cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="14" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
              </g>
            ))
          )}
          <path d={`M ${2 * cellSize - 5} 0 L ${2 * cellSize + 5} 0 L ${2 * cellSize + 5} 124 L ${2 * cellSize - 5} 124`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* @ symbol */}
        <text x={120} y={85} fontSize="16" fill="#6b7280" textAnchor="middle">@</text>

        {/* Vector x */}
        <text x={155} y={15} fontSize="12" fill="#374151" fontWeight="500">x (2×1)</text>
        <g transform="translate(140, 25)">
          <path d="M 5 0 L -5 0 L -5 84 L 5 84" fill="none" stroke="#374151" strokeWidth="2" />
          {x.map((val, i) => (
            <g key={`x-${i}`}>
              <rect x={0} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="3" />
              <text x={cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="14" fill="#1d4ed8" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          ))}
          <path d={`M ${cellSize - 5} 0 L ${cellSize + 5} 0 L ${cellSize + 5} 84 L ${cellSize - 5} 84`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Equals */}
        <text x={205} y={85} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>

        {/* Calculation steps */}
        <g transform="translate(220, 25)">
          {A.map((row, i) => (
            <g key={`calc-${i}`}>
              <rect x={0} y={i * cellSize} width={100} height={cellSize - 4} fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" rx="3" />
              <text x={50} y={i * cellSize + cellSize / 2 + 2} fontSize="11" fill="#4b5563" textAnchor="middle">
                {row[0]}×{x[0]}+{row[1]}×{x[1]}
              </text>
            </g>
          ))}
        </g>

        {/* Arrow */}
        <text x={335} y={85} fontSize="16" fill="#6b7280">→</text>

        {/* Result y */}
        <text x={395} y={15} fontSize="12" fill="#374151" fontWeight="500">y (3×1)</text>
        <g transform="translate(380, 25)">
          <path d="M 5 0 L -5 0 L -5 124 L 5 124" fill="none" stroke="#374151" strokeWidth="2" />
          {y.map((val, i) => (
            <g key={`y-${i}`}>
              <rect x={0} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#dcfce7" stroke="#22c55e" strokeWidth="2" rx="3" />
              <text x={cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="14" fill="#15803d" textAnchor="middle" fontWeight="700">{val}</text>
            </g>
          ))}
          <path d={`M ${cellSize - 5} 0 L ${cellSize + 5} 0 L ${cellSize + 5} 124 L ${cellSize - 5} 124`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
