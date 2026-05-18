'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type LoopMode = 'string' | 'list' | 'range';

export default function ForLoopAnimator() {
  const [loopMode, setLoopMode] = useState<LoopMode>('string');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [speed, setSpeed] = useState(800);
  const [customString, setCustomString] = useState('Python is FUN!');
  const [customList, setCustomList] = useState('apple,banana,cherry');
  const [rangeStart, setRangeStart] = useState(0);
  const [rangeEnd, setRangeEnd] = useState(5);
  const [output, setOutput] = useState<string[]>([]);

  const getSequence = () => {
    switch (loopMode) {
      case 'string':
        return customString.split('');
      case 'list':
        return customList.split(',').map(s => s.trim()).filter(s => s);
      case 'range':
        return Array.from({ length: rangeEnd - rangeStart }, (_, i) => (rangeStart + i).toString());
      default:
        return [];
    }
  };

  const sequence = getSequence();

  const runLoop = async () => {
    setIsPlaying(true);
    setOutput([]);
    
    for (let i = 0; i < sequence.length; i++) {
      setCurrentIndex(i);
      setOutput(prev => [...prev, sequence[i]]);
      await new Promise(resolve => setTimeout(resolve, speed));
    }
    
    setCurrentIndex(-1);
    setIsPlaying(false);
  };

  const reset = () => {
    setCurrentIndex(-1);
    setOutput([]);
    setIsPlaying(false);
  };

  const getCode = () => {
    switch (loopMode) {
      case 'string':
        return `x_string = '${customString}'

for char in x_string:
    print(char)`;
      case 'list':
        return `fruits = [${customList.split(',').map(s => `'${s.trim()}'`).join(', ')}]

for fruit in fruits:
    print(fruit)`;
      case 'range':
        return `for i in range(${rangeStart}, ${rangeEnd}):
    print(i)`;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Mode Selection */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setLoopMode('string');
            reset();
          }}
          disabled={isPlaying}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            loopMode === 'string'
              ? 'bg-cyan-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          🔤 遍历字符串
        </button>
        <button
          onClick={() => {
            setLoopMode('list');
            reset();
          }}
          disabled={isPlaying}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            loopMode === 'list'
              ? 'bg-cyan-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          📋 遍历列表
        </button>
        <button
          onClick={() => {
            setLoopMode('range');
            reset();
          }}
          disabled={isPlaying}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            loopMode === 'range'
              ? 'bg-cyan-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          🔢 遍历范围
        </button>
      </div>

      {/* Configuration */}
      <div className="mb-6 bg-slate-50 border border-slate-200 rounded-lg p-4">
        {loopMode === 'string' && (
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              字符串内容：
            </label>
            <input
              type="text"
              value={customString}
              onChange={(e) => {
                setCustomString(e.target.value);
                reset();
              }}
              disabled={isPlaying}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        )}

        {loopMode === 'list' && (
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              列表项（用逗号分隔）：
            </label>
            <input
              type="text"
              value={customList}
              onChange={(e) => {
                setCustomList(e.target.value);
                reset();
              }}
              disabled={isPlaying}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="item1,item2,item3"
            />
          </div>
        )}

        {loopMode === 'range' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                起始值：
              </label>
              <input
                type="number"
                value={rangeStart}
                onChange={(e) => {
                  setRangeStart(Number(e.target.value));
                  reset();
                }}
                disabled={isPlaying}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                结束值（不包含）：
              </label>
              <input
                type="number"
                value={rangeEnd}
                onChange={(e) => {
                  setRangeEnd(Number(e.target.value));
                  reset();
                }}
                disabled={isPlaying}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={runLoop}
          disabled={isPlaying || sequence.length === 0}
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-300 text-white rounded-lg transition-colors"
        >
          {isPlaying ? '执行中...' : '▶️ 开始循环'}
        </button>
        <button
          onClick={reset}
          className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition-colors"
        >
          🔄 重置
        </button>
        <div className="ml-auto flex items-center gap-2">
          <label className="text-sm text-slate-600">速度：</label>
          <input
            type="range"
            min="300"
            max="1500"
            step="200"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-32"
          />
          <span className="text-sm text-slate-600">{((1800 - speed) / 300).toFixed(1)}x</span>
        </div>
      </div>

      {/* Animation Area */}
      <div className="mb-6 bg-slate-900 rounded-lg p-6">
        <div className="text-sm font-semibold text-slate-400 mb-4">
          循环执行过程（共 {sequence.length} 次迭代）：
        </div>
        
        {/* Sequence Display */}
        <div className="flex flex-wrap gap-2 mb-4">
          {sequence.map((item, idx) => (
            <motion.div
              key={idx}
              animate={{
                scale: currentIndex === idx ? 1.2 : 1,
                backgroundColor: currentIndex === idx ? '#0891b2' : 
                                 idx < currentIndex ? '#10b981' : '#1e293b',
                borderColor: currentIndex === idx ? '#06b6d4' : '#475569'
              }}
              className="px-4 py-2 rounded-lg border-2 transition-colors"
            >
              <div className="text-xs text-slate-400 mb-1">
                {loopMode === 'range' ? `i[${idx}]` : `[${idx}]`}
              </div>
              <div className="text-sm font-mono font-semibold text-white">
                {item}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current Iteration Info */}
        <AnimatePresence>
          {currentIndex >= 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-cyan-900/30 border border-cyan-500 rounded-lg p-4"
            >
              <div className="flex items-center gap-4">
                <div className="text-cyan-400 text-2xl">🔄</div>
                <div>
                  <div className="text-sm text-slate-300">
                    当前迭代: <span className="text-cyan-400 font-mono font-semibold">第 {currentIndex + 1} 次</span>
                  </div>
                  <div className="text-sm text-slate-300">
                    循环变量值: <span className="text-green-400 font-mono font-semibold">{sequence[currentIndex]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Output Display */}
      <div className="mb-6 grid md:grid-cols-2 gap-6">
        {/* Code */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="text-xs text-slate-400 mb-2">Python代码：</div>
          <pre className="text-sm font-mono text-slate-100 whitespace-pre-wrap">
            {getCode()}
          </pre>
        </div>

        {/* Output */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="text-xs text-slate-400 mb-2">输出结果：</div>
          <div className="space-y-1">
            <AnimatePresence>
              {output.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm font-mono text-green-400"
                >
                  {item}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Loop Mechanics */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">🔁 循环机制</div>
          <div className="text-xs text-slate-700 space-y-1">
            <p><strong>迭代变量：</strong>依次获取序列中的每个元素</p>
            <p><strong>循环体：</strong>对每个元素执行相同操作</p>
            <p><strong>自动终止：</strong>遍历完所有元素后结束</p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">📊 当前状态</div>
          <div className="text-xs text-slate-700 space-y-1">
            <p><strong>序列长度：</strong>{sequence.length}</p>
            <p><strong>已执行：</strong>{output.length} 次</p>
            <p><strong>剩余：</strong>{Math.max(0, sequence.length - output.length)} 次</p>
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-sm font-semibold text-slate-900 mb-2">⚡ 性能优势</div>
          <div className="text-xs text-slate-700 space-y-1">
            <p><strong>简洁：</strong>无需手动管理索引</p>
            <p><strong>安全：</strong>不会越界访问</p>
            <p><strong>可读：</strong>代码意图清晰</p>
          </div>
        </div>
      </div>

      {/* Educational Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-indigo-50 border border-indigo-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-indigo-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">for循环核心概念</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>遍历序列：</strong>for循环的本质是遍历可迭代对象（字符串、列表、元组、字典等）</p>
              <p>• <strong>循环变量：</strong>每次迭代，循环变量会自动更新为下一个元素</p>
              <p>• <strong>range()函数：</strong>生成数字序列，常用于需要执行固定次数的循环</p>
              <p>• <strong>enumerate()：</strong>同时获取索引和值，如 <code className="px-1 bg-white rounded">for i, val in enumerate(list)</code></p>
              <p>• <strong>zip()：</strong>并行遍历多个序列，如 <code className="px-1 bg-white rounded">for a, b in zip(list1, list2)</code></p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
