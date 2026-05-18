'use client';

export default function OuterProductExpansionDemo() {
  const width = 500;
  const height = 200;
  const cellSize = 24;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={250} y={18} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="600">
          外积展开：AB = Σₖ (A的第k列) ⊗ (B的第k行)
        </text>

        {/* Matrix A columns */}
        <g transform="translate(20, 35)">
          <text x={20} y={0} fontSize="10" fill="#6b7280">A的列</text>
          {/* Column 1 */}
          <g transform="translate(0, 10)">
            <rect x={0} y={0} width={cellSize - 2} height={cellSize * 3 - 2} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
            <text x={cellSize / 2} y={cellSize * 1.5} fontSize="9" fill="#b45309" textAnchor="middle" fontWeight="600">a₁</text>
          </g>
          {/* Column 2 */}
          <g transform="translate(28, 10)">
            <rect x={0} y={0} width={cellSize - 2} height={cellSize * 3 - 2} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
            <text x={cellSize / 2} y={cellSize * 1.5} fontSize="9" fill="#1d4ed8" textAnchor="middle" fontWeight="600">a₂</text>
          </g>
        </g>

        {/* @ symbol */}
        <text x={85} y={80} fontSize="14" fill="#6b7280">@</text>

        {/* Matrix B rows */}
        <g transform="translate(100, 35)">
          <text x={30} y={0} fontSize="10" fill="#6b7280">B的行</text>
          {/* Row 1 */}
          <g transform="translate(0, 10)">
            <rect x={0} y={0} width={cellSize * 3 - 2} height={cellSize - 2} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
            <text x={cellSize * 1.5} y={cellSize / 2 + 2} fontSize="9" fill="#b45309" textAnchor="middle" fontWeight="600">b₁ᵀ</text>
          </g>
          {/* Row 2 */}
          <g transform="translate(0, 28)">
            <rect x={0} y={0} width={cellSize * 3 - 2} height={cellSize - 2} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
            <text x={cellSize * 1.5} y={cellSize / 2 + 2} fontSize="9" fill="#1d4ed8" textAnchor="middle" fontWeight="600">b₂ᵀ</text>
          </g>
        </g>

        {/* Equals */}
        <text x={185} y={80} fontSize="14" fill="#6b7280">=</text>

        {/* Outer product 1 */}
        <g transform="translate(200, 40)">
          <rect x={0} y={0} width={cellSize - 2} height={cellSize * 3 - 2} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
          <text x={cellSize / 2} y={cellSize * 1.5} fontSize="8" fill="#b45309" textAnchor="middle">a₁</text>
          <text x={30} y={cellSize * 1.5} fontSize="10" fill="#6b7280">⊗</text>
          <rect x={40} y={cellSize} width={cellSize * 3 - 2} height={cellSize - 2} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
          <text x={40 + cellSize * 1.5} y={cellSize * 1.5 + 2} fontSize="8" fill="#b45309" textAnchor="middle">b₁ᵀ</text>
        </g>

        {/* Plus */}
        <text x={330} y={80} fontSize="14" fill="#6b7280">+</text>

        {/* Outer product 2 */}
        <g transform="translate(345, 40)">
          <rect x={0} y={0} width={cellSize - 2} height={cellSize * 3 - 2} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
          <text x={cellSize / 2} y={cellSize * 1.5} fontSize="8" fill="#1d4ed8" textAnchor="middle">a₂</text>
          <text x={30} y={cellSize * 1.5} fontSize="10" fill="#6b7280">⊗</text>
          <rect x={40} y={cellSize} width={cellSize * 3 - 2} height={cellSize - 2} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
          <text x={40 + cellSize * 1.5} y={cellSize * 1.5 + 2} fontSize="8" fill="#1d4ed8" textAnchor="middle">b₂ᵀ</text>
        </g>

        {/* Result explanation */}
        <g transform="translate(20, 140)">
          <text x={0} y={0} fontSize="11" fill="#374151" fontWeight="500">结果：</text>
          
          {/* Rank-1 matrices */}
          <g transform="translate(50, -15)">
            <rect x={0} y={0} width={50} height={40} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="3" />
            <text x={25} y={25} fontSize="9" fill="#b45309" textAnchor="middle">秩1矩阵</text>
          </g>
          
          <text x={110} y={10} fontSize="14" fill="#6b7280">+</text>
          
          <g transform="translate(130, -15)">
            <rect x={0} y={0} width={50} height={40} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="3" />
            <text x={25} y={25} fontSize="9" fill="#1d4ed8" textAnchor="middle">秩1矩阵</text>
          </g>
          
          <text x={190} y={10} fontSize="14" fill="#6b7280">=</text>
          
          <g transform="translate(210, -15)">
            <rect x={0} y={0} width={50} height={40} fill="#dcfce7" stroke="#22c55e" strokeWidth="2" rx="3" />
            <text x={25} y={25} fontSize="9" fill="#15803d" textAnchor="middle">AB</text>
          </g>
        </g>

        <text x={20} y={185} fontSize="10" fill="#6b7280">
          每个外积 aₖ ⊗ bₖᵀ 都是秩1矩阵，AB 是这些秩1矩阵的和
        </text>
      </svg>
    </div>
  );
}
