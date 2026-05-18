'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface LpUnitBallProps {
  p?: number;
  width?: number;
  height?: number;
}

export default function LpUnitBall({ 
  p = 2,
  width = 350,
  height = 320
}: LpUnitBallProps) {
  // Generate unit ball boundary points
  const numPoints = 200;
  const points: { x: number[]; y: number[] } = { x: [], y: [] };
  
  for (let i = 0; i <= numPoints; i++) {
    const t = (i / numPoints) * 2 * Math.PI;
    // Parametric form of Lp unit ball
    const cosT = Math.cos(t);
    const sinT = Math.sin(t);
    const r = Math.pow(
      Math.pow(Math.abs(cosT), p) + Math.pow(Math.abs(sinT), p),
      -1 / p
    );
    points.x.push(r * cosT);
    points.y.push(r * sinT);
  }

  const shapeName = p === 1 ? '菱形' : p === 2 ? '圆形' : p >= 10 ? '正方形' : '超椭圆';

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={[
          {
            type: 'scatter',
            x: points.x,
            y: points.y,
            mode: 'lines',
            fill: 'toself',
            fillcolor: 'rgba(37, 99, 235, 0.15)',
            line: { color: '#2563eb', width: 3 },
            name: `L${p} 单位球`,
          },
          {
            type: 'scatter',
            x: [0],
            y: [0],
            mode: 'markers',
            marker: { size: 6, color: '#374151' },
            showlegend: false,
          },
        ]}
        layout={{
          width,
          height,
          title: { text: `p = ${p}（${shapeName}）`, font: { size: 14 } },
          xaxis: {
            range: [-1.5, 1.5],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
            dtick: 0.5,
          },
          yaxis: {
            range: [-1.5, 1.5],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
            scaleanchor: 'x',
            dtick: 0.5,
          },
          showlegend: false,
          margin: { l: 40, r: 20, t: 40, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
