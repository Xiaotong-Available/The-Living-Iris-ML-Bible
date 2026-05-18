 'use client';
import React, { useMemo, useState } from 'react';

// Iris dataset (first 4 features) - copied from other viz components
const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  petalLength: [1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.4,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4,4.7,4.5,4.9,4.0,4.6,4.5,4.7,3.3,4.6,3.9,3.5,4.2,4.0,4.7,3.6,4.4,4.5,4.1,4.5,3.9,4.8,4.0,4.9,4.7,4.3,4.4,4.8,5.0,4.5,3.5,3.8,3.7,3.9,5.1,4.5,4.5,4.7,4.4,4.1,4.0,4.4,4.6,4.0,3.3,4.2,4.2,4.2,4.3,3.0,4.1,6.0,5.1,5.9,5.6,5.8,6.6,4.5,6.3,5.8,6.1,5.1,5.3,5.5,5.0,5.1,5.3,5.5,6.7,6.9,5.0,5.7,4.9,6.7,4.9,5.7,6.0,4.8,4.9,5.6,5.8,6.1,6.4,5.6,5.1,5.6,6.1,5.6,5.5,4.8,5.4,5.6,5.1,5.1,5.9,5.7,5.2,5.0,5.2,5.4,5.1],
  petalWidth: [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.3,0.2,0.2,0.2,0.2,0.2,0.2,0.2,0.4,0.4,0.3,0.3,0.2,0.2,0.4,0.1,0.2,0.2,0.2,0.2,0.2,0.3,0.3,0.2,0.4,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,1.8,2.1,1.6,1.9,2.0],
  species: Array(50).fill('setosa').concat(Array(50).fill('versicolor')).concat(Array(50).fill('virginica'))
};

const speciesInfo = {
  setosa: { color: '#3b82f6', label: 'Setosa' },
  versicolor: { color: '#f59e0b', label: 'Versicolor' },
  virginica: { color: '#10b981', label: 'Virginica' }
};

function kde(values: number[], xs: number[], bandwidth: number) {
  // Gaussian kernel density estimate
  const n = values.length;
  const invSqrt2pi = 1 / Math.sqrt(2 * Math.PI);
  return xs.map((x) => {
    let s = 0;
    for (let i = 0; i < n; i++) {
      const u = (x - values[i]) / bandwidth;
      s += Math.exp(-0.5 * u * u) * invSqrt2pi / bandwidth;
    }
    return s / n;
  });
}

export default function PairplotTransformPlay() {
  const [showLegend, setShowLegend] = useState(true);
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>(['setosa','versicolor','virginica']);
  const [showKDE, setShowKDE] = useState(true);

  const features = useMemo(() => {
    // derive transformed features from X1 = sepalLength, X2 = sepalWidth
    const X1 = irisData.sepalLength;
    const X2 = irisData.sepalWidth;
    const n = X1.length;
    const meanX1 = X1.reduce((a, b) => a + b, 0) / n;
    const meanX2 = X2.reduce((a, b) => a + b, 0) / n;
    const arrs = {
      'X1 - E(X1)': X1.map((v) => v - meanX1),
      'X2 - E(X2)': X2.map((v) => v - meanX2),
      'X1 + X2': X1.map((v, i) => v + X2[i]),
      'X1 - X2': X1.map((v, i) => v - X2[i]),
      'X1X2': X1.map((v, i) => v * X2[i]),
      'X1/X2': X1.map((v, i) => v / X2[i])
    };
    return arrs;
  }, []);

  const labels = Object.keys(features);
  const nVars = labels.length;

  // prepare bounds per feature
  const bounds = useMemo(() => {
    const b: Record<string, { min: number; max: number }> = {};
    for (const k of labels) {
      const vals = features[k];
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      b[k] = { min, max };
    }
    return b;
  }, [features, labels]);

  const points = useMemo(() => {
    const n = irisData.sepalLength.length;
    const out = [];
    for (let i = 0; i < n; i++) {
      out.push({
        sepalLength: irisData.sepalLength[i],
        sepalWidth: irisData.sepalWidth[i],
        petalLength: irisData.petalLength[i],
        petalWidth: irisData.petalWidth[i],
        species: irisData.species[i]
      });
    }
    return out;
  }, []);

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-bold text-slate-700">锟?锛氶涪灏捐姳鐗瑰緛鍙樻崲鍚庣殑鎴愬鏁ｇ偣鍥撅紙浜や簰锟?/h4>
          <div className="text-xs text-slate-500">鍙垏鎹㈠浘渚嬫樉锟?闅愯棌</div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowLegend((s) => !s)}
              className="px-3 py-1 bg-slate-100 rounded text-xs"
            >
              {showLegend ? '闅愯棌鍥句緥' : '鏄剧ず鍥句緥'}
            </button>
            <button
              onClick={() => { setSelectedSpecies(['setosa','versicolor','virginica']); setShowKDE(true); }}
              className="px-3 py-1 bg-slate-100 rounded text-xs"
            >
              閲嶇疆
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 items-center mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600">绉嶇被:</span>
          {Object.keys(speciesInfo).map((k) => (
            <label key={k} className="text-xs inline-flex items-center gap-1">
              <input
                type="checkbox"
                checked={selectedSpecies.includes(k)}
                onChange={(e) => {
                  if (e.target.checked) setSelectedSpecies((s) => Array.from(new Set([...s, k])));
                  else setSelectedSpecies((s) => s.filter(x => x !== k));
                }}
              />
              <span style={{ width: 10, height: 10, background: speciesInfo[k].color, display: 'inline-block', borderRadius: 6 }} />
              <span>{speciesInfo[k].label}</span>
            </label>
          ))}
        </div>

        {/* point size and opacity controls removed - fixed for textbook styling */}

        <label className="text-xs inline-flex items-center gap-1 ml-2">
          <input type="checkbox" checked={showKDE} onChange={() => setShowKDE(s => !s)} />
          鏄剧ず KDE
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${nVars}, 120px)`, gap: 8 }}>
        {labels.map((rowLabel, i) =>
          labels.map((colLabel, j) => {
            const key = `${i}-${j}`;
            const cellStyle: React.CSSProperties = {
              width: 120,
              height: 120,
              border: '1px solid #e6e6e6',
              borderRadius: 4,
              background: '#fff',
              position: 'relative'
            };

            if (i === j) {
              // diagonal: KDE
              const padding = 8;
              const N = 80;
              const { min, max } = bounds[rowLabel];
              const xs = [];
              for (let k = 0; k < N; k++) xs.push(min + (k / (N - 1)) * (max - min || 1));

              return (
                <div key={key} style={cellStyle}>
                  <svg width="120" height="120" viewBox={`0 0 120 120`}>
                    <rect x="0" y="0" width="120" height="120" fill="transparent" />
                    {showKDE && Object.keys(speciesInfo).map((sp) => {
                      if (!selectedSpecies.includes(sp)) return null;
                      // compute kde for this species on this feature
                      const valsAll = irisData[ rowLabel.includes('X1') || rowLabel.includes('X2') ? (rowLabel.includes('X1') ? 'sepalLength' : 'sepalWidth') : 'sepalLength' ];
                      // instead, pick appropriate raw variable mapping:
                      let rawVals: number[] = [];
                      if (rowLabel === 'X1 - E(X1)' || rowLabel === 'X1 + X2' || rowLabel === 'X1 - X2' || rowLabel === 'X1X2' || rowLabel === 'X1/X2') {
                        // map to sepalLength derived values (we already have features)
                        rawVals = features[rowLabel].filter((_, idx) => irisData.species[idx] === sp);
                      } else {
                        rawVals = features[rowLabel].filter((_, idx) => irisData.species[idx] === sp);
                      }
                      if (rawVals.length === 0) return null;
                      const sd = Math.sqrt(rawVals.map((v) => (v - (rawVals.reduce((a,b)=>a+b,0)/rawVals.length))**2).reduce((a,b)=>a+b,0)/rawVals.length);
                      const bw = sd * 1.06 * Math.pow(rawVals.length, -0.2) || (max - min) / 10 || 0.1;
                      const dens = kde(rawVals, xs, bw);
                      const maxD = Math.max(...dens);
                      const color = speciesInfo[sp].color;
                      const path = dens.map((d, idx) => {
                        const x = padding + ((xs[idx] - min) / (max - min || 1)) * (120 - padding * 2);
                        const y = 120 - padding - (d / maxD) * (120 - padding * 2);
                        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
                      }).join(' ');
                      return <path key={sp} d={path} fill="none" stroke={color} strokeWidth={1.2} opacity={0.95} />;
                    })}
                  </svg>
                  <div style={{ position: 'absolute', left: 6, bottom: 4, fontSize: 11, color: '#334155' }}>{rowLabel}</div>
                </div>
              );
            }

            // lower triangle: scatter (j < i). upper triangle (j > i) show marginal KDE rotated
            if (j > i) {
              // upper triangle: show marginal KDE of column variable (vertical orientation)
              const vals = features[colLabel];
              const { min, max } = bounds[colLabel];
              const padding = 8;
              const N = 60;
              const xs = [];
              for (let k = 0; k < N; k++) xs.push(min + (k / (N - 1)) * (max - min || 1));
              return (
                <div key={key} style={cellStyle}>
                  <svg width="120" height="120" viewBox={`0 0 120 120`}>
                    <rect x="0" y="0" width="120" height="120" fill="transparent" />
                    {showKDE && Object.keys(speciesInfo).map((sp) => {
                      if (!selectedSpecies.includes(sp)) return null;
                      const rawVals = features[colLabel].filter((_, idx) => irisData.species[idx] === sp);
                      if (rawVals.length === 0) return null;
                      const sd = Math.sqrt(rawVals.map((v) => (v - (rawVals.reduce((a,b)=>a+b,0)/rawVals.length))**2).reduce((a,b)=>a+b,0)/rawVals.length);
                      const bw = sd * 1.06 * Math.pow(rawVals.length, -0.2) || (max - min) / 10 || 0.1;
                      const dens = kde(rawVals, xs, bw);
                      const maxD = Math.max(...dens);
                      const color = speciesInfo[sp].color;
                      // draw as top-oriented marginal (horizontal baseline at top)
                      const path = dens.map((d, idx) => {
                        const x = padding + ((xs[idx] - min) / (max - min || 1)) * (120 - padding * 2);
                        const y = padding + (1 - d / maxD) * (120 - padding * 2);
                        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
                      }).join(' ');
                      return <path key={sp} d={path} fill="none" stroke={color} strokeWidth={1.2} opacity={0.9} />;
                    })}
                  </svg>
                </div>
              );
            }

            // scatter plot
            const xVals = features[colLabel];
            const yVals = features[rowLabel];
            const xMin = bounds[colLabel].min;
            const xMax = bounds[colLabel].max;
            const yMin = bounds[rowLabel].min;
            const yMax = bounds[rowLabel].max;

            return (
              <div key={key} style={cellStyle}>
                <svg width="120" height="120" viewBox={`0 0 120 120`}>
                  <rect x="0" y="0" width="120" height="120" fill="transparent" />
                  {xVals.map((xv, idx) => {
                    const yv = yVals[idx];
                    const s = irisData.species[idx];
                    if (!selectedSpecies.includes(s)) return null;
                    const x = 8 + ((xv - xMin) / (xMax - xMin || 1)) * (120 - 16);
                    const y = 8 + (1 - (yv - yMin) / (yMax - yMin || 1)) * (120 - 16);
                    const color = speciesInfo[s].color;
                    return <circle key={idx} cx={x} cy={y} r={2} fill={color} opacity={0.8} />;
                  })}
                  {/* light axis lines for better textbook look */}
                  <line x1="8" y1="8" x2="8" y2="112" stroke="#e6e6e6" strokeWidth={1} />
                  <line x1="8" y1="112" x2="112" y2="112" stroke="#e6e6e6" strokeWidth={1} />
                </svg>
              </div>
            );
          })
        )}
      </div>

      {showLegend && (
        <div className="mt-3 flex gap-4">
          {Object.keys(speciesInfo).map((k) => (
            <div key={k} className="flex items-center gap-2 text-xs">
              <div style={{ width: 12, height: 12, background: speciesInfo[k].color, borderRadius: 6 }} />
              <div>{speciesInfo[k].label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


