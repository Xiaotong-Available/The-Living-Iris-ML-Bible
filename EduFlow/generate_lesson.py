#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
EduFlow教案生成脚本 - 简化版原型
用于EduFlow实验系统
"""

import json
import sys
import os
from pathlib import Path
from datetime import datetime

def generate_mock_lesson(input_data):
    """
    生成模拟教案（原型版本）
    实际版本应该调用LLM API生成
    """
    lesson_id = input_data.get('lesson_id', f'L-{int(datetime.now().timestamp())}')
    title = input_data.get('lesson_title', '未命名教案')
    student_profile = input_data.get('target_students', '')
    time_budget = input_data.get('time_budget', 30)
    node_count = input_data.get('node_count_limit', 3)
    
    # 解析学情
    bloom_level = 'apply'
    difficulty = 'core'
    if '记忆' in student_profile:
        bloom_level = 'remember'
    elif '理解' in student_profile:
        bloom_level = 'understand'
    elif '分析' in student_profile:
        bloom_level = 'analyze'
    
    if '入门级' in student_profile:
        difficulty = 'intro'
    elif '挑战级' in student_profile:
        difficulty = 'challenge'
    
    # 生成节点
    nodes = []
    time_per_node = time_budget // node_count
    
    # 节点1: 引入
    nodes.append({
        "node_id": f"{lesson_id}-N01",
        "node_type": "intro",
        "kp": f"[KP01] {title}的背景与动机",
        "ped": {
            "knowledge_type": "factual",
            "bloom_level": "remember",
            "difficulty_level": difficulty,
            "duration_min": time_per_node,
            "theory_tags": ["constructivism", "scaffolding"]
        },
        "present": {
            "presentation_mode": "narrative_with_visuals",
            "interaction_level": "low",
            "assessment_mode": "none",
            "visual_intent": f"通过实际案例引入{title}的重要性和应用场景",
            "presentation_guidance": {
                "visuals": ["timeline", "real_world_examples"],
                "interactions": ["click_to_explore"],
                "examples": ["历史背景", "现实应用"]
            }
        },
        "adapt": {
            "prerequisite_nodes": [],
            "next_nodes": [f"{lesson_id}-N02"],
            "adaptive_params": {
                "can_skip": False,
                "difficulty_adjustment": "none"
            }
        }
    })
    
    # 节点2: 概念讲解
    nodes.append({
        "node_id": f"{lesson_id}-N02",
        "node_type": "concept_explain",
        "kp": f"[KP02] {title}的核心原理",
        "ped": {
            "knowledge_type": "conceptual",
            "bloom_level": bloom_level,
            "difficulty_level": difficulty,
            "duration_min": time_per_node,
            "theory_tags": ["cognitive_load_theory"]
        },
        "present": {
            "presentation_mode": "step_by_step",
            "interaction_level": "medium",
            "assessment_mode": "formative_check",
            "visual_intent": f"详细讲解{title}的核心概念和工作原理",
            "presentation_guidance": {
                "visuals": ["concept_diagram", "flowchart", "animation"],
                "interactions": ["parameter_adjustment", "interactive_demo"],
                "examples": ["简单示例", "对比分析"]
            }
        },
        "adapt": {
            "prerequisite_nodes": [f"{lesson_id}-N01"],
            "next_nodes": [f"{lesson_id}-N03"] if node_count >= 3 else [],
            "adaptive_params": {
                "can_skip": False,
                "difficulty_adjustment": "based_on_assessment"
            }
        }
    })
    
    # 节点3: 案例演示（如果有3个节点）
    if node_count >= 3:
        nodes.append({
            "node_id": f"{lesson_id}-N03",
            "node_type": "example_walkthrough",
            "kp": f"[KP03] {title}的实际应用案例",
            "ped": {
                "knowledge_type": "procedural",
                "bloom_level": "apply",
                "difficulty_level": difficulty,
                "duration_min": time_per_node,
                "theory_tags": ["situated_learning"]
            },
            "present": {
                "presentation_mode": "guided_practice",
                "interaction_level": "high",
                "assessment_mode": "practice_tasks",
                "visual_intent": f"通过具体案例展示{title}的应用方法",
                "presentation_guidance": {
                    "visuals": ["step_by_step_demo", "data_visualization"],
                    "interactions": ["hands_on_practice", "parameter_exploration"],
                    "examples": ["完整案例", "常见问题解决"]
                }
            },
            "adapt": {
                "prerequisite_nodes": [f"{lesson_id}-N02"],
                "next_nodes": [],
                "adaptive_params": {
                    "can_skip": False,
                    "difficulty_adjustment": "based_on_performance"
                }
            }
        })
    
    # 生成边
    edges = []
    for i in range(len(nodes) - 1):
        edges.append({
            "from": nodes[i]["node_id"],
            "to": nodes[i+1]["node_id"]
        })
    
    # 构建完整的EduFlow规范
    eduflow_spec = {
        "lesson_id": lesson_id,
        "title": title,
        "metadata": {
            "created_at": datetime.now().isoformat(),
            "target_students": student_profile,
            "time_budget": time_budget,
            "node_count": len(nodes)
        },
        "nodes": nodes,
        "edges": edges
    }
    
    return eduflow_spec


def main():
    if len(sys.argv) < 2:
        print("Usage: python generate_lesson.py <input_file>", file=sys.stderr)
        sys.exit(1)
    
    input_file = sys.argv[1]
    
    # 读取输入
    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            input_data = json.load(f)
    except Exception as e:
        print(f"Error reading input file: {e}", file=sys.stderr)
        sys.exit(1)
    
    # 生成教案
    try:
        eduflow_spec = generate_mock_lesson(input_data)
    except Exception as e:
        print(f"Error generating lesson: {e}", file=sys.stderr)
        sys.exit(1)
    
    # 确保输出目录存在
    output_dir = Path(__file__).parent / 'output'
    output_dir.mkdir(exist_ok=True)
    
    # 写入输出
    output_file = output_dir / f"{eduflow_spec['lesson_id']}.json"
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(eduflow_spec, f, ensure_ascii=False, indent=2)
        print(f"Lesson generated successfully: {output_file}")
    except Exception as e:
        print(f"Error writing output file: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == '__main__':
    main()
