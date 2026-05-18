import Link from 'next/link';

export default function Chapter01() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book2" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 2目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">第01章</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">数学 + 艺术</h1>
          <p className="text-2xl text-indigo-100 mb-2">Mathematics & Art · 形而上者谓之道</p>
          <p className="text-indigo-200">探索艺术与数学之间存在着紧密的联系</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <div className="text-slate-400 flex items-center gap-2">
            <span>这是第一章</span>
          </div>
          <Link href="/book2/ch02" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold">
            <span>Ch02 说图</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        {/* 1.1 数学 + 艺术 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-indigo-200">
            1.1 数学 + 艺术
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              艺术与生俱来。<strong className="text-indigo-700">毕加索（Pablo Picasso）</strong>曾说"每个孩子都是艺术家"。
              问题在于他长大后如何保持艺术家的本质。"几乎所有的孩子在学会读写之前都喜欢涂鸦，
              这些行为本身都是在无序中创造有序，在无形中创造有形的艺术表达。"
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              没有艺术品可以完全原创，每一件艺术品都是艺术锁链上重要一环，它承前启后，是人类集体艺术体验、实践的一部分。
              条条艺术锁链织成一张网，每件艺术品都有自己特殊的位置。这一点和数学极为相似，
              代数、几何、线性代数、微积分、概率统计、优化方法等等，看似一个个孤岛，实际上都是数学网络的一条条经纬线，
              它们也都是人类集体学习的一部分。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              正如本书前言提到的，数学和音乐、绘画、建筑一样，都是人类艺术体验。通过可视化工具，
              我们会在看似枯燥的公式、定理、数据背后，发现数学之美。
            </p>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border-l-4 border-indigo-500">
              <p className="text-indigo-800 text-lg">
                反过来，在这个准人工智能时代，数字、数学又支撑了艺术创作。不管大家是在使用各种艺术创作软件，
                还是直接使用AI绘画，数学都在助力人类的艺术实践。屏幕上的每个色块，每条线段，每个像素，
                隐藏在它们的背后都是数字、数学。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              这一章要<strong className="text-indigo-700">"形而上"</strong>地探讨艺术和数学之间存在着紧密的联系，
              尽管它们在表现方式上看上去相去甚远。
            </p>
          </div>

          {/* 达芬奇维特鲁威人示意 */}
          <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
            <div className="text-center">
              <div className="inline-block p-8 bg-white rounded-lg shadow-inner">
                <svg width="200" height="260" viewBox="0 0 200 260" className="mx-auto">
                  {/* 圆形 */}
                  <circle cx="100" cy="130" r="90" fill="none" stroke="#d4a574" strokeWidth="1" />
                  {/* 正方形 */}
                  <rect x="25" y="50" width="150" height="180" fill="none" stroke="#d4a574" strokeWidth="1" />
                  {/* 人体简化示意 */}
                  <circle cx="100" cy="70" r="15" fill="none" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="85" x2="100" y2="160" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="100" x2="60" y2="130" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="100" x2="140" y2="130" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="100" x2="40" y2="80" stroke="#8b5a2b" strokeWidth="1.5" opacity="0.5" />
                  <line x1="100" y1="100" x2="160" y2="80" stroke="#8b5a2b" strokeWidth="1.5" opacity="0.5" />
                  <line x1="100" y1="160" x2="70" y2="230" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="160" x2="130" y2="230" stroke="#8b5a2b" strokeWidth="2" />
                  <line x1="100" y1="160" x2="50" y2="210" stroke="#8b5a2b" strokeWidth="1.5" opacity="0.5" />
                  <line x1="100" y1="160" x2="150" y2="210" stroke="#8b5a2b" strokeWidth="1.5" opacity="0.5" />
                </svg>
              </div>
              <p className="text-amber-800 mt-4 text-sm">
                达芬奇的《维特鲁威人》展示了人体比例与几何形状的完美结合
              </p>
            </div>
          </div>
        </section>

        {/* 1.2 物质世界是几何的世界 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-blue-200">
            1.2 物质世界是几何的世界
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              人类执着于<strong className="text-blue-700">几何（geometry）</strong>，就是因为物质世界本身就是个几何的世界。
              数学中的几何学原理在艺术中发挥重要作用。艺术家使用几何形状、比例（比如黄金分割比）和对称来构建他们的作品，
              创造出视觉上的平衡和美感。
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
                <h3 className="font-bold text-blue-900 mb-3">🎨 色彩与空间</h3>
                <p className="text-blue-800 text-sm">
                  色彩在艺术中起着重要作用，而色彩的相互关系可以通过数学原理来解释和理解。
                  色彩也是几何，也是空间。<strong>RGB（Red Green Blue）</strong>色彩空间就可以看成是一个由红、绿、蓝三色撑起来的正立方体。
                  三色光通过不同比例组合幻化成无数的色彩。
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <h3 className="font-bold text-purple-900 mb-3">🔮 透视原理</h3>
                <p className="text-purple-800 text-sm">
                  <strong>透视原理（theory of perspective）</strong>是绘画中常用的技巧，用于创造画面中的深度和空间感。
                  透视原理中的<strong>视点（eye point）</strong>、<strong>灭点（vanishing point）</strong>和<strong>平行线（parallel line）</strong>
                  显然基于数学的几何概念。
                </p>
              </div>
            </div>

            {/* RGB色彩空间示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">RGB 色彩空间</h4>
              <div className="flex justify-center">
                <svg width="300" height="280" viewBox="0 0 300 280">
                  {/* 立方体 */}
                  <defs>
                    <linearGradient id="rgbGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff0000" />
                      <stop offset="50%" stopColor="#ffff00" />
                      <stop offset="100%" stopColor="#00ff00" />
                    </linearGradient>
                    <linearGradient id="rgbGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0000ff" />
                      <stop offset="50%" stopColor="#00ffff" />
                      <stop offset="100%" stopColor="#00ff00" />
                    </linearGradient>
                    <linearGradient id="rgbGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff0000" />
                      <stop offset="50%" stopColor="#ff00ff" />
                      <stop offset="100%" stopColor="#0000ff" />
                    </linearGradient>
                  </defs>
                  {/* 底面 */}
                  <polygon points="150,200 250,160 200,100 100,140" fill="url(#rgbGrad1)" opacity="0.8" />
                  {/* 右侧面 */}
                  <polygon points="250,160 200,100 200,40 250,100" fill="url(#rgbGrad2)" opacity="0.8" />
                  {/* 左侧面 */}
                  <polygon points="150,200 100,140 100,80 150,140" fill="url(#rgbGrad3)" opacity="0.8" />
                  {/* 顶面 */}
                  <polygon points="150,140 200,100 200,40 150,80 100,80 100,140" fill="#ffffff" opacity="0.3" />
                  {/* 边框 */}
                  <polygon points="150,200 250,160 200,100 100,140" fill="none" stroke="#333" strokeWidth="1" />
                  <polygon points="250,160 200,100 200,40 250,100" fill="none" stroke="#333" strokeWidth="1" />
                  <polygon points="150,200 100,140 100,80 150,140" fill="none" stroke="#333" strokeWidth="1" />
                  <line x1="100" y1="80" x2="200" y2="40" stroke="#333" strokeWidth="1" />
                  <line x1="150" y1="140" x2="250" y2="100" stroke="#333" strokeWidth="1" />
                  <line x1="150" y1="140" x2="150" y2="80" stroke="#333" strokeWidth="1" />
                  {/* 标签 */}
                  <text x="80" y="220" fill="#ef4444" fontWeight="bold" fontSize="14">R</text>
                  <text x="260" y="170" fill="#22c55e" fontWeight="bold" fontSize="14">G</text>
                  <text x="200" y="30" fill="#3b82f6" fontWeight="bold" fontSize="14">B</text>
                </svg>
              </div>
              <p className="text-slate-600 text-center text-sm mt-2">
                三色光通过不同比例组合幻化成无数的色彩
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              有几何的地方，就有空间。人类绘画经历了从二维到三维的维度提升的过程，这是一个关于空间感知和透视的发展历程。
              在早期的绘画中，艺术家主要关注表面的平面效果，追求形象的符号化和图像的象征性。
              这些绘画作品通常是二维的，缺乏深度和透视感。然而，随着人类对空间感知的进一步理解，
              艺术家开始尝试在画布上呈现更加真实的三维效果。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              在文艺复兴时期，意大利艺术家们如<strong className="text-blue-700">达·芬奇（Leonardo da Vinci）</strong>和
              <strong className="text-blue-700">拉斐尔（Raphael）</strong>等开始系统地研究透视原理，并将其应用于绘画实践中。
              此外，雕塑和建筑也是艺术中维度提升的重要领域。
            </p>
          </div>
        </section>

        {/* 1.3 数学 + 艺术 + 人工智能 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-green-200">
            1.3 数学 + 艺术 + 人工智能
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              计算机广泛应用之后，<strong className="text-green-700">算法艺术</strong>应运而生。算法艺术是一种结合数学和艺术的领域，
              艺术家使用计算机编程和算法来生成艺术作品。这些算法可以基于数学模型、随机性或交互性来创作艺术。
            </p>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-500 my-6">
              <h4 className="font-bold text-green-900 mb-2">🌸 贝塞尔曲线艺术</h4>
              <p className="text-green-800">
                艺术家Oliver Brotherhood创作的开源艺术创意——鸢尾花曲线。这组曲线本质上就是计算机图形学中常用的<strong>贝塞尔曲线</strong>。
                曲线本身尽管和鸢尾花本身并无直接关系，但是在随机数发生器加持的不确定因素下这一组曲线所展现出来的婀娜多姿和鸢尾花在精神层面达到了前所未有的高度统一。
                这也是本书封面采用这一开源创意的重要原因。
              </p>
            </div>

            {/* 贝塞尔曲线鸢尾花示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <div className="flex justify-center">
                <svg width="300" height="300" viewBox="0 0 300 300">
                  {[...Array(30)].map((_, i) => {
                    const angle = (i / 30) * Math.PI * 2;
                    const r = 80 + Math.random() * 40;
                    const cx = 150;
                    const cy = 150;
                    const x1 = cx + Math.cos(angle) * 30;
                    const y1 = cy + Math.sin(angle) * 30;
                    const x2 = cx + Math.cos(angle + 0.3) * r;
                    const y2 = cy + Math.sin(angle + 0.3) * r;
                    const hue = (i / 30) * 360;
                    return (
                      <path
                        key={i}
                        d={`M ${cx} ${cy} Q ${x1} ${y1} ${x2} ${y2}`}
                        fill="none"
                        stroke={`hsl(${hue}, 70%, 50%)`}
                        strokeWidth="2"
                        opacity="0.8"
                      />
                    );
                  })}
                  <circle cx="150" cy="150" r="5" fill="#333" />
                </svg>
              </div>
              <p className="text-slate-600 text-center text-sm mt-2">
                贝塞尔曲线艺术 - 灵感来自Oliver Brotherhood的开源创意
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              近些年AI的应用发展让艺术王国的版图为之震颤。<strong className="text-green-700">Midjourney</strong>训练而成的鸢尾花，
              本书扉页和半透明硫酸纸上展示的鸢尾花也都是出自Midjourney之手。
            </p>
          </div>
        </section>

        {/* 1.4 解构 + 重构 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-amber-200">
            1.4 解构 + 重构：形而上者谓之道，形而下者谓之器
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              形而上者谓之道，形而下者谓之器。艺术和数学正是"道"，两者都着力于<strong className="text-amber-700">解构</strong>、
              <strong className="text-amber-700">重构</strong>，穿越事物的形，看透事物的神。
              艺术和数学都有超强能力把事物肢解成基本单位，然后再重新组合构造全新的结构。
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-gradient-to-br from-amber-50 to-yellow-50 p-6 rounded-xl border-2 border-amber-200">
                <h3 className="font-bold text-amber-900 mb-3">🏔️ 千里江山图</h3>
                <p className="text-amber-800 text-sm">
                  北宋王希孟（1096 - 1119）创作的《千里江山图》运用了精细的笔触和细致入微的绘画技法，
                  刻画烟波浩渺、崇山峻岭、高崖飞瀑、村舍集市、水榭楼台、渔船客舟、小桥流水、曲径通幽、茂林修竹、柳绿花红……
                  特别是，满幅画作巧妙地运用青色、绿色制造立体感和层次感，使得远近山水跃然纸上。
                </p>
                <p className="text-amber-700 mt-2 italic text-sm">
                  "真可谓，只此青绿，千里江山；看山是山，见水是水。看山不是山，见水不是水；看山还是山，见水还是水。"
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <h3 className="font-bold text-purple-900 mb-3">🎨 蒙德里安的构成</h3>
                <p className="text-purple-800 text-sm">
                  蒙德里安的《红、黄、蓝的构成》（Composition with Red, Blue and Yellow）从几何和色彩角度更是艺术史上独树一帜的作品。
                  这幅画通过几何形状和基本色彩的组合来达到对现实世界的简化和抽象。画面由一系列垂直和水平的黑色线条构成，
                  将画面分割成不同大小和形状的矩形块。这些矩形块填充了红色、蓝色和黄色，形成了一种平衡和谐的色彩组合。
                </p>
              </div>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              本书作者私以为"解构 + 重构"王者正是<strong className="text-amber-700">汉字</strong>。
              明代画家石涛曾说"一画者，众有之本，万象之根。"而每一个方块字又何尝不是一幅画？
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              353年，"群贤毕至，少长咸集"，王羲之创作《兰亭集序》。意在笔先，力透纸背，
              透过这些优雅的线条，跨越千年时至今日，我们依旧感受到几何的形、艺术的神、历史的线、文明的魂。
            </p>
          </div>

          {/* 蒙德里安风格示意 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-6">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">蒙德里安风格 - 几何与色彩的和谐</h4>
            <div className="flex justify-center">
              <svg width="250" height="250" viewBox="0 0 250 250">
                {/* 黑色边框 */}
                <rect x="0" y="0" width="250" height="250" fill="#f5f5f5" stroke="#000" strokeWidth="4" />
                {/* 分割线 */}
                <line x1="0" y1="80" x2="250" y2="80" stroke="#000" strokeWidth="4" />
                <line x1="0" y1="180" x2="250" y2="180" stroke="#000" strokeWidth="4" />
                <line x1="60" y1="0" x2="60" y2="250" stroke="#000" strokeWidth="4" />
                <line x1="180" y1="80" x2="180" y2="250" stroke="#000" strokeWidth="4" />
                {/* 色块 */}
                <rect x="2" y="2" width="56" height="76" fill="#e53935" />
                <rect x="182" y="182" width="66" height="66" fill="#1e88e5" />
                <rect x="62" y="182" width="116" height="66" fill="#fdd835" />
              </svg>
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              《红、黄、蓝的构成》- 几何形状与基本色彩的完美平衡
            </p>
          </div>
        </section>

        {/* 1.5 师法自然 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-teal-200">
            1.5 师法自然
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              人法地，地法天，天法道，道法自然。艺术当然离不开人类天马行空的想象力，而给这些想象力持续赋能的沃土正是人类赖以生存的自然界。
              自然界中，数字、数学可能就是万物之"道"。
            </p>

            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-500">
              <p className="text-teal-800 text-lg italic">
                道生一，一生二，二生三，三生万物。类似这种<strong>二叉树</strong>形的增长方式几乎无处不在。
              </p>
            </div>

            {/* 二叉树示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">二叉树的生长</h4>
              <div className="flex justify-center items-end gap-4">
                {/* 第1层 */}
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <line x1="30" y1="50" x2="30" y2="20" stroke="#0d9488" strokeWidth="2" />
                  <circle cx="30" cy="20" r="3" fill="#0d9488" />
                </svg>
                {/* 第2层 */}
                <svg width="80" height="70" viewBox="0 0 80 70">
                  <line x1="40" y1="60" x2="40" y2="35" stroke="#0d9488" strokeWidth="2" />
                  <line x1="40" y1="35" x2="25" y2="15" stroke="#0d9488" strokeWidth="1.5" />
                  <line x1="40" y1="35" x2="55" y2="15" stroke="#0d9488" strokeWidth="1.5" />
                  <circle cx="40" cy="35" r="2" fill="#0d9488" />
                  <circle cx="25" cy="15" r="2" fill="#0d9488" />
                  <circle cx="55" cy="15" r="2" fill="#0d9488" />
                </svg>
                {/* 第3层 */}
                <svg width="100" height="80" viewBox="0 0 100 80">
                  <line x1="50" y1="70" x2="50" y2="50" stroke="#0d9488" strokeWidth="2" />
                  <line x1="50" y1="50" x2="30" y2="35" stroke="#0d9488" strokeWidth="1.5" />
                  <line x1="50" y1="50" x2="70" y2="35" stroke="#0d9488" strokeWidth="1.5" />
                  <line x1="30" y1="35" x2="20" y2="20" stroke="#0d9488" strokeWidth="1" />
                  <line x1="30" y1="35" x2="40" y2="20" stroke="#0d9488" strokeWidth="1" />
                  <line x1="70" y1="35" x2="60" y2="20" stroke="#0d9488" strokeWidth="1" />
                  <line x1="70" y1="35" x2="80" y2="20" stroke="#0d9488" strokeWidth="1" />
                  <circle cx="50" cy="50" r="2" fill="#0d9488" />
                  <circle cx="30" cy="35" r="2" fill="#0d9488" />
                  <circle cx="70" cy="35" r="2" fill="#0d9488" />
                  <circle cx="20" cy="20" r="2" fill="#0d9488" />
                  <circle cx="40" cy="20" r="2" fill="#0d9488" />
                  <circle cx="60" cy="20" r="2" fill="#0d9488" />
                  <circle cx="80" cy="20" r="2" fill="#0d9488" />
                </svg>
                {/* 第4层 */}
                <svg width="120" height="90" viewBox="0 0 120 90">
                  <line x1="60" y1="80" x2="60" y2="65" stroke="#0d9488" strokeWidth="2" />
                  <line x1="60" y1="65" x2="35" y2="50" stroke="#0d9488" strokeWidth="1.5" />
                  <line x1="60" y1="65" x2="85" y2="50" stroke="#0d9488" strokeWidth="1.5" />
                  <line x1="35" y1="50" x2="22" y2="35" stroke="#0d9488" strokeWidth="1" />
                  <line x1="35" y1="50" x2="48" y2="35" stroke="#0d9488" strokeWidth="1" />
                  <line x1="85" y1="50" x2="72" y2="35" stroke="#0d9488" strokeWidth="1" />
                  <line x1="85" y1="50" x2="98" y2="35" stroke="#0d9488" strokeWidth="1" />
                  <line x1="22" y1="35" x2="15" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="22" y1="35" x2="29" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="48" y1="35" x2="41" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="48" y1="35" x2="55" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="72" y1="35" x2="65" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="72" y1="35" x2="79" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="98" y1="35" x2="91" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  <line x1="98" y1="35" x2="105" y2="20" stroke="#0d9488" strokeWidth="0.8" />
                  {/* 节点 */}
                  <circle cx="60" cy="65" r="2" fill="#0d9488" />
                  <circle cx="35" cy="50" r="2" fill="#0d9488" />
                  <circle cx="85" cy="50" r="2" fill="#0d9488" />
                  <circle cx="22" cy="35" r="2" fill="#0d9488" />
                  <circle cx="48" cy="35" r="2" fill="#0d9488" />
                  <circle cx="72" cy="35" r="2" fill="#0d9488" />
                  <circle cx="98" cy="35" r="2" fill="#0d9488" />
                </svg>
              </div>
              <p className="text-slate-600 text-center text-sm mt-4">
                二叉树：道生一，一生二，二生三，三生万物
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-teal-700">黄金分割</strong>在自然界中广泛存在，如植物的分枝、螺旋壳的结构、人体的比例等，展现了数学和美的奇妙关联。
              <strong className="text-teal-700">斐波那契数列</strong>在自然界中也有许多出现，如植物的叶子排列、花瓣的排列、蜂窝的形状等。
              这种数列展示了自然界中的规律和对称性。
            </p>

            {/* 黄金螺旋示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">斐波那契数列和黄金分割</h4>
              <div className="flex justify-center">
                <svg width="300" height="200" viewBox="0 0 300 200">
                  {/* 黄金矩形 */}
                  <rect x="20" y="20" width="162" height="100" fill="none" stroke="#0d9488" strokeWidth="2" />
                  <rect x="20" y="20" width="100" height="100" fill="none" stroke="#0d9488" strokeWidth="1" />
                  <rect x="120" y="20" width="62" height="62" fill="none" stroke="#0d9488" strokeWidth="1" />
                  <rect x="120" y="82" width="38" height="38" fill="none" stroke="#0d9488" strokeWidth="1" />
                  <rect x="158" y="82" width="24" height="24" fill="none" stroke="#0d9488" strokeWidth="1" />
                  <rect x="158" y="106" width="14" height="14" fill="none" stroke="#0d9488" strokeWidth="1" />
                  {/* 黄金螺旋 */}
                  <path d="M 20 120 Q 20 20 120 20 Q 182 20 182 82 Q 182 120 158 120 Q 120 120 120 106 Q 120 82 158 82" 
                        fill="none" stroke="#f59e0b" strokeWidth="2" />
                  {/* 标注 */}
                  <text x="220" y="60" fill="#0d9488" fontSize="12" fontWeight="bold">φ ≈ 1.618</text>
                  <text x="220" y="80" fill="#64748b" fontSize="10">黄金比例</text>
                  <text x="220" y="110" fill="#f59e0b" fontSize="10">斐波那契螺旋</text>
                </svg>
              </div>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              植物的分枝结构常常呈现出<strong className="text-teal-700">分形</strong>的特征。例如，树枝、树叶的排列方式、花朵的形状等都可以看作是分形结构。
              这种自相似性使得植物在各个尺度上都具有相似的形态，从整体到细节都呈现出美妙的几何模式。
              有趣的是，观察菌丝我们发现的也是类似树枝分形的结构，从地球的尺度来看，拔地如云的树木也不过是地表上毫不起眼的菌丝。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              海岸线和山脉的形状也呈现出分形特征。无论是放大还是缩小，它们的形态都是自相似的，具有相似的曲线和起伏。
              云朵的形状和闪电的分支都可以被视为分形结构，它们在各个尺度上都具有相似的形态和分支模式，展现出自然界中的分形美。
              雪花和冰晶是自然界中常见的分形形态，它们的晶体结构在多个尺度上具有相似的形状，形成了复杂而美丽的分形图案。
            </p>
          </div>

          {/* 科赫雪花示意 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-200 mt-6">
            <h4 className="font-semibold text-slate-800 mb-4 text-center">分形：科赫雪花（Koch Snowflake）</h4>
            <div className="flex justify-center items-center gap-6">
              {[0, 1, 2, 3].map((iteration) => (
                <div key={iteration} className="text-center">
                  <svg width="80" height="80" viewBox="0 0 80 80">
                    {iteration === 0 && (
                      <polygon points="40,10 70,62 10,62" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                    )}
                    {iteration === 1 && (
                      <polygon points="40,5 55,30 70,5 70,55 55,80 40,55 25,80 10,55 10,5 25,30" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                    )}
                    {iteration >= 2 && (
                      <path d="M40,5 L47,15 L55,10 L52,20 L60,18 L55,25 L65,25 L58,32 L70,35 L60,40 L70,45 L58,48 L65,55 L55,55 L60,62 L52,60 L55,70 L47,65 L40,75 L33,65 L25,70 L28,60 L20,62 L25,55 L15,55 L22,48 L10,45 L20,40 L10,35 L22,32 L15,25 L25,25 L20,18 L28,20 L25,10 L33,15 Z" 
                            fill="none" stroke="#3b82f6" strokeWidth="1" />
                    )}
                  </svg>
                  <p className="text-xs text-slate-500 mt-1">n={iteration}</p>
                </div>
              ))}
            </div>
            <p className="text-slate-600 text-center text-sm mt-4">
              科赫雪花：每次迭代，边长变为原来的4/3倍，周长趋向无穷大，面积却有限
            </p>
          </div>
        </section>

        {/* 1.6 模式 + 随机 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-cyan-200">
            1.6 模式 + 随机：带着枷锁的翩翩起舞
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              模式 + 随机，无处不在。模式让物质世界充满秩序，随机让整个寰宇满是精彩。小到一点浮尘、一片雪花、一朵浪花，
              大到四季变化、动物迁徙、人类社会、满眼繁星。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              自然界的草木却没有展现出高度完美的对称。世界上没有两片完全一样的叶子，也没有两片完全一样的雪花。
              这一点正是<strong className="text-cyan-700">"模式 + 随机"</strong>的数学体现。
            </p>

            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-xl border-l-4 border-cyan-500 my-6">
              <p className="text-cyan-800 text-lg">
                <strong>模式</strong>代表一种确定，需要站在宏观、大量、长期尺度上观察；<strong>随机</strong>代表一种不确定，是微观、少量、短期尺度视角。
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              英国著名植物学家<strong className="text-cyan-700">罗伯特·布朗</strong>通过显微镜观察悬浮于水中的花粉，
              发现花粉颗粒进裂出的微粒呈现出不规则的运动。他说，不断重复地观察这些运动给我极大的满足；
              它们并非来自水流，也不是源于水的蒸发，这些运动的源头是颗粒自发的行为。
            </p>

            {/* 布朗运动示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">布朗运动：随机漫步轨迹</h4>
              <div className="flex justify-center">
                <svg width="300" height="200" viewBox="0 0 300 200">
                  {/* 3D盒子轮廓 */}
                  <polygon points="50,150 150,180 250,150 250,50 150,20 50,50" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  <line x1="50" y1="50" x2="50" y2="150" stroke="#e2e8f0" strokeWidth="1" />
                  <line x1="150" y1="20" x2="150" y2="120" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                  <line x1="250" y1="50" x2="250" y2="150" stroke="#e2e8f0" strokeWidth="1" />
                  {/* 随机漫步路径 */}
                  {(() => {
                    const points: string[] = [];
                    let x = 150, y = 100;
                    for (let i = 0; i < 50; i++) {
                      points.push(`${x},${y}`);
                      x += (Math.random() - 0.5) * 15;
                      y += (Math.random() - 0.5) * 10;
                      x = Math.max(60, Math.min(240, x));
                      y = Math.max(30, Math.min(170, y));
                    }
                    return (
                      <polyline points={points.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.8" />
                    );
                  })()}
                  {/* 彩色点 */}
                  {[...Array(20)].map((_, i) => {
                    const hue = (i / 20) * 360;
                    return (
                      <circle 
                        key={i}
                        cx={80 + Math.random() * 140}
                        cy={40 + Math.random() * 120}
                        r="3"
                        fill={`hsl(${hue}, 70%, 50%)`}
                      />
                    );
                  })}
                </svg>
              </div>
              <p className="text-slate-600 text-center text-sm mt-2">
                模拟某个浮尘在三维空间的随机漫步轨迹
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              <strong className="text-cyan-700">威尔逊·奥尔温·本特利（Wilson Alwyn Bentley）</strong>是一位美国的自然摄影师和雪花研究家，
              他被誉为"雪花之父"，因为他是第一个成功地将雪花的照片拍摄下来的人。本特利对雪花的形态和结构产生了浓厚的兴趣，
              并通过使用特制的显微摄影技术，捕捉到了超过5000张雪花的照片。在这5000张雪花照片中，他没有发现两片一样的雪花。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              但是不管怎么样，大家可以在这些雪花中发现60度角、六边形这样的几何模式。这显然不是巧合，
              究其本质，水分子是由一个氧原子和两个氢原子组成的，呈V字型结构。冰的晶体结构称为六方最密堆积结构。
              在这种结构中，每个水分子与周围六个水分子相邻，并形成六边形的环状结构。这种紧密的排列方式使得冰晶体具有六边形的外观。
            </p>

            {/* 雪花示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">雪花的六边形结构</h4>
              <div className="flex justify-center gap-8">
                {[0, 1, 2, 3].map((i) => (
                  <svg key={i} width="80" height="80" viewBox="0 0 80 80">
                    <g transform="translate(40,40)">
                      {[0, 1, 2, 3, 4, 5].map((j) => {
                        const angle = (j / 6) * Math.PI * 2;
                        const len = 25 + i * 3;
                        return (
                          <g key={j}>
                            <line x1="0" y1="0" x2={Math.cos(angle) * len} y2={Math.sin(angle) * len} 
                                  stroke="#3b82f6" strokeWidth="2" />
                            {i >= 1 && (
                              <>
                                <line x1={Math.cos(angle) * 15} y1={Math.sin(angle) * 15}
                                      x2={Math.cos(angle) * 15 + Math.cos(angle + 0.5) * 8}
                                      y2={Math.sin(angle) * 15 + Math.sin(angle + 0.5) * 8}
                                      stroke="#3b82f6" strokeWidth="1.5" />
                                <line x1={Math.cos(angle) * 15} y1={Math.sin(angle) * 15}
                                      x2={Math.cos(angle) * 15 + Math.cos(angle - 0.5) * 8}
                                      y2={Math.sin(angle) * 15 + Math.sin(angle - 0.5) * 8}
                                      stroke="#3b82f6" strokeWidth="1.5" />
                              </>
                            )}
                          </g>
                        );
                      })}
                      <circle cx="0" cy="0" r="3" fill="#3b82f6" />
                    </g>
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-center text-sm mt-4">
                雪花的六边形对称：水分子V字型结构的宏观体现
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              微风吹散蒲公英的种子，这些小小降落伞看似做着无规则的随机漫步，但是无时不刻不在气流的支配下运动。
              宏观尺度上来看，丝丝缕缕的气流、形状各异云朵、极具破坏力的飓风，是在地球的公转和自转影响下运动。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              人类之所以能够看到形状和色彩都离不开光。而光具有波粒二象性，表现出既有波动特性又有粒子特性，
              这又是"模式 + 随机"的一个例子。某个时间观察特定的一只动物，我们很难发现任何特定规律、模式。
              长期观察一群动物，我们可以发现四季轮转、草木荣枯支配着动物年复一年地在某个大陆板块的繁衍生息、迁徙移动。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              生如夏花之绚烂，逝如秋叶之静美。每个人的一生不也是"模式 + 随机"相互作用的产物。生老病死、起点终点、前浪后浪，
              这是没人能逃脱的"枷锁"的模式。而每个人都能活出自己，走出与众不同的人生轨迹，这便是"精彩"的随机。
            </p>
          </div>
        </section>

        {/* 1.7 宇宙之道 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-violet-200">
            1.7 宇宙之道
          </h2>
          
          <div className="prose max-w-none space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              一沙一世界，一花一天堂。无限掌中置，刹那成永恒。满天的繁星又何尝不在展现这种"模式 + 随机"。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              仰观宇宙之大，俯察品类之盛。在科学技术的助力下，我们在微观尺度能够描绘电子轨迹，宏观尺度上能够观察天体运行。
            </p>

            <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-6 rounded-xl border-l-4 border-violet-500 my-6">
              <p className="text-violet-800 text-lg">
                微观和宏观达到的模式上的统一，这就是像是一条巨蟒咬住了自己的尾巴，即<strong>衔尾蛇（Ouroboros）</strong>。
                有些人认为，数学中表示无穷的符号 ∞ 也是来自于衔尾蛇（扭纹形）。
              </p>
            </div>

            {/* 衔尾蛇示意 */}
            <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-4 text-center">衔尾蛇：循环与永恒的象征</h4>
              <div className="flex justify-center items-center gap-12">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="40" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="60" cy="20" r="8" fill="#8b5cf6" />
                  <circle cx="55" cy="18" r="2" fill="white" />
                  <path d="M 50 25 Q 60 30 70 25" fill="none" stroke="#8b5cf6" strokeWidth="2" />
                </svg>
                <div className="text-6xl text-violet-500 font-serif">∞</div>
              </div>
              <p className="text-slate-600 text-center text-sm mt-4">
                衔尾蛇与无穷符号：微观与宏观的模式统一
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              据德国化学家<strong className="text-violet-700">凯库勒（August Kekulé）</strong>本人的著作称，
              他梦中梦到一条蛇咬住了自己尾巴，从而得到启发得到苯环结构。
              而鸢尾花书选取的编程语言Python本意也是蟒蛇，特别地，Anaconda的标识就是衔尾蛇。
              这种冥冥之中的巧合耐人寻味。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              我们身体的某个角落的某个电子在绕着某个原子在做近似椭圆的运动。而我们又乘着地球绕着太阳在椭圆的轨道上运行。
              而以太阳为中心的太阳系又绕着银河系的中心公转，而银河系……
              这繁复的相互缠绕关系，让我们又想到了微观层面的DNA结构。宏观、微观，这条蛇再次地咬住了自己的尾巴。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              那么，宇宙的图景到底怎样？在银河系的图景中，我们是否既看到了模式的确定，也看到了随机带来的不确定。
              我们，我们赖以生存的暗淡蓝点，不过是奔流不息的宇宙长河中的一个个随机诞生的旋涡；随机灰飞烟灭，模式浩浩汤汤。
            </p>

            {/* 银河系示意 */}
            <div className="bg-gradient-to-br from-slate-900 to-violet-900 rounded-xl p-6 border-2 border-violet-300">
              <h4 className="font-semibold text-white mb-4 text-center">银河系：模式与随机的宇宙舞蹈</h4>
              <div className="flex justify-center">
                <svg width="300" height="200" viewBox="0 0 300 200">
                  {/* 银河系螺旋臂 */}
                  {[0, 1, 2, 3].map((arm) => {
                    const startAngle = (arm / 4) * Math.PI * 2;
                    return (
                      <g key={arm}>
                        {[...Array(30)].map((_, i) => {
                          const angle = startAngle + (i / 30) * Math.PI * 1.5;
                          const r = 20 + i * 2.5;
                          const x = 150 + r * Math.cos(angle);
                          const y = 100 + r * 0.4 * Math.sin(angle);
                          const size = 1 + Math.random() * 1.5;
                          const opacity = 0.3 + Math.random() * 0.7;
                          return (
                            <circle key={i} cx={x} cy={y} r={size} fill="white" opacity={opacity} />
                          );
                        })}
                      </g>
                    );
                  })}
                  {/* 中心 */}
                  <ellipse cx="150" cy="100" rx="15" ry="8" fill="url(#galaxyCore)" />
                  <defs>
                    <radialGradient id="galaxyCore">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#92400e" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {/* 随机星星 */}
                  {[...Array(50)].map((_, i) => (
                    <circle key={`star-${i}`} cx={Math.random() * 300} cy={Math.random() * 200} r={0.5 + Math.random()} fill="white" opacity={0.3 + Math.random() * 0.5} />
                  ))}
                </svg>
              </div>
              <p className="text-violet-200 text-center text-sm mt-4">
                银河系图景：模式浩浩汤汤，随机灰飞烟灭
              </p>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed">
              正如美国物理学家费曼所说，我，一个无数原子组成的宇宙，又是整个宇宙的一粒原子。地球，那个暗淡蓝点，
              不过是银河系中的一粒沙子，我们又何尝不是蝼蚁。
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              换个角度来向，数字信息存储在一个个芯片中。这一个个芯片又何尝不是一个个数字"宇宙"！
              再疯狂一点，我们这个所谓的物质世界是否也是某个矩形芯片的模拟产物？光速仅仅是避免死机的保护机制？
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              难怪有人说，梵高笔下的星夜更接近真实的星空。带着这样的几何视角、动态思考，今晚大家不妨去夜观天象，
              然后再看梵高的《星夜》中描绘的斗转星移，我们是否会觉得梵高的作画不再"疯狂"？
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              浮名浮利，虚苦劳神。叹隙中驹，石中火，梦中身。那个时代的梵高是否是举世皆浊我独清，众人皆醉我独醒？
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              爱因斯坦曾说，我们只是生存在宇宙中一颗非常普通恒星系中普通行星上的高级猴子。然而，我们能够理解宇宙，
              这使得我们变得非常特殊。
            </p>

            <div className="bg-gradient-to-r from-violet-50 to-indigo-50 p-6 rounded-xl border-2 border-violet-200 my-6">
              <p className="text-violet-800 text-lg">
                没了艺术，没了数学，没了思想，人类只剩下一具具皮囊，人何以为人？反过来说，正是艺术、数学、思想 … 让人成为人。
              </p>
              <p className="text-violet-800 text-lg mt-4">
                而支撑人类思考的大脑，又何尝不是一个微型宇宙，一个充满了神秘而庞大的网络。神经元就像是宇宙中的星体，
                彼此连接形成星系，而神经信号则如同宇宙中的能量波动，传递着信息，指导我们的思维和行为。
                艺术、数学的思考的电脉冲，一次次点亮了这个微型宇宙的夜空。
              </p>
            </div>
          </div>

          {/* 星夜示意 */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-6 border-2 border-indigo-300 mt-6">
            <h4 className="font-semibold text-white mb-4 text-center">梵高的《星夜》：艺术与宇宙的对话</h4>
            <div className="flex justify-center">
              <svg width="350" height="200" viewBox="0 0 350 200">
                {/* 漩涡星云 */}
                {[...Array(5)].map((_, i) => {
                  const cx = 80 + i * 60;
                  const cy = 60 + (i % 2) * 30;
                  return (
                    <g key={i}>
                      {[...Array(3)].map((_, j) => (
                        <ellipse
                          key={j}
                          cx={cx}
                          cy={cy}
                          rx={10 + j * 5}
                          ry={5 + j * 3}
                          fill="none"
                          stroke={j === 0 ? "#fbbf24" : "#60a5fa"}
                          strokeWidth="2"
                          opacity={0.8 - j * 0.2}
                          transform={`rotate(${30 + j * 15}, ${cx}, ${cy})`}
                        />
                      ))}
                    </g>
                  );
                })}
                {/* 月亮 */}
                <circle cx="300" cy="40" r="20" fill="#fbbf24" opacity="0.9" />
                <circle cx="310" cy="35" r="18" fill="#1e1b4b" />
                {/* 柏树 */}
                <path d="M 50 200 Q 55 150 60 120 Q 55 100 65 80 Q 58 60 70 40 Q 62 30 75 20 Q 68 30 80 40 Q 72 60 85 80 Q 78 100 90 120 Q 85 150 95 200 Z" 
                      fill="#065f46" stroke="#047857" strokeWidth="1" />
                {/* 星星 */}
                {[...Array(30)].map((_, i) => (
                  <circle key={i} cx={100 + Math.random() * 200} cy={20 + Math.random() * 80} r={1 + Math.random() * 2} fill="#fbbf24" opacity={0.5 + Math.random() * 0.5} />
                ))}
                {/* 村庄 */}
                <rect x="120" y="160" width="180" height="40" fill="#1e3a5f" />
                {[...Array(6)].map((_, i) => (
                  <rect key={i} x={130 + i * 30} y={150 - (i % 2) * 10} width="15" height={20 + (i % 2) * 10} fill="#0f172a" />
                ))}
              </svg>
            </div>
            <p className="text-indigo-200 text-center text-sm mt-4">
              《星夜》- 梵高笔下的星夜更接近真实的星空
            </p>
          </div>
        </section>

        {/* 核心洞察 */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-indigo-900 mb-4">💡 核心洞察</h2>
            <div className="space-y-4 text-indigo-800">
              <p className="leading-relaxed text-lg">
                数学与艺术，看似两个截然不同的领域，实则有着深刻的内在联系。
                数学为艺术提供了几何、比例、对称等形式语言，而艺术则赋予了抽象数学以生命和美感。
              </p>
              <p className="leading-relaxed text-lg">
                从达芬奇的《维特鲁威人》到王希孟的《千里江山图》，从透视原理到RGB色彩空间，
                从贝塞尔曲线到AI生成艺术——数学与艺术的融合从未停止。
              </p>
              <p className="leading-relaxed text-lg">
                <strong>形而上者谓之道，形而下者谓之器。</strong>
                艺术和数学都是"道"，都具备解构与重构的能力，穿越事物的形，看透事物的神。
                本书将通过可视化的方式，带领读者发现数学之美，体验艺术与数学交融的魅力。
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-500 text-sm border-t pt-8">
          <p>Book 2: 可视之美 | Chapter 01: 数学 + 艺术</p>
        </footer>
      </main>
    </div>
  );
}
