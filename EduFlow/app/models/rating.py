"""评分问卷数据模型"""
from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime


class LessonRatingSubmission(BaseModel):
    """教案评分提交"""
    lesson_id: str
    user_email: Optional[str] = None
    
    # 版本信息（A/B Test）
    version_type: Literal["eduflow", "baseline"] = "eduflow"
    dsl_version: str = "v2"
    agent_version: str = "v2"
    
    # Q1: DSL表示形式优势（工作流 vs 文本）
    q1_structure_clarity: Literal[1, 2, 3, 4, 5] = Field(
        description="结构清晰度：1=非常不清晰, 5=非常清晰"
    )
    q1_comment: Optional[str] = Field(None, max_length=200)
    
    # Q2: 学情调控可见度（ZPD）
    q2_adaptive_visible: Literal[1, 2, 3, 4, 5] = Field(
        description="学情适应性：1=完全看不出, 5=非常明显"
    )
    q2_comment: Optional[str] = Field(None, max_length=200)
    
    # Q3: 交互组件实用性
    q3_interaction_useful: Literal[1, 2, 3, 4, 5] = Field(
        description="交互组件实用性：1=完全不实用, 5=非常实用"
    )
    q3_comment: Optional[str] = Field(None, max_length=200)
    
    # Q4: 整体满意度
    q4_overall_satisfaction: Literal[1, 2, 3, 4, 5] = Field(
        description="整体满意度：1=非常不满意, 5=非常满意"
    )
    
    # Q5: 是否愿意使用
    q5_would_use: Literal["yes", "maybe", "no"] = Field(
        description="是否愿意在实际教学中使用"
    )
    
    # Q6: 开放反馈
    q6_general_feedback: Optional[str] = Field(None, max_length=500)
    
    # 元数据
    submitted_at: datetime = Field(default_factory=datetime.now)


class LessonRatingResponse(BaseModel):
    """评分响应"""
    success: bool
    rating_id: str
    message: str


# 问卷题目配置
RATING_QUESTIONS = {
    "q1": {
        "title": "Q1. 教学流程的结构清晰度",
        "description": "这份教案的整体结构和教学流程，您觉得清晰易懂吗？",
        "type": "scale",
        "scale_labels": {
            1: "非常不清晰",
            2: "不太清晰",
            3: "一般",
            4: "比较清晰",
            5: "非常清晰"
        },
        "purpose": "证明DSL工作流表示的优势"
    },
    "q2": {
        "title": "Q2. 学情适应性的体现",
        "description": "这份教案针对不同学生水平的差异化设计，您觉得明显吗？",
        "type": "scale",
        "scale_labels": {
            1: "完全看不出",
            2: "不太明显",
            3: "有一些",
            4: "比较明显",
            5: "非常明显"
        },
        "purpose": "证明ZPD认知区间调控的价值"
    },
    "q3": {
        "title": "Q3. 交互组件的实用性",
        "description": "教案中设计的交互式教学活动，您觉得对学生学习有帮助吗？",
        "type": "scale",
        "scale_labels": {
            1: "完全没帮助",
            2: "帮助不大",
            3: "有一些帮助",
            4: "比较有帮助",
            5: "非常有帮助"
        },
        "purpose": "证明交互组件的教学价值"
    },
    "q4": {
        "title": "Q4. 整体满意度",
        "description": "综合来看，您对这份教案的整体质量满意吗？",
        "type": "scale",
        "scale_labels": {
            1: "非常不满意",
            2: "不太满意",
            3: "一般",
            4: "比较满意",
            5: "非常满意"
        },
        "purpose": "整体评价"
    },
    "q5": {
        "title": "Q5. 实际使用意愿",
        "description": "如果条件允许，您是否愿意在实际教学中使用类似的教案设计？",
        "type": "choice",
        "choices": {
            "yes": "愿意，我觉得很有价值",
            "maybe": "可能会用，需要进一步了解",
            "no": "不太愿意，我更倾向传统方式"
        },
        "purpose": "行为意向"
    },
    "q6": {
        "title": "Q6. 您的建议和意见（可选）",
        "description": "您觉得这份教案有什么特别好的地方？或者有什么可以改进的？",
        "type": "text",
        "max_length": 500,
        "optional": True,
        "purpose": "收集定性反馈"
    }
}


__all__ = [
    "LessonRatingSubmission",
    "LessonRatingResponse",
    "RATING_QUESTIONS"
]
