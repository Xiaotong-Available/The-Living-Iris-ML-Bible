"""
从学情分析报告中提取结构化的LearningContext数据
"""
from typing import Dict, Any, List
from pathlib import Path
import statistics

from app.models import LearningContext


def extract_learning_context_from_analysis(
    analysis_result: Dict[str, Any]
) -> LearningContext:
    """
    从analyze_learning_situation.py的分析结果中提取LearningContext
    
    Args:
        analysis_result: LearningAnalyzer.analyze_chapter()的返回值
        
    Returns:
        LearningContext对象
    """
    # 提取整体统计
    metadata = analysis_result.get('metadata', {})
    overall_perf = analysis_result.get('overall_performance', {})
    
    # 计算分数标准差（如果有原始分数数据）
    score_std = None
    # 注：这里需要访问原始分数列表，当前分析结果中没有包含，
    # 可以在LearningAnalyzer中添加或通过其他方式计算
    
    # 提取维度得分
    dim_scores = overall_perf.get('dimension_scores', {})
    
    # 提取知识点掌握情况
    knowledge_mastery_dict = {}
    knowledge_data = analysis_result.get('knowledge_mastery', {})
    for kp_name, kp_info in knowledge_data.get('knowledge_points', {}).items():
        knowledge_mastery_dict[kp_name] = kp_info['average_score']
    
    # 提取薄弱点
    weak_points_data = analysis_result.get('weak_points', {})
    weak_points = [
        kp for kp, score in knowledge_mastery_dict.items() 
        if score < 60
    ]
    
    # 提取常见误解和改进方向
    common_misconceptions = list(
        weak_points_data.get('common_misconceptions', {}).keys()
    )[:5]
    
    improvement_areas = list(
        weak_points_data.get('improvement_areas', {}).keys()
    )[:5]
    
    # 构建LearningContext
    return LearningContext(
        participation_rate=metadata.get('participation_rate'),
        average_score=overall_perf.get('average_score'),
        score_std=score_std,  # 待补充
        execution_score=dim_scores.get('execution_avg'),
        knowledge_score=dim_scores.get('knowledge_avg'),
        code_quality_score=dim_scores.get('code_quality_avg'),
        knowledge_mastery=knowledge_mastery_dict,
        weak_points=weak_points,
        common_misconceptions=common_misconceptions,
        improvement_areas=improvement_areas,
        ai_insights=None,  # 可以从AI分析中提取
    )


def extract_learning_context_from_chapter(
    chapter_name: str,
    data_file: str = "json_outputs/chapter_study_record_all.json"
) -> LearningContext:
    """
    从章节名称直接提取LearningContext
    
    Args:
        chapter_name: 章节名称
        data_file: 数据文件路径
        
    Returns:
        LearningContext对象
    """
    # 延迟导入避免循环依赖
    import sys
    from pathlib import Path
    
    # 动态导入LearningAnalyzer
    project_root = Path(__file__).parent.parent
    sys.path.insert(0, str(project_root))
    
    from analyze_learning_situation import LearningAnalyzer
    
    # 执行分析
    data_path = project_root / data_file
    if not data_path.exists():
        print(f"警告：数据文件不存在 {data_path}，返回空学情上下文")
        return LearningContext()
    
    analyzer = LearningAnalyzer(str(data_path), enable_llm=False)
    analysis = analyzer.analyze_chapter(chapter_name)
    
    if 'error' in analysis:
        print(f"警告：分析失败 - {analysis['error']}")
        return LearningContext()
    
    return extract_learning_context_from_analysis(analysis)


def create_sample_learning_context() -> LearningContext:
    """
    创建示例学情上下文（用于测试或无历史数据时）
    """
    return LearningContext(
        participation_rate=52.56,
        average_score=85.05,
        score_std=18.5,  # 假设值
        execution_score=81.79,
        knowledge_score=79.81,
        code_quality_score=69.3,
        knowledge_mastery={
            "手动验证计算": 40.0,
            "模型训练": 50.0,
            "统计模型": 55.0,
            "分类问题处理": 57.5,
            "线性回归": 72.0,
            "R²计算原理": 91.25,
            "模型评估指标": 84.02,
        },
        weak_points=["手动验证计算", "模型训练", "统计模型", "分类问题处理"],
        common_misconceptions=[
            "将线性回归应用于分类问题",
            "线性回归适用于分类问题（鸢尾花数据集本质是分类问题）",
            "使用线性回归处理分类问题（鸢尾花数据集是分类问题）",
        ],
        improvement_areas=[
            "异常处理和代码健壮性",
            "交叉验证技术",
            "分类问题与回归问题的区别",
            "机器学习模型选择原则",
        ],
        ai_insights="班级整体学习状态呈现显著的两极分化趋势。参与率较低，但参与学生的平均分较高。"
                   "代码质量是明显短板，普遍缺乏异常处理机制。将线性回归误用于分类问题是核心教学风险。",
    )


__all__ = [
    "extract_learning_context_from_analysis",
    "extract_learning_context_from_chapter",
    "create_sample_learning_context",
]
