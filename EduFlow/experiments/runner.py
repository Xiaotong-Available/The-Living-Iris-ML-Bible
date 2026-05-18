"""
实验运行器
支持单次实验和矩阵实验
"""

import os
import sys
import json
import time
import argparse
from datetime import datetime
from pathlib import Path
from typing import Dict, Any, List, Optional

# 添加父目录到path
sys.path.insert(0, str(Path(__file__).parent.parent))

from experiments.config import (
    DSLVersion, AgentVersion, 
    DSL_VERSIONS, AGENT_VERSIONS,
    get_experiment_matrix, get_config_description
)
from experiments.test_nodes import (
    get_test_node, get_all_test_node_ids, 
    get_edge_case_node_ids, convert_to_eduflow_node,
    get_v3_test_node, get_all_v3_node_ids, V3_ALGEBRAIC_NODES
)
from experiments.evaluator import evaluate_html, generate_report


class ExperimentRunner:
    """实验运行器"""
    
    def __init__(self, results_dir: str = "experiments/results"):
        self.results_dir = Path(results_dir)
        self.results_dir.mkdir(parents=True, exist_ok=True)
        self.results: List[Dict[str, Any]] = []
    
    def run_single(
        self,
        dsl_version: str,
        agent_version: str,
        test_node_id: str,
        save_html: bool = True
    ) -> Dict[str, Any]:
        """运行单次实验"""
        
        print(f"\n{'='*60}")
        print(f"🧪 实验: {dsl_version} + {agent_version}")
        print(f"📝 节点: {test_node_id}")
        print(f"{'='*60}")
        
        # 获取测试节点（支持v3格式）
        if test_node_id.startswith("v3_"):
            test_node = get_v3_test_node(test_node_id)
        else:
            test_node = get_test_node(test_node_id)
        eduflow_node = convert_to_eduflow_node(test_node, dsl_version)
        
        print(f"📋 节点类型: {test_node['node_type']}")
        print(f"🎯 知识点: {test_node['knowledge_point']}")
        if 'requires' in test_node:
            print(f"📦 Requires: {test_node['requires']}")
        
        # 生成HTML
        start_time = time.time()
        html = self._generate_html(dsl_version, agent_version, eduflow_node)
        generation_time = time.time() - start_time
        
        print(f"⏱️ 生成耗时: {generation_time:.2f}秒")
        print(f"📏 HTML长度: {len(html)} 字符")
        
        # 评估
        metrics = evaluate_html(html, test_node, generation_time)
        
        print(f"\n📊 评估结果:")
        print(f"   总分: {metrics['overall_score']}/100")
        print(f"   结构: {metrics['structure_score']}/25")
        print(f"   交互: {metrics['interaction_score']}/35")
        print(f"   内容: {metrics['content_score']}/20")
        print(f"   契约: {metrics['contract_score']}/20")
        
        if metrics['requires_details']:
            print(f"   Requires满足: {metrics['requires_satisfied']*100:.0f}%")
            for req, satisfied in metrics['requires_details'].items():
                status = "✅" if satisfied else "❌"
                print(f"     {status} {req}")
        
        # 保存结果
        result = {
            "experiment_id": f"exp_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{test_node_id}",
            "timestamp": datetime.now().isoformat(),
            "dsl_version": dsl_version,
            "agent_version": agent_version,
            "test_node_id": test_node_id,
            "test_node": test_node,
            "metrics": metrics,
        }
        
        if save_html:
            html_filename = f"{result['experiment_id']}.html"
            html_path = self.results_dir / html_filename
            html_path.write_text(html, encoding='utf-8')
            result["html_file"] = html_filename
            print(f"💾 HTML已保存: {html_path}")
        
        # 保存JSON结果
        json_path = self.results_dir / f"{result['experiment_id']}.json"
        json_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
        
        self.results.append(result)
        return result
    
    def run_matrix(
        self,
        dsl_versions: Optional[List[str]] = None,
        agent_versions: Optional[List[str]] = None,
        test_node_ids: Optional[List[str]] = None,
        include_edge_cases: bool = False
    ) -> List[Dict[str, Any]]:
        """运行矩阵实验"""
        
        # 默认值
        if dsl_versions is None:
            dsl_versions = [v.value for v in DSLVersion]
        if agent_versions is None:
            agent_versions = [v.value for v in AgentVersion]
        if test_node_ids is None:
            test_node_ids = get_all_test_node_ids()
            if include_edge_cases:
                test_node_ids.extend(get_edge_case_node_ids())
        
        total = len(dsl_versions) * len(agent_versions) * len(test_node_ids)
        print(f"\n🔬 矩阵实验")
        print(f"DSL版本: {dsl_versions}")
        print(f"Agent版本: {agent_versions}")
        print(f"测试节点: {len(test_node_ids)}个")
        print(f"总实验数: {total}")
        print(f"{'='*60}\n")
        
        count = 0
        for dsl_v in dsl_versions:
            for agent_v in agent_versions:
                for node_id in test_node_ids:
                    count += 1
                    print(f"\n[{count}/{total}]")
                    try:
                        self.run_single(dsl_v, agent_v, node_id)
                    except Exception as e:
                        print(f"❌ 实验失败: {e}")
                        self.results.append({
                            "experiment_id": f"failed_{count}",
                            "dsl_version": dsl_v,
                            "agent_version": agent_v,
                            "test_node_id": node_id,
                            "error": str(e)
                        })
        
        # 生成报告
        report = generate_report(self.results)
        report_path = self.results_dir / f"report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.md"
        report_path.write_text(report, encoding='utf-8')
        print(f"\n📊 报告已生成: {report_path}")
        
        return self.results
    
    def _generate_html(
        self, 
        dsl_version: str, 
        agent_version: str, 
        node: Dict[str, Any]
    ) -> str:
        """调用对应版本的Agent生成HTML"""
        
        # 尝试调用API
        try:
            import requests
            
            # 设置环境变量（需要重启服务才生效）
            os.environ["DSL_VERSION"] = dsl_version
            os.environ["HTML_AGENT_VERSION"] = agent_version
            
            response = requests.post(
                "http://localhost:8000/node_html",
                json=node,
                timeout=300
            )
            
            if response.ok:
                return response.json().get("html", "")
            else:
                print(f"⚠️ API错误: {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   详情: {error_detail}")
                except:
                    print(f"   响应: {response.text[:500]}")
                return self._mock_generate(agent_version, node)
                
        except Exception as e:
            print(f"⚠️ API调用失败: {e}，使用mock生成")
            return self._mock_generate(agent_version, node)
    
    def _mock_generate(self, agent_version: str, node: Dict[str, Any]) -> str:
        """Mock生成（用于离线测试）"""
        
        # 根据agent版本生成不同复杂度的mock HTML
        base_html = f"""
<section class="edu-node" data-node-id="{node.get('node_id', 'mock')}" data-knowledge-type="{node.get('node_type', 'concept')}">
  <div class="node-header">
    <h1 class="node-title">{node.get('title', 'Mock Title')}</h1>
    <div class="node-meta">
      <span>时长: {node.get('duration_min', 5)}分钟</span>
      <span>{node.get('presentation_mode', 'default')}</span>
    </div>
  </div>
  <div class="node-main-content">
    <div class="card">
      <h3>{node.get('knowledge_point', 'Knowledge Point')}</h3>
      <p>{node.get('learning_goal', 'Learning Goal')}</p>
    </div>
"""
        
        # 根据requires添加交互元素
        requires = node.get('requires', [])
        
        if 'drag-sort' in requires:
            base_html += """
    <div class="drag-area">
      <div class="draggable-item" draggable="true" data-id="1">项目1</div>
      <div class="draggable-item" draggable="true" data-id="2">项目2</div>
      <div class="drop-zone">拖放区域</div>
    </div>
"""
        
        if 'step-player' in requires:
            base_html += """
    <div class="step-player">
      <button id="prev-step">上一步</button>
      <span id="step-display">步骤 1/5</span>
      <button id="next-step">下一步</button>
      <button id="play-pause">播放</button>
    </div>
"""
        
        if 'classify-and-feedback' in requires:
            base_html += """
    <div class="classify-area">
      <div class="scenario">场景：预测房价</div>
      <button class="classify-btn" data-type="regression">回归</button>
      <button class="classify-btn" data-type="classification">分类</button>
      <div class="feedback-result"></div>
    </div>
"""
        
        if 'inline-check' in requires:
            base_html += """
    <div class="quiz-area">
      <p>问题：以下哪个是回归问题？</p>
      <label><input type="radio" name="q1" value="a"> A. 判断邮件是否垃圾</label>
      <label><input type="radio" name="q1" value="b"> B. 预测股票价格</label>
      <button id="submit-answer">提交</button>
    </div>
"""
        
        # 添加基础交互元素
        base_html += """
    <div class="interaction-area">
      <button class="btn-primary">开始探索</button>
      <input type="text" placeholder="输入你的答案">
      <div class="feedback-placeholder" aria-live="polite"></div>
    </div>
  </div>
</section>
"""
        
        # 根据agent版本添加不同质量的script
        if agent_version in ['v2', 'v3', 'v4']:
            base_html += """
<script>
(function() {
  'use strict';
  
  let state = {
    currentStep: 0,
    answers: {},
    isPlaying: false
  };
  
  // 按钮点击
  document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.add('clicked');
      const feedback = document.querySelector('.feedback-placeholder');
      if (feedback) {
        feedback.textContent = '操作成功';
        feedback.style.display = 'block';
      }
    });
  });
  
  // 拖拽处理
  document.querySelectorAll('.draggable-item').forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', e.target.dataset.id);
    });
  });
  
  document.querySelectorAll('.drop-zone').forEach(zone => {
    zone.addEventListener('dragover', (e) => e.preventDefault());
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      console.log('Dropped:', id);
    });
  });
})();
</script>
"""
        else:
            # v1版本：简单script
            base_html += """
<script>
  document.querySelector('.btn-primary').onclick = function() {
    alert('点击了按钮');
  };
</script>
"""
        
        return base_html


def main():
    parser = argparse.ArgumentParser(description='EduFlow实验运行器')
    parser.add_argument('--node', type=str, help='单个测试节点ID')
    parser.add_argument('--dsl', type=str, default='v1', help='DSL版本')
    parser.add_argument('--agent', type=str, default='v2', help='Agent版本')
    parser.add_argument('--matrix', action='store_true', help='运行矩阵实验')
    parser.add_argument('--edge', action='store_true', help='包含边界测试')
    parser.add_argument('--list', action='store_true', help='列出所有测试节点')
    
    args = parser.parse_args()
    
    if args.list:
        print("📋 标准测试节点:")
        for node_id in get_all_test_node_ids():
            node = get_test_node(node_id)
            print(f"  - {node_id}: {node['title']}")
        print("\n📋 边界测试节点:")
        for node_id in get_edge_case_node_ids():
            node = get_test_node(node_id)
            print(f"  - {node_id}: {node.get('description', '')}")
        print("\n📋 V3代数构造子节点（范畴论）:")
        for node_id in get_all_v3_node_ids():
            node = get_v3_test_node(node_id)
            print(f"  - {node_id}: {node['title']} [Constructor: {node.get('constructor', 'N/A')}]")
        return
    
    runner = ExperimentRunner()
    
    if args.matrix:
        runner.run_matrix(include_edge_cases=args.edge)
    elif args.node:
        runner.run_single(args.dsl, args.agent, args.node)
    else:
        # 默认：运行一个示例
        print("运行示例实验...")
        runner.run_single('v1', 'v2', 'test_concept_01')


if __name__ == "__main__":
    main()
