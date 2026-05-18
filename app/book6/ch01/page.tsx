'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Chapter01() {
  const [selectedCell, setSelectedCell] = useState<{row: number, col: number} | null>(null);
  const [matrixView, setMatrixView] = useState<'row' | 'col' | 'full'>('full');
  const [dataTypeTab, setDataTypeTab] = useState<'quantitative' | 'qualitative'>('quantitative');
  const [activeSection, setActiveSection] = useState('1.1');

  const sections = [
    { id: '1.1', title: '万物皆数：从矩阵说起' },
    { id: '1.2', title: '数据分类' },
    { id: '1.3', title: '机器学习：四大类算法' },
    { id: '1.4', title: '特征工程' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(`section-${s.id}`));
      const scrollPosition = window.scrollY + 150;
      
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(`section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const irisData = [
    { index: 1, sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2, species: 'Setosa' },
    { index: 2, sepalLength: 4.9, sepalWidth: 3.0, petalLength: 1.4, petalWidth: 0.2, species: 'Setosa' },
    { index: 3, sepalLength: 4.7, sepalWidth: 3.2, petalLength: 1.3, petalWidth: 0.2, species: 'Setosa' },
    { index: 49, sepalLength: 5.3, sepalWidth: 3.7, petalLength: 1.5, petalWidth: 0.2, species: 'Setosa' },
    { index: 50, sepalLength: 5.0, sepalWidth: 3.3, petalLength: 1.4, petalWidth: 0.2, species: 'Setosa' },
    { index: 51, sepalLength: 7.0, sepalWidth: 3.2, petalLength: 4.7, petalWidth: 1.4, species: 'Versicolor' },
    { index: 52, sepalLength: 6.4, sepalWidth: 3.2, petalLength: 4.5, petalWidth: 1.5, species: 'Versicolor' },
    { index: 53, sepalLength: 6.9, sepalWidth: 3.1, petalLength: 4.9, petalWidth: 1.5, species: 'Versicolor' },
    { index: 101, sepalLength: 6.3, sepalWidth: 3.3, petalLength: 6.0, petalWidth: 2.5, species: 'Virginica' },
    { index: 102, sepalLength: 5.8, sepalWidth: 2.7, petalLength: 5.1, petalWidth: 1.9, species: 'Virginica' },
    { index: 150, sepalLength: 5.9, sepalWidth: 3.0, petalLength: 5.1, petalWidth: 1.8, species: 'Virginica' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 6目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第01章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">万物皆数</h1>
          <p className="text-2xl text-indigo-100 mb-2">All Is Number</p>
          <p className="text-indigo-200">从数据分析、机器学习视角再看数字</p>
        </div>
      </header>

      {/* 固定侧边导航 */}
      <nav className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-3">
          <div className="text-xs font-semibold text-slate-500 mb-2 px-2">本章导航</div>
          <div className="space-y-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                  activeSection === section.id
                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="font-mono text-xs mr-1">{section.id}</span>
                <span className="text-xs">{section.title}</span>
              </button>
            ))}
          </div>
          <div className="border-t border-slate-200 mt-3 pt-3">
            <Link 
              href="/book6/ch02" 
              className="flex items-center gap-1 px-3 py-2 text-xs text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            >
              下一章 →
            </Link>
          </div>
        </div>
      </nav>

      {/* 移动端底部固定导航 */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white/95 backdrop-blur-sm border-t border-slate-200 px-2 py-2">
        <div className="flex justify-center gap-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeSection === section.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {section.id}
            </button>
          ))}
          <Link 
            href="/book6/ch02" 
            className="px-3 py-2 rounded-lg text-xs font-medium bg-purple-100 text-purple-700"
          >
            Ch02 →
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 pb-24 lg:pb-12">
        {/* 顶部章节导航 */}
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <span className="text-slate-400">上一章</span>
          <Link href="/book6/ch02" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch02 数据可视化</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 1.1 万物皆数：从矩阵说起 */}
        <section id="section-1.1" className="mb-16 scroll-mt-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            1.1 万物皆数：从矩阵说起
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              这是一个有关数字的故事，故事的开端便是<strong className="text-indigo-700">表格数据</strong>。
              生活中大部分数据都可以用表格形式呈现、保存、运算、分析。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              任何表都可以看成是由<strong className="text-indigo-700">行（row）</strong>和<strong className="text-indigo-700">列（column）</strong>构成。
              从线性代数角度来看，我们管这个表格叫做<strong className="text-indigo-700">矩阵</strong>。鸢尾花书中，矩阵这个数学概念无处不在。
            </p>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border-l-4 border-indigo-500 my-6">
              <p className="text-indigo-800 text-lg">
                《矩阵力量》介绍过矩阵的每一行可以看成是一个<strong>行向量（row vector）</strong>，
                每一列为<strong>列向量（column vector）</strong>。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              将矩阵记做<strong className="font-mono">X</strong>，<strong className="font-mono">X</strong>可以写成一组列向量
              <strong className="font-mono text-indigo-700">X = [x₁, x₂, …, x_D]</strong>。
              <strong className="font-mono">X</strong>当然也可以写成一组行向量
              <strong className="font-mono text-indigo-700">X = [x⁽¹⁾, x⁽²⁾, …, x⁽ⁿ⁾]ᵀ</strong>。
            </p>
          </div>

          {/* 矩阵可视化 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">多行、多列矩阵</h4>
            <div className="flex justify-center mb-4">
              <div className="flex gap-2">
                {(['full', 'row', 'col'] as const).map((view) => (
                  <button
                    key={view}
                    onClick={() => setMatrixView(view)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      matrixView === view 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {view === 'full' ? '完整矩阵' : view === 'row' ? '行向量视角' : '列向量视角'}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <svg width="400" height="300" viewBox="0 0 400 300">
                {/* Column label */}
                <text x="200" y="20" textAnchor="middle" fontSize="14" fill="#4f46e5" fontWeight="bold">Column</text>
                <text x="150" y="40" fontSize="12" fill="#64748b">1</text>
                <text x="200" y="40" fontSize="12" fill="#64748b">2</text>
                <text x="250" y="40" fontSize="12" fill="#64748b">...</text>
                <text x="300" y="40" fontSize="12" fill="#64748b">D</text>
                <path d="M 120 35 L 320 35" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrowhead)" />
                
                {/* Row label */}
                <text x="50" y="100" textAnchor="middle" fontSize="14" fill="#4f46e5" fontWeight="bold" transform="rotate(-90, 50, 150)">Row</text>
                <text x="100" y="70" fontSize="12" fill="#64748b">1</text>
                <text x="100" y="120" fontSize="12" fill="#64748b">2</text>
                <text x="100" y="170" fontSize="12" fill="#64748b">3</text>
                <text x="100" y="200" fontSize="12" fill="#64748b">...</text>
                <text x="100" y="230" fontSize="12" fill="#64748b">n-1</text>
                <text x="100" y="260" fontSize="12" fill="#64748b">n</text>
                <path d="M 85 55 L 85 270" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrowhead)" />
                
                {/* Matrix grid */}
                {[0, 1, 2, 3, 4, 5, 6].map((row) => (
                  [0, 1, 2, 3].map((col) => {
                    const isHighlightRow = matrixView === 'row' && row === 0;
                    const isHighlightCol = matrixView === 'col' && col === 0;
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={120 + col * 50}
                        y={55 + row * 30}
                        width="48"
                        height="28"
                        fill={isHighlightRow ? '#818cf8' : isHighlightCol ? '#c084fc' : '#60a5fa'}
                        stroke="white"
                        strokeWidth="2"
                        opacity={
                          matrixView === 'full' ? 1 :
                          matrixView === 'row' ? (row === 0 ? 1 : 0.3) :
                          (col === 0 ? 1 : 0.3)
                        }
                        rx="2"
                      />
                    );
                  })
                ))}
                
                {/* Arrow definition */}
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#4f46e5" />
                  </marker>
                </defs>
                
                {/* Labels */}
                {matrixView === 'row' && (
                  <text x="200" y="290" textAnchor="middle" fontSize="12" fill="#818cf8" fontWeight="bold">
                    行向量 x⁽¹⁾ = [x₁⁽¹⁾, x₂⁽¹⁾, ..., x_D⁽¹⁾]
                  </text>
                )}
                {matrixView === 'col' && (
                  <text x="200" y="290" textAnchor="middle" fontSize="12" fill="#c084fc" fontWeight="bold">
                    列向量 x₁ = [x₁⁽¹⁾, x₁⁽²⁾, ..., x₁⁽ⁿ⁾]ᵀ
                  </text>
                )}
              </svg>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              点击按钮切换不同视角：完整矩阵、行向量视角、列向量视角
            </p>
          </div>

          {/* 鸢尾花数据表格 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">鸢尾花数据表格（特征数据单位为厘米 cm）</h4>
            <div className="flex justify-center gap-8 mb-4">
              {[
                { name: 'Setosa', color: 'bg-red-400' },
                { name: 'Versicolor', color: 'bg-blue-400' },
                { name: 'Virginica', color: 'bg-slate-400' }
              ].map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="px-3 py-2 text-left">Index</th>
                    <th className="px-3 py-2 text-center text-red-600">Sepal length (X₁)</th>
                    <th className="px-3 py-2 text-center text-red-600">Sepal width (X₂)</th>
                    <th className="px-3 py-2 text-center text-blue-600">Petal length (X₃)</th>
                    <th className="px-3 py-2 text-center text-blue-600">Petal width (X₄)</th>
                    <th className="px-3 py-2 text-center">Species (C)</th>
                  </tr>
                </thead>
                <tbody>
                  {irisData.map((row, i) => (
                    <tr 
                      key={i} 
                      className={`border-b cursor-pointer transition-colors ${
                        row.species === 'Setosa' ? 'bg-red-50 hover:bg-red-100' : 
                        row.species === 'Versicolor' ? 'bg-blue-50 hover:bg-blue-100' : 
                        'bg-slate-50 hover:bg-slate-100'
                      }`}
                      onClick={() => setSelectedCell({ row: i, col: -1 })}
                    >
                      <td className="px-3 py-2">{row.index}</td>
                      <td className="px-3 py-2 text-center font-mono">{row.sepalLength}</td>
                      <td className="px-3 py-2 text-center font-mono">{row.sepalWidth}</td>
                      <td className="px-3 py-2 text-center font-mono">{row.petalLength}</td>
                      <td className="px-3 py-2 text-center font-mono">{row.petalWidth}</td>
                      <td className="px-3 py-2 text-center">{row.species}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              这是鸢尾花书最常用的数据集，表格中四列特征就可以看成一个矩阵，最后一列为鸢尾花分类标签
            </p>
          </div>

          {/* 照片也是矩阵 */}
          <div className="prose max-w-none space-y-6 mt-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              一幅照片本质上也是<strong className="text-indigo-700">数据矩阵</strong>。
              照片可以用红、绿、蓝三色组成，每个像素点都是一个数值，整张照片就是一个巨大的矩阵。
            </p>
          </div>

          {/* 照片矩阵示意 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 mt-8">
            <h4 className="font-semibold text-purple-900 mb-4 text-center">照片也是数据矩阵</h4>
            <div className="flex justify-center items-center gap-8">
              <div className="text-center">
                <svg width="150" height="150" viewBox="0 0 150 150" className="bg-white rounded-lg shadow-inner">
                  <ellipse cx="75" cy="100" rx="40" ry="20" fill="#9333ea" opacity="0.6" />
                  <ellipse cx="55" cy="80" rx="25" ry="12" fill="#a855f7" opacity="0.7" transform="rotate(-30, 55, 80)" />
                  <ellipse cx="95" cy="80" rx="25" ry="12" fill="#a855f7" opacity="0.7" transform="rotate(30, 95, 80)" />
                  <ellipse cx="75" cy="60" rx="20" ry="10" fill="#c084fc" opacity="0.8" />
                  <line x1="75" y1="120" x2="75" y2="145" stroke="#22c55e" strokeWidth="3" />
                </svg>
                <p className="text-sm text-purple-700 mt-2">鸢尾花照片</p>
              </div>
              <div className="text-4xl text-purple-400">→</div>
              <div className="text-center">
                <div className="bg-white p-3 rounded-lg shadow-inner">
                  <div className="grid grid-cols-6 gap-0.5">
                    {[...Array(36)].map((_, i) => {
                      const val = Math.random() * 0.5 + 0.3;
                      return (
                        <div 
                          key={i} 
                          className="w-4 h-4 rounded-sm"
                          style={{ backgroundColor: `rgba(147, 51, 234, ${val})` }}
                        ></div>
                      );
                    })}
                  </div>
                </div>
                <p className="text-sm text-purple-700 mt-2">像素矩阵 X</p>
                <p className="text-xs text-purple-500">2990 × 2714</p>
              </div>
              <div className="text-4xl text-purple-400">→</div>
              <div className="text-center">
                <div className="bg-white p-2 rounded-lg shadow-inner font-mono text-xs">
                  <div>0.6692  0.6364</div>
                  <div>0.6165  0.5476</div>
                </div>
                <p className="text-sm text-purple-700 mt-2">数值</p>
              </div>
            </div>
          </div>

          {/* 矩阵衍生 */}
          <div className="prose max-w-none space-y-6 mt-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              一个矩阵还可以衍生得到其他形式。从<strong className="text-indigo-700">两个视角</strong>看待数据矩阵<strong className="font-mono">X</strong>：
            </p>
          </div>

          {/* 矩阵衍生图 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">鸢尾花数据衍生得到的几个矩阵</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl">
                <h5 className="font-semibold text-blue-900 mb-3">两个方阵</h5>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-blue-500 rounded"></span>
                    <span><strong>格拉姆矩阵 G</strong>：D×D，包含向量模、向量夹角信息</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-cyan-500 rounded"></span>
                    <span><strong>余弦相似度矩阵 C</strong>：D×D，仅包含向量夹角信息</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-xl">
                <h5 className="font-semibold text-red-900 mb-3">统计视角</h5>
                <div className="space-y-2 text-sm text-red-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-orange-400 rounded"></span>
                    <span><strong>质心 E(X)</strong>：1×D，数据中心位置</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-red-400 rounded"></span>
                    <span><strong>中心化数据 X_c</strong>：n×D，去均值</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-red-500 rounded"></span>
                    <span><strong>协方差矩阵 Σ</strong>：D×D，描述数据分布</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-red-600 rounded"></span>
                    <span><strong>标准化数据 Z_X</strong>：n×D，Z分数</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-red-700 rounded"></span>
                    <span><strong>相关性系数矩阵 P</strong>：D×D，标准化的相关性</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-amber-800 text-sm">
                <strong>协方差矩阵 Σ</strong> 相当于 X_c 的格拉姆矩阵。
                <strong>相关性系数矩阵 P</strong> 相当于 Z_X 的格拉姆矩阵。
                对 X 进行 SVD 分解可以得到四个空间。
              </p>
            </div>
          </div>

          {/* 图论介绍 */}
          <div className="prose max-w-none space-y-6 mt-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-indigo-700">图论（graph theory）</strong>中，
              <strong className="text-indigo-700">无向图（undirected graph）</strong>是一类图（graph），
              其中的<strong className="text-indigo-700">节点（nodes）</strong>通过<strong className="text-indigo-700">边（edge）</strong>相连，
              但这些边<strong className="text-indigo-700">无方向（undirected）</strong>。图和网络是本册的重要话题，所占篇幅超过一半。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              简单来说，图是表示关系的<strong className="text-indigo-700">节点和边的集合</strong>。
              节点是对应于对象的节点；边是连接对象之间的关系。图的边有时带有权重，表示节点之间连接的强度或其他属性。
            </p>
          </div>

          {/* 图示例 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">根据鸢尾花数据前两个特征欧氏距离矩阵创建的无向图</h4>
            <div className="flex justify-center">
              <svg width="400" height="300" viewBox="0 0 400 300">
                {/* 网格背景 */}
                {[...Array(8)].map((_, i) => (
                  <line key={`h-${i}`} x1="50" y1={30 + i * 35} x2="350" y2={30 + i * 35} stroke="#e5e7eb" strokeWidth="1" />
                ))}
                {[...Array(8)].map((_, i) => (
                  <line key={`v-${i}`} x1={50 + i * 43} y1="30" x2={50 + i * 43} y2="270" stroke="#e5e7eb" strokeWidth="1" />
                ))}
                
                {/* 边 */}
                {[
                  [100, 80, 150, 120], [150, 120, 200, 100], [200, 100, 180, 160],
                  [180, 160, 220, 180], [220, 180, 280, 150], [280, 150, 300, 200],
                  [150, 200, 200, 220], [200, 220, 250, 200], [280, 150, 320, 180],
                ].map(([x1, y1, x2, y2], i) => (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="1" />
                ))}
                
                {/* 节点 - Setosa (红色) */}
                {[[100, 80], [120, 100], [140, 90], [160, 110]].map(([x, y], i) => (
                  <circle key={`s-${i}`} cx={x} cy={y} r="6" fill="#ef4444" />
                ))}
                
                {/* 节点 - Versicolor (蓝色) */}
                {[[200, 100], [220, 120], [180, 160], [200, 180], [220, 180]].map(([x, y], i) => (
                  <circle key={`v-${i}`} cx={x} cy={y} r="6" fill="#3b82f6" />
                ))}
                
                {/* 节点 - Virginica (灰色) */}
                {[[280, 150], [300, 170], [320, 180], [300, 200], [280, 220]].map(([x, y], i) => (
                  <circle key={`vi-${i}`} cx={x} cy={y} r="6" fill="#6b7280" />
                ))}
                
                {/* 图例 */}
                <circle cx="80" cy="260" r="5" fill="#ef4444" />
                <text x="90" y="264" fontSize="10" fill="#333">Setosa</text>
                <circle cx="150" cy="260" r="5" fill="#3b82f6" />
                <text x="160" y="264" fontSize="10" fill="#333">Versicolor</text>
                <circle cx="240" cy="260" r="5" fill="#6b7280" />
                <text x="250" y="264" fontSize="10" fill="#333">Virginica</text>
              </svg>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              节点代表鸢尾花样本，边代表样本之间的欧氏距离关系
            </p>
          </div>

          <div className="prose max-w-none space-y-6 mt-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              我们可以使用图来模拟<strong className="text-indigo-700">社交网络</strong>中的友谊关系。
              图的节点是人，而边表示友谊关系。图与物理对象和情境的对应关系意味着我们可以使用图来模拟各种各样的系统。
            </p>
          </div>
        </section>

        {/* 1.2 数据分类：定量、定性、连续、离散 */}
        <section id="section-1.2" className="mb-16 scroll-mt-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            1.2 数据分类：定量、定性、连续、离散
          </h2>

          {/* 数据分类切换 */}
          <div className="flex justify-center mb-6">
            <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => setDataTypeTab('quantitative')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  dataTypeTab === 'quantitative' 
                    ? 'bg-green-600 text-white' 
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                定量数据
              </button>
              <button
                onClick={() => setDataTypeTab('qualitative')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  dataTypeTab === 'qualitative' 
                    ? 'bg-purple-600 text-white' 
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                定性数据
              </button>
            </div>
          </div>

          {dataTypeTab === 'quantitative' ? (
            <div className="space-y-6">
              <div className="prose max-w-none">
                <p className="text-lg text-slate-700 leading-relaxed">
                  <strong className="text-green-700">定量数据</strong>指的是，可以采用数值表达的数据，
                  比如股票价格、人体高度、气温等等。
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm">连</span>
                    连续数据（Continuous data）
                  </h4>
                  <p className="text-sm text-green-800">
                    连续数据是指在一定区间内可以任意取值的数据，比如气温、GDP数据等等。
                    一天24小时之内的温度数据不可能被持续记录，按一定时间频率需要采样。
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['气温', '身高', 'GDP', '股价', '距离'].map((item) => (
                      <span key={item} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">{item}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-5 rounded-xl border border-teal-200">
                  <h4 className="font-semibold text-teal-900 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm">离</span>
                    离散数据（Discrete data）
                  </h4>
                  <p className="text-sm text-teal-800">
                    离散数据只能采取特定值，比如说个数（整数）、一到五星好评、骰子点数等等。
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['个数', '人数', '星级评分', '骰子点数', '硬币正反'].map((item) => (
                      <span key={item} className="px-2 py-1 bg-teal-100 text-teal-700 rounded text-xs">{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GDP采样图 */}
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-4 text-center">采样数据示例：GDP增长曲线</h4>
                <div className="flex justify-center">
                  <svg width="400" height="200" viewBox="0 0 400 200">
                    {/* 坐标轴 */}
                    <line x1="50" y1="170" x2="380" y2="170" stroke="#333" strokeWidth="1" />
                    <line x1="50" y1="170" x2="50" y2="20" stroke="#333" strokeWidth="1" />
                    
                    {/* Y轴标签 */}
                    <text x="30" y="100" fontSize="10" fill="#666" transform="rotate(-90, 30, 100)">GDP, ×10¹²</text>
                    {[5, 10, 15].map((v, i) => (
                      <text key={i} x="45" y={170 - i * 50} fontSize="10" fill="#666" textAnchor="end">{v}</text>
                    ))}
                    
                    {/* X轴标签 */}
                    {['1960', '1970', '1980', '1990', '2000', '2010', '2020'].map((year, i) => (
                      <text key={i} x={50 + i * 50} y="185" fontSize="10" fill="#666" textAnchor="middle">{year}</text>
                    ))}
                    
                    {/* 曲线 */}
                    <path 
                      d="M 50 160 Q 100 155 150 145 Q 200 130 250 100 Q 300 60 350 40" 
                      fill="none" 
                      stroke="#3b82f6" 
                      strokeWidth="2"
                    />
                    
                    {/* 数据点 */}
                    {[[50, 160], [100, 155], [150, 145], [200, 130], [250, 100], [300, 60], [350, 40]].map(([x, y], i) => (
                      <circle key={i} cx={x} cy={y} r="4" fill="#3b82f6" />
                    ))}
                    
                    {/* 放大镜区域 */}
                    <rect x="280" y="30" width="80" height="60" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                    <path d="M 285 70 L 295 65 L 305 68 L 315 62 L 325 66 L 335 58 L 345 64 L 355 55" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="320" y="50" fontSize="8" fill="#64748b" textAnchor="middle">放大后看是折线</text>
                  </svg>
                </div>
                <p className="text-slate-600 text-center text-sm mt-4">
                  当数据量足够大时，GDP增长曲线看上去是连续曲线；但展开局部数据时，可以发现所谓的连续数据实际上是相邻点相连构成的"折线"
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="prose max-w-none">
                <p className="text-lg text-slate-700 leading-relaxed">
                  <strong className="text-purple-700">定性数据</strong>，也叫<strong className="text-purple-700">类别数据（categorical data）</strong>，
                  指的是描述事物的特征、属性等文字或符号，比如姓名、颜色、国家、性别、五星评价等等。
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-5 rounded-xl border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm">类</span>
                    定类数据（Nominal data）
                  </h4>
                  <p className="text-sm text-purple-800">
                    定类数据，也叫名义数据，用来表征事物类别，<strong>没有任何内在顺序或排序</strong>。
                    比如血型A、B、AB和O。
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['血型', '性别', '国家', '颜色', '品牌'].map((item) => (
                      <span key={item} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">{item}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-5 rounded-xl border border-pink-200">
                  <h4 className="font-semibold text-pink-900 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm">序</span>
                    定序数据（Ordinal data）
                  </h4>
                  <p className="text-sm text-pink-800">
                    定序数据，也叫有序数据，不仅能够代表事物的类别，还可以据此特征排序。
                    比如学生成绩A、B、C、D和F。
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['成绩等级', '满意度', '教育程度', '身高区间', '收入等级'].map((item) => (
                      <span key={item} className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 数据分类图 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">数据分类</h4>
            <div className="flex justify-center">
              <svg width="400" height="200" viewBox="0 0 400 200">
                {/* Data根节点 */}
                <rect x="150" y="80" width="80" height="30" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" rx="4" />
                <text x="190" y="100" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="bold">Data</text>
                
                {/* 分支线 */}
                <line x1="150" y1="95" x2="80" y2="95" stroke="#64748b" strokeWidth="1" />
                <line x1="230" y1="95" x2="320" y2="95" stroke="#64748b" strokeWidth="1" />
                
                {/* 定量数据 */}
                <line x1="80" y1="95" x2="80" y2="50" stroke="#22c55e" strokeWidth="2" />
                <line x1="80" y1="95" x2="80" y2="140" stroke="#22c55e" strokeWidth="2" />
                <rect x="20" y="30" width="120" height="25" fill="#dcfce7" stroke="#22c55e" strokeWidth="1" rx="4" />
                <text x="80" y="47" textAnchor="middle" fontSize="11" fill="#166534">Quantitative data</text>
                
                <line x1="80" y1="50" x2="40" y2="50" stroke="#22c55e" strokeWidth="1" />
                <text x="20" y="20" fontSize="10" fill="#166534">Continuous data</text>
                <line x1="80" y1="50" x2="120" y2="50" stroke="#22c55e" strokeWidth="1" />
                <text x="95" y="20" fontSize="10" fill="#166534">Discrete data</text>
                
                {/* 定性数据 */}
                <rect x="260" y="30" width="120" height="25" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1" rx="4" />
                <text x="320" y="47" textAnchor="middle" fontSize="11" fill="#6b21a8">Qualitative data</text>
                
                <line x1="320" y1="55" x2="280" y2="75" stroke="#9333ea" strokeWidth="1" />
                <text x="255" y="90" fontSize="10" fill="#6b21a8">Nominal data</text>
                <line x1="320" y1="55" x2="360" y2="75" stroke="#9333ea" strokeWidth="1" />
                <text x="345" y="90" fontSize="10" fill="#6b21a8">Ordinal data</text>
              </svg>
            </div>
          </div>

          {/* 时间序列 */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-500 mt-8">
            <h4 className="font-semibold text-blue-900 mb-2">📈 时间序列（Timeseries）</h4>
            <p className="text-blue-800">
              时间序列是指按照时间顺序排列的一系列数据点或观测值，通常是等时间间隔下的测量值，如每天、每小时、每分钟等。
              时间序列数据通常用于研究时间相关的现象和趋势，例如股票价格、气象数据、经济指标等。本书专门有一个版块介绍和时间序列相关内容。
            </p>
          </div>

          {/* 混合数据 */}
          <div className="prose max-w-none space-y-6 mt-8">
            <h4 className="text-xl font-semibold text-slate-800">混合</h4>
            <p className="text-lg text-slate-700 leading-relaxed">
              很多时候，一个表格常常是<strong className="text-indigo-700">各种数据的集合体</strong>。
              比如一个学生信息表格，每一行代表一个学生的某些基本数据。表格第1列为学生姓名，表格第2列为性别（定类数据），
              表格第3列为身高（连续定量数据），第4列为成绩（定序数据），第5列为血型（定类数据）。
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              大家已经很熟悉的鸢尾花数据也是<strong className="text-indigo-700">混合数据表格</strong>。
              表格的第一列为序号，之后四列为花萼长度、花萼宽度、花瓣长度、花瓣宽度四个特征的连续数据。最后一列为鸢尾花分类标签。
            </p>
          </div>
        </section>

        {/* 1.3 机器学习：四大类算法 */}
        <section id="section-1.3" className="mb-16 scroll-mt-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            1.3 机器学习：四大类算法
          </h2>

          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              鸢尾花书不管是编程、可视化，还是数学工具、数据分析，都是为机器学习时间服务的。
              从<strong className="text-orange-700">机器学习算法</strong>角度来看，我们首先关心数据是否有标签。
            </p>
          </div>

          {/* 有标签、无标签数据 */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-slate-800 mb-4">有标签、无标签数据</h4>
            <div className="prose max-w-none space-y-4">
              <p className="text-lg text-slate-700 leading-relaxed">
                根据输出值有无标签，数据可以分为<strong className="text-orange-700">有标签数据（labelled data）</strong>和
                <strong className="text-orange-700">无标签数据（unlabelled data）</strong>。
                鸢尾花数据显然是有标签数据。删去鸢尾花最后一列标签，我们便得到无标签数据。
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                有标签数据和无标签数据是机器学习中常见的两种数据类型，它们在不同的应用场景中有不同的用途。
              </p>
            </div>
          </div>

          {/* 有标签数据示例 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">动物的一种标签：冷血、温血</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="w-40 h-40 mx-auto bg-blue-100 rounded-full flex items-center justify-center border-4 border-blue-500">
                  <div className="text-4xl">🐸🦎🐍🐟🐊</div>
                </div>
                <p className="mt-3 font-semibold text-blue-700">Cold-blooded animals</p>
                <p className="text-sm text-slate-600">冷血动物</p>
              </div>
              <div className="text-center">
                <div className="w-40 h-40 mx-auto bg-red-100 rounded-full flex items-center justify-center border-4 border-red-500">
                  <div className="text-4xl">🐕🐈🐘🦁🐻</div>
                </div>
                <p className="mt-3 font-semibold text-red-700">Warm-blooded animals</p>
                <p className="text-sm text-slate-600">温血动物</p>
              </div>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              在有标签数据中，每个样本都有对应的标签或分类信息
            </p>
          </div>

          <div className="prose max-w-none space-y-6 mt-8">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-500">
              <p className="text-orange-800 text-lg">
                <strong>有标签数据</strong>通常用于<strong>监督学习（supervised learning）</strong>，
                即机器学习模型可以利用已知的标签信息进行训练，并在后续的预测过程中使用这些信息进行分类或回归。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-orange-700">无标签数据</strong>是指没有标签或分类信息的数据。
              在无标签数据中，样本只有特征信息，而没有对应的标签信息。
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-500">
              <p className="text-blue-800 text-lg">
                <strong>无标签数据</strong>通常用于<strong>无监督学习（unsupervised learning）</strong>，
                即机器学习模型需要通过自己的学习过程，从数据中发现并学习出有意义的模式和结构。
                无监督学习通常包括聚类、降维、异常检测等任务。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              在实际应用中，有标签数据和无标签数据往往同时存在。例如，在文本分类任务中，
              可以有大量已经标注好类别的文本数据（有标签数据），但同时还存在大量未分类的文本数据（无标签数据），
              可以利用这些无标签数据进行<strong className="text-purple-700">半监督学习（semi-supervised learning）</strong>。
            </p>
          </div>

          {/* 三种学习类型对比 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">根据有无标签分类算法类型</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h5 className="font-semibold text-green-700 mb-3">Supervised learning</h5>
                <div className="flex justify-center gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">X</div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex gap-0.5">
                        {[...Array(4)].map((_, j) => (
                          <div key={j} className="w-3 h-3 bg-blue-400 rounded-sm"></div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">y</div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-3 h-3 bg-amber-400 rounded-sm"></div>
                    ))}
                    <div className="text-xs text-green-600 mt-1">Labeled</div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">Input variables + Response variable</p>
              </div>

              <div className="text-center">
                <h5 className="font-semibold text-blue-700 mb-3">Unsupervised learning</h5>
                <div className="flex justify-center gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">X</div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex gap-0.5">
                        {[...Array(4)].map((_, j) => (
                          <div key={j} className="w-3 h-3 bg-blue-400 rounded-sm"></div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">y</div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-3 h-3 bg-slate-300 rounded-sm"></div>
                    ))}
                    <div className="text-xs text-slate-400 mt-1">NaN / Unlabeled</div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">Input variables + Unobserved</p>
              </div>

              <div className="text-center">
                <h5 className="font-semibold text-purple-700 mb-3">Semi-supervised learning</h5>
                <div className="flex justify-center gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">X</div>
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex gap-0.5">
                        {[...Array(4)].map((_, j) => (
                          <div key={j} className="w-3 h-3 bg-blue-400 rounded-sm"></div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500 mb-1">y</div>
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-3 h-3 bg-amber-400 rounded-sm"></div>
                    ))}
                    {[3, 4, 5].map((i) => (
                      <div key={i} className="w-3 h-3 bg-slate-300 rounded-sm"></div>
                    ))}
                    <div className="text-xs text-purple-600 mt-1">Mixed</div>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2">Input variables + Mixed labels</p>
              </div>
            </div>
          </div>

          {/* 四大类算法 */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-slate-800 mb-4">四大类机器学习算法</h4>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 监督学习 */}
                <div className="space-y-4">
                  <div className="text-center mb-2">
                    <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      Supervised learning
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                      <h5 className="font-semibold text-green-900 mb-2">(a) Regression</h5>
                      <p className="text-xs text-green-700 mb-2">标签为连续数据</p>
                      <svg width="100" height="60" viewBox="0 0 100 60" className="mx-auto">
                        <line x1="10" y1="50" x2="90" y2="10" stroke="#22c55e" strokeWidth="2" />
                        {[[15, 45], [25, 38], [35, 35], [45, 30], [55, 28], [65, 22], [75, 18], [85, 15]].map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y + (Math.random() - 0.5) * 10} r="3" fill="#86efac" />
                        ))}
                      </svg>
                      <p className="text-xs text-slate-500 text-center mt-1">Quantitative</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                      <h5 className="font-semibold text-green-900 mb-2">(c) Classification</h5>
                      <p className="text-xs text-green-700 mb-2">标签为分类数据</p>
                      <svg width="100" height="60" viewBox="0 0 100 60" className="mx-auto">
                        <line x1="50" y1="5" x2="50" y2="55" stroke="#22c55e" strokeWidth="2" strokeDasharray="4,2" />
                        {[[20, 20], [25, 35], [30, 25], [35, 40], [15, 30]].map(([x, y], i) => (
                          <circle key={`a-${i}`} cx={x} cy={y} r="4" fill="#f97316" />
                        ))}
                        {[[70, 25], [75, 40], [80, 30], [65, 35], [85, 20]].map(([x, y], i) => (
                          <circle key={`b-${i}`} cx={x} cy={y} r="4" fill="#3b82f6" />
                        ))}
                      </svg>
                      <p className="text-xs text-slate-500 text-center mt-1">Categorical</p>
                    </div>
                  </div>
                </div>

                {/* 无监督学习 */}
                <div className="space-y-4">
                  <div className="text-center mb-2">
                    <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                      Unsupervised learning
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200">
                      <h5 className="font-semibold text-blue-900 mb-2">(b) Dimension reduction</h5>
                      <p className="text-xs text-blue-700 mb-2">寻找规律、简化数据</p>
                      <svg width="100" height="60" viewBox="0 0 100 60" className="mx-auto">
                        <ellipse cx="50" cy="30" rx="35" ry="20" fill="none" stroke="#3b82f6" strokeWidth="2" />
                        <line x1="15" y1="30" x2="85" y2="30" stroke="#f97316" strokeWidth="2" />
                        {[[25, 28], [35, 32], [45, 27], [55, 33], [65, 29], [75, 31]].map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y} r="3" fill="#93c5fd" />
                        ))}
                      </svg>
                      <p className="text-xs text-slate-500 text-center mt-1">Quantitative</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200">
                      <h5 className="font-semibold text-blue-900 mb-2">(d) Clustering</h5>
                      <p className="text-xs text-blue-700 mb-2">分成不同的簇</p>
                      <svg width="100" height="60" viewBox="0 0 100 60" className="mx-auto">
                        {[[20, 20], [25, 25], [18, 28], [28, 18]].map(([x, y], i) => (
                          <circle key={`c1-${i}`} cx={x} cy={y} r="4" fill="#f97316" />
                        ))}
                        {[[70, 20], [75, 25], [68, 18], [78, 22]].map(([x, y], i) => (
                          <circle key={`c2-${i}`} cx={x} cy={y} r="4" fill="#22c55e" />
                        ))}
                        {[[45, 45], [50, 50], [55, 45], [48, 52]].map(([x, y], i) => (
                          <circle key={`c3-${i}`} cx={x} cy={y} r="4" fill="#8b5cf6" />
                        ))}
                      </svg>
                      <p className="text-xs text-slate-500 text-center mt-1">Categorical</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 机器学习一般流程 */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-slate-800 mb-4">机器学习一般流程</h4>
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { step: '1', name: '收集数据', desc: '从数据源获取数据集，包括数据清理、去除无效数据和处理缺失值等', icon: '📊', color: 'blue' },
                  { step: '2', name: '特征工程', desc: '对数据进行预处理，包括数据转换、特征选择、特征提取和特征缩放等', icon: '🔧', color: 'purple' },
                  { step: '3', name: '数据划分', desc: '将数据集划分为训练集、验证集和测试集等', icon: '✂️', color: 'green' },
                  { step: '4', name: '选择模型', desc: '选择合适的模型，例如线性回归、决策树、神经网络等', icon: '🎯', color: 'orange' },
                  { step: '5', name: '训练模型', desc: '使用训练集对模型进行训练，并对模型进行评估', icon: '🏋️', color: 'red' },
                  { step: '6', name: '测试模型', desc: '使用测试集评估模型的性能，并进行模型的调整和改进', icon: '🧪', color: 'cyan' },
                  { step: '7', name: '应用模型', desc: '将模型应用到新数据中进行预测或分类等任务', icon: '🚀', color: 'indigo' },
                  { step: '8', name: '模型监控', desc: '监控模型在实际应用中的性能，并进行调整和改进', icon: '📈', color: 'pink' },
                ].map((item) => (
                  <div key={item.step} className={`bg-${item.color}-50 p-4 rounded-xl border border-${item.color}-200`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-6 h-6 bg-${item.color}-500 text-white rounded-full flex items-center justify-center text-xs font-bold`}>
                        {item.step}
                      </span>
                      <span className="text-lg">{item.icon}</span>
                    </div>
                    <h5 className={`font-semibold text-${item.color}-900 mb-1`}>{item.name}</h5>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 1.4 特征工程：提取、转换、构建数据 */}
        <section id="section-1.4" className="mb-16 scroll-mt-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-rose-200">
            1.4 特征工程：提取、转换、构建数据
          </h2>

          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              从原始数据中最大化提取可用信息的过程就叫做<strong className="text-rose-700">特征工程（feature engineering）</strong>。
              特征很好理解，比如鸢尾花花萼长度宽度、花瓣长度宽度，人的性别、身体、体重等，都是特征。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              特征工程是机器学习中非常重要的一个环节，指的是对原始数据进行特征提取、特征转换、特征选择和特征创造等一系列操作，
              以便更好地利用数据进行建模和预测。
            </p>

            <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-xl border-l-4 border-rose-500 my-6">
              <p className="text-rose-800 text-lg">
                相信大家都听过<strong>"垃圾进，垃圾出（garbage in, garbage out, GIGO）"</strong>。
                这句话的含义很简单，将错误的、无意义的数据输入计算机系统，计算机自然也一定会输出错误、无意义的结果。
                在数据科学、机器学习领域，很多时候数据扮演核心角色。以至于在数据分析建模时，大部分的精力都在了<strong>处理数据</strong>上。
              </p>
            </div>
          </div>

          {/* 五种特征工程方法 */}
          <div className="mt-8">
            <h4 className="text-xl font-semibold text-slate-800 mb-4">特征工程包括以下方法：</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { 
                  name: 'Feature Extraction', 
                  title: '特征提取',
                  desc: '将原始数据转换为可用于机器学习算法的特征向量。注意，这个特征向量不是特征值分解中的特征向量。',
                  icon: '📤',
                  color: 'blue'
                },
                { 
                  name: 'Feature Transformation', 
                  title: '特征转换',
                  desc: '对原始特征进行数值变换，使其更符合算法的假设。例如，在回归问题中，可以对数据进行对数转换或指数转换等。',
                  icon: '🔄',
                  color: 'green'
                },
                { 
                  name: 'Feature Selection', 
                  title: '特征选择',
                  desc: '选择最具有代表性和影响力的特征。例如，可以使用相关性分析、PCA等方法选择最相关或最重要的特征。',
                  icon: '✅',
                  color: 'purple'
                },
                { 
                  name: 'Feature Creation', 
                  title: '特征创造',
                  desc: '根据原始特征创造新的特征，比如特征相加减、相乘除等等运算。',
                  icon: '✨',
                  color: 'orange'
                },
                { 
                  name: 'Feature Scaling', 
                  title: '特征缩放',
                  desc: '将特征缩放到相同的尺度或范围内，避免某些特征对模型训练的影响过大。',
                  icon: '📏',
                  color: 'cyan'
                },
              ].map((item) => (
                <div key={item.name} className={`bg-gradient-to-br from-${item.color}-50 to-${item.color}-100 p-5 rounded-xl border border-${item.color}-200`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h5 className={`font-semibold text-${item.color}-900`}>{item.title}</h5>
                      <p className={`text-xs text-${item.color}-600`}>{item.name}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="prose max-w-none space-y-6 mt-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              特征工程在机器学习中扮演着至关重要的角色，它可以提高模型的精度、泛化能力和效率。
              在实际应用中，需要根据具体问题选择合适的特征工程方法，并不断尝试和改进以达到最佳效果。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              特征工程很好的混合了<strong className="text-rose-700">专业知识、数学能力</strong>。
              虽然丛书不会专门讲解特征工程，但是本书的很多内容都可以用于特征工程。
            </p>

            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-xl border-2 border-amber-200">
              <h4 className="font-semibold text-amber-900 mb-2">📚 相关内容</h4>
              <p className="text-amber-800 text-sm">
                本书下一版块中介绍的<strong>缺失值、离散值处理</strong>可以视作特征预处理。
                而数据转换、插值、正则化、主成分分析、因子分析、典型相关分析也都是特征工程的利器。
                此外，《统计至简》一册中的统计描述、统计推断，《机器学习》一册介绍的<strong>线性判别分析（LDA）</strong>、<strong>聚类算法</strong>等也都可以用于特征工程。
              </p>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <div className="space-y-4 text-indigo-800">
              <p className="leading-relaxed text-lg">
                <strong>万物皆数</strong>——从表格到矩阵，从照片到像素，数据无处不在。
                矩阵是数据的基本表示形式，理解行向量、列向量的概念是理解机器学习的基础。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>数据分类</strong>是数据分析的起点：定量vs定性、连续vs离散、定类vs定序。
                理解数据类型决定了我们能使用什么样的分析方法和可视化手段。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>四大类机器学习算法</strong>：有标签数据用于监督学习（回归、分类），
                无标签数据用于无监督学习（降维、聚类）。这两种数据类型直接影响算法选择。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>特征工程</strong>是机器学习中优化模型性能的关键步骤。
                通过特征提取、选择、转换、创造和缩放技术，它帮助改善模型的准确度和效率，使模型能更好地理解数据的复杂结构。
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 6: 数据有道 | Chapter 01: 万物皆数</p>
        </footer>
      </main>
    </div>
  );
}


