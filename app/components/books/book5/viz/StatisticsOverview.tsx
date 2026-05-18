'use client';
import { useState } from 'react';

export default function StatisticsOverview() {
  const [activeTab, setActiveTab] = useState<'descriptive' | 'inferential'>('descriptive');

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 my-8 shadow-xl text-white">
      <div className="text-center mb-6">
        <div className="inline-block px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm mb-2">
          🎯 统计学两大工具
        </div>
        <h3 className="text-2xl font-bold">描述统计 vs 推断统计</h3>
        <p className="text-slate-400 mt-2">Descriptive Statistics vs Statistical Inference</p>
      </div>

      {/* Tab buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab('descriptive')}
          className={`px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'descriptive'
              ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          📊 描述统计
        </button>
        <button
          onClick={() => setActiveTab('inferential')}
          className={`px-6 py-3 rounded-xl font-medium transition-all ${
            activeTab === 'inferential'
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          🔮 推断统计
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Description */}
        <div className={`rounded-xl p-6 transition-all ${
          activeTab === 'descriptive' 
            ? 'bg-cyan-500/20 border-2 border-cyan-500/50' 
            : 'bg-purple-500/20 border-2 border-purple-500/50'
        }`}>
          <h4 className={`text-xl font-bold mb-4 ${
            activeTab === 'descriptive' ? 'text-cyan-300' : 'text-purple-300'
          }`}>
            {activeTab === 'descriptive' ? '描述统计 Descriptive Statistics' : '推断统计 Statistical Inference'}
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
                  <span className="text-2xl">📈</span>
                  <div>
                    <div className="font-medium">数据可视化</div>
                    <div className="text-xs text-slate-400">直方图、散点图、箱线图</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <div className="font-medium">集中度量</div>
                    <div className="text-xs text-slate-400">均值、中位数、众数</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">📏</span>
                  <div>
                    <div className="font-medium">离散度量</div>
                    <div className="text-xs text-slate-400">方差、标准差、极差、四分位距</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">🔗</span>
                  <div>
                    <div className="font-medium">关联度量</div>
                    <div className="text-xs text-slate-400">协方差、相关系数</div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">🎲</span>
                  <div>
                    <div className="font-medium">点估计</div>
                    <div className="text-xs text-slate-400">最大似然估计、矩估计</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">📐</span>
                  <div>
                    <div className="font-medium">区间估计</div>
                    <div className="text-xs text-slate-400">置信区间</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <div className="font-medium">假设检验</div>
                    <div className="text-xs text-slate-400">t检验、卡方检验、F检验</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3">
                  <span className="text-2xl">🔄</span>
                  <div>
                    <div className="font-medium">贝叶斯推断</div>
                    <div className="text-xs text-slate-400">后验分布、贝叶斯更新</div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Visual comparison */}
        <div className="bg-slate-800/50 rounded-xl p-6">
          <div className="text-center mb-4">
            <div className="text-slate-400 text-sm">数据流向</div>
          </div>
          
          <svg viewBox="0 0 300 250" className="w-full">
            {/* Sample */}
            <rect x="100" y="10" width="100" height="50" rx="8" fill="#475569" />
            <text x="150" y="40" textAnchor="middle" fill="white" fontSize="12">样本数据</text>
            
            {/* Arrow down */}
            <path d="M 150 60 L 150 90" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowDown)" />
            
            {/* Descriptive box */}
            <rect x="20" y="100" width="120" height="60" rx="8" 
              fill={activeTab === 'descriptive' ? '#0891b2' : '#334155'} 
              className="transition-colors" />
            <text x="80" y="125" textAnchor="middle" fill="white" fontSize="11">描述统计</text>
            <text x="80" y="145" textAnchor="middle" fill="#94a3b8" fontSize="9">总结、可视化</text>
            
            {/* Inferential box */}
            <rect x="160" y="100" width="120" height="60" rx="8" 
              fill={activeTab === 'inferential' ? '#9333ea' : '#334155'}
              className="transition-colors" />
            <text x="220" y="125" textAnchor="middle" fill="white" fontSize="11">推断统计</text>
            <text x="220" y="145" textAnchor="middle" fill="#94a3b8" fontSize="9">估计、检验</text>
            
            {/* Arrows */}
            <path d="M 120 90 L 80 100" stroke="#64748b" strokeWidth="2" />
            <path d="M 180 90 L 220 100" stroke="#64748b" strokeWidth="2" />
            
            {/* Results */}
            <rect x="20" y="180" width="120" height="50" rx="8" fill="#1e293b" stroke="#0891b2" strokeWidth={activeTab === 'descriptive' ? 2 : 0} />
            <text x="80" y="200" textAnchor="middle" fill="#06b6d4" fontSize="10">统计量</text>
            <text x="80" y="218" textAnchor="middle" fill="#64748b" fontSize="9">均值、方差...</text>
            
            <rect x="160" y="180" width="120" height="50" rx="8" fill="#1e293b" stroke="#9333ea" strokeWidth={activeTab === 'inferential' ? 2 : 0} />
            <text x="220" y="200" textAnchor="middle" fill="#a855f7" fontSize="10">总体推断</text>
            <text x="220" y="218" textAnchor="middle" fill="#64748b" fontSize="9">置信区间、p值</text>
            
            <path d="M 80 160 L 80 180" stroke="#64748b" strokeWidth="2" />
            <path d="M 220 160 L 220 180" stroke="#64748b" strokeWidth="2" />
            
            <defs>
              <marker id="arrowDown" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* Bottom insight */}
      <div className={`mt-6 rounded-xl p-4 ${
        activeTab === 'descriptive' ? 'bg-cyan-500/10 border border-cyan-500/30' : 'bg-purple-500/10 border border-purple-500/30'
      }`}>
        <div className={`font-bold mb-2 ${activeTab === 'descriptive' ? 'text-cyan-300' : 'text-purple-300'}`}>
          💡 本章重点
        </div>
        <p className="text-sm text-slate-300">
          {activeTab === 'descriptive' 
            ? '本章将学习如何使用直方图、散点图、箱线图等可视化工具，以及均值、方差、协方差等统计量来描述数据的分布特征。'
            : '推断统计将在后续章节深入学习，包括第16章频率派统计推断和第20-21章贝叶斯推断。'}
        </p>
      </div>
    </div>
  );
}
