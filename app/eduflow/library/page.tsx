'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface LessonSummary {
  id: string;
  title: string;
  subjectTags: string[];
  creatorNickname: string;
  nodeCount: number;
  durationMinutes: number;
  ratingAvg: number | null;
  ratingCount: number;
  viewCount: number;
  createdAt: string;
}

export default function LibraryPage() {
  const router = useRouter();
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchLessons();
  }, [sortBy, page]);

  const fetchLessons = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/lessons?page=${page}&limit=12&sort=${sortBy}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.lessons && data.pagination) {
        // 确保 subjectTags 总是数组格式
        const normalizedLessons = data.lessons.map((lesson: any) => ({
          ...lesson,
          subjectTags: Array.isArray(lesson.subjectTags)
            ? lesson.subjectTags
            : (lesson.subjectTags || '').split(',').filter((t: string) => t.trim())
        }));
        setLessons(normalizedLessons);
        setTotalPages(data.pagination.total_pages);
      } else {
        console.error('Invalid response format:', data);
        setLessons([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error('Failed to fetch lessons:', err);
      setLessons([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation */}
        <div className="mb-6">
          <a
            href="/"
            className="inline-flex items-center text-gray-600 hover:text-gray-800 font-medium"
          >
            🏠 返回鸢尾花主页
          </a>
        </div>

        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">📚 教案库</h1>
          <button
            onClick={() => router.push('/eduflow/generate')}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold"
          >
            ✨ 生成新教案
          </button>
        </header>

        {/* 排序和统计 */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-600">
            共 {lessons.length} 个教案
          </div>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="latest">最新</option>
            <option value="rating">最高分</option>
            <option value="popular">最热门</option>
          </select>
        </div>

        {/* 教案网格 */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">⏳</div>
            <div className="text-gray-600">加载中...</div>
          </div>
        ) : lessons.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">📭</div>
            <div className="text-gray-600 mb-4">还没有教案</div>
            <button
              onClick={() => router.push('/eduflow/generate')}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              创建第一个教案
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => router.push(`/eduflow/lessons/${lesson.id}`)}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {/* 标题 */}
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 min-h-[3.5rem]">
                    {lesson.title}
                  </h3>

                  {/* 标签 */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {lesson.subjectTags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 统计信息 */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    {lesson.ratingAvg ? (
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">⭐</span>
                        <span>{lesson.ratingAvg.toFixed(1)}</span>
                      </div>
                    ) : (
                      <div className="text-gray-400">未评分</div>
                    )}
                    <div>{lesson.nodeCount}节点</div>
                    <div>{lesson.durationMinutes}分</div>
                  </div>

                  {/* 生成信息 */}
                  <div className="text-xs text-gray-500 border-t pt-3">
                    <div>{lesson.creatorNickname}</div>
                    <div>
                      {new Date(lesson.createdAt).toLocaleDateString()} · {lesson.viewCount}次浏览
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 分页 */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  上一页
                </button>
                <span className="text-sm text-gray-600">
                  第 {page} / {totalPages} 页
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  下一页
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
