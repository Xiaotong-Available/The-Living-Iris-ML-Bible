#!/usr/bin/env python3
"""
Create chapter directories and pages for Book3
"""
import os
from pathlib import Path

chapters = [
    {'id': '01', 'title': '万物皆数', 'subtitle': 'Numbers', 'description': '探索数的世界：从无理数到复数，理解数学的基石。'},
    {'id': '02', 'title': '乘除', 'subtitle': 'Multiplication & Division', 'description': '深入乘除运算：幂、阶乘、排列组合与对数。'},
    {'id': '03', 'title': '几何', 'subtitle': 'Geometry', 'description': '几何基础：三角形、圆与立体几何的美妙世界。'},
    {'id': '04', 'title': '代数', 'subtitle': 'Algebra', 'description': '代数系统：方程、不等式与代数运算法则。'},
    {'id': '05', 'title': '笛卡尔坐标系', 'subtitle': 'Cartesian Coordinates', 'description': '平面坐标系统：直线方程与坐标几何。'},
    {'id': '06', 'title': '三维坐标系', 'subtitle': '3D Coordinates', 'description': '空间几何：三维点、曲线、平面与曲面。'},
    {'id': '07', 'title': '距离', 'subtitle': 'Distance Metrics', 'description': '距离度量：从欧氏距离到马氏距离的各种度量方法。'},
    {'id': '08', 'title': '圆锥曲线', 'subtitle': 'Conic Sections', 'description': '圆锥曲线族：椭圆、双曲线与抛物线。'},
    {'id': '09', 'title': '深入圆锥曲线', 'subtitle': 'Advanced Conics', 'description': '圆锥曲线进阶：极坐标与参数方程表示。'},
    {'id': '10', 'title': '函数', 'subtitle': 'Functions', 'description': '函数基础：定义、性质与函数的本质。'},
    {'id': '11', 'title': '代数函数', 'subtitle': 'Algebraic Functions', 'description': '代数函数族：多项式、有理函数与幂函数。'},
    {'id': '12', 'title': '超越函数', 'subtitle': 'Transcendental Functions', 'description': '超越函数：三角函数与指数对数函数。'},
    {'id': '13', 'title': '二元函数', 'subtitle': 'Bivariate Functions', 'description': '二元函数：多变量函数的可视化与理解。'},
    {'id': '14', 'title': '数列', 'subtitle': 'Sequences & Series', 'description': '数列与级数：等差、等比数列与级数收敛。'},
    {'id': '15', 'title': '导数', 'subtitle': 'Derivatives', 'description': '微分学基础：导数的定义、几何意义与求导法则。'},
    {'id': '16', 'title': '偏导数', 'subtitle': 'Partial Derivatives', 'description': '多元函数微分：偏导数与梯度概念。'},
    {'id': '17', 'title': '微分', 'subtitle': 'Differentials', 'description': '微分理论：全微分、方向导数与Jacobian矩阵。'},
    {'id': '18', 'title': '积分', 'subtitle': 'Integration', 'description': '积分学：不定积分、定积分与多重积分。'},
    {'id': '19', 'title': '优化入门', 'subtitle': 'Optimization Intro', 'description': '优化基础：极值理论与优化方法。'},
    {'id': '20', 'title': '概率入门', 'subtitle': 'Probability Intro', 'description': '概率论基础：概率空间与概率分布。'},
    {'id': '21', 'title': '统计入门', 'subtitle': 'Statistics Intro', 'description': '统计学基础：统计量与数据分析。'},
    {'id': '22', 'title': '向量', 'subtitle': 'Vectors', 'description': '向量代数：向量运算、点积与叉积。'},
    {'id': '23', 'title': '鸡兔同笼1', 'subtitle': 'Linear Systems I', 'description': '线性方程组入门：从古典问题到现代解法。'},
    {'id': '24', 'title': '鸡兔同笼2', 'subtitle': 'Linear Systems II', 'description': '线性方程组进阶：矩阵表示与高斯消元法。'},
    {'id': '25', 'title': '鸡兔同笼3', 'subtitle': 'Linear Systems III', 'description': '线性方程组深化：欠定超定系统与最小二乘法。'},
]

template = '''import Link from 'next/link';

export default function Chapter{ch_id}() {{
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/book3" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回Book 3目录
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
              第{ch_id}章
            </span>
          </div>
          <h1 className="text-5xl font-bold mb-4">{title}</h1>
          <p className="text-2xl text-blue-100 mb-2">{subtitle}</p>
          <p className="text-blue-200">{description}</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
          <Link 
            href="/book3/ch{prev_ch}" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={{2}} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link 
            href="/book3/ch{next_ch}" 
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-semibold"
          >
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={{2}} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 mb-12 rounded-r-lg">
          <h2 className="text-xl font-bold text-blue-900 mb-3">📚 章节内容</h2>
          <p className="text-blue-800">
            本章内容正在开发中。您可以参考 
            <Link href="https://github.com/Visualize-ML/Book3_Elements-of-Mathematics" 
                  className="text-blue-600 hover:text-blue-800 font-semibold underline mx-1"
                  target="_blank">
              GitHub仓库
            </Link>
            中的Jupyter Notebooks和PDF文档进行学习。
          </p>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">🚧 开发中</h3>
          <p className="text-slate-600 mb-4">
            本章的交互式内容正在精心设计和开发中。敬请期待！
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-2">📖 现有资源</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• PDF教材内容</li>
                <li>• Jupyter Notebook代码</li>
                <li>• Python示例程序</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 mb-2">🎯 即将推出</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• 交互式可视化</li>
                <li>• 动画演示</li>
                <li>• 练习题目</li>
              </ul>
            </div>
          </div>
        </div>

        <nav className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <Link 
            href="/book3/ch{prev_ch}" 
            className="px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-lg font-semibold text-slate-700 transition-all"
          >
            ← 上一章
          </Link>
          <Link 
            href="/book3/ch{next_ch}" 
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all"
          >
            下一章 →
          </Link>
        </nav>
      </main>
    </div>
  );
}}
'''

def create_chapter_page(chapter_info):
    ch_id = chapter_info['id']
    ch_num = int(ch_id)
    prev_ch = f"{ch_num-1:02d}" if ch_num > 1 else "01"
    next_ch = f"{ch_num+1:02d}" if ch_num < 25 else "25"
    
    content = template.format(
        ch_id=ch_id,
        title=chapter_info['title'],
        subtitle=chapter_info['subtitle'],
        description=chapter_info['description'],
        prev_ch=prev_ch,
        next_ch=next_ch
    )
    
    return content

def main():
    base_dir = Path('d:/visualize-ml-book4/app/book3')
    
    for chapter in chapters:
        ch_id = chapter['id']
        ch_dir = base_dir / f'ch{ch_id}'
        
        # Create directory
        ch_dir.mkdir(exist_ok=True)
        
        # Create page.tsx
        page_path = ch_dir / 'page.tsx'
        content = create_chapter_page(chapter)
        
        with open(page_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"✓ Created ch{ch_id}/page.tsx - {chapter['title']}")
    
    print(f"\n✓ All {len(chapters)} chapters created successfully!")

if __name__ == '__main__':
    main()
