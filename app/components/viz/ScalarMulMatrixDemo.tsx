'use client';

export default function ScalarMulMatrixDemo() {
  const cellSize = 38;
  const gap = 40;
  
  const k = 2;
  const A = [[1, 2], [3, 4]];
  const kA = A.map(row => row.map(val => k * val));

  const renderMatrix = (matrix: number[][], x: number, label: string, color: string) => (
    <g>
      <text x={x + cellSize} y={12} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">{label}</text>
      <path d={`M ${x + 5} 20 L ${x - 5} 20 L ${x - 5} ${20 + 2 * cellSize} L ${x + 5} ${20 + 2 * cellSize}`} 
        fill="none" stroke="#374151" strokeWidth="2" />
      {matrix.map((row, i) => 
        row.map((val, j) => (
          <g key={`${i}-${j}`}>
            <rect x={x + j * cellSize} y={20 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
              fill={color} stroke="#94a3b8" strokeWidth="1" rx="3" />
            <text x={x + j * cellSize + cellSize / 2 - 2} y={20 + i * cellSize + cellSize / 2 + 4}
              fontSize="13" fill="#374151" textAnchor="middle" fontWeight="500">{val}</text>
          </g>
        ))
      )}
      <path d={`M ${x + 2 * cellSize - 5} 20 L ${x + 2 * cellSize + 5} 20 L ${x + 2 * cellSize + 5} ${20 + 2 * cellSize} L ${x + 2 * cellSize - 5} ${20 + 2 * cellSize}`} 
        fill="none" stroke="#374151" strokeWidth="2" />
    </g>
  );

  return (
    <div className="flex justify-center my-4">
      <svg width={340} height={100} viewBox="0 0 340 100">
        {/* Scalar k */}
        <text x={20} y={55} fontSize="16" fill="#b45309" textAnchor="middle" fontWeight="600">{k}</text>
        <text x={38} y={55} fontSize="16" fill="#6b7280" textAnchor="middle">×</text>
        
        {renderMatrix(A, 55, 'A', '#fef3c7')}
        
        <text x={55 + 2 * cellSize + gap / 2} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>
        
        {renderMatrix(kA, 55 + 2 * cellSize + gap, '2A', '#fce7f3')}
      </svg>
    </div>
  );
}
