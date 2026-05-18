# LLM调用限流和缓存系统

## 📋 问题背景

当多个用户同时使用EduFlow生成教案时，会遇到以下问题：

1. **API频率限制**：LLM提供商（智谱AI/OpenAI）有严格的调用频率限制
2. **并发冲突**：多个请求同时调用可能导致超出配额
3. **重复调用**：相同的prompt会重复调用LLM，浪费资源
4. **成本问题**：频繁调用增加API使用成本

## ✅ 解决方案

### 核心组件

#### 1. **LLMRateLimiter** (`app/llm_rate_limiter.py`)

**功能：**
- ✅ 令牌桶算法限流（分钟级+小时级）
- ✅ 并发控制（信号量机制）
- ✅ 智能缓存（基于prompt hash）
- ✅ 请求队列管理
- ✅ 统计信息追踪

**限流策略：**
```python
# 默认配置
requests_per_minute: 20   # 每分钟最多20个请求
requests_per_hour: 500    # 每小时最多500个请求
max_concurrent: 3         # 最多3个并发请求
cache_ttl_hours: 24       # 缓存24小时
```

**工作原理：**
```
用户请求 → 检查缓存 → 命中？返回缓存
                    ↓ 未命中
              获取并发槽位
                    ↓
              等待令牌桶
                    ↓
              调用LLM API
                    ↓
              保存到缓存
                    ↓
              返回结果
```

#### 2. **集成到LLMClient** (`app/llm.py`)

**自动启用：**
```python
# 默认启用限流
client = LLMClient()

# 禁用限流（不推荐）
client = LLMClient(enable_rate_limit=False)
```

**透明调用：**
```python
# 使用方式不变，限流自动生效
response = client.chat_completion(
    system_prompt="...",
    user_content="...",
    model="glm-4.6",
    use_cache=True  # 可选：是否使用缓存
)
```

#### 3. **配置管理** (`app/config.py`)

**环境变量配置：**
```bash
# .env 文件
ENABLE_RATE_LIMIT=1              # 启用限流
RATE_LIMIT_RPM=20                # 每分钟请求数
RATE_LIMIT_RPH=500               # 每小时请求数
RATE_LIMIT_CONCURRENT=3          # 最大并发数
ENABLE_LLM_CACHE=1               # 启用缓存
LLM_CACHE_TTL_HOURS=24           # 缓存有效期
```

**动态调整：**
```python
from app.config import get_settings

settings = get_settings()
settings.rate_limit_rpm = 30  # 临时调整
```

## 🚀 使用指南

### 场景1：单用户使用

**无需任何配置**，系统自动：
- 缓存相同的prompt响应
- 避免短时间内重复调用
- 记录调用统计

### 场景2：多用户并发（5-10人）

**推荐配置：**
```bash
RATE_LIMIT_RPM=30
RATE_LIMIT_RPH=800
RATE_LIMIT_CONCURRENT=5
```

**预期效果：**
- 每个用户平均每分钟可发起6次请求
- 缓存命中率约40-60%
- 等待时间通常<5秒

### 场景3：高并发（10+人）

**推荐配置：**
```bash
RATE_LIMIT_RPM=50
RATE_LIMIT_RPH=1500
RATE_LIMIT_CONCURRENT=8
ENABLE_LLM_CACHE=1
```

**额外措施：**
1. 启用Redis缓存（替代本地文件缓存）
2. 部署多个LLM服务实例
3. 实现请求优先级队列

## 📊 监控和调试

### 查看统计信息

**方法1：Python代码**
```python
from app.llm_rate_limiter import get_rate_limiter

limiter = get_rate_limiter()
stats = limiter.get_stats()

print(f"总请求数: {stats['total_requests']}")
print(f"缓存命中: {stats['cache_hits']}")
print(f"命中率: {stats['cache_hit_rate']:.1%}")
print(f"限流次数: {stats['rate_limited']}")
print(f"平均等待: {stats['avg_wait_time']:.1f}s")
```

**方法2：API端点**
```bash
# 获取统计信息
curl http://localhost:3000/api/admin/llm-stats

# 清空缓存
curl -X POST http://localhost:3000/api/admin/llm-stats \
  -H "Content-Type: application/json" \
  -d '{"action": "clear_cache"}'
```

### 日志输出

限流器会自动输出关键信息：
```
[Cache] 📦 加载了 15 个缓存条目
[Cache] ✅ 命中缓存 (age: 2.3h)
[RateLimit] 🚦 当前并发: 2/3
[RateLimit] ⏱️ 等待 1.2s
[RateLimit] ✅ LLM调用成功 (3.5s)
```

## 🔧 故障排查

### 问题1：频繁触发限流

**症状：**
```
Rate limit exceeded, waited 60.0s
```

**解决方案：**
1. 增加 `RATE_LIMIT_RPM` 和 `RATE_LIMIT_RPH`
2. 检查是否有重复请求（启用缓存）
3. 优化prompt，减少不必要的LLM调用

### 问题2：缓存未生效

**症状：**
```
cache_hit_rate: 0.0
```

**解决方案：**
1. 确认 `ENABLE_LLM_CACHE=1`
2. 检查缓存目录权限：`teaching_outputs/llm_cache`
3. 查看缓存文件是否存在

### 问题3：等待时间过长

**症状：**
```
[RateLimit] ⏱️ 等待 30.0s
```

**解决方案：**
1. 增加并发数：`RATE_LIMIT_CONCURRENT=5`
2. 检查是否有长时间运行的请求阻塞队列
3. 考虑实现请求超时机制

## 🎯 最佳实践

### 1. 合理设置限流参数

**保守配置（稳定优先）：**
```bash
RATE_LIMIT_RPM=15
RATE_LIMIT_RPH=400
RATE_LIMIT_CONCURRENT=2
```

**激进配置（性能优先）：**
```bash
RATE_LIMIT_RPM=40
RATE_LIMIT_RPH=1000
RATE_LIMIT_CONCURRENT=6
```

### 2. 充分利用缓存

**提高命中率的技巧：**
- 标准化prompt模板
- 避免在prompt中包含时间戳
- 对于相同主题，复用learner_profile

### 3. 监控和告警

**关键指标：**
- `cache_hit_rate` > 40%（良好）
- `rate_limited` < 5%（可接受）
- `avg_wait_time` < 3s（优秀）

### 4. 降级策略

**当LLM不可用时：**
```python
try:
    response = client.chat_completion(...)
except Exception as e:
    # 降级方案1：使用预生成模板
    response = load_template(topic)
    
    # 降级方案2：返回简化版本
    response = generate_simple_version(topic)
```

## 📈 性能优化

### 缓存优化

**当前实现：** 文件系统缓存
**优化方案：** Redis缓存

```python
# 未来优化：使用Redis
import redis

class RedisCache:
    def __init__(self):
        self.redis = redis.Redis(host='localhost', port=6379)
    
    def get(self, key):
        data = self.redis.get(key)
        return json.loads(data) if data else None
    
    def set(self, key, value, ttl=86400):
        self.redis.setex(key, ttl, json.dumps(value))
```

### 并发优化

**当前实现：** 线程信号量
**优化方案：** 异步队列

```python
# 未来优化：使用asyncio
import asyncio

async def async_call_llm(prompt):
    async with semaphore:
        return await llm_client.async_chat_completion(prompt)
```

## 🔐 安全考虑

### 1. 缓存安全

- ✅ 缓存文件存储在本地，不包含敏感信息
- ✅ 使用SHA256哈希，防止prompt泄露
- ⚠️ 定期清理过期缓存

### 2. 限流绕过防护

- ✅ 全局单例模式，无法绕过
- ✅ 线程安全的令牌桶实现
- ⚠️ 需要防止恶意用户清空缓存

## 📚 相关文件

- `EduFlow/app/llm_rate_limiter.py` - 限流器核心实现
- `EduFlow/app/llm.py` - LLM客户端集成
- `EduFlow/app/config.py` - 配置管理
- `app/api/admin/llm-stats/route.ts` - 监控API
- `teaching_outputs/llm_cache/` - 缓存存储目录

## 🆘 获取帮助

**问题反馈：**
1. 查看日志：`teaching_outputs/llm_thoughts/`
2. 检查统计：`/api/admin/llm-stats`
3. 清空缓存重试：`limiter.clear_cache()`

**常见错误码：**
- `Rate limit exceeded` - 超出频率限制
- `Timeout` - LLM响应超时
- `Cache error` - 缓存读写失败
