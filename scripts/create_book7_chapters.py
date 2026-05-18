#!/usr/bin/env python3
"""
批量创建Book7章节页面框架脚本
"""
from pathlib import Path

CHAPTERS = [
    ('00', '正文前', 'Preface'),
    ('01', '机器学习', 'Machine Learning'),
    ('02', '回归分析', 'Regression Analysis'),
    ('03', '多元线性回归', 'Multiple Linear Regression'),
    ('04', '非线性回归', 'Nonlinear Regression'),
    ('05', '正则化', 'Regularization'),
    ('06', '贝叶斯回归', 'Bayesian Regression'),
    ('07', '高斯过程', 'Gaussian Process'),
    ('08', '最近邻分类', 'KNN Classification'),
    ('09', '朴素贝叶斯分类', 'Naive Bayes'),
    ('10', '高斯判别分析', 'Gaussian Discriminant'),
    ('11', '支持向量机', 'Support Vector Machine'),
    ('12', '核技巧', 'Kernel Trick'),
    ('13', '决策树', 'Decision Tree'),
    ('14', '主成分分析', 'PCA'),
    ('15', '截断型奇异值分解', 'Truncated SVD'),
    ('16', '主成分分析进阶', 'Advanced PCA'),
    ('17', '主成分分析与回归', 'PCA & Regression'),
    ('18', '核主成分分析', 'Kernel PCA'),
    ('19', '典型相关分析', 'CCA'),
    ('20', 'k均值聚类', 'K-Means Clustering'),
    ('21', '高斯混合模型', 'Gaussian Mixture'),
    ('22', '层次聚类', 'Hierarchical Clustering'),
    ('23', '谱聚类', 'Spectral Clustering'),
]

BASE_DIR = Path(r'd:\visualize-ml-book4\app\book7')

TEMPLATE = '''\'use client\';
import Link from \'next/link\';

export default function Chapter{ch_num}() {{
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book7" className="text-blue-200 hover:text-white text-sm mb-4 inline-block">
            ← 返回目录
          </Link>
          <h1 className="text-4xl font-bold mb-4">Chapter {ch_num}: {title_cn}</h1>
          <p className="text-xl text-blue-100">{title_en}</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <nav className="mb-8 flex justify-between items-center">
          <Link href="{prev_link}" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={{2}} d="M15 19l-7-7 7-7" />
            </svg>
            <span>上一章</span>
          </Link>
          <Link href="{next_link}" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
            <span>下一章</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={{2}} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </nav>

        <article className="prose prose-slate prose-lg max-w-none">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
            <p className="text-blue-900 font-semibold mb-2">📖 本章概要</p>
            <p className="text-blue-800 text-base">
              本章介绍{title_cn}的相关内容。
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">内容开发中</h2>
            <p className="text-slate-700">
              本章内容正在开发中，敬请期待...
            </p>
          </section>

          <div className="mt-16 bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <p className="text-yellow-900 font-semibold mb-2">🚧 内容开发中</p>
            <p className="text-yellow-800 text-sm">
              本章详细内容和交互式可视化组件正在开发中。
            </p>
          </div>
        </article>

        <nav className="mt-12 pt-8 border-t flex justify-between items-center">
          <Link href="{prev_link}" className="px-6 py-3 bg-slate-200 hover:bg-slate-300 rounded-lg font-semibold text-slate-700">
            上一章
          </Link>
          <Link href="{next_link}" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
            下一章
          </Link>
        </nav>
      </main>
    </div>
  );
}}
'''

def create_chapter(idx, ch_id, title_cn, title_en):
    ch_dir = BASE_DIR / f'ch{ch_id}'
    ch_dir.mkdir(exist_ok=True, parents=True)
    
    # 计算前后章节
    prev_id = CHAPTERS[idx-1][0] if idx > 0 else '00'
    next_id = CHAPTERS[idx+1][0] if idx < len(CHAPTERS)-1 else '23'
    
    prev_link = f'/book7/ch{prev_id}'
    next_link = f'/book7/ch{next_id}'
    
    # 生成页面内容
    content = TEMPLATE.format(
        ch_num=ch_id,
        title_cn=title_cn,
        title_en=title_en,
        prev_link=prev_link,
        next_link=next_link
    )
    
    page_file = ch_dir / 'page.tsx'
    with open(page_file, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f'✓ 创建 ch{ch_id}/page.tsx')

if __name__ == '__main__':
    print('开始创建Book7章节页面...\n')
    
    for idx, (ch_id, title_cn, title_en) in enumerate(CHAPTERS):
        if ch_id == '01':  # 跳过Ch01，已手动创建
            print(f'⊙ ch{ch_id} 已存在，跳过')
            continue
        create_chapter(idx, ch_id, title_cn, title_en)
    
    print(f'\n完成！共创建 {len(CHAPTERS)-1} 个章节页面')
    print(f'目录: {BASE_DIR}')
