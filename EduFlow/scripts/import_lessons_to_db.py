"""
将 teaching_outputs/lesson_library 中的教案导入到数据库
"""
import os
import json
import sys
from pathlib import Path
from datetime import datetime

# 添加项目根目录到路径
project_root = Path(__file__).parent.parent.parent
sys.path.insert(0, str(project_root))

def import_lesson_to_db(lesson_path: Path):
    """导入单个教案到数据库"""
    meta_file = lesson_path / "meta.json"
    
    if not meta_file.exists():
        print(f"⚠️  跳过 {lesson_path.name}: 缺少 meta.json")
        return None
    
    with open(meta_file, 'r', encoding='utf-8') as f:
        meta = json.load(f)
    
    # 构建 lesson_id (使用文件夹名称)
    lesson_id = lesson_path.name
    
    # 构建 EduFlow DSL 规范
    eduflow_spec = {
        "version": "2.0",
        "nodes": []
    }
    
    # 从 meta.json 中提取节点信息
    for idx, step_summary in enumerate(meta.get("summary", []), 1):
        node = {
            "node_id": f"node_{step_summary.get('step', idx)}",
            "step": step_summary.get('step', idx),
            "title": step_summary.get('step_title', ''),
            "operator": step_summary.get('operator_subtype', ''),
            "teaching_intent": step_summary.get('teaching_intent', ''),
            "interaction_pattern": step_summary.get('interaction_pattern', ''),
            "html_path": step_summary.get('html_path', ''),
            "ir_path": step_summary.get('ir_path', ''),
            "status": step_summary.get('html_status', 'pending')
        }
        eduflow_spec["nodes"].append(node)
    
    # 构建 learner_profile
    learner_profile = meta.get("learner_profile", {})
    
    # 构建数据库记录
    lesson_data = {
        "id": lesson_id,
        "title": meta.get("lesson_title", meta.get("topic", "未命名教案")),
        "description": meta.get("teaching_rationale", ""),
        "subjectTags": ["机器学习", "深度学习"],  # 默认标签
        "creatorNickname": "EduFlow Generator",
        "learnerProfile": learner_profile,
        "nodeCount": len(eduflow_spec["nodes"]),
        "durationMinutes": len(eduflow_spec["nodes"]) * 15,  # 估算：每个节点15分钟
        "teachingStyle": learner_profile.get("learning_style", "formula"),
        "eduflowSpec": eduflow_spec,
        "createdAt": meta.get("created_at", datetime.now().isoformat()),
        "ratingAvg": 0.0,
        "ratingCount": 0,
        "viewCount": 0
    }
    
    return lesson_data

def main():
    library_path = Path(__file__).parent.parent / "teaching_outputs" / "lesson_library"
    
    if not library_path.exists():
        print(f"❌ 教案库路径不存在: {library_path}")
        return
    
    print(f"📂 扫描教案库: {library_path}")
    
    lessons_to_import = []
    
    # 扫描所有教案文件夹
    for item in library_path.iterdir():
        if item.is_dir() and not item.name.startswith('.'):
            lesson_data = import_lesson_to_db(item)
            if lesson_data:
                lessons_to_import.append(lesson_data)
                print(f"✅ 准备导入: {lesson_data['title']}")
    
    if not lessons_to_import:
        print("⚠️  没有找到可导入的教案")
        return
    
    # 生成 SQL 导入脚本
    sql_file = Path(__file__).parent / "import_lessons.sql"
    
    with open(sql_file, 'w', encoding='utf-8') as f:
        f.write("-- 导入教案到数据库\n")
        f.write("-- 生成时间: " + datetime.now().isoformat() + "\n\n")
        
        for lesson in lessons_to_import:
            # 转义单引号
            def escape_sql(s):
                if s is None:
                    return 'NULL'
                return "'" + str(s).replace("'", "''") + "'"
            
            # 构建 INSERT 语句
            sql = f"""
INSERT INTO "LessonPlan" (
    "id",
    "title",
    "description",
    "subjectTags",
    "creatorNickname",
    "learnerProfile",
    "nodeCount",
    "durationMinutes",
    "teachingStyle",
    "eduflowSpec",
    "ratingAvg",
    "ratingCount",
    "viewCount",
    "createdAt",
    "updatedAt"
) VALUES (
    {escape_sql(lesson['id'])},
    {escape_sql(lesson['title'])},
    {escape_sql(lesson['description'])},
    '{json.dumps(lesson['subjectTags'])}'::jsonb,
    {escape_sql(lesson['creatorNickname'])},
    '{json.dumps(lesson['learnerProfile'])}'::jsonb,
    {lesson['nodeCount']},
    {lesson['durationMinutes']},
    {escape_sql(lesson['teachingStyle'])},
    '{json.dumps(lesson['eduflowSpec'])}'::jsonb,
    {lesson['ratingAvg']},
    {lesson['ratingCount']},
    {lesson['viewCount']},
    '{lesson['createdAt']}'::timestamp,
    '{datetime.now().isoformat()}'::timestamp
)
ON CONFLICT ("id") DO UPDATE SET
    "title" = EXCLUDED."title",
    "description" = EXCLUDED."description",
    "subjectTags" = EXCLUDED."subjectTags",
    "learnerProfile" = EXCLUDED."learnerProfile",
    "nodeCount" = EXCLUDED."nodeCount",
    "durationMinutes" = EXCLUDED."durationMinutes",
    "teachingStyle" = EXCLUDED."teachingStyle",
    "eduflowSpec" = EXCLUDED."eduflowSpec",
    "updatedAt" = EXCLUDED."updatedAt";

"""
            f.write(sql)
    
    print(f"\n✅ SQL 导入脚本已生成: {sql_file}")
    print(f"📊 共准备导入 {len(lessons_to_import)} 个教案")
    print(f"\n执行导入命令:")
    print(f"  cd {project_root}")
    print(f"  npx prisma db execute --file {sql_file.relative_to(project_root)} --schema prisma/schema.prisma")

if __name__ == "__main__":
    main()
