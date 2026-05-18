"""
端到端教案生成 API
使用 _e2e_generator.py 的高质量生成流程
"""

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List, AsyncGenerator
import os
import json
from datetime import datetime
import asyncio

from ..agents._e2e_generator import run_e2e
from ..agents.v2_ir_schema import LearnerProfile, LEARNER_PRESETS
from ..llm import LLMClient
from ..config import get_settings

router = APIRouter(prefix="/v2", tags=["e2e"])


class E2EGenerateRequest(BaseModel):
    """端到端生成请求"""
    topic: str = Field(..., description="知识主题，如'贝叶斯推断'")
    topic_context: str = Field("", description="主题背景描述")
    learner_profile: Optional[Dict[str, Any]] = Field(
        None,
        description="学习者画像，如果为空则使用默认预设"
    )
    learner_preset: str = Field(
        "undergrad_cs",
        description="学习者预设名称，可选: " + ", ".join(LEARNER_PRESETS.keys())
    )
    output_subdir: Optional[str] = Field(
        None,
        description="输出子目录名，默认使用主题名"
    )
    use_planner: bool = Field(
        True,
        description="是否使用 LLM 规划算子序列，False 则遍历所有算子"
    )
    operators: Optional[List[str]] = Field(
        None,
        description="手动指定算子列表，如果指定则忽略 use_planner"
    )
    operator_contexts: Dict[str, Dict] = Field(
        default_factory=dict,
        description="每个算子的上下文参数"
    )
    save_to_library: bool = Field(
        True,
        description="是否保存到 library 文件系统（命令行生成=True，前端生成=False）"
    )


class E2EGenerateResponse(BaseModel):
    """端到端生成响应"""
    success: bool
    output_dir: str
    topic: str
    lesson_title: str
    teaching_rationale: str
    total_steps: int
    ir_success: int
    html_success: int
    results: List[Dict[str, Any]]
    meta_path: str
    composition_html_url: Optional[str] = None
    error: Optional[str] = None


@router.post("/generate/stream")
async def generate_lesson_e2e_stream(request: E2EGenerateRequest):
    """
    流式生成端点：先推送DSL骨架，再逐个推送HTML节点
    避免长时间等待导致超时
    """
    async def generate_stream() -> AsyncGenerator[str, None]:
        try:
            # 1. 准备学习者画像
            if request.learner_profile:
                learner_profile = LearnerProfile.from_dict(request.learner_profile)
            else:
                if request.learner_preset not in LEARNER_PRESETS:
                    yield f"data: {{\"event\":\"error\",\"message\":\"未知的学习者预设: {request.learner_preset}\"}}\n\n"
                    return
                learner_profile = LEARNER_PRESETS[request.learner_preset]
            
            # 2. 生成lesson_id
            import uuid
            import re
            if request.output_subdir:
                output_subdir = request.output_subdir
            else:
                lesson_uuid = str(uuid.uuid4())[:8]
                ascii_parts = re.findall(r'[A-Za-z0-9]+', request.topic)
                if ascii_parts:
                    slug_prefix = '_'.join(ascii_parts[:3]).lower()
                    output_subdir = f"{slug_prefix}_{lesson_uuid}"
                else:
                    output_subdir = f"lesson_{lesson_uuid}"
            
            # 3. 初始化LLM
            settings = get_settings()
            client = LLMClient(settings)
            
            # 推送开始消息
            yield f"data: {{\"event\":\"start\",\"lesson_id\":\"{output_subdir}\"}}\n\n"
            
            # 4. 调用生成器，使用回调函数实时推送
            from ..agents._e2e_generator import run_e2e_streaming
            
            async for event in run_e2e_streaming(
                topic=request.topic,
                topic_context=request.topic_context,
                learner_profile=learner_profile,
                operator_contexts=request.operator_contexts,
                output_subdir=output_subdir,
                client=client,
                use_planner=request.use_planner,
                operators=request.operators,
                save_to_filesystem=request.save_to_library,
            ):
                yield f"data: {json.dumps(event, ensure_ascii=False)}\n\n"
            
            # 推送完成消息
            yield f"data: {{\"event\":\"done\"}}\n\n"
            
        except Exception as e:
            import traceback
            error_msg = traceback.format_exc()
            yield f"data: {{\"event\":\"error\",\"message\":\"{str(e)}\"}}\n\n"
    
    return StreamingResponse(
        generate_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        }
    )


class RegenNodeRequest(BaseModel):
    """单节点重新生成请求"""
    node_id: str
    step_title: str
    operator_subtype: str
    topic: str = Field("", description="知识主题，用于上下文")
    topic_context: str = Field("", description="主题背景")
    learner_profile: Optional[Dict[str, Any]] = Field(None)
    learner_preset: str = Field("undergrad_cs")


class RegenNodeResponse(BaseModel):
    success: bool
    node_id: str
    html_content: Optional[str] = None
    error: Optional[str] = None


@router.post("/regen-node", response_model=RegenNodeResponse)
async def regen_single_node(request: RegenNodeRequest):
    """重新生成单个节点的HTML"""
    try:
        if request.learner_profile:
            learner_profile = LearnerProfile.from_dict(request.learner_profile)
        else:
            learner_profile = LEARNER_PRESETS.get(request.learner_preset, LEARNER_PRESETS["undergrad_cs"])

        settings = get_settings()
        client = LLMClient(settings)

        from ..agents.v2_ir_generator import generate_ir
        from ..agents.v2_sectional_compiler import compile_ir_to_html_sectional
        from ..agents.v2_operator_registry import explain_selection
        import tempfile

        subtype = request.operator_subtype
        topic = request.topic or request.step_title
        topic_context = request.topic_context

        selection = explain_selection(subtype, None)
        pattern = selection["selected_pattern"]

        ir_dict = await asyncio.get_event_loop().run_in_executor(
            None,
            lambda: generate_ir(subtype, topic, topic_context, client, {}, learner_profile=learner_profile, enable_web_search=True)
        )

        fd, html_path = tempfile.mkstemp(suffix=".html", prefix=f"regen_{request.node_id}_")
        os.close(fd)

        await asyncio.get_event_loop().run_in_executor(
            None,
            lambda: compile_ir_to_html_sectional(
                ir_dict=ir_dict,
                output_path=html_path,
                llm_client=client,
                inject_chat_widget=True,
            )
        )

        with open(html_path, "r", encoding="utf-8") as f:
            html_content = f.read()

        try:
            os.unlink(html_path)
        except Exception:
            pass

        return RegenNodeResponse(success=True, node_id=request.node_id, html_content=html_content)

    except Exception as e:
        import traceback
        traceback.print_exc()
        return RegenNodeResponse(success=False, node_id=request.node_id, error=str(e))


@router.post("/generate", response_model=E2EGenerateResponse)
async def generate_lesson_e2e(request: E2EGenerateRequest):
    """
    使用 _e2e_generator.py 的完整流程生成高质量教案
    
    生成流程：
    1. LLM 规划算子序列（或使用指定算子）
    2. 为每个算子生成 IR
    3. 使用 compile_ir_to_html_sectional 分段编译 HTML
    4. 生成独立的 HTML 文件
    5. 创建 composition.html 组合页面
    
    示例：
    ```json
    {
      "topic": "PageRank 算法",
      "topic_context": "理解搜索引擎排名的核心算法",
      "learner_preset": "undergrad_cs",
      "use_planner": true
    }
    ```
    """
    try:
        # 1. 准备学习者画像
        if request.learner_profile:
            learner_profile = LearnerProfile.from_dict(request.learner_profile)
        else:
            if request.learner_preset not in LEARNER_PRESETS:
                raise HTTPException(
                    status_code=400,
                    detail=f"未知的学习者预设: {request.learner_preset}。可用: {list(LEARNER_PRESETS.keys())}"
                )
            learner_profile = LEARNER_PRESETS[request.learner_preset]
        
        # 2. 准备输出目录 - 生成URL安全的ID
        import uuid
        import re
        if request.output_subdir:
            output_subdir = request.output_subdir
        else:
            # 使用UUID生成唯一的URL安全ID
            lesson_uuid = str(uuid.uuid4())[:8]  # 取前8位
            # 尝试提取英文关键词作为slug前缀
            ascii_parts = re.findall(r'[A-Za-z0-9]+', request.topic)
            if ascii_parts:
                slug_prefix = '_'.join(ascii_parts[:3]).lower()  # 最多3个词
                output_subdir = f"{slug_prefix}_{lesson_uuid}"
            else:
                output_subdir = f"lesson_{lesson_uuid}"
        
        # 3. 初始化 LLM 客户端
        settings = get_settings()
        client = LLMClient(settings)
        
        print(f"\n{'='*60}")
        print(f"🚀 开始端到端生成教案")
        print(f"  主题: {request.topic}")
        print(f"  学情: {learner_profile.describe()}")
        print(f"  输出: {output_subdir}")
        print(f"{'='*60}\n")
        
        # 4. 调用 run_e2e 生成
        results = run_e2e(
            topic=request.topic,
            topic_context=request.topic_context,
            learner_profile=learner_profile,
            operator_contexts=request.operator_contexts,
            output_subdir=output_subdir,
            client=client,
            use_planner=request.use_planner,
            operators=request.operators,
            save_to_filesystem=request.save_to_library,  # 控制是否保存到文件系统
        )
        
        # 5. 统计结果
        ir_success = sum(1 for r in results if r["ir_status"] == "ok")
        html_success = sum(1 for r in results if r["html_status"] == "ok")
        
        # 6. 构建输出路径
        from ..agents._e2e_generator import LIBRARY_BASE
        output_dir = os.path.join(LIBRARY_BASE, output_subdir)
        meta_path = os.path.join(output_dir, "meta.json")
        
        # 7. 读取 meta.json 获取详细信息
        lesson_title = request.topic
        teaching_rationale = ""
        if os.path.exists(meta_path):
            with open(meta_path, "r", encoding="utf-8") as f:
                meta = json.load(f)
                lesson_title = meta.get("lesson_title", request.topic)
                teaching_rationale = meta.get("teaching_rationale", "")
        
        # 8. 检查是否生成了 composition.html
        composition_path = os.path.join(output_dir, "composition.html")
        composition_html_url = None
        if os.path.exists(composition_path):
            # 生成可访问的 URL（假设有静态文件服务）
            composition_html_url = f"/teaching_outputs/lesson_library/{output_subdir}/composition.html"
        
        return E2EGenerateResponse(
            success=True,
            output_dir=output_dir,
            topic=request.topic,
            lesson_title=lesson_title,
            teaching_rationale=teaching_rationale,
            total_steps=len(results),
            ir_success=ir_success,
            html_success=html_success,
            results=results,
            meta_path=meta_path,
            composition_html_url=composition_html_url,
        )
        
    except Exception as e:
        import traceback
        print(f"❌ 端到端生成失败:")
        print(traceback.format_exc())
        
        return E2EGenerateResponse(
            success=False,
            output_dir="",
            topic=request.topic,
            lesson_title=request.topic,
            teaching_rationale="",
            total_steps=0,
            ir_success=0,
            html_success=0,
            results=[],
            meta_path="",
            error=str(e),
        )
