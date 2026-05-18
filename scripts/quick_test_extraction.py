#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Quick test: Extract a single chapter with different methods
"""

import pathlib
import time
import subprocess
import sys

BOOK5_DIR = pathlib.Path("d:/visualize-ml-book4/books/Book5")
TEST_OUTPUT = pathlib.Path("d:/visualize-ml-book4/books/Book5_test")

def test_marker_single_chapter():
    """Test marker-pdf on chapter 01"""
    print("\n" + "="*60)
    print("TEST 1: marker-pdf")
    print("="*60)
    
    pdf_file = BOOK5_DIR / "Book5_Ch01_本书概率统计全景__统计至简__鸢尾花书__从加减乘除到机器学习.pdf"
    
    if not pdf_file.exists():
        print(f"❌ PDF not found: {pdf_file}")
        return None
    
    output_dir = TEST_OUTPUT / "marker_test"
    output_dir.mkdir(parents=True, exist_ok=True)
    
    print(f"PDF: {pdf_file.name}")
    print(f"Output: {output_dir}")
    
    try:
        print("\n⏳ Converting with marker-pdf...")
        start = time.time()
        
        result = subprocess.run([
            'marker_single',
            str(pdf_file),
            str(output_dir),
            '--batch_multiplier', '2',
            '--langs', 'Chinese,English'
        ], capture_output=True, text=True, timeout=300)
        
        elapsed = time.time() - start
        
        if result.returncode == 0:
            md_files = list(output_dir.glob('*.md'))
            if md_files:
                md_file = md_files[0]
                file_size = md_file.stat().st_size / 1024
                
                with open(md_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Quick analysis
                import re
                inline = len(re.findall(r'\$[^$\n]+\$', content))
                block = len(re.findall(r'\$\$[\s\S]+?\$\$', content))
                
                print(f"✅ Success!")
                print(f"   Time: {elapsed:.1f}s")
                print(f"   Output: {md_file.name} ({file_size:.1f} KB)")
                print(f"   Inline formulas: {inline}")
                print(f"   Block formulas: {block}")
                
                return md_file
            else:
                print(f"❌ No markdown file generated")
                return None
        else:
            print(f"❌ Failed: {result.stderr}")
            return None
            
    except subprocess.TimeoutExpired:
        print("❌ Timeout (>300s)")
        return None
    except FileNotFoundError:
        print("❌ marker-pdf not installed")
        print("   Install with: pip install marker-pdf")
        return None
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def test_pymupdf_single_chapter():
    """Test pymupdf4llm on chapter 01"""
    print("\n" + "="*60)
    print("TEST 2: pymupdf4llm")
    print("="*60)
    
    try:
        import pymupdf4llm
    except ImportError:
        print("❌ pymupdf4llm not installed")
        print("   Install with: pip install pymupdf4llm")
        return None
    
    pdf_file = BOOK5_DIR / "Book5_Ch01_本书概率统计全景__统计至简__鸢尾花书__从加减乘除到机器学习.pdf"
    
    if not pdf_file.exists():
        print(f"❌ PDF not found: {pdf_file}")
        return None
    
    output_dir = TEST_OUTPUT / "pymupdf_test"
    output_dir.mkdir(parents=True, exist_ok=True)
    images_dir = output_dir / "images"
    images_dir.mkdir(parents=True, exist_ok=True)
    
    print(f"PDF: {pdf_file.name}")
    print(f"Output: {output_dir}")
    
    try:
        print("\n⏳ Converting with pymupdf4llm...")
        start = time.time()
        
        md_text = pymupdf4llm.to_markdown(
            str(pdf_file),
            write_images=True,
            image_path=str(images_dir),
            image_format="png",
            dpi=150
        )
        
        elapsed = time.time() - start
        
        md_file = output_dir / "ch01_pymupdf.md"
        with open(md_file, 'w', encoding='utf-8') as f:
            f.write(md_text)
        
        file_size = md_file.stat().st_size / 1024
        img_count = len(list(images_dir.glob('*.png')))
        
        # Quick analysis
        import re
        inline = len(re.findall(r'\$[^$\n]+\$', md_text))
        block = len(re.findall(r'\$\$[\s\S]+?\$\$', md_text))
        malformed = len(re.findall(r'_\*\*.*?\*\*_', md_text))
        
        print(f"✅ Success!")
        print(f"   Time: {elapsed:.1f}s")
        print(f"   Output: {md_file.name} ({file_size:.1f} KB)")
        print(f"   Images: {img_count}")
        print(f"   Inline formulas: {inline}")
        print(f"   Block formulas: {block}")
        print(f"   ⚠️  Malformed patterns: {malformed}")
        
        return md_file
        
    except Exception as e:
        print(f"❌ Error: {e}")
        return None

def compare_outputs(marker_file, pymupdf_file):
    """Compare the two outputs"""
    print("\n" + "="*60)
    print("COMPARISON")
    print("="*60)
    
    if not marker_file or not pymupdf_file:
        print("❌ Cannot compare - one or both conversions failed")
        return
    
    with open(marker_file, 'r', encoding='utf-8') as f:
        marker_content = f.read()
    
    with open(pymupdf_file, 'r', encoding='utf-8') as f:
        pymupdf_content = f.read()
    
    import re
    
    metrics = {
        'marker': {
            'size': len(marker_content),
            'lines': len(marker_content.split('\n')),
            'inline_math': len(re.findall(r'\$[^$\n]+\$', marker_content)),
            'block_math': len(re.findall(r'\$\$[\s\S]+?\$\$', marker_content)),
            'malformed': len(re.findall(r'_\*\*.*?\*\*_', marker_content)),
            'fragmented': len(re.findall(r'^######', marker_content, re.MULTILINE)),
        },
        'pymupdf': {
            'size': len(pymupdf_content),
            'lines': len(pymupdf_content.split('\n')),
            'inline_math': len(re.findall(r'\$[^$\n]+\$', pymupdf_content)),
            'block_math': len(re.findall(r'\$\$[\s\S]+?\$\$', pymupdf_content)),
            'malformed': len(re.findall(r'_\*\*.*?\*\*_', pymupdf_content)),
            'fragmented': len(re.findall(r'^######', pymupdf_content, re.MULTILINE)),
        }
    }
    
    print("\n{:<20} {:>15} {:>15} {:>10}".format("Metric", "marker-pdf", "pymupdf4llm", "Winner"))
    print("-" * 60)
    
    for key in ['size', 'lines', 'inline_math', 'block_math', 'malformed', 'fragmented']:
        m_val = metrics['marker'][key]
        p_val = metrics['pymupdf'][key]
        
        # For negative metrics (malformed, fragmented), lower is better
        if key in ['malformed', 'fragmented']:
            winner = "✓ marker" if m_val < p_val else "✓ pymupdf" if p_val < m_val else "="
        else:
            winner = "✓ marker" if m_val > p_val else "✓ pymupdf" if p_val > m_val else "="
        
        print(f"{key:<20} {m_val:>15,} {p_val:>15,} {winner:>10}")
    
    # Overall recommendation
    print("\n" + "-" * 60)
    marker_score = (
        metrics['marker']['inline_math'] + 
        metrics['marker']['block_math'] * 2 -
        metrics['marker']['malformed'] * 3 -
        metrics['marker']['fragmented']
    )
    
    pymupdf_score = (
        metrics['pymupdf']['inline_math'] + 
        metrics['pymupdf']['block_math'] * 2 -
        metrics['pymupdf']['malformed'] * 3 -
        metrics['pymupdf']['fragmented']
    )
    
    print(f"\nQuality Score:")
    print(f"  marker-pdf:   {marker_score:>6}")
    print(f"  pymupdf4llm:  {pymupdf_score:>6}")
    
    if marker_score > pymupdf_score * 1.2:
        print(f"\n✅ RECOMMENDATION: Use marker-pdf (significantly better)")
    elif marker_score > pymupdf_score:
        print(f"\n✅ RECOMMENDATION: Use marker-pdf (better)")
    elif pymupdf_score > marker_score * 1.2:
        print(f"\n⚠️  RECOMMENDATION: Use pymupdf4llm (marker failed?)")
    else:
        print(f"\n= RECOMMENDATION: Both methods are similar")

if __name__ == "__main__":
    print("\n🧪 Quick PDF Extraction Test")
    print("Testing Chapter 01 with both methods...\n")
    
    # Test both methods
    marker_file = test_marker_single_chapter()
    pymupdf_file = test_pymupdf_single_chapter()
    
    # Compare
    compare_outputs(marker_file, pymupdf_file)
    
    print("\n" + "="*60)
    print("Test complete!")
    print("="*60)
    print(f"\nTest outputs saved to: {TEST_OUTPUT}")
    print("\nNext steps:")
    print("1. Review the outputs manually")
    print("2. If satisfied, run: python convert_book5_pdf_improved.py")
    print("3. Then run: python test_pdf_extraction.py")
