'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface ScalarMultiplyDemoProps {
  vx?: number;
  vy?: number;
  width?: number;
  height?: number;
}

export default function ScalarMultiplyDemo({ 
  vx = 2,
  vy = 1,
  width = 450,
  height = 350
}: ScalarMultiplyDemoProps) {
  const vector: [number, number] = [vx, vy];
  const scalars = [1, 2, 0.5, -1.5];
  const colors = ['#2563eb', '#16a34a', '#dc2626', '#9333ea', '#f59e0b'];
  
  const allVectors = scalars.map(k => [k * vector[0], k * vector[1]]);
  const allX = allVectors.flatMap(v => [0, v[0]]);
  const allY = allVectors.flatMap(v => [0, v[1]]);
  const maxRange = Math.max(
    Math.abs(Math.min(...allX)),
    Math.abs(Math.max(...allX)),
    Math.abs(Math.min(...allY)),
    Math.abs(Math.max(...allY)),
    1
  ) * 1.3;

  const makeArrow = (start: number[], end: number[], color: string, name: string) => {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) return [];
    
    const headLen = Math.min(0.1 * len, 0.3);
    const angle = Math.atan2(dy, dx);
    
    return [
      {
        type: 'scatter',
        x: [start[0], end[0]],
        y: [start[1], end[1]],
        mode: 'lines',
        line: { color, width: 3 },
        name,
        showlegend: true,
      },
      {
        type: 'scatter',
        x: [end[0] + headLen * Math.cos(angle + 2.7), end[0], end[0] + headLen * Math.cos(angle - 2.7)],
        y: [end[1] + headLen * Math.sin(angle + 2.7), end[1], end[1] + headLen * Math.sin(angle - 2.7)],
        mode: 'lines',
        line: { color, width: 3 },
        showlegend: false,
        hoverinfo: 'skip',
      },
    ];
  };

  const data: any[] = [];

  scalars.forEach((k, i) => {
    const scaled = [k * vector[0], k * vector[1]];
    const color = colors[i % colors.length];
    const name = k === 1 ? 'a' : `${k}a`;
    data.push(...makeArrow([0, 0], scaled, color, name));
  });

  // Origin
  data.push({
    type: 'scatter',
    x: [0],
    y: [0],
    mode: 'markers',
    marker: { size: 6, color: '#374151' },
    showlegend: false,
  });

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={data}
        layout={{
          width,
          height,
          title: { text: `向量 a = [${vector[0]}, ${vector[1]}]ᵀ 的标量乘法`, font: { size: 13 } },
          xaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
          },
          yaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
            scaleanchor: 'x',
          },
          showlegend: true,
          legend: { x: 1, y: 1, xanchor: 'right' },
          margin: { l: 40, r: 20, t: 40, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
