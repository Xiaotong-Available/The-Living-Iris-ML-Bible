#!/usr/bin/env python3
"""
Convert Book2 Jupyter notebooks to Markdown
"""
import os
import json
import re
from pathlib import Path
import base64

def extract_notebook_content(notebook_path):
    """Extract content from a Jupyter notebook"""
    with open(notebook_path, 'r', encoding='utf-8') as f:
        notebook = json.load(f)
    
    markdown_content = []
    image_count = 0
    chapter_name = Path(notebook_path).parent.name
    notebook_name = Path(notebook_path).stem
    
    for cell_idx, cell in enumerate(notebook['cells']):
        cell_type = cell['cell_type']
        source = ''.join(cell['source'])
        
        if cell_type == 'markdown':
            markdown_content.append(source)
            markdown_content.append('\n')
        
        elif cell_type == 'code':
            # Add code block
            markdown_content.append('```python')
            markdown_content.append('\n')
            markdown_content.append(source)
            markdown_content.append('\n')
            markdown_content.append('```')
            markdown_content.append('\n')
            
            # Check for outputs
            if 'outputs' in cell:
                for output in cell['outputs']:
                    # Text output
                    if output.get('output_type') == 'stream':
                        text = ''.join(output.get('text', []))
                        if text.strip():
                            markdown_content.append('**输出：**')
                            markdown_content.append('\n```\n')
                            markdown_content.append(text)
                            markdown_content.append('\n```\n')
                    
                    # Display data (images, etc.)
                    elif output.get('output_type') in ['display_data', 'execute_result']:
                        data = output.get('data', {})
                        
                        # Handle images
                        if 'image/png' in data:
                            image_count += 1
                            img_filename = f"{notebook_name}_img_{image_count}.png"
                            img_path = Path('..') / 'Book2_Images' / chapter_name / img_filename
                            
                            # Save image
                            save_base64_image(data['image/png'], 
                                            Path('d:/visualize-ml-book4/books/Book2_Images') / chapter_name / img_filename)
                            
                            markdown_content.append(f'\n![图{image_count}]({img_path})\n')
                        
                        # Handle text output
                        if 'text/plain' in data:
                            text = ''.join(data['text/plain'])
                            if text.strip() and 'image/png' not in data:
                                markdown_content.append('**结果：**')
                                markdown_content.append('\n```\n')
                                markdown_content.append(text)
                                markdown_content.append('\n```\n')
            
            markdown_content.append('\n')
    
    return ''.join(markdown_content)

def save_base64_image(base64_str, output_path):
    """Save base64 encoded image to file"""
    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    
    try:
        img_data = base64.b64decode(base64_str)
        with open(output_path, 'wb') as f:
            f.write(img_data)
    except Exception as e:
        print(f"Error saving image {output_path}: {e}")

def convert_chapter(chapter_dir, output_dir):
    """Convert all notebooks in a chapter directory"""
    chapter_dir = Path(chapter_dir)
    output_dir = Path(output_dir)
    
    chapter_name = chapter_dir.name
    # Extract Ch03, Ch04, etc. from Book2_Ch03_Python_Codes
    chapter_num = chapter_name.split('_')[1]
    
    print(f"Processing {chapter_name}...")
    
    # Get all notebook files
    notebooks = sorted(chapter_dir.glob('*.ipynb'))
    
    if not notebooks:
        print(f"  No notebooks found in {chapter_name}")
        return
    
    # Create output directory for this chapter
    chapter_output_dir = output_dir / chapter_num
    chapter_output_dir.mkdir(parents=True, exist_ok=True)
    
    # Convert each notebook
    for notebook_path in notebooks:
        notebook_name = notebook_path.stem
        print(f"  Converting {notebook_name}...")
        
        try:
            markdown_content = extract_notebook_content(notebook_path)
            
            # Save markdown file
            output_file = chapter_output_dir / f"{notebook_name}.md"
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(markdown_content)
            
            print(f"    ✓ Saved to {output_file}")
        
        except Exception as e:
            print(f"    ✗ Error: {e}")

def main():
    book2_dir = Path('d:/visualize-ml-book4/books/Book2_Beauty-of-Data-Visualization')
    markdown_dir = Path('d:/visualize-ml-book4/books/Book2_Markdown')
    
    # Find all chapter directories
    chapter_dirs = sorted([d for d in book2_dir.iterdir() 
                          if d.is_dir() and d.name.startswith('Book2_Ch') 
                          and d.name.endswith('_Python_Codes')])
    
    print(f"Found {len(chapter_dirs)} chapters to convert\n")
    
    for chapter_dir in chapter_dirs:
        convert_chapter(chapter_dir, markdown_dir)
        print()
    
    print("Conversion complete!")
    print(f"Markdown files saved to: {markdown_dir}")
    print(f"Images saved to: {book2_dir.parent / 'Book2_Images'}")

if __name__ == '__main__':
    main()
