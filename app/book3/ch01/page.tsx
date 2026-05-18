import Link from 'next/link';
import IrrationalNumbersExplorer from '@/components/book3/IrrationalNumbersExplorer';
import ComplexPlaneVisualizer from '@/components/book3/ComplexPlaneVisualizer';
import EulerFormulaDemo from '@/components/book3/EulerFormulaDemo';
import MatrixStructureExplorer from '@/components/book3/MatrixStructureExplorer';
import MatrixVectorViewDemo from '@/components/book3/MatrixVectorViewDemo';
import SpecialMatricesDemo from '@/components/book3/SpecialMatricesDemo';
import MatrixArithmeticDemo from '@/components/book3/MatrixArithmeticDemo';

export default function Chapter01() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第01章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">万物皆数</h1>
          <p className="text-2xl text-blue-100 mb-2">Numbers · 从实数到复数</p>
          <p className="text-blue-200">探索数的世界：无理数、有理数、整数、自然数、素数到复数</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>返回目录</span>
          </Link>
          <Link 
            href="/book3/ch02" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch02 乘除</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 章节概述</h2>
          <p className="text-blue-800 mb-3">
            数是数学的基石。本章从最基础的自然数开始，逐步扩展到整数、有理数、无理数，
            最终到达复数——数系的完备化。理解数的本质是理解数学的第一步。
          </p>
          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">📐 实数系统</strong>
              <div className="text-slate-600 mt-1">自然数、整数、有理数、无理数</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">🔢 数学常数</strong>
              <div className="text-slate-600 mt-1">π、e、√2等重要无理数</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">🎯 复数系统</strong>
              <div className="text-slate-600 mt-1">复平面、极坐标、欧拉公式</div>
            </div>
          </div>
        </div>

        <section id="irrational" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.1 无理数与数学常数
          </h2>
          
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">三大数学常数</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-700 mb-2">π ≈ 3.14159...</div>
                <strong>圆周率</strong>
                <div className="text-slate-600 mt-2">
                  圆的周长与直径的比值。是几何学中最重要的常数，广泛应用于三角函数、概率论等领域。
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-700 mb-2">e ≈ 2.71828...</div>
                <strong>自然常数</strong>
                <div className="text-slate-600 mt-2">
                  自然对数的底数。在微积分、复分析、概率论中无处不在，是增长和衰减过程的基础。
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-700 mb-2">√2 ≈ 1.41421...</div>
                <strong>根号2</strong>
                <div className="text-slate-600 mt-2">
                  第一个被证明的无理数。正方形对角线与边长的比值，开启了无理数理论。
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <IrrationalNumbersExplorer />
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 无理数的特征：</strong>
              无理数是不能表示为两个整数之比的实数，其小数部分无限不循环。
              π、e、√2都是超越数，不能作为任何整系数多项式方程的根。
            </p>
          </div>
        </section>

        <section id="number-systems" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.2 数系的层次结构
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">📊 数系扩展过程</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">ℕ</div>
                  <div>
                    <strong className="text-blue-700">自然数</strong>
                    <div className="text-sm text-slate-600">1, 2, 3, ... 用于计数</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold text-sm">ℤ</div>
                  <div>
                    <strong className="text-cyan-700">整数</strong>
                    <div className="text-sm text-slate-600">..., -2, -1, 0, 1, 2, ... 引入负数</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">ℚ</div>
                  <div>
                    <strong className="text-green-700">有理数</strong>
                    <div className="text-sm text-slate-600">p/q（p,q为整数，q≠0）引入分数</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">ℝ</div>
                  <div>
                    <strong className="text-purple-700">实数</strong>
                    <div className="text-sm text-slate-600">有理数 + 无理数，填补数轴</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold text-sm">ℂ</div>
                  <div>
                    <strong className="text-pink-700">复数</strong>
                    <div className="text-sm text-slate-600">a + bi，完备的数系</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">🎯 素数的特殊性</h4>
              <p className="text-sm text-slate-600 mb-3">
                素数是只能被1和自身整除的大于1的自然数。素数是数论的基石，
                所有自然数都可以唯一分解为素数的乘积（算术基本定理）。
              </p>
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-slate-800">前20个素数：</strong>
                <div className="mt-2 font-mono text-sm text-blue-700">
                  2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71
                </div>
              </div>
              <div className="mt-4 text-xs text-slate-500">
                <strong>素数定理：</strong>小于n的素数个数约为 n/ln(n)
              </div>
            </div>
          </div>
        </section>

        <section id="complex" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.3 复数与复平面
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">🎨 复数的引入</h3>
            <p className="text-slate-700 mb-4">
              复数是形如 <strong className="font-mono">z = a + bi</strong> 的数，其中 a 为实部，b 为虚部，
              i 为虚数单位（i² = -1）。复数的引入解决了负数开平方的问题，使得多项式方程总有解。
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">代数形式</strong>
                <div className="text-slate-600 mt-1">z = a + bi</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">三角形式</strong>
                <div className="text-slate-600 mt-1">z = r(cos θ + i sin θ)</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">指数形式</strong>
                <div className="text-slate-600 mt-1">z = re^(iθ)</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <ComplexPlaneVisualizer />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">复数运算</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-slate-800">加法与减法</strong>
                <div className="text-slate-600 mt-2 space-y-1">
                  <div>(a+bi) + (c+di) = (a+c) + (b+d)i</div>
                  <div>(a+bi) - (c+di) = (a-c) + (b-d)i</div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-slate-800">乘法</strong>
                <div className="text-slate-600 mt-2">
                  (a+bi)(c+di) = (ac-bd) + (ad+bc)i
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-slate-800">模</strong>
                <div className="text-slate-600 mt-2">
                  |z| = √(a² + b²)
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <strong className="text-slate-800">辐角</strong>
                <div className="text-slate-600 mt-2">
                  arg(z) = arctan(b/a)
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="euler" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.4 欧拉公式
          </h2>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-indigo-800 mb-3">✨ 数学中最美的公式</h3>
            <p className="text-slate-700 mb-4">
              欧拉公式连接了数学中五个最重要的常数：e、i、π、1和0。
              它揭示了指数函数与三角函数的深刻联系，是复分析的基石。
            </p>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-indigo-700 mb-2">
                e^(iθ) = cos θ + i sin θ
              </div>
              <div className="text-lg text-slate-600">当 θ = π 时</div>
              <div className="text-4xl font-bold text-purple-700 mt-3">
                e^(iπ) + 1 = 0
              </div>
            </div>
          </div>

          <div className="mb-8">
            <EulerFormulaDemo />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h5 className="text-sm font-semibold text-blue-900 mb-2">🎯 欧拉公式的应用</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 简化三角函数运算</div>
                <div>• 傅里叶分析的基础</div>
                <div>• 量子力学中的波函数</div>
                <div>• 信号处理与通信</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h5 className="text-sm font-semibold text-purple-900 mb-2">💡 深刻意义</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 统一指数与三角函数</div>
                <div>• 复数乘法的几何意义</div>
                <div>• 单位圆上的旋转</div>
                <div>• 周期性与指数增长的联系</div>
              </div>
            </div>
          </div>
        </section>

        <section id="matrix" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.5 矩阵：数字排列成长方形
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">📊 矩阵的概念</h3>
            <p className="text-slate-700 mb-4">
              矩阵（matrix）是一系列数字以长方形方式排列的表格。矩阵将数据组织成有行、有列的结构，
              是现代数据科学和机器学习的基础数据结构。
            </p>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-center font-mono text-lg">
                <div className="mb-2">X<sub>n×D</sub></div>
                <div className="text-sm text-slate-600">
                  n 表示行数（样本数），D 表示列数（特征数）
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <MatrixStructureExplorer />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">矩阵表示</h4>
              <div className="space-y-3 text-sm">
                <div className="bg-blue-50 p-3 rounded">
                  <strong className="text-blue-700">维度表示：</strong>
                  <div className="font-mono mt-1">X<sub>n×D</sub> 或 X ∈ ℝ<sup>n×D</sup></div>
                  <div className="text-xs text-slate-600 mt-1">n行D列的实数矩阵</div>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <strong className="text-green-700">元素表示：</strong>
                  <div className="font-mono mt-1">x<sub>i,j</sub></div>
                  <div className="text-xs text-slate-600 mt-1">第i行第j列的元素</div>
                </div>
                <div className="bg-purple-50 p-3 rounded">
                  <strong className="text-purple-700">索引规则：</strong>
                  <div className="text-xs text-slate-600 mt-1">
                    • i: 1 到 n（行索引）<br/>
                    • j: 1 到 D（列索引）<br/>
                    • Python中从0开始
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">实际应用</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-xl">🌸</span>
                  <div>
                    <strong className="text-slate-800">鸢尾花数据集</strong>
                    <div className="text-slate-600 text-xs mt-1">
                      150×5矩阵：150个样本，5个特征
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">🖼️</span>
                  <div>
                    <strong className="text-slate-800">图像数据</strong>
                    <div className="text-slate-600 text-xs mt-1">
                      高×宽×通道的三维矩阵
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">📈</span>
                  <div>
                    <strong className="text-slate-800">时间序列</strong>
                    <div className="text-slate-600 text-xs mt-1">
                      时间点×变量的矩阵表示
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 为什么用n×D？</strong>
              在机器学习中，<strong className="text-blue-700">n</strong>通常表示样本数量，
              <strong className="text-green-700">D</strong>表示特征维度（dimension的首字母）。
              这种记号方便区分：<strong>一小写一大写</strong>，<strong>一个字母一个字母</strong>，
              且<strong>n和D</strong>两个字母区分度高，不易混淆。在数据科学中，通常用n来表示样本数。
            </p>
          </div>
        </section>

        <section id="matrix-views" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.6 矩阵：一排列向量，或一组行向量
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-green-800 mb-3">🔄 矩阵的两种视角</h3>
            <p className="text-slate-700 mb-4">
              矩阵可以看作是<strong className="text-blue-700">列向量的并排</strong>，
              也可以看作是<strong className="text-green-700">行向量的堆叠</strong>。
              这两种视角在不同的数学和应用场景中都非常重要。
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-4 rounded-lg">
                <strong className="text-blue-700">列向量视图：</strong>
                <div className="text-xs text-slate-600 mt-2">
                  • 矩阵 = [x<sup>(1)</sup>, x<sup>(2)</sup>, ..., x<sup>(D)</sup>]<br/>
                  • D个列向量，每个长度为n<br/>
                  • 用于特征空间表示
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <strong className="text-green-700">行向量视图：</strong>
                <div className="text-xs text-slate-600 mt-2">
                  • 矩阵 = [x<sub>(1)</sub>; x<sub>(2)</sub>; ...; x<sub>(n)</sub>]<br/>
                  • n个行向量，每个长度为D<br/>
                  • 用于样本数据表示
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <MatrixVectorViewDemo />
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">矩阵转置</h4>
            <p className="text-sm text-slate-700 mb-4">
              矩阵转置（transpose）是将矩阵的行列互换的操作，记作X<sup>T</sup>。
              转置后的矩阵，原来的第i行变成第i列，原来的第j列变成第j行。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <strong className="text-blue-700">转置定义：</strong>
                <div className="font-mono text-sm mt-2">
                  (X<sup>T</sup>)<sub>i,j</sub> = X<sub>j,i</sub>
                </div>
                <div className="text-xs text-slate-600 mt-2">
                  n×D矩阵转置后变为D×n矩阵
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <strong className="text-green-700">转置性质：</strong>
                <div className="text-xs text-slate-700 mt-2 space-y-1">
                  <div>• (X<sup>T</sup>)<sup>T</sup> = X</div>
                  <div>• (X+Y)<sup>T</sup> = X<sup>T</sup> + Y<sup>T</sup></div>
                  <div>• (XY)<sup>T</sup> = Y<sup>T</sup>X<sup>T</sup></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h5 className="text-sm font-semibold text-blue-900 mb-2">📊 列向量视角</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 线性代数运算</div>
                <div>• 向量空间理论</div>
                <div>• 矩阵分解</div>
                <div>• 特征值问题</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
              <h5 className="text-sm font-semibold text-green-900 mb-2">📈 行向量视角</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 数据表格</div>
                <div>• 样本观测</div>
                <div>• 统计分析</div>
                <div>• 机器学习</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h5 className="text-sm font-semibold text-purple-900 mb-2">🔄 转置应用</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 内积计算</div>
                <div>• 协方差矩阵</div>
                <div>• 对称矩阵</div>
                <div>• 正交变换</div>
              </div>
            </div>
          </div>
        </section>

        <section id="special-matrices" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.7 矩阵形状：每种形状都有特殊性质和用途
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">🔲 特殊矩阵</h3>
            <p className="text-slate-700 mb-4">
              矩阵的一般形状是长方形。但是矩阵有各种特殊形状，每种形状都有特殊的性质和用途。
              理解这些特殊矩阵是线性代数的基础。
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white p-3 rounded">
                <strong className="text-blue-700">向量：</strong>
                <div className="text-xs text-slate-600 mt-1">全1向量、零向量</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-green-700">方阵：</strong>
                <div className="text-xs text-slate-600 mt-1">单位矩阵、对角矩阵</div>
              </div>
              <div className="bg-white p-3 rounded">
                <strong className="text-purple-700">对称矩阵：</strong>
                <div className="text-xs text-slate-600 mt-1">X = X<sup>T</sup></div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <SpecialMatricesDemo />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">行数 = 列数：方阵</h4>
              <p className="text-sm text-slate-700 mb-4">
                行数等于列数的矩阵称为方阵（square matrix）。比如2×2矩阵。
                方阵有很多特殊的性质和运算。
              </p>
              <div className="space-y-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <strong className="text-blue-700">单位矩阵 I：</strong>
                  <div className="text-slate-600 mt-1">主对角线为1，其余为0</div>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <strong className="text-green-700">对角矩阵：</strong>
                  <div className="text-slate-600 mt-1">只有主对角线有非零元素</div>
                </div>
                <div className="bg-purple-50 p-2 rounded">
                  <strong className="text-purple-700">对称矩阵：</strong>
                  <div className="text-slate-600 mt-1">X<sub>i,j</sub> = X<sub>j,i</sub></div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">特殊向量</h4>
              <p className="text-sm text-slate-700 mb-4">
                在机器学习和数据分析中，一些特殊的向量经常出现，需要记住它们的记号。
              </p>
              <div className="space-y-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <strong className="text-blue-700">全1向量：</strong>
                  <div className="text-slate-600 mt-1 font-mono">1 = [1, 1, ..., 1]<sup>T</sup></div>
                  <div className="text-slate-500 mt-1">用于求和：1<sup>T</sup>x = Σx<sub>i</sub></div>
                </div>
                <div className="bg-slate-50 p-2 rounded">
                  <strong className="text-slate-700">零向量：</strong>
                  <div className="text-slate-600 mt-1 font-mono">0 = [0, 0, ..., 0]<sup>T</sup></div>
                  <div className="text-slate-500 mt-1">加法单位元：x + 0 = x</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-blue-900">
              <strong>⚠️ 注意：</strong>
              虽然这些矩阵都有自己的名字（<strong className="text-blue-700">矩阵力量</strong>），
              <strong className="text-red-700">大多数教科书不会完全采用这种记号</strong>。
              矩阵名称也是一个字母，只有矩阵和矩阵力量一致时才用矩阵力量，不是任何时候都用。
              比如 pandas.DataFrame 定义的数据帧中，列代表特征，比如性别、身高、体重、年龄等等；
              行一般代表样本，比如小张、小王、小李等等。而统计中，一般用<strong className="text-green-700">n</strong>来表示样本数，
              因此决定用<strong className="text-green-700">n</strong>来表示矩阵的行数。
            </p>
          </div>
        </section>

        <section id="matrix-arithmetic" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.8 矩阵加减：形状相同，对应位置，批量加减
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-green-800 mb-3">➕➖ 矩阵的加减法</h3>
            <p className="text-slate-700 mb-4">
              本节介绍矩阵加减法，矩阵相加或减数要求数要求数<strong className="text-blue-700">形状完全相同</strong>。
              矩阵加减可以批量对数据的加和减，并且加减矩阵的运算可以加快速度和简洁代码。
            </p>
            <div className="bg-white p-4 rounded">
              <div className="text-center font-mono text-sm">
                <div className="mb-2">要求：A和B形状相同 (m×n)</div>
                <div>结果：C = A ± B，形状仍为 m×n</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <MatrixArithmeticDemo />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">矩阵加法</h4>
              <p className="text-sm text-slate-700 mb-3">
                两个形状相同的矩阵可以相加，对应位置元素相加。
              </p>
              <div className="bg-blue-50 p-3 rounded font-mono text-xs">
                [1 2] + [1 0] = [2 2]<br/>
                [4 5]   [0 1]   [4 6]
              </div>
              <div className="text-xs text-slate-600 mt-3 space-y-1">
                <div><strong>性质：</strong></div>
                <div>• 交换律：A + B = B + A</div>
                <div>• 结合律：(A+B)+C = A+(B+C)</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">矩阵减法</h4>
              <p className="text-sm text-slate-700 mb-3">
                两个形状相同的矩阵可以相减，对应位置元素相减。
              </p>
              <div className="bg-orange-50 p-3 rounded font-mono text-xs">
                [1 2] - [1 0] = [0 2]<br/>
                [4 5]   [0 1]   [4 4]
              </div>
              <div className="text-xs text-slate-600 mt-3 space-y-1">
                <div><strong>应用：</strong></div>
                <div>• 误差计算：y - ŷ</div>
                <div>• 数据对比</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">标量乘法</h4>
              <p className="text-sm text-slate-700 mb-3">
                矩阵的每个元素都乘以同一个数字（标量）。
              </p>
              <div className="bg-purple-50 p-3 rounded font-mono text-xs">
                2 × [1 2] = [2 4]<br/>
                    [4 5]   [8 10]
              </div>
              <div className="text-xs text-slate-600 mt-3 space-y-1">
                <div><strong>性质：</strong></div>
                <div>• 分配律：k(A+B) = kA + kB</div>
                <div>• (kl)A = k(lA)</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">⚠️ 形状相同的要求</h4>
            <p className="text-sm text-slate-700 mb-4">
              (19)和(20)揭示了一个<strong className="text-red-700">一次性运算完成3个操作</strong>的关系式。
              <strong className="text-blue-700">⚠️ 注意</strong>，两个矩阵相加、减需<strong className="text-red-700">形状完全一致</strong>，
              否则无法相加减。矩阵形状不一致无法进行加减。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded">
                <div className="text-sm font-semibold text-green-700 mb-2">✅ 可以运算</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• 2×3 矩阵 + 2×3 矩阵 = 2×3 矩阵</div>
                  <div>• 3×1 向量 + 3×1 向量 = 3×1 向量</div>
                  <div>• 形状完全匹配</div>
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded">
                <div className="text-sm font-semibold text-red-700 mb-2">❌ 无法运算</div>
                <div className="text-xs text-slate-600 space-y-1">
                  <div>• 2×3 矩阵 + 3×2 矩阵</div>
                  <div>• 3×1 向量 + 2×1 向量</div>
                  <div>• 形状不匹配</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h5 className="text-sm font-semibold text-blue-900 mb-2">🚀 向量化运算</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• NumPy自动向量化</div>
                <div>• 比Python循环快得多</div>
                <div>• 代码简洁易读</div>
                <div>• GPU加速支持</div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border-l-4 border-green-500">
              <h5 className="text-sm font-semibold text-green-900 mb-2">📊 实际应用</h5>
              <div className="text-xs text-slate-700 space-y-1">
                <div>• 数据归一化：(X - μ) / σ</div>
                <div>• 梯度下降：w = w - α∇</div>
                <div>• 残差计算：e = y - ŷ</div>
                <div>• 数据预处理</div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 为什么要用矩阵？</strong>
              矩阵的<strong className="text-blue-700">批量运算能力</strong>是其最大优势。
              一次运算就能处理所有数据，而不需要写循环。这在机器学习中特别重要，
              因为数据集通常有成千上万个样本。使用NumPy等库时，这些运算都经过高度优化，
              <strong className="text-green-700">比手写循环快几十倍甚至上百倍</strong>。
              此外，<strong className="text-purple-700">矩阵加减要求形状完全一致</strong>，
              对应位置元素相加减，这一点非常重要。
            </p>
          </div>
        </section>

        <section id="summary" className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔢</div>
                <div className="font-semibold text-blue-900">数系扩展</div>
                <div className="text-xs text-blue-700">从自然数到复数的完整路径</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">π</div>
                <div className="font-semibold text-green-900">数学常数</div>
                <div className="text-xs text-green-700">π、e、√2的本质与应用</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🎨</div>
                <div className="font-semibold text-purple-900">复数理论</div>
                <div className="text-xs text-purple-700">复平面、欧拉公式</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <p className="text-sm text-slate-700">
                <strong className="text-blue-700">"万物皆数"</strong> 是毕达哥拉斯学派的信条。
                从自然数到复数，数系的每次扩展都是为了解决新的问题。
                理解数的本质，就是理解数学抽象化过程的本质。
                复数的引入完成了代数的闭包，使得所有多项式方程都有解，
                而欧拉公式则揭示了不同数学分支之间令人惊叹的深刻联系。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 返回目录
          </Link>
          <Link 
            href="/book3/ch02" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch02 乘除 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
