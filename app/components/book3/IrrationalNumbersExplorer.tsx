'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const IrrationalNumbersExplorer: React.FC = () => {
  const [digits, setDigits] = useState(50);
  const [selectedNumber, setSelectedNumber] = useState<'pi' | 'e' | 'sqrt2'>('pi');

  const numbers = {
    pi: {
      name: 'π (圆周率)',
      value: '3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679',
      color: 'from-blue-500 to-cyan-500',
      description: '圆的周长与直径的比值'
    },
    e: {
      name: 'e (自然常数)',
      value: '2.7182818284590452353602874713526624977572470936999595749669676277240766303535475945713821785251664274',
      color: 'from-green-500 to-emerald-500',
      description: '自然对数的底数'
    },
    sqrt2: {
      name: '√2 (根号2)',
      value: '1.4142135623730950488016887242096980785696718753769480731766797379907324784621070388503875343276415727',
      color: 'from-purple-500 to-pink-500',
      description: '第一个被证明的无理数'
    }
  };

  const current = numbers[selectedNumber];
  const displayValue = current.value.slice(0, digits);

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${current.color} rounded-xl flex items-center justify-center text-white text-2xl font-bold`}>
            {selectedNumber === 'pi' ? 'π' : selectedNumber === 'e' ? 'e' : '√'}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">无理数探索器</h3>
            <p className="text-slate-500">探索数学常数的无限小数</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {(['pi', 'e', 'sqrt2'] as const).map((num) => (
          <button
            key={num}
            onClick={() => setSelectedNumber(num)}
            className={`p-4 rounded-xl transition-all ${
              selectedNumber === num
                ? `bg-gradient-to-r ${numbers[num].color} text-white shadow-lg scale-105`
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="text-lg font-bold">{numbers[num].name}</div>
            <div className="text-sm opacity-90 mt-1">{numbers[num].description}</div>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-semibold text-slate-700">
            显示位数: {digits}
          </label>
          <div className="text-xs text-slate-500">
            最多100位
          </div>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={digits}
          onChange={(e) => setDigits(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className={`bg-gradient-to-r ${current.color} p-1 rounded-xl mb-6`}>
        <div className="bg-white p-6 rounded-lg">
          <div className="font-mono text-lg leading-relaxed break-all">
            {displayValue.split('').map((digit, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.1, delay: idx * 0.01 }}
                className={idx === 0 || idx === 1 ? 'text-2xl font-bold text-blue-700' : 'text-slate-700'}
              >
                {digit}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔢 特性</h4>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• 无限不循环小数</li>
            <li>• 不能表示为分数</li>
            <li>• 超越数（非代数数）</li>
          </ul>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2">📐 应用</h4>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• 几何学（π）</li>
            <li>• 微积分（e）</li>
            <li>• 代数学（√2）</li>
          </ul>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">💡 历史</h4>
          <ul className="text-xs text-slate-700 space-y-1">
            <li>• π: 古希腊时代</li>
            <li>• e: 17世纪</li>
            <li>• √2: 毕达哥拉斯学派</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default IrrationalNumbersExplorer;
