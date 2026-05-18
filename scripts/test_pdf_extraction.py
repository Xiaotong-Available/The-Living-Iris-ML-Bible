#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Test and validate PDF extraction quality for Book5
"""

import pathlib
import re
from collections import defaultdict

def analyze_markdown_quality(md_path):
    """
    Analyze markdown file quality and identify formula issues
    """
    with open(md_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    stats = {
        'file': md_path.name,
        'total_lines': len(content.split('\n')),
        'total_chars': len(content),
    }
    
    # Count formulas
    stats['inline_formulas'] = len(re.findall(r'\$[^$\n]+\$', content))
    stats['block_formulas'] = len(re.findall(r'\$\$[\s\S]+?\$\$', content))
    
    # Detect problematic patterns
    # Pattern 1: Malformed underscores and bold in math
    stats['malformed_math'] = len(re.findall(r'_\*\*.*?\*\*_', content))
    
    # Pattern 2: Lines starting with ###### (fragmented formulas)
    stats['fragmented_lines'] = len(re.findall(r'^######', content, re.MULTILINE))
    
    # Pattern 3: Excessive underscores (likely broken math)
    lines = content.split('\n')
    underscore_heavy_lines = [l for l in lines if l.count('_') > 5 and not l.strip().startswith('_')]
    stats['underscore_heavy'] = len(underscore_heavy_lines)
    
    # Pattern 4: Images
    stats['images'] = len(re.findall(r'!\[.*?\]\(.*?\)', content))
    
    # Pattern 5: Headers
    stats['headers'] = len(re.findall(r'^#{1,6}\s+', content, re.MULTILINE))
    
    # Calculate quality score (0-100)
    issues = stats['malformed_math'] + stats['fragmented_lines'] + (stats['underscore_heavy'] / 2)
    formula_coverage = stats['inline_formulas'] + stats['block_formulas']
    
    if formula_coverage > 0:
        quality_score = max(0, 100 - (issues / formula_coverage * 50))
    else:
        quality_score = 50  # No formulas detected
    
    stats['quality_score'] = round(quality_score, 1)
    
    return stats

def compare_extractions(old_dir, new_dir):
    """
    Compare old vs new extraction quality
    """
    old_path = pathlib.Path(old_dir)
    new_path = pathlib.Path(new_dir)
    
    results = []
    
    # Get all markdown files
    old_files = {f.stem: f for f in old_path.rglob('*.md') if 'ch' in f.stem}
    new_files = {f.stem: f for f in new_path.rglob('*.md') if 'ch' in f.stem}
    
    common_files = set(old_files.keys()) & set(new_files.keys())
    
    print("=" * 80)
    print("PDF EXTRACTION QUALITY COMPARISON")
    print("=" * 80)
    print(f"\nOld directory: {old_dir}")
    print(f"New directory: {new_dir}")
    print(f"\nFound {len(common_files)} common files to compare\n")
    
    for file_stem in sorted(common_files):
        old_file = old_files[file_stem]
        new_file = new_files[file_stem]
        
        old_stats = analyze_markdown_quality(old_file)
        new_stats = analyze_markdown_quality(new_file)
        
        results.append({
            'file': file_stem,
            'old': old_stats,
            'new': new_stats,
            'improvement': new_stats['quality_score'] - old_stats['quality_score']
        })
    
    return results

def print_comparison_report(results):
    """
    Print detailed comparison report
    """
    print("\n" + "=" * 80)
    print("DETAILED COMPARISON REPORT")
    print("=" * 80)
    
    for r in results:
        print(f"\n📄 {r['file']}")
        print("-" * 80)
        
        old = r['old']
        new = r['new']
        
        print(f"  Quality Score:  {old['quality_score']:>6.1f} → {new['quality_score']:>6.1f}  "
              f"{'✓' if r['improvement'] > 0 else '✗' if r['improvement'] < 0 else '='} "
              f"({r['improvement']:+.1f})")
        
        print(f"  Formulas:")
        print(f"    Inline:       {old['inline_formulas']:>6} → {new['inline_formulas']:>6}  "
              f"({new['inline_formulas'] - old['inline_formulas']:+d})")
        print(f"    Block:        {old['block_formulas']:>6} → {new['block_formulas']:>6}  "
              f"({new['block_formulas'] - old['block_formulas']:+d})")
        
        print(f"  Issues:")
        print(f"    Malformed:    {old['malformed_math']:>6} → {new['malformed_math']:>6}  "
              f"({new['malformed_math'] - old['malformed_math']:+d})")
        print(f"    Fragmented:   {old['fragmented_lines']:>6} → {new['fragmented_lines']:>6}  "
              f"({new['fragmented_lines'] - old['fragmented_lines']:+d})")
        print(f"    Heavy ___:    {old['underscore_heavy']:>6} → {new['underscore_heavy']:>6}  "
              f"({new['underscore_heavy'] - old['underscore_heavy']:+d})")
    
    # Summary statistics
    print("\n" + "=" * 80)
    print("SUMMARY")
    print("=" * 80)
    
    total_files = len(results)
    improved = sum(1 for r in results if r['improvement'] > 5)
    degraded = sum(1 for r in results if r['improvement'] < -5)
    similar = total_files - improved - degraded
    
    avg_improvement = sum(r['improvement'] for r in results) / total_files if total_files > 0 else 0
    
    print(f"\nTotal files analyzed: {total_files}")
    print(f"  ✓ Improved:  {improved:>3}  ({improved/total_files*100:.1f}%)")
    print(f"  = Similar:   {similar:>3}  ({similar/total_files*100:.1f}%)")
    print(f"  ✗ Degraded:  {degraded:>3}  ({degraded/total_files*100:.1f}%)")
    print(f"\nAverage quality improvement: {avg_improvement:+.1f} points")
    
    old_avg = sum(r['old']['quality_score'] for r in results) / total_files
    new_avg = sum(r['new']['quality_score'] for r in results) / total_files
    print(f"Average quality score: {old_avg:.1f} → {new_avg:.1f}")

def test_single_chapter(chapter_num='01'):
    """
    Test extraction quality for a single chapter
    """
    old_dir = pathlib.Path(f"d:/visualize-ml-book4/books/Book5_md/ch{chapter_num}")
    new_dir = pathlib.Path(f"d:/visualize-ml-book4/books/Book5_md_improved/ch{chapter_num}")
    
    print(f"\n🧪 Testing Chapter {chapter_num}")
    print("=" * 80)
    
    if not old_dir.exists():
        print(f"❌ Old directory not found: {old_dir}")
        return None
    
    if not new_dir.exists():
        print(f"❌ New directory not found: {new_dir}")
        print(f"   Please run convert_book5_pdf_improved.py first")
        return None
    
    old_files = list(old_dir.glob('*.md'))
    new_files = list(new_dir.glob('*.md'))
    
    if not old_files:
        print(f"❌ No markdown files in old directory")
        return None
    
    if not new_files:
        print(f"❌ No markdown files in new directory")
        return None
    
    old_file = old_files[0]
    new_file = new_files[0]
    
    print(f"\nOld file: {old_file.name}")
    old_stats = analyze_markdown_quality(old_file)
    
    print(f"New file: {new_file.name}")
    new_stats = analyze_markdown_quality(new_file)
    
    print("\n" + "-" * 80)
    print("METRICS COMPARISON")
    print("-" * 80)
    
    metrics = [
        ('Quality Score', 'quality_score', '%'),
        ('Inline Formulas', 'inline_formulas', ''),
        ('Block Formulas', 'block_formulas', ''),
        ('Malformed Math', 'malformed_math', ''),
        ('Fragmented Lines', 'fragmented_lines', ''),
        ('Heavy Underscores', 'underscore_heavy', ''),
        ('Images', 'images', ''),
        ('Headers', 'headers', ''),
    ]
    
    for label, key, unit in metrics:
        old_val = old_stats[key]
        new_val = new_stats[key]
        diff = new_val - old_val
        
        if key == 'quality_score':
            print(f"{label:.<25} {old_val:>6.1f}{unit} → {new_val:>6.1f}{unit}  ({diff:+.1f})")
        else:
            print(f"{label:.<25} {old_val:>6}{unit} → {new_val:>6}{unit}  ({diff:+d})")
    
    # Sample problematic lines
    print("\n" + "-" * 80)
    print("SAMPLE PROBLEMATIC LINES (OLD)")
    print("-" * 80)
    
    with open(old_file, 'r', encoding='utf-8') as f:
        old_content = f.read()
    
    problematic_lines = []
    for i, line in enumerate(old_content.split('\n')[:500], 1):  # First 500 lines
        if re.search(r'_\*\*.*?\*\*_', line) or line.strip().startswith('######'):
            problematic_lines.append((i, line[:100]))
    
    for line_num, line in problematic_lines[:5]:
        print(f"{line_num:>4}: {line}")
    
    if len(problematic_lines) > 5:
        print(f"     ... and {len(problematic_lines) - 5} more problematic lines")
    
    return old_stats, new_stats

# Main execution
if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        chapter = sys.argv[1]
        test_single_chapter(chapter)
    else:
        # Full comparison
        OLD_DIR = "d:/visualize-ml-book4/books/Book5_md"
        NEW_DIR = "d:/visualize-ml-book4/books/Book5_md_improved"
        
        new_path = pathlib.Path(NEW_DIR)
        if not new_path.exists():
            print("\n⚠️  Improved extraction directory not found!")
            print(f"   Expected: {NEW_DIR}")
            print("\n   Please run the conversion script first:")
            print("   python convert_book5_pdf_improved.py")
            sys.exit(1)
        
        results = compare_extractions(OLD_DIR, NEW_DIR)
        print_comparison_report(results)
