'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type SetOperation = 'union' | 'intersection' | 'difference_ab' | 'difference_ba';

const SetOperationsDemo = () => {
  const [currentOperation, setCurrentOperation] = useState<SetOperation>('union');
  
  // 定义集合
  const setA = new Set([1, 3, 5]);
  const setB = new Set([2, 4, 6]);
  const setC = new Set([1, 2, 3]);

  const [selectedSets, setSelectedSets] = useState<'AB' | 'AC'>('AB');

  const getSetData = () => {
    if (selectedSets === 'AB') {
      return { set1: setA, set2: setB, name1: 'A', name2: 'B' };
    } else {
      return { set1: setA, set2: setC, name1: 'A', name2: 'C' };
    }
  };

  const { set1, set2, name1, name2 } = getSetData();

  // 计算运算结果
  const calculateResult = (op: SetOperation) => {
    switch (op) {
      case 'union':
        return new Set([...set1, ...set2]);
      case 'intersection':
        return new Set([...set1].filter(x => set2.has(x)));
      case 'difference_ab':
        return new Set([...set1].filter(x => !set2.has(x)));
      case 'difference_ba':
        return new Set([...set2].filter(x => !set1.has(x)));
      default:
        return new Set();
    }
  };

  const result = calculateResult(currentOperation);

  // 判断元素是否在结果中
  const isInResult = (element: number) => result.has(element);
  const isInSet1 = (element: number) => set1.has(element);
  const isInSet2 = (element: number) => set2.has(element);

  const allElements = [...new Set([...set1, ...set2])].sort();

  const getOperationInfo = () => {
    switch (currentOperation) {
      case 'union':
        return {
          symbol: '∪',
          name: '并集',
          description: `${name1} ∪ ${name2} = 所有属于${name1}或${name2}的元素`,
          formula: `{x | x ∈ ${name1} or x ∈ ${name2}}`
        };
      case 'intersection':
        return {
          symbol: '∩',
          name: '交集',
          description: `${name1} ∩ ${name2} = 同时属于${name1}和${name2}的元素`,
          formula: `{x | x ∈ ${name1} and x ∈ ${name2}}`
        };
      case 'difference_ab':
        return {
          symbol: '-',
          name: '差集',
          description: `${name1} - ${name2} = 属于${name1}但不属于${name2}的元素`,
          formula: `{x | x ∈ ${name1} and x ∉ ${name2}}`
        };
      case 'difference_ba':
        return {
          symbol: '-',
          name: '差集',
          description: `${name2} - ${name1} = 属于${name2}但不属于${name1}的元素`,
          formula: `{x | x ∈ ${name2} and x ∉ ${name1}}`
        };
    }
  };

  const opInfo = getOperationInfo();

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          集合运算：韦恩图可视化
        </h3>
        <p className="text-slate-600">
          通过韦恩图直观理解集合的并集、交集和差集
        </p>
      </div>

      {/* 集合选择 */}
      <div className="mb-6 p-4 bg-slate-50 rounded-lg">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setSelectedSets('AB')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedSets === 'AB'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            集合 A 和 B
          </button>
          <button
            onClick={() => setSelectedSets('AC')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedSets === 'AC'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            集合 A 和 C
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 p-3 rounded">
            <div className="font-semibold text-blue-900 mb-2">集合 {name1}</div>
            <div className="font-mono text-blue-700">{`{${[...set1].join(', ')}}`}</div>
            <div className="text-xs text-slate-600 mt-1">
              {selectedSets === 'AB' ? '奇数集合' : '奇数集合'}
            </div>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <div className="font-semibold text-green-900 mb-2">集合 {name2}</div>
            <div className="font-mono text-green-700">{`{${[...set2].join(', ')}}`}</div>
            <div className="text-xs text-slate-600 mt-1">
              {selectedSets === 'AB' ? '偶数集合' : '小于4的数'}
            </div>
          </div>
        </div>
      </div>

      {/* 运算选择 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => setCurrentOperation('union')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            currentOperation === 'union'
              ? 'bg-cyan-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          并集 ∪
        </button>
        <button
          onClick={() => setCurrentOperation('intersection')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            currentOperation === 'intersection'
              ? 'bg-cyan-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          交集 ∩
        </button>
        <button
          onClick={() => setCurrentOperation('difference_ab')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            currentOperation === 'difference_ab'
              ? 'bg-cyan-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          差集 {name1} - {name2}
        </button>
        <button
          onClick={() => setCurrentOperation('difference_ba')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            currentOperation === 'difference_ba'
              ? 'bg-cyan-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          差集 {name2} - {name1}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 韦恩图 */}
        <div className="flex flex-col items-center justify-center bg-slate-50 p-6 rounded-lg">
          <svg width="300" height="200" className="overflow-visible">
            <defs>
              <clipPath id="circleA">
                <circle cx="120" cy="100" r="60" />
              </clipPath>
              <clipPath id="circleB">
                <circle cx="180" cy="100" r="60" />
              </clipPath>
            </defs>

            {/* 韦恩图圆圈 */}
            <motion.circle
              cx="120"
              cy="100"
              r="60"
              fill={
                currentOperation === 'union' || currentOperation === 'difference_ab'
                  ? 'rgba(59, 130, 246, 0.3)'
                  : 'rgba(59, 130, 246, 0.1)'
              }
              stroke="#3b82f6"
              strokeWidth="2"
              animate={{
                fill:
                  currentOperation === 'union' || currentOperation === 'difference_ab'
                    ? 'rgba(59, 130, 246, 0.3)'
                    : 'rgba(59, 130, 246, 0.1)'
              }}
            />
            
            <motion.circle
              cx="180"
              cy="100"
              r="60"
              fill={
                currentOperation === 'union' || currentOperation === 'difference_ba'
                  ? 'rgba(34, 197, 94, 0.3)'
                  : 'rgba(34, 197, 94, 0.1)'
              }
              stroke="#22c55e"
              strokeWidth="2"
              animate={{
                fill:
                  currentOperation === 'union' || currentOperation === 'difference_ba'
                    ? 'rgba(34, 197, 94, 0.3)'
                    : 'rgba(34, 197, 94, 0.1)'
              }}
            />

            {/* 交集区域 */}
            {currentOperation === 'intersection' && (
              <motion.ellipse
                cx="150"
                cy="100"
                rx="30"
                ry="60"
                fill="rgba(147, 51, 234, 0.4)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}

            {/* 标签 */}
            <text x="100" y="100" fontSize="20" fill="#1e40af" fontWeight="bold" textAnchor="middle">
              {name1}
            </text>
            <text x="200" y="100" fontSize="20" fill="#15803d" fontWeight="bold" textAnchor="middle">
              {name2}
            </text>

            {/* 元素显示 */}
            {[...set1].map((elem, i) => (
              <motion.text
                key={`a-${elem}`}
                x={110}
                y={80 + i * 15}
                fontSize="12"
                fill={isInResult(elem) ? '#1e40af' : '#94a3b8'}
                fontWeight={isInResult(elem) ? 'bold' : 'normal'}
                animate={{
                  scale: isInResult(elem) ? 1.2 : 1,
                  fill: isInResult(elem) ? '#1e40af' : '#94a3b8'
                }}
              >
                {elem}
              </motion.text>
            ))}

            {[...set2].filter(e => !set1.has(e)).map((elem, i) => (
              <motion.text
                key={`b-${elem}`}
                x={190}
                y={80 + i * 15}
                fontSize="12"
                fill={isInResult(elem) ? '#15803d' : '#94a3b8'}
                fontWeight={isInResult(elem) ? 'bold' : 'normal'}
                animate={{
                  scale: isInResult(elem) ? 1.2 : 1,
                  fill: isInResult(elem) ? '#15803d' : '#94a3b8'
                }}
              >
                {elem}
              </motion.text>
            ))}
          </svg>
        </div>

        {/* 运算信息 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-cyan-900 mb-2">
              {opInfo.name} {opInfo.symbol}
            </h4>
            <p className="text-sm text-slate-700 mb-3">{opInfo.description}</p>
            <div className="bg-white p-3 rounded font-mono text-sm">
              {opInfo.formula}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-green-900 mb-3">运算结果</h4>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentOperation + selectedSets}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-4 rounded"
              >
                <div className="font-mono text-2xl text-green-700 text-center">
                  {result.size > 0 ? `{${[...result].join(', ')}}` : '∅'}
                </div>
                <div className="text-xs text-slate-600 text-center mt-2">
                  {result.size === 0 ? '空集' : `包含 ${result.size} 个元素`}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-purple-900 mb-2">元素详情</h4>
            <div className="space-y-2 text-xs">
              {allElements.map(elem => (
                <div
                  key={elem}
                  className={`flex items-center gap-2 p-2 rounded ${
                    isInResult(elem) ? 'bg-purple-100' : 'bg-white'
                  }`}
                >
                  <span className="font-mono font-bold w-6">{elem}</span>
                  <span className="text-slate-600">
                    {isInSet1(elem) && `∈ ${name1}`}
                    {isInSet1(elem) && isInSet2(elem) && ', '}
                    {isInSet2(elem) && `∈ ${name2}`}
                  </span>
                  {isInResult(elem) && (
                    <span className="ml-auto text-purple-700 font-semibold">✓ 在结果中</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 集合运算：</strong>
        集合是数学和计算机科学的基础概念。并集、交集、差集是三种基本运算，
        它们在数据处理、关系建模和逻辑推理中有广泛应用。
      </div>
    </div>
  );
};

export default SetOperationsDemo;
