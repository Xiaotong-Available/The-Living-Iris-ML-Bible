'use client';

export default function MatrixStatsDemo() {
  const x = [2, 4, 6, 8];
  const ones = [1, 1, 1, 1];
  const n = x.length;
  const sum = x.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const sqSum = x.reduce((a, b) => a + b * b, 0);
  
  const cellSize = 36;
  const width = 520;
  const height = 280;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Title */}
        <text x={260} y={20} fontSize="13" fill="#374151" textAnchor="middle" fontWeight="600">
          矩阵语言表达统计量
        </text>

        {/* Section 1: Sum = 1ᵀx */}
        <g transform="translate(20, 40)">
          <text x={0} y={15} fontSize="12" fill="#6b7280" fontWeight="500">求和 1ᵀx：</text>
          
          {/* 1ᵀ vector */}
          <g transform="translate(70, 5)">
            <path d="M 5 0 L -5 0 L -5 38 L 5 38" fill="none" stroke="#374151" strokeWidth="1.5" />
            {ones.map((val, i) => (
              <rect key={`one-${i}`} x={i * cellSize} y={0} width={cellSize - 3} height={cellSize - 3}
                fill="#e0e7ff" stroke="#6366f1" strokeWidth="1" rx="2" />
            ))}
            {ones.map((_, i) => (
              <text key={`one-t-${i}`} x={i * cellSize + cellSize / 2 - 1} y={cellSize / 2 + 2}
                fontSize="12" fill="#4338ca" textAnchor="middle" fontWeight="600">1</text>
            ))}
            <path d={`M ${4 * cellSize - 5} 0 L ${4 * cellSize + 5} 0 L ${4 * cellSize + 5} 38 L ${4 * cellSize - 5} 38`} 
              fill="none" stroke="#374151" strokeWidth="1.5" />
          </g>

          <text x={225} y={25} fontSize="14" fill="#6b7280">·</text>

          {/* x vector */}
          <g transform="translate(240, 5)">
            <path d="M 5 0 L -5 0 L -5 38 L 5 38" fill="none" stroke="#374151" strokeWidth="1.5" />
            {x.map((val, i) => (
              <rect key={`x-${i}`} x={i * cellSize} y={0} width={cellSize - 3} height={cellSize - 3}
                fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
            ))}
            {x.map((val, i) => (
              <text key={`x-t-${i}`} x={i * cellSize + cellSize / 2 - 1} y={cellSize / 2 + 2}
                fontSize="12" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            ))}
            <path d={`M ${4 * cellSize - 5} 0 L ${4 * cellSize + 5} 0 L ${4 * cellSize + 5} 38 L ${4 * cellSize - 5} 38`} 
              fill="none" stroke="#374151" strokeWidth="1.5" />
          </g>

          <text x={395} y={25} fontSize="14" fill="#6b7280">=</text>

          {/* Result */}
          <rect x={410} y={5} width={50} height={33} fill="#dcfce7" stroke="#22c55e" strokeWidth="2" rx="4" />
          <text x={435} y={28} fontSize="14" fill="#15803d" textAnchor="middle" fontWeight="700">{sum}</text>
        </g>

        {/* Section 2: Mean */}
        <g transform="translate(20, 110)">
          <text x={0} y={15} fontSize="12" fill="#6b7280" fontWeight="500">平均 (1ᵀx)/n：</text>
          <text x={100} y={15} fontSize="12" fill="#4b5563">{sum} / {n} =</text>
          <rect x={170} y={-2} width={50} height={30} fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
          <text x={195} y={18} fontSize="14" fill="#1d4ed8" textAnchor="middle" fontWeight="700">{mean}</text>
        </g>

        {/* Section 3: Sum of squares = xᵀx */}
        <g transform="translate(20, 150)">
          <text x={0} y={15} fontSize="12" fill="#6b7280" fontWeight="500">平方和 xᵀx：</text>
          
          {/* xᵀ vector */}
          <g transform="translate(90, 5)">
            <path d="M 5 0 L -5 0 L -5 38 L 5 38" fill="none" stroke="#374151" strokeWidth="1.5" />
            {x.map((val, i) => (
              <rect key={`xt-${i}`} x={i * cellSize} y={0} width={cellSize - 3} height={cellSize - 3}
                fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
            ))}
            {x.map((val, i) => (
              <text key={`xt-t-${i}`} x={i * cellSize + cellSize / 2 - 1} y={cellSize / 2 + 2}
                fontSize="12" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            ))}
            <path d={`M ${4 * cellSize - 5} 0 L ${4 * cellSize + 5} 0 L ${4 * cellSize + 5} 38 L ${4 * cellSize - 5} 38`} 
              fill="none" stroke="#374151" strokeWidth="1.5" />
          </g>

          <text x={245} y={25} fontSize="14" fill="#6b7280">·</text>

          {/* x column */}
          <g transform="translate(260, -25)">
            <path d="M 5 0 L -5 0 L -5 148 L 5 148" fill="none" stroke="#374151" strokeWidth="1.5" />
            {x.map((val, i) => (
              <rect key={`xc-${i}`} x={0} y={i * cellSize} width={cellSize - 3} height={cellSize - 3}
                fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" rx="2" />
            ))}
            {x.map((val, i) => (
              <text key={`xc-t-${i}`} x={cellSize / 2 - 1} y={i * cellSize + cellSize / 2 + 2}
                fontSize="12" fill="#b45309" textAnchor="middle" fontWeight="600">{val}</text>
            ))}
            <path d={`M ${cellSize - 5} 0 L ${cellSize + 5} 0 L ${cellSize + 5} 148 L ${cellSize - 5} 148`} 
              fill="none" stroke="#374151" strokeWidth="1.5" />
          </g>

          <text x={315} y={45} fontSize="14" fill="#6b7280">=</text>

          {/* Calculation */}
          <g transform="translate(330, 0)">
            <text x={0} y={15} fontSize="11" fill="#4b5563">2² + 4² + 6² + 8²</text>
            <text x={0} y={35} fontSize="11" fill="#4b5563">= 4 + 16 + 36 + 64</text>
            <rect x={0} y={45} width={50} height={30} fill="#fce7f3" stroke="#ec4899" strokeWidth="2" rx="4" />
            <text x={25} y={65} fontSize="14" fill="#be185d" textAnchor="middle" fontWeight="700">{sqSum}</text>
          </g>
        </g>

        {/* Formula summary */}
        <g transform="translate(20, 250)">
          <text x={0} y={15} fontSize="11" fill="#6b7280">
            ‖x‖₂² = xᵀx = {sqSum}（向量的欧几里得范数平方）
          </text>
        </g>
      </svg>
    </div>
  );
}
