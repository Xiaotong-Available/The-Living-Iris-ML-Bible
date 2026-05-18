'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

interface LessonDetail {
  id: string;
  title: string;
  description?: string;
  subjectTags: string[];
  creatorNickname: string;
  learnerProfile: any;
  nodeCount: number;
  durationMinutes: number;
  teachingStyle?: string;
  eduflowSpec: any;
  ratingAvg?: number;
  ratingCount: number;
  viewCount: number;
  createdAt: string;
  recentRatings: any[];
}

export default function LessonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [nodeHtmls, setNodeHtmls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // 评价表单
  const [isRatingFormOpen, setIsRatingFormOpen] = useState(false);
  const [ratings, setRatings] = useState({
    structure: 5,
    content: 5,
    adaptation: 5,
    innovation: 5,
    usability: 5
  });
  const [comment, setComment] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);
  const [myRating, setMyRating] = useState<any>(null);

  useEffect(() => {
    if (params.id) {
      fetchLesson();
      fetchNodeHtmls();
    }
  }, [params.id]);

  const fetchLesson = async () => {
    try {
      const response = await fetch(`/api/lessons/${params.id}`);
      if (!response.ok) {
        throw new Error('教案不存在');
      }
      const data = await response.json();
      setLesson(data);
    } catch (err: any) {
      setError(err.message || '加载失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchNodeHtmls = async () => {
    try {
      const response = await fetch(`/api/lessons/${params.id}/html`);
      if (response.ok) {
        const data = await response.json();
        setNodeHtmls(data.htmlComponents || {});
        console.log('✅ Loaded HTML components from database:', Object.keys(data.htmlComponents || {}).length);
      }
    } catch (err: any) {
      console.warn('⚠️ Failed to load HTML components:', err.message);
    }
  };

  const handleExportHtml = () => {
    if (!lesson) return;
    
    // 生成完整的HTML文档
    const nodes = lesson.eduflowSpec?.nodes || [];
    
    let htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${lesson.title}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      background: #f5f5f5;
    }
    .header {
      background: white;
      padding: 30px;
      border-radius: 12px;
      margin-bottom: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 { margin: 0; color: #1a1a1a; font-size: 32px; }
    .node-section {
      background: white;
      border-radius: 12px;
      margin-bottom: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .node-header {
      background: linear-gradient(to right, #3b82f6, #2563eb);
      padding: 16px 24px;
    }
    .node-title {
      font-size: 20px;
      font-weight: 600;
      color: white;
      margin: 0;
    }
    .node-content {
      padding: 24px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${lesson.title}</h1>
  </div>
`;

    // 添加每个节点及其HTML组件
    nodes.forEach((node: any, index: number) => {
      htmlContent += `
  <div class="node-section">
    <div class="node-header">
      <h2 class="node-title">${index + 1}. ${node.title || node.knowledge_point}</h2>
    </div>
    <div class="node-content">
      ${nodeHtmls[node.node_id] || ''}
    </div>
  </div>
`;
    });

    htmlContent += `
</body>
</html>`;

    // 创建Blob并下载
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lesson.title.replace(/[\\/:*?"<>|]/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('✅ 教案已导出为HTML文件');
  };

  const handleSubmitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingRating(true);

    try {
      const response = await fetch(`/api/lessons/${params.id}/ratings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          structure_score: ratings.structure,
          content_score: ratings.content,
          adaptation_score: ratings.adaptation,
          innovation_score: ratings.innovation,
          usability_score: ratings.usability,
          comment: comment.trim() || undefined
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '提交失败');
      }

      const data = await response.json();
      
      // 保存当前用户的评分信息
      setMyRating({
        structure: ratings.structure,
        content: ratings.content,
        adaptation: ratings.adaptation,
        innovation: ratings.innovation,
        usability: ratings.usability,
        comment: comment.trim(),
        overall: data.overall_satisfaction,
        createdAt: data.created_at
      });
      
      alert('评价提交成功！');
      setIsRatingFormOpen(false);
      fetchLesson(); // 重新加载教案以更新评分
      
    } catch (err: any) {
      alert(err.message || '提交失败');
    } finally {
      setSubmittingRating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <div className="text-lg text-gray-600">加载中...</div>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <div className="text-lg text-gray-600 mb-4">{error || '教案不存在'}</div>
          <button
            onClick={() => router.push('/eduflow/lessons')}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            返回教案库
          </button>
        </div>
      </div>
    );
  }

  const nodes = lesson.eduflowSpec.nodes || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部操作栏 */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/eduflow/lessons')}
            className="text-gray-600 hover:text-gray-900"
          >
            ← 返回教案库
          </button>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              保存到我的教案
            </button>
            <button 
              onClick={handleExportHtml}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-500 hover:text-blue-600 transition-colors"
            >
              📥 导出HTML
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* 教案头部 - 简化版 */}
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {lesson.title}
          </h1>
        </header>

        {/* 教学内容 */}
        <div className="space-y-6">
            {nodes.map((node: any, index: number) => {
              // 使用 node_id 或 operator 作为查找key（兼容新旧教案）
              const nodeKey = node.node_id || node.operator;
              const htmlContent = nodeHtmls[nodeKey];
              
              return (
              <div key={nodeKey || index} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3">
                  <h3 className="text-white font-semibold text-lg">
                    {index + 1}. {node.title || node.knowledge_point || node.operator}
                  </h3>
                </div>
                <div className="p-6">
                  {/* HTML交互组件 - 占满页面 */}
                  {htmlContent && (
                    <iframe
                      srcDoc={htmlContent}
                      className="w-full border-0"
                      style={{ minHeight: '800px', height: 'auto' }}
                      sandbox="allow-scripts"
                      title={`${node.title || node.knowledge_point}`}
                      onLoad={(e) => {
                        const iframe = e.target as HTMLIFrameElement;
                        if (iframe.contentWindow) {
                          try {
                            const height = iframe.contentWindow.document.body.scrollHeight;
                            iframe.style.height = (height + 50) + 'px';
                          } catch (err) {
                            // 跨域限制，使用默认高度
                          }
                        }
                      }}
                    />
                  )}
                </div>
              </div>
              );
            })}
        </div>

        {/* 评价区域 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">💬 评价这个教案</h2>
            {!isRatingFormOpen && (
              <button
                onClick={() => setIsRatingFormOpen(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                我要评价
              </button>
            )}
          </div>

          {isRatingFormOpen && (
            <form onSubmit={handleSubmitRating} className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="space-y-4">
                {[
                  { key: 'structure', label: '结构合理性' },
                  { key: 'content', label: '内容质量' },
                  { key: 'adaptation', label: '适应性' },
                  { key: 'innovation', label: '创新性' },
                  { key: 'usability', label: '可用性' }
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {label}: {(ratings as any)[key]}星
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={(ratings as any)[key]}
                      onChange={(e) => setRatings({
                        ...ratings,
                        [key]: parseInt(e.target.value)
                      })}
                      className="w-full"
                    />
                  </div>
                ))}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    评论（可选）
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="分享你的想法..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submittingRating}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300"
                  >
                    {submittingRating ? '提交中...' : '提交评价'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsRatingFormOpen(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    取消
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* 我的评价 */}
          {myRating && (
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-4 text-green-700">✅ 我的评价</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">结构合理性</div>
                  <div className="text-2xl font-bold text-blue-600">{myRating.structure}</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">内容质量</div>
                  <div className="text-2xl font-bold text-purple-600">{myRating.content}</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">适应性</div>
                  <div className="text-2xl font-bold text-green-600">{myRating.adaptation}</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">创新性</div>
                  <div className="text-2xl font-bold text-yellow-600">{myRating.innovation}</div>
                </div>
                <div className="text-center p-3 bg-pink-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">可用性</div>
                  <div className="text-2xl font-bold text-pink-600">{myRating.usability}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-xl">⭐</span>
                  <span className="text-lg font-semibold">综合评分: {myRating.overall}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(myRating.createdAt).toLocaleDateString()}
                </div>
              </div>
              {myRating.comment && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">我的评论：</div>
                  <p className="text-gray-700">{myRating.comment}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
