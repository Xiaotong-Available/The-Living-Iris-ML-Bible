'use client';

interface MatrixGridDemoProps {
  rows?: number;
  cols?: number;
  highlight?: string; // 'row' | 'col' | 'diag' | 'none'
  width?: number;
}

export default function MatrixGridDemo({ 
  rows = 3,
  cols = 4,
  highlight = 'none',
  width = 300
}: MatrixGridDemoProps) {
  const cellSize = Math.min(50, width / (cols + 1));
  const colors = {
    normal: '#e0f2fe',
    row: '#fef3c7',
    col: '#dcfce7', 
    diag: '#fce7f3',
  };

  const getCellColor = (i: number, j: number) => {
    if (highlight === 'row' && i === 1) return colors.row;
    if (highlight === 'col' && j === 1) return colors.col;
    if (highlight === 'diag' && i === j) return colors.diag;
    return colors.normal;
  };

  return (
    <div className="flex flex-col items-center my-4">
      <svg width={width} height={rows * cellSize + 60} viewBox={`0 0 ${width} ${rows * cellSize + 60}`}>
        {/* Matrix bracket left */}
        <path d={`M ${cellSize * 0.3} 10 L ${cellSize * 0.1} 10 L ${cellSize * 0.1} ${rows * cellSize + 10} L ${cellSize * 0.3} ${rows * cellSize + 10}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Matrix cells */}
        {Array.from({ length: rows }, (_, i) => 
          Array.from({ length: cols }, (_, j) => (
            <g key={`${i}-${j}`}>
              <rect
                x={cellSize * 0.5 + j * cellSize}
                y={10 + i * cellSize}
                width={cellSize - 4}
                height={cellSize - 4}
                fill={getCellColor(i, j)}
                stroke="#94a3b8"
                strokeWidth="1"
                rx="4"
              />
              <text
                x={cellSize * 0.5 + j * cellSize + cellSize / 2 - 2}
                y={10 + i * cellSize + cellSize / 2 + 4}
                fontSize="11"
                fill="#374151"
                textAnchor="middle"
              >
                x{i + 1}{j + 1}
              </text>
            </g>
          ))
        )}
        
        {/* Matrix bracket right */}
        <path d={`M ${cellSize * 0.5 + cols * cellSize - cellSize * 0.1} 10 L ${cellSize * 0.5 + cols * cellSize + cellSize * 0.1} 10 L ${cellSize * 0.5 + cols * cellSize + cellSize * 0.1} ${rows * cellSize + 10} L ${cellSize * 0.5 + cols * cellSize - cellSize * 0.1} ${rows * cellSize + 10}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Labels */}
        <text x={width / 2} y={rows * cellSize + 40} fontSize="12" fill="#6b7280" textAnchor="middle">
          {rows} × {cols} 矩阵
        </text>
      </svg>
    </div>
  );
}
