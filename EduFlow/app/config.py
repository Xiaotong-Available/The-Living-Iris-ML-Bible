"""
应用级配置项。

目前仅包含 LLM 相关的模型名称与开关，支持通过环境变量覆盖：
- OPENAI_API_KEY
- PLANNER_MODEL
- HTML_MODEL
- MD_MODEL
- ENABLE_MOCK_MODE (值为 "0"/"1")
"""

from __future__ import annotations

import os
from functools import lru_cache
from typing import Optional

from pydantic import BaseModel, Field


class Settings(BaseModel):
    """集中管理所有动态配置。"""

    # OpenAI
    openai_api_key: Optional[str] = Field(
        default=None, description="OpenAI API key，留空则默认走 mock 逻辑"
    )
    # ZhipuAI
    zhipu_api_key: Optional[str] = Field(
        default='b5d762e8b1b54a518e2cdc04f30deac8.UirvSnPRPFKpVGbZ', description="智谱 AI API key，留空则不会初始化对应客户端"
    )
    zhipu_thinking_enabled: bool = Field(
        default=False, description="是否启用 glm 系列的思维链输出（thinking 模式会显著增加响应时间）"
    )
    zhipu_max_tokens: int = Field(
        default=8192, description="Zhipu 响应的最大 tokens，兼容 chat.completions.create"
    )

    # Shared model names
    planner_model: str = Field(default="glm-4.5", description="Lesson Planner 使用的模型")
    html_model: str = Field(default="glm-4.5", description="HTML Agent 使用的模型")
    html_agent_version: str = Field(
        default="v2",
        description="HTML Agent 版本: 'v1/original'(原版24K), 'v2/optimized'(压缩10K), 'v3/layered'(分层prompt), 'v4/contract'(契约执行)"
    )
    dsl_version: str = Field(
        default="v1",
        description="DSL/Planner 版本: 'v1'(元数据型), 'v2'(契约型，新增reveal_rule等字段)"
    )
    md_model: str = Field(default="glm-4.5", description="Markdown Agent 使用的模型")

    enable_mock_mode: bool = Field(
        default=True, description="是否启用内置 mock 逻辑（当没有 API Key 时自动启用）"
    )
    trace_thoughts_enabled: bool = Field(
        default=True,
        description="是否持久化记录大模型的思考过程与原始响应",
    )
    trace_thoughts_dir: str = Field(
        default="teaching_outputs/llm_thoughts",
        description="思考过程日志的输出目录（相对项目根目录或绝对路径）",
    )
    smtp_host: Optional[str] = Field(default=None, description="SMTP 服务器地址")
    smtp_port: int = Field(default=465, description="SMTP 服务器端口")
    smtp_username: Optional[str] = Field(default=None, description="SMTP 登录用户名")
    smtp_password: Optional[str] = Field(default=None, description="SMTP 登录密码")
    smtp_use_starttls: bool = Field(
        default=False, description="是否使用 STARTTLS（否则默认使用 SSL）"
    )
    smtp_from_address: Optional[str] = Field(
        default=None, description="发送方邮箱（留空则使用 smtp_username）"
    )
    teacher_email: Optional[str] = Field(
        default=None, description="接收生成教案的教师邮箱，支持逗号分隔多个地址"
    )
    
    # LLM限流配置
    enable_rate_limit: bool = Field(
        default=False, description="是否启用LLM调用限流（单用户场景下禁用以提高速度）"
    )
    rate_limit_rpm: int = Field(
        default=10, description="每分钟最大请求数（Requests Per Minute），GLM-4限频下的折中值"
    )
    rate_limit_rph: int = Field(
        default=500, description="每小时最大请求数（Requests Per Hour）"
    )
    rate_limit_concurrent: int = Field(
        default=1, description="最大并发请求数（智谱API限频严格，只允许串行）"
    )
    enable_llm_cache: bool = Field(
        default=True, description="是否启用LLM响应缓存"
    )
    llm_cache_ttl_hours: int = Field(
        default=24, description="LLM缓存有效期（小时）"
    )
    
    # API基础URL配置（用于HTML中的聊天组件）
    api_base_url: str = Field(
        default="http://localhost:8000",
        description="API基础URL，用于HTML中的AJAX请求（生产环境应设置为服务器地址）"
    )

    @classmethod
    def from_env(cls) -> "Settings":
        enable_mock_raw = os.getenv("ENABLE_MOCK_MODE")
        enable_mock = (
            enable_mock_raw is None or enable_mock_raw not in {"0", "false", "False"}
        )

        field_source = getattr(cls, "model_fields", None) or getattr(cls, "__fields__", {})
        default_zhipu_key = field_source["zhipu_api_key"].default  # type: ignore[index]
        zhipu_env = os.getenv("ZHIPU_API_KEY")
        zhipu_key = zhipu_env if zhipu_env not in {None, ""} else default_zhipu_key

        openai_key = os.getenv("OPENAI_API_KEY")
        prefers_openai = openai_key not in {None, ""}
        default_model = "gpt-4o-mini" if prefers_openai else "glm-4.5"

        return cls(
            openai_api_key=openai_key if openai_key not in {None, ""} else None,
            zhipu_api_key=zhipu_key,
            zhipu_thinking_enabled=os.getenv("ZHIPU_THINKING", "0") not in {"0", "false", "False"},
            zhipu_max_tokens=int(os.getenv("ZHIPU_MAX_TOKENS", "8192")),
            planner_model=os.getenv("PLANNER_MODEL", default_model),
            html_model=os.getenv("HTML_MODEL", default_model),
            html_agent_version=os.getenv("HTML_AGENT_VERSION", "v2"),
            dsl_version=os.getenv("DSL_VERSION", "v2"),
            md_model=os.getenv("MD_MODEL", default_model),
            enable_mock_mode=enable_mock if os.getenv("ENABLE_MOCK_MODE") else enable_mock,
            trace_thoughts_enabled=os.getenv("TRACE_THOUGHTS_ENABLED", "1")
            not in {"0", "false", "False"},
            trace_thoughts_dir=os.getenv("TRACE_THOUGHTS_DIR", "teaching_outputs/llm_thoughts"),
            smtp_host=os.getenv("SMTP_HOST") or None,
            smtp_port=int(os.getenv("SMTP_PORT", "465")),
            smtp_username=os.getenv("SMTP_USERNAME") or None,
            smtp_password=os.getenv("SMTP_PASSWORD") or None,
            smtp_use_starttls=os.getenv("SMTP_USE_STARTTLS", "0") not in {"0", "false", "False"},
            smtp_from_address=os.getenv("SMTP_FROM_ADDRESS") or None,
            teacher_email=os.getenv("TEACHER_EMAIL") or None,
            enable_rate_limit=os.getenv("ENABLE_RATE_LIMIT", "0") not in {"0", "false", "False"},
            rate_limit_rpm=int(os.getenv("RATE_LIMIT_RPM", "10")),
            rate_limit_rph=int(os.getenv("RATE_LIMIT_RPH", "500")),
            rate_limit_concurrent=int(os.getenv("RATE_LIMIT_CONCURRENT", "1")),
            enable_llm_cache=os.getenv("ENABLE_LLM_CACHE", "1") not in {"0", "false", "False"},
            llm_cache_ttl_hours=int(os.getenv("LLM_CACHE_TTL_HOURS", "24")),
            api_base_url=os.getenv("API_BASE_URL", "http://localhost:8000"),
        )


def get_settings() -> Settings:
    """动态读取配置，支持运行时修改环境变量。
    
    注意：不使用@lru_cache()，以便支持在路由中动态设置DSL_VERSION等环境变量。
    """

    settings = Settings.from_env()
    # 如果提供了任意 API Key，则默认关闭 mock；用户也可以强制开启
    if (settings.openai_api_key or settings.zhipu_api_key) and os.getenv("ENABLE_MOCK_MODE") is None:
        settings.enable_mock_mode = False
    return settings


__all__ = ["Settings", "get_settings"]


