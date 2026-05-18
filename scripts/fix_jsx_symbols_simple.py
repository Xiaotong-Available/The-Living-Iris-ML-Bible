#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Simple fix for JSX comparison symbols in book5 viz components
"""

import pathlib
import re

VIZ_DIR = pathlib.Path("d:/visualize-ml-book4/app/components/books/book5/viz")

def fix_file(file_path):
    """Fix < and > in JSX text content"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # List of specific patterns to fix
    # Format: (pattern_to_find, replacement)
    fixes = [
        # Probability notations
        (r'P\(B\) > 0', r'P(B) &gt; 0'),
        (r'P\(A\) > 0', r'P(A) &gt; 0'),
        (r'P\(X\) > 0', r'P(X) &gt; 0'),
        (r'P\(Y\) > 0', r'P(Y) &gt; 0'),
        (r'P\(A\) < 1', r'P(A) &lt; 1'),
        (r'P\(B\) < 1', r'P(B) &lt; 1'),
        
        # Greek letters with comparisons (common in stats)
        (r'ρ > 0', r'ρ &gt; 0'),
        (r'ρ < 0', r'ρ &lt; 0'),
        (r'ρ > 1', r'ρ &gt; 1'),
        (r'ρ < 1', r'ρ &lt; 1'),
        (r'σ > 0', r'σ &gt; 0'),
        (r'σ < 0', r'σ &lt; 0'),
        (r'λ > 0', r'λ &gt; 0'),
        (r'λ < 0', r'λ &lt; 0'),
        (r'μ > 0', r'μ &gt; 0'),
        (r'μ < 0', r'μ &lt; 0'),
        (r'α > 0', r'α &gt; 0'),
        (r'α < 1', r'α &lt; 1'),
        (r'β > 0', r'β &gt; 0'),
        (r'β < 1', r'β &lt; 1'),
        
        # Variables with comparisons
        (r'n > 0', r'n &gt; 0'),
        (r'n < ', r'n &lt; '),
        (r'p > 0', r'p &gt; 0'),
        (r'p < 1', r'p &lt; 1'),
        (r'x > 0', r'x &gt; 0'),
        (r'x < 0', r'x &lt; 0'),
        (r'y > 0', r'y &gt; 0'),
        (r'y < 0', r'y &lt; 0'),
        (r't > 0', r't &gt; 0'),
        (r'k > 0', r'k &gt; 0'),
        (r'd > 0', r'd &gt; 0'),
        (r'a > 0', r'a &gt; 0'),
        (r'b > 0', r'b &gt; 0'),
        (r'a < b', r'a &lt; b'),
        
        # Chinese context
        (r'当 ρ > 0', r'当 ρ &gt; 0'),
        (r'当 ρ < 0', r'当 ρ &lt; 0'),
        (r'当 n > 0', r'当 n &gt; 0'),
        (r'当 p > 0', r'当 p &gt; 0'),
        (r'若 ρ > 0', r'若 ρ &gt; 0'),
        (r'若 ρ < 0', r'若 ρ &lt; 0'),
        (r'当σ > 0', r'当σ &gt; 0'),
        (r'若σ > 0', r'若σ &gt; 0'),
        
        # Special patterns
        (r'\|ρ\| > ', r'|ρ| &gt; '),
        (r'\|ρ\| < ', r'|ρ| &lt; '),
        (r'df > 0', r'df &gt; 0'),
        (r'dof > 0', r'dof &gt; 0'),
    ]
    
    # Apply all fixes
    for pattern, replacement in fixes:
        content = content.replace(pattern, replacement)
    
    return content, content != original

def main():
    tsx_files = list(VIZ_DIR.glob("*.tsx"))
    
    print(f"🔧 Fixing JSX symbols in {len(tsx_files)} files...")
    print("=" * 60)
    
    fixed_count = 0
    
    for file_path in sorted(tsx_files):
        try:
            new_content, changed = fix_file(file_path)
            
            if changed:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"✅ {file_path.name}")
                fixed_count += 1
        except Exception as e:
            print(f"❌ {file_path.name}: {e}")
    
    print("\n" + "=" * 60)
    print(f"✅ Fixed: {fixed_count} files")
    print(f"⏭️  Skipped: {len(tsx_files) - fixed_count} files")

if __name__ == "__main__":
    main()
