"""
DSL v2: Chat Widget 代码片段生成器

为问答类 interaction_pattern 生成内嵌的流式对话 widget HTML。
widget 直接调用 /v2/chat SSE 端点，实现流式输出。

支持的 pattern：
  - invariant_detection_lab     (pattern_extraction)
  - rule_construction_prompt    (level_elevation)
  - example_generation_task     (instantiation)
  - hypothesis_swap_panel       (assumption_replacement)
  - analogy_mapping_board       (analogical_transfer)
"""

from typing import Dict, Any, Optional


def build_chat_widget(
    topic: str,
    question: str,
    model_answer: str,
    pattern: str,
    placeholder: str = "输入你的想法...",
    api_base: str = "http://localhost:8000",
) -> str:
    """
    返回一段完整的 HTML+CSS+JS，可直接插入任何页面。
    替换原有的静态 textarea + 关键词匹配反馈。
    """

    # 转义单引号，防止 JS 字符串注入
    def esc(s: str) -> str:
        return s.replace("\\", "\\\\").replace("'", "\\'").replace("\n", "\\n")

    # 截断过长的问题用于显示（header 里）
    q_short = question[:60] + "…" if len(question) > 60 else question

    return f"""
<!-- ═══════════════ DSL v2 Chat Widget ═══════════════ -->
<div class="chat-widget" id="chatWidget">
  <div class="chat-header">
    <span class="chat-icon">💬</span>
    <span class="chat-title">AI 导师 · Socratic 对话</span>
  </div>

  <!-- 当前问题高亮展示 -->
  <div class="chat-question-banner">
    <span class="chat-q-label">📌 思考题</span>
    <p class="chat-q-text">{esc(question)}</p>
  </div>

  <div class="chat-messages" id="chatMessages">
    <div class="chat-msg assistant">
      <div class="msg-bubble">
        {esc(question)}<br><br>请把你的想法写在下方，我会帮你检验和深化理解。
      </div>
    </div>
  </div>

  <div class="chat-input-area">
    <textarea
      id="chatInput"
      class="chat-textarea"
      placeholder="{placeholder}"
      rows="3"
    ></textarea>
    <button class="chat-send-btn" id="chatSendBtn" onclick="sendChatMessage()">
      发送
    </button>
  </div>
</div>

<style>
.chat-widget {{
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  margin-top: 24px;
  overflow: hidden;
  font-family: system-ui, -apple-system, sans-serif;
}}

.chat-header {{
  background: #0d1117;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #21262d;
}}

.chat-icon {{ font-size: 18px; }}

.chat-title {{
  font-weight: 600;
  color: #4fc3f7;
  font-size: 15px;
}}

.chat-question-banner {{
  background: linear-gradient(135deg, #0d2137 0%, #0d1117 100%);
  border-bottom: 1px solid #1f4068;
  padding: 12px 20px;
}}

.chat-q-label {{
  font-size: 11px;
  font-weight: 700;
  color: #4fc3f7;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 4px;
}}

.chat-q-text {{
  font-size: 14px;
  color: #cae8ff;
  line-height: 1.5;
  margin: 0;
}}

.chat-messages {{
  padding: 16px 20px;
  max-height: 360px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  scroll-behavior: smooth;
}}

.chat-msg {{
  display: flex;
  gap: 10px;
  animation: msgFadeIn 0.25s ease;
}}

@keyframes msgFadeIn {{
  from {{ opacity: 0; transform: translateY(6px); }}
  to   {{ opacity: 1; transform: translateY(0); }}
}}

.chat-msg.user {{ flex-direction: row-reverse; }}

.msg-bubble {{
  max-width: 78%;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
}}

.chat-msg.assistant .msg-bubble {{
  background: #21262d;
  color: #e6edf3;
  border-bottom-left-radius: 4px;
}}

.chat-msg.user .msg-bubble {{
  background: #1a3a5c;
  color: #cae8ff;
  border-bottom-right-radius: 4px;
}}

.msg-bubble.streaming::after {{
  content: '▋';
  animation: blink 0.7s step-end infinite;
  color: #4fc3f7;
}}

@keyframes blink {{
  50% {{ opacity: 0; }}
}}

.chat-input-area {{
  padding: 12px 16px;
  border-top: 1px solid #30363d;
  display: flex;
  gap: 10px;
  align-items: flex-end;
}}

.chat-textarea {{
  flex: 1;
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 10px 14px;
  color: #e6edf3;
  font-size: 14px;
  resize: none;
  font-family: inherit;
  line-height: 1.5;
  transition: border-color 0.2s;
}}

.chat-textarea:focus {{
  outline: none;
  border-color: #4fc3f7;
}}

.chat-send-btn {{
  background: #4fc3f7;
  color: #0d1117;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}}

.chat-send-btn:hover {{ background: #29b6f6; }}
.chat-send-btn:disabled {{
  background: #37474f;
  color: #8b949e;
  cursor: not-allowed;
}}
</style>

<script>
(function() {{
  // ── 配置 ──────────────────────────────────────────
  const CHAT_CONFIG = {{
    topic:       '{esc(topic)}',
    question:    '{esc(question)}',
    modelAnswer: '{esc(model_answer)}',
    pattern:     '{esc(pattern)}',
    apiBase:     '{api_base}',
  }};

  let chatHistory = [];
  let isStreaming = false;

  // ── 发送消息 ──────────────────────────────────────
  window.sendChatMessage = function() {{
    if (isStreaming) return;

    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    // 显示用户消息
    appendMessage('user', text);
    chatHistory.push({{ role: 'user', content: text }});
    input.value = '';
    input.style.height = 'auto';

    // 禁用发送按钮
    const btn = document.getElementById('chatSendBtn');
    btn.disabled = true;
    btn.textContent = '思考中...';
    isStreaming = true;

    // 创建 assistant 消息气泡（流式填充）
    const bubbleEl = appendMessage('assistant', '');
    bubbleEl.classList.add('streaming');

    // 调用流式 API
    fetch(CHAT_CONFIG.apiBase + '/v2/chat', {{
      method: 'POST',
      headers: {{ 'Content-Type': 'application/json' }},
      body: JSON.stringify({{
        topic:         CHAT_CONFIG.topic,
        question:      CHAT_CONFIG.question,
        model_answer:  CHAT_CONFIG.modelAnswer,
        student_input: text,
        history:       chatHistory.slice(0, -1),  // 不含当前这条
        pattern:       CHAT_CONFIG.pattern,
      }}),
    }})
    .then(res => {{
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let fullText = '';

      function pump() {{
        return reader.read().then(({{ done, value }}) => {{
          if (done) {{
            finishStream(bubbleEl, fullText, btn);
            return;
          }}

          buffer += decoder.decode(value, {{ stream: true }});
          const lines = buffer.split('\\n');
          buffer = lines.pop();  // 保留不完整的行

          for (const line of lines) {{
            if (!line.startsWith('data: ')) continue;
            const payload = line.slice(6).trim();
            if (payload === '[DONE]') {{
              finishStream(bubbleEl, fullText, btn);
              return;
            }}
            try {{
              const obj = JSON.parse(payload);
              if (obj.token) {{
                fullText += obj.token;
                bubbleEl.textContent = fullText;
                scrollToBottom();
              }}
              if (obj.error) {{
                bubbleEl.textContent = '⚠️ ' + obj.error;
                bubbleEl.classList.remove('streaming');
                finishStream(bubbleEl, fullText, btn);
              }}
            }} catch(e) {{}}
          }}

          return pump();
        }});
      }}

      return pump();
    }})
    .catch(err => {{
      bubbleEl.textContent = '⚠️ 网络错误：' + err.message;
      bubbleEl.classList.remove('streaming');
      finishStream(bubbleEl, '', btn);
    }});
  }};

  function finishStream(bubbleEl, fullText, btn) {{
    bubbleEl.classList.remove('streaming');
    if (fullText) {{
      chatHistory.push({{ role: 'assistant', content: fullText }});
    }}
    isStreaming = false;
    btn.disabled = false;
    btn.textContent = '发送';
    scrollToBottom();
  }}

  function appendMessage(role, text) {{
    const msgs = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'chat-msg ' + role;
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;
    div.appendChild(bubble);
    msgs.appendChild(div);
    scrollToBottom();
    return bubble;
  }}

  function scrollToBottom() {{
    const msgs = document.getElementById('chatMessages');
    msgs.scrollTop = msgs.scrollHeight;
  }}

  // Enter 发送（Shift+Enter 换行）
  document.getElementById('chatInput').addEventListener('keydown', function(e) {{
    if (e.key === 'Enter' && !e.shiftKey) {{
      e.preventDefault();
      sendChatMessage();
    }}
  }});

  // 自动调整高度
  document.getElementById('chatInput').addEventListener('input', function() {{
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
  }});
}})();
</script>
<!-- ═══════════════ End Chat Widget ═══════════════ -->
"""


# ── Pattern → 问题提取函数 ────────────────────────────────────

QA_PATTERNS = {
    "invariant_detection_lab",
    "rule_construction_prompt",
    "example_generation_task",
    "hypothesis_swap_panel",
    "analogy_mapping_board",
    "parallel_structure_view",
    "embedding_visualizer",
}


def extract_widget_config(ir_dict: Dict[str, Any]) -> Optional[Dict[str, str]]:
    """
    从 IR dict 中提取 chat widget 所需的配置。
    如果该 pattern 不需要 widget，返回 None。
    """
    pattern = ir_dict.get("interaction_pattern", "")
    if pattern not in QA_PATTERNS:
        return None

    topic = ir_dict.get("topic", ir_dict.get("operator_subtype", "")) or ""

    # 按 pattern 提取 question 和 model_answer
    def _s(v) -> str:
        return str(v) if v is not None else ""

    if pattern == "invariant_detection_lab":
        question = "观察以上实例，你发现了什么规律或不变量？"
        model_answer = _s(ir_dict.get("hidden_invariant"))
        placeholder = "描述你发现的规律..."

    elif pattern == "rule_construction_prompt":
        question = _s(ir_dict.get("prompt_template")) or "请总结出通用规则。"
        model_answer = _s(ir_dict.get("model_answer"))
        placeholder = "写出你归纳的规则..."

    elif pattern == "example_generation_task":
        question = "请构造一个满足约束的具体例子。"
        model_answer = _s(ir_dict.get("validation_criteria"))
        placeholder = "描述你的例子..."

    elif pattern == "hypothesis_swap_panel":
        question = "替换假设后，你预测会发生什么变化？"
        alts = ir_dict.get("alternatives") or [{}]
        model_answer = _s((alts[0] if alts else {}).get("consequence"))
        placeholder = "写出你的预测..."

    elif pattern == "analogy_mapping_board":
        td = ir_dict.get("target_domain") or {}
        question = f"类比已知领域，{_s(td.get('problem')) or '新问题'} 的解法是什么？"
        model_answer = _s(td.get("solution"))
        placeholder = "写出你的类比解法..."

    elif pattern == "parallel_structure_view":
        question = "两个领域之间存在什么结构上的对应关系？"
        model_answer = _s(ir_dict.get("isomorphism_map"))
        placeholder = "描述你发现的结构映射..."

    elif pattern == "embedding_visualizer":
        question = "内层结构嵌入外层结构时，哪些性质被保留，哪些丢失了？"
        model_answer = _s(ir_dict.get("preserved_properties"))
        placeholder = "分析保留和丢失的性质..."

    else:
        return None

    return {
        "topic": topic,
        "question": question,
        "model_answer": model_answer,
        "pattern": pattern,
        "placeholder": placeholder,
    }
