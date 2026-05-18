'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface ManhattanDemoProps {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
}

export default function ManhattanDemo({ 
  x1 = 0,
  y1 = 0,
  x2 = 4,
  y2 = 3,
  width = 400,
  height = 340
}: ManhattanDemoProps) {
  const dx = Math.abs(x2 - x1);
  const dy = Math.abs(y2 - y1);
  const manhattan = dx + dy;
  const euclidean = Math.sqrt(dx * dx + dy * dy);

  const maxRange = Math.max(Math.abs(x1), Math.abs(y1), Math.abs(x2), Math.abs(y2), 5) * 1.2;

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={[
          // Manhattan path (horizontal then vertical)
          {
            type: 'scatter',
            x: [x1, x2, x2],
            y: [y1, y1, y2],
            mode: 'lines',
            line: { color: '#f59e0b', width: 4 },
            name: `曼哈顿 = ${manhattan}`,
          },
          // Euclidean path (direct)
          {
            type: 'scatter',
            x: [x1, x2],
            y: [y1, y2],
            mode: 'lines',
            line: { color: '#2563eb', width: 3, dash: 'dash' },
            name: `欧氏 = ${euclidean.toFixed(2)}`,
          },
          // Points
          {
            type: 'scatter',
            x: [x1, x2],
            y: [y1, y2],
            mode: 'markers+text',
            marker: { size: 12, color: ['#16a34a', '#dc2626'] },
            text: ['A', 'B'],
            textposition: 'top center',
            textfont: { size: 14, color: '#374151' },
            showlegend: false,
          },
        ]}
        layout={{
          width,
          height,
          title: { text: '曼哈顿距离 vs 欧氏距离', font: { size: 13 } },
          xaxis: {
            range: [-0.5, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
            dtick: 1,
          },
          yaxis: {
            range: [-0.5, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
            scaleanchor: 'x',
            dtick: 1,
          },
          showlegend: true,
          legend: { x: 0.02, y: 0.98 },
          margin: { l: 40, r: 20, t: 40, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
