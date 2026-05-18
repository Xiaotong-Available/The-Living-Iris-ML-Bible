'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface VersionInfo {
  lib: string;
  version: string;
  minPython: string;
  dependencies: { [key: string]: string };
}

const versionData: VersionInfo[] = [
  {
    lib: 'NumPy',
    version: '1.23.5',
    minPython: '3.8',
    dependencies: {},
  },
  {
    lib: 'SciPy',
    version: '1.10.0',
    minPython: '3.8',
    dependencies: { NumPy: '≥1.19.5' },
  },
  {
    lib: 'Matplotlib',
    version: '3.4.3',
    minPython: '3.7',
    dependencies: { NumPy: '≥1.16' },
  },
  {
    lib: 'Pandas',
    version: '1.5.3',
    minPython: '3.8',
    dependencies: { NumPy: '≥1.20.3' },
  },
  {
    lib: 'Statsmodels',
    version: '0.13.5',
    minPython: '3.7',
    dependencies: { NumPy: '≥1.17', Pandas: '≥0.25', SciPy: '≥1.3' },
  },
  {
    lib: 'Scikit-Learn',
    version: '1.2.1',
    minPython: '3.8',
    dependencies: { NumPy: '≥1.17.3', SciPy: '≥1.3.2' },
  },
];

const compatibilityMatrix = [
  { numpy: '1.23.5', scipy: '✓', pandas: '✓', matplotlib: '✓', sklearn: '✓', statsmodels: '✓' },
  { numpy: '1.21.0', scipy: '✓', pandas: '✓', matplotlib: '✓', sklearn: '✓', statsmodels: '✓' },
  { numpy: '1.19.0', scipy: '✓', pandas: '⚠', matplotlib: '✓', sklearn: '✓', statsmodels: '✓' },
  { numpy: '1.16.0', scipy: '⚠', pandas: '✗', matplotlib: '✓', sklearn: '⚠', statsmodels: '⚠' },
];

export default function VersionCompatibilityMatrix() {
  const [selectedLib, setSelectedLib] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'dependencies' | 'compatibility'>('dependencies');

  const libColors: { [key: string]: string } = {
    NumPy: 'from-cyan-500 to-teal-500',
    SciPy: 'from-blue-500 to-cyan-500',
    Matplotlib: 'from-teal-500 to-green-500',
    Pandas: 'from-green-500 to-emerald-500',
    Statsmodels: 'from-emerald-500 to-lime-500',
    'Scikit-Learn': 'from-lime-500 to-yellow-500',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900">版本兼容性分析</h3>
        <div className="flex gap-2 bg-slate-100 rounded-lg p-1 border border-slate-200">
          <button
            onClick={() => setViewMode('dependencies')}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              viewMode === 'dependencies'
                ? 'bg-cyan-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            依赖关系
          </button>
          <button
            onClick={() => setViewMode('compatibility')}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              viewMode === 'compatibility'
                ? 'bg-cyan-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            兼容性矩阵
          </button>
        </div>
      </div>

      {/* Dependencies View */}
      {viewMode === 'dependencies' && (
        <div className="space-y-4">
          {versionData.map((lib) => {
            const isSelected = selectedLib === lib.lib;
            const hasDeps = Object.keys(lib.dependencies).length > 0;

            return (
              <motion.div
                key={lib.lib}
                layout
                onClick={() => setSelectedLib(isSelected ? null : lib.lib)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-cyan-500 bg-cyan-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${libColors[lib.lib]}`} />
                    <div>
                      <div className="text-slate-900 font-semibold">{lib.lib}</div>
                      <div className="text-xs text-slate-600">
                        v{lib.version} · Python {lib.minPython}+
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {hasDeps ? (
                      <span className="text-xs px-2 py-1 bg-yellow-50 text-yellow-700 rounded border border-yellow-200">
                        {Object.keys(lib.dependencies).length} 个依赖
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded border border-green-200">
                        核心库
                      </span>
                    )}
                    <motion.svg
                      className="w-5 h-5 text-slate-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      animate={{ rotate: isSelected ? 180 : 0 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </div>
                </div>

                {isSelected && hasDeps && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-slate-200"
                  >
                    <div className="text-sm text-slate-600 mb-3">依赖关系：</div>
                    <div className="space-y-2">
                      {Object.entries(lib.dependencies).map(([dep, version]) => (
                        <div
                          key={dep}
                          className="flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-200"
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${libColors[dep]}`} />
                          <div className="flex-1">
                            <div className="text-slate-900 text-sm">{dep}</div>
                          </div>
                          <div className="text-xs font-mono text-cyan-600">{version}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Compatibility Matrix View */}
      {viewMode === 'compatibility' && (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                  NumPy 版本
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-white">SciPy</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-white">Pandas</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-white">Matplotlib</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-white">Sklearn</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-white">Statsmodels</th>
              </tr>
            </thead>
            <tbody>
              {compatibilityMatrix.map((row, idx) => (
                <motion.tr
                  key={row.numpy}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-b border-slate-200 hover:bg-slate-50"
                >
                  <td className="px-4 py-3">
                    <div className="text-sm font-mono text-cyan-600">{row.numpy}</div>
                  </td>
                  {['scipy', 'pandas', 'matplotlib', 'sklearn', 'statsmodels'].map((lib) => {
                    const status = row[lib as keyof typeof row];
                    return (
                      <td key={lib} className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-lg ${
                            status === '✓'
                              ? 'bg-green-100 text-green-600'
                              : status === '⚠'
                              ? 'bg-yellow-100 text-yellow-600'
                              : 'bg-red-100 text-red-600'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-lg">✓</span>
              <span className="text-slate-700">完全兼容</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-600 text-lg">⚠</span>
              <span className="text-slate-700">部分兼容</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-600 text-lg">✗</span>
              <span className="text-slate-700">不兼容</span>
            </div>
          </div>
        </div>
      )}

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-purple-400 text-xl">📚</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">版本依赖的重要性</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong className="text-slate-900">NumPy是基础：</strong>大部分数据科学库都依赖NumPy</p>
              <p>• <strong className="text-slate-900">版本约束：</strong>更新NumPy可能需要同时更新依赖它的库</p>
              <p>• <strong className="text-slate-900">向后兼容：</strong>新版本通常保持API稳定，但也会有breaking changes</p>
              <p>• <strong className="text-slate-900">最佳实践：</strong>使用虚拟环境隔离不同项目的依赖</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
