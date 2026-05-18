"""
教案文档生成Agent
基于 lesson_plan.json (DSL) 调用LLM生成详细的、可直接使用的教案文档
"""

from typing import Dict, Any, List, Optional
import json

from ..config import Settings, get_settings
from ..llm import LLMClient
from ..models import EduFlowNode


LESSON_PLAN_DOC_SYSTEM_PROMPT = """
你是一位经验丰富的教学设计专家和教案编写专家，擅长将结构化的教学设计转化为详细、实用、可直接使用的教案文档。

你的任务是基于提供的教学设计DSL（EduFlow Node序列），生成一份完整的、符合教学规范的教案文档。

【核心原则】
1. **实用性优先**：教案应该让任何教师拿到后都能直接上课，包含详细的教学步骤、教师指导语、学生活动设计
2. **理论支撑**：每个教学环节都要说明教学理论依据，如建构主义、最近发展区、认知负荷理论等
3. **可视化友好**：充分利用DSL中的visual_intent、presentation_mode等信息，设计具体的视觉呈现方案
4. **互动性强**：设计具体的师生互动、生生互动环节，包括提问、讨论、练习等
5. **评估完整**：为每个环节设计评估方式，包括形成性评估和总结性评估

【输出要求】
生成的教案文档应包含以下部分：

## 1. 课程概述
- 课程名称、编号
- 教学对象、课时安排
- 课程整体设计思路（基于DSL的整体结构分析）
- 教学目标（知识与技能、过程与方法、情感态度价值观）
- 重点难点分析
- 如果采用ZPD调控，说明学情适配策略

## 2. 教学准备
- 教学资源清单（PPT、视频、案例、数据集等）
- 技术环境要求
- 学生预习任务

## 3. 详细教学过程
为每个教学节点生成：

### 节点X：[标题]
**【时长】** X分钟
**【教学目标】** 具体、可测量的目标
**【教学内容】** 详细的知识点讲解大纲

**【教学步骤】**
1. 教师活动：
   - 具体做什么（如"播放XX视频"、"展示XX案例"）
   - 说什么（提供关键的教师指导语）
   - 为什么这样做（教学理论依据）

2. 学生活动：
   - 学生需要做什么
   - 预期学习成果
   - 可能遇到的困难及应对策略

3. 师生互动：
   - 提问设计（至少2-3个问题）
   - 讨论话题
   - 反馈机制

**【可视化设计】** 基于presentation_mode和visual_intent，设计具体的呈现方案
**【评估方式】** 如何检查学生是否达成目标
**【时间分配】** 各环节的具体时间

## 4. 板书设计
整理课程的关键概念、公式、框架

## 5. 教学反思与改进
- 可能的教学难点及应对
- 差异化教学建议
- 课后拓展建议

【重要】
- 所有内容必须具体、可操作，避免空泛的描述
- 提供具体的教师指导语（用引号标注）
- 设计具体的问题、案例、活动
- 如果DSL中有adaptive_params，要在教案中体现差异化教学策略
"""


NODE_DETAIL_PROMPT_TEMPLATE = """
请为以下教学节点生成详细的教学实施方案：

节点信息：
```json
{node_json}
```

请生成包含以下内容的详细教学方案：

1. **教学目标**（基于bloom_level和learning_goal，具体化）
2. **教学步骤**（3-5个具体步骤，每步包括教师活动、学生活动、时间分配）
3. **教师指导语**（至少3句关键的课堂用语）
4. **学生活动设计**（具体的任务、讨论题、练习题）
5. **可视化呈现方案**（基于presentation_mode: {presentation_mode}）
6. **互动设计**（2-3个具体的师生互动环节）
7. **评估方式**（如何检查学生掌握情况）
8. **差异化建议**（如何照顾不同层次学生）

{zpd_instruction}

请用Markdown格式输出，内容要详细、具体、可操作。
"""


class LessonPlanDocumentAgent:
    """教案文档生成Agent"""
    
    def __init__(self, settings: Optional[Settings] = None, llm_client: Optional[LLMClient] = None):
        self.settings = settings or get_settings()
        self.llm_client = llm_client or LLMClient(self.settings)
    
    def generate_complete_document(self, lesson_plan: Dict[str, Any]) -> str:
        """
        生成完整的教案文档（纲领性文件，给老师看）
        
        Args:
            lesson_plan: lesson_plan.json的内容（字典格式）
        
        Returns:
            完整的Markdown格式教案文档
        """
        print("\n📖 开始生成教案文档（纲领性文件）...")
        print("   提示：教案是给老师看的整体规划，不是逐节点的详细材料\n")
        
        # 一次性生成整个教案
        print("  正在调用LLM生成完整教案...")
        document = self._generate_complete_lesson_plan(lesson_plan)
        
        print("✅ 教案文档生成完成！\n")
        return document
    
    def _generate_complete_lesson_plan(self, lesson_plan: Dict[str, Any]) -> str:
        """一次性生成完整的教案文档（纲领性）"""
        nodes = lesson_plan.get('nodes', [])
        total_duration = sum(node.get('duration_min', 0) for node in nodes)
        has_zpd = any(node.get('adaptive_params') for node in nodes)
        
        # 构建节点详细信息
        node_details = []
        for idx, node in enumerate(nodes, 1):
            detail = f"""
节点{idx}：
- 节点ID: {node.get('node_id', 'N/A')}
- 标题: {node.get('title', 'N/A')}
- 知识点: {node.get('knowledge_point', 'N/A')}
- 知识类型: {node.get('knowledge_type', 'N/A')}
- 时长: {node.get('duration_min', 0)}分钟
- 节点类型: {node.get('node_type', 'N/A')}
- 认知层次: {node.get('bloom_level', 'N/A')}
- 学习目标: {node.get('learning_goal', 'N/A')}
- 呈现方式: {node.get('presentation_mode', 'N/A')}
- 可视化意图: {node.get('visual_intent', 'N/A')[:100] if node.get('visual_intent') else 'N/A'}
"""
            node_details.append(detail.strip())
        
        # 收集知识点
        knowledge_points = list(set([n.get('knowledge_point', '') for n in nodes if n.get('knowledge_point')]))[:8]
        
        prompt = f"""
你是教学设计专家。请基于以下教学设计DSL，生成一份**纲领性教案文档**（给老师看，不是给学生的详细材料）。

**课程信息**
- 课程名称：{lesson_plan['lesson_title']}
- 课程编号：{lesson_plan['lesson_id']}
- 总时长：{total_duration}分钟
- 教学节点数：{len(nodes)}个
- 是否ZPD调控：{'是' if has_zpd else '否'}
- 涉及知识点：{', '.join(knowledge_points)}

**详细节点信息**
{chr(10).join(node_details)}

请生成完整的教案文档（约2500-3500字，Markdown格式）：

# {lesson_plan['lesson_title']} - 教案

## 一、教学基本信息
- 授课对象
- 课时安排
- 教学目标（知识与技能、过程与方法、情感态度价值观）
- 教学重点与难点

## 二、教学设计思路
（分析整体教学流程的逻辑：为什么这样安排？如何体现教学理论？{f"如何利用学情数据进行ZPD调控？" if has_zpd else ""}）

## 三、教学准备
- 教学资源（PPT、视频、数据集、案例等）
- 技术环境
- 学生预习要求

## 四、教学过程安排

（详细列出{len(nodes)}个教学节点，每个节点包含序号、节点ID、知识点、时长、认知层次、教学活动要点）

按照以下格式逐一描述每个节点：

### 节点1：[节点标题] ({len(nodes)}个节点中的第1个)
- **节点ID**: ...
- **知识点**: [具体知识点名称]
- **时长**: X分钟
- **节点类型**: intro/teaching/practice/summary等
- **认知层次**: remember/understand/apply/analyze等
- **教学内容**: （该节点要讲解的核心内容，2-3句话）
- **教学方法**: （如案例导入、讲授、演示、练习等）
- **师生活动**:
  - 教师：...（教师做什么）
  - 学生：...（学生做什么）
- **过渡语**: （如何自然过渡到下一个节点）

### 节点2：[节点标题]
...（继续列出所有节点）

**示例**（节点1的参考格式）：

### 节点1：客户细分应用场景导入（10个节点中的第1个）
- **节点ID**: L1-S1
- **知识点**: [KP06] 客户细分应用
- **时长**: 5分钟
- **节点类型**: intro（课程导入）
- **认知层次**: remember（记忆层次）
- **教学内容**: 通过"咖啡店老板的困惑"案例，引出客户细分的实际需求。让学生理解为什么需要对客户进行分类，以及客户细分在商业中的价值。
- **教学方法**: 案例导入法、情境教学法
- **师生活动**:
  - 教师：播放视频或展示情境卡片，介绍咖啡店老板面临的问题（顾客需求多样，营销效果差），引导学生思考"如何识别不同类型的顾客"
  - 学生：观看案例，小组讨论2分钟，列举至少2-3种不同的顾客类型（如常客、新客、高消费、低消费等）
- **过渡语**: "刚才大家已经识别出了不同的顾客类型，但如果有成百上千个顾客，我们该如何科学地对他们进行分类呢？这就需要用到我们今天要学习的聚类技术..."

**要求**：
1. **完整性**: 必须逐一列出所有{len(nodes)}个节点，不能省略或合并
2. **详细性**: 每个节点的知识点、教学内容要具体明确（参考上面的示例格式）
3. **可操作性**: 师生活动要具体可操作，给出明确的行动指令
4. **连贯性**: 每个节点结尾要有"过渡语"，说明如何自然过渡到下一个节点
5. **完全对应**: 严格按照上面提供的{len(nodes)}个详细节点信息进行描述，不要遗漏任何节点

## 五、板书设计
（描述板书布局：核心概念、公式、框架图等）

## 六、教学评估
- 形成性评估方式
- 总结性评估方式
- 评估标准

## 七、教学反思与改进
- 可能的教学难点及应对
- 差异化教学建议
- 课后拓展方向

---

要求：
1. **纲领性**：面向老师，强调整体设计逻辑和关键要点，不需要逐节点详细步骤
2. **可操作**：时间分配、活动安排要具体
3. **理论支撑**：体现教学理论（如建构主义、认知负荷等）
4. **简洁明了**：避免冗长，突出重点
"""
        
        response = self.llm_client.chat_completion(
            LESSON_PLAN_DOC_SYSTEM_PROMPT,
            prompt,
            model=self.settings.planner_model,
        )
        
        return response
    
    def _generate_overview(self, lesson_plan: Dict[str, Any]) -> str:
        """生成课程概述部分"""
        nodes = lesson_plan.get('nodes', [])
        total_duration = sum(node.get('duration_min', 0) for node in nodes)
        has_zpd = any(node.get('adaptive_params') for node in nodes)
        
        # 收集关键信息（简化）
        knowledge_points = list(set([n.get('knowledge_point', '') for n in nodes if n.get('knowledge_point')]))[:5]
        
        # 简化的提示词
        prompt = f"""
基于以下信息生成课程概述：

课程：{lesson_plan['lesson_title']}
时长：{total_duration}分钟，{len(nodes)}个节点
知识点：{', '.join(knowledge_points)}

请生成（Markdown格式，约500字）：

## 一、课程概述
- 教学对象与课时
- 设计思路
- 教学目标（知识技能、过程方法、情感态度）
- 重点难点（各2-3个）
{f"- 学情适配策略（ZPD调控）" if has_zpd else ""}

## 二、教学准备
- 教学资源清单
- 技术环境要求
- 学生预习任务

要求：简洁、具体、可操作。
"""
        
        response = self.llm_client.chat_completion(
            LESSON_PLAN_DOC_SYSTEM_PROMPT,
            prompt,
            model=self.settings.planner_model,  # 使用planner_model
        )
        
        return response
    
    def _generate_teaching_process(self, nodes: List[Dict[str, Any]]) -> str:
        """生成详细教学过程"""
        sections = ["## 三、详细教学过程\n"]
        
        for idx, node in enumerate(nodes, 1):
            print(f"    [{idx}/{len(nodes)}] 生成节点 '{node.get('title', 'N/A')[:30]}' 的教学方案...", end='', flush=True)
            
            node_detail = self._generate_node_detail(node, idx)
            sections.append(node_detail)
            sections.append("\n---\n")
            
            print(" ✓")
        
        return "\n".join(sections)
    
    def _generate_node_detail(self, node: Dict[str, Any], index: int) -> str:
        """生成单个节点的详细教学方案"""
        
        # 准备ZPD相关的指令
        zpd_instruction = ""
        adaptive = node.get('adaptive_params')
        if adaptive:
            zpd_instruction = f"""
【重要】本节点采用ZPD（最近发展区）调控：
- 脚手架级别：{adaptive.get('scaffolding_level', 'medium')}
- 难度已调整：{'是' if adaptive.get('target_difficulty_adjusted') else '否'}
- 针对误解：{adaptive.get('misconception_addressed', '无')}
- 掌握度阈值：{adaptive.get('mastery_threshold', 'N/A')}

请在教学方案中体现差异化教学策略，根据脚手架级别调整支持力度。
"""
        
        prompt = NODE_DETAIL_PROMPT_TEMPLATE.format(
            node_json=json.dumps(node, ensure_ascii=False, indent=2),
            presentation_mode=node.get('presentation_mode', 'N/A'),
            zpd_instruction=zpd_instruction
        )
        
        response = self.llm_client.chat_completion(
            LESSON_PLAN_DOC_SYSTEM_PROMPT,
            prompt,
            model=self.settings.planner_model,  # 使用planner_model
        )
        
        # 添加节点标题
        node_section = f"""### 第{index}节：{node.get('title', '未命名节点')}

**时长**: {node.get('duration_min', 0)}分钟 | **节点类型**: {node.get('node_type')} | **认知层次**: {node.get('bloom_level')}

{response}
"""
        
        return node_section
    
    def _generate_blackboard_design(self, lesson_plan: Dict[str, Any]) -> str:
        """生成板书设计"""
        nodes = lesson_plan.get('nodes', [])
        knowledge_points = [n.get('knowledge_point', '') for n in nodes if n.get('knowledge_point')]
        
        prompt = f"""
基于课程 {lesson_plan['lesson_title']} 设计板书方案（约200字）：

知识点：{', '.join(knowledge_points[:5])}

请生成：
## 四、板书设计
- 主板书（核心概念、公式、框架）
- 辅助板书（关键步骤、注意事项）

要求：简洁清晰，用列表或表格呈现。
"""
        
        response = self.llm_client.chat_completion(
            LESSON_PLAN_DOC_SYSTEM_PROMPT,
            prompt,
            model=self.settings.planner_model,  # 使用planner_model
        )
        
        return response
    
    def _generate_reflection(self, lesson_plan: Dict[str, Any]) -> str:
        """生成教学反思与改进建议"""
        nodes = lesson_plan.get('nodes', [])
        has_zpd = any(node.get('adaptive_params') for node in nodes)
        
        prompt = f"""
基于课程 {lesson_plan['lesson_title']}（{len(nodes)}节点，{'ZPD调控' if has_zpd else '常规模式'}）生成教学反思（约400字）：

## 五、教学反思与改进
- 教学难点及应对（3个）
- 差异化教学建议
- 课后拓展建议
- 教学效果评估方案

要求：具体可操作。
"""
        
        response = self.llm_client.chat_completion(
            LESSON_PLAN_DOC_SYSTEM_PROMPT,
            prompt,
            model=self.settings.planner_model,  # 使用planner_model
        )
        
        return response


__all__ = ["LessonPlanDocumentAgent"]
