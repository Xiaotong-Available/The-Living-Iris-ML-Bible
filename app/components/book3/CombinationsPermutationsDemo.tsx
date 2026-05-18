'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Mode = 'combination' | 'permutation' | 'full_permutation';

const CombinationsPermutationsDemo = () => {
  const [mode, setMode] = useState<Mode>('combination');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const elements = ['A', 'B', 'C'];
  const r = 2; // 选择2个元素

  // 计算组合
  const getCombinations = (arr: string[], r: number): string[][] => {
    if (r === 0) return [[]];
    if (arr.length === 0) return [];
    const [first, ...rest] = arr;
    const withFirst = getCombinations(rest, r - 1).map(c => [first, ...c]);
    const withoutFirst = getCombinations(rest, r);
    return [...withFirst, ...withoutFirst];
  };

  // 计算排列
  const getPermutations = (arr: string[], r: number): string[][] => {
    if (r === 0) return [[]];
    if (arr.length === 0) return [];
    const result: string[][] = [];
    arr.forEach((elem, i) => {
      const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
      const perms = getPermutations(rest, r - 1);
      perms.forEach(perm => result.push([elem, ...perm]));
    });
    return result;
  };

  // 获取当前模式的结果
  const getResults = () => {
    switch (mode) {
      case 'combination':
        return getCombinations(elements, r);
      case 'permutation':
        return getPermutations(elements, r);
      case 'full_permutation':
        return getPermutations(elements, elements.length);
      default:
        return [];
    }
  };

  const results = getResults();

  useEffect(() => {
    if (isPlaying && currentStep < results.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= results.length) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed, results.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const getModeInfo = () => {
    switch (mode) {
      case 'combination':
        return {
          title: '组合 (Combination)',
          description: '从n个元素中选r个，不考虑顺序',
          formula: 'C(n,r) = n! / (r!(n-r)!)',
          count: `C(3,2) = ${results.length}`,
          example: '(A,B) 和 (B,A) 算同一种'
        };
      case 'permutation':
        return {
          title: '排列 (Permutation)',
          description: '从n个元素中选r个，考虑顺序',
          formula: 'P(n,r) = n! / (n-r)!',
          count: `P(3,2) = ${results.length}`,
          example: '(A,B) 和 (B,A) 算两种'
        };
      case 'full_permutation':
        return {
          title: '全排列 (Full Permutation)',
          description: '所有n个元素的排列',
          formula: 'P(n,n) = n!',
          count: `P(3,3) = ${results.length}`,
          example: '所有可能的顺序组合'
        };
    }
  };

  const modeInfo = getModeInfo();

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          组合与排列：顺序的重要性
        </h3>
        <p className="text-slate-600">
          直观理解组合和排列的区别
        </p>
      </div>

      {/* 模式选择 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => handleModeChange('combination')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            mode === 'combination'
              ? 'bg-blue-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          组合 C(3,2)
        </button>
        <button
          onClick={() => handleModeChange('permutation')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            mode === 'permutation'
              ? 'bg-purple-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          排列 P(3,2)
        </button>
        <button
          onClick={() => handleModeChange('full_permutation')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            mode === 'full_permutation'
              ? 'bg-green-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          全排列 P(3,3)
        </button>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentStep >= results.length}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            currentStep >= results.length
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-cyan-600 hover:bg-cyan-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : currentStep >= results.length ? '已完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          {[0.5, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s ? 'bg-cyan-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="ml-auto text-sm text-slate-600">
          已生成: {currentStep} / {results.length}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 结果展示 */}
        <div className="space-y-3">
          <div className={`p-4 rounded-lg ${
            mode === 'combination' ? 'bg-blue-50' :
            mode === 'permutation' ? 'bg-purple-50' : 'bg-green-50'
          }`}>
            <h4 className="font-semibold mb-2">{modeInfo.title}</h4>
            <div className="text-sm text-slate-700 mb-2">{modeInfo.description}</div>
            <div className="font-mono text-xs bg-white p-2 rounded">{modeInfo.formula}</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg max-h-96 overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {results.map((result, idx) => (
                <AnimatePresence key={idx}>
                  {idx < currentStep && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                      className={`p-3 rounded text-center font-mono font-bold ${
                        mode === 'combination' ? 'bg-blue-100 text-blue-800' :
                        mode === 'permutation' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }`}
                    >
                      ({result.join(', ')})
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>
          </div>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-cyan-900 mb-3">基本参数</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">元素集合:</span>
                <span className="font-mono">{`{${elements.join(', ')}}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">元素个数 n:</span>
                <span className="font-mono font-bold">{elements.length}</span>
              </div>
              {mode !== 'full_permutation' && (
                <div className="flex justify-between">
                  <span className="text-slate-600">选择个数 r:</span>
                  <span className="font-mono font-bold">{r}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-600">结果总数:</span>
                <span className="font-mono font-bold text-cyan-700">{results.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-3">核心区别</h4>
            <div className="space-y-2 text-xs">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">组合 (不考虑顺序):</strong>
                <div className="mt-1 text-slate-600">
                  {modeInfo.example}
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">排列 (考虑顺序):</strong>
                <div className="mt-1 text-slate-600">
                  (A,B) ≠ (B,A)，顺序不同算不同结果
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-orange-900 mb-3">公式推导</h4>
            <div className="space-y-2 text-xs">
              <div className="bg-white p-2 rounded font-mono">
                <div>排列: P(n,r) = n!/(n-r)!</div>
                <div className="text-slate-600 mt-1">
                  = {elements.length}!/{mode === 'full_permutation' ? '0!' : `${elements.length - r}!`}
                  {mode !== 'full_permutation' && ` = ${elements.length}×${elements.length - 1}`}
                  {mode === 'full_permutation' && ` = ${elements.length}!`}
                </div>
              </div>
              {mode === 'combination' && (
                <div className="bg-white p-2 rounded font-mono">
                  <div>组合: C(n,r) = P(n,r)/r!</div>
                  <div className="text-slate-600 mt-1">
                    = {getPermutations(elements, r).length}/{r}! = {results.length}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">应用场景</h4>
            <div className="text-xs space-y-2">
              {mode === 'combination' && (
                <div className="bg-white p-2 rounded">
                  <strong>组合应用:</strong>
                  <div className="text-slate-600">彩票选号、委员会选举、抽样调查</div>
                </div>
              )}
              {mode === 'permutation' && (
                <div className="bg-white p-2 rounded">
                  <strong>排列应用:</strong>
                  <div className="text-slate-600">密码排列、比赛排名、座位安排</div>
                </div>
              )}
              {mode === 'full_permutation' && (
                <div className="bg-white p-2 rounded">
                  <strong>全排列应用:</strong>
                  <div className="text-slate-600">任务调度、旅行商问题、字谜游戏</div>
                </div>
              )}
            </div>
          </div>

          {/* 当前生成项 */}
          {currentStep > 0 && currentStep <= results.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-300 p-4 rounded-lg"
            >
              <h4 className="text-sm font-semibold text-orange-900 mb-2">
                当前生成 #{currentStep}
              </h4>
              <div className="text-center font-mono text-2xl font-bold text-orange-700">
                ({results[currentStep - 1].join(', ')})
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 组合数学：</strong>
        组合与排列是计数原理的基础。组合不考虑顺序，排列考虑顺序。
        记住：排列数总是大于等于组合数，因为 C(n,r) = P(n,r) / r!
      </div>
    </div>
  );
};

export default CombinationsPermutationsDemo;
