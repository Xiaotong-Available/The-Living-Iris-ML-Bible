"""
节点展示工具函数 - 将技术字段转换为用户友好的展示格式
"""
from typing import Dict, Any, List, Optional
from ..models import EduFlowNode, DifficultyLevel, InteractionLevel


def get_user_friendly_difficulty(difficulty: DifficultyLevel) -> str:
    """将技术术语难度级别转换为自然语言"""
    mapping = {
        DifficultyLevel.intro: "入门",
        DifficultyLevel.core: "进阶", 
        DifficultyLevel.challenge: "挑战"
    }
    return mapping.get(difficulty, "未知")


def get_user_friendly_interaction(interaction_level: InteractionLevel) -> str:
    """将交互级别转换为自然语言描述"""
    mapping = {
        InteractionLevel.none: "观看",
        InteractionLevel.low: "轻度互动（点击查看）",
        InteractionLevel.medium: "适度互动（操作观察）",
        InteractionLevel.high: "深度互动（动手实践）"
    }
    return mapping.get(interaction_level, "未知")


def get_user_visible_fields(node: EduFlowNode) -> Dict[str, Any]:
    """
    提取用户可见字段，隐藏技术实现细节
    
    Returns:
        包含用户友好信息的字典，适合前端直接展示
    """
    return {
        # 基础信息
        "node_id": node.node_id,
        "title": node.title,
        "duration_min": node.duration_min,
        "difficulty": get_user_friendly_difficulty(node.difficulty_level),
        
        # 学习价值
        "knowledge_point": node.knowledge_point,
        "learning_goal": node.learning_goal,
        "reveal_rule": node.reveal_rule,
        
        # 内容预览
        "what_you_see": node.what_you_see or [],
        "what_you_do": {
            "action": node.what_you_do.action if node.what_you_do else "",
            "observe": node.what_you_do.observe if node.what_you_do else "",
            "explore": node.what_you_do.explore if node.what_you_do else None
        } if node.what_you_do else None,
        
        # 依赖关系
        "prerequisites": [
            _extract_knowledge_point_name(kp) 
            for kp in node.prerequisite_nodes
        ] if node.prerequisite_nodes else [],
        
        # 交互程度（转换为自然语言）
        "interaction_description": get_user_friendly_interaction(node.interaction_level),
    }


def get_hidden_technical_fields(node: EduFlowNode) -> Dict[str, Any]:
    """
    提取技术实现字段，仅供后端/Agent使用
    
    Returns:
        包含技术字段的字典
    """
    return {
        "knowledge_type": node.knowledge_type.value,
        "bloom_level": node.bloom_level.value,
        "presentation_mode": node.presentation_mode.value,
        "interaction_level": node.interaction_level.value,
        "assessment_mode": node.assessment_mode.value,
        "theory_tags": node.theory_tags,
        "agent_hooks": {
            "html_agent": node.agent_hooks.html_agent,
            "markdown_agent": node.agent_hooks.markdown_agent
        },
        "visual_intent": node.visual_intent,
        "html_layout_hint": node.html_layout_hint,
        "presentation_guidance": node.presentation_guidance
    }


def format_node_for_display(node: EduFlowNode) -> Dict[str, Any]:
    """
    格式化节点为完整的展示格式（包含用户可见和技术字段）
    
    Returns:
        包含 user_info 和 _internal 两层的字典
    """
    return {
        "user_info": get_user_visible_fields(node),
        "_internal": get_hidden_technical_fields(node)
    }


def _extract_knowledge_point_name(node_id_or_kp: str) -> str:
    """
    从节点ID或知识点字符串中提取知识点名称
    
    Examples:
        "[KP01] PageRank基本原理" -> "PageRank基本原理"
        "L1-N01" -> "L1-N01"  # 如果无法提取，返回原值
    """
    if "]" in node_id_or_kp:
        return node_id_or_kp.split("]", 1)[1].strip()
    return node_id_or_kp


def generate_node_card_markdown(node: EduFlowNode) -> str:
    """
    生成节点卡片的 Markdown 展示格式
    
    Returns:
        适合直接渲染的 Markdown 字符串
    """
    user_info = get_user_visible_fields(node)
    
    lines = [
        f"# {user_info['title']}",
        "",
        f"⏱️  **预计时长**: {user_info['duration_min']} 分钟  |  💡 **难度**: {user_info['difficulty']}",
        "",
    ]
    
    # 学习目标
    if user_info['learning_goal']:
        lines.extend([
            "## 📍 你会学到",
            user_info['learning_goal'],
            "",
        ])
    
    # 核心规则
    if user_info['reveal_rule']:
        lines.extend([
            "## 💡 核心规则",
            user_info['reveal_rule'],
            "",
        ])
    
    # 可视化内容
    if user_info['what_you_see']:
        lines.extend([
            "## 👁️ 你会看到",
            *[f"- {item}" for item in user_info['what_you_see']],
            "",
        ])
    
    # 交互操作
    if user_info['what_you_do']:
        what_you_do = user_info['what_you_do']
        lines.extend([
            "## 🎮 你会做什么",
            f"**操作**: {what_you_do['action']}",
            "",
            f"**观察**: {what_you_do['observe']}",
            "",
        ])
        if what_you_do.get('explore'):
            lines.extend([
                f"**探索**: {what_you_do['explore']}",
                "",
            ])
    
    # 前置要求
    if user_info['prerequisites']:
        lines.extend([
            "## 📚 前置要求",
            *[f"- {prereq}" for prereq in user_info['prerequisites']],
            "",
        ])
    
    return "\n".join(lines)


# 导出所有函数
__all__ = [
    "get_user_friendly_difficulty",
    "get_user_friendly_interaction",
    "get_user_visible_fields",
    "get_hidden_technical_fields",
    "format_node_for_display",
    "generate_node_card_markdown"
]
