'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface VectorBasic2DProps {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  showGrid?: boolean;
  title?: string;
  width?: number;
  height?: number;
}

export default function VectorBasic2D({ 
  x1 = 4,
  y1 = 3,
  x2,
  y2,
  showGrid = true, 
  title,
  width = 400,
  height = 350
}: VectorBasic2DProps) {
  const colors = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#f59e0b'];
  
  // Build vectors array from simple props
  const vectors: { x: number; y: number; color: string; name: string }[] = [
    { x: x1, y: y1, color: colors[0], name: 'a' }
  ];
  if (x2 !== undefined && y2 !== undefined) {
    vectors.push({ x: x2, y: y2, color: colors[1], name: 'b' });
  }
  
  // Calculate bounds
  const allX = vectors.flatMap(v => [0, v.x]);
  const allY = vectors.flatMap(v => [0, v.y]);
  const maxRange = Math.max(
    Math.abs(Math.min(...allX)),
    Math.abs(Math.max(...allX)),
    Math.abs(Math.min(...allY)),
    Math.abs(Math.max(...allY)),
    1
  ) * 1.3;

  const data: any[] = [];

  // Add vectors as arrows
  vectors.forEach((v, i) => {
    const color = v.color || colors[i % colors.length];
    const name = v.name || `v${i + 1}`;
    
    // Vector line
    data.push({
      type: 'scatter',
      x: [0, v.x],
      y: [0, v.y],
      mode: 'lines',
      line: { color, width: 3 },
      name,
      showlegend: true,
    });
    
    // Arrowhead
    const len = Math.sqrt(v.x * v.x + v.y * v.y);
    if (len > 0) {
      const headLen = Math.min(0.15 * len, 0.3);
      const angle = Math.atan2(v.y, v.x);
      const a1 = angle + Math.PI * 0.85;
      const a2 = angle - Math.PI * 0.85;
      data.push({
        type: 'scatter',
        x: [v.x + headLen * Math.cos(a1), v.x, v.x + headLen * Math.cos(a2)],
        y: [v.y + headLen * Math.sin(a1), v.y, v.y + headLen * Math.sin(a2)],
        mode: 'lines',
        line: { color, width: 3 },
        showlegend: false,
        hoverinfo: 'skip',
      });
    }

    // Label at endpoint
    data.push({
      type: 'scatter',
      x: [v.x],
      y: [v.y],
      mode: 'text',
      text: [`(${v.x}, ${v.y})`],
      textposition: 'top right',
      textfont: { size: 11, color },
      showlegend: false,
      hoverinfo: 'skip',
    });
  });

  // Origin point
  data.push({
    type: 'scatter',
    x: [0],
    y: [0],
    mode: 'markers',
    marker: { size: 8, color: '#374151' },
    name: 'O',
    showlegend: false,
  });

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={data}
        layout={{
          width,
          height,
          title: title ? { text: title, font: { size: 14 } } : undefined,
          xaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#9ca3af',
            zerolinewidth: 1,
            showgrid: showGrid,
            gridcolor: '#e5e7eb',
            dtick: 1,
            title: 'x₁',
          },
          yaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#9ca3af',
            zerolinewidth: 1,
            showgrid: showGrid,
            gridcolor: '#e5e7eb',
            dtick: 1,
            scaleanchor: 'x',
            title: 'x₂',
          },
          showlegend: vectors.length > 1,
          legend: { x: 1, y: 1, xanchor: 'right' },
          margin: { l: 50, r: 20, t: title ? 40 : 20, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
