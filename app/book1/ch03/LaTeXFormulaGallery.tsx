'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface FormulaItem {
  name: string;
  latex: string;
  description: string;
}

const formulaCategories = [
  {
    category: '代数',
    icon: '🔢',
    formulas: [
      { name: '平方差', latex: 'x^{2}-y^{2} = (x+y)(x-y)', description: '因式分解基本公式' },
      { name: '一元二次方程', latex: 'ax^{2}+bx+c=0', description: '标准形式' },
      { name: '求根公式', latex: 'x_{1,2}=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}', description: '一元二次方程的解' },
      { name: '多项式', latex: 'a_{n}x^{n}+a_{n-1}x^{n-1}+\\cdots+a_{1}x+a_{0}', description: 'n次多项式' },
    ]
  },
  {
    category: '微积分',
    icon: '📈',
    formulas: [
      { name: '导数定义', latex: 'f\'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}', description: '函数的导数' },
      { name: '定积分', latex: '\\int_{a}^{b}f(x)dx', description: '黎曼积分' },
      { name: '偏导数', latex: '\\frac{\\partial^{2}f}{\\partial x^{2}}=f\'\'_{xx}', description: '二阶偏导数' },
      { name: '高斯积分', latex: '\\int_{-\\infty}^{\\infty}\\exp(-x^{2})dx=\\sqrt{\\pi}', description: '重要积分公式' },
    ]
  },
  {
    category: '线性代数',
    icon: '🔲',
    formulas: [
      { name: '矩阵', latex: '\\mathbf{A}=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}', description: '2×2矩阵' },
      { name: '行列式', latex: '\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc', description: '2阶行列式' },
      { name: '向量范数', latex: '\\|\\mathbf{x}\\|=\\sqrt{x_{1}^{2}+x_{2}^{2}+\\cdots+x_{n}^{2}}', description: '欧几里得范数' },
      { name: '点积', latex: '\\mathbf{a}\\cdot\\mathbf{b}=\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta', description: '向量点积' },
    ]
  },
  {
    category: '概率统计',
    icon: '🎲',
    formulas: [
      { name: '期望', latex: '\\operatorname{E}[X]=\\int_{-\\infty}^{\\infty}xf_{X}(x)dx', description: '连续随机变量期望' },
      { name: '方差', latex: '\\operatorname{var}(X)=\\operatorname{E}[X^{2}]-\\operatorname{E}[X]^{2}', description: '方差计算公式' },
      { name: '贝叶斯公式', latex: '\\Pr(A|B)=\\frac{\\Pr(B|A)\\Pr(A)}{\\Pr(B)}', description: '条件概率' },
      { name: '正态分布', latex: 'f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\left(-\\frac{(x-\\mu)^{2}}{2\\sigma^{2}}\\right)', description: '高斯分布密度函数' },
    ]
  },
  {
    category: '三角函数',
    icon: '📐',
    formulas: [
      { name: '勾股定理', latex: '\\sin^{2}\\theta+\\cos^{2}\\theta=1', description: '基本恒等式' },
      { name: '二倍角', latex: '\\sin 2\\theta=2\\sin\\theta\\cos\\theta', description: '正弦二倍角公式' },
      { name: '和差公式', latex: '\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta', description: '正弦和差公式' },
      { name: '正切和差', latex: '\\tan(\\alpha\\pm\\beta)=\\frac{\\tan\\alpha\\pm\\tan\\beta}{1\\mp\\tan\\alpha\\tan\\beta}', description: '正切和差公式' },
    ]
  },
  {
    category: '指数对数',
    icon: '📊',
    formulas: [
      { name: '对数性质', latex: '\\log_{b}(xy)=\\log_{b}x+\\log_{b}y', description: '对数乘法法则' },
      { name: '自然对数', latex: '\\ln(xy)=\\ln x+\\ln y', description: '自然对数性质' },
      { name: '指数级数', latex: '\\exp(x)=\\sum_{k=0}^{\\infty}\\frac{x^{k}}{k!}', description: '泰勒展开' },
      { name: '指数极限', latex: '\\exp(x)=\\lim_{n\\to\\infty}\\left(1+\\frac{x}{n}\\right)^{n}', description: 'e的定义' },
    ]
  }
];

export default function LaTeXFormulaGallery() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [selectedFormula, setSelectedFormula] = useState<FormulaItem | null>(null);
  const [userLatex, setUserLatex] = useState('x^{2}+y^{2}=r^{2}');

  const currentCategory = formulaCategories[selectedCategory];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      {/* Category Selection */}
      <div className="mb-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {formulaCategories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(idx)}
            className={`p-3 rounded-lg text-center transition-all ${
              selectedCategory === idx
                ? 'bg-cyan-600 text-white scale-105'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <div className="text-2xl mb-1">{cat.icon}</div>
            <div className="text-xs font-semibold">{cat.category}</div>
          </button>
        ))}
      </div>

      {/* Formula Grid */}
      <div className="mb-8 grid md:grid-cols-2 gap-4">
        {currentCategory.formulas.map((formula, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setSelectedFormula(formula)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedFormula?.name === formula.name
                ? 'border-cyan-500 bg-cyan-50'
                : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
            }`}
          >
            <div className="text-sm font-semibold text-slate-900 mb-2">
              {formula.name}
            </div>
            <div className="bg-white border border-slate-200 rounded p-3 mb-2 overflow-x-auto">
              <div className="text-center font-mono text-sm text-slate-700">
                ${formula.latex}$
              </div>
            </div>
            <div className="text-xs text-slate-600">
              {formula.description}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selected Formula Detail */}
      {selectedFormula && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-8 bg-slate-50 border border-slate-200 rounded-lg p-6"
        >
          <div className="text-lg font-semibold text-slate-900 mb-4">
            📝 LaTeX代码
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <div className="text-xs text-slate-500 mb-2">行内公式：</div>
            <code className="block bg-slate-100 rounded p-3 text-sm font-mono text-slate-700 mb-4">
              ${selectedFormula.latex}$
            </code>
            
            <div className="text-xs text-slate-500 mb-2">独立公式块：</div>
            <code className="block bg-slate-100 rounded p-3 text-sm font-mono text-slate-700">
              $${selectedFormula.latex}$$
            </code>
          </div>
        </motion.div>
      )}

      {/* LaTeX Editor */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
        <div className="text-lg font-semibold text-slate-900 mb-4">
          ✏️ LaTeX公式编辑器
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {/* Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              LaTeX输入
            </label>
            <textarea
              value={userLatex}
              onChange={(e) => setUserLatex(e.target.value)}
              className="w-full h-32 px-4 py-3 border border-slate-300 rounded-lg text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="输入LaTeX公式..."
            />
            <div className="mt-2 text-xs text-slate-600">
              提示：使用^{}表示上标，_{}表示下标，\frac{}{}表示分数
            </div>
          </div>
          
          {/* Preview */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              渲染预览
            </label>
            <div className="bg-white border border-slate-300 rounded-lg p-6 h-32 flex items-center justify-center">
              <div className="text-center font-mono text-lg">
                ${userLatex}$
              </div>
            </div>
            <div className="mt-2 text-xs text-slate-600">
              注：实际渲染需要MathJax或KaTeX库支持
            </div>
          </div>
        </div>
      </div>

      {/* Common Symbols Reference */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="text-sm font-semibold text-slate-900 mb-3">
          🔤 常用LaTeX符号
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="font-semibold text-slate-700 mb-1">希腊字母</div>
            <div className="space-y-0.5 text-slate-600">
              <div>\alpha → α</div>
              <div>\beta → β</div>
              <div>\gamma → γ</div>
              <div>\theta → θ</div>
            </div>
          </div>
          <div>
            <div className="font-semibold text-slate-700 mb-1">运算符</div>
            <div className="space-y-0.5 text-slate-600">
              <div>\sum → ∑</div>
              <div>\int → ∫</div>
              <div>\prod → ∏</div>
              <div>\lim → lim</div>
            </div>
          </div>
          <div>
            <div className="font-semibold text-slate-700 mb-1">关系符号</div>
            <div className="space-y-0.5 text-slate-600">
              <div>\leq → ≤</div>
              <div>\geq → ≥</div>
              <div>\neq → ≠</div>
              <div>\approx → ≈</div>
            </div>
          </div>
          <div>
            <div className="font-semibold text-slate-700 mb-1">特殊符号</div>
            <div className="space-y-0.5 text-slate-600">
              <div>\infty → ∞</div>
              <div>\pm → ±</div>
              <div>\sqrt{} → √</div>
              <div>\frac{}{} → 分数</div>
            </div>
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
            <div className="text-sm font-semibold text-slate-900 mb-2">LaTeX使用技巧</div>
            <div className="text-xs text-slate-700 space-y-1">
              <p>• <strong>行内公式：</strong>使用单个$包围，如 $E=mc^2$</p>
              <p>• <strong>独立公式：</strong>使用双$$包围，如 $$\int f(x)dx$$</p>
              <p>• <strong>上下标：</strong>^表示上标，_表示下标，多字符用花括号</p>
              <p>• <strong>分数：</strong>\frac{"{分子}"}{"{分母}"}</p>
              <p>• <strong>根号：</strong>\sqrt{"{内容}"} 或 \sqrt[n]{"{内容}"}</p>
              <p>• <strong>矩阵：</strong>使用\begin{"{bmatrix}"}...\end{"{bmatrix}"}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
