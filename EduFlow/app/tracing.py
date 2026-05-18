"""Utilities for recording LLM prompts, responses, and thinking traces."""

from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Optional, Union

_PROJECT_ROOT = Path(__file__).resolve().parents[1]


class LLMThoughtRecorder:
    """Persist raw LLM conversations (including thinking traces) for auditing."""

    def __init__(
        self,
        base_dir: Union[str, Path, None] = None,
        *,
        enabled: bool = True,
    ) -> None:
        self.enabled = enabled

        resolved_dir = self._resolve_dir(base_dir)
        self.base_dir = resolved_dir

        if self.enabled:
            self.base_dir.mkdir(parents=True, exist_ok=True)

    def record(
        self,
        *,
        provider: str,
        model: str,
        system_prompt: str,
        user_content: str,
        response_text: str,
        thinking: Optional[str] = None,
        raw_response: Optional[Dict[str, Any]] = None,
    ) -> None:
        if not self.enabled:
            return

        payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "provider": provider,
            "model": model,
            "system_prompt": system_prompt,
            "user_content": user_content,
            "response_text": response_text,
            "thinking": thinking,
            "raw_response": raw_response,
        }

        trace_name = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
        trace_file = self.base_dir / f"{trace_name}-{uuid.uuid4().hex[:8]}.json"
        trace_file.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )

    @staticmethod
    def _resolve_dir(base_dir: Union[str, Path, None]) -> Path:
        if base_dir is None:
            return _PROJECT_ROOT / "teaching_outputs" / "llm_thoughts"

        dir_path = Path(base_dir)
        if not dir_path.is_absolute():
            dir_path = (_PROJECT_ROOT / dir_path).resolve()
        return dir_path


__all__ = ["LLMThoughtRecorder"]





