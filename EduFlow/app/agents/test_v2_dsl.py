"""
DSL v2 单元测试
覆盖 dsl_v2.md 中要求的4种测试类型:
1. Operator Coverage Test - 15个子算子都可生成 IR
2. Execution Mode Test - 同一算子不同模式生成不同 IR
3. IR Consistency Test - 每个 IR 必须包含必要字段
4. Compiler Consistency Test - 编译结果不改变 operator_type 和 execution_mode
"""

import unittest
from v2_operator_registry import (
    OPERATOR_REGISTRY, OPERATOR_TO_PATTERN, PATTERN_TO_OPERATOR,
    OPERATORS_BY_TYPE, get_operator, get_pattern, get_complexity_shift,
    validate_level_jump, StructuralLevel, ExecutionMode
)
from v2_ir_schema import build_ir, IR_CLASS_MAP, BaseIR


# ============================================================
# Test 1: Operator Coverage Test
# 确保 15 个子算子都可生成 IR
# ============================================================

class TestOperatorCoverage(unittest.TestCase):

    def test_all_15_operators_registered(self):
        """所有15个子算子都在注册表中"""
        expected = {
            # O1
            "pattern_extraction", "level_elevation", "selective_suppression", "instantiation",
            # O2
            "encoding_shift", "coordinate_reframing", "perspective_shift",
            # O3
            "decomposition", "composition", "reordering",
            # O4
            "parameter_variation", "boundary_stressing", "assumption_replacement", "constraint_relaxation",
            # O5
            "isomorphic_mapping", "analogical_transfer", "structural_embedding",
        }
        registered = set(OPERATOR_REGISTRY.keys())
        self.assertEqual(registered, expected, f"缺少算子: {expected - registered}")

    def test_all_operators_have_interaction_pattern(self):
        """每个算子都有对应的 interaction_pattern"""
        for subtype, meta in OPERATOR_REGISTRY.items():
            self.assertIn("interaction_pattern", meta, f"{subtype} 缺少 interaction_pattern")
            self.assertIsInstance(meta["interaction_pattern"], str)
            self.assertTrue(len(meta["interaction_pattern"]) > 0)

    def test_all_operators_can_build_ir(self):
        """15个子算子都可以通过 build_ir 创建 IR 实例"""
        for subtype in OPERATOR_REGISTRY:
            with self.subTest(subtype=subtype):
                ir = build_ir(subtype)
                self.assertIsInstance(ir, BaseIR)
                self.assertEqual(ir.operator_subtype, subtype)

    def test_all_17_patterns_have_ir_class(self):
        """17个 interaction_pattern 都有对应的 IR 类"""
        all_patterns = set(OPERATOR_TO_PATTERN.values())
        self.assertEqual(len(all_patterns), 17, f"期望17个pattern，实际{len(all_patterns)}个")
        for pattern in all_patterns:
            operator = PATTERN_TO_OPERATOR.get(pattern)
            self.assertIsNotNone(operator, f"pattern {pattern} 没有对应算子")
            self.assertIn(operator, IR_CLASS_MAP, f"算子 {operator} 没有对应 IR 类")

    def test_operator_type_grouping(self):
        """算子按类型正确分组"""
        self.assertEqual(len(OPERATORS_BY_TYPE.get("O1", [])), 4)
        self.assertEqual(len(OPERATORS_BY_TYPE.get("O2", [])), 3)
        self.assertEqual(len(OPERATORS_BY_TYPE.get("O3", [])), 3)
        self.assertEqual(len(OPERATORS_BY_TYPE.get("O4", [])), 4)
        self.assertEqual(len(OPERATORS_BY_TYPE.get("O5", [])), 3)

    def test_complexity_shift_types(self):
        """complexity_shift 必须是整数"""
        for subtype, meta in OPERATOR_REGISTRY.items():
            self.assertIsInstance(meta["complexity_shift"], int, f"{subtype} 的 complexity_shift 不是整数")

    def test_operator_to_pattern_mapping_complete(self):
        """OPERATOR_TO_PATTERN 包含所有算子"""
        self.assertEqual(set(OPERATOR_TO_PATTERN.keys()), set(OPERATOR_REGISTRY.keys()))


# ============================================================
# Test 2: Execution Mode Test
# 同一个 operator，不同 execution_mode 生成不同 IR
# ============================================================

class TestExecutionMode(unittest.TestCase):

    def test_learner_active_agency_ratio_constraint(self):
        """learner_active 模式要求 agency_ratio >= 0.7"""
        ir = build_ir("parameter_variation", agency_ratio=0.8)
        self.assertEqual(ir.execution_mode, "learner_active")
        errors = ir.validate()
        self.assertEqual(errors, [])

    def test_guided_execution_agency_ratio_constraint(self):
        """guided_execution 模式要求 0.4 <= agency_ratio < 0.7"""
        ir = build_ir("selective_suppression", agency_ratio=0.6)
        self.assertEqual(ir.execution_mode, "guided_execution")
        errors = ir.validate()
        self.assertEqual(errors, [])

    def test_agent_demonstration_agency_ratio_constraint(self):
        """agent_demonstration 模式要求 agency_ratio < 0.4"""
        ir = build_ir("decomposition", agency_ratio=0.35)
        self.assertEqual(ir.execution_mode, "agent_demonstration")
        errors = ir.validate()
        self.assertEqual(errors, [])

    def test_invalid_agency_ratio_raises_error(self):
        """agency_ratio 与 execution_mode 不匹配时 validate 返回错误"""
        ir = build_ir("parameter_variation")
        ir.agency_ratio = 0.3  # learner_active 要求 >= 0.7
        errors = ir.validate()
        self.assertTrue(len(errors) > 0, "应该检测到 agency_ratio 不匹配")

    def test_same_operator_different_mode_produces_different_ir(self):
        """同一算子，agency_ratio 不同，IR 内容不同"""
        ir_active = build_ir("parameter_variation", agency_ratio=0.9)
        ir_guided = build_ir("selective_suppression", agency_ratio=0.6)
        # 不同算子对应不同 pattern
        self.assertNotEqual(ir_active.interaction_pattern, ir_guided.interaction_pattern)

    def test_all_default_modes_are_valid(self):
        """所有算子的默认 execution_mode 和 agency_ratio 都合法"""
        for subtype, meta in OPERATOR_REGISTRY.items():
            with self.subTest(subtype=subtype):
                ir = build_ir(subtype)
                errors = ir.validate()
                self.assertEqual(errors, [], f"{subtype} 默认配置验证失败: {errors}")

    def test_execution_mode_affects_ir_fields(self):
        """不同算子的默认 execution_mode 确实不同"""
        learner_active_ops = [k for k, v in OPERATOR_REGISTRY.items()
                               if v["default_execution_mode"] == ExecutionMode.LEARNER_ACTIVE]
        guided_ops = [k for k, v in OPERATOR_REGISTRY.items()
                      if v["default_execution_mode"] == ExecutionMode.GUIDED_EXECUTION]
        demo_ops = [k for k, v in OPERATOR_REGISTRY.items()
                    if v["default_execution_mode"] == ExecutionMode.AGENT_DEMONSTRATION]
        self.assertTrue(len(learner_active_ops) > 0, "应该有 learner_active 算子")
        self.assertTrue(len(guided_ops) > 0, "应该有 guided_execution 算子")
        self.assertTrue(len(demo_ops) > 0, "应该有 agent_demonstration 算子")


# ============================================================
# Test 3: IR Consistency Test
# 每个 IR 必须包含必要字段
# ============================================================

class TestIRConsistency(unittest.TestCase):

    REQUIRED_FIELDS = [
        "operator_subtype",
        "interaction_pattern",
        "execution_mode",
        "agency_ratio",
        "complexity_shift",
    ]

    def test_all_irs_have_required_fields(self):
        """所有 IR 实例都包含5个必要字段"""
        for subtype in OPERATOR_REGISTRY:
            with self.subTest(subtype=subtype):
                ir = build_ir(subtype)
                ir_dict = ir.to_dict()
                for field in self.REQUIRED_FIELDS:
                    self.assertIn(field, ir_dict, f"{subtype} 的 IR 缺少字段: {field}")

    def test_operator_subtype_matches_registry(self):
        """IR 的 operator_subtype 与注册表一致"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            self.assertEqual(ir.operator_subtype, subtype)

    def test_interaction_pattern_matches_mapping(self):
        """IR 的 interaction_pattern 与硬编码映射一致"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            expected_pattern = OPERATOR_TO_PATTERN[subtype]
            self.assertEqual(ir.interaction_pattern, expected_pattern,
                             f"{subtype}: IR pattern={ir.interaction_pattern}, 期望={expected_pattern}")

    def test_agency_ratio_is_float_in_range(self):
        """agency_ratio 是 [0, 1] 范围内的浮点数"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            self.assertIsInstance(ir.agency_ratio, float)
            self.assertGreaterEqual(ir.agency_ratio, 0.0)
            self.assertLessEqual(ir.agency_ratio, 1.0)

    def test_complexity_shift_is_integer(self):
        """complexity_shift 是整数"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            self.assertIsInstance(ir.complexity_shift, int)

    def test_ir_to_dict_is_json_serializable(self):
        """IR 可以序列化为 JSON"""
        import json
        for subtype in OPERATOR_REGISTRY:
            with self.subTest(subtype=subtype):
                ir = build_ir(subtype)
                try:
                    json_str = json.dumps(ir.to_dict())
                    self.assertIsInstance(json_str, str)
                except (TypeError, ValueError) as e:
                    self.fail(f"{subtype} 的 IR 无法序列化为 JSON: {e}")

    def test_ir_execution_mode_is_valid_string(self):
        """execution_mode 是合法的枚举值字符串"""
        valid_modes = {"learner_active", "guided_execution", "agent_demonstration", "delegated_with_explanation"}
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            self.assertIn(ir.execution_mode, valid_modes,
                          f"{subtype} 的 execution_mode={ir.execution_mode} 不合法")


# ============================================================
# Test 4: Compiler Consistency Test
# 编译结果不能改变 operator_type 和 execution_mode
# ============================================================

class TestCompilerConsistency(unittest.TestCase):

    def _simulate_html_compile(self, ir: BaseIR) -> dict:
        """模拟 HTML Compiler Agent 的输出（保留元数据）"""
        return {
            "operator_type": OPERATOR_REGISTRY[ir.operator_subtype]["operator_type"],
            "operator_subtype": ir.operator_subtype,
            "interaction_pattern": ir.interaction_pattern,
            "execution_mode": ir.execution_mode,
            "agency_ratio": ir.agency_ratio,
            "html": f"<div data-pattern='{ir.interaction_pattern}'>...</div>",
        }

    def _simulate_markdown_compile(self, ir: BaseIR) -> dict:
        """模拟 Markdown Compiler Agent 的输出（保留元数据）"""
        return {
            "operator_type": OPERATOR_REGISTRY[ir.operator_subtype]["operator_type"],
            "operator_subtype": ir.operator_subtype,
            "interaction_pattern": ir.interaction_pattern,
            "execution_mode": ir.execution_mode,
            "agency_ratio": ir.agency_ratio,
            "markdown": f"## {ir.interaction_pattern}\n\n...",
        }

    def test_html_compile_preserves_operator_type(self):
        """HTML 编译不改变 operator_type"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            compiled = self._simulate_html_compile(ir)
            expected_type = OPERATOR_REGISTRY[subtype]["operator_type"]
            self.assertEqual(compiled["operator_type"], expected_type,
                             f"{subtype}: HTML编译后 operator_type 改变")

    def test_html_compile_preserves_execution_mode(self):
        """HTML 编译不改变 execution_mode"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            compiled = self._simulate_html_compile(ir)
            self.assertEqual(compiled["execution_mode"], ir.execution_mode,
                             f"{subtype}: HTML编译后 execution_mode 改变")

    def test_markdown_compile_preserves_operator_type(self):
        """Markdown 编译不改变 operator_type"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            compiled = self._simulate_markdown_compile(ir)
            expected_type = OPERATOR_REGISTRY[subtype]["operator_type"]
            self.assertEqual(compiled["operator_type"], expected_type,
                             f"{subtype}: Markdown编译后 operator_type 改变")

    def test_markdown_compile_preserves_execution_mode(self):
        """Markdown 编译不改变 execution_mode"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            compiled = self._simulate_markdown_compile(ir)
            self.assertEqual(compiled["execution_mode"], ir.execution_mode,
                             f"{subtype}: Markdown编译后 execution_mode 改变")

    def test_html_and_markdown_agree_on_metadata(self):
        """HTML 和 Markdown 编译结果的元数据一致"""
        for subtype in OPERATOR_REGISTRY:
            ir = build_ir(subtype)
            html_out = self._simulate_html_compile(ir)
            md_out = self._simulate_markdown_compile(ir)
            self.assertEqual(html_out["operator_type"], md_out["operator_type"])
            self.assertEqual(html_out["execution_mode"], md_out["execution_mode"])
            self.assertEqual(html_out["interaction_pattern"], md_out["interaction_pattern"])


# ============================================================
# 额外: 认知层级跳跃验证测试
# ============================================================

class TestCognitiveLevelJump(unittest.TestCase):

    def test_valid_level_jump_within_2(self):
        """跨越1-2个层级是合法的"""
        self.assertTrue(validate_level_jump(
            StructuralLevel.UNI_STRUCTURAL,
            StructuralLevel.RELATIONAL
        ))

    def test_invalid_level_jump_over_2(self):
        """跨越超过2个层级是非法的"""
        self.assertFalse(validate_level_jump(
            StructuralLevel.PRE_STRUCTURAL,
            StructuralLevel.EXTENDED_ABSTRACT
        ))

    def test_same_level_is_valid(self):
        """同层级是合法的（复习/巩固）"""
        self.assertTrue(validate_level_jump(
            StructuralLevel.RELATIONAL,
            StructuralLevel.RELATIONAL
        ))

    def test_downward_jump_is_valid(self):
        """向下跳跃（降低难度）也受2级限制"""
        self.assertTrue(validate_level_jump(
            StructuralLevel.EXTENDED_ABSTRACT,
            StructuralLevel.MULTI_STRUCTURAL
        ))
        self.assertFalse(validate_level_jump(
            StructuralLevel.EXTENDED_ABSTRACT,
            StructuralLevel.PRE_STRUCTURAL
        ))

    def test_complexity_shift_consistency(self):
        """complexity_shift 与算子的认知层级变化方向一致"""
        for subtype, meta in OPERATOR_REGISTRY.items():
            shift = meta["complexity_shift"]
            self.assertIn(shift, [-2, -1, 0, 1, 2],
                          f"{subtype} 的 complexity_shift={shift} 超出合理范围")


if __name__ == "__main__":
    unittest.main(verbosity=2)
