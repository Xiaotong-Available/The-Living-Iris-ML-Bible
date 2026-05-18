"""
DSL v2 一对多映射单元测试
验证 select_pattern() 在不同 context 下的选择行为
"""

import unittest
from v2_operator_registry import (
    select_pattern, explain_selection, list_pattern_candidates,
    OPERATOR_TO_PATTERN, PATTERN_CANDIDATES,
)


class TestSelectPatternDefault(unittest.TestCase):
    """无 context 时应返回默认 pattern"""

    def test_no_context_returns_default(self):
        for subtype, default in OPERATOR_TO_PATTERN.items():
            result = select_pattern(subtype, context=None)
            self.assertEqual(result, default,
                             f"{subtype}: 无 context 应返回默认 {default}，实际 {result}")

    def test_empty_context_returns_default(self):
        for subtype, default in OPERATOR_TO_PATTERN.items():
            result = select_pattern(subtype, context={})
            self.assertEqual(result, default,
                             f"{subtype}: 空 context 应返回默认 {default}，实际 {result}")


class TestSelectPatternConditions(unittest.TestCase):
    """验证各算子的条件分支选择"""

    # ── O1: pattern_extraction ────────────────────────────────

    def test_pattern_extraction_default(self):
        result = select_pattern("pattern_extraction", {"data_type": "numerical"})
        self.assertEqual(result, "invariant_detection_lab")

    def test_pattern_extraction_categorical(self):
        result = select_pattern("pattern_extraction", {"data_type": "categorical"})
        self.assertEqual(result, "feature_toggle_interface")

    def test_pattern_extraction_few_instances_comparison(self):
        result = select_pattern("pattern_extraction", {
            "n_instances": 2, "is_comparison": True
        })
        self.assertEqual(result, "dual_representation_view")

    def test_pattern_extraction_few_instances_no_comparison(self):
        # n_instances <= 2 但 is_comparison=False，不触发 dual_representation_view
        result = select_pattern("pattern_extraction", {
            "n_instances": 2, "is_comparison": False
        })
        self.assertEqual(result, "invariant_detection_lab")

    # ── O1: level_elevation ───────────────────────────────────

    def test_level_elevation_default(self):
        result = select_pattern("level_elevation", {"learner_level": "intermediate"})
        self.assertEqual(result, "rule_construction_prompt")

    def test_level_elevation_beginner(self):
        result = select_pattern("level_elevation", {"learner_level": "beginner"})
        self.assertEqual(result, "invariant_detection_lab")

    def test_level_elevation_low_agency(self):
        result = select_pattern("level_elevation", {"agency_ratio": 0.5})
        self.assertEqual(result, "invariant_detection_lab")

    def test_level_elevation_advanced_with_formula(self):
        result = select_pattern("level_elevation", {
            "has_formula": True, "learner_level": "advanced"
        })
        self.assertEqual(result, "embedding_visualizer")

    def test_level_elevation_advanced_no_formula(self):
        # advanced 但 has_formula=False，不触发 embedding_visualizer
        result = select_pattern("level_elevation", {
            "has_formula": False, "learner_level": "advanced"
        })
        self.assertEqual(result, "rule_construction_prompt")

    # ── O4: parameter_variation ───────────────────────────────

    def test_parameter_variation_default(self):
        result = select_pattern("parameter_variation", {"data_type": "numerical"})
        self.assertEqual(result, "dynamic_parameter_lab")

    def test_parameter_variation_comparison_many_instances(self):
        result = select_pattern("parameter_variation", {
            "is_comparison": True, "n_instances": 4
        })
        self.assertEqual(result, "invariant_detection_lab")

    def test_parameter_variation_comparison_few_instances(self):
        # is_comparison=True 但 n_instances < 3，不触发
        result = select_pattern("parameter_variation", {
            "is_comparison": True, "n_instances": 2
        })
        self.assertEqual(result, "dynamic_parameter_lab")

    def test_parameter_variation_categorical(self):
        result = select_pattern("parameter_variation", {"data_type": "categorical"})
        self.assertEqual(result, "soft_hard_toggle")

    # ── O4: assumption_replacement ────────────────────────────

    def test_assumption_replacement_default(self):
        result = select_pattern("assumption_replacement", {"data_type": "textual"})
        self.assertEqual(result, "hypothesis_swap_panel")

    def test_assumption_replacement_numerical(self):
        result = select_pattern("assumption_replacement", {"data_type": "numerical"})
        self.assertEqual(result, "dynamic_parameter_lab")

    def test_assumption_replacement_structural(self):
        result = select_pattern("assumption_replacement", {"data_type": "structural"})
        self.assertEqual(result, "soft_hard_toggle")

    # ── O5: isomorphic_mapping ────────────────────────────────

    def test_isomorphic_mapping_default(self):
        result = select_pattern("isomorphic_mapping", {"data_type": "numerical"})
        self.assertEqual(result, "parallel_structure_view")

    def test_isomorphic_mapping_textual(self):
        result = select_pattern("isomorphic_mapping", {"data_type": "textual"})
        self.assertEqual(result, "analogy_mapping_board")

    def test_isomorphic_mapping_structural(self):
        result = select_pattern("isomorphic_mapping", {"data_type": "structural"})
        self.assertEqual(result, "embedding_visualizer")

    # ── O5: analogical_transfer ───────────────────────────────

    def test_analogical_transfer_default(self):
        result = select_pattern("analogical_transfer", {"data_type": "textual"})
        self.assertEqual(result, "analogy_mapping_board")

    def test_analogical_transfer_comparison(self):
        result = select_pattern("analogical_transfer", {"is_comparison": True})
        self.assertEqual(result, "parallel_structure_view")

    def test_analogical_transfer_advanced(self):
        result = select_pattern("analogical_transfer", {"learner_level": "advanced"})
        # is_comparison=False（默认），advanced 触发 multi_view_panel
        self.assertEqual(result, "multi_view_panel")

    def test_analogical_transfer_comparison_beats_advanced(self):
        # is_comparison 排在 advanced 前面，应优先匹配
        result = select_pattern("analogical_transfer", {
            "is_comparison": True, "learner_level": "advanced"
        })
        self.assertEqual(result, "parallel_structure_view")


class TestExplainSelection(unittest.TestCase):
    """explain_selection 返回结构验证"""

    def test_explain_returns_required_keys(self):
        result = explain_selection("pattern_extraction", {"data_type": "categorical"})
        self.assertIn("subtype", result)
        self.assertIn("selected_pattern", result)
        self.assertIn("reason", result)
        self.assertIn("all_candidates", result)

    def test_explain_reason_not_empty_for_non_default(self):
        result = explain_selection("pattern_extraction", {"data_type": "categorical"})
        self.assertEqual(result["selected_pattern"], "feature_toggle_interface")
        self.assertNotEqual(result["reason"], "")

    def test_explain_all_candidates_list(self):
        result = explain_selection("pattern_extraction")
        self.assertIsInstance(result["all_candidates"], list)
        self.assertIn("invariant_detection_lab", result["all_candidates"])


class TestPatternCandidatesCompleteness(unittest.TestCase):
    """所有有 pattern_candidates 的算子，candidates 列表格式正确"""

    def test_all_candidates_have_required_keys(self):
        for subtype, candidates in PATTERN_CANDIDATES.items():
            for c in candidates:
                self.assertIn("pattern", c, f"{subtype} 的 candidate 缺少 pattern 字段")
                self.assertIn("condition", c, f"{subtype} 的 candidate 缺少 condition 字段")

    def test_each_operator_has_at_least_one_default(self):
        """每个有 candidates 的算子，至少有一个 condition='default' 的兜底"""
        for subtype, candidates in PATTERN_CANDIDATES.items():
            if len(candidates) > 1:
                has_default = any(c.get("condition") == "default" for c in candidates)
                self.assertTrue(has_default,
                                f"{subtype} 有多个 candidates 但缺少 default 兜底")


if __name__ == "__main__":
    unittest.main(verbosity=2)
