'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// 鸢尾花数据（简化版，取部分样本）
const irisData = [
  // Setosa (前10个)
  { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 4.9, sepal_width: 3.0, petal_length: 1.4, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 4.7, sepal_width: 3.2, petal_length: 1.3, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 4.6, sepal_width: 3.1, petal_length: 1.5, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 5.0, sepal_width: 3.6, petal_length: 1.4, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 5.4, sepal_width: 3.9, petal_length: 1.7, petal_width: 0.4, species: 'Setosa' },
  { sepal_length: 4.6, sepal_width: 3.4, petal_length: 1.4, petal_width: 0.3, species: 'Setosa' },
  { sepal_length: 5.0, sepal_width: 3.4, petal_length: 1.5, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 4.4, sepal_width: 2.9, petal_length: 1.4, petal_width: 0.2, species: 'Setosa' },
  { sepal_length: 4.9, sepal_width: 3.1, petal_length: 1.5, petal_width: 0.1, species: 'Setosa' },
  // Versicolour (10个)
  { sepal_length: 7.0, sepal_width: 3.2, petal_length: 4.7, petal_width: 1.4, species: 'Versicolour' },
  { sepal_length: 6.4, sepal_width: 3.2, petal_length: 4.5, petal_width: 1.5, species: 'Versicolour' },
  { sepal_length: 6.9, sepal_width: 3.1, petal_length: 4.9, petal_width: 1.5, species: 'Versicolour' },
  { sepal_length: 5.5, sepal_width: 2.3, petal_length: 4.0, petal_width: 1.3, species: 'Versicolour' },
  { sepal_length: 6.5, sepal_width: 2.8, petal_length: 4.6, petal_width: 1.5, species: 'Versicolour' },
  { sepal_length: 5.7, sepal_width: 2.8, petal_length: 4.5, petal_width: 1.3, species: 'Versicolour' },
  { sepal_length: 6.3, sepal_width: 3.3, petal_length: 4.7, petal_width: 1.6, species: 'Versicolour' },
  { sepal_length: 4.9, sepal_width: 2.4, petal_length: 3.3, petal_width: 1.0, species: 'Versicolour' },
  { sepal_length: 6.6, sepal_width: 2.9, petal_length: 4.6, petal_width: 1.3, species: 'Versicolour' },
  { sepal_length: 5.2, sepal_width: 2.7, petal_length: 3.9, petal_width: 1.4, species: 'Versicolour' },
  // Virginica (10个)
  { sepal_length: 6.3, sepal_width: 3.3, petal_length: 6.0, petal_width: 2.5, species: 'Virginica' },
  { sepal_length: 5.8, sepal_width: 2.7, petal_length: 5.1, petal_width: 1.9, species: 'Virginica' },
  { sepal_length: 7.1, sepal_width: 3.0, petal_length: 5.9, petal_width: 2.1, species: 'Virginica' },
  { sepal_length: 6.3, sepal_width: 2.9, petal_length: 5.6, petal_width: 1.8, species: 'Virginica' },
  { sepal_length: 6.5, sepal_width: 3.0, petal_length: 5.8, petal_width: 2.2, species: 'Virginica' },
  { sepal_length: 7.6, sepal_width: 3.0, petal_length: 6.6, petal_width: 2.1, species: 'Virginica' },
  { sepal_length: 4.9, sepal_width: 2.5, petal_length: 4.5, petal_width: 1.7, species: 'Virginica' },
  { sepal_length: 7.3, sepal_width: 2.9, petal_length: 6.3, petal_width: 1.8, species: 'Virginica' },
  { sepal_length: 6.7, sepal_width: 2.5, petal_length: 5.8, petal_width: 1.8, species: 'Virginica' },
  { sepal_length: 7.2, sepal_width: 3.6, petal_length: 6.1, petal_width: 2.5, species: 'Virginica' },
];

const speciesColors = {
  Setosa: '#0ea5e9',
  Versicolour: '#10b981',
  Virginica: '#f59e0b'
};

export default function IrisDataExplorer() {
  const [xAxis, setXAxis] = useState<'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'>('sepal_length');
  const [yAxis, setYAxis] = useState<'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'>('sepal_width');
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>(['Setosa', 'Versicolour', 'Virginica']);

  const axisOptions = [
    { value: 'sepal_length', label: '花萼长度 (cm)' },
    { value: 'sepal_width', label: '花萼宽度 (cm)' },
    { value: 'petal_length', label: '花瓣长度 (cm)' },
    { value: 'petal_width', label: '花瓣宽度 (cm)' },
  ];

  const toggleSpecies = (species: string) => {
    setSelectedSpecies(prev =>
      prev.includes(species)
        ? prev.filter(s => s !== species)
        : [...prev, species]
    );
  };

  const filteredData = irisData.filter(d => selectedSpecies.includes(d.species));

  // 按物种分组数据
  const dataBySpecies = {
    Setosa: filteredData.filter(d => d.species === 'Setosa'),
    Versicolour: filteredData.filter(d => d.species === 'Versicolour'),
    Virginica: filteredData.filter(d => d.species === 'Virginica'),
  };

  // 计算统计数据
  const getStats = (species: string, feature: string) => {
    const data = irisData.filter(d => d.species === species);
    const values = data.map(d => d[feature as keyof typeof d] as number);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    return { mean: mean.toFixed(2), min: min.toFixed(2), max: max.toFixed(2) };
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Controls */}
      <div className="mb-6 space-y-4">
        {/* Axis Selection */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              X轴特征
            </label>
            <select
              value={xAxis}
              onChange={(e) => setXAxis(e.target.value as any)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {axisOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Y轴特征
            </label>
            <select
              value={yAxis}
              onChange={(e) => setYAxis(e.target.value as any)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {axisOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Species Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            显示物种
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(speciesColors).map(([species, color]) => (
              <button
                key={species}
                onClick={() => toggleSpecies(species)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  selectedSpecies.includes(species)
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}
                style={{
                  backgroundColor: selectedSpecies.includes(species) ? color : undefined
                }}
              >
                {species}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scatter Plot */}
      <motion.div
        key={`${xAxis}-${yAxis}-${selectedSpecies.join(',')}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              dataKey={xAxis}
              name={axisOptions.find(o => o.value === xAxis)?.label}
              label={{ value: axisOptions.find(o => o.value === xAxis)?.label, position: 'insideBottom', offset: -10 }}
              stroke="#64748b"
            />
            <YAxis
              type="number"
              dataKey={yAxis}
              name={axisOptions.find(o => o.value === yAxis)?.label}
              label={{ value: axisOptions.find(o => o.value === yAxis)?.label, angle: -90, position: 'insideLeft' }}
              stroke="#64748b"
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}
            />
            <Legend />
            {selectedSpecies.includes('Setosa') && (
              <Scatter
                name="Setosa"
                data={dataBySpecies.Setosa}
                fill={speciesColors.Setosa}
              />
            )}
            {selectedSpecies.includes('Versicolour') && (
              <Scatter
                name="Versicolour"
                data={dataBySpecies.Versicolour}
                fill={speciesColors.Versicolour}
              />
            )}
            {selectedSpecies.includes('Virginica') && (
              <Scatter
                name="Virginica"
                data={dataBySpecies.Virginica}
                fill={speciesColors.Virginica}
              />
            )}
          </ScatterChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Statistics Table */}
      <div className="mb-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-300">
              <th className="text-left py-2 px-3 text-slate-900 font-semibold">物种</th>
              <th className="text-left py-2 px-3 text-slate-900 font-semibold">特征</th>
              <th className="text-center py-2 px-3 text-slate-900 font-semibold">平均值</th>
              <th className="text-center py-2 px-3 text-slate-900 font-semibold">最小值</th>
              <th className="text-center py-2 px-3 text-slate-900 font-semibold">最大值</th>
            </tr>
          </thead>
          <tbody>
            {['Setosa', 'Versicolour', 'Virginica'].map(species => {
              const xStats = getStats(species, xAxis);
              const yStats = getStats(species, yAxis);
              return (
                <tr key={species} className="border-b border-slate-200">
                  <td className="py-2 px-3">
                    <span
                      className="inline-block w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: speciesColors[species as keyof typeof speciesColors] }}
                    />
                    {species}
                  </td>
                  <td className="py-2 px-3 text-slate-600">
                    {axisOptions.find(o => o.value === xAxis)?.label}
                  </td>
                  <td className="text-center py-2 px-3 font-mono text-slate-700">{xStats.mean}</td>
                  <td className="text-center py-2 px-3 font-mono text-slate-700">{xStats.min}</td>
                  <td className="text-center py-2 px-3 font-mono text-slate-700">{xStats.max}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Dataset Info */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">📊 数据集规模</div>
          <div className="text-xs text-slate-700">
            总样本数: 150<br />
            特征数: 4<br />
            类别数: 3
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">🌸 物种分布</div>
          <div className="text-xs text-slate-700">
            Setosa: 50<br />
            Versicolour: 50<br />
            Virginica: 50
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">🎯 应用场景</div>
          <div className="text-xs text-slate-700">
            分类算法测试<br />
            特征重要性分析<br />
            可视化教学
          </div>
        </div>
      </div>

      {/* Educational Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-amber-400 text-xl">🔍</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">数据探索发现</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>Setosa：</strong>花瓣较小，与其他两种区分明显</p>
              <p>• <strong>Versicolour和Virginica：</strong>特征重叠较多，分类难度较大</p>
              <p>• <strong>花瓣特征：</strong>相比花萼，花瓣长度和宽度更适合作为分类特征</p>
              <p>• <strong>线性可分：</strong>Setosa与其他两种线性可分，后两者需非线性方法</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
