'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const markdownExamples = [
  {
    category: '文本格式',
    examples: [
      { name: '粗体', code: '**粗体文本**', preview: <strong>粗体文本</strong> },
      { name: '斜体', code: '*斜体文本*', preview: <em>斜体文本</em> },
      { name: '粗斜体', code: '***粗斜体***', preview: <strong><em>粗斜体</em></strong> },
      { name: '删除线', code: '~~删除文本~~', preview: <del>删除文本</del> },
      { name: '行内代码', code: '`代码`', preview: <code className="px-1 py-0.5 bg-slate-100 rounded text-cyan-600">代码</code> },
    ]
  },
  {
    category: '标题',
    examples: [
      { name: 'H1', code: '# 一级标题', preview: <h1 className="text-3xl font-bold">一级标题</h1> },
      { name: 'H2', code: '## 二级标题', preview: <h2 className="text-2xl font-bold">二级标题</h2> },
      { name: 'H3', code: '### 三级标题', preview: <h3 className="text-xl font-bold">三级标题</h3> },
    ]
  },
  {
    category: '列表',
    examples: [
      { 
        name: '无序列表', 
        code: '* 项目1\n* 项目2\n* 项目3', 
        preview: <ul className="list-disc list-inside"><li>项目1</li><li>项目2</li><li>项目3</li></ul> 
      },
      { 
        name: '有序列表', 
        code: '1. 第一项\n2. 第二项\n3. 第三项', 
        preview: <ol className="list-decimal list-inside"><li>第一项</li><li>第二项</li><li>第三项</li></ol> 
      },
      { 
        name: '任务列表', 
        code: '- [x] 已完成\n- [ ] 待完成', 
        preview: <ul className="list-none"><li>☑ 已完成</li><li>☐ 待完成</li></ul> 
      },
    ]
  },
  {
    category: '链接和引用',
    examples: [
      { 
        name: '链接', 
        code: '[链接文本](https://example.com)', 
        preview: <a href="#" className="text-cyan-600 hover:underline">链接文本</a> 
      },
      { 
        name: '引用', 
        code: '> 这是一段引用', 
        preview: <blockquote className="border-l-4 border-slate-300 pl-4 italic text-slate-600">这是一段引用</blockquote> 
      },
    ]
  },
  {
    category: '代码块',
    examples: [
      { 
        name: 'Python代码', 
        code: '```python\nprint("Hello")\n```', 
        preview: <pre className="bg-slate-100 p-3 rounded"><code className="text-sm">print("Hello")</code></pre> 
      },
    ]
  },
  {
    category: '表格',
    examples: [
      { 
        name: '简单表格', 
        code: '| 列1 | 列2 |\n|---|---|\n| A | B |', 
        preview: (
          <table className="border-collapse border border-slate-300">
            <thead><tr><th className="border border-slate-300 px-3 py-1">列1</th><th className="border border-slate-300 px-3 py-1">列2</th></tr></thead>
            <tbody><tr><td className="border border-slate-300 px-3 py-1">A</td><td className="border border-slate-300 px-3 py-1">B</td></tr></tbody>
          </table>
        ) 
      },
    ]
  }
];

export default function MarkdownLivePreview() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [userInput, setUserInput] = useState('**在这里输入Markdown**\n\n试试看：\n* 列表项\n* 另一项\n\n`代码示例`');

  const currentCategory = markdownExamples[selectedCategory];

  // 简单的Markdown渲染（实际项目中应使用react-markdown等库）
  const renderMarkdown = (text: string) => {
    let html = text;
    
    // 粗体
    html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // 斜体
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // 代码
    html = html.replace(/`(.+?)`/g, '<code class="px-1 py-0.5 bg-slate-100 rounded text-cyan-600">$1</code>');
    
    // 换行
    html = html.replace(/\n/g, '<br/>');
    
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Category Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {markdownExamples.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              selectedCategory === idx
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* Examples Grid */}
      <div className="mb-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentCategory.examples.map((example, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-slate-50 border border-slate-200 rounded-lg p-4"
          >
            <div className="text-xs font-semibold text-slate-900 mb-2">
              {example.name}
            </div>
            <div className="bg-white border border-slate-200 rounded p-2 mb-2">
              <code className="text-xs text-slate-600 font-mono whitespace-pre-wrap">
                {example.code}
              </code>
            </div>
            <div className="text-xs text-slate-500 mb-1">预览：</div>
            <div className="bg-white border border-slate-200 rounded p-2 text-sm">
              {example.preview}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live Editor */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
        <div className="text-lg font-semibold text-slate-900 mb-4">
          💻 实时编辑器
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {/* Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Markdown输入
            </label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full h-64 px-4 py-3 border border-slate-300 rounded-lg text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="在这里输入Markdown..."
            />
          </div>
          
          {/* Preview */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              渲染预览
            </label>
            <div className="w-full h-64 px-4 py-3 bg-white border border-slate-300 rounded-lg text-sm overflow-auto">
              {renderMarkdown(userInput)}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Reference */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="text-sm font-semibold text-slate-900 mb-3">📖 快速参考</div>
        <div className="grid md:grid-cols-2 gap-4 text-xs text-slate-700">
          <div>
            <strong>基础语法：</strong>
            <ul className="mt-1 space-y-1 ml-4">
              <li>• # 标题（1-6个#对应H1-H6）</li>
              <li>• **粗体** 或 __粗体__</li>
              <li>• *斜体* 或 _斜体_</li>
              <li>• `行内代码`</li>
              <li>• [链接](URL)</li>
            </ul>
          </div>
          <div>
            <strong>进阶语法：</strong>
            <ul className="mt-1 space-y-1 ml-4">
              <li>• &gt; 引用</li>
              <li>• - 或 * 无序列表</li>
              <li>• 1. 有序列表</li>
              <li>• ``` 代码块</li>
              <li>• | 表格 |</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-green-400 text-xl">💡</span>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900 mb-2">JupyterLab中的Markdown</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• 在JupyterLab中，将代码单元格切换为Markdown单元格（按M键）</p>
              <p>• 运行Markdown单元格（Shift+Enter）会渲染格式化的文本</p>
              <p>• 支持LaTeX数学公式：$公式$（行内）或$$公式$$（独立）</p>
              <p>• 可以混合使用HTML标签增强样式</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
