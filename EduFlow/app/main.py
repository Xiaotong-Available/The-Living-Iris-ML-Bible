"""FastAPI entrypoint for the EduFlow DSL backend."""

from __future__ import annotations

import re
from typing import Dict

import os
from pathlib import Path

from fastapi import Depends, FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .routes import v2_chat_router
from .routes.library import router as library_router
from .routes.v2_e2e import router as v2_e2e_router
from .agents import (
    # DSL v1
    HTMLVisualAgent,
    # DSL v2
    ContractHTMLAgent,
    # DSL v2 IR+Compiler (新版)
    DSLV2HTMLAgent,
    # DSL v3
    SlotFillerHTMLAgent,
    # 通用组件
    LessonPlannerAgent,
    LessonPlanDocumentAgent,
    MarkdownScriptAgent,
    HTMLQualityChecker,
)
from .models import (
    EduFlowNode,
    NodeHTMLResponse,
    NodeMarkdownResponse,
    OutlineLessonRequest,
    OutlineLessonResponse,
    PlanLessonRequest,
    PlanLessonResponse,
)

app = FastAPI(
    title="EduFlow DSL Backend",
    version="0.1.0",
    description="Prototype backend exposing lesson planning and rendering agents.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", "null"],   # "null" covers file:// opened pages
    allow_origin_regex=r".*",      # catch-all fallback
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(v2_chat_router)
app.include_router(library_router)
app.include_router(v2_e2e_router)

# 静态文件服务：提供 lesson_library 中的 HTML 文件
# 前端通过 /lessons/{lesson_id}/{filename}.html 访问，避免 SSE 传输大文件
_LIBRARY_DIR = Path(__file__).parent.parent / "teaching_outputs" / "lesson_library"
_LIBRARY_DIR.mkdir(parents=True, exist_ok=True)
app.mount("/lessons", StaticFiles(directory=str(_LIBRARY_DIR), html=True), name="lessons")


# ---------------------------------------------------------------------- #
# Dependencies
# ---------------------------------------------------------------------- #
def get_lesson_planner() -> LessonPlannerAgent:
    """根据配置返回对应DSL版本的Planner
    
    版本说明:
    - v1: ZPD调控型（学情驱动）
    - v2: 契约型（可执行契约）
    - v3: 代数构造子型（范畴论）
    """
    from .config import get_settings
    settings = get_settings()
    
    dsl_version = settings.dsl_version.lower()
    
    if dsl_version in ("v1", "zpd"):
        print("📋 使用 DSL v1: ZPD调控型（学情驱动）")
    elif dsl_version in ("v2", "contract"):
        print("📋 使用 DSL v2: 契约型（可执行契约）")
    elif dsl_version in ("v3", "algebraic"):
        print("📋 使用 DSL v3: 代数构造子型（范畴论）")
    else:
        print(f"📋 未知DSL版本'{dsl_version}'，使用默认 v2")
    
    return LessonPlannerAgent()


def get_html_agent():
    """根据配置返回对应版本的HTML Agent
    
    版本配对说明（与DSL版本对应）:
    - v1: HTMLVisualAgent (自由度最高，原版24K prompt)
    - v2: ContractHTMLAgent (契约执行，先生成UI Plan)
    - v3: SlotFillerHTMLAgent (槽位填充，范畴论版)
    """
    from .config import get_settings
    settings = get_settings()
    
    version = settings.html_agent_version.lower()
    
    if version == "v1":
        agent = HTMLVisualAgent()
        print("🎨 使用 HTMLVisualAgent (v1: 自由度最高)")
    elif version == "v2":
        agent = ContractHTMLAgent()
        print("🎨 使用 ContractHTMLAgent (v2: 契约执行)")
    elif version == "v3":
        agent = SlotFillerHTMLAgent()
        print("🎨 使用 SlotFillerHTMLAgent (v3: 槽位填充)")
    elif version == "v4":
        agent = DSLV2HTMLAgent()
        print("🎨 使用 DSLV2HTMLAgent (v4: IR+Compiler，学情驱动)")
    else:
        print(f"⚠️ 未知Agent版本'{version}'，使用默认 v4 (DSLV2HTMLAgent)")
        agent = DSLV2HTMLAgent()
    
    return agent


def get_markdown_agent() -> MarkdownScriptAgent:
    return MarkdownScriptAgent()


# ---------------------------------------------------------------------- #
# Helpers
# ---------------------------------------------------------------------- #
def _ensure_lesson_id(request: OutlineLessonRequest) -> str:
    if request.lesson_id:
        return request.lesson_id
    # fallback: slugify title and prefix with LSN
    slug = re.sub(r"[^A-Za-z0-9]+", "-", request.lesson_title).strip("-")
    slug = slug or "lesson"
    return f"LSN-{slug[:24]}".upper()


def _build_plan_request(request: OutlineLessonRequest) -> PlanLessonRequest:
    lesson_id = _ensure_lesson_id(request)
    return PlanLessonRequest(
        lesson_id=lesson_id,
        lesson_title=request.lesson_title,
        lesson_outline=request.lesson_outline,
        knowledge_points=request.knowledge_points,
        target_students=request.target_students,
        time_budget_min=request.time_budget_min,
    )


# ---------------------------------------------------------------------- #
# Routes
# ---------------------------------------------------------------------- #
@app.post("/plan_lesson", response_model=PlanLessonResponse)
def plan_lesson(
    request_body: PlanLessonRequest,
    request: Request,
) -> PlanLessonResponse:
    """Generate an EduFlow node sequence for the given lesson description.
    
    支持通过Header指定DSL版本：
    - X-DSL-Version: v1/v2/v3
    """
    import os
    
    # 从header读取DSL版本
    dsl_version = request.headers.get("X-DSL-Version")
    if dsl_version:
        os.environ["DSL_VERSION"] = dsl_version
        print(f"📋 Planner DSL版本: {dsl_version}")
    
    # 获取对应版本的planner
    planner = get_lesson_planner()
    
    return planner.plan_lesson(request_body)


@app.post("/outline_lesson", response_model=OutlineLessonResponse)
def outline_lesson(
    request: OutlineLessonRequest,
    planner: LessonPlannerAgent = Depends(get_lesson_planner),
    html_agent: HTMLVisualAgent = Depends(get_html_agent),
    markdown_agent: MarkdownScriptAgent = Depends(get_markdown_agent),
) -> OutlineLessonResponse:
    """High-level helper that plans and optionally renders a lesson."""

    plan_request = _build_plan_request(request)
    plan = planner.plan_lesson(plan_request)

    html_fragments: Dict[str, str] = {}
    markdown_scripts: Dict[str, str] = {}

    if request.render_html:
        for node in plan.nodes:
            if node.agent_hooks.html_agent:
                html_fragments[node.node_id] = html_agent.render_node(node).html

    if request.render_markdown:
        for node in plan.nodes:
            if node.agent_hooks.markdown_agent:
                markdown_scripts[node.node_id] = markdown_agent.render_script(node).markdown

    return OutlineLessonResponse(
        plan=plan,
        html_fragments=html_fragments,
        markdown_scripts=markdown_scripts,
    )


@app.post("/node_html", response_model=NodeHTMLResponse)
def node_html(
    node: EduFlowNode,
    request: Request,
) -> NodeHTMLResponse:
    """Render a single EduFlow node into HTML.
    
    版本选择（优先级：Header > 环境变量 > 默认）：
    - Header X-DSL-Version: v1/v2/v3
    - Header X-Agent-Version: v1/v2/v3
    
    版本说明：
    - v1: 默认版本（自由度高）
    - v2: 契约版本（契约驱动）
    - v3: 代数构造子版本（槽位填充）
    """
    import os
    import traceback
    
    # 从header读取版本
    dsl_version = request.headers.get("X-DSL-Version")
    agent_version = request.headers.get("X-Agent-Version")
    
    # 如果header指定了版本，临时设置环境变量
    if dsl_version:
        os.environ["DSL_VERSION"] = dsl_version
        print(f"📋 DSL版本: {dsl_version}")
    if agent_version:
        os.environ["HTML_AGENT_VERSION"] = agent_version
        print(f"🎨 Agent版本: {agent_version}")
    
    try:
        # 获取对应版本的agent
        agent = get_html_agent()
        print(f"🎨 开始生成节点HTML: {node.node_id} - {node.title}")
        
        # 调用agent生成HTML
        result = agent.render_node(node)
        
        print(f"✅ HTML生成成功: {node.node_id}")
        return result
    except Exception as e:
        print(f"❌ HTML生成失败: {node.node_id}")
        print(f"❌ 错误类型: {type(e).__name__}")
        print(f"❌ 错误信息: {str(e)}")
        print(f"❌ 完整堆栈:")
        traceback.print_exc()
        raise


@app.post("/node_markdown", response_model=NodeMarkdownResponse)
def node_markdown(
    node: EduFlowNode,
    agent: MarkdownScriptAgent = Depends(get_markdown_agent),
) -> NodeMarkdownResponse:
    """Render a single EduFlow node into Markdown teacher script."""

    return agent.render_script(node)


__all__ = ["app"]



