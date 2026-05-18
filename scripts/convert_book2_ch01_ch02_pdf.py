#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Book2 Ch01 and Ch02 PDF to Markdown converter
Extracts content from PDF files since no notebooks exist for these chapters
"""

import os
import pathlib
import re
import subprocess
import sys

# Paths
BOOK2_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book2_Beauty-of-Data-Visualization")
OUTPUT_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book2_Markdown")

# Create output directory
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

def check_marker_installed():
    """Check if marker-pdf is installed"""
    try:
        result = subprocess.run(['marker_single', '--help'], 
                              capture_output=True, 
                              text=True,
                              timeout=5)
        return True
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return False

def check_pymupdf_installed():
    """Check if pymupdf4llm is installed"""
    try:
        import pymupdf4llm
        return True
    except ImportError:
        return False

def install_pymupdf():
    """Install pymupdf4llm"""
    print("Installing pymupdf4llm...")
    subprocess.run([sys.executable, '-m', 'pip', 'install', 'pymupdf4llm'])
    print("✓ pymupdf4llm installed")

def convert_with_pymupdf(pdf_path, output_md_path, images_dir):
    """
    Convert using pymupdf4llm
    """
    try:
        import pymupdf4llm
        
        print(f"  Converting with pymupdf4llm...")
        
        # Create images directory
        images_dir.mkdir(parents=True, exist_ok=True)
        
        md_text = pymupdf4llm.to_markdown(
            str(pdf_path),
            write_images=True,
            image_path=str(images_dir),
            image_format="png",
            dpi=150,
            page_chunks=False
        )
        
        # Write markdown
        with open(output_md_path, 'w', encoding='utf-8') as f:
            f.write(md_text)
        
        return True, None
    except Exception as e:
        return False, str(e)

def process_chapter(pdf_path, chapter_num, chapter_title):
    """
    Process a single chapter PDF
    """
    print(f"\n{'='*60}")
    print(f"Processing: {pdf_path.name}")
    print(f"Chapter: {chapter_num} - {chapter_title}")
    print(f"{'='*60}")
    
    # Create chapter directory
    ch_dir = OUTPUT_DIR / f"Ch{chapter_num.zfill(2)}"
    ch_dir.mkdir(parents=True, exist_ok=True)
    
    # Output paths
    output_md = ch_dir / f"Bk_2_Ch{chapter_num.zfill(2)}_00.md"
    images_dir = ch_dir / "images"
    
    # Convert PDF
    success, error = convert_with_pymupdf(pdf_path, output_md, images_dir)
    
    if success:
        print(f"✓ Successfully converted to: {output_md}")
        print(f"✓ Images saved to: {images_dir}")
        return True
    else:
        print(f"✗ Conversion failed: {error}")
        return False

# Main
print("="*60)
print("Book2 Ch01 & Ch02 PDF to Markdown Converter")
print("="*60)

# Check dependencies
has_marker = check_marker_installed()
has_pymupdf = check_pymupdf_installed()

if not has_pymupdf:
    print("\n⚠️  pymupdf4llm not found. Installing...")
    install_pymupdf()
    has_pymupdf = True

if has_marker:
    print("✓ marker-pdf is available (can be used for better formula extraction)")
else:
    print("ℹ️  marker-pdf not available (using pymupdf4llm)")

# Find Ch01 and Ch02 PDFs
pdf_files = [
    ("01", "数学 + 艺术", BOOK2_DIR / "Book_2_Ch_01__数学 + 艺术__可视之美__鸢尾花书__从加减乘除到机器学习.pdf"),
    ("02", "说图", BOOK2_DIR / "Book_2_Ch_02__说图__可视之美__鸢尾花书__从加减乘除到机器学习.pdf")
]

success_count = 0
failed_count = 0

for ch_num, ch_title, pdf_path in pdf_files:
    if pdf_path.exists():
        if process_chapter(pdf_path, ch_num, ch_title):
            success_count += 1
        else:
            failed_count += 1
    else:
        print(f"\n✗ PDF not found: {pdf_path}")
        failed_count += 1

# Summary
print("\n" + "="*60)
print("CONVERSION SUMMARY")
print("="*60)
print(f"✓ Successful: {success_count}")
print(f"✗ Failed: {failed_count}")
print(f"\nOutput directory: {OUTPUT_DIR}")
print("="*60)
