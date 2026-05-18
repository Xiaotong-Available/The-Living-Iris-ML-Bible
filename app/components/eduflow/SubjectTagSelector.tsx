'use client';

import React, { useState, useMemo } from 'react';
import { 
  SUBJECT_TAGS, 
  POPULAR_SUBJECTS, 
  SUBJECTS_BY_CATEGORY, 
  SUBJECT_CATEGORIES,
  searchSubjects,
  type SubjectTag 
} from '@/lib/data/subject-taxonomy';

interface SubjectTagSelectorProps {
  selectedTags: string[];
  onChange: (tags: string[]) => void;
  maxSelection?: number;
}

export default function SubjectTagSelector({ 
  selectedTags, 
  onChange, 
  maxSelection = 3 
}: SubjectTagSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);

  // 搜索结果
  const filteredSubjects = useMemo(() => {
    return searchSubjects(searchQuery);
  }, [searchQuery]);

  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      // 取消选择
      onChange(selectedTags.filter(id => id !== tagId));
    } else {
      // 添加选择（限制最大数量）
      if (selectedTags.length < maxSelection) {
        onChange([...selectedTags, tagId]);
      } else {
        alert(`最多只能选择${maxSelection}个学科`);
      }
    }
  };

  const renderTag = (tag: SubjectTag) => {
    const isSelected = selectedTags.includes(tag.id);
    return (
      <button
        key={tag.id}
        type="button"
        onClick={() => toggleTag(tag.id)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
          isSelected
            ? 'bg-blue-500 text-white shadow-md scale-105'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-102'
        }`}
        title={tag.nameEn}
      >
        <span>{tag.icon}</span>
        <span>{tag.name}</span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* 标题和搜索 */}
      <div className="flex items-center justify-between gap-4">
        <label className="block text-sm font-medium text-gray-700">
          学科领域（最多{maxSelection}个）
          {selectedTags.length > 0 && (
            <span className="ml-2 text-blue-600">
              已选 {selectedTags.length}/{maxSelection}
            </span>
          )}
        </label>
        
        <input
          type="text"
          placeholder="搜索学科..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* 搜索结果 */}
      {searchQuery && (
        <div>
          <h4 className="text-xs font-semibold text-gray-500 mb-2 uppercase">
            搜索结果 ({filteredSubjects.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {filteredSubjects.length > 0 ? (
              filteredSubjects.map(renderTag)
            ) : (
              <p className="text-sm text-gray-500">未找到匹配的学科</p>
            )}
          </div>
        </div>
      )}

      {/* 热门学科 */}
      {!searchQuery && (
        <>
          <div>
            <h4 className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
              <span>🔥</span>
              <span className="uppercase">热门学科</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SUBJECTS.map(renderTag)}
            </div>
          </div>

          {/* 分类展示 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold text-gray-500 uppercase">
                📂 全部学科（按门类）
              </h4>
              <button
                type="button"
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                {showAllCategories ? '收起' : '展开'}
              </button>
            </div>

            {showAllCategories && (
              <div className="space-y-3">
                {Object.entries(SUBJECTS_BY_CATEGORY).map(([categoryName, tags]) => {
                  const categoryInfo = Object.values(SUBJECT_CATEGORIES).find(
                    cat => cat.name === categoryName
                  );
                  
                  return (
                    <details key={categoryName} className="group">
                      <summary className="cursor-pointer list-none">
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <span className="text-lg">{categoryInfo?.icon || '📁'}</span>
                          <span className="text-sm font-medium text-gray-700">
                            {categoryName}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({tags.length})
                          </span>
                          <svg 
                            className="ml-auto w-4 h-4 text-gray-400 transition-transform group-open:rotate-180" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </summary>
                      <div className="mt-2 ml-8 flex flex-wrap gap-2">
                        {tags.map(renderTag)}
                      </div>
                    </details>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* 已选标签摘要 */}
      {selectedTags.length > 0 && (
        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-gray-600">已选择:</span>
            {selectedTags.map(tagId => {
              const tag = SUBJECT_TAGS.find(t => t.id === tagId);
              if (!tag) return null;
              return (
                <span 
                  key={tagId}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                >
                  <span>{tag.icon}</span>
                  <span>{tag.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleTag(tagId)}
                    className="ml-1 hover:text-blue-900"
                    title="移除"
                  >
                    ×
                  </button>
                </span>
              );
            })}
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-xs text-gray-500 hover:text-gray-700 underline"
            >
              清空
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
