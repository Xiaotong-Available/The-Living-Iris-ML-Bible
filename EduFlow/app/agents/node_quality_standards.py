"""
节点类型与交互质量标准映射规则
基于质量评价报告，定义每种节点类型的最低交互标准
"""

from typing import Dict, List
from dataclasses import dataclass


@dataclass
class QualityStandard:
    """质量标准数据类"""
    node_type: str
    min_interactions: int  # 最少交互元素数
    required_features: List[str]  # 必须实现的功能
    recommended_templates: List[str]  # 推荐的交互模板
    quality_score_threshold: float  # 质量分数阈值（0-100）
    common_issues: List[str]  # 常见问题


class NodeQualityStandards:
    """节点质量标准管理器"""
    
    def __init__(self):
        self.standards = self._initialize_standards()
    
    def _initialize_standards(self) -> Dict[str, QualityStandard]:
        """初始化各节点类型的质量标准"""
        return {
            "intro": QualityStandard(
                node_type="intro",
                min_interactions=3,
                required_features=[
                    "场景切换或渐进式展开",
                    "动画或视觉吸引元素",
                    "反思或预测性提问",
                    "至少1个即时反馈机制"
                ],
                recommended_templates=["step_navigator", "multi_view_sync"],
                quality_score_threshold=75.0,
                common_issues=[
                    "仅有简单场景切换，缺少动画",
                    "交互过于简单，不吸引人",
                    "缺少引导性提问"
                ]
            ),
            
            "teaching": QualityStandard(
                node_type="teaching",
                min_interactions=4,
                required_features=[
                    "概念可视化（图、动画、示意图）",
                    "双向映射或联动高亮",
                    "费曼式'用自己话解释'输入框",
                    "即时检查题（至少1题）",
                    "正反例对比"
                ],
                recommended_templates=["bidirectional_mapping", "comparison_contrast", "multi_view_sync"],
                quality_score_threshold=85.0,
                common_issues=[
                    "缺少可视化元素",
                    "概念图未实现SVG连线",
                    "缺少交互式验证",
                    "正反例不够具体"
                ]
            ),
            
            "guided_practice": QualityStandard(
                node_type="guided_practice",
                min_interactions=5,
                required_features=[
                    "三段式结构（我做-我们做-你做）",
                    "拖拽排序或步骤匹配",
                    "步骤导航器",
                    "即时答案验证",
                    "详细反馈和解析"
                ],
                recommended_templates=["three_phase_practice", "drag_sort", "step_navigator"],
                quality_score_threshold=90.0,
                common_issues=[
                    "拖拽功能未实现或不完整",
                    "缺少'我们做'环节的引导",
                    "反馈过于简单，缺少详细解析",
                    "步骤间缺少逻辑连接"
                ]
            ),
            
            "independent_practice": QualityStandard(
                node_type="independent_practice",
                min_interactions=3,
                required_features=[
                    "完整的任务描述",
                    "输入验证",
                    "多维度评估反馈",
                    "提示系统（可选，但推荐）"
                ],
                recommended_templates=["drag_sort", "multi_view_sync"],
                quality_score_threshold=80.0,
                common_issues=[
                    "任务描述不够具体",
                    "缺少验证逻辑",
                    "反馈过于简单"
                ]
            ),
            
            "summary": QualityStandard(
                node_type="summary",
                min_interactions=4,
                required_features=[
                    "知识结构图（可交互）",
                    "概念节点可点击展开",
                    "回顾测试（至少2-3题）",
                    "反思提示",
                    "拓展资源链接"
                ],
                recommended_templates=["multi_view_sync", "comparison_contrast"],
                quality_score_threshold=85.0,
                common_issues=[
                    "知识图谱静态展示，缺少交互",
                    "SVG连线未实现",
                    "缺少测试环节",
                    "没有拓展内容"
                ]
            ),
            
            "assessment": QualityStandard(
                node_type="assessment",
                min_interactions=3,
                required_features=[
                    "至少3道题目",
                    "多种题型（选择、填空、开放）",
                    "准确的答案验证",
                    "详细的答案解析",
                    "得分统计"
                ],
                recommended_templates=["step_navigator"],
                quality_score_threshold=90.0,
                common_issues=[
                    "题目数量不足",
                    "答案验证不准确",
                    "缺少详细解析",
                    "没有得分反馈"
                ]
            )
        }
    
    def get_standard(self, node_type: str) -> QualityStandard:
        """获取指定节点类型的质量标准"""
        return self.standards.get(node_type, self._get_default_standard())
    
    def _get_default_standard(self) -> QualityStandard:
        """获取默认质量标准（用于未定义的节点类型）"""
        return QualityStandard(
            node_type="default",
            min_interactions=2,
            required_features=[
                "至少1个主要交互元素",
                "即时反馈机制"
            ],
            recommended_templates=[],
            quality_score_threshold=70.0,
            common_issues=[]
        )
    
    def generate_checklist(self, node_type: str) -> str:
        """生成节点类型的质量检查清单"""
        standard = self.get_standard(node_type)
        
        checklist = f"### {node_type.upper()} 节点质量检查清单\n\n"
        checklist += f"**最低交互元素数**: {standard.min_interactions}\n"
        checklist += f"**质量分数阈值**: {standard.quality_score_threshold}/100\n\n"
        
        checklist += "**必须实现的功能**:\n"
        for i, feature in enumerate(standard.required_features, 1):
            checklist += f"{i}. [ ] {feature}\n"
        
        checklist += f"\n**推荐的交互模板**: {', '.join(standard.recommended_templates)}\n\n"
        
        if standard.common_issues:
            checklist += "**常见问题（请避免）**:\n"
            for issue in standard.common_issues:
                checklist += f"- ⚠️ {issue}\n"
        
        return checklist
    
    def validate_node_features(self, node_type: str, implemented_features: List[str]) -> Dict:
        """验证节点是否满足质量标准"""
        standard = self.get_standard(node_type)
        
        # 检查必须实现的功能
        missing_features = []
        for required in standard.required_features:
            # 简化的关键词匹配
            keywords = required.lower().split()
            found = any(
                any(keyword in feature.lower() for keyword in keywords)
                for feature in implemented_features
            )
            if not found:
                missing_features.append(required)
        
        # 计算质量分数
        total_required = len(standard.required_features)
        implemented = total_required - len(missing_features)
        quality_score = (implemented / total_required * 100) if total_required > 0 else 0
        
        # 判断是否通过
        passed = (
            len(implemented_features) >= standard.min_interactions and
            quality_score >= standard.quality_score_threshold
        )
        
        return {
            "node_type": node_type,
            "passed": passed,
            "quality_score": quality_score,
            "interaction_count": len(implemented_features),
            "min_interactions": standard.min_interactions,
            "missing_features": missing_features,
            "recommendations": standard.recommended_templates
        }


# 节点类型与知识类型的最佳实践映射
NODE_KNOWLEDGE_BEST_PRACTICES = {
    ("intro", "fact"): {
        "description": "导入环节 + 事实类知识",
        "must_have": [
            "故事化场景引入",
            "时间线或事实卡片",
            "预测性提问"
        ],
        "reference_nodes": ["N01"],
        "min_quality": 75
    },
    
    ("teaching", "concept"): {
        "description": "教学环节 + 概念类知识",
        "must_have": [
            "概念图（带SVG连线）",
            "双向映射高亮",
            "正反例对比",
            "费曼式解释输入框"
        ],
        "reference_nodes": ["N03", "N05"],
        "min_quality": 90
    },
    
    ("teaching", "procedure"): {
        "description": "教学环节 + 程序类知识",
        "must_have": [
            "分步演示（带步骤导航）",
            "代码高亮和注释",
            "常见错误提示"
        ],
        "reference_nodes": ["N09"],
        "min_quality": 85
    },
    
    ("guided_practice", "procedure"): {
        "description": "引导练习 + 程序类知识",
        "must_have": [
            "三段式练习结构",
            "拖拽排序步骤",
            "即时验证",
            "详细反馈"
        ],
        "reference_nodes": ["N08"],
        "min_quality": 95
    },
    
    ("summary", "metacognition"): {
        "description": "总结环节 + 元认知类知识",
        "must_have": [
            "可交互的知识图谱",
            "回顾测试",
            "反思提示",
            "拓展资源"
        ],
        "reference_nodes": ["N12"],
        "min_quality": 85
    }
}


def get_best_practice(node_type: str, knowledge_type: str) -> Dict:
    """获取节点类型和知识类型组合的最佳实践"""
    key = (node_type, knowledge_type)
    if key in NODE_KNOWLEDGE_BEST_PRACTICES:
        return NODE_KNOWLEDGE_BEST_PRACTICES[key]
    
    # 返回通用标准
    return {
        "description": f"{node_type} + {knowledge_type}",
        "must_have": [
            "至少2个交互元素",
            "即时反馈机制"
        ],
        "reference_nodes": [],
        "min_quality": 70
    }


# 创建全局实例
quality_standards = NodeQualityStandards()


__all__ = [
    "QualityStandard",
    "NodeQualityStandards",
    "quality_standards",
    "NODE_KNOWLEDGE_BEST_PRACTICES",
    "get_best_practice"
]
