'use client';

export default function BlockMatrixDemo() {
  const cellSize = 32;
  const width = 340;
  const height = 160;

  const colors = {
    A11: '#fef3c7',
    A12: '#dbeafe', 
    A21: '#dcfce7',
    A22: '#fce7f3'
  };

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Block A11 (2x3) */}
        <g transform="translate(20, 20)">
          {[0, 1].map(i => [0, 1, 2].map(j => (
            <rect key={`a11-${i}-${j}`} x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill={colors.A11} stroke="#f59e0b" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize * 1.5} y={cellSize + 5} fontSize="11" fill="#b45309" textAnchor="middle" fontWeight="600">A₁₁</text>
        </g>

        {/* Block A12 (2x2) */}
        <g transform="translate(118, 20)">
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`a12-${i}-${j}`} x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill={colors.A12} stroke="#3b82f6" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize} y={cellSize + 5} fontSize="11" fill="#1d4ed8" textAnchor="middle" fontWeight="600">A₁₂</text>
        </g>

        {/* Block A21 (2x3) */}
        <g transform="translate(20, 84)">
          {[0, 1].map(i => [0, 1, 2].map(j => (
            <rect key={`a21-${i}-${j}`} x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill={colors.A21} stroke="#22c55e" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize * 1.5} y={cellSize + 5} fontSize="11" fill="#15803d" textAnchor="middle" fontWeight="600">A₂₁</text>
        </g>

        {/* Block A22 (2x2) */}
        <g transform="translate(118, 84)">
          {[0, 1].map(i => [0, 1].map(j => (
            <rect key={`a22-${i}-${j}`} x={j * cellSize} y={i * cellSize} width={cellSize - 2} height={cellSize - 2}
              fill={colors.A22} stroke="#ec4899" strokeWidth="1" rx="2" />
          )))}
          <text x={cellSize} y={cellSize + 5} fontSize="11" fill="#be185d" textAnchor="middle" fontWeight="600">A₂₂</text>
        </g>

        {/* Dividing lines */}
        <line x1={116} y1={20} x2={116} y2={148} stroke="#374151" strokeWidth="2" strokeDasharray="4 2" />
        <line x1={20} y1={82} x2={180} y2={82} stroke="#374151" strokeWidth="2" strokeDasharray="4 2" />

        {/* Outer brackets */}
        <path d="M 25 15 L 15 15 L 15 153 L 25 153" fill="none" stroke="#374151" strokeWidth="2" />
        <path d="M 177 15 L 187 15 L 187 153 L 177 153" fill="none" stroke="#374151" strokeWidth="2" />

        {/* Block notation */}
        <text x={210} y={45} fontSize="12" fill="#374151" fontWeight="500">=</text>
        <g transform="translate(230, 20)">
          <path d="M 5 0 L -5 0 L -5 130 L 5 130" fill="none" stroke="#374151" strokeWidth="2" />
          <rect x={5} y={5} width={40} height={55} fill={colors.A11} stroke="#f59e0b" rx="3" />
          <text x={25} y={37} fontSize="11" fill="#b45309" textAnchor="middle" fontWeight="600">A₁₁</text>
          <rect x={50} y={5} width={40} height={55} fill={colors.A12} stroke="#3b82f6" rx="3" />
          <text x={70} y={37} fontSize="11" fill="#1d4ed8" textAnchor="middle" fontWeight="600">A₁₂</text>
          <rect x={5} y={65} width={40} height={55} fill={colors.A21} stroke="#22c55e" rx="3" />
          <text x={25} y={97} fontSize="11" fill="#15803d" textAnchor="middle" fontWeight="600">A₂₁</text>
          <rect x={50} y={65} width={40} height={55} fill={colors.A22} stroke="#ec4899" rx="3" />
          <text x={70} y={97} fontSize="11" fill="#be185d" textAnchor="middle" fontWeight="600">A₂₂</text>
          <path d="M 90 0 L 100 0 L 100 130 L 90 130" fill="none" stroke="#374151" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
