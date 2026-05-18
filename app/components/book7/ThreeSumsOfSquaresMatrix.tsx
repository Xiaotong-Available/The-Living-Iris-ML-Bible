'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThreeSumsOfSquaresMatrix() {
  const [activeSum, setActiveSum] = useState<'SST' | 'SSR' | 'SSE'>('SST');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showValues, setShowValues] = useState(false);

  // 示例数据维度
  const n = 5; // 样本数
  const k = 3; // 参数数（含截距）

  // 三个平方和的配置
  const sumsConfig = {
    SST: {
      title: 'SST - 总平方和 (Total Sum of Squares)',
      formula: 'SST = y^T (I - J/n) y',
      formulaNumber: '(35-36)',
      color: 'blue',
      description: '衡量响应变量y的总变异',
      steps: [
        { label: '1. 单位矩阵 I (n×n)', matrix: 'I', highlight: 'I' },
        { label: '2. 全1矩阵 J = 11^T (n×n)', matrix: 'J', highlight: 'J' },
        { label: '3. 去中心化矩阵 I - J/n', matrix: 'centeringMatrix', highlight: 'centering' },
        { label: '4. 计算 y^T (I - J/n) y', matrix: 'result', highlight: 'result' }
      ],
      matrices: {
        I: { name: '单位矩阵 I', color: '#3b82f6', description: '对角线为1，其余为0' },
        J: { name: '全1矩阵 J', color: '#8b5cf6', description: 'J = 11^T，所有元素为1' },
        centering: { name: 'I - J/n', color: '#10b981', description: '去中心化矩阵' }
      }
    },
    SSR: {
      title: 'SSR - 回归平方和 (Regression Sum of Squares)',
      formula: 'SSR = y^T (H - J/n) y',
      formulaNumber: '(37-38)',
      color: 'green',
      description: '由回归模型解释的变异',
      steps: [
        { label: '1. 帽子矩阵 H = X(X^TX)^(-1)X^T', matrix: 'H', highlight: 'H' },
        { label: '2. 全1矩阵 J/n (n×n)', matrix: 'Jn', highlight: 'Jn' },
        { label: '3. 投影矩阵 H - J/n', matrix: 'projectionMatrix', highlight: 'projection' },
        { label: '4. 计算 y^T (H - J/n) y', matrix: 'result', highlight: 'result' }
      ],
      matrices: {
        H: { name: '帽子矩阵 H', color: '#10b981', description: 'H^2 = H（幂等）' },
        Jn: { name: 'J/n', color: '#8b5cf6', description: '所有元素为1/n' },
        projection: { name: 'H - J/n', color: '#059669', description: '去中心后的投影' }
      }
    },
    SSE: {
      title: 'SSE - 残差平方和 (Error Sum of Squares)',
      formula: 'SSE = y^T (I - H) y',
      formulaNumber: '(39-40)',
      color: 'orange',
      description: '模型无法解释的变异',
      steps: [
        { label: '1. 单位矩阵 I (n×n)', matrix: 'I', highlight: 'I' },
        { label: '2. 帽子矩阵 H (n×n)', matrix: 'H', highlight: 'H' },
        { label: '3. 残差矩阵 I - H', matrix: 'residualMatrix', highlight: 'residual' },
        { label: '4. 计算 y^T (I - H) y', matrix: 'result', highlight: 'result' }
      ],
      matrices: {
        I: { name: '单位矩阵 I', color: '#3b82f6', description: '对角线为1' },
        H: { name: '帽子矩阵 H', color: '#10b981', description: '投影矩阵' },
        residual: { name: 'I - H', color: '#f59e0b', description: '残差投影矩阵' }
      }
    }
  };

  const current = sumsConfig[activeSum];
  const currentStepData = current.steps[currentStep];

  // 颜色映射
  const colorMap = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-900', button: 'bg-blue-600 hover:bg-blue-700' },
    green: { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-900', button: 'bg-green-600 hover:bg-green-700' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-900', button: 'bg-orange-600 hover:bg-orange-700' }
  };
  const colors = colorMap[current.color];

  // 自动播放
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      if (currentStep < current.steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsPlaying(false);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, current.steps.length]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (currentStep === current.steps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  // 渲染矩阵
  const renderMatrix = (type: string, size: number = n) => {
    const cells: React.ReactElement[] = [];
    const displaySize = Math.min(size, 5); // 最多显示5x5

    for (let i = 0; i < displaySize; i++) {
      for (let j = 0; j < displaySize; j++) {
        let value = '';
        let bgColor = 'bg-white';
        let textColor = 'text-gray-700';

        switch (type) {
          case 'I':
            value = i === j ? '1' : '0';
            bgColor = i === j ? 'bg-blue-100' : 'bg-gray-50';
            textColor = i === j ? 'text-blue-900' : 'text-gray-400';
            break;
          case 'J':
            value = '1';
            bgColor = 'bg-purple-100';
            textColor = 'text-purple-900';
            break;
          case 'H':
            value = 'h';
            bgColor = 'bg-green-100';
            textColor = 'text-green-900';
            break;
          case 'Jn':
            value = '1/n';
            bgColor = 'bg-purple-100';
            textColor = 'text-purple-900';
            break;
          case 'centeringMatrix':
            if (i === j) {
              value = '1-1/n';
              bgColor = 'bg-emerald-100';
            } else {
              value = '-1/n';
              bgColor = 'bg-emerald-50';
            }
            textColor = 'text-emerald-900';
            break;
          case 'projectionMatrix':
            value = 'h';
            bgColor = i === j ? 'bg-green-200' : 'bg-green-100';
            textColor = 'text-green-900';
            break;
          case 'residualMatrix':
            value = i === j ? '1-h' : '-h';
            bgColor = i === j ? 'bg-orange-200' : 'bg-orange-100';
            textColor = 'text-orange-900';
            break;
          default:
            value = '•';
        }

        cells.push(
          <motion.div
            key={`${i}-${j}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: (i * displaySize + j) * 0.02, type: 'spring' }}
            className={`w-16 h-16 flex items-center justify-center border ${bgColor} ${textColor} text-xs font-mono font-semibold`}
          >
            {showValues ? value : '•'}
          </motion.div>
        );
      }
    }

    return (
      <div className="flex flex-col items-center">
        <div
          className="grid gap-0 border-2 border-gray-400 rounded overflow-hidden"
          style={{ gridTemplateColumns: `repeat(${displaySize}, 1fr)` }}
        >
          {cells}
        </div>
        <div className="text-xs text-gray-500 mt-2">
          {size} × {size} 矩阵
        </div>
      </div>
    );
  };

  // 渲染数值示例
  const renderNumericalExample = () => {
    const values = {
      SST: 150.5,
      SSR: 120.3,
      SSE: 30.2
    };

    return (
      <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 border-2 border-slate-300">
        <h5 className="text-lg font-bold text-slate-900 mb-4">数值示例</h5>
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3 border border-blue-200">
            <span className="font-semibold text-blue-900">SST（总平方和）</span>
            <span className="font-mono text-lg text-blue-700">{values.SST}</span>
          </div>
          <div className="flex items-center justify-between bg-green-50 rounded-lg p-3 border border-green-200">
            <span className="font-semibold text-green-900">SSR（回归平方和）</span>
            <span className="font-mono text-lg text-green-700">{values.SSR}</span>
          </div>
          <div className="flex items-center justify-between bg-orange-50 rounded-lg p-3 border border-orange-200">
            <span className="font-semibold text-orange-900">SSE（残差平方和）</span>
            <span className="font-mono text-lg text-orange-700">{values.SSE}</span>
          </div>
          <div className="border-t-2 border-slate-300 pt-3 mt-3">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border-2 border-emerald-300">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-900">验证：SST = SSR + SSE</span>
                <span className="font-mono text-lg text-emerald-700">
                  {values.SST.toFixed(1)} = {values.SSR.toFixed(1)} + {values.SSE.toFixed(1)}
                </span>
              </div>
              <div className="text-center mt-2">
                <span className="text-2xl text-green-600 font-bold">✓</span>
                <span className="ml-2 text-sm text-emerald-800">
                  {(values.SSR + values.SSE).toFixed(1)} = {values.SST.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
          <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-200 mt-4">
            <div className="font-semibold text-indigo-900 mb-2">R² 拟合优度</div>
            <div className="font-mono text-sm text-indigo-800">
              R² = SSR / SST = {values.SSR} / {values.SST} = {(values.SSR / values.SST).toFixed(4)}
            </div>
            <div className="text-xs text-indigo-700 mt-1">
              模型解释了 {((values.SSR / values.SST) * 100).toFixed(1)}% 的总变异
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border-2 border-slate-300">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">三个平方和的矩阵形式</h3>
        <p className="text-slate-700">
          用矩阵运算理解SST、SSR、SSE的计算过程和几何意义
        </p>
      </div>

      {/* 三个平方和切换 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {(['SST', 'SSR', 'SSE'] as const).map((sum) => {
          const isActive = activeSum === sum;
          const config = sumsConfig[sum];
          const c = colorMap[config.color];
          return (
            <button
              key={sum}
              onClick={() => { setActiveSum(sum); handleReset(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                isActive
                  ? `${c.bg} ${c.border} shadow-lg scale-105`
                  : 'bg-white border-slate-300 hover:border-slate-400'
              }`}
            >
              <div className={`text-2xl font-bold mb-1 ${isActive ? c.text : 'text-slate-700'}`}>
                {sum}
              </div>
              <div className={`text-xs ${isActive ? c.text : 'text-slate-600'}`}>
                {config.title.split(' - ')[0]}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 左侧：矩阵可视化 */}
        <div className="space-y-4">
          {/* 标题和公式 */}
          <div className={`${colors.bg} rounded-xl p-4 border-2 ${colors.border}`}>
            <h4 className={`text-xl font-bold ${colors.text} mb-2`}>{current.title}</h4>
            <div className="font-mono text-lg text-slate-800 mb-1">{current.formula}</div>
            <div className="text-sm text-slate-600">公式 {current.formulaNumber}</div>
            <div className={`text-sm ${colors.text} mt-2`}>{current.description}</div>
          </div>

          {/* 步骤控制 */}
          <div className="bg-white rounded-xl p-4 border-2 border-slate-300">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  步骤 {currentStep + 1} / {current.steps.length}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${colors.bg} ${colors.text}`}>
                  {isPlaying ? '播放中' : '已暂停'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handlePlayPause}
                  className={`px-4 py-2 rounded-lg ${colors.button} text-white font-semibold text-sm transition-all`}
                >
                  {isPlaying ? '⏸ 暂停' : currentStep === current.steps.length - 1 ? '🔄 重播' : '▶ 播放'}
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-sm transition-all"
                >
                  ⏮ 重置
                </button>
              </div>
            </div>
            <div className={`${colors.bg} rounded-lg p-3 border ${colors.border}`}>
              <p className={`text-sm ${colors.text} font-medium`}>{currentStepData.label}</p>
            </div>
            <div className="flex gap-2 mt-3">
              {current.steps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => { setCurrentStep(idx); setIsPlaying(false); }}
                  className={`flex-1 h-2 rounded-full transition-all ${
                    idx === currentStep ? colors.button : idx < currentStep ? 'bg-slate-400' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-slate-700">显示矩阵元素值</span>
              <button
                onClick={() => setShowValues(!showValues)}
                className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                  showValues ? `${colors.button} text-white` : 'bg-slate-200 text-slate-700'
                }`}
              >
                {showValues ? '✓ 已显示' : '显示'}
              </button>
            </div>
          </div>

          {/* 矩阵展示 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStepData.matrix}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                {renderMatrix(currentStepData.matrix, n)}
                <div className="mt-4 text-center">
                  <div className="text-sm font-semibold text-slate-900">
                    {currentStepData.highlight && current.matrices[currentStepData.highlight]?.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {currentStepData.highlight && current.matrices[currentStepData.highlight]?.description}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 右侧：数值示例和说明 */}
        <div className="space-y-4">
          {renderNumericalExample()}

          {/* MSE公式说明 */}
          {activeSum === 'SSE' && currentStep === current.steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-300"
            >
              <h5 className="text-lg font-bold text-amber-900 mb-3">📐 MSE 均方误差</h5>
              <div className="space-y-2 text-sm">
                <div className="font-mono text-amber-900 bg-white rounded p-2 border border-amber-200">
                  MSE = SSE / (n - k)
                </div>
                <div className="font-mono text-amber-900 bg-white rounded p-2 border border-amber-200">
                  MSE = y^T(I - H)y / (n - k)
                </div>
                <div className="text-xs text-amber-800 mt-2">
                  其中 n={n} 是样本数，k={k} 是参数数（含截距）
                </div>
                <div className="bg-white rounded p-3 border border-amber-200 mt-3">
                  <div className="font-semibold text-amber-900 mb-1">示例计算</div>
                  <div className="font-mono text-xs text-amber-800">
                    MSE = 30.2 / ({n} - {k}) = 30.2 / {n-k} = {(30.2 / (n-k)).toFixed(2)}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 矩阵性质说明 */}
          <div className="bg-white rounded-xl p-6 border-2 border-slate-300">
            <h5 className="text-lg font-bold text-slate-900 mb-4">💡 关键矩阵性质</h5>
            <div className="space-y-3 text-sm">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-blue-900 mb-1">单位矩阵 I</div>
                <div className="text-xs text-blue-800">I² = I，对角线为1，其余为0</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
                <div className="font-semibold text-purple-900 mb-1">全1矩阵 J</div>
                <div className="text-xs text-purple-800">J = 11^T，所有元素为1</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="font-semibold text-green-900 mb-1">帽子矩阵 H</div>
                <div className="text-xs text-green-800">
                  H² = H（幂等）<br/>
                  H = X(X^TX)^(-1)X^T<br/>
                  将y投影到X的列空间
                </div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                <div className="font-semibold text-emerald-900 mb-1">I - J/n（去中心）</div>
                <div className="text-xs text-emerald-800">去除数据均值，实现中心化</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
                <div className="font-semibold text-orange-900 mb-1">I - H（残差）</div>
                <div className="text-xs text-orange-800">
                  (I - H)² = I - H（幂等）<br/>
                  将y投影到X列空间的正交补空间
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部总结 */}
      <div className="mt-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-4 border-2 border-indigo-200">
        <p className="text-sm text-indigo-900">
          <strong>🎯 核心思想：</strong>通过矩阵形式，我们可以看到三个平方和本质上是向量y在不同投影空间上的"能量"。
          I-J/n实现去中心化，H实现投影到回归空间，I-H实现投影到残差空间。这三个矩阵构成了对y的完整分解。
        </p>
      </div>
    </div>
  );
}
