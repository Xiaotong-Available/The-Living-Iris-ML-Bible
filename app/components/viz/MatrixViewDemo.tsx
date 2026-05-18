'use client';

interface MatrixViewDemoProps {
  view?: 'row' | 'column';
}

export default function MatrixViewDemo({ view = 'row' }: MatrixViewDemoProps) {
  const cellSize = 44;
  const rows = 3;
  const cols = 4;
  
  const rowColors = ['#fef3c7', '#dbeafe', '#dcfce7'];
  const colColors = ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24'];

  return (
    <div className="flex justify-center my-6">
      <svg width={400} height={rows * cellSize + 70} viewBox={`0 0 400 ${rows * cellSize + 70}`}>
        {/* Title */}
        <text x={160} y={15} fontSize="12" fill="#374151" textAnchor="middle" fontWeight="500">
          {view === 'row' ? '行向量视角：每行是一个样本' : '列向量视角：每列是一个特征'}
        </text>
        
        {/* Left bracket */}
        <path d={`M 45 30 L 35 30 L 35 ${30 + rows * cellSize} L 45 ${30 + rows * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Cells */}
        {Array.from({ length: rows }, (_, i) => 
          Array.from({ length: cols }, (_, j) => {
            const color = view === 'row' ? rowColors[i] : colColors[j];
            return (
              <g key={`${i}-${j}`}>
                <rect
                  x={50 + j * cellSize}
                  y={30 + i * cellSize}
                  width={cellSize - 4}
                  height={cellSize - 4}
                  fill={color}
                  stroke="#94a3b8"
                  strokeWidth="1"
                  rx="3"
                />
                <text
                  x={50 + j * cellSize + cellSize / 2 - 2}
                  y={30 + i * cellSize + cellSize / 2 + 5}
                  fontSize="13"
                  fill="#374151"
                  textAnchor="middle"
                >
                  x{i + 1}{j + 1}
                </text>
              </g>
            );
          })
        )}
        
        {/* Right bracket */}
        <path d={`M ${50 + cols * cellSize - 5} 30 L ${50 + cols * cellSize + 5} 30 L ${50 + cols * cellSize + 5} ${30 + rows * cellSize} L ${50 + cols * cellSize - 5} ${30 + rows * cellSize}`} 
          fill="none" stroke="#374151" strokeWidth="2" />
        
        {/* Row/Column labels */}
        {view === 'row' ? (
          <>
            <text x={50 + cols * cellSize + 20} y={30 + cellSize / 2 + 4} fontSize="11" fill="#b45309">← x⁽¹⁾</text>
            <text x={50 + cols * cellSize + 20} y={30 + cellSize * 1.5 + 4} fontSize="11" fill="#2563eb">← x⁽²⁾</text>
            <text x={50 + cols * cellSize + 20} y={30 + cellSize * 2.5 + 4} fontSize="11" fill="#16a34a">← x⁽³⁾</text>
          </>
        ) : (
          <>
            <text x={50 + cellSize * 0.5 - 2} y={30 + rows * cellSize + 18} fontSize="10" fill="#b45309" textAnchor="middle">x₁</text>
            <text x={50 + cellSize * 1.5 - 2} y={30 + rows * cellSize + 18} fontSize="10" fill="#ca8a04" textAnchor="middle">x₂</text>
            <text x={50 + cellSize * 2.5 - 2} y={30 + rows * cellSize + 18} fontSize="10" fill="#a16207" textAnchor="middle">x₃</text>
            <text x={50 + cellSize * 3.5 - 2} y={30 + rows * cellSize + 18} fontSize="10" fill="#854d0e" textAnchor="middle">x₄</text>
          </>
        )}
      </svg>
    </div>
  );
}
