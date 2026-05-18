'use client';

interface TransposeDemoProps {
  rows?: number;
  cols?: number;
}

export default function TransposeDemo({ 
  rows = 2,
  cols = 3
}: TransposeDemoProps) {
  const cellSize = 40;
  const gap = 80;
  const width = (cols + rows) * cellSize + gap + 100;
  const height = Math.max(rows, cols) * cellSize + 60;

  const colors = [
    ['#fef3c7', '#fde68a', '#fcd34d'],
    ['#dbeafe', '#bfdbfe', '#93c5fd'],
    ['#dcfce7', '#bbf7d0', '#86efac'],
  ];

  return (
    <div className="flex justify-center my-4">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Original matrix A */}
        <text x={20 + cols * cellSize / 2} y={15} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">
          A ({rows}×{cols})
        </text>
        
        {/* Left bracket */}
        <path d={`M 25 25 L 15 25 L 15 ${25 + rows * cellSize} L 25 ${25 + rows * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Original cells */}
        {Array.from({ length: rows }, (_, i) => 
          Array.from({ length: cols }, (_, j) => (
            <g key={`orig-${i}-${j}`}>
              <rect
                x={30 + j * cellSize}
                y={25 + i * cellSize}
                width={cellSize - 4}
                height={cellSize - 4}
                fill={colors[i % 3][j % 3]}
                stroke="#94a3b8"
                strokeWidth="1"
                rx="3"
              />
              <text
                x={30 + j * cellSize + cellSize / 2 - 2}
                y={25 + i * cellSize + cellSize / 2 + 4}
                fontSize="11"
                fill="#374151"
                textAnchor="middle"
              >
                a{i + 1}{j + 1}
              </text>
            </g>
          ))
        )}
        
        {/* Right bracket */}
        <path d={`M ${30 + cols * cellSize - 5} 25 L ${30 + cols * cellSize + 5} 25 L ${30 + cols * cellSize + 5} ${25 + rows * cellSize} L ${30 + cols * cellSize - 5} ${25 + rows * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Arrow */}
        <text x={30 + cols * cellSize + gap / 2 + 5} y={height / 2} fontSize="16" fill="#6b7280" textAnchor="middle">
          →
        </text>
        <text x={30 + cols * cellSize + gap / 2 + 5} y={height / 2 + 18} fontSize="10" fill="#6b7280" textAnchor="middle">
          转置
        </text>
        
        {/* Transposed matrix Aᵀ */}
        <text x={30 + cols * cellSize + gap + rows * cellSize / 2 + 10} y={15} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">
          Aᵀ ({cols}×{rows})
        </text>
        
        {/* Left bracket for transpose */}
        <path d={`M ${35 + cols * cellSize + gap} 25 L ${25 + cols * cellSize + gap} 25 L ${25 + cols * cellSize + gap} ${25 + cols * cellSize} L ${35 + cols * cellSize + gap} ${25 + cols * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Transposed cells - rows and cols swapped */}
        {Array.from({ length: cols }, (_, i) => 
          Array.from({ length: rows }, (_, j) => (
            <g key={`trans-${i}-${j}`}>
              <rect
                x={40 + cols * cellSize + gap + j * cellSize}
                y={25 + i * cellSize}
                width={cellSize - 4}
                height={cellSize - 4}
                fill={colors[j % 3][i % 3]}
                stroke="#94a3b8"
                strokeWidth="1"
                rx="3"
              />
              <text
                x={40 + cols * cellSize + gap + j * cellSize + cellSize / 2 - 2}
                y={25 + i * cellSize + cellSize / 2 + 4}
                fontSize="11"
                fill="#374151"
                textAnchor="middle"
              >
                a{j + 1}{i + 1}
              </text>
            </g>
          ))
        )}
        
        {/* Right bracket for transpose */}
        <path d={`M ${40 + cols * cellSize + gap + rows * cellSize - 5} 25 L ${40 + cols * cellSize + gap + rows * cellSize + 5} 25 L ${40 + cols * cellSize + gap + rows * cellSize + 5} ${25 + cols * cellSize} L ${40 + cols * cellSize + gap + rows * cellSize - 5} ${25 + cols * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
      </svg>
    </div>
  );
}
