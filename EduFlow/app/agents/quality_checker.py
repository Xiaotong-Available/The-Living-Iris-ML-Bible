"""
HTML质量检查Agent
验证生成的HTML是否符合质量标准
"""

import re
from typing import Dict, List, Tuple
from dataclasses import dataclass

from ..models import EduFlowNode
from .node_quality_standards import quality_standards


@dataclass
class QualityCheckResult:
    """质量检查结果"""
    passed: bool
    score: float  # 0-100
    node_id: str
    node_type: str
    issues: List[str]
    warnings: List[str]
    suggestions: List[str]
    detailed_checks: Dict[str, bool]


class HTMLQualityChecker:
    """HTML质量检查器"""
    
    def __init__(self):
        self.checks = {
            "css_reference": self._check_css_reference,
            "interaction_count": self._check_interaction_count,
            "function_completeness": self._check_function_completeness,
            "feedback_mechanism": self._check_feedback_mechanism,
            "code_quality": self._check_code_quality,
            "content_quality": self._check_content_quality,
            "drag_functionality": self._check_drag_functionality,
        }
    
    def check_html(self, html: str, node: EduFlowNode) -> QualityCheckResult:
        """检查HTML质量"""
        issues = []
        warnings = []
        suggestions = []
        detailed_checks = {}
        
        # 执行所有检查
        for check_name, check_func in self.checks.items():
            try:
                passed, messages = check_func(html, node)
                detailed_checks[check_name] = passed
                
                if not passed:
                    issues.extend([msg for msg in messages if msg.startswith("❌")])
                    warnings.extend([msg for msg in messages if msg.startswith("⚠️")])
                    suggestions.extend([msg for msg in messages if msg.startswith("💡")])
            except Exception as e:
                detailed_checks[check_name] = False
                warnings.append(f"⚠️ 检查 {check_name} 时出错: {str(e)}")
        
        # 计算质量分数
        passed_checks = sum(1 for v in detailed_checks.values() if v)
        total_checks = len(detailed_checks)
        score = (passed_checks / total_checks * 100) if total_checks > 0 else 0
        
        # 获取节点质量标准
        standard = quality_standards.get_standard(node.node_type.value)
        passed = score >= standard.quality_score_threshold and len(issues) == 0
        
        return QualityCheckResult(
            passed=passed,
            score=score,
            node_id=node.node_id,
            node_type=node.node_type.value,
            issues=issues,
            warnings=warnings,
            suggestions=suggestions,
            detailed_checks=detailed_checks
        )
    
    def _check_css_reference(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查是否引用了公共CSS"""
        messages = []
        
        # 检查是否有公共CSS引用
        has_common_css = 'common_styles.css' in html or 'href="../templates/common_styles.css"' in html
        
        # 检查是否有重复的基础样式定义
        redundant_styles = []
        if 'body {' in html and 'background: linear-gradient' in html:
            redundant_styles.append("body背景样式")
        if '.edu-node {' in html:
            redundant_styles.append(".edu-node样式")
        if '.node-header {' in html and 'background: linear-gradient' in html:
            redundant_styles.append(".node-header样式")
        if '.btn-primary {' in html and 'background: linear-gradient' in html:
            redundant_styles.append(".btn-primary样式")
        
        if not has_common_css:
            messages.append("⚠️ 未引用公共CSS文件（common_styles.css）")
        
        if redundant_styles:
            messages.append(f"❌ 发现重复的基础样式定义: {', '.join(redundant_styles)}")
            messages.append("💡 应该引用公共CSS，只保留节点特定的样式")
        
        passed = has_common_css or len(redundant_styles) <= 1  # 允许少量重复
        return passed, messages
    
    def _check_interaction_count(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查交互元素数量"""
        messages = []
        
        # 统计交互元素
        interaction_count = 0
        interaction_types = []
        
        # 按钮
        if re.search(r'<button[^>]*class="[^"]*btn', html):
            interaction_count += 1
            interaction_types.append("按钮")
        
        # 拖拽元素
        if 'draggable="true"' in html:
            interaction_count += 1
            interaction_types.append("拖拽")
        
        # 输入框
        if '<textarea' in html or '<input' in html:
            interaction_count += 1
            interaction_types.append("输入框")
        
        # 可点击的节点/图元素
        if re.search(r'addEventListener\([\'"]click', html):
            interaction_count += 1
            interaction_types.append("点击事件")
        
        # 标签页切换
        if 'data-tab' in html or 'data-phase' in html:
            interaction_count += 1
            interaction_types.append("标签页")
        
        # 步骤导航
        if 'step-dot' in html or 'nextBtn' in html or 'prevBtn' in html:
            interaction_count += 1
            interaction_types.append("步骤导航")
        
        # 获取质量标准
        standard = quality_standards.get_standard(node.node_type.value)
        min_required = standard.min_interactions
        
        if interaction_count < min_required:
            messages.append(
                f"❌ 交互元素不足: 当前{interaction_count}个，最少需要{min_required}个"
            )
            messages.append(f"💡 已识别的交互类型: {', '.join(interaction_types) if interaction_types else '无'}")
        else:
            messages.append(f"✅ 交互元素充足: {interaction_count}个（{', '.join(interaction_types)}）")
        
        passed = interaction_count >= min_required
        return passed, messages
    
    def _check_function_completeness(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查功能完整性"""
        messages = []
        incomplete_features = []
        
        # 检查SVG连线
        if '<svg' in html and 'connection-lines' in html:
            # 检查是否有实际的SVG元素创建代码
            has_svg_code = (
                'createElementNS' in html and
                'http://www.w3.org/2000/svg' in html
            ) or (
                '<line' in html or '<path' in html or '<circle' in html
            )
            
            if not has_svg_code:
                incomplete_features.append("SVG连线（只有容器，没有绘制代码）")
        
        # 检查拖拽功能
        if 'draggable="true"' in html:
            has_drag_events = (
                'dragstart' in html and
                'dragover' in html and
                'drop' in html
            )
            
            if not has_drag_events:
                incomplete_features.append("拖拽功能（只有draggable属性，没有事件处理）")
        
        # 检查答案验证
        if 'submit-check-btn' in html or 'submit-task-btn' in html:
            # 检查是否有验证逻辑
            has_validation = (
                'if' in html and 'else' in html and
                ('feedback-success' in html or 'feedback-error' in html)
            )
            
            if not has_validation:
                incomplete_features.append("答案验证（只有按钮，没有验证逻辑）")
        
        # 检查步骤导航
        if 'step-dot' in html or 'step-indicator' in html:
            has_step_logic = (
                'currentStep' in html and
                'updateStep' in html
            )
            
            if not has_step_logic:
                incomplete_features.append("步骤导航（只有UI，没有切换逻辑）")
        
        if incomplete_features:
            for feature in incomplete_features:
                messages.append(f"❌ 功能不完整: {feature}")
            messages.append("💡 所有声明的功能必须有完整的实现代码")
        
        passed = len(incomplete_features) == 0
        return passed, messages
    
    def _check_feedback_mechanism(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查反馈机制"""
        messages = []
        
        # 检查是否有反馈区域
        has_feedback_area = (
            'feedback-placeholder' in html or
            'feedback-area' in html
        )
        
        # 检查是否有反馈显示逻辑
        has_feedback_logic = (
            'feedback-success' in html or
            'feedback-error' in html
        )
        
        # 检查是否有aria-live（可访问性）
        has_aria_live = 'aria-live' in html
        
        if not has_feedback_area:
            messages.append("⚠️ 缺少反馈区域（.feedback-placeholder）")
        
        if not has_feedback_logic:
            messages.append("⚠️ 缺少反馈显示逻辑")
        
        if not has_aria_live:
            messages.append("💡 建议添加 aria-live 属性以支持屏幕阅读器")
        
        passed = has_feedback_area and has_feedback_logic
        return passed, messages
    
    def _check_code_quality(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查代码质量"""
        messages = []
        
        # 检查是否使用IIFE或DOMContentLoaded
        has_scope_protection = (
            '(function()' in html or
            'DOMContentLoaded' in html
        )
        
        if not has_scope_protection:
            messages.append("⚠️ JavaScript代码未使用IIFE或DOMContentLoaded包装")
        
        # 检查DOM查询是否有空值检查
        dom_queries = re.findall(r'document\.querySelector[^;]+', html)
        if dom_queries and 'if (' not in html:
            messages.append("⚠️ DOM查询缺少元素存在性检查")
            messages.append("💡 应该使用: if (element) { ... }")
        
        # 检查是否有try-catch（可选，但推荐）
        has_error_handling = 'try' in html and 'catch' in html
        if not has_error_handling and len(html) > 3000:
            messages.append("💡 建议添加 try-catch 进行错误处理")
        
        passed = has_scope_protection
        return passed, messages
    
    def _check_content_quality(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """检查内容质量"""
        messages = []
        
        # 检查是否有占位符
        placeholders = []
        if '占位符' in html or 'placeholder' in html.lower() and '示例' in html:
            placeholders.append("占位符文本")
        if '待补充' in html:
            placeholders.append("待补充标记")
        if '选项A' in html and '选项B' in html and '选项C' in html:
            # 检查是否只是简单的"选项A"而没有具体内容
            if re.search(r'<span>选项[ABC]</span>', html):
                placeholders.append("空洞的选项文本")
        
        # 检查是否有具体的知识点引用
        if node.knowledge_point:
            kp_clean = node.knowledge_point.replace('[', '').replace(']', '').split()[0]
            if kp_clean not in html:
                messages.append(f"⚠️ HTML中未明确引用知识点: {node.knowledge_point}")
        
        if placeholders:
            for placeholder in placeholders:
                messages.append(f"❌ 发现空洞内容: {placeholder}")
            messages.append("💡 必须使用具体、真实的内容，不能使用占位符")
        
        passed = len(placeholders) == 0
        return passed, messages
    
    def _check_drag_functionality(self, html: str, node: EduFlowNode) -> Tuple[bool, List[str]]:
        """专门检查拖拽功能（质量报告中的重点问题）"""
        messages = []
        
        # 如果节点类型要求拖拽功能
        requires_drag = (
            node.node_type.value in ['guided_practice', 'independent_practice'] or
            'drag' in node.visual_intent.lower() or
            'sort' in node.visual_intent.lower()
        )
        
        if not requires_drag:
            return True, messages
        
        has_draggable = 'draggable="true"' in html
        
        if not has_draggable:
            messages.append("❌ 节点类型要求拖拽功能，但未添加 draggable='true'")
            return False, messages
        
        # 检查完整的拖拽事件处理
        required_events = ['dragstart', 'dragover', 'drop']
        missing_events = [event for event in required_events if event not in html]
        
        if missing_events:
            messages.append(f"❌ 拖拽功能不完整，缺少事件: {', '.join(missing_events)}")
            messages.append("💡 必须实现完整的 HTML5 Drag and Drop API")
            return False, messages
        
        # 检查是否有拖拽状态管理
        has_state_mgmt = 'draggedElement' in html or 'dragging' in html
        
        if not has_state_mgmt:
            messages.append("⚠️ 拖拽功能缺少状态管理（draggedElement变量）")
        
        # 检查是否有视觉反馈
        has_visual_feedback = '.dragging' in html or 'drag-over' in html
        
        if not has_visual_feedback:
            messages.append("⚠️ 拖拽功能缺少视觉反馈样式")
        
        passed = len(missing_events) == 0
        return passed, messages
    
    def generate_report(self, result: QualityCheckResult) -> str:
        """生成质量检查报告"""
        report = f"""
# HTML质量检查报告

**节点ID**: {result.node_id}
**节点类型**: {result.node_type}
**质量分数**: {result.score:.1f}/100
**检查结果**: {'✅ 通过' if result.passed else '❌ 未通过'}

## 详细检查结果

"""
        for check_name, passed in result.detailed_checks.items():
            status = "✅" if passed else "❌"
            report += f"- {status} {check_name.replace('_', ' ').title()}\n"
        
        if result.issues:
            report += "\n## ❌ 严重问题（必须修复）\n\n"
            for issue in result.issues:
                report += f"{issue}\n"
        
        if result.warnings:
            report += "\n## ⚠️ 警告（建议修复）\n\n"
            for warning in result.warnings:
                report += f"{warning}\n"
        
        if result.suggestions:
            report += "\n## 💡 改进建议\n\n"
            for suggestion in result.suggestions:
                report += f"{suggestion}\n"
        
        return report


__all__ = ["HTMLQualityChecker", "QualityCheckResult"]
