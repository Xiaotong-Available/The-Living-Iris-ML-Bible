'use client';

export default function MatrixMulShapeDemo() {
  const width = 400;
  const height = 100;

  return (
    <div className="flex justify-center my-6">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Matrix A */}
        <rect x={20} y={20} width={80} height={60} fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="5" />
        <text x={60} y={55} fontSize="14" fill="#b45309" textAnchor="middle" fontWeight="600">A</text>
        <text x={60} y={95} fontSize="11" fill="#78716c" textAnchor="middle">m × k</text>

        {/* @ symbol */}
        <text x={120} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">@</text>

        {/* Matrix B */}
        <rect x={140} y={20} width={60} height={60} fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="5" />
        <text x={170} y={55} fontSize="14" fill="#1d4ed8" textAnchor="middle" fontWeight="600">B</text>
        <text x={170} y={95} fontSize="11" fill="#78716c" textAnchor="middle">k × n</text>

        {/* Equals */}
        <text x={220} y={55} fontSize="18" fill="#6b7280" textAnchor="middle">=</text>

        {/* Matrix C */}
        <rect x={240} y={20} width={80} height={60} fill="#dcfce7" stroke="#22c55e" strokeWidth="2" rx="5" />
        <text x={280} y={55} fontSize="14" fill="#15803d" textAnchor="middle" fontWeight="600">C</text>
        <text x={280} y={95} fontSize="11" fill="#78716c" textAnchor="middle">m × n</text>

        {/* Connection line showing k must match */}
        <path d="M 85 85 Q 105 105 125 85" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
        <path d="M 155 85 Q 135 105 115 85" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
        <text x={105} y={75} fontSize="10" fill="#ef4444" textAnchor="middle" fontWeight="600">必须相等</text>
      </svg>
    </div>
  );
}
