'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FlowStep = 'start' | 'input' | 'check-positive' | 'positive' | 'check-zero' | 'zero' | 'negative' | 'end';

export default function ConditionalFlowVisualizer() {
  const [inputValue, setInputValue] = useState<string>('5');
  const [currentStep, setCurrentStep] = useState<FlowStep>('start');
  const [isPlaying, setIsPlaying] = useState(false);
  const [result, setResult] = useState<string>('');
  const [speed, setSpeed] = useState(1000);

  const flowSteps: FlowStep[] = ['start', 'input', 'check-positive', 'positive', 'end'];
  
  const getFlowPath = (value: number): FlowStep[] => {
    if (value > 0) {
      return ['start', 'input', 'check-positive', 'positive', 'end'];
    } else if (value === 0) {
      return ['start', 'input', 'check-positive', 'check-zero', 'zero', 'end'];
    } else {
      return ['start', 'input', 'check-positive', 'check-zero', 'negative', 'end'];
    }
  };

  const executeFlow = async () => {
    setIsPlaying(true);
    setResult('');
    const value = parseFloat(inputValue) || 0;
    const path = getFlowPath(value);

    for (let i = 0; i < path.length; i++) {
      setCurrentStep(path[i]);
      
      if (path[i] === 'positive') {
        setResult('x is positive');
      } else if (path[i] === 'zero') {
        setResult('x is zero');
      } else if (path[i] === 'negative') {
        setResult('x is negative');
      }
      
      await new Promise(resolve => setTimeout(resolve, speed));
    }
    
    setIsPlaying(false);
  };

  const reset = () => {
    setCurrentStep('start');
    setResult('');
    setIsPlaying(false);
  };

  const isStepActive = (step: FlowStep) => {
    return currentStep === step;
  };

  const value = parseFloat(inputValue) || 0;
  const flowPath = getFlowPath(value);
  const isStepInPath = (step: FlowStep) => flowPath.includes(step);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Controls */}
      <div className="mb-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              输入数值 x：
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isPlaying}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="输入数字"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={executeFlow}
              disabled={isPlaying}
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-300 text-white rounded-lg transition-colors"
            >
              {isPlaying ? '执行中...' : '开始执行'}
            </button>
            <button
              onClick={reset}
              className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition-colors"
            >
              重置
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="text-sm text-slate-600">执行速度：</label>
          <input
            type="range"
            min="500"
            max="2000"
            step="250"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="flex-1"
          />
          <span className="text-sm text-slate-600">{(2500 - speed) / 500}x</span>
        </div>
      </div>

      {/* Flow Chart */}
      <div className="mb-6 bg-slate-50 border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col items-center space-y-4">
          {/* Start */}
          <motion.div
            animate={{
              scale: isStepActive('start') ? 1.1 : 1,
              borderColor: isStepActive('start') ? '#0891b2' : '#cbd5e1'
            }}
            className={`px-6 py-3 rounded-full border-2 ${
              isStepActive('start') ? 'bg-cyan-50' : 'bg-white'
            }`}
          >
            <div className="text-sm font-semibold text-slate-900">开始</div>
          </motion.div>

          <div className="w-0.5 h-8 bg-slate-300" />

          {/* Input */}
          <motion.div
            animate={{
              scale: isStepActive('input') ? 1.05 : 1,
              borderColor: isStepActive('input') ? '#0891b2' : '#cbd5e1'
            }}
            className={`px-6 py-3 border-2 rounded-lg ${
              isStepActive('input') ? 'bg-cyan-50' : 'bg-white'
            }`}
          >
            <div className="text-sm font-semibold text-slate-900">输入: x = {value}</div>
          </motion.div>

          <div className="w-0.5 h-8 bg-slate-300" />

          {/* First Condition */}
          <motion.div
            animate={{
              scale: isStepActive('check-positive') ? 1.05 : 1,
              borderColor: isStepActive('check-positive') ? '#0891b2' : '#cbd5e1'
            }}
            className={`px-6 py-3 border-2 rounded-lg transform rotate-45 ${
              isStepActive('check-positive') ? 'bg-yellow-50' : 'bg-white'
            }`}
          >
            <div className="text-sm font-semibold text-slate-900 transform -rotate-45">
              x &gt; 0?
            </div>
          </motion.div>

          {/* Branch */}
          <div className="flex items-start gap-8 w-full justify-center">
            {/* Yes Branch - Positive */}
            <div className="flex flex-col items-center space-y-4">
              <div className={`text-xs font-semibold px-2 py-1 rounded ${
                value > 0 ? 'text-green-600 bg-green-50' : 'text-slate-400'
              }`}>
                是 (True)
              </div>
              <div className="w-0.5 h-8 bg-slate-300" />
              <motion.div
                animate={{
                  scale: isStepActive('positive') ? 1.05 : 1,
                  borderColor: isStepActive('positive') ? '#10b981' : '#cbd5e1',
                  opacity: isStepInPath('positive') ? 1 : 0.3
                }}
                className={`px-6 py-3 border-2 rounded-lg ${
                  isStepActive('positive') ? 'bg-green-50' : 'bg-white'
                }`}
              >
                <div className="text-sm font-semibold text-green-600">
                  x is positive
                </div>
              </motion.div>
            </div>

            {/* No Branch - Continue */}
            <div className="flex flex-col items-center space-y-4">
              <div className={`text-xs font-semibold px-2 py-1 rounded ${
                value <= 0 ? 'text-red-600 bg-red-50' : 'text-slate-400'
              }`}>
                否 (False)
              </div>
              <div className="w-0.5 h-8 bg-slate-300" />
              
              {/* Second Condition */}
              <motion.div
                animate={{
                  scale: isStepActive('check-zero') ? 1.05 : 1,
                  borderColor: isStepActive('check-zero') ? '#0891b2' : '#cbd5e1',
                  opacity: isStepInPath('check-zero') ? 1 : 0.3
                }}
                className={`px-6 py-3 border-2 rounded-lg transform rotate-45 ${
                  isStepActive('check-zero') ? 'bg-yellow-50' : 'bg-white'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900 transform -rotate-45">
                  x == 0?
                </div>
              </motion.div>

              <div className="flex items-start gap-8">
                {/* Zero */}
                <div className="flex flex-col items-center space-y-4">
                  <div className={`text-xs font-semibold px-2 py-1 rounded ${
                    value === 0 ? 'text-green-600 bg-green-50' : 'text-slate-400'
                  }`}>
                    是
                  </div>
                  <div className="w-0.5 h-8 bg-slate-300" />
                  <motion.div
                    animate={{
                      scale: isStepActive('zero') ? 1.05 : 1,
                      borderColor: isStepActive('zero') ? '#f59e0b' : '#cbd5e1',
                      opacity: isStepInPath('zero') ? 1 : 0.3
                    }}
                    className={`px-6 py-3 border-2 rounded-lg ${
                      isStepActive('zero') ? 'bg-amber-50' : 'bg-white'
                    }`}
                  >
                    <div className="text-sm font-semibold text-amber-600">
                      x is zero
                    </div>
                  </motion.div>
                </div>

                {/* Negative */}
                <div className="flex flex-col items-center space-y-4">
                  <div className={`text-xs font-semibold px-2 py-1 rounded ${
                    value < 0 ? 'text-red-600 bg-red-50' : 'text-slate-400'
                  }`}>
                    否
                  </div>
                  <div className="w-0.5 h-8 bg-slate-300" />
                  <motion.div
                    animate={{
                      scale: isStepActive('negative') ? 1.05 : 1,
                      borderColor: isStepActive('negative') ? '#ef4444' : '#cbd5e1',
                      opacity: isStepInPath('negative') ? 1 : 0.3
                    }}
                    className={`px-6 py-3 border-2 rounded-lg ${
                      isStepActive('negative') ? 'bg-red-50' : 'bg-white'
                    }`}
                  >
                    <div className="text-sm font-semibold text-red-600">
                      x is negative
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-0.5 h-8 bg-slate-300" />

          {/* End */}
          <motion.div
            animate={{
              scale: isStepActive('end') ? 1.1 : 1,
              borderColor: isStepActive('end') ? '#0891b2' : '#cbd5e1'
            }}
            className={`px-6 py-3 rounded-full border-2 ${
              isStepActive('end') ? 'bg-cyan-50' : 'bg-white'
            }`}
          >
            <div className="text-sm font-semibold text-slate-900">结束</div>
          </motion.div>
        </div>
      </div>

      {/* Result Display */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <div className="text-sm font-semibold text-slate-900">执行结果：</div>
                <div className="text-lg font-mono text-green-600">{result}</div>
                <div className="text-xs text-slate-600 mt-1">
                  绝对值: |{value}| = {Math.abs(value)}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Code Display */}
      <div className="bg-slate-900 rounded-lg p-4">
        <div className="text-xs text-slate-400 mb-2">Python代码：</div>
        <pre className="text-sm font-mono text-slate-100">
          {`x = ${value}  # 用户输入

if x > 0:
    print("x is positive")
elif x == 0:
    print("x is zero")
else:
    print("x is negative")`}
        </pre>
      </div>

      {/* Educational Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-blue-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">条件语句执行流程</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>顺序检查：</strong>条件从上到下依次检查，找到第一个为真的条件就执行</p>
              <p>• <strong>互斥执行：</strong>if-elif-else结构中，最多只有一个分支会被执行</p>
              <p>• <strong>短路特性：</strong>一旦某个条件为真，后续条件不再检查</p>
              <p>• <strong>else作用：</strong>当所有if和elif条件都为假时，才执行else块</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
