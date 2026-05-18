'use client';

import Link from 'next/link';
import PartialDerivativeExplorer from '@/components/book3/PartialDerivativeExplorer';
import CriticalPointsFinder from '@/components/book3/CriticalPointsFinder';
import SecondDerivativeCurvature from '@/components/book3/SecondDerivativeCurvature';

export default function Chapter16() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-emerald-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第16章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">偏导数</h1>
          <p className="text-2xl text-emerald-100 mb-2">Partial Derivatives</p>
          <p className="text-emerald-200">多元函数微分基础</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch15" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch15 极限与导数</span>
          </Link>
          <Link 
            href="/book3/ch17" 
            className="text-emerald-600 hover:text-emerald-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch17 下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 章节概述 */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-emerald-900 mb-3">📚 本章内容</h2>
          <p className="text-emerald-800 mb-4">
            本章介绍多元函数的偏导数概念，探讨一阶偏导数如何描述函数在各个方向的变化率，
            以及二阶偏导数如何描述函数的曲率。通过驻点分析，理解函数的极值和鞍点。
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">16.1</strong>
              <div className="text-sm text-slate-600">一阶偏导数</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-red-700">16.2</strong>
              <div className="text-sm text-slate-600">驻点查找</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">16.3</strong>
              <div className="text-sm text-slate-600">二阶偏导数</div>
            </div>
          </div>
        </div>

        {/* 16.1 一阶偏导数 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            16.1 一阶偏导数
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              假设某二元函数 f(x₁, x₂) 对 x₁、x₂ 分别具有偏导数 f₁(x₁, x₂)、f₂(x₁, x₂)。上一节内容告诉我们 f₁(x₁, x₂)、f₂(x₁, x₂) 也是关于 x₁、x₂ 的二元函数。
            </p>
            <p className="text-slate-700 mb-4">
              如果一阶偏导函数 f₁(x₁, x₂)、f₂(x₁, x₂) 也有其各自一阶偏导数，则称"一阶偏导"是 f(x₁, x₂) 的二阶偏函数。
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">对 x₁ 二阶偏导</h3>
            <p className="text-slate-700 mb-4">
              f₁(x₁, x₂) 对 x₁ 求一阶偏导得到 f(x₁, x₂) 对 x₁ 的二阶偏导，记做：
            </p>
            <div className="bg-blue-100 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-blue-900">
                ∂/∂x₁(∂f/∂x₁) = ∂²f/∂x₁² = f₁₁x₁ = (fx₁)x₁
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              图 13 所示为二阶偏导 f₁₁x₁ 曲面和平面填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.3}} />
                    <stop offset="100%" style={{stopColor: '#8b5cf6', stopOpacity: 0.3}} />
                  </linearGradient>
                </defs>
                
                <g transform="translate(200, 300)">
                  <line x1="-50" y1="0" x2="250" y2="0" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="20" x2="0" y2="-280" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="0" x2="-100" y2="80" stroke="#94a3b8" strokeWidth="2" />
                  
                  <text x="260" y="5" fill="#475569" fontSize="14">x₁</text>
                  <text x="-10" y="-290" fill="#475569" fontSize="14">f₁₁x₁(x₁,x₂)</text>
                  <text x="-120" y="95" fill="#475569" fontSize="14">x₂</text>
                  
                  <path d="M 0,0 Q 80,-100 160,-80 Q 200,-60 200,0" 
                        fill="none" stroke="#3b82f6" strokeWidth="2"/>
                  <path d="M -20,20 Q 60,-80 140,-60 Q 180,-40 180,20" 
                        fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                  <path d="M -40,40 Q 40,-60 120,-40 Q 160,-20 160,40" 
                        fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.7"/>
                  
                  <path d="M 0,0 L 160,-80 L 180,-60 L 200,0 L 180,20 L 160,40 L 0,0" 
                        fill="url(#grad1)" opacity="0.4"/>
                </g>

                <g transform="translate(550, 200)">
                  <rect x="0" y="0" width="200" height="200" fill="#fef3c7" />
                  
                  {[...Array(8)].map((_, i) => (
                    <ellipse key={i} 
                      cx={100 + Math.cos(i * 0.785) * 60} 
                      cy={100 + Math.sin(i * 0.785) * 40}
                      rx={25 - i * 2} 
                      ry={20 - i * 1.5}
                      fill="none" 
                      stroke={i % 2 === 0 ? '#ef4444' : '#3b82f6'} 
                      strokeWidth="1.5"/>
                  ))}
                  
                  <text x="90" y="-10" fill="#475569" fontSize="12">x₁</text>
                  <text x="-10" y="110" fill="#475569" fontSize="12">x₂</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-2">图 13. 二阶偏导 f₁₁x₁ 曲面和平面填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">对 x₂ 二阶偏导</h3>
            <p className="text-slate-700 mb-4">
              f₂(x₁, x₂) 对 x₂ 求一阶偏导得到 f(x₁, x₂) 对 x₂ 的二阶偏导：
            </p>
            <div className="bg-purple-100 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-purple-900">
                ∂/∂x₂(∂f/∂x₂) = ∂²f/∂x₂² = f₂₂x₂ = (fx₂)x₂
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              图 14 所示为二阶偏导 f₂₂x₂ 曲面和平面填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <g transform="translate(200, 300)">
                  <line x1="-50" y1="0" x2="250" y2="0" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="20" x2="0" y2="-280" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="0" x2="-100" y2="80" stroke="#94a3b8" strokeWidth="2" />
                  
                  <text x="260" y="5" fill="#475569" fontSize="14">x₁</text>
                  <text x="-10" y="-290" fill="#475569" fontSize="14">f₂₂x₂(x₁,x₂)</text>
                  <text x="-120" y="95" fill="#475569" fontSize="14">x₂</text>
                  
                  <path d="M 0,-20 Q 50,-120 100,-140 Q 150,-120 200,-20" 
                        fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                  <path d="M -20,0 Q 30,-100 80,-120 Q 130,-100 180,0" 
                        fill="none" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.7"/>
                  <path d="M -40,20 Q 10,-80 60,-100 Q 110,-80 160,20" 
                        fill="none" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.7"/>
                  
                  <path d="M 0,-20 L 100,-140 L 200,-20 L 160,20 L -40,20 L 0,-20" 
                        fill="url(#grad1)" opacity="0.4"/>
                </g>

                <g transform="translate(550, 200)">
                  <rect x="0" y="0" width="200" height="200" fill="#fef3c7" />
                  
                  {[...Array(6)].map((_, i) => (
                    <g key={i}>
                      <ellipse 
                        cx={50} 
                        cy={50 + i * 25}
                        rx={20 + i * 3} 
                        ry={15 + i * 2}
                        fill="none" 
                        stroke={i % 2 === 0 ? '#3b82f6' : '#ef4444'} 
                        strokeWidth="1.5"/>
                      <ellipse 
                        cx={150} 
                        cy={50 + i * 25}
                        rx={20 + i * 3} 
                        ry={15 + i * 2}
                        fill="none" 
                        stroke={i % 2 === 0 ? '#ef4444' : '#3b82f6'} 
                        strokeWidth="1.5"/>
                    </g>
                  ))}
                  
                  <text x="90" y="-10" fill="#475569" fontSize="12">x₁</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-2">图 14. 二阶偏导 f₂₂x₂ 曲面和平面填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二阶混合偏导</h3>
            <p className="text-slate-700 mb-4">
              f₁(x₁, x₂) 对 x₁ 求一阶偏导得到 f(x₁, x₂) 先对 x₁、后对 x₂ 二阶混合偏导，记做：
            </p>
            <div className="bg-orange-100 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-orange-900">
                ∂/∂x₂(∂f/∂x₁) = ∂²f/∂x₂∂x₁ = f₁₂x₁ = (fx₁)x₂
              </div>
              <p className="text-center text-xs text-orange-700 mt-2">x₁→x₂</p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg mb-4 border-l-4 border-red-400">
              <p className="text-red-900 font-semibold flex items-start gap-2">
                <span className="text-2xl">⚠</span>
                <span>请大家注意偏导先后顺序，先 x₁ 后 x₂。</span>
              </p>
            </div>

            <p className="text-slate-700 mb-4">
              f₂(x₁, x₂) 对 x₁ 求一阶偏导得到 f(x₁, x₂) 先对 x₂、后对 x₁ 二阶混合偏导：
            </p>
            <div className="bg-orange-100 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-orange-900">
                ∂/∂x₁(∂f/∂x₂) = ∂²f/∂x₁∂x₂ = f₂₁x₁ = (fx₂)x₁
              </div>
              <p className="text-center text-xs text-orange-700 mt-2">x₂→x₁</p>
            </div>
            
            <div className="bg-red-50 p-4 rounded-lg mb-4 border-l-4 border-red-400">
              <p className="text-red-900 font-semibold flex items-start gap-2">
                <span className="text-2xl">⚠</span>
                <span>务必请大家注意偏导先后顺序，不同教材的记法有差异。为了方便大家分法者习惯，本书混合偏导记法有同济高数等（高等数学）中记法规则。</span>
              </p>
            </div>

            <p className="text-slate-700 mb-4">
              如果函数 f(x₁, x₂) 在某个特定区域内两个二阶混合偏导 f₁₂x₁、f₂₁x₁ 连续，那么这两个混合偏导数相等，即：
            </p>
            <div className="bg-yellow-100 p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-yellow-900">
                ∂²f/∂x₂∂x₁ = ∂²f/∂x₁∂x₂
              </div>
            </div>
            
            <p className="text-slate-700 mb-4">
              对于（3），函数的二阶偏导连续。因此，f₁₂x₁ 和 f₂₁x₁ 等价。图 15 所示为二阶偏导 f₁₂x₁ (= f₂₁x₁) 曲面和填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <g transform="translate(200, 300)">
                  <line x1="-50" y1="0" x2="250" y2="0" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="20" x2="0" y2="-280" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="0" x2="-100" y2="80" stroke="#94a3b8" strokeWidth="2" />
                  
                  <text x="260" y="5" fill="#475569" fontSize="14">x₁</text>
                  <text x="-10" y="-290" fill="#475569" fontSize="14">f₁₂(x₁,x₂)</text>
                  <text x="-120" y="95" fill="#475569" fontSize="14">x₂</text>
                  
                  <path d="M 0,0 Q 60,-80 120,-100 Q 180,-80 200,0" 
                        fill="none" stroke="#f59e0b" strokeWidth="2"/>
                  <path d="M 0,0 Q 40,-60 80,-80 Q 140,-100 200,-40" 
                        fill="none" stroke="#f59e0b" strokeWidth="2"/>
                  <path d="M -20,20 Q 40,-60 100,-80 Q 160,-60 180,20" 
                        fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.7"/>
                  
                  <path d="M 0,0 L 120,-100 L 200,0 L 180,20 L -20,20 L 0,0" 
                        fill="url(#grad1)" opacity="0.4"/>
                </g>

                <g transform="translate(550, 200)">
                  <rect x="0" y="0" width="200" height="200" fill="#fef3c7" />
                  
                  {[...Array(8)].map((_, i) => {
                    const angle = i * Math.PI / 4;
                    return (
                      <ellipse key={i} 
                        cx={100 + Math.cos(angle) * (30 + i * 5)} 
                        cy={100 + Math.sin(angle) * (30 + i * 5)}
                        rx={15 + i * 2} 
                        ry={12 + i * 1.5}
                        fill="none" 
                        stroke={['#3b82f6', '#ef4444', '#3b82f6', '#ef4444', '#3b82f6', '#ef4444', '#3b82f6', '#ef4444'][i]} 
                        strokeWidth="1.5"/>
                    );
                  })}
                  
                  <text x="90" y="-10" fill="#475569" fontSize="12">x₁</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-2">图 15. 二阶偏导 f₁₂x₁ (= f₂₁x₁) 曲面和填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">和杨辉三角的联系</h3>
            <p className="text-slate-700 mb-4">
              图 16 所示为偏导数和杨辉三角的联系。
            </p>
            
            <div className="bg-white p-6 rounded-lg">
              <svg viewBox="0 0 700 500" className="w-full h-auto">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                  </marker>
                </defs>
                
                <ellipse cx="350" cy="50" rx="60" ry="30" fill="#fef3c7" stroke="#3b82f6" strokeWidth="2"/>
                <text x="320" y="58" fill="#1e293b" fontSize="16" fontWeight="bold">f(x₁,x₂)</text>
                
                <line x1="310" y1="75" x2="220" y2="145" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="390" y1="75" x2="480" y2="145" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                
                <ellipse cx="200" cy="170" rx="50" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
                <text x="175" y="178" fill="#1e293b" fontSize="14">∂f/∂x₁ = fx₁</text>
                
                <ellipse cx="500" cy="170" rx="50" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
                <text x="475" y="178" fill="#1e293b" fontSize="14">∂f/∂x₂ = fx₂</text>
                
                <line x1="160" y1="190" x2="120" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="240" y1="190" x2="280" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="460" y1="190" x2="420" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="540" y1="190" x2="580" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                
                <ellipse cx="100" cy="290" rx="55" ry="28" fill="#fee2e2" stroke="#ef4444" strokeWidth="2"/>
                <text x="65" y="283" fill="#1e293b" fontSize="12">∂/∂x₁(∂f/∂x₁) = ∂²f/∂x₁²</text>
                <text x="70" y="300" fill="#1e293b" fontSize="12">= fx₁x₁ = f₁₁</text>
                
                <ellipse cx="300" cy="290" rx="55" ry="28" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="265" y="283" fill="#1e293b" fontSize="12">∂/∂x₂(∂f/∂x₁) = ∂²f/∂x₂∂x₁</text>
                <text x="270" y="300" fill="#1e293b" fontSize="12">= fx₁x₂ = f₁₂</text>
                
                <ellipse cx="400" cy="290" rx="55" ry="28" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="365" y="283" fill="#1e293b" fontSize="12">∂/∂x₁(∂f/∂x₂) = ∂²f/∂x₁∂x₂</text>
                <text x="370" y="300" fill="#1e293b" fontSize="12">= fx₂x₁ = f₂₁</text>
                
                <ellipse cx="600" cy="290" rx="55" ry="28" fill="#e0e7ff" stroke="#8b5cf6" strokeWidth="2"/>
                <text x="565" y="283" fill="#1e293b" fontSize="12">∂/∂x₂(∂f/∂x₂) = ∂²f/∂x₂²</text>
                <text x="570" y="300" fill="#1e293b" fontSize="12">= fx₂x₂ = f₂₂</text>
                
                <line x1="60" y1="315" x2="30" y2="380" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="140" y1="315" x2="170" y2="380" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                <line x1="640" y1="315" x2="670" y2="380" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                
                <ellipse cx="15" cy="410" rx="40" ry="22" fill="#fecaca" stroke="#ef4444" strokeWidth="1.5"/>
                <text x="-10" y="418" fill="#1e293b" fontSize="10">∂/∂x₁(∂f/∂x₁²) = ∂³f/∂x₁³ = f₁₁₁</text>
                
                <ellipse cx="190" cy="410" rx="40" ry="22" fill="#fed7aa" stroke="#f59e0b" strokeWidth="1.5"/>
                <text x="165" y="418" fill="#1e293b" fontSize="10">∂/∂x₂(∂f/∂x₁²) = ∂³f/∂x₂∂x₁² = f₁₁₂</text>
                
                <ellipse cx="690" cy="410" rx="40" ry="22" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="1.5"/>
                <text x="665" y="418" fill="#1e293b" fontSize="10">∂/∂x₂(∂f/∂x₂²) = ∂³f/∂x₂³ = f₂₂₂</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-2">图 16. 杨辉三角在偏导数的应用</p>
            </div>
          </div>

          <div className="mb-8">
            <PartialDerivativeExplorer />
          </div>
        </section>

        {/* 16.2 驻点查找 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-red-200">
            16.2 驻点查找
          </h2>
          
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">驻点定义</h3>
            <p className="text-slate-700 mb-4">
              本节，我们讨论如何利用 Hessian 矩阵判断驻点类型。对于二元函数 f(x₁, x₂)，如果 x₀ = [x₁⁽⁰⁾, x₂⁽⁰⁾]ᵀ 点处的梯度为零向量，我们称 x₀ 为驻点（critical point/stationary point）。
            </p>
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-red-700">
                ∇f(x₀) = [∂f/∂x₁, ∂f/∂x₂]ᵀ|ₓ₌ₓ₀ = 0
              </div>
              <p className="text-center text-sm text-slate-600 mt-2">梯度为零的点</p>
            </div>
            <p className="text-slate-700 mb-4">
              换句话说，驻点 x₀ 满足：
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <div className="font-mono text-center text-green-900">
                  ∂f/∂x₁|ₓ₌ₓ₀ = 0
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <div className="font-mono text-center text-blue-900">
                  ∂f/∂x₂|ₓ₌ₓ₀ = 0
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Hessian 矩阵</h3>
            <p className="text-slate-700 mb-4">
              函数 f(x₁, x₂) 在点 x₀ = [x₁⁽⁰⁾, x₂⁽⁰⁾]ᵀ 的 Hessian 矩阵为：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-lg text-purple-900">
                H(x₀) = [∂²f/∂x₁² &nbsp;&nbsp; ∂²f/∂x₁∂x₂]
              </div>
              <div className="font-mono text-center text-lg text-purple-900 mt-2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[∂²f/∂x₂∂x₁ &nbsp; ∂²f/∂x₂²]|ₓ₌ₓ₀
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              Hessian 矩阵是对称矩阵，主对角线元素分别是 f 对 x₁、x₂ 的二阶偏导数，非主对角线元素是二阶混合偏导数。
            </p>
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
              <p className="text-yellow-900">
                <strong>注意：</strong>如果二阶混合偏导数连续，则 ∂²f/∂x₁∂x₂ = ∂²f/∂x₂∂x₁，Hessian 矩阵对称。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">驻点分类</h3>
            <p className="text-slate-700 mb-4">
              利用 Hessian 矩阵，我们可以判断驻点 x₀ 的类型：
            </p>
            
            <div className="space-y-4">
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-bold text-red-900 mb-2">情形 1：极小值点</h4>
                <p className="text-slate-700 mb-2">
                  如果 Hessian 矩阵 H(x₀) 正定，即：
                </p>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 ml-4">
                  <li>det(H) {'>'} 0（行列式为正）</li>
                  <li>∂²f/∂x₁²|ₓ₌ₓ₀ {'>'} 0（左上角元素为正）</li>
                </ul>
                <p className="text-red-800 font-semibold mt-2">
                  则 x₀ 是极小值点
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                <h4 className="font-bold text-green-900 mb-2">情形 2：极大值点</h4>
                <p className="text-slate-700 mb-2">
                  如果 Hessian 矩阵 H(x₀) 负定，即：
                </p>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 ml-4">
                  <li>det(H) {'>'} 0（行列式为正）</li>
                  <li>∂²f/∂x₁²|ₓ₌ₓ₀ {'<'} 0（左上角元素为负）</li>
                </ul>
                <p className="text-green-800 font-semibold mt-2">
                  则 x₀ 是极大值点
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-bold text-orange-900 mb-2">情形 3：鞍点</h4>
                <p className="text-slate-700 mb-2">
                  如果 Hessian 矩阵 H(x₀) 不定，即：
                </p>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 ml-4">
                  <li>det(H) {'<'} 0（行列式为负）</li>
                </ul>
                <p className="text-orange-800 font-semibold mt-2">
                  则 x₀ 是鞍点
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-500">
                <h4 className="font-bold text-gray-900 mb-2">情形 4：退化情形</h4>
                <p className="text-slate-700 mb-2">
                  如果：
                </p>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 ml-4">
                  <li>det(H) = 0（行列式为零）</li>
                </ul>
                <p className="text-gray-800 font-semibold mt-2">
                  无法判断，需要更高阶的导数信息
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">几何直观</h3>
            <p className="text-slate-700 mb-4">
              图 17 所示为三种驻点的几何直观：
            </p>
            
            <div className="bg-white p-6 rounded-lg">
              <svg viewBox="0 0 900 300" className="w-full h-auto">
                <g transform="translate(150, 150)">
                  <text x="-20" y="-120" fill="#1e293b" fontSize="16" fontWeight="bold">极小值点</text>
                  <ellipse cx="0" cy="0" rx="80" ry="50" fill="#fecaca" opacity="0.3"/>
                  <ellipse cx="0" cy="0" rx="60" ry="38" fill="#fee2e2" opacity="0.4"/>
                  <ellipse cx="0" cy="0" rx="40" ry="25" fill="#fef2f2" opacity="0.5"/>
                  <ellipse cx="0" cy="0" rx="20" ry="13" fill="#ef4444" opacity="0.6"/>
                  <circle cx="0" cy="0" r="5" fill="#dc2626"/>
                  <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <line x1="0" y1="-80" x2="0" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <text x="-5" y="100" fill="#475569" fontSize="12">谷底</text>
                </g>

                <g transform="translate(450, 150)">
                  <text x="-20" y="-120" fill="#1e293b" fontSize="16" fontWeight="bold">极大值点</text>
                  <ellipse cx="0" cy="0" rx="20" ry="13" fill="#34d399" opacity="0.6"/>
                  <ellipse cx="0" cy="0" rx="40" ry="25" fill="#6ee7b7" opacity="0.5"/>
                  <ellipse cx="0" cy="0" rx="60" ry="38" fill="#a7f3d0" opacity="0.4"/>
                  <ellipse cx="0" cy="0" rx="80" ry="50" fill="#d1fae5" opacity="0.3"/>
                  <circle cx="0" cy="0" r="5" fill="#059669"/>
                  <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <line x1="0" y1="-80" x2="0" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <text x="-5" y="100" fill="#475569" fontSize="12">山峰</text>
                </g>

                <g transform="translate(750, 150)">
                  <text x="-10" y="-120" fill="#1e293b" fontSize="16" fontWeight="bold">鞍点</text>
                  <path d="M -80,-40 Q -40,0 0,0 Q 40,0 80,40" fill="none" stroke="#f59e0b" strokeWidth="2"/>
                  <path d="M -80,40 Q -40,0 0,0 Q 40,0 80,-40" fill="none" stroke="#3b82f6" strokeWidth="2"/>
                  <ellipse cx="-60" cy="-30" rx="15" ry="10" fill="#fde68a" opacity="0.5"/>
                  <ellipse cx="60" cy="30" rx="15" ry="10" fill="#fde68a" opacity="0.5"/>
                  <ellipse cx="-60" cy="30" rx="15" ry="10" fill="#bfdbfe" opacity="0.5"/>
                  <ellipse cx="60" cy="-30" rx="15" ry="10" fill="#bfdbfe" opacity="0.5"/>
                  <circle cx="0" cy="0" r="5" fill="#f97316"/>
                  <line x1="-100" y1="0" x2="100" y2="0" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <line x1="0" y1="-80" x2="0" y2="80" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3"/>
                  <text x="-5" y="100" fill="#475569" fontSize="12">马鞍</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 17. 三种驻点的几何直观：极小值（谷底）、极大值（山峰）、鞍点（马鞍）</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">判别流程图</h3>
            <p className="text-slate-700 mb-4">
              图 18 所示为利用 Hessian 矩阵判断驻点类型的流程：
            </p>
            
            <div className="bg-white p-6 rounded-lg">
              <svg viewBox="0 0 700 600" className="w-full h-auto">
                <defs>
                  <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                  </marker>
                </defs>
                
                <rect x="250" y="20" width="200" height="60" rx="10" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
                <text x="285" y="45" fill="#1e293b" fontSize="14">找到驻点 x₀：</text>
                <text x="285" y="65" fill="#1e293b" fontSize="14">∇f(x₀) = 0</text>
                
                <line x1="350" y1="80" x2="350" y2="120" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                
                <rect x="220" y="120" width="260" height="60" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="260" y="145" fill="#1e293b" fontSize="14">计算 Hessian 矩阵</text>
                <text x="270" y="165" fill="#1e293b" fontSize="13">H(x₀) 和 det(H)</text>
                
                <line x1="350" y1="180" x2="350" y2="220" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                
                <path d="M 350,220 L 450,270 L 350,320 L 250,270 Z" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2"/>
                <text x="305" y="265" fill="#1e293b" fontSize="14">det(H) {'>'} 0?</text>
                <text x="325" y="280" fill="#1e293b" fontSize="12">(行列式)</text>
                
                <line x1="450" y1="270" x2="550" y2="270" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="475" y="265" fill="#059669" fontSize="12" fontWeight="bold">是</text>
                
                <path d="M 550,270 L 620,310 L 550,350 L 480,310 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="505" y="305" fill="#1e293b" fontSize="11">∂²f/∂x₁² {'>'} 0?</text>
                
                <line x1="620" y1="310" x2="680" y2="310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="635" y="305" fill="#059669" fontSize="11" fontWeight="bold">是</text>
                
                <rect x="680" y="285" width="80" height="50" rx="5" fill="#fee2e2" stroke="#ef4444" strokeWidth="2"/>
                <text x="695" y="305" fill="#dc2626" fontSize="12" fontWeight="bold">极小值</text>
                <text x="700" y="325" fill="#dc2626" fontSize="10">谷底</text>
                
                <line x1="550" y1="350" x2="550" y2="410" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="555" y="380" fill="#dc2626" fontSize="11" fontWeight="bold">否</text>
                
                <rect x="490" y="410" width="80" height="50" rx="5" fill="#d1fae5" stroke="#059669" strokeWidth="2"/>
                <text x="505" y="430" fill="#059669" fontSize="12" fontWeight="bold">极大值</text>
                <text x="515" y="450" fill="#059669" fontSize="10">山峰</text>
                
                <line x1="250" y1="270" x2="150" y2="270" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="185" y="265" fill="#dc2626" fontSize="12" fontWeight="bold">否</text>
                
                <path d="M 150,270 L 220,310 L 150,350 L 80,310 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="115" y="305" fill="#1e293b" fontSize="11">det(H) {'<'} 0?</text>
                
                <line x1="80" y1="310" x2="20" y2="310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="35" y="305" fill="#059669" fontSize="11" fontWeight="bold">是</text>
                
                <rect x="20" y="285" width="80" height="50" rx="5" fill="#fed7aa" stroke="#f97316" strokeWidth="2"/>
                <text x="45" y="310" fill="#ea580c" fontSize="12" fontWeight="bold">鞍点</text>
                <text x="40" y="330" fill="#ea580c" fontSize="10">马鞍</text>
                
                <line x1="150" y1="350" x2="150" y2="510" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow)"/>
                <text x="155" y="430" fill="#dc2626" fontSize="11" fontWeight="bold">否</text>
                
                <rect x="90" y="510" width="120" height="50" rx="5" fill="#e5e7eb" stroke="#6b7280" strokeWidth="2"/>
                <text x="105" y="530" fill="#374151" fontSize="11" fontWeight="bold">退化情形</text>
                <text x="100" y="550" fill="#374151" fontSize="9">需要更高阶信息</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 18. Hessian 矩阵判别驻点类型的流程图</p>
            </div>
          </div>

          <div className="mb-8">
            <CriticalPointsFinder />
          </div>
        </section>

        {/* 16.3 二阶偏导 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-purple-200">
            16.3 二阶偏导：一阶偏导函数的一阶偏导
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              假设某个二元函数 f(x₁, x₂) 对 x₁、x₂ 分别具有偏导数 fx₁(x₁, x₂)、fx₂(x₁, x₂)。上一节的内容告诉我们 fx₁(x₁, x₂)、fx₂(x₁, x₂) 也是关于 x₁、x₂ 的二元函数。
            </p>
            <p className="text-slate-700 mb-4">
              如果某一阶偏导函数 fx₁(x₁, x₂)、fx₂(x₁, x₂) 也有其各自一阶偏导数，则称"一阶偏导的一阶偏导"是 f(x₁, x₂) 的二阶偏导数。
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">对 x₁ 二阶偏导</h3>
            <p className="text-slate-700 mb-4">
              fx₁(x₁, x₂) 对 x₁ 求一阶偏导得到 f(x₁, x₂) 对 x₁ 的二阶偏导，记做：
            </p>
            <div className="bg-white p-6 rounded-lg mb-6">
              <div className="font-mono text-center text-2xl text-green-900">
                ∂/∂x₁ (∂f/∂x₁) = ∂²f/∂x₁² = fx₁x₁ = (fx₁)x₁
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (5)</p>
            </div>
            <p className="text-slate-700 mb-4">
              图 13 所示为二阶偏导 fx₁x₁ 曲面和平面填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="#1e293b" />
                  </marker>
                  <linearGradient id="grad3d1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#86efac" />
                    <stop offset="50%" stopColor="#4ade80" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>
                
                <g transform="translate(200, 200)">
                  <text x="-60" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">fx₁x₁(x₁, x₂) 曲面</text>
                  
                  <path d="M -120,-80 Q -60,-100 0,-80 Q 60,-60 120,-80" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,-40 Q -60,-50 0,-30 Q 60,-10 120,-40" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,0 Q -60,10 0,20 Q 60,30 120,0" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,40 Q -60,50 0,60 Q 60,70 120,40" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M -120,-80 L -120,40" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M -60,-90 L -60,50" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 0,-80 L 0,60" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 60,-60 L 60,70" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 120,-80 L 120,40" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  
                  <polygon points="-120,50 -40,80 40,80 120,50 80,20 -80,20" fill="url(#grad3d1)" opacity="0.7"/>
                  
                  <line x1="-140" y1="90" x2="100" y2="90" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="105" y="95" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-140" y1="90" x2="-140" y2="-120" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-175" y="-110" fill="#1e293b" fontSize="12">fx₁x₁</text>
                  
                  <line x1="-140" y1="90" x2="-180" y2="110" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-200" y="120" fill="#1e293b" fontSize="12">x₂</text>
                </g>
                
                <g transform="translate(580, 200)">
                  <text x="-100" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">平面填充等高线</text>
                  
                  <rect x="-120" y="-120" width="240" height="240" fill="#fef3c7"/>
                  
                  <ellipse cx="0" cy="20" rx="80" ry="60" fill="#86efac" opacity="0.4"/>
                  <ellipse cx="0" cy="20" rx="60" ry="45" fill="#4ade80" opacity="0.5"/>
                  <ellipse cx="0" cy="20" rx="40" ry="30" fill="#22c55e" opacity="0.6"/>
                  <ellipse cx="0" cy="20" rx="20" ry="15" fill="#16a34a" opacity="0.7"/>
                  
                  <ellipse cx="-50" cy="-60" rx="40" ry="30" fill="#fca5a5" opacity="0.5"/>
                  <ellipse cx="60" cy="-50" rx="35" ry="25" fill="#ef4444" opacity="0.5"/>
                  
                  <ellipse cx="-40" cy="80" rx="30" ry="20" fill="#93c5fd" opacity="0.5"/>
                  <ellipse cx="50" cy="70" rx="30" ry="20" fill="#60a5fa" opacity="0.5"/>
                  
                  <line x1="-120" y1="125" x2="120" y2="125" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="100" y="145" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-125" y1="120" x2="-125" y2="-120" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="-145" y="-100" fill="#1e293b" fontSize="12">x₂</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 13. 二阶偏导 fx₁x₁ 曲面和平面填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">对 x₂ 二阶偏导</h3>
            <p className="text-slate-700 mb-4">
              fx₂(x₁, x₂) 对 x₂ 求一阶偏导得到 f(x₁, x₂) 对 x₂ 的二阶偏导：
            </p>
            <div className="bg-white p-6 rounded-lg mb-6">
              <div className="font-mono text-center text-2xl text-blue-900">
                ∂/∂x₂ (∂f/∂x₂) = ∂²f/∂x₂² = fx₂x₂ = (fx₂)x₂
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (6)</p>
            </div>
            <p className="text-slate-700 mb-4">
              图 14 所示为二阶偏导 fx₂x₂ 曲面和平面填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <linearGradient id="grad3d2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
                
                <g transform="translate(200, 200)">
                  <text x="-60" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">fx₂x₂(x₁, x₂) 曲面</text>
                  
                  <path d="M -120,-60 L -60,-80 L 0,-60 L 60,-40 L 120,-60" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,-20 L -60,-35 L 0,-20 L 60,-5 L 120,-20" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,20 L -60,10 L 0,25 L 60,35 L 120,20" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,60 L -60,50 L 0,65 L 60,75 L 120,60" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M -120,-60 L -120,60" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M -60,-80 L -60,50" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 0,-60 L 0,65" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 60,-40 L 60,75" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 120,-60 L 120,60" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  
                  <polygon points="-120,60 -40,85 40,85 120,60 80,25 -80,25" fill="url(#grad3d2)" opacity="0.7"/>
                  
                  <line x1="-140" y1="90" x2="100" y2="90" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="105" y="95" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-140" y1="90" x2="-140" y2="-120" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-175" y="-110" fill="#1e293b" fontSize="12">fx₂x₂</text>
                  
                  <line x1="-140" y1="90" x2="-180" y2="110" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-200" y="120" fill="#1e293b" fontSize="12">x₂</text>
                </g>
                
                <g transform="translate(580, 200)">
                  <text x="-100" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">平面填充等高线</text>
                  
                  <rect x="-120" y="-120" width="240" height="240" fill="#fef3c7"/>
                  
                  <ellipse cx="20" cy="0" rx="60" ry="80" fill="#7dd3fc" opacity="0.4"/>
                  <ellipse cx="20" cy="0" rx="45" ry="60" fill="#38bdf8" opacity="0.5"/>
                  <ellipse cx="20" cy="0" rx="30" ry="40" fill="#0ea5e9" opacity="0.6"/>
                  <ellipse cx="20" cy="0" rx="15" ry="20" fill="#0284c7" opacity="0.7"/>
                  
                  <ellipse cx="-60" cy="-50" rx="30" ry="40" fill="#fca5a5" opacity="0.5"/>
                  <ellipse cx="-50" cy="60" rx="25" ry="35" fill="#ef4444" opacity="0.5"/>
                  
                  <ellipse cx="80" cy="-40" rx="20" ry="30" fill="#fde68a" opacity="0.5"/>
                  <ellipse cx="70" cy="50" rx="20" ry="30" fill="#fbbf24" opacity="0.5"/>
                  
                  <line x1="-120" y1="125" x2="120" y2="125" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="100" y="145" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-125" y1="120" x2="-125" y2="-120" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="-145" y="-100" fill="#1e293b" fontSize="12">x₂</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 14. 二阶偏导 fx₂x₂ 曲面和平面填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">二阶混合偏导</h3>
            <p className="text-slate-700 mb-4">
              fx₁(x₁, x₂) 对 x₂ 求一阶偏导得到 f(x₁, x₂) 先对 x₁、后对 x₂ 二阶混合偏导，记做：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-orange-900">
                ∂/∂x₂ (∂f/∂x₁) = ∂²f/∂x₁∂x₂ = fx₁x₂ = (fx₁)x₂
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (7)</p>
              <p className="text-center text-xs text-orange-700 mt-2">⚠️ 请大家注意偏导先后顺序，先 x₁ 后 x₂</p>
            </div>
            
            <p className="text-slate-700 mb-4">
              fx₂(x₁, x₂) 对 x₁ 求一阶偏导得到 f(x₁, x₂) 先对 x₂、后对 x₁ 二阶混合偏导：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-amber-900">
                ∂/∂x₁ (∂f/∂x₂) = ∂²f/∂x₂∂x₁ = fx₂x₁ = (fx₂)x₁
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (8)</p>
              <p className="text-center text-xs text-amber-700 mt-2">⚠️ 请大家注意偏导先后顺序，先 x₂ 后 x₁</p>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500 mb-6">
              <p className="text-red-900">
                <strong>⚠️ 首次接触的同学往往会混淆混合偏导的先后顺序。</strong>不同教材对记法的约定存在顺序颠倒。为了方便大家分辨，本书沿用《高等数学》中记法约定。
              </p>
            </div>

            <p className="text-slate-700 mb-4">
              如果函数 f(x₁, x₂) 在某个特定区域的两个二阶混合偏导 fx₁x₂、fx₂x₁ 连续，那么这两个混合偏导数相等，即：
            </p>
            <div className="bg-white p-6 rounded-lg mb-6">
              <div className="font-mono text-center text-2xl text-indigo-900">
                ∂²f/∂x₁∂x₂ = ∂²f/∂x₂∂x₁
              </div>
              <p className="text-center text-sm text-slate-600 mt-3">公式 (9)</p>
            </div>

            <p className="text-slate-700 mb-4">
              对于 (3)，函数的二阶偏导连续。因此，fx₂x₁ 和 fx₁x₂ 等价。图 15 所示为二阶偏导 fx₁x₂ (= fx₂x₁) 曲面和填充等高线。
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-6">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                <defs>
                  <linearGradient id="grad3d3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c4b5fd" />
                    <stop offset="50%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                
                <g transform="translate(200, 200)">
                  <text x="-60" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">fx₁x₂(x₁, x₂) 曲面</text>
                  
                  <path d="M -120,-50 Q -60,-70 0,-50 Q 60,-30 120,-50" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,-10 Q -60,-20 0,0 Q 60,20 120,-10" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,30 Q -60,20 0,40 Q 60,60 120,30" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  <path d="M -120,70 Q -60,60 0,80 Q 60,90 120,70" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                  
                  <path d="M -120,-50 L -120,70" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M -60,-70 L -60,60" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 0,-50 L 0,80" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 60,-30 L 60,90" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  <path d="M 120,-50 L 120,70" stroke="#94a3b8" strokeWidth="1" opacity="0.5"/>
                  
                  <polygon points="-120,70 -40,95 40,95 120,70 100,35 -100,35" fill="url(#grad3d3)" opacity="0.7"/>
                  
                  <line x1="-140" y1="90" x2="100" y2="90" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="105" y="95" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-140" y1="90" x2="-140" y2="-120" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-175" y="-110" fill="#1e293b" fontSize="12">fx₁x₂</text>
                  
                  <line x1="-140" y1="90" x2="-180" y2="110" stroke="#1e293b" strokeWidth="2"/>
                  <text x="-200" y="120" fill="#1e293b" fontSize="12">x₂</text>
                </g>
                
                <g transform="translate(580, 200)">
                  <text x="-100" y="-160" fill="#1e293b" fontSize="14" fontWeight="bold">平面填充等高线</text>
                  
                  <rect x="-120" y="-120" width="240" height="240" fill="#fef3c7"/>
                  
                  <ellipse cx="-40" cy="-50" rx="35" ry="30" fill="#7dd3fc" opacity="0.5" transform="rotate(-30 -40 -50)"/>
                  <ellipse cx="50" cy="-60" rx="30" ry="25" fill="#60a5fa" opacity="0.5" transform="rotate(20 50 -60)"/>
                  
                  <ellipse cx="-50" cy="50" rx="40" ry="35" fill="#fca5a5" opacity="0.5" transform="rotate(40 -50 50)"/>
                  <ellipse cx="60" cy="60" rx="35" ry="30" fill="#ef4444" opacity="0.5" transform="rotate(-25 60 60)"/>
                  
                  <path d="M -30,-10 Q 0,0 30,10" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                  <path d="M -60,20 Q 0,0 50,-30" fill="none" stroke="#a78bfa" strokeWidth="2"/>
                  
                  <ellipse cx="0" cy="0" rx="25" ry="20" fill="#c4b5fd" opacity="0.6"/>
                  
                  <line x1="-120" y1="125" x2="120" y2="125" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="100" y="145" fill="#1e293b" fontSize="12">x₁</text>
                  
                  <line x1="-125" y1="120" x2="-125" y2="-120" stroke="#1e293b" strokeWidth="2" markerEnd="url(#arrow)"/>
                  <text x="-145" y="-100" fill="#1e293b" fontSize="12">x₂</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 15. 二阶偏导 fx₁x₂ (= fx₂x₁) 曲面和填充等高线</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">和杨辉三角的联系</h3>
            <p className="text-slate-700 mb-4">
              图 16 所示为偏导数和杨辉三角的联系。
            </p>
            
            <div className="bg-white p-6 rounded-lg">
              <svg viewBox="0 0 600 450" className="w-full h-auto">
                <circle cx="300" cy="50" r="30" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
                <text x="280" y="60" fill="#1e40af" fontSize="16" fontWeight="bold">f(x₁, x₂)</text>
                
                <line x1="280" y1="80" x2="220" y2="140" stroke="#3b82f6" strokeWidth="2"/>
                <line x1="320" y1="80" x2="380" y2="140" stroke="#3b82f6" strokeWidth="2"/>
                
                <circle cx="200" cy="160" r="25" fill="#fecaca" stroke="#ef4444" strokeWidth="2"/>
                <text x="185" y="168" fill="#dc2626" fontSize="14">∂f/∂x₁</text>
                
                <circle cx="400" cy="160" r="25" fill="#fecaca" stroke="#ef4444" strokeWidth="2"/>
                <text x="385" y="168" fill="#dc2626" fontSize="14">∂f/∂x₂</text>
                
                <line x1="180" y1="185" x2="120" y2="245" stroke="#3b82f6" strokeWidth="2"/>
                <line x1="220" y1="185" x2="280" y2="245" stroke="#3b82f6" strokeWidth="2"/>
                
                <line x1="380" y1="185" x2="320" y2="245" stroke="#3b82f6" strokeWidth="2"/>
                <line x1="420" y1="185" x2="480" y2="245" stroke="#3b82f6" strokeWidth="2"/>
                
                <circle cx="100" cy="270" r="22" fill="#fde68a" stroke="#f59e0b" strokeWidth="2"/>
                <text x="70" y="265" fill="#ea580c" fontSize="11">∂/∂x₁(∂f/∂x₁)</text>
                <text x="70" y="280" fill="#ea580c" fontSize="10">=∂²f/∂x₁²</text>
                <text x="77" y="295" fill="#ea580c" fontSize="10">=fx₁x₁</text>
                
                <circle cx="300" cy="270" r="22" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="2"/>
                <text x="270" y="265" fill="#7c3aed" fontSize="11">∂/∂x₂(∂f/∂x₁)</text>
                <text x="265" y="280" fill="#7c3aed" fontSize="10">=∂²f/∂x₁∂x₂</text>
                <text x="272" y="295" fill="#7c3aed" fontSize="10">=fx₁x₂</text>
                
                <circle cx="300" cy="270" r="22" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3,3"/>
                <text x="270" y="320" fill="#7c3aed" fontSize="11">∂/∂x₁(∂f/∂x₂)</text>
                <text x="265" y="335" fill="#7c3aed" fontSize="10">=∂²f/∂x₂∂x₁</text>
                <text x="272" y="350" fill="#7c3aed" fontSize="10">=fx₂x₁</text>
                
                <circle cx="500" cy="270" r="22" fill="#fde68a" stroke="#f59e0b" strokeWidth="2"/>
                <text x="470" y="265" fill="#ea580c" fontSize="11">∂/∂x₂(∂f/∂x₂)</text>
                <text x="470" y="280" fill="#ea580c" fontSize="10">=∂²f/∂x₂²</text>
                <text x="477" y="295" fill="#ea580c" fontSize="10">=fx₂x₂</text>
                
                <rect x="200" y="380" width="200" height="50" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2"/>
                <text x="220" y="400" fill="#0369a1" fontSize="12" fontWeight="bold">对应杨辉三角</text>
                <text x="240" y="420" fill="#0369a1" fontSize="14">1 &nbsp;&nbsp; 2 &nbsp;&nbsp; 1</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 16. 杨辉三角在偏导数的应用</p>
            </div>
          </div>

          <div className="mb-8">
            <SecondDerivativeCurvature />
          </div>
        </section>

        {/* 16.4 偏导数为 0 的点：驻点 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            16.4 偏导数为 0 的点：驻点
          </h2>
          
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700 mb-4">
              如果某个二元函数 f(x₁, x₂) 在某一点 (x₁⁰, x₂⁰) 处对 x₁、x₂ 的一阶偏导数都存在，并且都为 0，即：
            </p>
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-2xl text-indigo-900 mb-3">
                fx₁(x₁⁰, x₂⁰) = 0
              </div>
              <div className="font-mono text-center text-2xl text-indigo-900">
                fx₂(x₁⁰, x₂⁰) = 0
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">公式 (10)</p>
            </div>
            <p className="text-slate-700">
              则称点 (x₁⁰, x₂⁰) 为函数 f(x₁, x₂) 的<strong className="text-indigo-900">驻点</strong>或<strong className="text-indigo-900">稳定点</strong>（stationary point）。
            </p>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">驻点的几何意义</h3>
            <p className="text-slate-700 mb-4">
              在驻点处，函数曲面在该点的切平面是水平的（平行于 x₁x₂ 平面）。这意味着：
            </p>
            <ul className="space-y-2 text-slate-700 ml-6">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 mt-1">▸</span>
                <span>沿 x₁ 方向，函数值既不增加也不减少</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">▸</span>
                <span>沿 x₂ 方向，函数值既不增加也不减少</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 mt-1">▸</span>
                <span>驻点可能是极大值点、极小值点或鞍点</span>
              </li>
            </ul>
            
            <div className="bg-white p-6 rounded-lg mt-6">
              <svg viewBox="0 0 900 400" className="w-full h-auto">
                <defs>
                  <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="#1e293b" />
                  </marker>
                  <radialGradient id="minGrad" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#86efac" />
                  </radialGradient>
                  <radialGradient id="maxGrad" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#fca5a5" />
                  </radialGradient>
                  <linearGradient id="saddleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
                
                <g transform="translate(150, 200)">
                  <text x="-30" y="-180" fill="#1e293b" fontSize="16" fontWeight="bold">极小值点</text>
                  
                  <ellipse cx="0" cy="0" rx="100" ry="70" fill="url(#minGrad)" opacity="0.5"/>
                  <ellipse cx="0" cy="0" rx="70" ry="50" fill="url(#minGrad)" opacity="0.6"/>
                  <ellipse cx="0" cy="0" rx="40" ry="30" fill="url(#minGrad)" opacity="0.7"/>
                  
                  <circle cx="0" cy="0" r="8" fill="#16a34a" stroke="#fff" strokeWidth="2"/>
                  <text x="-40" y="-15" fill="#16a34a" fontSize="12" fontWeight="bold">(x₁⁰, x₂⁰)</text>
                  
                  <line x1="-120" y1="85" x2="120" y2="85" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="125" y="90" fill="#64748b" fontSize="11">x₁</text>
                  
                  <line x1="-115" y1="80" x2="-115" y2="-80" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="-135" y="-70" fill="#64748b" fontSize="11">x₂</text>
                  
                  <text x="-50" y="120" fill="#16a34a" fontSize="13" fontWeight="bold">fx₁ = 0, fx₂ = 0</text>
                  <text x="-60" y="138" fill="#15803d" fontSize="11">局部最低点</text>
                </g>
                
                <g transform="translate(450, 200)">
                  <text x="-30" y="-180" fill="#1e293b" fontSize="16" fontWeight="bold">极大值点</text>
                  
                  <ellipse cx="0" cy="0" rx="100" ry="70" fill="url(#maxGrad)" opacity="0.5"/>
                  <ellipse cx="0" cy="0" rx="70" ry="50" fill="url(#maxGrad)" opacity="0.6"/>
                  <ellipse cx="0" cy="0" rx="40" ry="30" fill="url(#maxGrad)" opacity="0.7"/>
                  
                  <circle cx="0" cy="0" r="8" fill="#dc2626" stroke="#fff" strokeWidth="2"/>
                  <text x="-40" y="-15" fill="#dc2626" fontSize="12" fontWeight="bold">(x₁⁰, x₂⁰)</text>
                  
                  <line x1="-120" y1="85" x2="120" y2="85" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="125" y="90" fill="#64748b" fontSize="11">x₁</text>
                  
                  <line x1="-115" y1="80" x2="-115" y2="-80" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="-135" y="-70" fill="#64748b" fontSize="11">x₂</text>
                  
                  <text x="-50" y="120" fill="#dc2626" fontSize="13" fontWeight="bold">fx₁ = 0, fx₂ = 0</text>
                  <text x="-60" y="138" fill="#991b1b" fontSize="11">局部最高点</text>
                </g>
                
                <g transform="translate(750, 200)">
                  <text x="-20" y="-180" fill="#1e293b" fontSize="16" fontWeight="bold">鞍点</text>
                  
                  <ellipse cx="-40" cy="-40" rx="60" ry="40" fill="#3b82f6" opacity="0.4" transform="rotate(-45 -40 -40)"/>
                  <ellipse cx="40" cy="40" rx="60" ry="40" fill="#f59e0b" opacity="0.4" transform="rotate(-45 40 40)"/>
                  
                  <ellipse cx="-30" cy="30" rx="60" ry="40" fill="#a78bfa" opacity="0.4" transform="rotate(45 -30 30)"/>
                  <ellipse cx="30" cy="-30" rx="60" ry="40" fill="#8b5cf6" opacity="0.4" transform="rotate(45 30 -30)"/>
                  
                  <path d="M -80,-20 Q 0,0 80,20" fill="none" stroke="#8b5cf6" strokeWidth="2"/>
                  <path d="M -80,20 Q 0,0 80,-20" fill="none" stroke="#f59e0b" strokeWidth="2"/>
                  
                  <circle cx="0" cy="0" r="8" fill="#7c3aed" stroke="#fff" strokeWidth="2"/>
                  <text x="-40" y="-15" fill="#7c3aed" fontSize="12" fontWeight="bold">(x₁⁰, x₂⁰)</text>
                  
                  <line x1="-120" y1="85" x2="120" y2="85" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="125" y="90" fill="#64748b" fontSize="11">x₁</text>
                  
                  <line x1="-115" y1="80" x2="-115" y2="-80" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                  <text x="-135" y="-70" fill="#64748b" fontSize="11">x₂</text>
                  
                  <text x="-50" y="120" fill="#7c3aed" fontSize="13" fontWeight="bold">fx₁ = 0, fx₂ = 0</text>
                  <text x="-55" y="138" fill="#6d28d9" fontSize="11">既非极大也非极小</text>
                </g>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 17. 三种类型的驻点：极小值点、极大值点和鞍点</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">判断驻点类型：二阶偏导数判别法</h3>
            <p className="text-slate-700 mb-4">
              对于驻点 (x₁⁰, x₂⁰)，可以通过 Hessian 矩阵来判断其类型：
            </p>
            
            <div className="bg-white p-6 rounded-lg mb-4">
              <div className="font-mono text-center text-xl text-slate-800 mb-4">
                H = [fx₁x₁(x₁⁰, x₂⁰)  fx₁x₂(x₁⁰, x₂⁰)]
              </div>
              <div className="font-mono text-center text-xl text-slate-800">
                &nbsp;&nbsp;&nbsp;&nbsp;[fx₂x₁(x₁⁰, x₂⁰)  fx₂x₂(x₁⁰, x₂⁰)]
              </div>
              <p className="text-center text-sm text-slate-600 mt-4">Hessian 矩阵</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-300">
                <h4 className="font-bold text-green-900 mb-2">极小值点</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <p>det(H) {'>'} 0</p>
                  <p>fx₁x₁ {'>'} 0</p>
                </div>
                <p className="text-xs text-green-700 mt-2">💡 函数在该点达到局部最小</p>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg border-2 border-red-300">
                <h4 className="font-bold text-red-900 mb-2">极大值点</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <p>det(H) {'>'} 0</p>
                  <p>fx₁x₁ {'<'} 0</p>
                </div>
                <p className="text-xs text-red-700 mt-2">💡 函数在该点达到局部最大</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-300">
                <h4 className="font-bold text-purple-900 mb-2">鞍点</h4>
                <div className="text-sm text-slate-700 space-y-1">
                  <p>det(H) {'<'} 0</p>
                </div>
                <p className="text-xs text-purple-700 mt-2">💡 既非极大也非极小</p>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500 mt-4">
              <p className="text-yellow-900 text-sm">
                <strong>⚠️ 注意：</strong>如果 det(H) = 0，则该判别法失效，需要用其他方法判断。
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">判别流程图</h3>
            
            <div className="bg-white p-6 rounded-lg">
              <svg viewBox="0 0 700 500" className="w-full h-auto">
                <defs>
                  <marker id="arrow2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L7,3 z" fill="#475569" />
                  </marker>
                </defs>
                
                <rect x="250" y="20" width="200" height="60" rx="10" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
                <text x="280" y="45" fill="#1e40af" fontSize="14" fontWeight="bold">找到驻点 (x₁⁰, x₂⁰)</text>
                <text x="280" y="65" fill="#1e40af" fontSize="12">fx₁ = 0, fx₂ = 0</text>
                
                <line x1="350" y1="80" x2="350" y2="110" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                
                <rect x="220" y="110" width="260" height="50" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="250" y="140" fill="#92400e" fontSize="13" fontWeight="bold">计算 Hessian 矩阵的行列式</text>
                
                <line x1="350" y1="160" x2="350" y2="190" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                
                <path d="M 350,190 L 450,240 L 350,290 L 250,240 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2"/>
                <text x="315" y="245" fill="#075985" fontSize="13" fontWeight="bold">det(H) {'>'} 0?</text>
                
                <line x1="450" y1="240" x2="550" y2="240" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="465" y="235" fill="#16a34a" fontSize="12" fontWeight="bold">是</text>
                
                <line x1="250" y1="240" x2="150" y2="240" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="185" y="235" fill="#dc2626" fontSize="12" fontWeight="bold">否</text>
                
                <path d="M 550,240 L 620,290 L 550,340 L 480,290 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="520" y="295" fill="#92400e" fontSize="12" fontWeight="bold">fx₁x₁ {'>'} 0?</text>
                
                <line x1="620" y1="290" x2="665" y2="290" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="630" y="285" fill="#16a34a" fontSize="11" fontWeight="bold">是</text>
                
                <rect x="665" y="265" width="35" height="50" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2"/>
                <text x="667" y="280" fill="#15803d" fontSize="10" fontWeight="bold">极小</text>
                <text x="667" y="295" fill="#15803d" fontSize="10" fontWeight="bold">值点</text>
                
                <line x1="550" y1="340" x2="550" y2="380" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="555" y="365" fill="#dc2626" fontSize="11" fontWeight="bold">否</text>
                
                <rect x="520" y="380" width="60" height="50" rx="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="2"/>
                <text x="525" y="395" fill="#991b1b" fontSize="10" fontWeight="bold">极大值点</text>
                
                <path d="M 150,240 L 100,290 L 150,340 L 200,290 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
                <text x="120" y="295" fill="#92400e" fontSize="12" fontWeight="bold">det(H) {'<'} 0?</text>
                
                <line x1="100" y1="290" x2="50" y2="290" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="60" y="285" fill="#7c3aed" fontSize="11" fontWeight="bold">是</text>
                
                <rect x="10" y="265" width="40" height="50" rx="5" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2"/>
                <text x="15" y="280" fill="#6d28d9" fontSize="10" fontWeight="bold">鞍点</text>
                
                <line x1="150" y1="340" x2="150" y2="380" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <text x="155" y="365" fill="#64748b" fontSize="11" fontWeight="bold">否</text>
                
                <rect x="100" y="380" width="100" height="50" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
                <text x="110" y="395" fill="#475569" fontSize="10" fontWeight="bold">判别法失效</text>
                <text x="110" y="410" fill="#475569" fontSize="9">需用其他方法</text>
              </svg>
              <p className="text-center text-sm text-slate-600 mt-4">图 18. 使用 Hessian 矩阵判别驻点类型的流程</p>
            </div>
          </div>

          <div className="mb-8">
            <CriticalPointsFinder />
          </div>
        </section>

        {/* 章节总结 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">∂</div>
                <div className="font-semibold text-blue-900">一阶偏导</div>
                <div className="text-xs text-slate-600 mt-2">方向变化率</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">•</div>
                <div className="font-semibold text-red-900">驻点</div>
                <div className="text-xs text-slate-600 mt-2">局部平坦</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">H</div>
                <div className="font-semibold text-purple-900">Hessian</div>
                <div className="text-xs text-slate-600 mt-2">曲率矩阵</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded">
              <h4 className="font-semibold text-slate-800 mb-4">核心概念</h4>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">▸</span>
                  <span>偏导数：∂f/∂x和∂f/∂y分别描述f在x和y方向的变化率</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">▸</span>
                  <span>驻点：满足∂f/∂x=0且∂f/∂y=0的点，函数在该点局部平坦</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">▸</span>
                  <span>二阶偏导数：描述函数的曲率，用于判断驻点类型</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">▸</span>
                  <span>Hessian矩阵：H = [[∂²f/∂x², ∂²f/∂x∂y], [∂²f/∂x∂y, ∂²f/∂y²]]</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 mt-1">▸</span>
                  <span>驻点分类：det(H){'>'} 0且∂²f/∂x²{'>'} 0→极小；det(H){'>'} 0且∂²f/∂x²{'<'} 0→极大；det(H){'<'} 0→鞍点</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 应用场景 */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-900 mb-4">🎯 实际应用</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded">
                <strong className="text-blue-700">机器学习</strong>
                <p className="text-sm text-slate-600 mt-2">
                  梯度下降算法使用偏导数计算梯度，牛顿法使用Hessian矩阵加速收敛。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-red-700">优化问题</strong>
                <p className="text-sm text-slate-600 mt-2">
                  找到函数的驻点，通过Hessian矩阵判断是极大、极小还是鞍点。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-purple-700">经济学</strong>
                <p className="text-sm text-slate-600 mt-2">
                  多元函数优化应用于成本最小化、效用最大化等问题。
                </p>
              </div>
              <div className="bg-white p-4 rounded">
                <strong className="text-green-700">图像处理</strong>
                <p className="text-sm text-slate-600 mt-2">
                  偏导数用于边缘检测、特征提取等图像分析任务。
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch15" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch15 极限与导数
          </Link>
          <Link 
            href="/book3/ch17" 
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch17 下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
