#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Extract sections from Book5 markdown files to create detailed structure
"""

import os
import pathlib
import re

BOOK5_MD_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5_md")

# Chapter titles
chapters = {
    "00": "正文前",
    "01": "本书概率统计全景",
    "02": "统计描述",
    "03": "古典概型",
    "04": "离散随机变量",
    "05": "离散分布",
    "06": "连续随机变量",
    "07": "连续分布",
    "08": "条件概率",
    "09": "一元高斯分布",
    "10": "二元高斯分布",
    "11": "多元高斯分布",
    "12": "条件高斯分布",
    "13": "协方差矩阵",
    "14": "再谈随机变量",
    "15": "蒙特卡洛模拟",
    "16": "频率派统计推断",
    "17": "概率密度估计",
    "18": "贝叶斯分类",
    "19": "深入贝叶斯分类",
    "20": "贝叶斯推断入门",
    "21": "深入贝叶斯推断",
    "22": "马尔科夫链蒙特卡罗模拟",
    "23": "马氏距离",
    "24": "线性回归",
    "25": "主成分分析",
}

output = """# Book5 - 统计至简 章节小节结构

## 鸢尾花书系列 - 从加减乘除到机器学习

> 本文档记录每个章节的小节标题，便于内容导航和组件规划

---

"""

for ch_num, ch_title in chapters.items():
    ch_dir = BOOK5_MD_DIR / f"ch{ch_num}"
    md_files = list(ch_dir.glob("*.md"))
    
    output += f"## 第{ch_num}章 {ch_title}\n\n"
    
    if not md_files:
        output += "*未找到 Markdown 文件*\n\n"
        continue
    
    md_file = md_files[0]
    
    try:
        with open(md_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Extract headers (## and ### level)
        headers = re.findall(r'^(#{1,3})\s+(.+?)$', content, re.MULTILINE)
        
        sections = []
        current_section = None
        
        for level, title in headers:
            # Clean title
            title = title.strip()
            # Skip if it's just a number or too short
            if len(title) < 2 or title.isdigit():
                continue
            # Skip image references
            if title.startswith('!') or 'images/' in title:
                continue
            
            if len(level) == 1:  # # heading (chapter title)
                continue
            elif len(level) == 2:  # ## heading (section)
                sections.append({
                    'title': title,
                    'subsections': []
                })
                current_section = sections[-1]
            elif len(level) == 3 and current_section:  # ### heading (subsection)
                current_section['subsections'].append(title)
        
        if sections:
            for i, sec in enumerate(sections, 1):
                output += f"### {i}. {sec['title']}\n"
                if sec['subsections']:
                    for sub in sec['subsections'][:5]:  # Limit subsections shown
                        output += f"   - {sub}\n"
                    if len(sec['subsections']) > 5:
                        output += f"   - *...等 {len(sec['subsections']) - 5} 个小节*\n"
                output += "\n"
        else:
            output += "*未提取到章节结构*\n\n"
            
    except Exception as e:
        output += f"*读取错误: {e}*\n\n"
    
    output += "---\n\n"

# Write output
output_path = BOOK5_MD_DIR / "BOOK5_SECTIONS.md"
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(output)

print(f"✓ 章节结构文件已创建: {output_path}")
