#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Improved Book5 PDF to Markdown converter with better math formula support
Uses marker-pdf for better LaTeX formula extraction
"""

import os
import sys
import pathlib
import re
import subprocess

# Paths
BOOK5_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5")
OUTPUT_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5_md_improved")

# Create output directory
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def check_marker_installed():
    """Check if marker-pdf is installed"""
    try:
        result = subprocess.run(['marker_single', '--help'], 
                              capture_output=True, 
                              text=True)
        return True
    except FileNotFoundError:
        return False

def install_marker():
    """Install marker-pdf"""
    print("Installing marker-pdf...")
    subprocess.run([sys.executable, '-m', 'pip', 'install', 'marker-pdf'])
    print("✓ marker-pdf installed")

def convert_with_marker(pdf_path, output_dir):
    """
    Convert PDF using marker-pdf (better for math formulas)
    """
    try:
        cmd = [
            'marker_single',
            str(pdf_path),
            str(output_dir),
            '--batch_multiplier', '2',
            '--max_pages', '1000',
            '--langs', 'Chinese,English'
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
        
        if result.returncode == 0:
            return True, "Success"
        else:
            return False, result.stderr
    except subprocess.TimeoutExpired:
        return False, "Timeout"
    except Exception as e:
        return False, str(e)

def convert_with_pymupdf(pdf_path, output_dir, images_dir):
    """
    Fallback: Convert using pymupdf4llm
    """
    try:
        import pymupdf4llm
        
        md_text = pymupdf4llm.to_markdown(
            str(pdf_path),
            write_images=True,
            image_path=str(images_dir),
            image_format="png",
            dpi=150,
            page_chunks=True  # Better for large docs
        )
        
        return md_text, None
    except Exception as e:
        return None, str(e)

def clean_markdown_formulas(md_text):
    """
    Post-process markdown to fix common formula issues
    """
    # Fix malformed underscores in math
    md_text = re.sub(r'_\*\*([^*]+?)\*\*_', r'$\1$', md_text)
    
    # Fix scattered formula parts (lines starting with ######)
    lines = md_text.split('\n')
    cleaned_lines = []
    formula_buffer = []
    
    for line in lines:
        if line.strip().startswith('######'):
            # Potential formula line
            formula_buffer.append(line.replace('######', '').strip())
        else:
            if formula_buffer:
                # End of formula block
                formula_text = ' '.join(formula_buffer)
                if len(formula_text) > 10:  # Only if substantial
                    cleaned_lines.append(f'$$\n{formula_text}\n$$')
                formula_buffer = []
            cleaned_lines.append(line)
    
    return '\n'.join(cleaned_lines)

# Main conversion
print("=" * 60)
print("Book5 PDF Improved Converter")
print("=" * 60)

# Check if marker is available
has_marker = check_marker_installed()

if not has_marker:
    print("\n⚠️  marker-pdf not found. Would you like to install it?")
    print("   marker-pdf provides much better math formula extraction")
    response = input("   Install marker-pdf? (y/n): ").lower()
    if response == 'y':
        install_marker()
        has_marker = True
    else:
        print("   Continuing with pymupdf4llm (formulas may not be perfect)...")

# Get all PDF files
pdf_files = sorted(BOOK5_DIR.glob("Book5_Ch*.pdf"))
print(f"\n📚 Found {len(pdf_files)} PDF files to convert\n")

chapters = []
success_count = 0
failed_count = 0

for i, pdf_path in enumerate(pdf_files, 1):
    print(f"[{i}/{len(pdf_files)}] Processing: {pdf_path.name}")
    
    # Extract chapter info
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
    
    # Create output directories
    ch_output_dir = OUTPUT_DIR / f"ch{ch_num}"
    ch_output_dir.mkdir(parents=True, exist_ok=True)
    images_dir = ch_output_dir / "images"
    images_dir.mkdir(parents=True, exist_ok=True)
    
    md_content = None
    conversion_method = None
    
    # Try marker first if available
    if has_marker:
        print(f"  → Trying marker-pdf...")
        success, message = convert_with_marker(pdf_path, ch_output_dir)
        if success:
            # Find generated markdown
            marker_md = ch_output_dir / f"{pdf_path.stem}.md"
            if marker_md.exists():
                with open(marker_md, 'r', encoding='utf-8') as f:
                    md_content = f.read()
                conversion_method = "marker-pdf"
                print(f"  ✓ Converted with marker-pdf")
            else:
                print(f"  ⚠️  marker-pdf ran but no MD found")
        else:
            print(f"  ✗ marker-pdf failed: {message}")
    
    # Fallback to pymupdf if marker failed or not available
    if md_content is None:
        print(f"  → Trying pymupdf4llm...")
        md_content, error = convert_with_pymupdf(pdf_path, ch_output_dir, images_dir)
        if md_content:
            conversion_method = "pymupdf4llm"
            print(f"  ✓ Converted with pymupdf4llm")
            
            # Clean up formulas
            md_content = clean_markdown_formulas(md_content)
        else:
            print(f"  ✗ pymupdf4llm failed: {error}")
            failed_count += 1
            continue
    
    # Write cleaned markdown
    md_path = ch_output_dir / f"ch{ch_num}_{ch_title}.md"
    try:
        with open(md_path, 'w', encoding='utf-8') as f:
            f.write(md_content)
        
        # Add metadata header
        metadata = f"""---
chapter: {ch_num}
title: {ch_title}
conversion_method: {conversion_method}
source: {pdf_path.name}
---

"""
        final_content = metadata + md_content
        with open(md_path, 'w', encoding='utf-8') as f:
            f.write(final_content)
        
        print(f"  ✓ Saved to: {md_path.name}")
        
        # Count images
        img_count = len(list(images_dir.glob("*.png")))
        if img_count > 0:
            print(f"  ✓ Extracted {img_count} images")
        
        success_count += 1
        
    except Exception as e:
        print(f"  ✗ Error saving: {e}")
        failed_count += 1

# Summary
print("\n" + "=" * 60)
print("CONVERSION SUMMARY")
print("=" * 60)
print(f"✓ Successfully converted: {success_count}/{len(pdf_files)}")
print(f"✗ Failed: {failed_count}/{len(pdf_files)}")

# Create structure file
print("\nCreating chapter structure file...")

structure_content = f"""# Book5 - 统计至简 (Improved Extraction)

## 鸢尾花书系列 - 从加减乘除到机器学习

**转换方法**: marker-pdf (优先) + pymupdf4llm (备用)
**转换时间**: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S') if 'pd' in dir() else 'N/A'}

---

## 章节目录

"""

for ch in chapters:
    structure_content += f"### 第{ch['num']}章 {ch['title']}\n\n"
    structure_content += f"- 源文件: `{ch['filename']}`\n"
    structure_content += f"- Markdown: `ch{ch['num']}/ch{ch['num']}_{ch['title']}.md`\n\n"

structure_path = OUTPUT_DIR / "BOOK5_STRUCTURE.md"
with open(structure_path, 'w', encoding='utf-8') as f:
    f.write(structure_content)

print(f"✓ Structure file: {structure_path}")
print("\n🎉 Done!")
