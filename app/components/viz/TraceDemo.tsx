'use client';

interface TraceDemoProps {
  size?: number;
}

export default function TraceDemo({ 
  size = 3
}: TraceDemoProps) {
  const cellSize = 45;
  const width = size * cellSize + 180;
  const height = size * cellSize + 50;

  const values = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  const diagonalSum = Array.from({ length: size }, (_, i) => values[i][i]).reduce((a, b) => a + b, 0);

  return (
    <div className="flex justify-center my-4">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Matrix */}
        <text x={size * cellSize / 2 + 20} y={15} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">
          A
        </text>
        
        {/* Left bracket */}
        <path d={`M 25 25 L 15 25 L 15 ${25 + size * cellSize} L 25 ${25 + size * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Cells */}
        {Array.from({ length: size }, (_, i) => 
          Array.from({ length: size }, (_, j) => {
            const isDiagonal = i === j;
            return (
              <g key={`${i}-${j}`}>
                <rect
                  x={30 + j * cellSize}
                  y={25 + i * cellSize}
                  width={cellSize - 4}
                  height={cellSize - 4}
                  fill={isDiagonal ? '#fef3c7' : '#f8fafc'}
                  stroke={isDiagonal ? '#f59e0b' : '#cbd5e1'}
                  strokeWidth={isDiagonal ? 2 : 1}
                  rx="3"
                />
                <text
                  x={30 + j * cellSize + cellSize / 2 - 2}
                  y={25 + i * cellSize + cellSize / 2 + 5}
                  fontSize="14"
                  fill={isDiagonal ? '#b45309' : '#64748b'}
                  fontWeight={isDiagonal ? '600' : '400'}
                  textAnchor="middle"
                >
                  {values[i][j]}
                </text>
              </g>
            );
          })
        )}
        
        {/* Right bracket */}
        <path d={`M ${30 + size * cellSize - 5} 25 L ${30 + size * cellSize + 5} 25 L ${30 + size * cellSize + 5} ${25 + size * cellSize} L ${30 + size * cellSize - 5} ${25 + size * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Trace formula */}
        <text x={30 + size * cellSize + 30} y={height / 2 - 10} fontSize="12" fill="#374151" textAnchor="start">
          tr(A) = {Array.from({ length: size }, (_, i) => values[i][i]).join(' + ')}
        </text>
        <text x={30 + size * cellSize + 30} y={height / 2 + 15} fontSize="14" fill="#b45309" fontWeight="600" textAnchor="start">
          = {diagonalSum}
        </text>
        
        {/* Diagonal line hint */}
        <line 
          x1={30 + cellSize / 2 - 2} 
          y1={25 + cellSize / 2 - 2} 
          x2={30 + (size - 0.5) * cellSize - 2} 
          y2={25 + (size - 0.5) * cellSize - 2}
          stroke="#f59e0b"
          strokeWidth="2"
          strokeDasharray="4 2"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
