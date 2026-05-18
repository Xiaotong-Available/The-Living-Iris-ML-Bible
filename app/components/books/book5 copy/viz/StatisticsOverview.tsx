'use client';
import { useState } from 'react';

export default function StatisticsOverview() {
  const [activeTab, setActiveTab] = useState<'descriptive' | 'inferential'>('descriptive');

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 my-6 shadow-lg text-white">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mb-2">📊 统计学概览</h3>
        <p className="text-slate-300 text-sm">Statistics Overview</p>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveTab('descriptive')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
            activeTab === 'descriptive'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <div className="text-lg mb-1">📈 描述统计</div>
          <div className="text-xs opacity-80">Descriptive Statistics</div>
        </button>
        <button
          onClick={() => setActiveTab('inferential')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
            activeTab === 'inferential'
              ? 'bg-purple-600 text-white shadow-lg'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <div className="text-lg mb-1">🔬 推断统计</div>
          <div className="text-xs opacity-80">Inferential Statistics</div>
        </button>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-5">
        <h4 className="text-lg font-semibold mb-3">
          {activeTab === 'descriptive' ? '📈 描述统计学' : '🔬 推断统计学'}
        </h4>
        
        <p className="text-slate-300 mb-4">
          {activeTab === 'descriptive' 
            ? '描述统计用于总结和描述数据的基本特征，帮助我们理解数据的分布、集中趋势和离散程度。'
            : '推断统计用于从样本数据推断总体特征，包括参数估计、假设检验等方法。'}
        </p>

        <div className="space-y-3">
          <div className="text-sm font-medium text-slate-400 mb-2">主要方法：</div>
          {activeTab === 'descriptive' ? (
            <>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">📊</span>
                <div>
                  <div className="font-medium">数据可视化</div>
                  <div className="text-xs text-slate-400">直方图、散点图、箱线图</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">📍</span>
                <div>
                  <div className="font-medium">集中趋势</div>
                  <div className="text-xs text-slate-400">均值、中位数、众数</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">📏</span>
                <div>
                  <div className="font-medium">离散程度</div>
                  <div className="text-xs text-slate-400">方差、标准差、四分位距</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">📐</span>
                <div>
                  <div className="font-medium">分布形状</div>
                  <div className="text-xs text-slate-400">偏度、峰度</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="font-medium">参数估计</div>
                  <div className="text-xs text-slate-400">点估计、区间估计</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">🔍</span>
                <div>
                  <div className="font-medium">假设检验</div>
                  <div className="text-xs text-slate-400">t检验、F检验、卡方检验</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">📈</span>
                <div>
                  <div className="font-medium">回归分析</div>
                  <div className="text-xs text-slate-400">线性回归、逻辑回归</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                <span className="text-2xl">🎲</span>
                <div>
                  <div className="font-medium">方差分析</div>
                  <div className="text-xs text-slate-400">ANOVA、MANOVA</div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-5 p-4 bg-slate-600/30 rounded-lg border border-slate-500/30">
          <div className="flex items-start gap-2">
            <span className="text-xl">💡</span>
            <div className="text-sm text-slate-300">
              {activeTab === 'descriptive' 
                ? '描述统计是数据分析的第一步，通过图表和统计量快速了解数据特征。'
                : '推断统计帮助我们从样本推广到总体，做出科学决策和预测。'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
