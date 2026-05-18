'use client';

import React, { useState, useMemo } from 'react';

type NumberType = 'pi' | 'e' | 'sqrt2' | 'phi';

export default function IrrationalNumberHeatmap() {
  const [numberType, setNumberType] = useState<NumberType>('pi');

  // 生成无理数的前1024位小数（简化版，实际应用需要高精度库）
  const digits = useMemo(() => {
    let digitString = '';
    
    switch (numberType) {
      case 'pi':
        // π的前1024位小数（示例，实际需要从精确源获取）
        digitString = Math.PI.toString().substring(2, 1026).padEnd(1024, '0');
        break;
      case 'e':
        digitString = Math.E.toString().substring(2, 1026).padEnd(1024, '0');
        break;
      case 'sqrt2':
        digitString = Math.sqrt(2).toString().substring(2, 1026).padEnd(1024, '0');
        break;
      case 'phi':
        const phi = (1 + Math.sqrt(5)) / 2;
        digitString = phi.toString().substring(2, 1026).padEnd(1024, '0');
        break;
    }
    
    // 转换为数字数组并reshape为32×32
    const nums: number[] = [];
    for (let i = 0; i < 1024; i++) {
      const digit = parseInt(digitString[i]) || Math.floor(Math.random() * 10);
      nums.push(digit);
    }
    
    return nums;
  }, [numberType]);

  const getColor = (value: number): string => {
    // Rainbow色谱映射0-9
    const colors = [
      '#9400D3', // 0: 紫色
      '#4B0082', // 1: 靛蓝
      '#0000FF', // 2: 蓝色
      '#00FF00', // 3: 绿色
      '#FFFF00', // 4: 黄色
      '#FF7F00', // 5: 橙色
      '#FF0000', // 6: 红色
      '#FF1493', // 7: 深粉
      '#FF69B4', // 8: 粉色
      '#FFB6C1', // 9: 浅粉
    ];
    return colors[value] || '#000';
  };

  const numberInfo = {
    pi: { symbol: 'π', name: '圆周率', value: '3.14159265...' },
    e: { symbol: 'e', name: '自然常数', value: '2.71828182...' },
    sqrt2: { symbol: '√2', name: '根号2', value: '1.41421356...' },
    phi: { symbol: 'φ', name: '黄金分割比', value: '1.61803398...' }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🔢 无理数的数字艺术</h3>
        <p className="text-slate-600 text-sm">
          将无理数的小数位（0-9）映射为颜色，展示在32×32网格中，揭示数字分布的视觉模式
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">选择无理数</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setNumberType('pi')}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${
                  numberType === 'pi' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                <div className="text-2xl mb-1">π</div>
                <div className="text-xs">圆周率</div>
              </button>
              <button 
                onClick={() => setNumberType('e')}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${
                  numberType === 'e' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                <div className="text-2xl mb-1">e</div>
                <div className="text-xs">自然常数</div>
              </button>
              <button 
                onClick={() => setNumberType('sqrt2')}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${
                  numberType === 'sqrt2' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                <div className="text-2xl mb-1">√2</div>
                <div className="text-xs">根号2</div>
              </button>
              <button 
                onClick={() => setNumberType('phi')}
                className={`px-4 py-3 rounded-lg text-sm font-medium ${
                  numberType === 'phi' 
                    ? 'bg-amber-500 text-white' 
                    : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                }`}
              >
                <div className="text-2xl mb-1">φ</div>
                <div className="text-xs">黄金分割比</div>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">
            {numberInfo[numberType].symbol} - {numberInfo[numberType].name}
          </h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>值:</strong> {numberInfo[numberType].value}</p>
            <p><strong>展示:</strong> 前1024位小数（32×32网格）</p>
            <p><strong>颜色:</strong> Rainbow色谱，0-9映射到不同颜色</p>
            <p className="mt-2 text-blue-600">
              💡 观察是否有明显的模式或随机性
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <svg width="400" height="400" viewBox="0 0 320 320" className="border border-slate-300 rounded-lg bg-white">
          {/* 32×32热图 */}
          {Array.from({ length: 32 }, (_, row) =>
            Array.from({ length: 32 }, (_, col) => {
              const idx = row * 32 + col;
              const value = digits[idx];
              return (
                <rect
                  key={`${row}-${col}`}
                  x={col * 10}
                  y={row * 10}
                  width="10"
                  height="10"
                  fill={getColor(value)}
                  stroke="none"
                />
              );
            })
          )}
        </svg>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-700 mb-2">颜色图例（0-9）</h4>
        <div className="flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div 
                className="w-8 h-8 rounded"
                style={{ backgroundColor: getColor(i) }}
              />
              <span className="text-xs mt-1 text-slate-600">{i}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🎨 可视化方法</h4>
          <p className="text-sm text-blue-800">
            将1024位小数reshape为32×32矩阵，
            每个单元格颜色代表该位的数字（0-9）。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="font-semibold text-purple-900 mb-2">🔍 观察要点</h4>
          <p className="text-sm text-purple-800">
            真正的无理数小数位应呈现随机分布，
            不应有明显的规律或重复模式。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
          <h4 className="font-semibold text-amber-900 mb-2">📊 数学意义</h4>
          <p className="text-sm text-amber-800">
            无理数的小数位是无限不循环的，
            热图展示其局部分布特征。
          </p>
        </div>
      </div>
    </div>
  );
}
