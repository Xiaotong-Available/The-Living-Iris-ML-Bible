'use client';

export default function OuterProductDemo() {
  const x = [1, 2, 3];
  const y = [4, 5, 6];
  const result = x.map(xi => y.map(yi => xi * yi));
  
  const cellSize = 40;
  const width = 420;
  const height = 180;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Vector x (column) */}
        <text x={20} y={15} fontSize="12" fill="#374151" fontWeight="500">x</text>
        <g transform="translate(10, 25)">
          <path d="M 5 0 L -5 0 L -5 124 L 5 124" fill="none" stroke="#374151" strokeWidth="2" />
          {x.map((val, i) => (
            <g key={`x-${i}`}>
              <rect x={0} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="3" />
              <text x={cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="14" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          ))}
          <path d={`M ${cellSize - 5} 0 L ${cellSize + 5} 0 L ${cellSize + 5} 124 L ${cellSize - 5} 124`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* @ symbol */}
        <text x={70} y={85} fontSize="16" fill="#6b7280" textAnchor="middle">@</text>

        {/* Vector yᵀ (row) */}
        <text x={100} y={15} fontSize="12" fill="#374151" fontWeight="500">yᵀ</text>
        <g transform="translate(85, 25)">
          <path d="M 5 0 L -5 0 L -5 40 L 5 40" fill="none" stroke="#374151" strokeWidth="2" />
          {y.map((val, i) => (
            <g key={`y-${i}`}>
              <rect x={i * cellSize} y={0} width={cellSize - 4} height={cellSize - 4} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="3" />
              <text x={i * cellSize + cellSize / 2 - 2} y={cellSize / 2 + 2} fontSize="14" fill="#1d4ed8" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          ))}
          <path d={`M ${3 * cellSize - 5} 0 L ${3 * cellSize + 5} 0 L ${3 * cellSize + 5} 40 L ${3 * cellSize - 5} 40`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Equals */}
        <text x={225} y={85} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>

        {/* Result matrix */}
        <text x={320} y={15} fontSize="12" fill="#374151" fontWeight="500">x @ yᵀ (3×3)</text>
        <g transform="translate(245, 25)">
          <path d="M 5 0 L -5 0 L -5 124 L 5 124" fill="none" stroke="#374151" strokeWidth="2" />
          {result.map((row, i) => 
            row.map((val, j) => (
              <g key={`r-${i}-${j}`}>
                <rect x={j * cellSize} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#dcfce7" stroke="#22c55e" strokeWidth="1" rx="3" />
                <text x={j * cellSize + cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="13" fill="#15803d" textAnchor="middle" fontWeight="500">{val}</text>
              </g>
            ))
          )}
          <path d={`M ${3 * cellSize - 5} 0 L ${3 * cellSize + 5} 0 L ${3 * cellSize + 5} 124 L ${3 * cellSize - 5} 124`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Note */}
        <text x={320} y={170} fontSize="11" fill="#6b7280" textAnchor="middle">
          外积结果的秩 = 1（每行成比例）
        </text>
      </svg>
    </div>
  );
}
