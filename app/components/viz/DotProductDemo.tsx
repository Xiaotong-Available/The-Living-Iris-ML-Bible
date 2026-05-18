'use client';

export default function DotProductDemo() {
  const x = [1, 2, 3];
  const y = [4, 5, 6];
  const products = x.map((xi, i) => xi * y[i]);
  const sum = products.reduce((a, b) => a + b, 0);
  
  const cellSize = 42;
  const width = 520;
  const height = 180;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Vector x */}
        <text x={20} y={20} fontSize="13" fill="#374151" fontWeight="500">xᵀ</text>
        <g transform="translate(40, 30)">
          <path d="M 5 0 L -5 0 L -5 42 L 5 42" fill="none" stroke="#374151" strokeWidth="2" />
          {x.map((val, i) => (
            <g key={`x-${i}`}>
              <rect x={i * cellSize} y={0} width={cellSize - 4} height={cellSize - 4} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="3" />
              <text x={i * cellSize + cellSize / 2 - 2} y={cellSize / 2 + 2} fontSize="14" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          ))}
          <path d={`M ${3 * cellSize - 5} 0 L ${3 * cellSize + 5} 0 L ${3 * cellSize + 5} 42 L ${3 * cellSize - 5} 42`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Dot symbol */}
        <text x={175} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">·</text>

        {/* Vector y */}
        <text x={195} y={20} fontSize="13" fill="#374151" fontWeight="500">y</text>
        <g transform="translate(185, 30)">
          <path d="M 5 0 L -5 0 L -5 130 L 5 130" fill="none" stroke="#374151" strokeWidth="2" />
          {y.map((val, i) => (
            <g key={`y-${i}`}>
              <rect x={0} y={i * cellSize} width={cellSize - 4} height={cellSize - 4} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="3" />
              <text x={cellSize / 2 - 2} y={i * cellSize + cellSize / 2 + 2} fontSize="14" fill="#1d4ed8" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          ))}
          <path d={`M ${cellSize - 5} 0 L ${cellSize + 5} 0 L ${cellSize + 5} 130 L ${cellSize - 5} 130`} fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Equals */}
        <text x={260} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>

        {/* Calculation */}
        <g transform="translate(280, 30)">
          {products.map((val, i) => (
            <g key={`prod-${i}`}>
              <rect x={0} y={i * cellSize} width={70} height={cellSize - 4} fill="#dcfce7" stroke="#22c55e" strokeWidth="1" rx="3" />
              <text x={35} y={i * cellSize + cellSize / 2 + 2} fontSize="12" fill="#15803d" textAnchor="middle" fontWeight="500">
                {x[i]}×{y[i]}={val}
              </text>
            </g>
          ))}
        </g>

        {/* Sum arrow and result */}
        <text x={370} y={90} fontSize="16" fill="#6b7280">→</text>
        <g transform="translate(390, 55)">
          <rect x={0} y={0} width={60} height={50} fill="#fce7f3" stroke="#ec4899" strokeWidth="2" rx="5" />
          <text x={30} y={20} fontSize="11" fill="#9d174d" textAnchor="middle">求和</text>
          <text x={30} y={40} fontSize="18" fill="#be185d" textAnchor="middle" fontWeight="700">{sum}</text>
        </g>

        {/* Formula */}
        <text x={260} y={170} fontSize="11" fill="#6b7280" textAnchor="middle">
          xᵀy = 1×4 + 2×5 + 3×6 = 32
        </text>
      </svg>
    </div>
  );
}
