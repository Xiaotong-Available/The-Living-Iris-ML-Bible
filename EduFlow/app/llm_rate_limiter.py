"""
LLM调用限流器 - 解决多用户并发时的API频率限制问题

核心功能：
1. 令牌桶算法限流
2. 请求队列管理
3. 智能缓存（基于prompt hash）
4. 降级策略
5. 并发控制
"""

import asyncio
import hashlib
import json
import time
from collections import deque
from dataclasses import dataclass
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Callable, Dict, Optional, Tuple
import threading


@dataclass
class RateLimitConfig:
    """限流配置"""
    requests_per_minute: int = 20  # 每分钟最大请求数
    requests_per_hour: int = 500   # 每小时最大请求数
    max_concurrent: int = 3        # 最大并发数
    retry_after_seconds: int = 60  # 限流后重试等待时间
    cache_ttl_hours: int = 24      # 缓存有效期（小时）
    enable_cache: bool = True      # 是否启用缓存


@dataclass
class CacheEntry:
    """缓存条目"""
    response: str
    timestamp: float
    model: str
    prompt_hash: str


class TokenBucket:
    """令牌桶算法实现"""
    
    def __init__(self, capacity: int, refill_rate: float):
        """
        Args:
            capacity: 桶容量（最大令牌数）
            refill_rate: 每秒补充的令牌数
        """
        self.capacity = capacity
        self.tokens = capacity
        self.refill_rate = refill_rate
        self.last_refill = time.time()
        self.lock = threading.Lock()
    
    def consume(self, tokens: int = 1) -> bool:
        """尝试消费令牌"""
        with self.lock:
            self._refill()
            if self.tokens >= tokens:
                self.tokens -= tokens
                return True
            return False
    
    def _refill(self):
        """补充令牌"""
        now = time.time()
        elapsed = now - self.last_refill
        new_tokens = elapsed * self.refill_rate
        self.tokens = min(self.capacity, self.tokens + new_tokens)
        self.last_refill = now
    
    def wait_time(self) -> float:
        """计算需要等待的时间（秒）"""
        with self.lock:
            self._refill()
            if self.tokens >= 1:
                return 0
            return (1 - self.tokens) / self.refill_rate


class LLMRateLimiter:
    """LLM调用限流器"""
    
    def __init__(self, config: Optional[RateLimitConfig] = None):
        self.config = config or RateLimitConfig()
        
        # 令牌桶：每分钟和每小时
        self.minute_bucket = TokenBucket(
            capacity=self.config.requests_per_minute,
            refill_rate=self.config.requests_per_minute / 60.0
        )
        self.hour_bucket = TokenBucket(
            capacity=self.config.requests_per_hour,
            refill_rate=self.config.requests_per_hour / 3600.0
        )
        
        # 并发控制
        self.semaphore = threading.Semaphore(self.config.max_concurrent)
        self.active_requests = 0
        self.active_lock = threading.Lock()
        
        # 请求队列
        self.queue: deque = deque()
        self.queue_lock = threading.Lock()
        
        # 缓存
        self.cache: Dict[str, CacheEntry] = {}
        self.cache_lock = threading.Lock()
        self.cache_dir = Path("teaching_outputs/llm_cache")
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        
        # 统计信息
        self.stats = {
            "total_requests": 0,
            "cache_hits": 0,
            "rate_limited": 0,
            "errors": 0,
            "avg_wait_time": 0.0
        }
        self.stats_lock = threading.Lock()
        
        # 加载持久化缓存
        if self.config.enable_cache:
            self._load_cache()
    
    def _compute_hash(self, model: str, system_prompt: str, user_prompt: str) -> str:
        """计算prompt的哈希值"""
        content = f"{model}|{system_prompt}|{user_prompt}"
        return hashlib.sha256(content.encode()).hexdigest()
    
    def _get_from_cache(self, prompt_hash: str) -> Optional[str]:
        """从缓存获取响应"""
        if not self.config.enable_cache:
            return None
        
        with self.cache_lock:
            entry = self.cache.get(prompt_hash)
            if entry:
                # 检查是否过期
                age_hours = (time.time() - entry.timestamp) / 3600
                if age_hours < self.config.cache_ttl_hours:
                    with self.stats_lock:
                        self.stats["cache_hits"] += 1
                    print(f"  [Cache] ✅ 命中缓存 (age: {age_hours:.1f}h)")
                    return entry.response
                else:
                    # 过期，删除
                    del self.cache[prompt_hash]
        return None
    
    def _save_to_cache(self, prompt_hash: str, response: str, model: str):
        """保存响应到缓存"""
        if not self.config.enable_cache:
            return
        
        entry = CacheEntry(
            response=response,
            timestamp=time.time(),
            model=model,
            prompt_hash=prompt_hash
        )
        
        with self.cache_lock:
            self.cache[prompt_hash] = entry
            # 持久化到磁盘
            cache_file = self.cache_dir / f"{prompt_hash}.json"
            try:
                cache_file.write_text(json.dumps({
                    "response": response,
                    "timestamp": entry.timestamp,
                    "model": model,
                    "created_at": datetime.now().isoformat()
                }), encoding="utf-8")
            except Exception as e:
                print(f"  [Cache] ⚠️ 保存缓存失败: {e}")
    
    def _load_cache(self):
        """从磁盘加载缓存"""
        try:
            for cache_file in self.cache_dir.glob("*.json"):
                try:
                    data = json.loads(cache_file.read_text(encoding="utf-8"))
                    prompt_hash = cache_file.stem
                    
                    # 检查是否过期
                    age_hours = (time.time() - data["timestamp"]) / 3600
                    if age_hours < self.config.cache_ttl_hours:
                        self.cache[prompt_hash] = CacheEntry(
                            response=data["response"],
                            timestamp=data["timestamp"],
                            model=data["model"],
                            prompt_hash=prompt_hash
                        )
                    else:
                        # 删除过期缓存文件
                        cache_file.unlink()
                except Exception as e:
                    print(f"  [Cache] ⚠️ 加载缓存文件失败 {cache_file.name}: {e}")
            
            print(f"  [Cache] 📦 加载了 {len(self.cache)} 个缓存条目")
        except Exception as e:
            print(f"  [Cache] ⚠️ 加载缓存失败: {e}")
    
    def _wait_for_rate_limit(self) -> float:
        """等待直到可以发送请求，返回等待时间"""
        wait_time = 0.0
        
        while True:
            # 检查分钟级限流
            minute_wait = self.minute_bucket.wait_time()
            hour_wait = self.hour_bucket.wait_time()
            max_wait = max(minute_wait, hour_wait)
            
            if max_wait == 0:
                # 尝试消费令牌
                if self.minute_bucket.consume() and self.hour_bucket.consume():
                    return wait_time
                # 消费失败，继续等待
                time.sleep(0.1)
                wait_time += 0.1
            else:
                # 需要等待
                sleep_time = min(max_wait, 1.0)  # 最多等1秒后重新检查
                time.sleep(sleep_time)
                wait_time += sleep_time
                
                if wait_time > self.config.retry_after_seconds:
                    with self.stats_lock:
                        self.stats["rate_limited"] += 1
                    raise Exception(f"Rate limit exceeded, waited {wait_time:.1f}s")
    
    def call_llm(
        self,
        llm_function: Callable[[], str],
        model: str,
        system_prompt: str,
        user_prompt: str,
        use_cache: bool = True
    ) -> str:
        """
        限流调用LLM
        
        Args:
            llm_function: 实际的LLM调用函数
            model: 模型名称
            system_prompt: 系统提示词
            user_prompt: 用户提示词
            use_cache: 是否使用缓存
            
        Returns:
            LLM响应
        """
        with self.stats_lock:
            self.stats["total_requests"] += 1
        
        # 1. 检查缓存
        if use_cache:
            prompt_hash = self._compute_hash(model, system_prompt, user_prompt)
            cached = self._get_from_cache(prompt_hash)
            if cached:
                return cached
        
        # 2. 并发控制
        with self.active_lock:
            self.active_requests += 1
            active = self.active_requests
        
        print(f"  [RateLimit] 🚦 当前并发: {active}/{self.config.max_concurrent}")
        
        try:
            # 3. 获取信号量（限制并发）
            self.semaphore.acquire()
            
            # 4. 限流等待
            wait_time = self._wait_for_rate_limit()
            if wait_time > 0:
                print(f"  [RateLimit] ⏱️ 等待 {wait_time:.1f}s")
                with self.stats_lock:
                    self.stats["avg_wait_time"] = (
                        self.stats["avg_wait_time"] * 0.9 + wait_time * 0.1
                    )
            
            # 5. 调用LLM
            start_time = time.time()
            try:
                response = llm_function()
                elapsed = time.time() - start_time
                print(f"  [RateLimit] ✅ LLM调用成功 ({elapsed:.1f}s)")
                
                # 6. 保存到缓存
                if use_cache:
                    self._save_to_cache(prompt_hash, response, model)
                
                return response
                
            except Exception as e:
                with self.stats_lock:
                    self.stats["errors"] += 1
                print(f"  [RateLimit] ❌ LLM调用失败: {e}")
                raise
        
        finally:
            # 7. 释放资源
            self.semaphore.release()
            with self.active_lock:
                self.active_requests -= 1
    
    def get_stats(self) -> Dict[str, Any]:
        """获取统计信息"""
        with self.stats_lock:
            stats = self.stats.copy()
        
        # 添加缓存信息
        with self.cache_lock:
            stats["cache_size"] = len(self.cache)
        
        # 计算命中率
        if stats["total_requests"] > 0:
            stats["cache_hit_rate"] = stats["cache_hits"] / stats["total_requests"]
        else:
            stats["cache_hit_rate"] = 0.0
        
        return stats
    
    def clear_cache(self):
        """清空缓存"""
        with self.cache_lock:
            self.cache.clear()
            # 删除缓存文件
            for cache_file in self.cache_dir.glob("*.json"):
                try:
                    cache_file.unlink()
                except Exception:
                    pass
        print("  [Cache] 🗑️ 缓存已清空")


# 全局单例
_global_limiter: Optional[LLMRateLimiter] = None
_limiter_lock = threading.Lock()


def get_rate_limiter(config: Optional[RateLimitConfig] = None) -> LLMRateLimiter:
    """获取全局限流器实例"""
    global _global_limiter
    
    if _global_limiter is None:
        with _limiter_lock:
            if _global_limiter is None:
                _global_limiter = LLMRateLimiter(config)
    
    return _global_limiter


def reset_rate_limiter():
    """重置全局限流器（主要用于测试）"""
    global _global_limiter
    with _limiter_lock:
        _global_limiter = None
