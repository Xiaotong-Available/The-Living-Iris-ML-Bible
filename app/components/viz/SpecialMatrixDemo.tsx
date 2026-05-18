'use client';

interface SpecialMatrixDemoProps {
  type?: 'identity' | 'diagonal' | 'symmetric' | 'upper' | 'lower';
  size?: number;
}

export default function SpecialMatrixDemo({ 
  type = 'identity',
  size = 3
}: SpecialMatrixDemoProps) {
  const cellSize = 45;
  const width = size * cellSize + 40;
  const height = size * cellSize + 50;

  const getValue = (i: number, j: number): string => {
    switch (type) {
      case 'identity':
        return i === j ? '1' : '0';
      case 'diagonal':
        return i === j ? `λ${i + 1}` : '0';
      case 'symmetric':
        return `a${Math.min(i, j) + 1}${Math.max(i, j) + 1}`;
      case 'upper':
        return i <= j ? `u${i + 1}${j + 1}` : '0';
      case 'lower':
        return i >= j ? `l${i + 1}${j + 1}` : '0';
      default:
        return `x${i + 1}${j + 1}`;
    }
  };

  const getCellColor = (i: number, j: number): string => {
    switch (type) {
      case 'identity':
        return i === j ? '#dbeafe' : '#f8fafc';
      case 'diagonal':
        return i === j ? '#fef3c7' : '#f8fafc';
      case 'symmetric':
        return i === j ? '#dcfce7' : (i < j ? '#e0f2fe' : '#fce7f3');
      case 'upper':
        return i <= j ? '#e0f2fe' : '#f8fafc';
      case 'lower':
        return i >= j ? '#fce7f3' : '#f8fafc';
      default:
        return '#e0f2fe';
    }
  };

  const titles: Record<string, string> = {
    identity: '单位矩阵 I',
    diagonal: '对角矩阵',
    symmetric: '对称矩阵',
    upper: '上三角矩阵',
    lower: '下三角矩阵',
  };

  return (
    <div className="flex flex-col items-center my-4">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Left bracket */}
        <path d={`M 15 5 L 5 5 L 5 ${size * cellSize + 5} L 15 ${size * cellSize + 5}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Cells */}
        {Array.from({ length: size }, (_, i) => 
          Array.from({ length: size }, (_, j) => (
            <g key={`${i}-${j}`}>
              <rect
                x={20 + j * cellSize}
                y={5 + i * cellSize}
                width={cellSize - 4}
                height={cellSize - 4}
                fill={getCellColor(i, j)}
                stroke="#cbd5e1"
                strokeWidth="1"
                rx="3"
              />
              <text
                x={20 + j * cellSize + cellSize / 2 - 2}
                y={5 + i * cellSize + cellSize / 2 + 4}
                fontSize={getValue(i, j).length > 2 ? 9 : 11}
                fill={getValue(i, j) === '0' ? '#9ca3af' : '#374151'}
                textAnchor="middle"
              >
                {getValue(i, j)}
              </text>
            </g>
          ))
        )}
        
        {/* Right bracket */}
        <path d={`M ${20 + size * cellSize - 10} 5 L ${20 + size * cellSize} 5 L ${20 + size * cellSize} ${size * cellSize + 5} L ${20 + size * cellSize - 10} ${size * cellSize + 5}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Title */}
        <text x={width / 2} y={size * cellSize + 30} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">
          {titles[type]}
        </text>
      </svg>
    </div>
  );
}
