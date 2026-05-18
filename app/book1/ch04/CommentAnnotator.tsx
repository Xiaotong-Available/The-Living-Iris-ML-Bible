'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const codeExamples = [
  {
    title: '单行注释示例',
    code: `import numpy as np  # 导入NumPy库

x = 10  # 初始化变量x
y = 20  # 初始化变量y
result = x + y  # 计算和
print(result)  # 输出结果`,
    annotations: [
      { line: 0, type: 'single', text: '导入NumPy库', color: 'blue' },
      { line: 2, type: 'single', text: '初始化变量x', color: 'green' },
      { line: 3, type: 'single', text: '初始化变量y', color: 'green' },
      { line: 4, type: 'single', text: '计算和', color: 'purple' },
      { line: 5, type: 'single', text: '输出结果', color: 'amber' },
    ]
  },
  {
    title: '函数文档字符串',
    code: `def calculate_area(radius):
    """
    计算圆的面积
    
    参数:
        radius: 圆的半径
    
    返回:
        圆的面积值
    """
    import math
    return math.pi * radius ** 2

area = calculate_area(5)
print(area)`,
    annotations: [
      { line: 1, type: 'docstring', text: '函数文档字符串（docstring）', color: 'indigo' },
      { line: 10, type: 'code', text: '实际计算逻辑', color: 'green' },
      { line: 11, type: 'code', text: '返回计算结果', color: 'purple' },
    ]
  },
  {
    title: '混合注释风格',
    code: `# 数据处理示例
data = [1, 2, 3, 4, 5]

def process_data(lst):
    """
    处理数据列表
    对每个元素进行平方运算
    """
    result = []
    for item in lst:  # 遍历列表
        squared = item ** 2  # 计算平方
        result.append(squared)  # 添加到结果
    return result

output = process_data(data)
print(output)  # [1, 4, 9, 16, 25]`,
    annotations: [
      { line: 0, type: 'single', text: '说明代码块的用途', color: 'blue' },
      { line: 4, type: 'docstring', text: '函数文档字符串', color: 'indigo' },
      { line: 10, type: 'single', text: '行内注释说明循环', color: 'green' },
      { line: 11, type: 'single', text: '说明计算操作', color: 'purple' },
      { line: 12, type: 'single', text: '说明数据操作', color: 'amber' },
    ]
  }
];

export default function CommentAnnotator() {
  const [selectedExample, setSelectedExample] = useState(0);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const currentExample = codeExamples[selectedExample];
  const codeLines = currentExample.code.split('\n');

  const getLineAnnotation = (lineIndex: number) => {
    return currentExample.annotations.find(a => a.line === lineIndex);
  };

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-300 text-blue-700',
    green: 'bg-green-50 border-green-300 text-green-700',
    purple: 'bg-purple-50 border-purple-300 text-purple-700',
    amber: 'bg-amber-50 border-amber-300 text-amber-700',
    indigo: 'bg-indigo-50 border-indigo-300 text-indigo-700',
    code: 'bg-slate-50 border-slate-300 text-slate-700',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Example Selection */}
      <div className="mb-6 flex flex-wrap gap-2">
        {codeExamples.map((example, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedExample(idx);
              setHighlightedLine(null);
            }}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              selectedExample === idx
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {example.title}
          </button>
        ))}
        <button
          onClick={() => setShowAnnotations(!showAnnotations)}
          className="ml-auto px-4 py-2 rounded-lg text-sm bg-slate-100 text-slate-600 hover:bg-slate-200"
        >
          {showAnnotations ? '隐藏' : '显示'}注释说明
        </button>
      </div>

      {/* Code Display with Annotations */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Code Panel */}
        <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
          <div className="text-xs text-slate-400 mb-2">Python代码：</div>
          <pre className="text-sm font-mono">
            {codeLines.map((line, idx) => {
              const annotation = getLineAnnotation(idx);
              const isHighlighted = highlightedLine === idx;
              const isCommentLine = line.trim().startsWith('#');
              const isDocstringLine = line.trim().startsWith('"""') || 
                                     (idx > 0 && codeLines[idx-1].trim().includes('"""'));
              
              return (
                <motion.div
                  key={idx}
                  onMouseEnter={() => setHighlightedLine(idx)}
                  onMouseLeave={() => setHighlightedLine(null)}
                  className={`py-1 px-2 rounded transition-colors cursor-pointer ${
                    isHighlighted ? 'bg-slate-800' : ''
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <span className="text-slate-500 mr-4 select-none">{idx + 1}</span>
                  <span className={
                    isCommentLine ? 'text-green-400' :
                    isDocstringLine ? 'text-yellow-400' :
                    'text-slate-100'
                  }>
                    {line || ' '}
                  </span>
                  {annotation && showAnnotations && (
                    <span className="ml-2 text-xs text-cyan-400">← 注释</span>
                  )}
                </motion.div>
              );
            })}
          </pre>
        </div>

        {/* Annotations Panel */}
        <div className="space-y-3">
          <div className="text-sm font-semibold text-slate-900 mb-3">
            注释说明（共 {currentExample.annotations.length} 处）
          </div>
          <AnimatePresence mode="wait">
            {showAnnotations && currentExample.annotations.map((annotation, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setHighlightedLine(annotation.line)}
                onMouseLeave={() => setHighlightedLine(null)}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  highlightedLine === annotation.line
                    ? 'scale-105 shadow-md'
                    : ''
                } ${colorClasses[annotation.color as keyof typeof colorClasses]}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono bg-white px-2 py-0.5 rounded border">
                    第 {annotation.line + 1} 行
                  </span>
                  {annotation.type === 'single' && (
                    <span className="text-xs px-2 py-0.5 bg-white rounded border">
                      单行注释
                    </span>
                  )}
                  {annotation.type === 'docstring' && (
                    <span className="text-xs px-2 py-0.5 bg-white rounded border">
                      文档字符串
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium">
                  {annotation.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Comment Types Guide */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">💬</span>
            <div className="text-sm font-semibold text-slate-900">单行注释</div>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <p><strong>语法：</strong> <code className="px-1 bg-white rounded"># 注释内容</code></p>
            <p><strong>用途：</strong> 简短说明代码功能</p>
            <p><strong>特点：</strong> 从#开始到行尾都是注释</p>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">📝</span>
            <div className="text-sm font-semibold text-slate-900">文档字符串</div>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <p><strong>语法：</strong> <code className="px-1 bg-white rounded">"""文档内容"""</code></p>
            <p><strong>用途：</strong> 函数、类、模块的详细文档</p>
            <p><strong>特点：</strong> 可被help()函数访问</p>
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-green-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">注释编写建议</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>解释"为什么"：</strong>注释应说明代码背后的逻辑，而非重复代码本身</p>
              <p>• <strong>保持简洁：</strong>注释要简明扼要，避免冗长</p>
              <p>• <strong>及时更新：</strong>修改代码时同步更新注释，避免误导</p>
              <p>• <strong>关键位置：</strong>复杂逻辑、算法、重要决策处应添加注释</p>
              <p>• <strong>函数文档：</strong>每个函数都应有docstring说明用途、参数、返回值</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
