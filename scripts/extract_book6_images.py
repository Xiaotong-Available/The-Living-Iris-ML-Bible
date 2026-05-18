"""
Book6 图片提取脚本
从PDF中提取所有图片并保存

使用方法：
1. 安装依赖：pip install PyPDF2 pdf2image pillow pymupdf
2. 运行：python extract_book6_images.py

注意：pdf2image需要安装poppler
- Windows: 下载poppler-windows并添加到PATH
- macOS: brew install poppler
- Linux: sudo apt-get install poppler-utils
"""

import os
import fitz  # PyMuPDF
from pathlib import Path
import re

def clean_chapter_name(filename):
    """清理章节文件名"""
    match = re.search(r'Book6_Ch(\d+)_(.+?)__', filename)
    if match:
        ch_num = match.group(1).zfill(2)  # 补零，如01, 02
        ch_title = match.group(2)
        return ch_num, ch_title
    return None, None

def extract_images_from_pdf(pdf_path, output_dir, chapter_num):
    """从PDF中提取所有图片"""
    try:
        pdf_document = fitz.open(pdf_path)
        image_count = 0
        
        for page_num in range(len(pdf_document)):
            page = pdf_document[page_num]
            images = page.get_images(full=True)
            
            for img_index, img in enumerate(images):
                xref = img[0]
                base_image = pdf_document.extract_image(xref)
                image_bytes = base_image["image"]
                image_ext = base_image["ext"]
                
                # 生成图片文件名
                image_filename = f"Ch{chapter_num}_P{page_num + 1:03d}_IMG{img_index + 1:02d}.{image_ext}"
                image_path = output_dir / image_filename
                
                with open(image_path, "wb") as image_file:
                    image_file.write(image_bytes)
                
                image_count += 1
        
        pdf_document.close()
        return image_count
    
    except Exception as e:
        print(f"  ✗ 错误: {e}")
        return 0

def extract_all_images():
    """提取Book6所有章节的图片"""
    book6_dir = Path(r"d:\visualize-ml-book4\books\Book6")
    output_base = Path(r"d:\visualize-ml-book4\books\Book6_Images")
    output_base.mkdir(exist_ok=True)
    
    pdf_files = sorted(book6_dir.glob("Book6_Ch*.pdf"))
    
    print(f"找到 {len(pdf_files)} 个章节PDF文件\n")
    
    total_images = 0
    
    for pdf_file in pdf_files:
        ch_num, ch_title = clean_chapter_name(pdf_file.name)
        
        if ch_num is None:
            continue
        
        print(f"处理 Ch{ch_num}: {ch_title}")
        
        # 为每个章节创建子目录
        chapter_img_dir = output_base / f"Ch{ch_num}"
        chapter_img_dir.mkdir(exist_ok=True)
        
        # 提取图片
        count = extract_images_from_pdf(pdf_file, chapter_img_dir, ch_num)
        total_images += count
        
        print(f"  ✓ 提取了 {count} 张图片\n")
    
    print(f"{'='*60}")
    print(f"✓ 完成！共提取 {total_images} 张图片")
    print(f"✓ 输出目录：{output_base}")

if __name__ == "__main__":
    print("=" * 60)
    print("Book6 图片提取工具")
    print("=" * 60)
    print()
    extract_all_images()
