"""
HTML 质量自动评估器
用于对比实验的指标计算
"""

import re
from typing import Dict, Any, List, Optional
from dataclasses import dataclass, field, asdict
import json


@dataclass
class EvaluationMetrics:
    """评估指标数据类"""
    
    # 结构完整性
    has_edu_node_container: bool = False
    has_node_header: bool = False
    has_main_content: bool = False
    has_script: bool = False
    has_style: bool = False
    has_feedback: bool = False
    
    # 交互质量
    button_count: int = 0
    input_count: int = 0
    select_count: int = 0
    textarea_count: int = 0
    interaction_count: int = 0
    has_event_listener: bool = False
    has_state_management: bool = False
    
    # 内容质量
    has_placeholder: bool = False
    has_forbidden_words: bool = False
    html_length: int = 0
    
    # DSL契约执行
    requires_satisfied: float = 0.0
    requires_details: Dict[str, bool] = field(default_factory=dict)
    
    # 工程质量
    js_syntax_valid: bool = True
    generation_time_sec: float = 0.0
    
    # 综合评分
    structure_score: int = 0
    interaction_score: int = 0
    content_score: int = 0
    contract_score: int = 0
    overall_score: int = 0
    
    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class HTMLEvaluator:
    """HTML质量自动评估器"""
    
    # requires 检测规则
    REQUIRES_PATTERNS = {
        "drag-sort": [
            r'draggable\s*=\s*["\']true["\']',
            r'dragstart|dragover|drop',
        ],
        "step-player": [
            r'step|currentStep|nextStep|prevStep',
            r'播放|暂停|重置|上一步|下一步',
        ],
        "parameter-sweep": [
            r'<input[^>]*type\s*=\s*["\']range["\']',
            r'slider|滑动|调节',
        ],
        "numeric-worked-example": [
            r'\d+\s*[+\-*/×÷=]\s*\d+',
            r'计算|结果|答案|步骤',
        ],
        "matrix-graph-bihighlight": [
            r'matrix.*graph|graph.*matrix',
            r'高亮|highlight|双向',
        ],
        "3d-visualization": [
            r'three\.js|webgl|3d',
            r'旋转|视角|三维',
        ],
        "classify-and-feedback": [
            r'分类|classify|category',
            r'反馈|feedback|正确|错误',
        ],
        "inline-check": [
            r'<input[^>]*type\s*=\s*["\']radio["\']|<input[^>]*type\s*=\s*["\']checkbox["\']',
            r'提交|检查|验证',
        ],
    }
    
    def evaluate(
        self, 
        html: str, 
        dsl_node: Dict[str, Any],
        generation_time: float = 0.0
    ) -> EvaluationMetrics:
        """执行完整评估"""
        
        metrics = EvaluationMetrics()
        metrics.generation_time_sec = generation_time
        metrics.html_length = len(html)
        
        # 1. 结构完整性评估
        self._evaluate_structure(html, metrics)
        
        # 2. 交互质量评估
        self._evaluate_interaction(html, metrics)
        
        # 3. 内容质量评估
        self._evaluate_content(html, metrics)
        
        # 4. DSL契约执行评估
        self._evaluate_contract(html, dsl_node, metrics)
        
        # 5. 计算综合评分
        self._calculate_scores(metrics, dsl_node)
        
        return metrics
    
    def _evaluate_structure(self, html: str, metrics: EvaluationMetrics):
        """评估结构完整性"""
        metrics.has_edu_node_container = bool(
            re.search(r'class\s*=\s*["\'][^"\']*edu-?node[^"\']*["\']', html, re.I)
        )
        metrics.has_node_header = bool(
            re.search(r'class\s*=\s*["\'][^"\']*node-header[^"\']*["\']', html, re.I)
        )
        metrics.has_main_content = bool(
            re.search(r'class\s*=\s*["\'][^"\']*node-main-content|main-content[^"\']*["\']', html, re.I)
        )
        metrics.has_script = '<script>' in html or '<script ' in html
        metrics.has_style = '<style>' in html or '<style ' in html
        metrics.has_feedback = bool(
            re.search(r'feedback|反馈|result|结果', html, re.I)
        )
    
    def _evaluate_interaction(self, html: str, metrics: EvaluationMetrics):
        """评估交互质量"""
        metrics.button_count = len(re.findall(r'<button', html, re.I))
        metrics.input_count = len(re.findall(r'<input', html, re.I))
        metrics.select_count = len(re.findall(r'<select', html, re.I))
        metrics.textarea_count = len(re.findall(r'<textarea', html, re.I))
        
        metrics.interaction_count = (
            metrics.button_count + 
            metrics.input_count + 
            metrics.select_count + 
            metrics.textarea_count
        )
        
        metrics.has_event_listener = bool(
            re.search(r'addEventListener|onclick|onchange|onsubmit|ondrag', html, re.I)
        )
        
        metrics.has_state_management = bool(
            re.search(r'(let|const|var)\s+\w*[Ss]tate\w*\s*=', html)
        )
    
    def _evaluate_content(self, html: str, metrics: EvaluationMetrics):
        """评估内容质量"""
        # 检查占位符
        metrics.has_placeholder = bool(
            re.search(r'TODO|占位|示例内容|placeholder content|待补充', html, re.I)
        )
        
        # 检查禁止词
        metrics.has_forbidden_words = bool(
            re.search(r'下图|如图所示|图\d+|见图|参考图', html)
        )
    
    def _evaluate_contract(
        self, 
        html: str, 
        dsl_node: Dict[str, Any], 
        metrics: EvaluationMetrics
    ):
        """评估DSL契约执行"""
        requires = dsl_node.get("requires", [])
        
        if not requires:
            metrics.requires_satisfied = 1.0
            return
        
        satisfied_count = 0
        
        for req in requires:
            patterns = self.REQUIRES_PATTERNS.get(req, [])
            is_satisfied = False
            
            for pattern in patterns:
                if re.search(pattern, html, re.I):
                    is_satisfied = True
                    break
            
            metrics.requires_details[req] = is_satisfied
            if is_satisfied:
                satisfied_count += 1
        
        metrics.requires_satisfied = satisfied_count / len(requires) if requires else 1.0
    
    def _calculate_scores(
        self, 
        metrics: EvaluationMetrics, 
        dsl_node: Dict[str, Any]
    ):
        """计算综合评分"""
        
        # 结构分 (0-25)
        structure_score = 0
        if metrics.has_edu_node_container: structure_score += 5
        if metrics.has_node_header: structure_score += 5
        if metrics.has_main_content: structure_score += 5
        if metrics.has_script: structure_score += 5
        if metrics.has_feedback: structure_score += 5
        metrics.structure_score = structure_score
        
        # 交互分 (0-35)
        interaction_score = 0
        expected = dsl_node.get("expected_interactions", 3)
        if metrics.interaction_count >= expected:
            interaction_score += 15
        else:
            interaction_score += int(15 * metrics.interaction_count / expected)
        
        if metrics.has_event_listener: interaction_score += 10
        if metrics.has_state_management: interaction_score += 10
        metrics.interaction_score = min(35, interaction_score)
        
        # 内容分 (0-20)
        content_score = 20
        if metrics.has_placeholder: content_score -= 10
        if metrics.has_forbidden_words: content_score -= 10
        metrics.content_score = max(0, content_score)
        
        # 契约分 (0-20)
        metrics.contract_score = int(20 * metrics.requires_satisfied)
        
        # 综合分
        metrics.overall_score = (
            metrics.structure_score + 
            metrics.interaction_score + 
            metrics.content_score + 
            metrics.contract_score
        )


def evaluate_html(
    html: str, 
    dsl_node: Dict[str, Any], 
    generation_time: float = 0.0
) -> Dict[str, Any]:
    """便捷函数：评估HTML并返回字典"""
    evaluator = HTMLEvaluator()
    metrics = evaluator.evaluate(html, dsl_node, generation_time)
    return metrics.to_dict()


def compare_results(
    results: List[Dict[str, Any]], 
    metric_name: str
) -> Dict[str, Any]:
    """对比多个实验结果的指定指标"""
    values = [r["metrics"].get(metric_name, 0) for r in results]
    configs = [f"{r['dsl_version']}+{r['agent_version']}" for r in results]
    
    return {
        "metric": metric_name,
        "values": dict(zip(configs, values)),
        "max": max(values) if values else 0,
        "min": min(values) if values else 0,
        "avg": sum(values) / len(values) if values else 0,
        "best_config": configs[values.index(max(values))] if values else None
    }


def generate_report(results: List[Dict[str, Any]]) -> str:
    """生成对比报告"""
    
    report = ["# EduFlow 实验对比报告\n"]
    
    # 按配置分组
    by_config = {}
    for r in results:
        config = f"{r['dsl_version']}+{r['agent_version']}"
        if config not in by_config:
            by_config[config] = []
        by_config[config].append(r)
    
    # 汇总表
    report.append("## 综合评分对比\n")
    report.append("| 配置 | 平均分 | 结构 | 交互 | 内容 | 契约 |")
    report.append("|------|--------|------|------|------|------|")
    
    for config, config_results in by_config.items():
        avg_overall = sum(r["metrics"]["overall_score"] for r in config_results) / len(config_results)
        avg_structure = sum(r["metrics"]["structure_score"] for r in config_results) / len(config_results)
        avg_interaction = sum(r["metrics"]["interaction_score"] for r in config_results) / len(config_results)
        avg_content = sum(r["metrics"]["content_score"] for r in config_results) / len(config_results)
        avg_contract = sum(r["metrics"]["contract_score"] for r in config_results) / len(config_results)
        
        report.append(f"| {config} | {avg_overall:.1f} | {avg_structure:.1f} | {avg_interaction:.1f} | {avg_content:.1f} | {avg_contract:.1f} |")
    
    report.append("\n## 详细指标\n")
    
    # 关键指标对比
    key_metrics = [
        "interaction_count", "requires_satisfied", "generation_time_sec",
        "has_script", "has_event_listener", "has_state_management"
    ]
    
    for metric in key_metrics:
        comparison = compare_results(results, metric)
        report.append(f"### {metric}")
        report.append(f"- 最佳: {comparison['best_config']} ({comparison['max']})")
        report.append(f"- 平均: {comparison['avg']:.2f}")
        report.append("")
    
    return "\n".join(report)


if __name__ == "__main__":
    # 测试评估器
    test_html = """
    <section class="edu-node" data-node-id="test">
        <div class="node-header"><h1>Test</h1></div>
        <div class="node-main-content">
            <button>Click</button>
            <input type="text">
            <div class="feedback-placeholder"></div>
        </div>
    </section>
    <script>
        let state = {};
        document.querySelector('button').addEventListener('click', () => {});
    </script>
    """
    
    test_node = {
        "requires": ["inline-check"],
        "expected_interactions": 3
    }
    
    result = evaluate_html(test_html, test_node, 5.0)
    print(json.dumps(result, indent=2, ensure_ascii=False))
