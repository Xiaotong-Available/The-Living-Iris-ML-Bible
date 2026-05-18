#!/usr/bin/env python3
"""
删除教案并自动更新索引
"""
import os
import sys
import shutil
import argparse
import subprocess


def delete_lesson(lesson_id: str, library_base: str = None):
    """删除指定的教案并自动更新索引"""
    if library_base is None:
        library_base = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "lesson_library")
        )
    
    lesson_dir = os.path.join(library_base, lesson_id)
    
    # 检查教案是否存在
    if not os.path.exists(lesson_dir):
        print(f"❌ 教案不存在: {lesson_id}")
        print(f"   路径: {lesson_dir}")
        return False
    
    # 确认删除
    print(f"⚠️  即将删除教案: {lesson_id}")
    print(f"   路径: {lesson_dir}")
    
    # 列出目录内容
    try:
        files = os.listdir(lesson_dir)
        print(f"   包含 {len(files)} 个文件")
    except Exception as e:
        print(f"❌ 无法读取目录: {e}")
        return False
    
    # 删除目录
    try:
        shutil.rmtree(lesson_dir)
        print(f"✅ 教案已删除: {lesson_id}")
    except Exception as e:
        print(f"❌ 删除失败: {e}")
        return False
    
    # 自动更新索引
    print(f"\n🔄 自动更新教案库索引...")
    try:
        build_index_script = os.path.join(
            os.path.dirname(__file__), "_build_library_index.py"
        )
        result = subprocess.run(
            ["python", build_index_script],
            capture_output=True,
            text=True,
            encoding="utf-8"
        )
        if result.returncode == 0:
            print("✅ 教案库索引已自动更新")
            # 显示索引更新的简要信息
            if "课程总数:" in result.stdout:
                for line in result.stdout.split('\n'):
                    if "课程总数:" in line:
                        print(f"   {line.strip()}")
                        break
        else:
            print(f"⚠️ 索引更新失败: {result.stderr}")
    except Exception as e:
        print(f"⚠️ 索引更新出错: {e}")
        print("💡 请手动运行: python app/agents/_build_library_index.py")
    
    return True


def list_lessons(library_base: str = None):
    """列出所有可用的教案"""
    if library_base is None:
        library_base = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "..", "teaching_outputs", "lesson_library")
        )
    
    if not os.path.exists(library_base):
        print(f"❌ 教案库不存在: {library_base}")
        return
    
    print(f"\n📚 教案库: {library_base}\n")
    
    lessons = []
    for item in os.listdir(library_base):
        item_path = os.path.join(library_base, item)
        if os.path.isdir(item_path) and not item.startswith('.'):
            # 尝试读取 meta.json 获取标题
            meta_path = os.path.join(item_path, "meta.json")
            title = item
            if os.path.exists(meta_path):
                try:
                    import json
                    with open(meta_path, 'r', encoding='utf-8') as f:
                        meta = json.load(f)
                        title = meta.get('lesson_title', meta.get('topic', item))
                except:
                    pass
            lessons.append((item, title))
    
    if not lessons:
        print("📭 教案库为空")
        return
    
    print(f"找到 {len(lessons)} 个教案:\n")
    for i, (lesson_id, title) in enumerate(sorted(lessons), 1):
        print(f"  {i}. {lesson_id}")
        if title != lesson_id:
            print(f"     {title}")
    
    print()


def main():
    parser = argparse.ArgumentParser(
        description="删除教案并自动更新索引",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  # 列出所有教案
  python _delete_lesson.py --list
  
  # 删除指定教案
  python _delete_lesson.py bayesian_inference
  
  # 批量删除多个教案
  python _delete_lesson.py lesson1 lesson2 lesson3
        """
    )
    parser.add_argument("lesson_ids", nargs="*", help="要删除的教案ID")
    parser.add_argument("--list", "-l", action="store_true", help="列出所有教案")
    parser.add_argument("--yes", "-y", action="store_true", help="跳过确认直接删除")
    
    args = parser.parse_args()
    
    if args.list:
        list_lessons()
        return
    
    if not args.lesson_ids:
        parser.print_help()
        print("\n💡 使用 --list 查看所有教案")
        return
    
    # 确认删除
    if not args.yes:
        print(f"\n⚠️  即将删除 {len(args.lesson_ids)} 个教案:")
        for lesson_id in args.lesson_ids:
            print(f"   - {lesson_id}")
        
        confirm = input("\n确认删除? (yes/no): ").strip().lower()
        if confirm not in ['yes', 'y']:
            print("❌ 已取消删除")
            return
    
    # 删除教案
    success_count = 0
    for lesson_id in args.lesson_ids:
        print(f"\n{'='*60}")
        if delete_lesson(lesson_id):
            success_count += 1
    
    print(f"\n{'='*60}")
    print(f"✅ 成功删除 {success_count}/{len(args.lesson_ids)} 个教案")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()
