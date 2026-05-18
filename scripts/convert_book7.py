#!/usr/bin/env python3
import fitz
import os
from pathlib import Path

BOOK7_DIR = Path(r'd:\visualize-ml-book4\books\Book7')
OUTPUT_MD = Path(r'd:\visualize-ml-book4\books\Book7_Markdown')
OUTPUT_IMG = Path(r'd:\visualize-ml-book4\books\Book7_Images')

OUTPUT_MD.mkdir(exist_ok=True)
OUTPUT_IMG.mkdir(exist_ok=True)

def process_pdf(pdf_path):
    name = pdf_path.stem.replace('__机器学习__鸢尾花书__从加减乘除到机器学习', '').strip('_')
    print(f"\n处理: {name}")
    
    doc = fitz.open(pdf_path)
    md_lines = [f"# {name}\n\n"]
    img_dir = OUTPUT_IMG / name
    img_dir.mkdir(exist_ok=True)
    img_count = 0
    
    for page_num in range(len(doc)):
        page = doc[page_num]
        md_lines.append(f"\n--- Page {page_num + 1} ---\n\n")
        text = page.get_text("text")
        if text.strip():
            md_lines.append(text + "\n")
        
        for img_idx, img in enumerate(page.get_images(full=True)):
            xref = img[0]
            base = doc.extract_image(xref)
            img_name = f"{name}_p{page_num+1:03d}_i{img_idx+1:02d}.{base['ext']}"
            img_path = img_dir / img_name
            with open(img_path, "wb") as f:
                f.write(base["image"])
            img_count += 1
            md_lines.append(f"\n![图](.././Book7_Images/{name}/{img_name})\n")
    
    md_path = OUTPUT_MD / f"{name}.md"
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(''.join(md_lines))
    
    print(f"  ✓ {img_count}图片 {md_path.name}")
    return img_count

if __name__ == '__main__':
    pdfs = sorted(BOOK7_DIR.glob('Book7_Ch*.pdf'))
    print(f"找到{len(pdfs)}个PDF")
    total = sum(process_pdf(p) for p in pdfs)
    print(f"\n完成! 总共{total}张图片")
    print(f"MD: {OUTPUT_MD}")
    print(f"IMG: {OUTPUT_IMG}")
