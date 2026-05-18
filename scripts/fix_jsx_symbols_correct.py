#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Correctly fix JSX symbols - only in JSX text content, NOT in JavaScript code
"""

import pathlib
import re

VIZ_DIR = pathlib.Path("d:/visualize-ml-book4/app/components/books/book5/viz")

def fix_file(file_path):
    """Fix < and > ONLY in JSX text content, not in JavaScript code"""
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    modified = False
    result_lines = []
    
    for line in lines:
        original_line = line
        
        # Skip lines that are clearly JavaScript code (not JSX text)
        # Don't modify lines with: if, const, let, var, return, function, =>, etc.
        is_code = any(pattern in line for pattern in [
            'if (', 'if(', 'else if', 'while(', 'while (', 'for(',
            'const ', 'let ', 'var ', 'return ', '=>', 'function',
            '= (', '+ (', '- (', '* (', '/ (',
            'Math.', '.map(', '.filter(', '.reduce(',
        ])
        
        if is_code:
            # This is JavaScript code, keep original
            result_lines.append(original_line)
            continue
        
        # Only fix JSX text content (inside tags)
        # Look for patterns like: <li>text > 0</li> or <p>ρ < 1</p>
        
        # Fix only if line contains JSX tags with text
        if '<li' in line or '<p>' in line or '<div' in line or '<span' in line:
            # Don't modify if it's a tag attribute
            if 'className=' in line and line.index('className=') < line.find('>') if '>' in line else True:
                # This might be in attributes, be careful
                pass
            
            # Fix specific patterns in JSX text
            fixes = [
                # Probability notations
                ('P(B) > 0', 'P(B) &gt; 0'),
                ('P(A) > 0', 'P(A) &gt; 0'),
                ('P(X) > 0', 'P(X) &gt; 0'),
                ('P(Y) > 0', 'P(Y) &gt; 0'),
                ('P(A) < 1', 'P(A) &lt; 1'),
                ('P(B) < 1', 'P(B) &lt; 1'),
                
                # Greek letters
                ('ρ > 0', 'ρ &gt; 0'),
                ('ρ < 0', 'ρ &lt; 0'),
                ('σ > 0', 'σ &gt; 0'),
                ('λ > 0', 'λ &gt; 0'),
                ('μ > 0', 'μ &gt; 0'),
                ('α > 0', 'α &gt; 0'),
                ('α < 1', 'α &lt; 1'),
                ('β > 0', 'β &gt; 0'),
                
                # Variables with Chinese context
                ('当 ρ > 0', '当 ρ &gt; 0'),
                ('当 ρ < 0', '当 ρ &lt; 0'),
                ('若 ρ > 0', '若 ρ &gt; 0'),
                ('当 n > 0', '当 n &gt; 0'),
                ('当 p > 0', '当 p &gt; 0'),
                
                # Simple variable comparisons in Chinese text
                ('|ρ| > ', '|ρ| &gt; '),
                ('n > 0', 'n &gt; 0'),
                ('p > 0', 'p &gt; 0'),
                ('p < 1', 'p &lt; 1'),
            ]
            
            for pattern, replacement in fixes:
                if pattern in line:
                    line = line.replace(pattern, replacement)
        
        if line != original_line:
            modified = True
        
        result_lines.append(line)
    
    return ''.join(result_lines), modified

def revert_incorrect_fixes(file_path):
    """Revert incorrectly replaced symbols in JavaScript code"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # Revert &gt; and &lt; in JavaScript code contexts
    # Pattern: if (something &gt; number)
    content = re.sub(r'if \([^)]*&gt;[^)]*\)', lambda m: m.group(0).replace('&gt;', '>'), content)
    content = re.sub(r'if \([^)]*&lt;[^)]*\)', lambda m: m.group(0).replace('&lt;', '<'), content)
    
    # Pattern: variable &gt; value (in expressions)
    content = re.sub(r'normalized &gt; ', 'normalized > ', content)
    content = re.sub(r'normalized &lt; ', 'normalized < ', content)
    content = re.sub(r'intensity &gt; ', 'intensity > ', content)
    content = re.sub(r'value &gt; ', 'value > ', content)
    content = re.sub(r'val &gt; ', 'val > ', content)
    
    # More general: revert in mathematical expressions
    content = re.sub(r'Math\.[^(]+\([^)]*&gt;[^)]*\)', lambda m: m.group(0).replace('&gt;', '>'), content)
    content = re.sub(r'Math\.[^(]+\([^)]*&lt;[^)]*\)', lambda m: m.group(0).replace('&lt;', '<'), content)
    
    return content, content != original

def main():
    tsx_files = list(VIZ_DIR.glob("*.tsx"))
    
    print(f"🔧 Step 1: Reverting incorrect fixes in JavaScript code...")
    print("=" * 60)
    
    reverted_count = 0
    for file_path in sorted(tsx_files):
        try:
            new_content, changed = revert_incorrect_fixes(file_path)
            if changed:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"✅ {file_path.name}")
                reverted_count += 1
        except Exception as e:
            print(f"❌ {file_path.name}: {e}")
    
    print(f"\n✅ Reverted: {reverted_count} files")
    
    print(f"\n🔧 Step 2: Correctly fixing JSX text content...")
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
    
    print(f"\n✅ Fixed: {fixed_count} files")
    print("\n✨ Done!")

if __name__ == "__main__":
    main()
