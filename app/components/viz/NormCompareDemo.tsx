'use client';
import dynamic from 'next/dynamic';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

interface NormCompareDemoProps {
  x1?: number;
  x2?: number;
  width?: number;
  height?: number;
}

export default function NormCompareDemo({ 
  x1 = 3,
  x2 = 4,
  width = 420,
  height = 360
}: NormCompareDemoProps) {
  // Calculate norms
  const l1 = Math.abs(x1) + Math.abs(x2);
  const l2 = Math.sqrt(x1 * x1 + x2 * x2);
  const lInf = Math.max(Math.abs(x1), Math.abs(x2));

  // Generate unit ball boundaries
  const generateBall = (p: number, scale: number) => {
    const numPoints = 100;
    const points: { x: number[]; y: number[] } = { x: [], y: [] };
    for (let i = 0; i <= numPoints; i++) {
      const t = (i / numPoints) * 2 * Math.PI;
      const cosT = Math.cos(t);
      const sinT = Math.sin(t);
      let r: number;
      if (p >= 100) {
        r = scale / Math.max(Math.abs(cosT), Math.abs(sinT));
      } else {
        r = scale * Math.pow(
          Math.pow(Math.abs(cosT), p) + Math.pow(Math.abs(sinT), p),
          -1 / p
        );
      }
      points.x.push(r * cosT);
      points.y.push(r * sinT);
    }
    return points;
  };

  const l1Ball = generateBall(1, l1);
  const l2Ball = generateBall(2, l2);
  const lInfBall = generateBall(100, lInf);

  const maxRange = Math.max(l1, l2, lInf) * 1.2;

  return (
    <div className="flex justify-center my-4">
      <Plot
        data={[
          // L1 ball
          {
            type: 'scatter',
            x: l1Ball.x,
            y: l1Ball.y,
            mode: 'lines',
            line: { color: '#f59e0b', width: 2, dash: 'dash' },
            name: `L¹ = ${l1.toFixed(1)}`,
          },
          // L2 ball
          {
            type: 'scatter',
            x: l2Ball.x,
            y: l2Ball.y,
            mode: 'lines',
            line: { color: '#2563eb', width: 2 },
            name: `L² = ${l2.toFixed(2)}`,
          },
          // L∞ ball
          {
            type: 'scatter',
            x: lInfBall.x,
            y: lInfBall.y,
            mode: 'lines',
            line: { color: '#16a34a', width: 2, dash: 'dot' },
            name: `L∞ = ${lInf.toFixed(1)}`,
          },
          // Vector
          {
            type: 'scatter',
            x: [0, x1],
            y: [0, x2],
            mode: 'lines+markers',
            line: { color: '#dc2626', width: 3 },
            marker: { size: 8 },
            name: `x = [${x1}, ${x2}]`,
          },
          // Origin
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
          title: { text: `向量 x = [${x1}, ${x2}]ᵀ 的三种范数`, font: { size: 13 } },
          xaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
          },
          yaxis: {
            range: [-maxRange, maxRange],
            zeroline: true,
            zerolinecolor: '#d1d5db',
            showgrid: true,
            gridcolor: '#f1f5f9',
            scaleanchor: 'x',
          },
          showlegend: true,
          legend: { x: 1.02, y: 1 },
          margin: { l: 40, r: 100, t: 40, b: 40 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(255,255,255,0.5)',
        }}
        config={{ displayModeBar: false, staticPlot: true }}
      />
    </div>
  );
}
