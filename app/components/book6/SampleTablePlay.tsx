'use client';
import React from 'react';
import MatrixViewer from './MatrixViewer';

export default function SampleTablePlay() {
  const sample = [
    {Index:0, 'sepal length (cm)':5.1, 'sepal width (cm)': null, 'petal length (cm)': null, 'petal width (cm)':0.2},
    {Index:1, 'sepal length (cm)': null, 'sepal width (cm)': null, 'petal length (cm)':1.4, 'petal width (cm)':0.2},
    {Index:2, 'sepal length (cm)':4.7, 'sepal width (cm)':3.2, 'petal length (cm)':1.3, 'petal width (cm)':0.2},
    {Index:3, 'sepal length (cm)': null, 'sepal width (cm)': null, 'petal length (cm)': null, 'petal width (cm)': null},
    {Index:4, 'sepal length (cm)': null, 'sepal width (cm)': null, 'petal length (cm)':1.4, 'petal width (cm)': null},
  ];
  return (
    <div className="bg-white rounded-lg p-3 border shadow-sm">
      <h4 className="font-semibold mb-2">图3：示例样本（含 NaN）</h4>
      <MatrixViewer data={sample as any} maxRows={6} />
    </div>
  );
}


