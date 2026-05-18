#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Convert Book5 PDFs to Markdown with images using pymupdf4llm
"""

import os
import pymupdf4llm
import pathlib
import re

# Paths
BOOK5_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5")
OUTPUT_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5_md")

# Create output directory
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Get all PDF files
pdf_files = sorted(BOOK5_DIR.glob("Book5_Ch*.pdf"))

print(f"Found {len(pdf_files)} PDF files to convert")

# Chapter info for structure file
chapters = []

for pdf_path in pdf_files:
    print(f"\nProcessing: {pdf_path.name}")
    
    # Extract chapter number and title from filename
    # Example: Book5_Ch02_统计描述__统计至简__鸢尾花书__从加减乘除到机器学习.pdf
    match = re.match(r'Book5_Ch(\d+)_(.+?)__统计至简', pdf_path.stem)
    if match:
        ch_num = match.group(1)
        ch_title = match.group(2)
    else:
        ch_num = pdf_path.stem.split('_')[1].replace('Ch', '')
        ch_title = pdf_path.stem.split('_')[2] if len(pdf_path.stem.split('_')) > 2 else "Unknown"
    
    chapters.append({
        'num': ch_num,
        'title': ch_title,
        'filename': pdf_path.name
    })
    
    # Create chapter output directory
    ch_output_dir = OUTPUT_DIR / f"ch{ch_num}"
    ch_output_dir.mkdir(parents=True, exist_ok=True)
    images_dir = ch_output_dir / "images"
    images_dir.mkdir(parents=True, exist_ok=True)
    
    try:
        # Convert PDF to markdown with images
        md_text = pymupdf4llm.to_markdown(
            str(pdf_path),
            write_images=True,
            image_path=str(images_dir),
            image_format="png",
            dpi=150
        )
        
        # Write markdown file
        md_path = ch_output_dir / f"ch{ch_num}_{ch_title}.md"
        with open(md_path, 'w', encoding='utf-8') as f:
            f.write(md_text)
        
        print(f"  ✓ Converted to: {md_path.name}")
        
        # Count images
        img_count = len(list(images_dir.glob("*.png")))
        print(f"  ✓ Extracted {img_count} images")
        
    except Exception as e:
        print(f"  ✗ Error: {e}")

# Create chapter structure file
print("\n" + "="*50)
print("Creating chapter structure file...")

structure_content = """# Book5 - 统计至简 (Statistics Simplified)

## 鸢尾花书系列 - 从加减乘除到机器学习

---

## 章节目录

"""

for ch in chapters:
    structure_content += f"### 第{ch['num']}章 {ch['title']}\n\n"
    structure_content += f"- 源文件: `{ch['filename']}`\n"
    structure_content += f"- Markdown: `ch{ch['num']}/ch{ch['num']}_{ch['title']}.md`\n\n"

# Write structure file
structure_path = OUTPUT_DIR / "BOOK5_STRUCTURE.md"
with open(structure_path, 'w', encoding='utf-8') as f:
    f.write(structure_content)

print(f"✓ Structure file created: {structure_path}")
print("\nDone!")
