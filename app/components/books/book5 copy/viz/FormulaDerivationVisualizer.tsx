'use client';
import React, { useState } from 'react';

export default function FormulaDerivationVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFormula, setSelectedFormula] = useState<'variance' | 'skewness' | 'kurtosis'>('variance');

  const formulas = {
    variance: {
      name: '鏂瑰樊 Variance',
      symbol: '蟽虏',
      steps: [
        {
          title: '姝ラ1: 璁＄畻鍋忓樊',
          formula: 'd岬?= x岬?- 渭',
          explanation: '姣忎釜鏁版嵁鐐逛笌鍧囧€肩殑璺濈(鍋忓樊)',
          visualization: 'deviation',
          color: 'blue',
        },
        {
          title: '姝ラ2: 鍋忓樊骞虫柟',
          formula: 'd岬⒙?= (x岬?- 渭)虏',
          explanation: '骞虫柟娑堥櫎姝ｈ礋鍙?鏀惧ぇ澶у亸宸殑褰卞搷',
          visualization: 'squared',
          color: 'purple',
        },
        {
          title: '姝ラ3: 姹傚钩鍧?,
          formula: '蟽虏 = (1/n) 危d岬⒙?= (1/n) 危(x岬?- 渭)虏',
          explanation: '鎵€鏈夊钩鏂瑰亸宸殑骞冲潎鍊?,
          visualization: 'average',
          color: 'green',
        },
      ],
      finalFormula: '蟽虏 = (1/n) 危(x岬?- 渭)虏',
    },
    skewness: {
      name: '鍋忓害 Skewness',
      symbol: 'S',
      steps: [
        {
          title: '姝ラ1: 鏍囧噯鍖栧亸宸?,
          formula: 'z岬?= (x岬?- 渭) / 蟽',
          explanation: '灏嗗亸宸櫎浠ユ爣鍑嗗樊,杩涜鏍囧噯鍖?,
          visualization: 'standardize',
          color: 'orange',
        },
        {
          title: '姝ラ2: 涓夋鏂?,
          formula: 'z岬⒙?= [(x岬?- 渭) / 蟽]鲁',
          explanation: '涓夋鏂逛繚鐣欐璐熷彿,鏀惧ぇ涓嶅绉版€?,
          visualization: 'cubed',
          color: 'rose',
        },
        {
          title: '姝ラ3: 姹傚钩鍧?,
          formula: 'S = (1/n) 危z岬⒙?= (1/n) 危[(x岬?- 渭) / 蟽]鲁',
          explanation: '骞冲潎涓夋鏂瑰亸宸害閲忓绉版€?,
          visualization: 'average',
          color: 'amber',
        },
      ],
      finalFormula: 'S = [1/n 危(x岬?- 渭)鲁] / 蟽鲁',
    },
    kurtosis: {
      name: '宄板害 Kurtosis',
      symbol: 'K',
      steps: [
        {
          title: '姝ラ1: 鏍囧噯鍖栧亸宸?,
          formula: 'z岬?= (x岬?- 渭) / 蟽',
          explanation: '灏嗗亸宸爣鍑嗗寲',
          visualization: 'standardize',
          color: 'teal',
        },
        {
          title: '姝ラ2: 鍥涙鏂?,
          formula: 'z岬⑩伌 = [(x岬?- 渭) / 蟽]鈦?,
          explanation: '鍥涙鏂瑰己璋冩瀬绔€?灏鹃儴)',
          visualization: 'quartic',
          color: 'indigo',
        },
        {
          title: '姝ラ3: 姹傚钩鍧?,
          formula: 'K = (1/n) 危z岬⑩伌 = (1/n) 危[(x岬?- 渭) / 蟽]鈦?,
          explanation: '骞冲潎鍥涙鏂瑰亸宸害閲忓熬閮ㄥ帤搴?,
          visualization: 'average',
          color: 'violet',
        },
      ],
      finalFormula: 'K = [1/n 危(x岬?- 渭)鈦碷 / 蟽鈦?,
    },
  };

  const current = formulas[selectedFormula];
  const step = current.steps[currentStep];

  const sampleData = [30, 50, 70, 45, 65];
  const mean = sampleData.reduce((a, b) => a + b, 0) / sampleData.length;

  const renderVisualization = () => {
    const maxVal = 80;
    const containerWidth = 600;
    const containerHeight = 280;
    const padding = 60;
    const chartWidth = containerWidth - padding * 2;
    const meanPos = padding + (mean / maxVal) * chartWidth;

    return (
      <div className="relative bg-gradient-to-b from-slate-50 to-white rounded-lg border-2 border-slate-200">
        <svg viewBox={`0 0 ${containerWidth} ${containerHeight}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
          {/* 鍧囧€肩嚎 */}
          <line
            x1={meanPos}
            y1={20}
            x2={meanPos}
            y2={260}
            stroke="#60a5fa"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          <text x={meanPos + 5} y={15} fill="#2563eb" fontSize="12" fontWeight="bold">
            渭 = {mean.toFixed(1)}
          </text>

          {/* X杞?*/}
          <line x1={padding} y1={260} x2={containerWidth - padding} y2={260} stroke="#cbd5e1" strokeWidth="2" />
          <text x={padding} y={275} fill="#64748b" fontSize="10">0</text>
          <text x={containerWidth - padding - 10} y={275} fill="#64748b" fontSize="10">80</text>

          {/* 鏁版嵁鐐?*/}
          {sampleData.map((value, idx) => {
            const xPos = padding + (value / maxVal) * chartWidth;
            const yPos = 60 + idx * 40;
            const deviation = value - mean;
            const pixelDistance = Math.abs((deviation / maxVal) * chartWidth);
            
            const colorClass = 
              step.color === 'blue' ? '#3b82f6' :
              step.color === 'purple' ? '#a855f7' :
              step.color === 'green' ? '#22c55e' :
              step.color === 'orange' ? '#f97316' :
              step.color === 'rose' ? '#f43f5e' :
              step.color === 'amber' ? '#f59e0b' :
              step.color === 'teal' ? '#14b8a6' :
              step.color === 'indigo' ? '#6366f1' : '#8b5cf6';
            
            return (
              <g key={idx}>
                {/* 鍋忓樊绾?*/}
                {step.visualization === 'deviation' && (
                  <>
                    <line
                      x1={meanPos}
                      y1={yPos}
                      x2={xPos}
                      y2={yPos}
                      stroke="#60a5fa"
                      strokeWidth="2"
                      opacity="0.5"
                    />
                    <text
                      x={(meanPos + xPos) / 2}
                      y={yPos - 8}
                      fill="#2563eb"
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {deviation > 0 ? '+' : ''}{deviation.toFixed(1)}
                    </text>
                  </>
                )}

                {/* 鏁版嵁鐐?*/}
                <circle
                  cx={xPos}
                  cy={yPos}
                  r="16"
                  fill={colorClass}
                />
                <text
                  x={xPos}
                  y={yPos + 5}
                  fill="white"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {value}
                </text>

                {/* 骞虫柟鍙鍖?*/}
                {step.visualization === 'squared' && (
                  <text
                    x={xPos}
                    y={yPos + 28}
                    fill="#a855f7"
                    fontSize="11"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {(deviation * deviation).toFixed(1)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃敩</span>
            鍏紡鎺ㄥ鍙鍖栧櫒
          </h3>
          <p className="text-slate-600 mt-2">鍒嗘鐞嗚В缁熻閲忕殑璁＄畻杩囩▼</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 宸︿晶: 鍙鍖?*/}
        <div className="space-y-4">
          <h4 className="font-bold text-slate-700">鍑犱綍鐩磋</h4>
          {renderVisualization()}

          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-sm text-slate-600 mb-2">
              <strong>绀轰緥鏁版嵁:</strong> {sampleData.join(', ')}
            </div>
            <div className="text-sm text-slate-600">
              <strong>鍧囧€?渭:</strong> {mean.toFixed(2)}
            </div>
          </div>
        </div>

        {/* 鍙充晶: 鎺ㄥ姝ラ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <h4 className="font-bold text-slate-700">閫夋嫨鍏紡:</h4>
            {(['variance', 'skewness', 'kurtosis'] as const).map((type) => (
              <button
                key={type}
                onClick={() => {
                  setSelectedFormula(type);
                  setCurrentStep(0);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedFormula === type
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white text-slate-700 hover:bg-indigo-100'
                }`}
              >
                {formulas[type].symbol}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border-2 border-indigo-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold text-indigo-700">{current.name}</h4>
              <span className="text-2xl font-mono font-bold text-indigo-600">{current.symbol}</span>
            </div>

            <div className="mb-6">
              <div className="text-sm text-slate-600 mb-4">
                鎺ㄥ姝ラ {currentStep + 1} / {current.steps.length}
              </div>
              
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                <div className="font-bold text-indigo-800 mb-2">{step.title}</div>
                <div className="font-mono text-lg text-slate-700 mb-2 bg-white p-3 rounded">
                  {step.formula}
                </div>
                <p className="text-sm text-slate-600">{step.explanation}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="flex-1 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  鈫?涓婁竴姝?
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(current.steps.length - 1, currentStep + 1))}
                  disabled={currentStep === current.steps.length - 1}
                  className="flex-1 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  涓嬩竴姝?鈫?
                </button>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 text-white">
              <div className="text-xs text-slate-400 mb-2">鏈€缁堝叕寮?/div>
              <div className="font-mono text-lg">{current.finalFormula}</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-4 border-l-4 border-yellow-500">
            <div className="flex items-start gap-2">
              <span className="text-xl">馃挕</span>
              <div>
                <div className="font-bold text-yellow-800 mb-1">鐞嗚В瑕佺偣</div>
                <ul className="text-yellow-900 text-sm space-y-1">
                  <li>鈥?<strong>鏂瑰樊</strong>: 鍋忓樊骞虫柟鐨勫钩鍧団啋搴﹂噺鍒嗘暎搴?/li>
                  <li>鈥?<strong>鍋忓害</strong>: 涓夋鏂逛繚鐣欐璐熲啋搴﹂噺涓嶅绉?/li>
                  <li>鈥?<strong>宄板害</strong>: 鍥涙鏂瑰己璋冩瀬绔啋搴﹂噺灏鹃儴</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 杩涘害鎸囩ず鍣?*/}
      <div className="mt-6 flex justify-center gap-2">
        {current.steps.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentStep(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentStep ? 'bg-indigo-600 w-8' : 'bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
