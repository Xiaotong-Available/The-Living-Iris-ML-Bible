#!/usr/bin/env python3
"""
批量生成教案脚本
使用 ml_knowledge_base.json 中的主题配置批量生成高质量教案到 library

用法：
    # 生成所有主题
    python batch_generate.py --all
    
    # 生成特定分类
    python batch_generate.py --category "Statistical Learning"
    
    # 生成特定主题（支持多个）
    python batch_generate.py --topics "最大似然估计与最大后验估计" "变分推断与ELBO"
    
    # 并发生成（加速）
    python batch_generate.py --all --parallel 4
    
    # 预览模式（不实际生成，只显示计划）
    python batch_generate.py --all --dry-run
"""

import sys
import os
import json
import argparse
from pathlib import Path
from typing import List, Dict, Any
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime

# 添加项目路径
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.llm import LLMClient
from app.config import get_settings
from app.agents._e2e_generator import run_e2e
from app.agents.v2_ir_schema import LearnerProfile, LEARNER_PRESETS


def load_knowledge_base(config_path: str = "topics/ml_knowledge_base.json") -> Dict[str, Any]:
    """加载知识主题配置"""
    config_file = Path(__file__).parent / config_path
    with open(config_file, 'r', encoding='utf-8') as f:
        return json.load(f)


def get_topics_by_category(kb: Dict, category_name: str) -> List[Dict]:
    """根据分类获取主题列表"""
    for cat in kb['categories']:
        if cat['category'] == category_name:
            return cat['topics']
    return []


def get_all_topics(kb: Dict) -> List[Dict]:
    """获取所有主题"""
    all_topics = []
    for cat in kb['categories']:
        all_topics.extend(cat['topics'])
    return all_topics


def get_topics_by_names(kb: Dict, topic_names: List[str]) -> List[Dict]:
    """根据主题名称获取主题"""
    all_topics = get_all_topics(kb)
    return [t for t in all_topics if t['topic'] in topic_names]


def generate_single_topic(
    topic_config: Dict,
    client: LLMClient,
    save_to_filesystem: bool = True,
    dry_run: bool = False
) -> Dict[str, Any]:
    """生成单个主题的教案"""
    topic = topic_config['topic']
    topic_context = topic_config['topic_context']
    learner_preset = topic_config.get('learner_preset', 'undergrad_cs')
    
    # 创建输出目录名（使用主题名称）
    output_subdir = topic.replace('/', '_').replace('\\', '_')
    
    print(f"\n{'='*80}")
    print(f"📚 主题: {topic}")
    print(f"🎓 学情: {learner_preset}")
    print(f"📁 输出: teaching_outputs/lesson_library/{output_subdir}")
    print(f"{'='*80}")
    
    if dry_run:
        print("🔍 [预览模式] 跳过实际生成")
        return {
            'topic': topic,
            'status': 'skipped (dry-run)',
            'output_dir': output_subdir
        }
    
    try:
        # 获取学习者画像
        learner_profile = LEARNER_PRESETS.get(learner_preset, LEARNER_PRESETS['undergrad_cs'])
        
        # 调用 e2e 生成器
        results = run_e2e(
            topic=topic,
            topic_context=topic_context,
            learner_profile=learner_profile,
            operator_contexts={},
            output_subdir=output_subdir,
            client=client,
            use_planner=True,
            operators=None,
            save_to_filesystem=save_to_filesystem,
        )
        
        # 统计结果
        ir_success = sum(1 for r in results if r['ir_status'] == 'ok')
        html_success = sum(1 for r in results if r['html_status'] == 'ok')
        total = len(results)
        
        return {
            'topic': topic,
            'status': 'success',
            'output_dir': output_subdir,
            'total_steps': total,
            'ir_success': ir_success,
            'html_success': html_success,
        }
        
    except Exception as e:
        print(f"❌ 生成失败: {e}")
        return {
            'topic': topic,
            'status': 'failed',
            'error': str(e),
            'output_dir': output_subdir
        }


def batch_generate(
    topics: List[Dict],
    save_to_filesystem: bool = True,
    parallel: int = 1,
    dry_run: bool = False
):
    """批量生成教案"""
    settings = get_settings()
    client = LLMClient(settings)
    
    total = len(topics)
    print(f"\n🚀 开始批量生成")
    print(f"📊 主题总数: {total}")
    print(f"🔧 并发数: {parallel}")
    print(f"💾 保存到文件系统: {save_to_filesystem}")
    print(f"🔍 预览模式: {dry_run}")
    print()
    
    results = []
    
    if parallel > 1 and not dry_run:
        # 并发生成
        with ThreadPoolExecutor(max_workers=parallel) as executor:
            futures = {
                executor.submit(generate_single_topic, topic, client, save_to_filesystem, dry_run): topic
                for topic in topics
            }
            
            for i, future in enumerate(as_completed(futures), 1):
                result = future.result()
                results.append(result)
                print(f"\n✅ 完成 {i}/{total}: {result['topic']}")
    else:
        # 串行生成
        for i, topic in enumerate(topics, 1):
            print(f"\n[{i}/{total}] 正在生成...")
            result = generate_single_topic(topic, client, save_to_filesystem, dry_run)
            results.append(result)
    
    # 汇总报告
    print(f"\n{'='*80}")
    print(f"📊 批量生成完成")
    print(f"{'='*80}")
    
    success_count = sum(1 for r in results if r['status'] == 'success')
    failed_count = sum(1 for r in results if r['status'] == 'failed')
    skipped_count = sum(1 for r in results if 'skipped' in r['status'])
    
    print(f"✅ 成功: {success_count}")
    print(f"❌ 失败: {failed_count}")
    print(f"⏭️  跳过: {skipped_count}")
    print(f"📁 总数: {total}")
    
    if failed_count > 0:
        print(f"\n❌ 失败主题:")
        for r in results:
            if r['status'] == 'failed':
                print(f"  - {r['topic']}: {r.get('error', 'Unknown error')}")
    
    # 保存批量生成报告
    if not dry_run:
        report = {
            'timestamp': datetime.now().isoformat(),
            'total': total,
            'success': success_count,
            'failed': failed_count,
            'results': results
        }
        
        report_path = Path(__file__).parent / 'teaching_outputs' / 'batch_report.json'
        report_path.parent.mkdir(exist_ok=True)
        with open(report_path, 'w', encoding='utf-8') as f:
            json.dump(report, f, ensure_ascii=False, indent=2)
        
        print(f"\n📄 报告已保存: {report_path}")
    
    print(f"{'='*80}\n")


def main():
    parser = argparse.ArgumentParser(
        description='批量生成教案',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=__doc__
    )
    
    parser.add_argument('--all', action='store_true', help='生成所有主题')
    parser.add_argument('--category', type=str, help='生成特定分类的主题')
    parser.add_argument('--topics', nargs='+', help='生成特定主题（支持多个）')
    parser.add_argument('--parallel', type=int, default=1, help='并发数（默认1，串行）')
    parser.add_argument('--dry-run', action='store_true', help='预览模式，不实际生成')
    parser.add_argument('--no-save', action='store_true', help='不保存到文件系统（仅测试）')
    parser.add_argument('--config', type=str, default='topics/ml_knowledge_base.json', 
                        help='知识库配置文件路径')
    parser.add_argument('--list-categories', action='store_true', help='列出所有分类')
    parser.add_argument('--list-topics', action='store_true', help='列出所有主题')
    
    args = parser.parse_args()
    
    # 加载知识库
    kb = load_knowledge_base(args.config)
    
    # 列出分类
    if args.list_categories:
        print("\n📚 可用分类:")
        for cat in kb['categories']:
            topic_count = len(cat['topics'])
            print(f"  - {cat['category']} ({topic_count} 个主题)")
        return
    
    # 列出主题
    if args.list_topics:
        print("\n📖 所有主题:")
        for cat in kb['categories']:
            print(f"\n【{cat['category']}】")
            for topic in cat['topics']:
                print(f"  - {topic['topic']} ({topic['learner_preset']})")
        return
    
    # 选择主题
    topics_to_generate = []
    
    if args.all:
        topics_to_generate = get_all_topics(kb)
    elif args.category:
        topics_to_generate = get_topics_by_category(kb, args.category)
        if not topics_to_generate:
            print(f"❌ 未找到分类: {args.category}")
            print("使用 --list-categories 查看可用分类")
            return
    elif args.topics:
        topics_to_generate = get_topics_by_names(kb, args.topics)
        if not topics_to_generate:
            print(f"❌ 未找到主题: {args.topics}")
            print("使用 --list-topics 查看所有主题")
            return
    else:
        parser.print_help()
        return
    
    # 批量生成
    save_to_filesystem = not args.no_save
    batch_generate(
        topics=topics_to_generate,
        save_to_filesystem=save_to_filesystem,
        parallel=args.parallel,
        dry_run=args.dry_run
    )


if __name__ == '__main__':
    main()
