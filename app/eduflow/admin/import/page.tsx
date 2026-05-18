'use client';

import { useState } from 'react';

export default function ImportLessonsPage() {
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImport = async () => {
    setImporting(true);
    setResult(null);

    try {
      const response = await fetch('/api/admin/import-lessons', {
        method: 'POST'
      });

      const data = await response.json();
      setResult(data);
    } catch (error: any) {
      setResult({ error: error.message });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">导入教案到数据库</h1>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <p className="text-gray-600 mb-4">
            将 <code className="bg-gray-100 px-2 py-1 rounded">EduFlow/teaching_outputs/lesson_library</code> 中的教案导入到数据库
          </p>

          <button
            onClick={handleImport}
            disabled={importing}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {importing ? '导入中...' : '开始导入'}
          </button>
        </div>

        {result && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">导入结果</h2>

            {result.error ? (
              <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700">
                ❌ {result.error}
              </div>
            ) : (
              <>
                <div className="bg-green-50 border border-green-200 rounded p-4 text-green-700 mb-4">
                  ✅ {result.message}
                </div>

                <div className="space-y-2">
                  {result.results?.map((r: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-3 rounded border ${
                        r.status === 'success'
                          ? 'bg-green-50 border-green-200'
                          : r.status === 'skipped'
                          ? 'bg-yellow-50 border-yellow-200'
                          : 'bg-red-50 border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm">{r.id}</span>
                        <span className="text-sm">
                          {r.status === 'success' && `✅ ${r.title}`}
                          {r.status === 'skipped' && `⚠️ ${r.reason}`}
                          {r.status === 'error' && `❌ ${r.reason}`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
