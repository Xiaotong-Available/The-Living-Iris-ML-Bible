'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface UnitCircleDemoProps {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  x3?: number;
  y3?: number;
  radius?: number;
  width?: number;
  height?: number;
}

export default function UnitCircleDemo({ 
  x1 = 0.8,
  y1 = 0.6,
  x2,
  y2,
  x3,
  y3,
  radius = 1,
  width = 400,
  height = 380
}: UnitCircleDemoProps) {
  const colors = ['#2563eb', '#dc2626', '#16a34a', '#a855f7'];
  const circleColors = ['#3b82f6', '#ef4444', '#22c55e', '#a855f7'];
  
  // Build vectors from simple props
  const vectors: { x: number; y: number; color: string; name: string }[] = [
    { x: x1, y: y1, color: colors[0], name: 'a' }
  ];
  if (x2 !== undefined && y2 !== undefined) {
    vectors.push({ x: x2, y: y2, color: colors[1], name: 'b' });
  }
  if (x3 !== undefined && y3 !== undefined) {
    vectors.push({ x: x3, y: y3, color: colors[2], name: 'c' });
  }
  
  const showRadii = [radius];
  
  const maxR = Math.max(...showRadii, ...vectors.map(v => Math.sqrt(v.x * v.x + v.y * v.y)), 1);
  const range = maxR * 1.3;

  const data: any[] = [];

  // Draw circles for different radii
  showRadii.forEach((r, i) => {
    const theta = Array.from({ length: 101 }, (_, j) => (j / 100) * 2 * Math.PI);
    data.push({
      type: 'scatter',
      x: theta.map(t => r * Math.cos(t)),
      y: theta.map(t => r * Math.sin(t)),
      mode: 'lines',
      line: { color: circleColors[i % circleColors.length], width: 2, dash: r === 1 ? 'solid' : 'dash' },
      name: `‖x‖ = ${r}`,
      showlegend: true,
    });
  });

  // Draw vectors
  vectors.forEach((v, i) => {
    const color = v.color || colors[i % colors.length];
    const name = v.name || `v${i + 1}`;
    const len = Math.sqrt(v.x * v.x + v.y * v.y);
    
    data.push({
      type: 'scatter',
      x: [0, v.x],
      y: [0, v.y],
      mode: 'lines',
      line: { color, width: 3 },
      name: `${name} (‖${name}‖=${len.toFixed(1)})`,
    });

    // Arrowhead
    if (len > 0) {
      const headLen = Math.min(0.1 * len, 0.2);
      const angle = Math.atan2(v.y, v.x);
      data.push({
        type: 'scatter',
        x: [v.x + headLen * Math.cos(angle + 2.7), v.x, v.x + headLen * Math.cos(angle - 2.7)],
        y: [v.y + headLen * Math.sin(angle + 2.7), v.y, v.y + headLen * Math.sin(angle - 2.7)],
        mode: 'lines',
        line: { color, width: 3 },
        showlegend: false,
        hoverinfo: 'skip',
      });
    }

    // Endpoint marker
    data.push({
      type: 'scatter',
      x: [v.x],
      y: [v.y],
      mode: 'markers',
      marker: { size: 6, color },
      showlegend: false,
      hoverinfo: 'skip',
    });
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

  // Standard basis vectors (light)
  data.push({
    type: 'scatter',
    x: [0, 1],
    y: [0, 0],
    mode: 'lines+text',
    line: { color: '#94a3b8', width: 1.5 },
    text: ['', 'e₁'],
    textposition: 'bottom right',
    textfont: { size: 10, color: '#64748b' },
    showlegend: false,
  });
  data.push({
    type: 'scatter',
    x: [0, 0],
    y: [0, 1],
    mode: 'lines+text',
    line: { color: '#94a3b8', width: 1.5 },
    text: ['', 'e₂'],
    textposition: 'top left',
    textfont: { size: 10, color: '#64748b' },
    showlegend: false,
  });

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={data}
        layout={{
          width,
          height,
          xaxis: {
            range: [-range, range],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
            title: 'x₁',
          },
          yaxis: {
            range: [-range, range],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
            scaleanchor: 'x',
            title: 'x₂',
          },
          showlegend: true,
          legend: { x: 1.02, y: 1 },
          margin: { l: 50, r: 100, t: 20, b: 50 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
