#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Fix JSX comparison symbols in all book5 viz components
Replace < and > with &lt; and &gt; in JSX content
"""

import pathlib
import re

VIZ_DIR = pathlib.Path("d:/visualize-ml-book4/app/components/books/book5/viz")

def fix_jsx_symbols_in_file(file_path):
    """
    Fix < and > symbols in JSX content (inside <li>, <p>, etc.)
    """
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original_content = content
    changes = []
    
    # Pattern 1: Fix comparison operators in JSX text content
    # Match patterns like: <li>...text > 0...</li> or <p>...x < y...</p>
    def fix_in_tag(match):
        tag_start = match.group(1)
        text_content = match.group(2)
        tag_end = match.group(3)
        
        # Only replace if not already escaped and not in code blocks
        if 'className=' not in text_content and '```' not in text_content:
            # Replace > with &gt; but avoid replacing already escaped ones
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});>\s*(?=\d)', r'&gt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});\s+>\s+(?=\d)', r' &gt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});\)>\s*(?=\d)', r')&gt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});P\([^)]+\)\s*>\s*0', lambda m: m.group(0).replace('>', '&gt;'), text_content)
            
            # Replace < with &lt; but avoid replacing already escaped ones
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});\s+<\s+(?=\d)', r' &lt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});<\s*(?=\d)', r'&lt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});\)<\s*(?=\d)', r')&lt; ', text_content)
            text_content = re.sub(r'(?<!&gt)(?<!&lt);(?<![a-z]{2,6});P\([^)]+\)\s*<\s*1', lambda m: m.group(0).replace('<', '&lt;'), text_content)
            
            # Greek letters with comparisons
            text_content = re.sub(r'ρ\s*>\s*0', r'ρ &gt; 0', text_content)
            text_content = re.sub(r'ρ\s*<\s*0', r'ρ &lt; 0', text_content)
            text_content = re.sub(r'α\s*>\s*0', r'α &gt; 0', text_content)
            text_content = re.sub(r'α\s*<\s*1', r'α &lt; 1', text_content)
            text_content = re.sub(r'σ\s*>\s*0', r'σ &gt; 0', text_content)
            text_content = re.sub(r'λ\s*>\s*0', r'λ &gt; 0', text_content)
            text_content = re.sub(r'μ\s*>\s*0', r'μ &gt; 0', text_content)
            
            # Variables with comparisons
            text_content = re.sub(r'([a-z])\s*>\s*0(?!\d)', r'\1 &gt; 0', text_content)
            text_content = re.sub(r'([a-z])\s*<\s*([0-9])', r'\1 &lt; \2', text_content)
            text_content = re.sub(r'([a-z])\s*≥\s*0', r'\1 ≥ 0', text_content)  # Keep ≥ as is
            text_content = re.sub(r'([a-z])\s*≤\s*1', r'\1 ≤ 1', text_content)  # Keep ≤ as is
        
        return tag_start + text_content + tag_end
    
    # Fix in common JSX tags
    content = re.sub(r'(<li[^>]*>)(.*?)(</li>)', fix_in_tag, content, flags=re.DOTALL)
    content = re.sub(r'(<p[^>]*>)(.*?)(</p>)', fix_in_tag, content, flags=re.DOTALL)
    content = re.sub(r'(<div[^>]*>)(.*?)(</div>)', fix_in_tag, content, flags=re.DOTALL)
    content = re.sub(r'(<span[^>]*>)(.*?)(</span>)', fix_in_tag, content, flags=re.DOTALL)
    
    # Simple direct replacements for common patterns
    # But be careful not to replace HTML tags themselves
    patterns = [
        (r'P\(B\)\s*>\s*0', r'P(B) &gt; 0'),
        (r'P\(A\)\s*>\s*0', r'P(A) &gt; 0'),
        (r'P\([^)]+\)\s*>\s*0', lambda m: m.group(0).replace('>', '&gt;')),
        (r'当\s*([a-zρσλμα])\s*>\s*0', r'当 \1 &gt; 0'),
        (r'当\s*([a-zρσλμα])\s*<\s*0', r'当 \1 &lt; 0'),
        (r'若\s*([a-zρσλμα])\s*>\s*0', r'若 \1 &gt; 0'),
        (r'若\s*([a-zρσλμα])\s*<\s*1', r'若 \1 &lt; 1'),
    ]
    
    for pattern, replacement in patterns:
        if callable(replacement):
            content = re.sub(pattern, replacement, content)
        else:
            content = re.sub(pattern, replacement, content)
    
    if content != original_content:
        return content, True
    
    return content, False

def main():
    """Fix all TSX files in the viz directory"""
    tsx_files = list(VIZ_DIR.glob("*.tsx"))
    
    print(f"🔧 Fixing JSX symbols in {len(tsx_files)} files...")
    print("=" * 60)
    
    fixed_count = 0
    error_count = 0
    
    for file_path in sorted(tsx_files):
        try:
            new_content, changed = fix_jsx_symbols_in_file(file_path)
            
            if changed:
                # Backup original
                # backup_path = file_path.with_suffix('.tsx.bak')
                # shutil.copy2(file_path, backup_path)
                
                # Write fixed content
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                
                print(f"✅ {file_path.name}")
                fixed_count += 1
            else:
                print(f"⏭️  {file_path.name} (no changes needed)")
        
        except Exception as e:
            print(f"❌ {file_path.name}: {e}")
            error_count += 1
    
    print("\n" + "=" * 60)
    print(f"✅ Fixed: {fixed_count} files")
    print(f"⏭️  Skipped: {len(tsx_files) - fixed_count - error_count} files")
    print(f"❌ Errors: {error_count} files")
    print("\n✨ Done!")

if __name__ == "__main__":
    main()
