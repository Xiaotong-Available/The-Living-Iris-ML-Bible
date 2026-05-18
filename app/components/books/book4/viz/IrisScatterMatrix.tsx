'use client';

import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import VizPanel from './VizPanel';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false }) as any;

const irisData = {
  sepalLength: [5.1,4.9,4.7,4.6,5.0,5.4,4.6,5.0,4.4,4.9,5.4,4.8,4.8,4.3,5.8,5.7,5.4,5.1,5.7,5.1,5.4,5.1,4.6,5.1,4.8,5.0,5.0,5.2,5.2,4.7,4.8,5.4,5.2,5.5,4.9,5.0,5.5,4.9,4.4,5.1,5.0,4.5,4.4,5.0,5.1,4.8,5.1,4.6,5.3,5.0,7.0,6.4,6.9,5.5,6.5,5.7,6.3,4.9,6.6,5.2,5.0,5.9,6.0,6.1,5.6,6.7,5.6,5.8,6.2,5.6,5.9,6.1,6.3,6.1,6.4,6.6,6.8,6.7,6.0,5.7,5.5,5.5,5.8,6.0,5.4,6.0,6.7,6.3,5.6,5.5,5.5,6.1,5.8,5.0,5.6,5.7,5.7,6.2,5.1,5.7,6.3,5.8,7.1,6.3,6.5,7.6,4.9,7.3,6.7,7.2,6.5,6.4,6.8,5.7,5.8,6.4,6.5,7.7,7.7,6.0,6.9,5.6,7.7,6.3,6.7,7.2,6.2,6.1,6.4,7.2,7.4,7.9,6.4,6.3,6.1,7.7,6.3,6.4,6.0,6.9,6.7,6.9,5.8,6.8,6.7,6.7,6.3,6.5,6.2,5.9],
  sepalWidth: [3.5,3.0,3.2,3.1,3.6,3.9,3.4,3.4,2.9,3.1,3.7,3.4,3.0,3.0,4.0,4.4,3.9,3.5,3.8,3.8,3.4,3.7,3.6,3.3,3.4,3.0,3.4,3.5,3.4,3.2,3.1,3.4,4.1,4.2,3.1,3.2,3.5,3.6,3.0,3.4,3.5,2.3,3.2,3.5,3.8,3.0,3.8,3.2,3.7,3.3,3.2,3.2,3.1,2.3,2.8,2.8,3.3,2.4,2.9,2.7,2.0,3.0,2.2,2.9,2.9,3.1,3.0,2.7,2.2,2.5,3.2,2.8,2.5,2.8,2.9,3.0,2.8,3.0,2.9,2.6,2.4,2.4,2.7,2.7,3.0,3.4,3.1,2.3,3.0,2.5,2.6,3.0,2.6,2.3,2.7,3.0,2.9,2.9,2.5,2.8,3.3,2.7,3.0,2.9,3.0,3.0,2.5,2.9,2.5,3.6,3.2,2.7,3.0,2.5,2.8,3.2,3.0,3.8,2.6,2.2,3.2,2.8,2.8,2.7,3.3,3.2,2.8,3.0,2.8,3.0,2.8,3.8,2.8,2.8,2.6,3.0,3.4,3.1,3.0,3.1,3.1,3.1,2.7,3.2,3.3,3.0,2.5,3.0,3.4,3.0],
  petalLength: [1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.4,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4,4.7,4.5,4.9,4.0,4.6,4.5,4.7,3.3,4.6,3.9,3.5,4.2,4.0,4.7,3.6,4.4,4.5,4.1,4.5,3.9,4.8,4.0,4.9,4.7,4.3,4.4,4.8,5.0,4.5,3.5,3.8,3.7,3.9,5.1,4.5,4.5,4.7,4.4,4.1,4.0,4.4,4.6,4.0,3.3,4.2,4.2,4.2,4.3,3.0,4.1,6.0,5.1,5.9,5.6,5.8,6.6,4.5,6.3,5.8,6.1,5.1,5.3,5.5,5.0,5.1,5.3,5.5,6.7,6.9,5.0,5.7,4.9,6.7,4.9,5.7,6.0,4.8,4.9,5.6,5.8,6.1,6.4,5.6,5.1,5.6,6.1,5.6,5.5,4.8,5.4,5.6,5.1,5.1,5.9,5.7,5.2,5.0,5.2,5.4,5.1],
  petalWidth: [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.2,0.5,0.2,0.2,0.4,0.2,0.2,0.2,0.2,0.4,0.1,0.2,0.2,0.2,0.2,0.1,0.2,0.2,0.3,0.3,0.2,0.6,0.4,0.3,0.2,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,1.1,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,2.1,2.4,2.3,1.9,2.3,2.5,2.3,1.9,2.0,2.3,1.8],
  species: Array(50).fill('Setosa').concat(Array(50).fill('Versicolor')).concat(Array(50).fill('Virginica'))
};

const colors: Record<string, string> = {
  'Setosa': '#3b82f6',
  'Versicolor': '#f97316', 
  'Virginica': '#22c55e'
};

export default function IrisScatterMatrix() {
  const [xFeature, setXFeature] = useState<'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth'>('sepalLength');
  const [yFeature, setYFeature] = useState<'sepalLength' | 'sepalWidth' | 'petalLength' | 'petalWidth'>('sepalWidth');
  
  const featureLabels: Record<string, string> = {
    sepalLength: '花萼长度 (cm)',
    sepalWidth: '花萼宽度 (cm)',
    petalLength: '花瓣长度 (cm)',
    petalWidth: '花瓣宽度 (cm)'
  };
  
  const traces = useMemo(() => {
    const species = ['Setosa', 'Versicolor', 'Virginica'];
    const speciesNames = ['山鸢尾 (Setosa)', '变色鸢尾 (Versicolor)', '维吉尼亚鸢尾 (Virginica)'];
    
    return species.map((sp, idx) => {
      const indices = irisData.species.map((s, i) => s === sp ? i : -1).filter(i => i >= 0);
      return {
        type: 'scatter' as const,
        mode: 'markers' as const,
        x: indices.map(i => (irisData as any)[xFeature][i]),
        y: indices.map(i => (irisData as any)[yFeature][i]),
        name: speciesNames[idx],
        marker: { color: colors[sp], size: 8, opacity: 0.7 }
      };
    });
  }, [xFeature, yFeature]);

  return (
    <VizPanel title="鸢尾花数据散点图" desc="选择 X/Y 轴特征，观察 150 个样本在不同特征组合下的分布">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">X 轴</span>
          <select value={xFeature} onChange={(e) => setXFeature(e.target.value as any)} className="select">
            <option value="sepalLength">花萼长度</option>
            <option value="sepalWidth">花萼宽度</option>
            <option value="petalLength">花瓣长度</option>
            <option value="petalWidth">花瓣宽度</option>
          </select>
        </div>
        <div className="control-group">
          <span className="control-label">Y 轴</span>
          <select value={yFeature} onChange={(e) => setYFeature(e.target.value as any)} className="select">
            <option value="sepalLength">花萼长度</option>
            <option value="sepalWidth">花萼宽度</option>
            <option value="petalLength">花瓣长度</option>
            <option value="petalWidth">花瓣宽度</option>
          </select>
        </div>
      </div>
      <Plot
        data={traces}
        layout={{
          margin: { l: 50, r: 20, t: 20, b: 50 },
          xaxis: { title: featureLabels[xFeature], zeroline: false },
          yaxis: { title: featureLabels[yFeature], zeroline: false },
          legend: { orientation: 'h' as const, y: -0.2 },
          paper_bgcolor: 'rgba(0,0,0,0)',
          plot_bgcolor: 'rgba(0,0,0,0)',
          height: 400
        }}
        config={{ displayModeBar: false }}
        style={{ width: '100%', height: '400px' }}
      />
    </VizPanel>
  );
}
