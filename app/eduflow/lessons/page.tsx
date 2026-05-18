'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Algorithm {
  id: string;
  title: string;
  description: string | null;
  subjectTags: string[];
  creatorNickname: string;
  learnerProfile: any;
  nodeCount: number;
  durationMinutes: number;
  viewCount: number;
  ratingAvg: number | null;
  createdAt: string;
  updatedAt: string;
  hasSpec: boolean;
}

export default function AIAlgorithmHub() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCurrentUser();
    fetchAlgorithms();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();
        setCurrentUser(data.user);
      }
    } catch (err) {
      console.error('获取用户信息失败:', err);
    }
  };

  const fetchAlgorithms = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/lessons?page=1&limit=100&sort=latest');
      if (!response.ok) {
        throw new Error('获取算法列表失败');
      }
      const data = await response.json();
      // 数据库API返回格式：{ lessons: [...], pagination: {...} }
      // 需要规范化 subjectTags 格式
      const normalizedLessons = (data.lessons || []).map((lesson: any) => ({
        ...lesson,
        subjectTags: Array.isArray(lesson.subjectTags)
          ? lesson.subjectTags
          : (lesson.subjectTags || '').split(',').filter((t: string) => t.trim())
      }));
      setAlgorithms(normalizedLessons);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!confirm(`确定要删除教案《${title}》吗？\n\n此操作将永久删除教案文件，无法恢复。`)) {
      return;
    }
    
    try {
      const response = await fetch(`/api/lessons/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('删除失败');
      }
      
      alert('教案已删除');
      fetchAlgorithms();
    } catch (err: any) {
      alert(`删除失败: ${err.message}`);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Header */}
        <header className="mb-12 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-semibold">
            � EduFlow 教案库
          </div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            交互式 AI/ML 教学资源
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            基于认知算子的个性化教案，让每个概念都有最适合的讲解方式
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/eduflow/generate"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-xl transition-all font-semibold"
            >
              ✨ 生成新教案
            </Link>
          </div>
        </header>


        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
            <p className="mt-6 text-gray-600 text-lg">正在加载教案...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
            <p className="text-red-800 font-semibold">❌ {error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && algorithms.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-xl">
            <div className="text-6xl mb-6">📚</div>
            <p className="text-gray-600 text-xl mb-6">教案库暂无内容</p>
            <Link
              href="/eduflow/generate"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-2xl transition-all font-semibold text-lg"
            >
              ✨ 生成第一个教案
            </Link>
          </div>
        )}

        {/* Algorithms Grid */}
        {!loading && !error && algorithms.length > 0 && (
          <>
            <div className="mb-6 text-center">
              <span className="text-gray-600 text-lg">
                共 {algorithms.length} 个教案
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {algorithms.map((algorithm) => (
                <div
                  key={algorithm.id}
                  className="relative group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-2 border-gray-100 hover:border-purple-200"
                >
                  {/* Delete Button - 仅管理员可见 */}
                  {currentUser?.role === 'admin' && (
                    <button
                      onClick={(e) => handleDelete(algorithm.id, algorithm.title, e)}
                      className="absolute top-4 right-4 p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                      title="删除教案（管理员）"
                    >
                      🗑️
                    </button>
                  )}

                  <Link
                    href={`/eduflow/lessons/${algorithm.id}`}
                    className="block"
                  >
                    {/* Title */}
                    <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors pr-8">
                      {algorithm.title}
                    </h2>

                  {/* Description */}
                  {algorithm.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {algorithm.description}
                    </p>
                  )}

                  {/* Learner Profile - 学情信息（教育阶段+专业背景） */}
                  {algorithm.learnerProfile && (algorithm.learnerProfile.education_level || algorithm.learnerProfile.major) && (
                    <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-gray-100">
                      {algorithm.learnerProfile.education_level && (
                        <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs rounded-full font-medium flex items-center gap-1.5">
                          <span>🎓</span>
                          {{
                            'primary': '小学',
                            'primary_school': '小学',
                            'junior': '初中',
                            'middle_school': '初中',
                            'senior': '高中',
                            'high_school': '高中',
                            'undergraduate': '本科',
                            'graduate': '研究生',
                            'phd': '博士'
                          }[algorithm.learnerProfile.education_level] || algorithm.learnerProfile.education_level}
                        </span>
                      )}
                      {algorithm.learnerProfile.major && (
                        <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs rounded-full font-medium flex items-center gap-1.5">
                          <span>💼</span>
                          {algorithm.learnerProfile.major}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-purple-600">{algorithm.nodeCount}</div>
                      <div className="text-xs text-gray-600">认知算子</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-blue-600">{algorithm.durationMinutes}min</div>
                      <div className="text-xs text-gray-600">预计时长</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {algorithm.ratingAvg !== null && (
                      <span className="flex items-center gap-1">
                        <span>⭐</span>
                        {algorithm.ratingAvg.toFixed(1)}
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="pt-4 mt-4 border-t-2 border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <span className="font-semibold">📖 {algorithm.creatorNickname}</span>
                    <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full font-medium group-hover:bg-purple-100 transition-colors">
                      查看教案 →
                    </span>
                  </div>
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
