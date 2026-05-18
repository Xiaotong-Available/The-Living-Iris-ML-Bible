'use client';

import React, { useState } from 'react';

interface RatingQuestionnaireProps {
  lessonId: string;
  versionType: 'eduflow' | 'baseline';
  dslVersion?: string;
  agentVersion?: string;
  onSubmitSuccess?: () => void;
}

const QUESTIONS = {
  q1: {
    title: 'Q1. 教学流程的结构清晰度',
    description: '这份教案的整体结构和教学流程，您觉得清晰易懂吗？',
    labels: ['非常不清晰', '不太清晰', '一般', '比较清晰', '非常清晰']
  },
  q2: {
    title: 'Q2. 学情适应性的体现',
    description: '这份教案针对不同学生水平的差异化设计，您觉得明显吗？',
    labels: ['完全看不出', '不太明显', '有一些', '比较明显', '非常明显']
  },
  q3: {
    title: 'Q3. 交互组件的实用性',
    description: '教案中设计的交互式教学活动，您觉得对学生学习有帮助吗？',
    labels: ['完全没帮助', '帮助不大', '有一些帮助', '比较有帮助', '非常有帮助']
  },
  q4: {
    title: 'Q4. 整体满意度',
    description: '综合来看，您对这份教案的整体质量满意吗？',
    labels: ['非常不满意', '不太满意', '一般', '比较满意', '非常满意']
  }
};

export default function RatingQuestionnaire({
  lessonId,
  versionType,
  dslVersion = 'v2',
  agentVersion = 'v2',
  onSubmitSuccess
}: RatingQuestionnaireProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [ratings, setRatings] = useState({
    q1: 0,
    q2: 0,
    q3: 0,
    q4: 0
  });

  const [comments, setComments] = useState({
    q1: '',
    q2: '',
    q3: ''
  });

  const [wouldUse, setWouldUse] = useState<'yes' | 'maybe' | 'no' | ''>('');
  const [generalFeedback, setGeneralFeedback] = useState('');
  const [userEmail, setUserEmail] = useState('');

  const handleSubmit = async () => {
    // 验证
    if (ratings.q1 === 0 || ratings.q2 === 0 || ratings.q3 === 0 || ratings.q4 === 0) {
      alert('请完成所有评分题');
      return;
    }

    if (!wouldUse) {
      alert('请回答Q5：是否愿意使用');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/lessons/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId,
          userEmail: userEmail || undefined,
          versionType,
          dslVersion,
          agentVersion,
          q1StructureClarity: ratings.q1,
          q1Comment: comments.q1 || undefined,
          q2AdaptiveVisible: ratings.q2,
          q2Comment: comments.q2 || undefined,
          q3InteractionUseful: ratings.q3,
          q3Comment: comments.q3 || undefined,
          q4OverallSatisfaction: ratings.q4,
          q5WouldUse: wouldUse,
          q6GeneralFeedback: generalFeedback || undefined
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        alert('✅ 感谢您的评分！');
        onSubmitSuccess?.();
      } else {
        console.error('评分提交失败:', data);
        alert(`❌ 提交失败: ${data.message || '未知错误'}\n\nlessonId: ${lessonId}\n状态码: ${response.status}`);
      }
    } catch (error) {
      console.error('提交评分异常:', error);
      alert(`❌ 网络错误: ${error instanceof Error ? error.message : '请稍后重试'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-lg font-bold text-green-800 mb-2">感谢您的评分！</h3>
        <p className="text-sm text-green-700">您的反馈将帮助我们改进教学设计工具</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
      {!isOpen ? (
        <div className="text-center">
          <div className="text-3xl mb-3">📊</div>
          <h3 className="text-xl font-bold mb-2">为这份教案评分</h3>
          <p className="text-sm text-gray-600 mb-4">
            您的反馈对我们非常重要！只需3-5分钟
          </p>
          <button
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
          >
            开始评分
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold mb-2">📊 教案质量评分</h3>
            <p className="text-sm text-gray-600">
              共6个问题，您的真实感受对我们最重要
            </p>
          </div>

          {/* Q1-Q4: 评分题 */}
          {Object.entries(QUESTIONS).map(([key, question]) => (
            <div key={key} className="bg-white rounded-lg p-5 shadow-sm">
              <h4 className="font-semibold mb-2">{question.title}</h4>
              <p className="text-sm text-gray-600 mb-4">{question.description}</p>
              
              <div className="flex gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    onClick={() => setRatings({ ...ratings, [key]: score })}
                    className={`flex-1 py-3 rounded-lg border-2 transition-all ${
                      ratings[key as keyof typeof ratings] === score
                        ? 'border-purple-500 bg-purple-50 text-purple-700 font-semibold'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 mb-3">
                <span>{question.labels[0]}</span>
                <span>{question.labels[4]}</span>
              </div>

              {/* 可选评论 (Q1-Q3) */}
              {key !== 'q4' && (
                <input
                  type="text"
                  placeholder="您有什么想法吗？（可选）"
                  value={comments[key as keyof typeof comments]}
                  onChange={(e) => setComments({ ...comments, [key]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  maxLength={200}
                />
              )}
            </div>
          ))}

          {/* Q5: 使用意愿 */}
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h4 className="font-semibold mb-2">Q5. 实际使用意愿</h4>
            <p className="text-sm text-gray-600 mb-4">
              如果条件允许，您是否愿意在实际教学中使用类似的教案设计？
            </p>
            <div className="space-y-2">
              {[
                { value: 'yes', label: '✅ 愿意，我觉得很有价值' },
                { value: 'maybe', label: '🤔 可能会用，需要进一步了解' },
                { value: 'no', label: '❌ 不太愿意，我更倾向传统方式' }
              ].map(({ value, label }) => (
                <label key={value} className="flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="wouldUse"
                    value={value}
                    checked={wouldUse === value}
                    onChange={(e) => setWouldUse(e.target.value as any)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Q6: 开放反馈 */}
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h4 className="font-semibold mb-2">Q6. 您的建议和意见（可选）</h4>
            <p className="text-sm text-gray-600 mb-4">
              您觉得这份教案有什么特别好的地方？或者有什么可以改进的？
            </p>
            <textarea
              value={generalFeedback}
              onChange={(e) => setGeneralFeedback(e.target.value)}
              placeholder="您的宝贵意见..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
              rows={4}
              maxLength={500}
            />
            <div className="text-xs text-gray-500 mt-1 text-right">
              {generalFeedback.length}/500
            </div>
          </div>

          {/* 邮箱（可选） */}
          <div className="bg-blue-50 rounded-lg p-4">
            <label className="text-sm font-medium mb-2 block">
              📧 您的邮箱（可选，便于后续访谈邀请）
            </label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm"
            />
          </div>

          {/* 提交按钮 */}
          <div className="flex gap-3">
            <button
              onClick={() => setIsOpen(false)}
              className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
            >
              稍后评分
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg disabled:cursor-not-allowed"
            >
              {isSubmitting ? '提交中...' : '提交评分'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
