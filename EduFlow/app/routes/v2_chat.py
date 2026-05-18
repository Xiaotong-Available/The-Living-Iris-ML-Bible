"""
DSL v2: 流式问答 API
POST /v2/chat  →  SSE 流式输出

ZhipuAI SDK 是同步的，用 asyncio.Queue + threading 桥接到 async generator。
"""

from __future__ import annotations

import asyncio
import json
import threading
from typing import AsyncGenerator, List, Dict, Any

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

router = APIRouter(prefix="/v2", tags=["v2-chat"])


class ChatRequest(BaseModel):
    topic: str
    question: str
    model_answer: str
    student_input: str
    history: List[Dict[str, Any]] = Field(default_factory=list)
    pattern: str = ""


SOCRATIC_SYSTEM = """你是一位 Socratic 风格的 AI 导师，专注于「{topic}」这个知识主题。

当前问题：{question}
参考答案（仅供你评估，不要直接说出）：{model_answer}

你的角色：
1. 不直接给出答案，而是通过追问引导学生自己发现
2. 如果学生回答方向正确，给予肯定并引导深入
3. 如果回答有偏差，用反例或追问纠正，不要直接否定
4. 如果学生已经答对，简洁确认并可以延伸一个思考题
5. 每次回复控制在 150 字以内，对话感强
6. 使用中文，语气亲切自然

禁止：直接复述参考答案；超过 200 字的回复"""


_SENTINEL = object()


async def _zhipu_stream_async(
    system: str,
    messages: List[Dict[str, Any]],
    model: str = "glm-4-flash",
) -> AsyncGenerator[str, None]:
    """
    ZhipuAI SDK 是同步阻塞的。
    用一个后台线程跑同步流，通过 asyncio.Queue 传回 async 上下文。
    默认用 glm-4-flash（无 thinking 模式，delta.content 正常流式输出）。
    """
    from app.config import get_settings
    settings = get_settings()

    queue: asyncio.Queue = asyncio.Queue()
    loop = asyncio.get_event_loop()

    def _run_sync():
        try:
            from zhipuai import ZhipuAI
            client = ZhipuAI(api_key=settings.zhipu_api_key)
            response = client.chat.completions.create(
                model=model,
                messages=[{"role": "system", "content": system}] + messages,
                stream=True,
                temperature=0.7,
                max_tokens=300,
            )
            for chunk in response:
                if chunk.choices and chunk.choices[0].delta.content:
                    token = chunk.choices[0].delta.content
                    loop.call_soon_threadsafe(queue.put_nowait, token)
        except Exception as e:
            loop.call_soon_threadsafe(queue.put_nowait, f"\n\n[错误: {e}]")
        finally:
            loop.call_soon_threadsafe(queue.put_nowait, _SENTINEL)

    thread = threading.Thread(target=_run_sync, daemon=True)
    thread.start()

    while True:
        item = await queue.get()
        if item is _SENTINEL:
            break
        yield f"data: {json.dumps({'token': item}, ensure_ascii=False)}\n\n"

    yield "data: [DONE]\n\n"


async def _openai_stream_async(
    system: str,
    messages: List[Dict[str, Any]],
) -> AsyncGenerator[str, None]:
    """OpenAI async SDK，原生支持 async for。"""
    try:
        from openai import AsyncOpenAI
        from app.config import get_settings
        settings = get_settings()
        client = AsyncOpenAI(api_key=settings.openai_api_key)

        stream = await client.chat.completions.create(
            model=settings.planner_model,
            messages=[{"role": "system", "content": system}] + messages,
            stream=True,
            temperature=0.7,
            max_tokens=300,
        )
        async for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content:
                token = chunk.choices[0].delta.content
                yield f"data: {json.dumps({'token': token}, ensure_ascii=False)}\n\n"
    except Exception as e:
        yield f"data: {json.dumps({'error': str(e)}, ensure_ascii=False)}\n\n"

    yield "data: [DONE]\n\n"


@router.post("/chat")
async def v2_chat(req: ChatRequest):
    """
    流式 Socratic 对话端点，返回 text/event-stream。

    事件格式：
        data: {"token": "..."}\n\n
        data: [DONE]\n\n
    """
    from app.config import get_settings
    settings = get_settings()

    system_prompt = SOCRATIC_SYSTEM.format(
        topic=req.topic,
        question=req.question,
        model_answer=req.model_answer,
    )

    messages = list(req.history)
    messages.append({"role": "user", "content": req.student_input})

    if settings.zhipu_api_key:
        gen = _zhipu_stream_async(system_prompt, messages, model="glm-4-flash")
    elif settings.openai_api_key:
        gen = _openai_stream_async(system_prompt, messages)
    else:
        async def _no_key():
            yield f"data: {json.dumps({'error': 'No LLM API key configured'}, ensure_ascii=False)}\n\n"
            yield "data: [DONE]\n\n"
        gen = _no_key()

    return StreamingResponse(
        gen,
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )
