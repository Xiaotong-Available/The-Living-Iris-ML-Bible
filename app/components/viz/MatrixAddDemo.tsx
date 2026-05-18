'use client';

export default function MatrixAddDemo() {
  const cellSize = 38;
  const gap = 30;
  
  const A = [[1, 2], [3, 4]];
  const B = [[5, 6], [7, 8]];
  const C = A.map((row, i) => row.map((val, j) => val + B[i][j]));

  const renderMatrix = (matrix: number[][], x: number, label: string, colors: string[][]) => (
    <g>
      <text x={x + cellSize} y={12} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">{label}</text>
      <path d={`M ${x + 5} 20 L ${x - 5} 20 L ${x - 5} ${20 + 2 * cellSize} L ${x + 5} ${20 + 2 * cellSize}`} 
        fill="none" stroke="#374151" strokeWidth="2" />
      {matrix.map((row, i) => 
        row.map((val, j) => (
          <g key={`${i}-${j}`}>
            <rect x={x + j * cellSize} y={20 + i * cellSize} width={cellSize - 4} height={cellSize - 4}
              fill={colors[i][j]} stroke="#94a3b8" strokeWidth="1" rx="3" />
            <text x={x + j * cellSize + cellSize / 2 - 2} y={20 + i * cellSize + cellSize / 2 + 4}
              fontSize="13" fill="#374151" textAnchor="middle" fontWeight="500">{val}</text>
          </g>
        ))
      )}
      <path d={`M ${x + 2 * cellSize - 5} 20 L ${x + 2 * cellSize + 5} 20 L ${x + 2 * cellSize + 5} ${20 + 2 * cellSize} L ${x + 2 * cellSize - 5} ${20 + 2 * cellSize}`} 
        fill="none" stroke="#374151" strokeWidth="2" />
    </g>
  );

  const colorsA = [['#fef3c7', '#fef3c7'], ['#fef3c7', '#fef3c7']];
  const colorsB = [['#dbeafe', '#dbeafe'], ['#dbeafe', '#dbeafe']];
  const colorsC = [['#dcfce7', '#dcfce7'], ['#dcfce7', '#dcfce7']];

  return (
    <div className="flex justify-center my-4">
      <svg width={480} height={100} viewBox="0 0 480 100">
        {renderMatrix(A, 10, 'A', colorsA)}
        <text x={10 + 2 * cellSize + gap / 2 + 5} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">+</text>
        {renderMatrix(B, 10 + 2 * cellSize + gap, 'B', colorsB)}
        <text x={10 + 4 * cellSize + gap * 1.5 + 5} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>
        {renderMatrix(C, 10 + 4 * cellSize + gap * 2, 'A + B', colorsC)}
      </svg>
    </div>
  );
}
