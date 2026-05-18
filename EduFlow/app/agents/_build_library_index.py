"""
生成教案库索引文件

扫描 teaching_outputs/lesson_library/ 目录下的所有课程，
读取每个课程的 meta.json，生成统一的索引文件 library_index.json
"""

import os
import json
import sys
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Any

# 修复Windows控制台编码问题
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

# 项目根目录
EDUFLOW_ROOT = Path(__file__).parent.parent.parent
LIBRARY_DIR = EDUFLOW_ROOT / "teaching_outputs" / "lesson_library"
INDEX_FILE = LIBRARY_DIR / "library_index.json"


def _extract_filename(path: str, lesson_id: str) -> str:
    """从绝对路径或相对路径中提取文件名，返回相对于lesson_library的路径"""
    if not path:
        return ""
    
    # 如果是绝对路径，提取文件名
    if Path(path).is_absolute():
        filename = Path(path).name
        return f"{lesson_id}/{filename}"
    
    # 如果已经是相对路径，直接返回
    return path


def _generate_url_safe_id(directory_name: str) -> str:
    """为目录名生成URL安全的ID"""
    import hashlib
    import re
    
    # 如果目录名已经是URL安全的（只包含字母、数字、下划线、连字符），直接使用
    if re.match(r'^[a-zA-Z0-9_-]+$', directory_name):
        return directory_name
    
    # 否则，尝试提取英文部分 + hash
    ascii_parts = re.findall(r'[A-Za-z0-9]+', directory_name)
    
    # 使用前6位hash确保唯一性
    hash_suffix = hashlib.md5(directory_name.encode('utf-8')).hexdigest()[:6]
    
    if ascii_parts:
        # 有英文部分：使用英文slug + hash
        slug = '_'.join(ascii_parts[:3]).lower()
        return f"{slug}_{hash_suffix}"
    else:
        # 纯中文：使用lesson + hash
        return f"lesson_{hash_suffix}"


def scan_lesson_library() -> List[Dict[str, Any]]:
    """扫描教案库，收集所有课程的元数据"""
    
    lessons = []
    
    if not LIBRARY_DIR.exists():
        print(f"❌ 教案库目录不存在: {LIBRARY_DIR}")
        return lessons
    
    # 遍历所有子目录
    for lesson_dir in sorted(LIBRARY_DIR.iterdir()):
        if not lesson_dir.is_dir():
            continue
        
        # 跳过隐藏目录
        if lesson_dir.name.startswith('.'):
            continue
        
        meta_file = lesson_dir / "meta.json"
        
        if not meta_file.exists():
            print(f"⚠️  跳过（无meta.json）: {lesson_dir.name}")
            continue
        
        try:
            with open(meta_file, 'r', encoding='utf-8') as f:
                meta = json.load(f)
            
            # 统计HTML文件数量
            html_files = list(lesson_dir.glob("*.html"))
            ir_files = list(lesson_dir.glob("*_ir.json"))
            
            # 提取课程信息
            topic = meta.get("topic", "")
            # 如果topic太长（包含换行或超过50字），只取第一行或前50字
            if "\n" in topic:
                topic = topic.split("\n")[0].split("：")[0]  # 取冒号前的部分
            if len(topic) > 50:
                topic = topic[:50]
            
            # 生成URL安全的ID
            url_safe_id = _generate_url_safe_id(lesson_dir.name)
            
            lesson_info = {
                "id": url_safe_id,  # 使用URL安全的ID
                "directory": lesson_dir.name,  # 保留原始目录名用于文件访问
                "title": meta.get("lesson_title", topic or lesson_dir.name),
                "topic": topic,
                "description": topic,  # 使用简短的topic作为描述
                "learner_profile": {
                    "difficulty": meta.get("learner_profile", {}).get("learner_difficulty", ""),
                    "major": meta.get("learner_profile", {}).get("learner_major", ""),
                    "prior_knowledge": meta.get("learner_profile", {}).get("learner_prior", []),
                },
                "stats": {
                    "total_operators": len(meta.get("summary", [])),
                    "html_files": len(html_files),
                    "ir_files": len(ir_files),
                },
                "operators": [
                    {
                        "step": item.get("step", 0),
                        "operator": item.get("operator_subtype", ""),
                        "intent": item.get("teaching_intent", item.get("intent", "")),
                        "pattern": item.get("interaction_pattern", item.get("pattern", "")),
                        "html_file": _extract_filename(item.get("html_path", item.get("html_file", "")), lesson_dir.name),
                        "ir_file": _extract_filename(item.get("ir_path", item.get("ir_file", "")), lesson_dir.name),
                    }
                    for item in meta.get("summary", [])
                ],
                "created_at": meta.get("created_at", ""),
                "path": str(lesson_dir.relative_to(LIBRARY_DIR)),
            }
            
            lessons.append(lesson_info)
            print(f"✅ {lesson_dir.name}: {lesson_info['title']} ({lesson_info['stats']['total_operators']} 算子)")
            
        except Exception as e:
            print(f"❌ 读取失败 {lesson_dir.name}: {e}")
            continue
    
    return lessons


def build_index():
    """构建教案库索引"""
    
    print("=" * 60)
    print("📚 开始构建教案库索引...")
    print("=" * 60)
    
    lessons = scan_lesson_library()
    
    # 构建索引结构
    index = {
        "version": "1.0",
        "generated_at": datetime.now().isoformat(),
        "total_lessons": len(lessons),
        "lessons": lessons,
        "categories": _build_categories(lessons),
    }
    
    # 写入索引文件
    with open(INDEX_FILE, 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False, indent=2)
    
    print("=" * 60)
    print(f"✅ 索引构建完成！")
    print(f"📄 索引文件: {INDEX_FILE}")
    print(f"📊 课程总数: {len(lessons)}")
    print("=" * 60)
    
    # 打印课程列表
    print("\n📚 课程列表:")
    for i, lesson in enumerate(lessons, 1):
        print(f"  {i}. {lesson['title']}")
        print(f"     - ID: {lesson['id']}")
        print(f"     - 算子数: {lesson['stats']['total_operators']}")
        print(f"     - 学习者: {lesson['learner_profile']['difficulty']} / {lesson['learner_profile']['major']}")
    
    return index


def _build_categories(lessons: List[Dict[str, Any]]) -> Dict[str, List[str]]:
    """按学科和难度分类"""
    
    categories = {
        "by_major": {},
        "by_difficulty": {},
    }
    
    for lesson in lessons:
        # 按专业分类
        major = lesson['learner_profile']['major'] or "未分类"
        if major not in categories['by_major']:
            categories['by_major'][major] = []
        categories['by_major'][major].append(lesson['id'])
        
        # 按难度分类
        difficulty = lesson['learner_profile']['difficulty'] or "未分类"
        if difficulty not in categories['by_difficulty']:
            categories['by_difficulty'][difficulty] = []
        categories['by_difficulty'][difficulty].append(lesson['id'])
    
    return categories


if __name__ == "__main__":
    build_index()
