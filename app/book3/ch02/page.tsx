import Link from 'next/link';
import VectorMultiplicationDemo from '@/components/book3/VectorMultiplicationDemo';
import MatrixMultiplicationPerspective1 from '@/components/book3/MatrixMultiplicationPerspective1';
import MatrixMultiplicationPerspective2 from '@/components/book3/MatrixMultiplicationPerspective2';

export default function Chapter02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-cyan-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第02章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">乘除</h1>
          <p className="text-2xl text-cyan-100 mb-2">Multiplication & Division · 从标量到矩阵</p>
          <p className="text-cyan-200">深入乘除运算：幂、阶乘、内积、矩阵乘法与逆矩阵</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch01" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch01 万物皆数</span>
          </Link>
          <Link 
            href="/book3/ch03" 
            className="text-cyan-600 hover:text-cyan-800 flex items-center gap-2 font-semibold"
          >
            <span>Ch03 几何</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-cyan-50 to-teal-50 border-l-4 border-cyan-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-cyan-900 mb-3">📚 章节概述</h2>
          <p className="text-cyan-800 mb-3">
            乘除运算是数学的核心。本章从基本的乘法除法开始，逐步深入到幂运算、阶乘、向量内积，
            最终到达矩阵乘法和逆矩阵。理解这些运算是掌握线性代数和机器学习的关键。
          </p>
          <div className="grid md:grid-cols-4 gap-3 text-sm">
            <div className="bg-white p-3 rounded">
              <strong className="text-cyan-700">✖️ 基础运算</strong>
              <div className="text-slate-600 mt-1">乘法、除法、求余</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-teal-700">📐 向量运算</strong>
              <div className="text-slate-600 mt-1">内积、外积、逐项积</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-700">🔢 矩阵乘法</strong>
              <div className="text-slate-600 mt-1">两种视角理解</div>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-purple-700">🔄 逆矩阵</strong>
              <div className="text-slate-600 mt-1">求解线性方程</div>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.1 算术乘除：先乘除，后加减，括号内先算
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              本节回顾基本乘除法。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">乘法</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-cyan-700">乘法</strong>（multiplication）叫数学中名词各不相同。<strong className="text-blue-700">被乘数</strong>（multiplicand）和<strong className="text-green-700">乘数</strong>（multiplier），右侧是<strong className="text-purple-700">乘积</strong>（product），乘法运算本身叫<strong className="text-orange-700">作乘</strong>（times 或 multiplied by），<strong className="text-pink-700">乘法表</strong>（multiplication table 或 times table）是学数学的基石。
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-cyan-50 p-4 rounded-lg text-center">
                <div className="text-sm text-cyan-700 font-semibold mb-2">Multiplicand</div>
                <div className="text-2xl font-mono">2</div>
                <div className="text-xs text-slate-600 mt-1">被乘数</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-sm text-green-700 font-semibold mb-2">Multiplier</div>
                <div className="text-2xl font-mono">×3</div>
                <div className="text-xs text-slate-600 mt-1">乘数</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-sm text-purple-700 font-semibold mb-2">Product</div>
                <div className="text-2xl font-mono">=6</div>
                <div className="text-xs text-slate-600 mt-1">乘积</div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-sm font-semibold text-blue-800 mb-2">📊 示例：数轴上的乘法可视化</div>
              <div className="text-center font-mono text-lg mb-2">2 × 3 = 6</div>
              <div className="text-xs text-slate-600">
                在数轴上，所示两次数字上可看跳3位，比如2×3在数轴上表示2的3个连续拼接。
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-sm text-blue-900">
                <strong>💡 注意：</strong>
                介绍几个常用术语。有时叉乘可称为向量叉乘（<strong>cross product</strong> 或 <strong>vector product</strong>），完全另外一回事。在代数中，两个全号合并为<strong>乘积</strong>，可以写成<strong>implied multiplication</strong>，<strong>ab</strong>也可以写成<strong>a·b</strong>。
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">阶乘</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">某个正整数的阶乘</strong>（factorial）是所有小于它之2等于对那个<strong className="text-blue-700">正整数数的连乘积</strong>。比如，5的阶乘记成5!，对应的正整数就是从5乘到2×3×2×1。
            </p>
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <div className="font-mono text-xl mb-2">5! = 5×4×3×2×1</div>
                <div className="text-slate-600 text-sm">(1)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              特别地，定义<strong>0</strong>的阶乘<strong>0! = 1</strong>。本节有两个正整数累乘序列和阶乘都用到，一般列表合并两张表阶乘列表。
            </p>
            <div className="bg-white border-2 border-slate-200 p-4 rounded">
              <div className="text-sm font-mono text-center space-y-1">
                <div>1,  2,  6,  24,  120,  720,  5040,  40320,  362880,  3628800</div>
                <div className="text-xs text-slate-600">(2) 对应的累计乘积如提示下：</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">累计乘积</h3>
            <p className="text-slate-700 mb-4">
              对于一组数字，<strong className="text-green-700">累计乘积</strong>（cumulative product）也叫<strong className="text-blue-700">累积积</strong>，每每的运算状况应从这一类累积
积。比如，自始至终从1到10采用数都要不断累积积。
            </p>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
              <div className="text-center font-mono text-sm space-y-2">
                <div>1,  2,  3,  4,  5,  6,  7,  8,  ...</div>
                <div className="text-xs text-slate-600">(3)</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">除法</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-cyan-700">除法</strong>（division）是<strong className="text-blue-700">乘法的逆运算</strong>（reverse operation of multiplication），<strong className="text-green-700">被除数</strong>（dividend 或 numerator）<strong className="text-purple-700">除以</strong>（over 或 divided by）<strong className="text-orange-700">除数</strong>（divisor 或 denominator）得到<strong className="text-pink-700">商</strong>（quotient）。
            </p>

            <div className="grid md:grid-cols-4 gap-3 mb-6">
              <div className="bg-cyan-50 p-3 rounded text-center">
                <div className="text-xs text-cyan-700 font-semibold mb-1">Dividend</div>
                <div className="text-xl font-mono">6</div>
                <div className="text-xs text-slate-600">被除数</div>
              </div>
              <div className="bg-purple-50 p-3 rounded text-center">
                <div className="text-xs text-purple-700 font-semibold mb-1">÷</div>
                <div className="text-xl font-mono">÷</div>
                <div className="text-xs text-slate-600">除以</div>
              </div>
              <div className="bg-green-50 p-3 rounded text-center">
                <div className="text-xs text-green-700 font-semibold mb-1">Divisor</div>
                <div className="text-xl font-mono">3</div>
                <div className="text-xs text-slate-600">除数</div>
              </div>
              <div className="bg-orange-50 p-3 rounded text-center">
                <div className="text-xs text-orange-700 font-semibold mb-1">Quotient</div>
                <div className="text-xl font-mono">=2</div>
                <div className="text-xs text-slate-600">商</div>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-4">
              除法运算有可以<strong className="text-blue-700">以出有余</strong>（divisible），比如，6/3可以除以3<strong className="text-green-700">除尽3</strong>（six is divisible by three），<strong className="text-purple-700">除完有</strong>（remainder），比如，除 7 ÷ 2 = 1，此​时<strong className="text-orange-700">除法结果</strong>一般叫<strong className="text-pink-700">分数</strong>（fraction）或<strong className="text-red-700">小数</strong>（decimal）来表示。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">分数</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">常见见分数</strong>（fraction）是有<strong className="text-green-700">通用分数</strong>（common fraction 或 simple fraction），<strong className="text-purple-700">由分母</strong>（denominator）和<strong className="text-cyan-700">分子</strong>（numerator）组成，分数线<strong className="text-orange-700">横线或斜线</strong>（fraction bar 或 forward slash）/ 。
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
              <div className="text-center space-y-2">
                <div className="font-mono text-lg">1/2,  1/3,  1/4</div>
                <div className="text-sm text-slate-600">常见分数示例</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.2 向量乘法：标量乘法、向量内积、逐项积
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              这一节介绍三种重要的向量乘法：(1) <strong className="text-cyan-700">标量乘法</strong>（scalar multiplication）、(2) <strong className="text-blue-700">向量内积</strong>（inner product）、(3) <strong className="text-purple-700">逐项积</strong>（piecewise product）。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">标量乘法</h3>
            <p className="text-slate-700 mb-4">
              标量乘法运算中，向量是数的一维数组，同等对每一个 <strong className="text-cyan-700">e</strong> 的每个元素均与相同，相当于<strong className="text-blue-700">缩放</strong>。
            </p>
            <div className="bg-cyan-50 p-4 rounded-lg mb-4">
              <div className="text-center space-y-2">
                <div className="font-mono text-lg">2×[1 2 3] = [2×1  2×2  2×3] = [2  4  6]</div>
                <div className="text-sm text-slate-600">(4)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              重点，标量乘法列向量示例：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <div className="font-mono text-base">
                  <div>    [1]   [2×1]   [2]</div>
                  <div>2 × [2] = [2×2] = [4]</div>
                  <div>    [3]   [2×3]   [6]</div>
                </div>
                <div className="text-sm text-slate-600 mt-2">(5)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700">
              <strong>所以示例标量乘法法可示意。</strong>
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">向量内积</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-blue-700">向量内积</strong>（inner product）结果为标量。<strong className="text-green-700">向量内积又叫点积</strong>（scalar product）或<strong className="text-purple-700">点积</strong>（dot product）。
            </p>
            <p className="text-slate-700 mb-4">
              向量内积的运算较为<strong className="text-cyan-700">测量</strong>，两个向量同维度，对应位置上是元素相乘求两两元素和，比如两例行则向量内积：
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center space-y-2">
                <div className="font-mono text-base">
                  [1 2 3]·[4 3 2] = 1×4 + 2×3 + 3×2 = 4+6+6 = 16
                </div>
                <div className="text-sm text-slate-600">(7)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">计算两个列向量内积，比如：</p>
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <div className="font-mono text-base">
                  <div>[1]   [-1]</div>
                  <div>[2] · [ 0] = 1×(-1) + 2×0 + 3×1 = -1+0+3 = 2</div>
                  <div>[3]   [ 1]</div>
                </div>
                <div className="text-sm text-slate-600 mt-2">(8)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>所以示例为向量内积所习惯性表达。</strong>
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-4 rounded-r-lg mt-6">
              <h4 className="text-sm font-semibold text-blue-900 mb-3">向量内积的性质</h4>
              <div className="space-y-2 text-sm">
                <div className="bg-white p-3 rounded">
                  <strong className="text-blue-700">交换律（commutative）：</strong>
                  <div className="font-mono mt-1">a · b = b · a</div>
                  <div className="text-xs text-slate-600 mt-1">(9)</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-green-700">向量内积满足加法的分配律（distributive over vector addition）：</strong>
                  <div className="font-mono mt-1">a · (b + c) = a · b + a · c</div>
                  <div className="text-xs text-slate-600 mt-1">(10)</div>
                </div>
                <div className="bg-white p-3 rounded">
                  <strong className="text-purple-700">虽然，向量内积不满足结合律（associative）：</strong>
                  <div className="font-mono mt-1">(a · b) · c ≠ a · (b · c)</div>
                  <div className="text-xs text-slate-600 mt-1">(11)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">逐项积</h3>
            <p className="text-slate-700 mb-4">
              <strong className="text-purple-700">逐项积</strong>（piecewise product）也叫<strong className="text-blue-700">阿达马积</strong>（Hadamard product）、两个同维度向量同维度索对应位置的逐项积形成对应后新两量。结果是阵同对形图同类似于向量，送入和出逐元素相同。
            </p>
            <div className="bg-purple-50 p-4 rounded-lg mb-4">
              <div className="text-center space-y-2">
                <div className="font-mono text-base">
                  [1 2 3] ⊙ [4 5 6] = [1×4  2×5  3×6] = [4  10  18]
                </div>
                <div className="text-sm text-slate-600">(16)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>所以示例向量逐项积运算示意图。</strong>
            </p>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-4 rounded-r-lg mt-4">
              <p className="text-sm text-purple-900">
                <strong>⚠️ 注意：</strong>
                两个矩阵逐项积的运算规律是一是完形这些对应元素，矩阵形状不需相同，矩阵逐项积运算器别离对应逐元素相乘求。结果形状不变。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.3 矩阵乘法：重量级的线性代数运算规则
          </h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              矩阵乘法是数据科学各种代数运算中的基石。没有之一，一切句号就不存在。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">矩阵乘法规则</h3>
            <p className="text-slate-700 mb-4">
              A 占 B 两矩阵相乘的前提是<strong className="text-red-700">A 的列数等于 B 的行数</strong>。A 占 B 的<strong className="text-blue-700">乘积都是 AB</strong>，又 AB 是 matrix boldface capital A times matrix boldface capital B 的"the matrix product boldface capital A and boldface capital B"。
            </p>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <div className="text-center">
                <div className="font-mono text-lg mb-2">C<sub>m×n</sub> = A<sub>m×p</sub> @ B<sub>p×n</sub></div>
                <div className="text-sm text-slate-600">(18)</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              如果：所示，矩阵 A 的形状为 m×p， p 列，矩阵 B 的形状为 p×n， n 列，相当于产生 p 的 j 列的等效。
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mb-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">矩阵乘法分类</h3>
            <p className="text-slate-700 mb-4">
              本节后面介绍下面五类矩阵乘法：
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="bg-cyan-50 p-4 rounded-lg">
                  <strong className="text-cyan-700">Vector and vector</strong>
                  <div className="text-sm text-slate-600 mt-1">向量与向量</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-700">Matrix and vector</strong>
                  <div className="text-sm text-slate-600 mt-1">矩阵与向量</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <strong className="text-purple-700">Square matrix</strong>
                  <div className="text-sm text-slate-600 mt-1">方阵</div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-700">Diagonal matrix</strong>
                  <div className="text-sm text-slate-600 mt-1">对角矩阵</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <strong className="text-orange-700">Rectangular matrix</strong>
                  <div className="text-sm text-slate-600 mt-1">长方矩阵</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <VectorMultiplicationDemo />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.4 矩阵乘法第一视角
          </h2>
          
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              这一节介绍矩阵乘法的第一视角。
            </p>
          </div>

          <div className="mb-8">
            <MatrixMultiplicationPerspective1 />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.5 矩阵乘法第二视角
          </h2>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg mb-6">
            <p className="text-slate-700">
              下面，我们介绍矩阵乘法的第二视角。
            </p>
          </div>

          <div className="mb-8">
            <MatrixMultiplicationPerspective2 />
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            章节总结
          </h2>

          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-cyan-900 mb-6">关键要点</h3>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">✖️</div>
                <div className="font-semibold text-cyan-900">基础运算</div>
                <div className="text-xs text-cyan-700">乘除幂阶乘</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">📐</div>
                <div className="font-semibold text-teal-900">向量运算</div>
                <div className="text-xs text-teal-700">内积与逐项积</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔢</div>
                <div className="font-semibold text-blue-900">矩阵乘法</div>
                <div className="text-xs text-blue-700">两种理解视角</div>
              </div>
              <div className="bg-white p-4 rounded text-center">
                <div className="text-3xl mb-2">🔄</div>
                <div className="font-semibold text-purple-900">逆矩阵</div>
                <div className="text-xs text-purple-700">求解方程组</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <p className="text-sm text-slate-700">
                <strong className="text-cyan-700">乘除运算</strong>是数学运算的核心。
                从基本的标量乘法到复杂的矩阵运算，理解不同层次的乘法对掌握线性代数至关重要。
                <strong className="text-blue-700">内积</strong>揭示了向量间的相似性和投影关系，
                <strong className="text-green-700">矩阵乘法</strong>是线性变换的基础，
                而<strong className="text-purple-700">逆矩阵</strong>则为求解线性方程组提供了工具。
                这些概念在机器学习中无处不在：从线性回归的最小二乘解，到神经网络的前向传播，
                再到主成分分析的协方差矩阵分解，都离不开这些基本运算。
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch01" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← Ch01 万物皆数
          </Link>
          <Link 
            href="/book3/ch03" 
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white rounded-lg font-semibold transition-all"
          >
            Ch03 几何 →
          </Link>
        </nav>
      </main>
    </div>
  );
}
