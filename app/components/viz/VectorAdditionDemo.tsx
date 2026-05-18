'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface VectorAdditionDemoProps {
  ax?: number;
  ay?: number;
  bx?: number;
  by?: number;
  showParallelogram?: boolean;
  width?: number;
  height?: number;
}

export default function VectorAdditionDemo({ 
  ax = -2,
  ay = 5,
  bx = 5,
  by = -1,
  showParallelogram = true,
  width = 450,
  height = 380
}: VectorAdditionDemoProps) {
  const a: [number, number] = [ax, ay];
  const b: [number, number] = [bx, by];
  const sum = [a[0] + b[0], a[1] + b[1]];
  
  const maxRange = Math.max(
    Math.abs(a[0]), Math.abs(a[1]),
    Math.abs(b[0]), Math.abs(b[1]),
    Math.abs(sum[0]), Math.abs(sum[1]),
    1
  ) * 1.4;

  const makeArrow = (start: number[], end: number[], color: string, name: string, dash?: string) => {
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const len = Math.sqrt(dx * dx + dy * dy);
    const headLen = Math.min(0.12 * len, 0.25);
    const angle = Math.atan2(dy, dx);
    const a1 = angle + Math.PI * 0.85;
    const a2 = angle - Math.PI * 0.85;
    
    return [
      {
        type: 'scatter',
        x: [start[0], end[0]],
        y: [start[1], end[1]],
        mode: 'lines',
        line: { color, width: 3, dash },
        name,
        showlegend: true,
      },
      {
        type: 'scatter',
        x: [end[0] + headLen * Math.cos(a1), end[0], end[0] + headLen * Math.cos(a2)],
        y: [end[1] + headLen * Math.sin(a1), end[1], end[1] + headLen * Math.sin(a2)],
        mode: 'lines',
        line: { color, width: 3 },
        showlegend: false,
        hoverinfo: 'skip',
      },
    ];
  };

  const data: any[] = [
    // Vector a (blue)
    ...makeArrow([0, 0], a, '#2563eb', 'a'),
    // Vector b (green)
    ...makeArrow([0, 0], b, '#16a34a', 'b'),
    // Sum vector a+b (red)
    ...makeArrow([0, 0], sum, '#dc2626', 'a + b'),
  ];

  if (showParallelogram) {
    // Parallelogram edges (dashed)
    data.push({
      type: 'scatter',
      x: [a[0], sum[0], b[0]],
      y: [a[1], sum[1], b[1]],
      mode: 'lines',
      line: { color: '#9ca3af', width: 1.5, dash: 'dash' },
      showlegend: false,
      hoverinfo: 'skip',
    });
  }

  // Labels
  data.push({
    type: 'scatter',
    x: [a[0] * 0.5, b[0] * 0.5, sum[0]],
    y: [a[1] * 0.5 + 0.2, b[1] * 0.5 - 0.3, sum[1] + 0.3],
    mode: 'text',
    text: ['a', 'b', 'a+b'],
    textfont: { size: 13, color: ['#2563eb', '#16a34a', '#dc2626'] },
    showlegend: false,
    hoverinfo: 'skip',
  });

  // Origin
  data.push({
    type: 'scatter',
    x: [0],
    y: [0],
    mode: 'markers+text',
    marker: { size: 8, color: '#374151' },
    text: ['O'],
    textposition: 'bottom left',
    showlegend: false,
  });

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={data}
        layout={{
          width,
          height,
          title: { text: '平行四边形法则', font: { size: 14 } },
          xaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
            dtick: 1,
          },
          yaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#e5e7eb',
            scaleanchor: 'x',
            dtick: 1,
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
