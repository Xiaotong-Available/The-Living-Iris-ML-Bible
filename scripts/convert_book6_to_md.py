"""
Book6 PDF转Markdown脚本
使用方法：
1. 安装依赖：pip install PyPDF2 pdf2image pillow
2. 运行：python convert_book6_to_md.py
"""

import os
import PyPDF2
from pathlib import Path
import re

def extract_pdf_text(pdf_path):
    """提取PDF文本内容"""
    try:
        with open(pdf_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            text = ""
            for page_num, page in enumerate(pdf_reader.pages):
                text += f"\n\n--- Page {page_num + 1} ---\n\n"
                text += page.extract_text()
            return text
    except Exception as e:
        print(f"Error processing {pdf_path}: {e}")
        return None

def clean_chapter_name(filename):
    """清理章节文件名，提取章节号和标题"""
    # 例如：Book6_Ch01_万物皆数__数据有道__鸢尾花书__从加减乘除到机器学习.pdf
    match = re.search(r'Book6_Ch(\d+)_(.+?)__', filename)
    if match:
        ch_num = match.group(1)
        ch_title = match.group(2)
        return ch_num, ch_title
    return None, None

def convert_book6_to_markdown():
    """主函数：转换Book6所有章节为Markdown"""
    book6_dir = Path(r"d:\visualize-ml-book4\books\Book6")
    output_dir = Path(r"d:\visualize-ml-book4\books\Book6_Markdown")
    output_dir.mkdir(exist_ok=True)
    
    # 获取所有PDF文件
    pdf_files = sorted(book6_dir.glob("Book6_Ch*.pdf"))
    
    print(f"找到 {len(pdf_files)} 个章节PDF文件")
    
    # 创建主索引文件
    index_content = "# Book6: 数据有道\n\n"
    index_content += "《鸢尾花书：从加减乘除到机器学习》\n\n"
    index_content += "## 目录\n\n"
    
    for pdf_file in pdf_files:
        ch_num, ch_title = clean_chapter_name(pdf_file.name)
        
        if ch_num is None:
            continue
            
        print(f"\n处理章节 {ch_num}: {ch_title}")
        
        # 提取文本
        text = extract_pdf_text(pdf_file)
        
        if text:
            # 创建Markdown文件
            md_filename = f"Ch{ch_num}_{ch_title}.md"
            md_path = output_dir / md_filename
            
            with open(md_path, 'w', encoding='utf-8') as f:
                f.write(f"# Chapter {ch_num}: {ch_title}\n\n")
                f.write(text)
            
            print(f"  ✓ 已生成: {md_filename}")
            
            # 添加到索引
            index_content += f"{ch_num}. [{ch_title}](./{md_filename})\n"
    
    # 保存索引文件
    index_path = output_dir / "README.md"
    with open(index_path, 'w', encoding='utf-8') as f:
        f.write(index_content)
    
    print(f"\n✓ 转换完成！输出目录：{output_dir}")
    print(f"✓ 索引文件：{index_path}")

if __name__ == "__main__":
    print("=" * 60)
    print("Book6 PDF → Markdown 转换工具")
    print("=" * 60)
    convert_book6_to_markdown()
