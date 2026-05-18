'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const libraries = [
  { name: 'scipy', version: '1.10.0', color: 'from-blue-500 to-cyan-500', icon: '🔬' },
  { name: 'numpy', version: '1.23.5', color: 'from-cyan-500 to-teal-500', icon: '🔢' },
  { name: 'matplotlib', version: '3.4.3', color: 'from-teal-500 to-green-500', icon: '📊' },
  { name: 'pandas', version: '1.5.3', color: 'from-green-500 to-emerald-500', icon: '🐼' },
  { name: 'statsmodels', version: '0.13.5', color: 'from-emerald-500 to-lime-500', icon: '📈' },
  { name: 'sklearn', version: '1.2.1', color: 'from-lime-500 to-yellow-500', icon: '🤖' },
];

export default function LibraryVersionChecker() {
  const [selectedLib, setSelectedLib] = useState<string | null>(null);
  const [checking, setChecking] = useState<string | null>(null);
  const [checkedLibs, setCheckedLibs] = useState<Set<string>>(new Set());

  const handleCheck = (libName: string) => {
    setChecking(libName);
    
    setTimeout(() => {
      setSelectedLib(libName);
      setCheckedLibs(prev => new Set(prev).add(libName));
      setChecking(null);
    }, 800);
  };

  const handleCheckAll = () => {
    let delay = 0;
    libraries.forEach((lib) => {
      setTimeout(() => {
        setChecking(lib.name);
        setTimeout(() => {
          setSelectedLib(lib.name);
          setCheckedLibs(prev => new Set(prev).add(lib.name));
          setChecking(null);
        }, 600);
      }, delay);
      delay += 700;
    });
  };

  const handleReset = () => {
    setSelectedLib(null);
    setCheckedLibs(new Set());
    setChecking(null);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Control Panel */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-slate-600">
          点击库名检查版本 · 已检查 {checkedLibs.size}/{libraries.length}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCheckAll}
            disabled={checking !== null}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm rounded-lg transition-colors"
          >
            检查全部
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm rounded-lg transition-colors"
          >
            重置
          </button>
        </div>
      </div>

      {/* Library Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {libraries.map((lib) => {
          const isChecking = checking === lib.name;
          const isChecked = checkedLibs.has(lib.name);
          const isSelected = selectedLib === lib.name;

          return (
            <motion.button
              key={lib.name}
              onClick={() => !isChecking && handleCheck(lib.name)}
              disabled={isChecking}
              className={`relative p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-cyan-500 bg-cyan-50'
                  : isChecked
                  ? 'border-slate-300 bg-slate-50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
              whileHover={{ scale: isChecking ? 1 : 1.02 }}
              whileTap={{ scale: isChecking ? 1 : 0.98 }}
            >
              {/* Library Icon and Name */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{lib.icon}</span>
                <span className="text-slate-900 font-mono font-semibold">{lib.name}</span>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-2">
                {isChecking ? (
                  <motion.div
                    className="w-3 h-3 rounded-full bg-yellow-400"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  />
                ) : isChecked ? (
                  <motion.div
                    className="w-3 h-3 rounded-full bg-green-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                ) : (
                  <div className="w-3 h-3 rounded-full border-2 border-slate-600" />
                )}
                <span className="text-xs text-slate-600">
                  {isChecking ? '检查中...' : isChecked ? '已检查' : '未检查'}
                </span>
              </div>

              {/* Version Badge */}
              {isChecked && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-2 px-2 py-1 bg-gradient-to-r ${lib.color} rounded text-white text-xs font-mono`}
                >
                  v{lib.version}
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Code Display */}
      <AnimatePresence mode="wait">
        {selectedLib && (
          <motion.div
            key={selectedLib}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-slate-600">Python Code</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-sm"
              >
                <code>
                  <span className="text-purple-600">import</span>{' '}
                  <span className="text-cyan-600">{selectedLib}</span>
                  {'\n'}
                  <span className="text-purple-600">print</span>
                  <span className="text-slate-600">(</span>
                  <span className="text-green-600">'{selectedLib}: %s'</span>
                  {' '}
                  <span className="text-purple-600">%</span>
                  {' '}
                  <span className="text-cyan-600">{selectedLib}</span>
                  <span className="text-slate-600">.</span>
                  <span className="text-amber-600">__version__</span>
                  <span className="text-slate-600">)</span>
                </code>
              </motion.pre>

              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="text-xs text-slate-600 mb-1">Output:</div>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm text-green-600 font-mono"
                >
                  {selectedLib}: {libraries.find(l => l.name === selectedLib)?.version}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-blue-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm text-slate-700">
              所有Python库都有<code className="px-1.5 py-0.5 bg-slate-100 rounded text-cyan-600 text-xs border border-slate-200">__version__</code>
              属性，通过访问这个属性可以获取当前安装的版本号。这对于：
            </div>
            <ul className="mt-2 space-y-1 text-xs text-slate-600">
              <li>• 确保代码在正确的库版本上运行</li>
              <li>• 排查版本相关的兼容性问题</li>
              <li>• 记录项目的依赖环境</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
