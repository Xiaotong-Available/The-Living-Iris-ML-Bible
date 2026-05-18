'use client';

export default function BlockDiagonalDemo() {
  const cellSize = 28;
  const width = 450;
  const height = 160;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={225} y={18} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="600">
          块对角矩阵：只有对角块非零
        </text>

        {/* Block diagonal matrix */}
        <g transform="translate(30, 30)">
          {/* Outer brackets */}
          <path d="M 5 0 L -5 0 L -5 120 L 5 120" fill="none" stroke="#374151" strokeWidth="2" />
          
          {/* Block D1 (2x2) */}
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`d1-${i}-${j}`} x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize} y={cellSize + 5} fontSize="10" fill="#b45309" textAnchor="middle" fontWeight="600">D₁</text>

          {/* Zero block (2x2) top right */}
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`z1-${i}-${j}`} x={(j + 2) * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" rx="2" />
          )))}
          <text x={3 * cellSize} y={cellSize + 5} fontSize="10" fill="#9ca3af" textAnchor="middle">0</text>

          {/* Zero block (2x2) bottom left */}
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`z2-${i}-${j}`} x={j * cellSize} y={(i + 2) * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize} y={3 * cellSize + 5} fontSize="10" fill="#9ca3af" textAnchor="middle">0</text>

          {/* Block D2 (2x2) */}
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`d2-${i}-${j}`} x={(j + 2) * cellSize} y={(i + 2) * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
          )))}
          <text x={3 * cellSize} y={3 * cellSize + 5} fontSize="10" fill="#1d4ed8" textAnchor="middle" fontWeight="600">D₂</text>

          <path d={`M ${4 * cellSize - 5} 0 L ${4 * cellSize + 5} 0 L ${4 * cellSize + 5} 120 L ${4 * cellSize - 5} 120`} 
            fill="none" stroke="#374151" strokeWidth="2" />
        </g>

        {/* Properties */}
        <g transform="translate(180, 50)">
          <text x={0} y={0} fontSize="11" fill="#374151" fontWeight="500">性质：</text>
          <text x={0} y={20} fontSize="11" fill="#4b5563">• 逆矩阵：D⁻¹ = diag(D₁⁻¹, D₂⁻¹)</text>
          <text x={0} y={40} fontSize="11" fill="#4b5563">• 行列式：det(D) = det(D₁)·det(D₂)</text>
          <text x={0} y={60} fontSize="11" fill="#4b5563">• 各块可独立计算</text>
          <text x={0} y={80} fontSize="11" fill="#4b5563">• 适合并行处理</text>
        </g>
      </svg>
    </div>
  );
}
