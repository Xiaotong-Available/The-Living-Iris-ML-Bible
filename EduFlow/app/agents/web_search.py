"""
Web Search Agent - 为教案生成提供最新知识增强

支持三种搜索引擎：
1. GLM-4内置搜索 - 智谱AI内置联网搜索（推荐，无需额外API）
2. Tavily API - AI优化的搜索引擎
3. SerpAPI - Google搜索API（备选）

使用场景：
- 在生成IR前搜索主题的最新资料、定义、应用
- 获取准确的技术细节和前沿进展
- 补充LLM训练数据中缺失的知识
"""

import os
import json
from typing import Dict, List, Optional, Any
from dataclasses import dataclass


@dataclass
class SearchResult:
    """搜索结果数据结构"""
    title: str
    url: str
    content: str
    score: float = 0.0


class WebSearchAgent:
    """Web搜索智能体，支持多种搜索引擎"""
    
    def __init__(self, provider: str = "glm", api_key: Optional[str] = None, llm_client=None):
        """
        初始化搜索智能体
        
        Args:
            provider: 搜索引擎提供商 ("glm" | "tavily" | "serpapi")
            api_key: API密钥，如果不提供则从环境变量读取
            llm_client: LLMClient实例（仅provider="glm"时需要）
        """
        self.provider = provider
        self.llm_client = llm_client
        
        if provider == "glm":
            # GLM内置搜索，使用现有的LLMClient
            if llm_client is None:
                # 尝试创建默认LLMClient
                try:
                    import sys
                    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
                    from app.llm import LLMClient
                    from app.config import get_settings
                    self.llm_client = LLMClient(get_settings())
                except ImportError:
                    raise ValueError("provider='glm'时需要提供llm_client参数")
            self.api_key = None  # GLM不需要额外API密钥
        else:
            # 第三方搜索引擎
            self.api_key = api_key or self._get_api_key()
            if not self.api_key:
                raise ValueError(f"未找到 {provider.upper()} API Key，请设置环境变量 {provider.upper()}_API_KEY")
    
    def _get_api_key(self) -> Optional[str]:
        """从环境变量获取API密钥"""
        env_var = f"{self.provider.upper()}_API_KEY"
        return os.getenv(env_var)
    
    def search(
        self,
        query: str,
        max_results: int = 5,
        search_depth: str = "advanced",
        include_answer: bool = True,
    ) -> Dict[str, Any]:
        """
        执行网络搜索
        
        Args:
            query: 搜索查询
            max_results: 最大结果数
            search_depth: 搜索深度 ("basic" | "advanced")
            include_answer: 是否包含AI总结的答案
        
        Returns:
            搜索结果字典，包含：
            - answer: AI总结的答案（如果include_answer=True）
            - results: 搜索结果列表
            - raw: 原始API响应
        """
        if self.provider == "glm":
            return self._search_glm(query, max_results, include_answer)
        elif self.provider == "tavily":
            return self._search_tavily(query, max_results, search_depth, include_answer)
        elif self.provider == "serpapi":
            return self._search_serpapi(query, max_results)
        else:
            raise ValueError(f"不支持的搜索提供商: {self.provider}")
    
    def _search_glm(
        self,
        query: str,
        max_results: int,
        include_answer: bool,
    ) -> Dict[str, Any]:
        """使用GLM-4内置Web搜索"""
        try:
            from zhipuai import ZhipuAI
        except ImportError:
            raise ImportError("请安装 zhipuai: pip install zhipuai")
        
        if not self.llm_client or not self.llm_client._client:
            raise ValueError("GLM搜索需要有效的LLMClient")
        
        # 使用ZhipuAI原生客户端
        client = self.llm_client._client
        
        # 定义Web搜索工具
        tools = [{
            "type": "web_search",
            "web_search": {
                "enable": True,
                "search_engine": "search_pro",  # 智谱AI自研搜索引擎
                "search_result": True,
                "count": max_results,
            }
        }]
        
        # 构建提示词
        if include_answer:
            prompt = f"""请搜索并总结以下主题的最新资料：{query}

要求：
1. 提供核心定义和原理
2. 列出最新进展和应用
3. 引用可靠来源"""
        else:
            prompt = query
        
        try:
            import signal, concurrent.futures
            # 用线程池+超时包裹，防止 GLM web_search API 无限挂起
            def _do_search():
                return client.chat.completions.create(
                    model="glm-4-air",
                    messages=[{"role": "user", "content": prompt}],
                    tools=tools,
                )
            _pool = concurrent.futures.ThreadPoolExecutor(max_workers=1)
            _fut = _pool.submit(_do_search)
            response = _fut.result(timeout=60)  # web search 最多等 60 秒
            _pool.shutdown(wait=False)
            
            # 解析响应
            answer = response.choices[0].message.content or ""
            
            # GLM返回的是AI总结的内容，没有单独的搜索结果列表
            # 我们将答案作为结果返回
            results = [SearchResult(
                title=f"GLM-4搜索结果：{query}",
                url="",
                content=answer,
                score=1.0,
            )]
            
            return {
                "answer": answer if include_answer else "",
                "results": results,
                "raw": response.model_dump() if hasattr(response, 'model_dump') else {},
                "provider": "glm",
            }
        
        except Exception as e:
            print(f"❌ GLM搜索失败: {e}")
            return {
                "answer": "",
                "results": [],
                "raw": {},
                "error": str(e),
                "provider": "glm",
            }
    
    def _search_tavily(
        self,
        query: str,
        max_results: int,
        search_depth: str,
        include_answer: bool,
    ) -> Dict[str, Any]:
        """使用Tavily API搜索"""
        try:
            from tavily import TavilyClient
        except ImportError:
            raise ImportError("请安装 tavily-python: pip install tavily-python")
        
        client = TavilyClient(api_key=self.api_key)
        
        try:
            response = client.search(
                query=query,
                search_depth=search_depth,
                max_results=max_results,
                include_answer=include_answer,
                include_raw_content=False,  # 不包含原始HTML，节省token
            )
            
            # 解析结果
            results = []
            for item in response.get("results", []):
                results.append(SearchResult(
                    title=item.get("title", ""),
                    url=item.get("url", ""),
                    content=item.get("content", ""),
                    score=item.get("score", 0.0),
                ))
            
            return {
                "answer": response.get("answer", ""),
                "results": results,
                "raw": response,
                "provider": "tavily",
            }
        
        except Exception as e:
            print(f"❌ Tavily搜索失败: {e}")
            return {
                "answer": "",
                "results": [],
                "raw": {},
                "error": str(e),
                "provider": "tavily",
            }
    
    def _search_serpapi(self, query: str, max_results: int) -> Dict[str, Any]:
        """使用SerpAPI搜索（备选方案）"""
        try:
            from serpapi import GoogleSearch
        except ImportError:
            raise ImportError("请安装 google-search-results: pip install google-search-results")
        
        params = {
            "q": query,
            "api_key": self.api_key,
            "num": max_results,
        }
        
        try:
            search = GoogleSearch(params)
            response = search.get_dict()
            
            # 解析结果
            results = []
            for item in response.get("organic_results", [])[:max_results]:
                results.append(SearchResult(
                    title=item.get("title", ""),
                    url=item.get("link", ""),
                    content=item.get("snippet", ""),
                    score=0.0,
                ))
            
            # SerpAPI没有AI总结，从snippets提取关键信息
            answer = self._summarize_snippets([r.content for r in results])
            
            return {
                "answer": answer,
                "results": results,
                "raw": response,
                "provider": "serpapi",
            }
        
        except Exception as e:
            print(f"❌ SerpAPI搜索失败: {e}")
            return {
                "answer": "",
                "results": [],
                "raw": {},
                "error": str(e),
                "provider": "serpapi",
            }
    
    def _summarize_snippets(self, snippets: List[str]) -> str:
        """简单的snippet合并（SerpAPI无AI总结功能）"""
        return " ".join(snippets[:3])  # 取前3条
    
    def format_search_context(self, search_result: Dict[str, Any], max_length: int = 2000) -> str:
        """
        将搜索结果格式化为可注入prompt的上下文
        
        Args:
            search_result: search()方法返回的结果
            max_length: 最大上下文长度（字符数）
        
        Returns:
            格式化的上下文字符串
        """
        context_parts = []
        
        # 添加AI总结答案（如果有）
        if search_result.get("answer"):
            context_parts.append(f"【最新资料总结】\n{search_result['answer']}\n")
        
        # 添加搜索结果
        context_parts.append("【相关资料】")
        for idx, result in enumerate(search_result.get("results", [])[:3], 1):
            context_parts.append(f"{idx}. {result.title}")
            context_parts.append(f"   {result.content[:200]}...")
            context_parts.append(f"   来源: {result.url}\n")
        
        context = "\n".join(context_parts)
        
        # 截断到最大长度
        if len(context) > max_length:
            context = context[:max_length] + "\n...(已截断)"
        
        return context


# ── 便捷函数 ────────────────────────────────────────────────────

def search_topic_knowledge(
    topic: str,
    max_results: int = 5,
    provider: str = "glm",
    llm_client=None,
) -> str:
    """
    搜索主题的最新知识并返回格式化上下文
    
    Args:
        topic: 知识主题（如"自然语言微调"、"RLHF"）
        max_results: 最大结果数
        provider: 搜索引擎 ("glm" | "tavily" | "serpapi")
                 默认"glm"使用GLM-4内置搜索，无需额外API密钥
        llm_client: LLMClient实例（provider="glm"时需要）
    
    Returns:
        格式化的搜索上下文，可直接注入到IR生成prompt
    """
    try:
        agent = WebSearchAgent(provider=provider, llm_client=llm_client)
        
        # 优化查询：添加关键词以获取更专业的结果
        enhanced_query = f"{topic} 定义 原理 应用 最新进展"
        
        result = agent.search(
            query=enhanced_query,
            max_results=max_results,
            search_depth="advanced",
            include_answer=True,
        )
        
        if result.get("error"):
            print(f"⚠️ 搜索失败，将使用模型原有知识: {result['error']}")
            return ""
        
        context = agent.format_search_context(result, max_length=2000)
        print(f"✅ 已搜索 '{topic}' 的最新资料（{result['provider']}）")
        return context
    
    except Exception as e:
        print(f"⚠️ 搜索功能不可用: {e}")
        return ""


if __name__ == "__main__":
    # 测试代码
    print("=== Web Search Agent 测试 ===\n")
    
    # 测试搜索
    topic = "自然语言微调 NLFT"
    context = search_topic_knowledge(topic, max_results=3)
    
    if context:
        print("\n--- 生成的上下文 ---")
        print(context)
    else:
        print("\n⚠️ 未能获取搜索结果，请检查API密钥配置")
