"""Baseline Agent - 生成传统文本教案（用于A/B Test对比）"""
from typing import Dict, Any
from ..models import PlanLessonRequest, LessonPlan, EduFlowNode


BASELINE_SYSTEM_PROMPT = """你是一位经验丰富的教学设计专家。

请为给定的课程主题生成一份**传统格式的文本教案**。

## 要求

1. **结构清晰**：包含教学目标、教学重难点、教学过程、板书设计等标准章节
2. **详细具体**：每个环节都要有详细的教学活动描述
3. **符合惯例**：使用教师熟悉的教案写作格式
4. **纯文本**：不包含特殊的交互设计或可视化元素

## 输出格式（JSON）

```json
{
  "title": "课程标题",
  "duration_min": 总时长（分钟）,
  "teaching_objectives": [
    "教学目标1",
    "教学目标2"
  ],
  "key_points": ["重点1", "重点2"],
  "difficult_points": ["难点1", "难点2"],
  "teaching_process": [
    {
      "stage": "导入环节",
      "duration_min": 5,
      "content": "具体教学活动描述...",
      "teacher_activity": "教师做什么...",
      "student_activity": "学生做什么..."
    },
    {
      "stage": "讲授新课",
      "duration_min": 20,
      "content": "...",
      "teacher_activity": "...",
      "student_activity": "..."
    }
  ],
  "homework": "课后作业内容",
  "board_design": "板书设计说明"
}
```

## 注意

- 这是传统教案格式，**不需要考虑交互组件或可视化**
- 以教师为中心的讲授为主
- 学生活动主要是听讲、练习、讨论
- 适合打印后直接使用
"""


class BaselinePlannerAgent:
    """基线Agent - 生成传统文本教案"""
    
    def __init__(self):
        self.agent_type = "baseline"
    
    def plan_lesson(self, request: PlanLessonRequest) -> LessonPlan:
        """生成传统文本教案"""
        
        # 准备用户输入
        user_message = self._prepare_user_content(request)
        
        # 调用LLM
        response_text = self._call_llm(BASELINE_SYSTEM_PROMPT, user_message)
        
        # 解析响应
        import json
        import re
        
        # 提取JSON
        json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
        if json_match:
            lesson_data = json.loads(json_match.group())
        else:
            # Fallback
            lesson_data = self._create_fallback_lesson(request)
        
        # 转换为统一格式（兼容EduFlow结构）
        lesson_plan = self._convert_to_lesson_plan(lesson_data, request)
        
        return lesson_plan
    
    def _prepare_user_content(self, request: PlanLessonRequest) -> str:
        """准备用户输入"""
        
        content = f"""
【课程信息】
- 课程标题：{request.lesson_title}
- 课程大纲：{request.lesson_outline}
- 总时长：{request.time_budget_min}分钟
"""
        
        if request.knowledge_points:
            content += f"\n- 知识点：{', '.join(request.knowledge_points)}"
        
        if request.target_students:
            content += f"\n- 目标学生：{request.target_students}"
        
        content += "\n\n请生成一份详细的传统格式教案。"
        
        return content
    
    def _call_llm(self, system_prompt: str, user_message: str) -> str:
        """调用LLM"""
        try:
            from ..config import get_settings
            settings = get_settings()
            
            if settings.zhipu_api_key:
                from zhipuai import ZhipuAI
                client = ZhipuAI(api_key=settings.zhipu_api_key)
                
                response = client.chat.completions.create(
                    model=settings.planner_model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    temperature=0.7,
                    max_tokens=16384,  # 提升到最大值，防止被截断
                    timeout=60
                )
                
                return response.choices[0].message.content
        except Exception as e:
            print(f"⚠️ Baseline LLM调用失败: {e}")
        
        return ""
    
    def _convert_to_lesson_plan(self, lesson_data: Dict[str, Any], request: PlanLessonRequest) -> LessonPlan:
        """转换为统一的LessonPlan格式"""
        
        # 将传统教案的教学过程转换为节点
        nodes = []
        for idx, stage in enumerate(lesson_data.get('teaching_process', []), 1):
            node = EduFlowNode(
                node_id=f"S{idx:02d}",
                title=stage.get('stage', f'阶段{idx}'),
                duration_min=stage.get('duration_min', 10),
                learning_goal=stage.get('content', ''),
                knowledge_point=stage.get('teacher_activity', ''),
                bloom_level='understand',
                difficulty_level='medium',
                interaction_type='lecture',  # 传统讲授
                manipulated_vars=[],
                observed_vars=[],
                reveal_rule=stage.get('content', ''),
                requires=[],
                layout_schema='single_column',
                agent_hooks={
                    'html_agent': None,  # 不生成交互组件
                    'markdown_agent': 'markdown'
                }
            )
            nodes.append(node)
        
        # 创建LessonPlan
        lesson_plan = LessonPlan(
            lesson_id=request.lesson_id,
            lesson_title=lesson_data.get('title', request.lesson_title),
            lesson_outline=request.lesson_outline,
            target_students=request.target_students or '通用',
            time_budget_min=lesson_data.get('duration_min', request.time_budget_min),
            nodes=nodes,
            metadata={
                'teaching_objectives': lesson_data.get('teaching_objectives', []),
                'key_points': lesson_data.get('key_points', []),
                'difficult_points': lesson_data.get('difficult_points', []),
                'homework': lesson_data.get('homework', ''),
                'board_design': lesson_data.get('board_design', ''),
                'version_type': 'baseline',
                'agent_type': 'baseline_planner'
            }
        )
        
        return lesson_plan
    
    def _create_fallback_lesson(self, request: PlanLessonRequest) -> Dict[str, Any]:
        """创建fallback教案"""
        return {
            "title": request.lesson_title,
            "duration_min": request.time_budget_min,
            "teaching_objectives": [
                "理解核心概念",
                "掌握基本方法",
                "能够应用所学知识"
            ],
            "key_points": ["核心概念", "关键方法"],
            "difficult_points": ["抽象理解", "实际应用"],
            "teaching_process": [
                {
                    "stage": "导入",
                    "duration_min": 5,
                    "content": "通过案例引入主题",
                    "teacher_activity": "展示案例，提出问题",
                    "student_activity": "观察思考，讨论"
                },
                {
                    "stage": "讲授新课",
                    "duration_min": request.time_budget_min - 15,
                    "content": "详细讲解核心知识点",
                    "teacher_activity": "讲解、示范、板书",
                    "student_activity": "听讲、记笔记、提问"
                },
                {
                    "stage": "练习巩固",
                    "duration_min": 8,
                    "content": "课堂练习题",
                    "teacher_activity": "布置练习，巡视指导",
                    "student_activity": "完成练习，互相讨论"
                },
                {
                    "stage": "总结",
                    "duration_min": 2,
                    "content": "回顾重点，布置作业",
                    "teacher_activity": "总结要点，布置作业",
                    "student_activity": "回顾反思，记录作业"
                }
            ],
            "homework": "完成课后习题1-5题",
            "board_design": "分三栏：概念定义、关键步骤、例题"
        }


__all__ = ['BaselinePlannerAgent']
