"""
Thin wrapper around the OpenAI Chat Completions API, with graceful fallback
when the dependency or API key is unavailable.
"""

from __future__ import annotations

import importlib
import json
from typing import Any, Dict, List, Optional

try:
    import httpx as _httpx
except ImportError:
    _httpx = None  # type: ignore

from app.config import Settings, get_settings
from app.tracing import LLMThoughtRecorder
from app.llm_rate_limiter import get_rate_limiter, RateLimitConfig

try:
    from openai import OpenAI
except ImportError:  # pragma: no cover - optional dependency
    OpenAI = None  # type: ignore

try:
    _zhipuai = importlib.import_module("zhipuai")
    ZhipuAI = getattr(_zhipuai, "ZhipuAI")
except (ImportError, AttributeError):  # pragma: no cover - optional dependency
    ZhipuAI = None  # type: ignore[assignment]


class LLMClient:
    """Simple helper around OpenAI/Zhipu Chat Completions API."""

    def __init__(self, settings: Optional[Settings] = None, enable_rate_limit: Optional[bool] = None):
        self.settings = settings or get_settings()
        self._client = None
        self._provider: Optional[str] = None
        self._thought_recorder = LLMThoughtRecorder(
            base_dir=self.settings.trace_thoughts_dir,
            enabled=self.settings.trace_thoughts_enabled,
        )
        # 初始化限流器（优先使用参数，否则使用配置）
        should_enable = enable_rate_limit if enable_rate_limit is not None else self.settings.enable_rate_limit
        if should_enable:
            from app.llm_rate_limiter import RateLimitConfig
            config = RateLimitConfig(
                requests_per_minute=self.settings.rate_limit_rpm,
                requests_per_hour=self.settings.rate_limit_rph,
                max_concurrent=self.settings.rate_limit_concurrent,
                enable_cache=self.settings.enable_llm_cache,
                cache_ttl_hours=self.settings.llm_cache_ttl_hours
            )
            self._rate_limiter = get_rate_limiter(config)
        else:
            self._rate_limiter = None

        if OpenAI and self.settings.openai_api_key:
            self._client = OpenAI(
                api_key=self.settings.openai_api_key,
                timeout=600.0  # 10分钟超时，给HTML生成充足时间
            )
            self._provider = "openai"
        elif ZhipuAI and self.settings.zhipu_api_key:
            # 使用 httpx.Timeout 分别设置各阶段超时
            # read=5400s(90min)：HTML生成+thinking模式下，模型可能需要较长时间才开始返回
            # write/connect 保持较短，pool 稍长
            _timeout = (
                _httpx.Timeout(connect=15.0, read=5400.0, write=30.0, pool=10.0)
                if _httpx is not None
                else 5400.0
            )
            self._client = ZhipuAI(
                api_key=self.settings.zhipu_api_key,
                timeout=_timeout,
            )
            self._provider = "zhipu"

    @property
    def available(self) -> bool:
        return self._client is not None

    def chat_completion(
        self,
        system_prompt: str,
        user_content: str,
        *,
        model: str,
        response_format: Optional[str] = None,
        temperature: float = 0.2,
        max_tokens: int = 10000,
        use_cache: bool = True,
    ) -> str:
        if not self._client:
            raise RuntimeError("LLM client not configured (missing dependency or API key)")

        # 如果启用了限流器，使用限流包装
        if self._rate_limiter:
            def _call_llm():
                if self._provider == "openai":
                    return self._chat_openai(
                        system_prompt,
                        user_content,
                        model=model,
                        response_format=response_format,
                        temperature=temperature,
                        max_tokens=max_tokens,
                    )
                elif self._provider == "zhipu":
                    return self._chat_zhipu(
                        system_prompt,
                        user_content,
                        model=model,
                        temperature=temperature,
                        max_tokens=max_tokens,
                    )
                else:
                    raise RuntimeError("No supported LLM provider is available")
            
            return self._rate_limiter.call_llm(
                llm_function=_call_llm,
                model=model,
                system_prompt=system_prompt,
                user_prompt=user_content,
                use_cache=use_cache
            )
        
        # 不使用限流器时的原有逻辑
        if self._provider == "openai":
            return self._chat_openai(
                system_prompt,
                user_content,
                model=model,
                response_format=response_format,
                temperature=temperature,
                max_tokens=max_tokens,
            )
        if self._provider == "zhipu":
            return self._chat_zhipu(
                system_prompt,
                user_content,
                model=model,
                temperature=temperature,
                max_tokens=max_tokens,
            )

        raise RuntimeError("No supported LLM provider is available")

    def _chat_openai(
        self,
        system_prompt: str,
        user_content: str,
        *,
        model: str,
        response_format: Optional[str],
        temperature: float,
        max_tokens: int,
    ) -> str:
        messages: List[Dict[str, str]] = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ]
        params: Dict[str, Any] = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }
        if response_format:
            params["response_format"] = {"type": response_format}

        response = self._client.chat.completions.create(**params)
        choice = response.choices[0]
        content = choice.message.content or ""
        thinking = self._extract_thinking(choice)
        self._record_thoughts(
            provider="openai",
            model=model,
            system_prompt=system_prompt,
            user_content=user_content,
            response_text=content,
            thinking=thinking,
            raw_response=self._safe_model_dump(response),
        )
        return content

    def _chat_zhipu(
        self,
        system_prompt: str,
        user_content: str,
        *,
        model: str,
        temperature: float,
        max_tokens: int,
    ) -> str:
        import logging
        logger = logging.getLogger(__name__)
        
        messages: List[Dict[str, Any]] = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_content},
        ]
        params: Dict[str, Any] = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }
        if self.settings.zhipu_thinking_enabled:
            params["thinking"] = {
                "enable": True,
                "token": max_tokens,  # 使用传入的 max_tokens，而不是固定的 settings 值
            }

        try:
            logger.info(f"🎯 调用GLM-4 API: model={model}, system_prompt长度={len(system_prompt)}, user_content长度={len(user_content)}")
            try:
                response = self._client.chat.completions.create(**params)
            except Exception as http_e:
                # httpx.ReadTimeout / ConnectTimeout 等会被 ZhipuAI SDK 包装，
                # 检查异常链里有没有超时相关信息
                err_str = str(type(http_e).__name__) + str(http_e)
                if any(kw in err_str.lower() for kw in ("timeout", "timed out", "readtimeout", "connecttimeout")):
                    raise TimeoutError(f"GLM-4 API read timeout: {http_e}") from http_e
                raise
            logger.info(f"✅ GLM-4 API调用成功")
            
            choice = response.choices[0]
            message_content = choice.message.content or []

            if isinstance(message_content, list):
                # Extract text segments in order
                content = "".join(
                    segment.get("text", "")
                    for segment in message_content
                    if isinstance(segment, dict) and segment.get("type") == "text"
                )
            else:
                content = str(message_content)

            thinking = self._extract_thinking(choice)
            self._record_thoughts(
                provider="zhipu",
                model=model,
                system_prompt=system_prompt,
                user_content=user_content,
                response_text=content,
                thinking=thinking,
                raw_response=self._safe_model_dump(response),
            )
            logger.info(f"📝 GLM-4返回内容长度: {len(content)}")
            return content
            
        except Exception as e:
            logger.error(f"❌ GLM-4 API调用失败: {type(e).__name__}: {str(e)}")
            logger.error(f"❌ 失败详情 - model={model}, system_prompt长度={len(system_prompt)}, user_content长度={len(user_content)}")
            import traceback
            logger.error(f"❌ 完整堆栈:\n{traceback.format_exc()}")
            raise RuntimeError(f"GLM-4 API调用失败: {type(e).__name__}: {str(e)}") from e

    def _record_thoughts(
        self,
        *,
        provider: str,
        model: str,
        system_prompt: str,
        user_content: str,
        response_text: str,
        thinking: Optional[str],
        raw_response: Optional[Dict[str, Any]],
    ) -> None:
        if not self._thought_recorder or not self._thought_recorder.enabled:
            return

        try:
            self._thought_recorder.record(
                provider=provider,
                model=model,
                system_prompt=system_prompt,
                user_content=user_content,
                response_text=response_text,
                thinking=thinking,
                raw_response=raw_response,
            )
        except Exception:
            # Tracing should never block the main flow.
            return

    @staticmethod
    def _safe_model_dump(response: Any) -> Optional[Dict[str, Any]]:
        if response is None:
            return None

        dump_candidate: Any
        if hasattr(response, "model_dump"):
            dump_candidate = response.model_dump()
        elif hasattr(response, "dict"):
            dump_candidate = response.dict()
        else:
            dump_candidate = response

        if isinstance(dump_candidate, dict):
            return dump_candidate

        try:
            serialized = json.loads(json.dumps(dump_candidate, default=str))
        except (TypeError, ValueError):
            return None
        if isinstance(serialized, dict):
            return serialized
        return {"raw": serialized}

    @staticmethod
    def _extract_thinking(choice: Any) -> Optional[str]:
        if choice is None:
            return None

        potential_attrs = [
            getattr(choice, "thinking", None),
            getattr(getattr(choice, "message", None), "thinking", None),
            getattr(getattr(choice, "message", None), "reasoning", None),
        ]
        for attr in potential_attrs:
            if not attr:
                continue
            if isinstance(attr, list):
                return " ".join(str(chunk) for chunk in attr if chunk)
            if isinstance(attr, dict):
                return json.dumps(attr, ensure_ascii=False)
            return str(attr)
        return None


__all__ = ["LLMClient"]


