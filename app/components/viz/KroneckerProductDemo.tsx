'use client';

export default function KroneckerProductDemo() {
  const A = [[1, 2], [3, 4]];
  const B = [[5, 6], [7, 8]];
  const cellSize = 26;
  const width = 520;
  const height = 200;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={260} y={18} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="600">
          克罗内克积：A ⊗ B（每个 aᵢⱼ 替换为 aᵢⱼ·B）
        </text>

        {/* Matrix A (2x2) */}
        <g transform="translate(20, 40)">
          <text x={cellSize} y={-5} fontSize="10" fill="#6b7280">A</text>
          <path d="M 5 0 L -5 0 L -5 54 L 5 54" fill="none" stroke="#374151" strokeWidth="1.5" />
          {A.map((row, i) => row.map((val, j) => (
            <g key={`a-${i}-${j}`}>
              <rect x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
              <text x={j * cellSize + cellSize / 2 - 1} y={i * cellSize + cellSize / 2 + 3}
                fontSize="11" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          )))}
          <path d={`M ${2 * cellSize - 5} 0 L ${2 * cellSize + 5} 0 L ${2 * cellSize + 5} 54 L ${2 * cellSize - 5} 54`} 
            fill="none" stroke="#374151" strokeWidth="1.5" />
        </g>

        {/* ⊗ symbol */}
        <text x={85} y={72} fontSize="14" fill="#6b7280">⊗</text>

        {/* Matrix B (2x2) */}
        <g transform="translate(100, 40)">
          <text x={cellSize} y={-5} fontSize="10" fill="#6b7280">B</text>
          <path d="M 5 0 L -5 0 L -5 54 L 5 54" fill="none" stroke="#374151" strokeWidth="1.5" />
          {B.map((row, i) => row.map((val, j) => (
            <g key={`b-${i}-${j}`}>
              <rect x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
              <text x={j * cellSize + cellSize / 2 - 1} y={i * cellSize + cellSize / 2 + 3}
                fontSize="11" fill="#1d4ed8" textAnchor="middle" fontWeight="600">{val}</text>
            </g>
          )))}
          <path d={`M ${2 * cellSize - 5} 0 L ${2 * cellSize + 5} 0 L ${2 * cellSize + 5} 54 L ${2 * cellSize - 5} 54`} 
            fill="none" stroke="#374151" strokeWidth="1.5" />
        </g>

        {/* Equals */}
        <text x={170} y={72} fontSize="14" fill="#6b7280">=</text>

        {/* Result matrix (4x4) */}
        <g transform="translate(190, 30)">
          <text x={52} y={-5} fontSize="10" fill="#6b7280">A ⊗ B (4×4)</text>
          <path d="M 5 0 L -5 0 L -5 108 L 5 108" fill="none" stroke="#374151" strokeWidth="1.5" />
          
          {/* Block 1·B (top-left) */}
          {B.map((row, i) => row.map((val, j) => (
            <g key={`r1-${i}-${j}`}>
              <rect x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
              <text x={j * cellSize + cellSize / 2 - 1} y={i * cellSize + cellSize / 2 + 3}
                fontSize="9" fill="#b45309" textAnchor="middle" fontWeight="500">{1 * val}</text>
            </g>
          )))}

          {/* Block 2·B (top-right) */}
          {B.map((row, i) => row.map((val, j) => (
            <g key={`r2-${i}-${j}`}>
              <rect x={(j + 2) * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#dcfce7" stroke="#22c55e" strokeWidth="1" rx="2" />
              <text x={(j + 2) * cellSize + cellSize / 2 - 1} y={i * cellSize + cellSize / 2 + 3}
                fontSize="9" fill="#15803d" textAnchor="middle" fontWeight="500">{2 * val}</text>
            </g>
          )))}

          {/* Block 3·B (bottom-left) */}
          {B.map((row, i) => row.map((val, j) => (
            <g key={`r3-${i}-${j}`}>
              <rect x={j * cellSize} y={(i + 2) * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#fce7f3" stroke="#ec4899" strokeWidth="1" rx="2" />
              <text x={j * cellSize + cellSize / 2 - 1} y={(i + 2) * cellSize + cellSize / 2 + 3}
                fontSize="9" fill="#be185d" textAnchor="middle" fontWeight="500">{3 * val}</text>
            </g>
          )))}

          {/* Block 4·B (bottom-right) */}
          {B.map((row, i) => row.map((val, j) => (
            <g key={`r4-${i}-${j}`}>
              <rect x={(j + 2) * cellSize} y={(i + 2) * cellSize} width={cellSize - 2} height={cellSize - 2}
                fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" rx="2" />
              <text x={(j + 2) * cellSize + cellSize / 2 - 1} y={(i + 2) * cellSize + cellSize / 2 + 3}
                fontSize="9" fill="#4338ca" textAnchor="middle" fontWeight="500">{4 * val}</text>
            </g>
          )))}

          <path d={`M ${4 * cellSize - 5} 0 L ${4 * cellSize + 5} 0 L ${4 * cellSize + 5} 108 L ${4 * cellSize - 5} 108`} 
            fill="none" stroke="#374151" strokeWidth="1.5" />
        </g>

        {/* Block labels */}
        <g transform="translate(310, 40)">
          <rect x={0} y={0} width={45} height={20} fill="#fef3c7" stroke="#f59e0b" rx="3" />
          <text x={22} y={14} fontSize="9" fill="#b45309" textAnchor="middle">1·B</text>
          
          <rect x={50} y={0} width={45} height={20} fill="#dcfce7" stroke="#22c55e" rx="3" />
          <text x={72} y={14} fontSize="9" fill="#15803d" textAnchor="middle">2·B</text>
          
          <rect x={0} y={25} width={45} height={20} fill="#fce7f3" stroke="#ec4899" rx="3" />
          <text x={22} y={39} fontSize="9" fill="#be185d" textAnchor="middle">3·B</text>
          
          <rect x={50} y={25} width={45} height={20} fill="#e0e7ff" stroke="#6366f1" rx="3" />
          <text x={72} y={39} fontSize="9" fill="#4338ca" textAnchor="middle">4·B</text>
        </g>

        {/* Formula */}
        <text x={260} y={175} fontSize="10" fill="#6b7280" textAnchor="middle">
          A(2×2) ⊗ B(2×2) = (2·2) × (2·2) = 4×4 矩阵
        </text>
        <text x={260} y={192} fontSize="10" fill="#6b7280" textAnchor="middle">
          一般：A(m×n) ⊗ B(p×q) = (mp) × (nq) 矩阵
        </text>
      </svg>
    </div>
  );
}
