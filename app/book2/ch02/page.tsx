import Link from 'next/link';

export default function Chapter02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第02章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">说图</h1>
          <p className="text-2xl text-blue-100 mb-2">A Picture is Worth a Thousand Words</p>
          <p className="text-blue-200">从数据到可视化：如何用Python完成各种可视化内容</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link href="/book2/ch01" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Ch01 数学+艺术</span>
          </Link>
          <Link href="/book2/ch03" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold">
            <span>Ch03 布局</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 2.1 一图胜千言 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            2.1 一图胜千言
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              上一章，我们聊了一些有关"数学 + 艺术"形而上务虚的内容。本章开始介绍如何用<strong className="text-blue-700">Python</strong>完成各种可视化的实操内容。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-blue-700">一图胜千言</strong>（a picture is worth a thousand words），一说到图片可视化的作用，大家自然而然地会想到这句"陈词滥调"。
              但是，并不是所有的图片都"胜千言"。
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-500 my-6">
              <p className="text-blue-800 text-lg">
                可能在某些场合中"颜值即正义"，但是在数学工具、数据科学、机器学习等应用场景，优质可视化方案不仅仅要读者"眼前一亮"且"言之有物"。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              优质可视化方案有助于<strong className="text-blue-700">高效传播信息</strong>，在短时间内让读者接收到信息，并促进交流、思考。
              有效的图片信息传播应注重高颜值、清晰度、专业性、简洁性、准确性和与读者之间的互动。简而言之，运用之妙，存乎一心，
              让读者主动思考的图片才是优质的可视化方案。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              反之，低效可视化方案问题可能涉及：信息密度低、信息过载（比如满纸公式）、图像质量差（非矢量、分辨率低）、
              设计混乱（中心不明确、分散注意力）、缺乏明确的标签和解释、配色方案失效、缺乏上下文和交互性，以及信息的不准确性（比如手绘高斯函数曲线或曲面）。
            </p>
          </div>

          {/* 图片生命周期 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">一张图片的整个生命周期一般要经过如下几个阶段：</h4>
            <div className="grid md:grid-cols-6 gap-4">
              {['了解规则', '头脑风暴', '编程实现', '美化完善', '后期制作', '发布传播'].map((stage, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <span className="text-slate-700 font-medium">{stage}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 鸢尾花照片与矩阵示意 */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 mt-8">
            <h4 className="font-semibold text-purple-900 mb-4 text-center">照片也是数据矩阵</h4>
            <div className="flex justify-center items-center gap-8">
              <div className="text-center">
                <svg width="150" height="150" viewBox="0 0 150 150" className="bg-white rounded-lg shadow-inner">
                  {/* 鸢尾花简化图示 */}
                  <ellipse cx="75" cy="100" rx="40" ry="20" fill="#9333ea" opacity="0.6" />
                  <ellipse cx="55" cy="80" rx="25" ry="12" fill="#a855f7" opacity="0.7" transform="rotate(-30, 55, 80)" />
                  <ellipse cx="95" cy="80" rx="25" ry="12" fill="#a855f7" opacity="0.7" transform="rotate(30, 95, 80)" />
                  <ellipse cx="75" cy="60" rx="20" ry="10" fill="#c084fc" opacity="0.8" />
                  <line x1="75" y1="120" x2="75" y2="145" stroke="#22c55e" strokeWidth="3" />
                  <ellipse cx="65" cy="130" rx="15" ry="5" fill="#22c55e" opacity="0.6" transform="rotate(-20, 65, 130)" />
                  <ellipse cx="85" cy="135" rx="12" ry="4" fill="#22c55e" opacity="0.6" transform="rotate(15, 85, 135)" />
                </svg>
                <p className="text-sm text-purple-700 mt-2">鸢尾花照片</p>
              </div>
              <div className="text-4xl text-purple-400">→</div>
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg shadow-inner">
                  <table className="text-xs">
                    <tbody>
                      {[
                        [0.67, 0.64, 0.58],
                        [0.62, 0.55, 0.51],
                        [0.59, 0.52, 0.48]
                      ].map((row, i) => (
                        <tr key={i}>
                          {row.map((val, j) => (
                            <td key={j} className="px-2 py-1 border border-purple-200 text-purple-700 font-mono">
                              {val.toFixed(2)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-purple-700 mt-2">数据矩阵 X</p>
              </div>
            </div>
            <p className="text-purple-800 text-center text-sm mt-4">
              照片可以用红、绿、蓝三色组成，这张照片就成了故事链重要的一部分
            </p>
          </div>

          {/* PCA重建示意 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">主成分分析（PCA）图像重建</h4>
            <div className="grid grid-cols-4 gap-4">
              {[
                { pc: 'Original', quality: '100%' },
                { pc: '1 PC', quality: '~20%' },
                { pc: '2 PCs', quality: '~40%' },
                { pc: '64 PCs', quality: '~95%' }
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className={`w-full aspect-square rounded-lg ${
                    i === 0 ? 'bg-gradient-to-br from-slate-600 to-slate-800' :
                    i === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400' :
                    i === 2 ? 'bg-gradient-to-br from-slate-400 to-slate-500' :
                    'bg-gradient-to-br from-slate-500 to-slate-700'
                  }`}>
                    <div className="w-full h-full flex items-center justify-center text-white text-xs opacity-50">
                      {item.quality}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{item.pc}</p>
                </div>
              ))}
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              用这幅鸢尾花照片讲解矩阵、主成分分析等
            </p>
          </div>
        </section>

        {/* 2.2 了解规则：带着枷锁舞蹈 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            2.2 了解规则：带着枷锁舞蹈
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              在开始可视化之前，务必明确图片的<strong className="text-cyan-700">目标</strong>是什么，以及确定图片的<strong className="text-cyan-700">受众</strong>是谁。
              不同的目标和受众可能需要不同类型和风格的可视化呈现。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              在这个纸媒和数字媒体共存、共荣的多媒体时代，制作一张图片通常要同时照顾到纸媒、数字媒体的需求。
            </p>

            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl border-l-4 border-cyan-500 my-6">
              <p className="text-cyan-800 text-lg">
                本书介绍的可视化是在<strong>科技制图</strong>的范畴之内。因此创作一张图片之前，首先关注制图规则，以便决定图片各种属性。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              建议大家在创作图片时考虑以下几个问题：
            </p>
          </div>

          {/* 制图规则清单 */}
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">📐</span>
                风格与格式
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 风格是学术专业？还是轻松活泼？</li>
                <li>• 是否允许手绘？</li>
                <li>• 图片大小尺寸？比例如何？</li>
                <li>• 一幅图是否可以多子图？子图布局有何要求？</li>
                <li>• 图片的格式？矢量图，还是像素图？</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">🔤</span>
                文字与公式
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 图片内文字字体（Times New Roman, Arial, Roboto, …）？</li>
                <li>• 文字字号最大、最小几号？文字颜色是否有要求？</li>
                <li>• 图片中的文字是否要求可编辑？</li>
                <li>• 图片中是否可以嵌入公式？</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">🎨</span>
                颜色与配色
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 黑白、彩色？配色有何特殊要求？</li>
                <li>• 是否需要考虑彩色图片在黑白灰打印时呈现效果？</li>
                <li>• 是否需要针对色盲群体调整配色？</li>
                <li>• 颜色采用RGB，还是CMYK？</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">📊</span>
                图表细节
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 图中线宽、线型是否有要求？</li>
                <li>• 是否有必要删除隐藏图层的元素？</li>
                <li>• 图片如果过大，是否可以光栅化（rasterize）？</li>
                <li>• 像素图的像素要求如何？最小、最大像素？</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">💾</span>
                文件与交互
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 图片是否需要单独保存，并提交？</li>
                <li>• 图片文件格式（JPEG、PNG、GIF、SVG、TIFF、PDF ...）、大小是否有要求？</li>
                <li>• 图片是否要用于演示，比如放在PPT中？PPT中的文字大小如何？</li>
                <li>• 是否需要制作动画，比如GIF？</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-cyan-500 text-white rounded text-xs flex items-center justify-center">📱</span>
                用途与媒介
              </h4>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• 图片是静态，还是交互？</li>
                <li>• 是否考虑创作App应用、dashboard？</li>
                <li>• 正式出版物一般都有专门的制图指南</li>
                <li>• 建议参考《自然》杂志的制图指南</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-200 mt-8">
            <h4 className="font-semibold text-amber-900 mb-2">📚 参考资料</h4>
            <p className="text-amber-800 text-sm">
              如果找不到相关的制图指南，建议大家参考《自然》杂志的制图指南。鸢尾花书在创作时，很多制图细节都参考了《自然》的制图指南。
            </p>
          </div>
        </section>

        {/* 2.3 头脑风暴：知识网络 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            2.3 头脑风暴：知识网络
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              富有创意的可视化方案可以为数据插上"翅膀"！根据你要传达的信息和数据的性质，选择适合的<strong className="text-green-700">图表类型</strong>，
              从而提高可视化的效果和可读性。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              以<strong className="text-green-700">鸢尾花数据集</strong>为起点的知识网络。本书不会介绍这些图背后的数学原理，但是会和大家探讨如何完成这些可视化方案。
              这些可视化方案都离不开<strong className="text-green-700">Python</strong>编程实现。
            </p>
          </div>

          {/* 鸢尾花数据集表格 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">鸢尾花数据表格（Iris Dataset）</h4>
            <div className="flex justify-center gap-8 mb-4">
              {['Setosa', 'Versicolor', 'Virginica'].map((species, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full ${
                    i === 0 ? 'bg-red-400' : i === 1 ? 'bg-blue-400' : 'bg-slate-400'
                  }`}></div>
                  <span className="text-sm text-slate-600">{species}</span>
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
                    <th className="px-3 py-2 text-center">Species</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [1, 5.1, 3.5, 1.4, 0.2, 'Setosa'],
                    [2, 4.9, 3.0, 1.4, 0.2, 'Setosa'],
                    [51, 7.0, 3.2, 4.7, 1.4, 'Versicolor'],
                    [52, 6.4, 3.2, 4.5, 1.5, 'Versicolor'],
                    [101, 6.3, 3.3, 6.0, 2.5, 'Virginica'],
                    [150, 5.9, 3.0, 5.1, 1.8, 'Virginica'],
                  ].map((row, i) => (
                    <tr key={i} className={`border-b ${
                      row[5] === 'Setosa' ? 'bg-red-50' : 
                      row[5] === 'Versicolor' ? 'bg-blue-50' : 'bg-slate-50'
                    }`}>
                      <td className="px-3 py-2">{row[0]}</td>
                      <td className="px-3 py-2 text-center">{row[1]}</td>
                      <td className="px-3 py-2 text-center">{row[2]}</td>
                      <td className="px-3 py-2 text-center">{row[3]}</td>
                      <td className="px-3 py-2 text-center">{row[4]}</td>
                      <td className="px-3 py-2 text-center">{row[5]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              鸢尾花数据表格，单位为厘米（cm）
            </p>
          </div>

          {/* 可视化方案网格 */}
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">从鸢尾花数据出发的可视化方案</h4>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: '散点图', desc: '展示两个特征之间的关系', icon: '📊' },
                { name: '成对特征分析图', desc: '4×4矩阵展示所有特征组合', icon: '🔲' },
                { name: '太阳爆炸图', desc: '层次化展示数据钻取', icon: '☀️' },
                { name: '协方差矩阵热图', desc: '特征间相关性可视化', icon: '🌡️' },
                { name: '马氏距离等高线', desc: '多元高斯分布轮廓', icon: '🎯' },
                { name: '联合概率密度', desc: '3D曲面与等高线', icon: '📈' },
                { name: '协方差椭圆', desc: '分类数据的分布形状', icon: '⭕' },
                { name: '后验概率曲面', desc: '贝叶斯分类决策边界', icon: '🔮' },
                { name: '回归分析图', desc: '线性关系与置信区间', icon: '📉' },
                { name: 'PCA正交系V投影', desc: '主成分方向可视化', icon: '🔄' },
                { name: 'kNN分类决策边界', desc: '分类器决策区域', icon: '✂️' },
                { name: '超椭球三维投影', desc: '四维数据的三维切片', icon: '🌐' },
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h5 className="font-semibold text-green-900">{item.name}</h5>
                  </div>
                  <p className="text-xs text-green-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 散点图示意 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">鸢尾花前两个特征数据散点图</h4>
            <div className="flex justify-center">
              <svg width="350" height="280" viewBox="0 0 350 280">
                {/* 坐标轴 */}
                <line x1="50" y1="230" x2="320" y2="230" stroke="#333" strokeWidth="1" />
                <line x1="50" y1="230" x2="50" y2="30" stroke="#333" strokeWidth="1" />
                {/* 轴标签 */}
                <text x="185" y="260" textAnchor="middle" fontSize="12" fill="#333">Sepal length (cm)</text>
                <text x="20" y="130" textAnchor="middle" fontSize="12" fill="#333" transform="rotate(-90, 20, 130)">Sepal width (cm)</text>
                {/* 刻度 */}
                {[4, 5, 6, 7, 8].map((v, i) => (
                  <g key={i}>
                    <line x1={50 + i * 67.5} y1="230" x2={50 + i * 67.5} y2="235" stroke="#333" />
                    <text x={50 + i * 67.5} y="245" textAnchor="middle" fontSize="10" fill="#666">{v}</text>
                  </g>
                ))}
                {[2, 3, 4, 5].map((v, i) => (
                  <g key={i}>
                    <line x1="45" y1={230 - i * 66.7} x2="50" y2={230 - i * 66.7} stroke="#333" />
                    <text x="40" y={234 - i * 66.7} textAnchor="end" fontSize="10" fill="#666">{v}</text>
                  </g>
                ))}
                {/* 网格 */}
                {[1, 2, 3].map((i) => (
                  <line key={i} x1="50" y1={230 - i * 66.7} x2="320" y2={230 - i * 66.7} stroke="#e5e7eb" strokeWidth="1" />
                ))}
                {/* 数据点 - Setosa (红色) */}
                {[[5.1, 3.5], [4.9, 3.0], [4.7, 3.2], [4.6, 3.1], [5.0, 3.6], [5.4, 3.9], [4.6, 3.4], [5.0, 3.4], [4.4, 2.9], [4.9, 3.1]].map(([x, y], i) => (
                  <circle key={`s-${i}`} cx={50 + (x - 4) * 67.5} cy={230 - (y - 2) * 66.7} r="4" fill="#ef4444" opacity="0.7" />
                ))}
                {/* 数据点 - Versicolor (蓝色) */}
                {[[7.0, 3.2], [6.4, 3.2], [6.9, 3.1], [5.5, 2.3], [6.5, 2.8], [5.7, 2.8], [6.3, 3.3], [4.9, 2.4], [6.6, 2.9], [5.2, 2.7]].map(([x, y], i) => (
                  <circle key={`v-${i}`} cx={50 + (x - 4) * 67.5} cy={230 - (y - 2) * 66.7} r="4" fill="#3b82f6" opacity="0.7" />
                ))}
                {/* 数据点 - Virginica (灰色) */}
                {[[6.3, 3.3], [5.8, 2.7], [7.1, 3.0], [6.3, 2.9], [6.5, 3.0], [7.6, 3.0], [4.9, 2.5], [7.3, 2.9], [6.7, 2.5], [7.2, 3.6]].map(([x, y], i) => (
                  <circle key={`vi-${i}`} cx={50 + (x - 4) * 67.5} cy={230 - (y - 2) * 66.7} r="4" fill="#6b7280" opacity="0.7" />
                ))}
                {/* 图例 */}
                <circle cx="260" cy="50" r="5" fill="#ef4444" />
                <text x="270" y="54" fontSize="10" fill="#333">Setosa</text>
                <circle cx="260" cy="70" r="5" fill="#3b82f6" />
                <text x="270" y="74" fontSize="10" fill="#333">Versicolor</text>
                <circle cx="260" cy="90" r="5" fill="#6b7280" />
                <text x="270" y="94" fontSize="10" fill="#333">Virginica</text>
              </svg>
            </div>
          </div>

          {/* 协方差矩阵热图 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">协方差矩阵和相关性系数矩阵热图</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Covariance Matrix</p>
                <div className="inline-block">
                  <table className="text-xs">
                    <thead>
                      <tr>
                        <th></th>
                        <th className="px-2 py-1 text-slate-500">SL</th>
                        <th className="px-2 py-1 text-slate-500">SW</th>
                        <th className="px-2 py-1 text-slate-500">PL</th>
                        <th className="px-2 py-1 text-slate-500">PW</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['SL', 0.69, -0.04, 1.27, 0.52],
                        ['SW', -0.04, 0.19, -0.33, -0.12],
                        ['PL', 1.27, -0.33, 3.11, 1.30],
                        ['PW', 0.52, -0.12, 1.30, 0.58]
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className="px-2 py-1 font-medium text-slate-500">{row[0]}</td>
                          {[1, 2, 3, 4].map((j) => {
                            const val = row[j] as number;
                            const intensity = Math.abs(val) / 3.5;
                            const color = val >= 0 ? `rgba(220, 38, 38, ${intensity})` : `rgba(37, 99, 235, ${intensity})`;
                            return (
                              <td key={j} className="px-2 py-1 border" style={{ backgroundColor: color }}>
                                <span className={val > 1 ? 'text-white' : ''}>{val.toFixed(2)}</span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 mb-2">Correlation Matrix</p>
                <div className="inline-block">
                  <table className="text-xs">
                    <thead>
                      <tr>
                        <th></th>
                        <th className="px-2 py-1 text-slate-500">SL</th>
                        <th className="px-2 py-1 text-slate-500">SW</th>
                        <th className="px-2 py-1 text-slate-500">PL</th>
                        <th className="px-2 py-1 text-slate-500">PW</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['SL', 1.00, -0.12, 0.87, 0.82],
                        ['SW', -0.12, 1.00, -0.43, -0.37],
                        ['PL', 0.87, -0.43, 1.00, 0.96],
                        ['PW', 0.82, -0.37, 0.96, 1.00]
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className="px-2 py-1 font-medium text-slate-500">{row[0]}</td>
                          {[1, 2, 3, 4].map((j) => {
                            const val = row[j] as number;
                            const color = val >= 0 ? `rgba(220, 38, 38, ${Math.abs(val)})` : `rgba(37, 99, 235, ${Math.abs(val)})`;
                            return (
                              <td key={j} className="px-2 py-1 border" style={{ backgroundColor: color }}>
                                <span className={Math.abs(val) > 0.7 ? 'text-white' : ''}>{val.toFixed(2)}</span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* kNN分类示意 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">kNN分类决策边界</h4>
            <div className="flex justify-center">
              <svg width="350" height="250" viewBox="0 0 350 250">
                {/* 决策区域 */}
                <rect x="50" y="30" width="120" height="180" fill="#fee2e2" opacity="0.5" />
                <rect x="170" y="30" width="80" height="100" fill="#dbeafe" opacity="0.5" />
                <rect x="170" y="130" width="80" height="80" fill="#f3f4f6" opacity="0.5" />
                <rect x="250" y="30" width="70" height="180" fill="#f3f4f6" opacity="0.5" />
                {/* 决策边界 */}
                <path d="M 170 30 L 170 130 L 250 130 L 250 210" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5,3" />
                {/* 数据点 */}
                {[[80, 80], [100, 100], [120, 60], [90, 140], [130, 120]].map(([x, y], i) => (
                  <circle key={`s-${i}`} cx={x} cy={y} r="5" fill="#ef4444" />
                ))}
                {[[200, 80], [220, 100], [190, 60], [210, 90]].map(([x, y], i) => (
                  <circle key={`v-${i}`} cx={x} cy={y} r="5" fill="#3b82f6" />
                ))}
                {[[280, 100], [300, 80], [270, 150], [290, 170], [210, 160]].map(([x, y], i) => (
                  <circle key={`vi-${i}`} cx={x} cy={y} r="5" fill="#6b7280" />
                ))}
                {/* 标签 */}
                <text x="90" y="180" fontSize="10" fill="#dc2626">Setosa</text>
                <text x="190" y="55" fontSize="10" fill="#2563eb">Versicolor</text>
                <text x="270" y="200" fontSize="10" fill="#4b5563">Virginica</text>
                {/* Decision boundary标签 */}
                <text x="200" y="230" fontSize="10" fill="#0ea5e9">Decision boundary</text>
              </svg>
            </div>
            <p className="text-slate-600 text-center text-sm mt-2">
              k近邻分类，k = 4，采用2个特征（花萼长度x₁和花萼宽度x₂）分类三种鸢尾花
            </p>
          </div>
        </section>

        {/* 2.4 编程实现：Python有大作为 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-orange-200">
            2.4 编程实现：Python有大作为
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              《可视之美》之所以选择<strong className="text-orange-700">Python</strong>作为编程语言，是因为Python提供的是"一站式"解决方案，
              也就是说，从数据处理、数学运算，到统计分析、机器学习，乃至本书关注的可视化方案，Python可谓应有尽有、一网打尽。
            </p>

            <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-500 my-6">
              <p className="text-orange-800 text-lg">
                首先要强调的是，本书每一次使用Python编程完成可视化过程，都离不开数学工具；换个角度来看，
                创造各种不同可视化方案来分析同一个数学问题，或同一组数据的过程，都是一次次智力挑战。
                在这个过程中，我们不但画出了更有创意的图像，更好地掌握编程技巧；更重要的是，提升了自己的几何思维、数学思维。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              请相信，经过你自己手写代码可视化的数学工具，这个数学工具的图像大概率这辈子应该就刻在你脑子里，怕是抹不去了。
              当大家实践的越多，见识的数学、编程工具越多，掌握的可视化方案越丰富，就越可能创造出更多更富创意的图像。
            </p>
          </div>

          {/* Python可视化工具 */}
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">Python中常用的可视化工具</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 border-2 border-orange-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">MPL</span>
                  </div>
                  <h5 className="font-semibold text-orange-900">Matplotlib</h5>
                </div>
                <p className="text-sm text-slate-700">
                  Python中最流行的绑图库之一，提供了广泛的绑图功能，包括折线图、散点图、柱状图、饼图等。
                  它具有灵活性和广泛的定制选项，可以用于创建静态、交互式和动态的图形。
                  <strong className="text-orange-700">本书大部分的静态矢量图都是用Matplotlib库函数完成</strong>。
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">SNS</span>
                  </div>
                  <h5 className="font-semibold text-blue-900">Seaborn</h5>
                </div>
                <p className="text-sm text-slate-700">
                  建立在Matplotlib之上的高级统计数据可视化库。Seaborn提供了一组美观且具有统计意义的图表样式和绑图功能，
                  使得数据的可视化变得更加简单和直观。
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 border-2 border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PLY</span>
                  </div>
                  <h5 className="font-semibold text-purple-900">Plotly</h5>
                </div>
                <p className="text-sm text-slate-700">
                  一个交互式的可视化库，支持多种图表类型，包括线图、散点图、柱状图、热力图等。
                  Plotly提供了丰富的交互功能，可以在网页中创建动态和可交互的图形。
                </p>
              </div>
              <div className="bg-white rounded-xl p-5 border-2 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PRO</span>
                  </div>
                  <h5 className="font-semibold text-green-900">ProPlot</h5>
                </div>
                <p className="text-sm text-slate-700">
                  本书第5章将简单介绍ProPlot，因为ProPlot出图效果特别类似《自然》等科技期刊。
                  如果需要用到地图，大家可以使用ProPlot或使用Plotly。
                </p>
              </div>
            </div>
          </div>

          {/* 速查表提示 */}
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-xl border-2 border-amber-200 mt-8">
            <h4 className="font-semibold text-amber-900 mb-2">📋 速查表</h4>
            <p className="text-amber-800 text-sm">
              本书提供一个速查表，用来帮助大家找到合适的可视化方案以及对应的Python函数。
              表中，<span className="font-mono bg-amber-100 px-1 rounded">✦</span> 代表该可视化函数具有交互属性。
            </p>
          </div>
        </section>

        {/* 2.5 美化完善：优化默认效果 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-pink-200">
            2.5 美化完善：优化默认效果
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              利用Python编程可视化时，利用各种设置<strong className="text-pink-700">美化完善图像</strong>是重要的一环。
              读过《编程不难》这本书的读者对图16都不陌生。
            </p>
          </div>

          {/* Anatomy of a figure */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">Anatomy of a Figure - 解剖一幅图</h4>
            <div className="flex justify-center">
              <svg width="450" height="350" viewBox="0 0 450 350">
                {/* Figure边框 */}
                <rect x="30" y="20" width="390" height="300" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,3" />
                <text x="410" y="15" fontSize="10" fill="#64748b">Figure</text>
                <text x="410" y="27" fontSize="8" fill="#94a3b8">plt.figure</text>
                
                {/* Axes区域 */}
                <rect x="80" y="60" width="300" height="220" fill="white" stroke="#333" strokeWidth="1" />
                
                {/* 网格 */}
                {[1, 2, 3].map((i) => (
                  <line key={`h-${i}`} x1="80" y1={60 + i * 55} x2="380" y2={60 + i * 55} stroke="#e5e7eb" strokeWidth="1" />
                ))}
                {[1, 2, 3].map((i) => (
                  <line key={`v-${i}`} x1={80 + i * 75} y1="60" x2={80 + i * 75} y2="280" stroke="#e5e7eb" strokeWidth="1" />
                ))}
                
                {/* 数据线 */}
                <path d="M 100 220 Q 150 180 200 200 Q 250 220 300 150 Q 350 100 360 120" fill="none" stroke="#3b82f6" strokeWidth="2" />
                <path d="M 100 180 Q 150 200 200 170 Q 250 140 300 180 Q 350 200 360 170" fill="none" stroke="#f97316" strokeWidth="2" />
                
                {/* 散点 */}
                {[[120, 190], [180, 150], [240, 200], [300, 170], [340, 140]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="#3b82f6" opacity="0.7" />
                ))}
                
                {/* Title */}
                <text x="230" y="50" textAnchor="middle" fontSize="12" fill="#333" fontStyle="italic">Title</text>
                <text x="230" y="40" textAnchor="middle" fontSize="8" fill="#94a3b8">ax.set_title</text>
                
                {/* X轴标签 */}
                <text x="230" y="305" textAnchor="middle" fontSize="10" fill="#333">x Axis label</text>
                <text x="230" y="315" textAnchor="middle" fontSize="8" fill="#94a3b8">ax.set_xlabel</text>
                
                {/* Y轴标签 */}
                <text x="50" y="170" textAnchor="middle" fontSize="10" fill="#333" transform="rotate(-90, 50, 170)">y Axis label</text>
                <text x="40" y="170" textAnchor="middle" fontSize="8" fill="#94a3b8" transform="rotate(-90, 40, 170)">ax.set_ylabel</text>
                
                {/* 刻度标注 */}
                <circle cx="80" cy="290" r="8" fill="none" stroke="#333" strokeWidth="1" />
                <text x="60" y="300" fontSize="8" fill="#64748b">Major tick</text>
                
                {/* Legend */}
                <rect x="300" y="70" width="70" height="35" fill="white" stroke="#333" strokeWidth="1" />
                <line x1="305" y1="82" x2="325" y2="82" stroke="#3b82f6" strokeWidth="2" />
                <text x="330" y="85" fontSize="8" fill="#333">Blue signal</text>
                <line x1="305" y1="95" x2="325" y2="95" stroke="#f97316" strokeWidth="2" />
                <text x="330" y="98" fontSize="8" fill="#333">Orange signal</text>
                <text x="335" y="65" fontSize="8" fill="#94a3b8">ax.legend</text>
                
                {/* Spine标注 */}
                <line x1="385" y1="170" x2="400" y2="170" stroke="#333" strokeWidth="1" />
                <text x="405" y="173" fontSize="8" fill="#64748b">Spine</text>
                <text x="405" y="183" fontSize="7" fill="#94a3b8">ax.spines</text>
                
                {/* Grid标注 */}
                <text x="320" y="240" fontSize="8" fill="#64748b">Grid</text>
                <text x="320" y="250" fontSize="7" fill="#94a3b8">ax.grid</text>
              </svg>
            </div>
          </div>

          {/* 图片组成部分 */}
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">一幅图的基本构成部分包括以下几个部分：</h4>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { name: '图片对象 (figure)', desc: '整个绑图区域的边界框，可以包含一个或多个子图。' },
                { name: '子图对象 (axes)', desc: '实际绑图区域，包含若干坐标轴、绑制的图像和文本标签等。' },
                { name: '坐标轴 (axis)', desc: '显示子图数据范围并提供刻度标记和标签的对象。' },
                { name: '图脊 (spine)', desc: '连接坐标轴和图像区域的线条，通常包括上下左右四条。' },
                { name: '标题 (title)', desc: '描述整个图像内容的文本标签，通常位于图像的中心位置或上方，用于简要概括图像的主题或内容。' },
                { name: '刻度 (tick)', desc: '刻度标记，表示坐标轴上的数据值。' },
                { name: '标签 (label)', desc: '用于描述坐标轴或图像的文本标签。' },
                { name: '图例 (legend)', desc: '标识不同数据系列的图例，通常用于区分不同数据系列或数据类型。' },
                { name: '艺术家 (artist)', desc: '在Matplotlib中，所有绑图元素都被视为艺术家对象，包括图像区域、子图区域、坐标轴、刻度、标签、图例等等。' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 bg-pink-50 p-3 rounded-lg">
                  <span className="text-pink-500 mt-1">▶</span>
                  <div>
                    <span className="font-semibold text-pink-900">{item.name}</span>
                    <span className="text-slate-600 text-sm">：{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-lg text-slate-700 leading-relaxed mt-6">
            美化完善时，以上组成部分都可以调整以便获得更好的可视化效果。本书下一版块专门介绍如何美化完善图像。
          </p>
        </section>

        {/* 2.6 后期制作：丰富图片细节 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-violet-200">
            2.6 后期制作：丰富图片细节
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              后期制作是可视化重要环节之一。以鸢尾花书为例，用Python导出的矢量图不会被直接用到书稿中。
              每一幅都至少经过两个软件后期处理之后才会使用。常用的<strong className="text-violet-700">后期制作软件</strong>包括：
              Adobe Illustrator、Adobe Photoshop、Inkscape（免费）、Microsoft Visio等。
            </p>
          </div>

          {/* 后期制作理由 */}
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">为什么需要后期制作？下面给出几个理由：</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: '🎨', title: '美学设计', desc: '尽管Python库可以生成基本的图表，但在美学设计方面可能有一些限制。使用其他软件，如Adobe Illustrator、Photoshop或Inkscape等，可以提供更多的自定义选项，使图表更专业。' },
                { icon: '✨', title: '复杂效果', desc: '某些特殊效果可能在Python库中难以实现。其他软件通常提供更高级的图形处理功能，这些效果可以为图表增加视觉吸引力。' },
                { icon: '📝', title: '排版和注释', desc: '在生成图表后，可能需要添加额外的注释、标题、图例或其他文本元素；而编程增加这些元素可能耗时耗力，而且效果差、可编辑性差。其他软件通常提供更灵活的排版选项，可以更好地控制这些元素的位置和外观。' },
                { icon: '🔗', title: '合并图表', desc: '如果需要将多个图表组合在一起，或者将图表与其他图像、照片或文本元素进行合并，其他软件通常提供更强大的合并和布局功能。' },
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-violet-50 to-purple-50 p-5 rounded-xl border border-violet-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h5 className="font-semibold text-violet-900">{item.title}</h5>
                  </div>
                  <p className="text-sm text-violet-800">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl border-2 border-red-200 mt-8">
            <h4 className="font-semibold text-red-900 mb-2">⚠️ 注意</h4>
            <p className="text-red-800 text-sm">
              美化修饰没有问题，<strong>篡改数据必须坚决杜绝</strong>。
            </p>
          </div>
        </section>

        {/* 2.7 发布传播：到什么山上唱什么歌 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            2.7 发布传播：到什么山上唱什么歌
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              经过了解规则、头脑风暴、编程实现、编程美化、后期制作等环节，一幅图算是诞生了，现在就差一步一发布传播<strong className="text-teal-700">媒介</strong>。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              媒介是指传达信息和知识的工具或方式，它们以形式和技术将信息传递给受众。大家如果现在是通过正式出版图书阅读这段内容，
              那么媒介就是纸质。如果大家现在读的是PDF文件，那媒介就是电子书。
            </p>
          </div>

          {/* 知识传播媒介 */}
          <div className="mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">以下是一些常见的知识传播媒介：</h4>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: '📰', name: '纸质', desc: '传统的知识传播媒介，比如报刊杂志、论文、书籍等等。纸质以印刷的方式将文字和图像展示在纸张上。纸质书具有持久性和便携性的优点，可以在没有电力或网络连接的情况下阅读。' },
                { icon: '📱', name: '电子书', desc: '以电子形式存在的书籍，比如PDF、EPDB、LaTeX等等。电子书可以在电子设备电子终端上阅读。电子书可以通过互联网下载或通过数字媒体载体传递。' },
                { icon: '🖥️', name: '幻灯片', desc: '通常用于演示和演讲，可以包含文字、图像、图表和动画等内容。' },
                { icon: '🌐', name: '网页', desc: '互联网上的文档，使用HTML（超文本标记语言）编写。网页可以包含文本、图像、音频、视频和链接等多种元素，通过浏览器访问。' },
                { icon: '🎬', name: '视频', desc: '比如MP4、MOV、GIF等等，是通过捕捉、录制和编辑连续图像帧来呈现动态场景的媒介。特别地，GIF（图形交换格式）支持动画和短视频片段。GIF图像可以通过循环播放一系列图像帧来呈现动画效果。' },
                { icon: '📲', name: 'App应用', desc: '提供丰富的交互功能，增强了用户的参与和学习体验。《编程不难》介绍过利用Streamlit制作App应用。' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-5 border-2 border-teal-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.icon}</span>
                    <h5 className="font-semibold text-teal-900">{item.name}</h5>
                  </div>
                  <p className="text-xs text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 图片格式 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-8">
            <h4 className="font-semibold text-slate-800 mb-4">Matplotlib导出的图片格式</h4>
            <p className="text-sm text-slate-600 mb-4">
              Matplotlib可以通过<code className="bg-slate-100 px-2 py-1 rounded text-sm">matplotlib.pyplot.savefig()</code>函数保存图片。
              下面简单盘点一下最常用的几种图片格式：
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { format: 'SVG', ext: '.svg', desc: '基于XML的矢量图形格式，可以无损缩放和编辑，这也是鸢尾花书系列最常用的图片导出格式。', color: 'blue' },
                { format: 'PDF', ext: '.pdf', desc: '通用的跨平台文档格式，支持矢量图和位图，并能保留图形的高质量，适用于打印、展示和共享。大家如果要用LaTeX写文章，可能会用到这种图片格式。', color: 'red' },
                { format: 'PNG', ext: '.png', desc: '无损的位图格式，支持透明度和高质量压缩。', color: 'green' },
                { format: 'JPEG', ext: '.jpg/.jpeg', desc: '常见的有损压缩格式，特别适用于存储和传输照片和复杂图像。注意，JPG/JPEG不支持图像的透明度，这一点没有PNG方便。', color: 'orange' },
                { format: 'EPS', ext: '.eps', desc: '基于PostScript语言的矢量图格式，支持高质量的打印输出，常用于出版和印刷领域。Adobe Illustrator可以很轻松地处理EPS格式图形。', color: 'purple' },
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-lg bg-${item.color}-50`}>
                  <span className={`text-${item.color}-500 mt-1`}>▶</span>
                  <div>
                    <span className="font-semibold text-slate-800">{item.format}</span>
                    <span className="text-slate-500 text-sm ml-2">({item.ext})</span>
                    <p className="text-slate-600 text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-600 mt-4">
              此外，Matplotlib还可以生成MP4、GIF格式的视频文件。特别地，Plotly支持交互图形可视化和dashboard搭建。
            </p>
          </div>

          {/* 最后建议 */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-2 border-teal-200 mt-8">
            <h4 className="font-semibold text-teal-900 mb-3">📌 本章最后给大家提几个建议：</h4>
            <div className="grid md:grid-cols-2 gap-2 text-sm text-teal-800">
              {[
                '千万别抄袭！引用注明出处。',
                '图片除了要美，还要有效。每一幅图都要服务于一条完整故事链。',
                '控制时间成本。和数值相关的可视化部分，建议用编程实现；美化元素建议后期软件处理。',
                '使用清晰的标签、标题和图例。轴标签、数值、单位、解说文字等尽量齐全。',
                '某个可视化方案大量出图，建议写成通用函数。',
                '风格尽量统一，比如颜色、线型、字体、字号、标注等等。',
                '保持可视化的简洁明了。避免冗余装饰，确保重点和主要信息清晰可见。',
                '将可视化放入适当的上下文中，以便更好地理解和解释数据和信息。提供相关背景信息、注释和说明，帮助观众理解可视化的含义和重要性。',
                '选择适当的颜色和配色方案，以增强可视化的视觉吸引力和可读性。确保颜色的使用符合信息的含义，避免使用过多的颜色，以免造成混乱。',
                '在电子媒体出版时，考虑为可视化添加交互性和动态效果，以增加用户参与和理解。例如，可以使用交互式工具让用户自由探索数据，或者使用动画效果展示变化和趋势。',
                '倾听反馈，迭代升级，不断提高可视化技能。',
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-teal-500">▶</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">💡 核心洞察</h2>
            <div className="space-y-4 text-blue-800">
              <p className="leading-relaxed text-lg">
                <strong>一图胜千言</strong>，但优质的可视化不仅仅是"好看"，更要"言之有物"。
                信息密度、清晰度、专业性、与读者的互动，都是衡量可视化质量的重要指标。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>Python有大作为</strong>——Matplotlib、Seaborn、Plotly等工具构成了强大的可视化生态系统。
                编程实现不仅是画图，更是一次次智力挑战，让数学工具深深刻在脑海中。
              </p>
              <p className="leading-relaxed text-lg">
                从<strong>美化完善</strong>到<strong>后期制作</strong>，每一个细节都值得打磨。
                理解Figure的anatomy，掌握各个组件的调整方法，配合专业软件进行后期处理。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>到什么山上唱什么歌</strong>——不同的传播媒介有不同的要求。
                纸质、电子书、网页、App，选择合适的格式（SVG、PDF、PNG、JPEG）才能让作品完美呈现。
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 02: 说图</p>
        </footer>
      </main>
    </div>
  );
}
