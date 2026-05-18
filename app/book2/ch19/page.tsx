import Link from 'next/link';
import FibonacciSpiral from '@/components/book2/FibonacciSpiral';
import PadovanTriangles from '@/components/book2/PadovanTriangles';
import RecamanSequence from '@/components/book2/RecamanSequence';
import SeriesLimitVisualizer from '@/components/book2/SeriesLimitVisualizer';

export default function Chapter19() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-purple-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <h1 className="text-5xl font-bold mb-4">趣味数列可视化</h1>
          <p className="text-2xl text-purple-100 mb-2">从斐波那契到雷卡曼</p>
          <p className="text-purple-200">探索经典数列的几何美学与极限思想</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* 斐波那契数列 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">斐波那契数列：黄金螺旋</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              斐波那契数列是数学中最著名的数列之一，定义为：F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2)。
              每一项都是前两项之和，生成序列：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55...
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              这个简单的递归规律蕴含着深刻的数学之美。相邻两项的比值F(n+1)/F(n)会逐渐趋向黄金比例φ ≈ 1.618，
              这是自然界中最和谐的比例关系。更神奇的是，斐波那契数列可以用正方形螺旋的形式展现，
              每个正方形的边长对应数列中的一个数，连接这些正方形的弧线形成了著名的"黄金螺旋"。
            </p>
          </div>

          <FibonacciSpiral />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">🌻 自然界的斐波那契</h3>
              <p className="text-purple-800">
                向日葵种子排列、松果鳞片、鹦鹉螺贝壳的螺旋，都遵循斐波那契数列。
                这种排列方式能最大化空间利用率，是自然选择的结果。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl">
              <h3 className="text-xl font-semibold text-pink-900 mb-3">🎨 艺术中的黄金分割</h3>
              <p className="text-pink-800">
                达芬奇的画作、帕特农神庙的比例、现代设计中的黄金矩形，
                都巧妙运用了黄金分割原理，展现和谐之美。
              </p>
            </div>
          </div>
        </section>

        {/* 巴都万数列 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">巴都万数列：三角螺旋</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              与斐波那契类似，巴都万数列采用三项递归：P(0) = P(1) = P(2) = 1, P(n) = P(n-2) + P(n-3)。
              生成序列：1, 1, 1, 2, 2, 3, 4, 5, 7, 9, 12, 16, 21, 28...
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              相邻项的比值趋向"塑性常数"ψ ≈ 1.324。用等边三角形可视化巴都万数列，
              每个三角形边长对应数列值，按特定规律排列形成向外扩展的螺旋结构。
              前6个三角形的位置需要特殊设定，从第7个开始遵循递归规律。
            </p>
          </div>

          <PadovanTriangles />

          <div className="mt-8 p-6 bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl">
            <h3 className="text-xl font-semibold text-rose-900 mb-3">🔺 递归之美</h3>
            <p className="text-rose-800">
              巴都万数列展示了不同于斐波那契的递归模式。通过60度旋转矩阵计算等边三角形顶点，
              体现了数列与几何变换的深刻联系。三角形螺旋的生长规律反映了三项递归的本质。
            </p>
          </div>
        </section>

        {/* 雷卡曼数列 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">雷卡曼数列：彩虹圆弧</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              雷卡曼数列采用条件递归规则：a₀ = 0，对于n≥1，优先尝试aₙ = aₙ₋₁ - n，
              如果结果为负或已存在于数列中，则改用aₙ = aₙ₋₁ + n。
              生成序列：0, 1, 3, 6, 2, 7, 13, 20, 12, 21, 11, 22, 10, 23...
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              这个看似简单的规则产生了复杂而不可预测的序列。用半圆弧连接数列中相邻两项，
              圆心在两项中点，半径是差值的一半，交替向上/向下绘制。
              配合HSV色彩空间的彩虹映射，形成绚丽的"雷卡曼彩虹"图案。
            </p>
          </div>

          <RecamanSequence />

          <div className="mt-8 p-6 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl">
            <h3 className="text-xl font-semibold text-orange-900 mb-3">🌈 混沌中的秩序</h3>
            <p className="text-orange-800">
              雷卡曼数列具有不可预测性，但交替的半圆弧形成了和谐的视觉效果。
              这展示了数学中"混沌"与"秩序"的辩证关系：简单规则可以产生复杂行为，
              而复杂行为又能呈现出美的图案。
            </p>
          </div>
        </section>

        {/* 级数求和极限 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">无穷级数：极限的几何表达</h2>
          
          <div className="prose max-w-none mb-8">
            <p className="text-lg text-slate-700 leading-relaxed">
              无穷级数求和是微积分的核心概念。两个经典例子展示了不同的收敛行为：
            </p>
            <ul className="text-lg text-slate-700 space-y-2">
              <li><strong>几何级数I</strong>：∑(1/2)²ⁿ = (1/4)/(1-1/4) = 1/3，每一项是正方形面积</li>
              <li><strong>几何级数II</strong>：1/2 + 1/4 + 1/8 + ... = 1，芝诺悖论"日取其半，万世不竭"</li>
            </ul>
            <p className="text-lg text-slate-700 leading-relaxed">
              通过矩形的逐步添加动画，我们可以直观看到部分和如何逐渐逼近极限值。
              虽然永远无法完全达到极限，但可以无限接近。这就是极限思想的精髓。
            </p>
          </div>

          <SeriesLimitVisualizer />

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl">
              <h3 className="text-xl font-semibold text-amber-900 mb-3">∞ 芝诺悖论</h3>
              <p className="text-amber-800">
                古希腊哲学家芝诺提出：阿喀琉斯追乌龟，每次缩短一半距离，需要无穷步才能追上。
                极限理论解决了这个悖论：无穷项相加可以有有限和。
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-50 to-lime-50 rounded-xl">
              <h3 className="text-xl font-semibold text-yellow-900 mb-3">📐 微积分基础</h3>
              <p className="text-yellow-800">
                无穷级数是微积分的基石。泰勒级数、傅里叶级数等都建立在级数求和的基础上，
                使我们能用简单函数逼近复杂函数。
              </p>
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">💡 核心洞察</h2>
            <p className="text-purple-800 leading-relaxed text-lg">
              数列不仅是抽象的数学符号，更是自然规律和艺术美感的体现。
              斐波那契螺旋连接数学与生命，巴都万三角展现递归之美，雷卡曼圆弧描绘混沌秩序，
              级数求和揭示极限思想。通过几何可视化，我们看到了数学的内在和谐与统一。
              从简单规则到复杂图案，从有限步骤到无穷过程，数学之美正在于此。
            </p>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 19: 趣味数列可视化</p>
        </footer>
      </main>
    </div>
  );
}
