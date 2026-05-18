'use client';

import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export default function IrisRegressionPlay() {
  const [selectedFeatures, setSelectedFeatures] = useState([true, true, true]);
  const [calculationStep, setCalculationStep] = useState(0);
  const [inputValues, setInputValues] = useState([5.8, 3.0, 3.8]);
  const [showPrediction, setShowPrediction] = useState(false);

  const featureNames = ['Sepal Length', 'Sepal Width', 'Petal Length'];
  const featureMeans = [5.843, 3.057, 3.758];
  const targetMean = 1.199;
  const targetName = 'Petal Width';

  const covVector = [0.516, -0.122, 1.296];
  const regressionCoeffs = [-0.207, 0.223, 0.524];
  const intercept = -0.240;

  const getActiveFeatures = () => {
    return selectedFeatures
      .map((selected, idx) => selected ? idx : -1)
      .filter(idx => idx !== -1);
  };

  const calculatePrediction = () => {
    const activeIndices = getActiveFeatures();
    let prediction = intercept;
    activeIndices.forEach(idx => {
      prediction += regressionCoeffs[idx] * inputValues[idx];
    });
    return prediction.toFixed(3);
  };

  const renderFeatureSelector = () => (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="font-bold text-blue-700 mb-3">Select Features (X)</div>
      <div className="grid md:grid-cols-3 gap-3">
        {featureNames.map((name, idx) => (
          <button
            key={idx}
            onClick={() => {
              const newSelection = [...selectedFeatures];
              newSelection[idx] = !newSelection[idx];
              setSelectedFeatures(newSelection);
              setCalculationStep(0);
            }}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedFeatures[idx]
                ? 'bg-blue-500 text-white border-blue-600 shadow-lg'
                : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
            }`}
          >
            <div className="font-bold text-sm">{name}</div>
            <div className="text-xs mt-1">mean = {featureMeans[idx]}</div>
            {selectedFeatures[idx] && <div className="text-xs mt-1">✓ Selected</div>}
          </button>
        ))}
      </div>
      <div className="mt-3 bg-green-50 rounded p-2 border-l-4 border-green-400">
        <div className="text-xs text-green-700">
          <strong>Target Variable Y:</strong> {targetName} (mean = {targetMean})
        </div>
      </div>
    </div>
  );

  const renderCalculationSteps = () => {
    const activeIndices = getActiveFeatures();
    const D = activeIndices.length;

    if (D === 0) {
      return (
        <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
          <div className="text-sm text-yellow-700">
            Please select at least one feature to build regression model
          </div>
        </div>
      );
    }

    const steps = [
      {
        title: 'Step 1: Determine Dimensions',
        content: (
          <div className="space-y-2">
            <div className="bg-blue-50 rounded p-3">
              <strong>D = {D}</strong> (number of features)<br/>
              <strong>M = 1</strong> (number of targets)
            </div>
          </div>
        )
      },
      {
        title: 'Step 2: Covariance Vector',
        content: (
          <div className="space-y-2">
            <div className="bg-yellow-50 rounded p-3">
              <div className="font-mono text-sm">
                Cov_YX = [{activeIndices.map(idx => covVector[idx].toFixed(3)).join(', ')}]
              </div>
              <div className="text-xs mt-2 text-slate-600">
                Covariance between {targetName} and selected features (1×{D} vector)
              </div>
            </div>
          </div>
        )
      },
      {
        title: 'Step 3: Calculate Regression Coefficients b',
        content: (
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded p-4">
              <div className="font-mono text-sm mb-2">
                <strong>b</strong> = Cov_YX · Cov_XX<sup>-1</sup>
              </div>
              <div className="bg-white rounded p-3 border-l-4 border-green-400">
                <strong>Result:</strong><br/>
                <div className="font-mono mt-1">
                  b = [{activeIndices.map(idx => regressionCoeffs[idx].toFixed(3)).join(', ')}]
                </div>
              </div>
              <div className="text-xs mt-2 text-slate-600">
                {D} regression coefficients
              </div>
            </div>
          </div>
        )
      },
      {
        title: 'Step 4: Calculate Intercept b₀',
        content: (
          <div className="space-y-2">
            <div className="bg-amber-50 rounded p-4">
              <div className="font-mono text-sm mb-2">
                b₀ = mean_Y - <strong>b</strong> · <strong>mean_X</strong>
              </div>
              <div className="bg-white rounded p-3 border-l-4 border-amber-400">
                <div className="font-mono text-xs">
                  = {targetMean} - [{activeIndices.map(idx => regressionCoeffs[idx].toFixed(3)).join(', ')}] · [{activeIndices.map(idx => featureMeans[idx]).join(', ')}]
                </div>
                <div className="mt-2">
                  <strong>Result:</strong> b₀ = <span className="text-amber-700 font-bold">{intercept}</span>
                </div>
              </div>
            </div>
          </div>
        )
      },
      {
        title: 'Step 5: Regression Equation',
        content: (
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded p-4 border-2 border-purple-300">
              <div className="font-bold mb-2">Final Regression Equation:</div>
              <div className="bg-white rounded p-3 font-mono text-sm">
                y = {activeIndices.map((idx, i) => 
                  `${regressionCoeffs[idx] >= 0 && i > 0 ? '+' : ''}${regressionCoeffs[idx].toFixed(3)}·x${idx + 1}`
                ).join(' ')} {intercept >= 0 ? '+' : ''}{intercept}
              </div>
              <div className="mt-3 text-xs text-purple-700">
                Where:<br/>
                {activeIndices.map((idx) => (
                  <div key={idx}>x{idx + 1} = {featureNames[idx]}</div>
                ))}
                y = {targetName}
              </div>
            </div>
          </div>
        )
      }
    ];

    return (
      <div className="space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCalculationStep(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                calculationStep === idx
                  ? 'bg-purple-500 text-white shadow-lg scale-105'
                  : calculationStep > idx
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              {calculationStep > idx ? '✓' : idx + 1}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border-2 border-purple-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
              {calculationStep + 1}
            </div>
            <div className="font-bold text-lg text-purple-800">
              {steps[calculationStep].title}
            </div>
          </div>
          {steps[calculationStep].content}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCalculationStep(Math.max(0, calculationStep - 1))}
            disabled={calculationStep === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            ← Previous
          </button>
          <button
            onClick={() => setCalculationStep(Math.min(4, calculationStep + 1))}
            disabled={calculationStep === 4}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next →
          </button>
          {calculationStep === 4 && (
            <button
              onClick={() => setShowPrediction(!showPrediction)}
              className="ml-auto px-6 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transition-all"
            >
              {showPrediction ? 'Hide Predictor' : '🔮 Try Prediction'}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderPredictionTool = () => {
    const activeIndices = getActiveFeatures();
    
    return (
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-300">
        <div className="text-center mb-4">
          <h4 className="text-lg font-bold text-cyan-800">🔮 Real-time Prediction Tool</h4>
          <p className="text-sm text-cyan-600">Adjust feature values and see prediction change</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-4">
          {activeIndices.map(idx => (
            <div key={idx} className="bg-white rounded-lg p-3">
              <label className="text-sm font-bold text-blue-700 mb-2 block">
                {featureNames[idx]} = {inputValues[idx].toFixed(1)}
              </label>
              <Slider
                value={[inputValues[idx]]}
                onValueChange={(val) => {
                  const newValues = [...inputValues];
                  newValues[idx] = val[0];
                  setInputValues(newValues);
                }}
                min={0}
                max={10}
                step={0.1}
              />
              <div className="text-xs text-slate-500 mt-1">
                mean: {featureMeans[idx]}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="font-bold text-sm text-slate-700 mb-2">Calculation Process:</div>
          <div className="font-mono text-xs space-y-1 text-slate-600">
            {activeIndices.map((idx, i) => (
              <div key={idx}>
                {i === 0 ? 'y = ' : '  + '}
                {regressionCoeffs[idx].toFixed(3)} × {inputValues[idx].toFixed(1)} = {(regressionCoeffs[idx] * inputValues[idx]).toFixed(3)}
              </div>
            ))}
            <div>  + {intercept.toFixed(3)} (intercept)</div>
            <div className="border-t pt-1 mt-2 font-bold text-slate-800">
              = {calculatePrediction()}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg p-4 text-white text-center">
          <div className="text-sm font-medium mb-1">Predicted {targetName}</div>
          <div className="text-3xl font-bold">{calculatePrediction()} cm</div>
        </div>

        <div className="mt-3 bg-amber-50 rounded p-2 border-l-4 border-amber-400">
          <div className="text-xs text-amber-700">
            💡 Try changing input values and observe how prediction changes in real-time!
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-blue-800 mb-2">🌺 Iris Regression Calculator</h3>
        <p className="text-sm text-blue-600">Complete calculation flow from data to model</p>
      </div>

      {renderFeatureSelector()}

      <div className="mt-6">
        {renderCalculationSteps()}
      </div>

      {showPrediction && (
        <div className="mt-6">
          {renderPredictionTool()}
        </div>
      )}

      <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg p-3">
        <div className="text-xs text-blue-700">
          <strong>💡 Interactive Tips:</strong><br/>
          • Click feature cards to select/deselect features<br/>
          • Use step buttons to view complete calculation flow<br/>
          • Click "Try Prediction" in final step to open real-time prediction tool<br/>
          • Drag sliders to change input values and see prediction update instantly
        </div>
      </div>
    </div>
  );
}
