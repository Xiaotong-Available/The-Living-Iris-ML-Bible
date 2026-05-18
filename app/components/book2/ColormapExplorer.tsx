'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

// 精选的Matplotlib色谱
const FEATURED_COLORMAPS = [
  { name: 'RdYlBu_r', category: 'diverging', description: '红-黄-蓝（反转）' },
  { name: 'viridis', category: 'sequential', description: '感知均匀，可访问性好' },
  { name: 'plasma', category: 'sequential', description: '紫-粉-黄渐变' },
  { name: 'coolwarm', category: 'diverging', description: '冷-暖色调' },
  { name: 'rainbow', category: 'miscellaneous', description: '彩虹色谱' },
  { name: 'jet', category: 'miscellaneous', description: '经典Jet色谱' },
  { name: 'turbo', category: 'miscellaneous', description: '改进的Rainbow' },
  { name: 'hsv', category: 'cyclic', description: 'HSV色彩空间' },
  { name: 'Spectral', category: 'diverging', description: '光谱色谱' },
  { name: 'seismic', category: 'diverging', description: '地震数据' },
  { name: 'Blues', category: 'sequential', description: '蓝色渐变' },
  { name: 'Reds', category: 'sequential', description: '红色渐变' },
  { name: 'Greens', category: 'sequential', description: '绿色渐变' },
  { name: 'hot', category: 'sequential', description: '热图色谱' },
  { name: 'gray', category: 'sequential', description: '灰度' },
  { name: 'twilight', category: 'cyclic', description: '暮色循环' },
];

const ColormapExplorer = () => {
  const [selectedColormap, setSelectedColormap] = useState('RdYlBu_r');
  const [resolution, setResolution] = useState(256);
  const [showHex, setShowHex] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // 生成色谱渐变
  const generateGradient = (colormapName: string, steps: number) => {
    // 这里使用预定义的颜色模拟Matplotlib色谱
    const colormaps: Record<string, string[]> = {
      'RdYlBu_r': ['#313695', '#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#ffffbf', '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026'],
      'viridis': ['#440154', '#482475', '#414487', '#355f8d', '#2a788e', '#21918c', '#22a884', '#44bf70', '#7ad151', '#bddf26', '#fde724'],
      'plasma': ['#0d0887', '#41049d', '#6a00a8', '#8f0da4', '#b12a90', '#cc4778', '#e16462', '#f2844b', '#fca636', '#fcce25', '#f0f921'],
      'coolwarm': ['#3b4cc0', '#6788ee', '#9abbff', '#c9d7f0', '#dddddd', '#f6d8d0', '#f4a582', '#dd686c', '#b40426'],
      'rainbow': ['#9400d3', '#0000ff', '#00ff00', '#ffff00', '#ff7f00', '#ff0000'],
      'jet': ['#000080', '#0000ff', '#00ffff', '#00ff00', '#ffff00', '#ff0000', '#800000'],
      'turbo': ['#30123b', '#4777ef', '#1ac7ff', '#28ed90', '#a0fb31', '#fec832', '#fb8022', '#d23105', '#7a0403'],
      'hsv': ['#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ff0000'],
      'Spectral': ['#9e0142', '#d53e4f', '#f46d43', '#fdae61', '#fee08b', '#ffffbf', '#e6f598', '#abdda4', '#66c2a5', '#3288bd', '#5e4fa2'],
      'seismic': ['#00004c', '#0000ff', '#ffffff', '#ff0000', '#4c0000'],
      'Blues': ['#f7fbff', '#deebf7', '#c6dbef', '#9ecae1', '#6baed6', '#4292c6', '#2171b5', '#08519c', '#08306b'],
      'Reds': ['#fff5f0', '#fee0d2', '#fcbba1', '#fc9272', '#fb6a4a', '#ef3b2c', '#cb181d', '#a50f15', '#67000d'],
      'Greens': ['#f7fcf5', '#e5f5e0', '#c7e9c0', '#a1d99b', '#74c476', '#41ab5d', '#238b45', '#006d2c', '#00441b'],
      'hot': ['#0a0000', '#4c0000', '#990000', '#e60000', '#ff3300', '#ff6600', '#ff9900', '#ffcc00', '#ffff00', '#ffffff'],
      'gray': ['#000000', '#1a1a1a', '#333333', '#4d4d4d', '#666666', '#808080', '#999999', '#b3b3b3', '#cccccc', '#e6e6e6', '#ffffff'],
      'twilight': ['#e2d9e2', '#9ebbc9', '#6785be', '#4264b4', '#2f4b9e', '#313465', '#412446', '#5c2045', '#7f2a49', '#a23f4f', '#c4575c'],
    };

    const colors = colormaps[colormapName] || colormaps['viridis'];
    return colors;
  };

  const currentColormap = useMemo(() => {
    return FEATURED_COLORMAPS.find(cm => cm.name === selectedColormap);
  }, [selectedColormap]);

  const gradientColors = generateGradient(selectedColormap, resolution);

  const filteredColormaps = filterCategory === 'all' 
    ? FEATURED_COLORMAPS 
    : FEATURED_COLORMAPS.filter(cm => cm.category === filterCategory);

  const categories = ['all', 'sequential', 'diverging', 'cyclic', 'miscellaneous'];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.1 颜色映射探索器（Colormap Explorer）</CardTitle>
        <p className="text-sm text-slate-600">
          探索Matplotlib的178个内置色谱，理解数值到颜色的映射关系
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 可视化区域 */}
          <div className="space-y-4">
            {/* 当前色谱大样 */}
            <motion.div
              key={selectedColormap}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-32 rounded-xl overflow-hidden shadow-lg"
              style={{
                background: `linear-gradient(to right, ${gradientColors.join(', ')})`
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/70 text-white px-6 py-3 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{selectedColormap}</div>
                  <div className="text-sm text-slate-300">{currentColormap?.description}</div>
                </div>
              </div>
            </motion.div>

            {/* 数值映射演示 */}
            <div className="bg-slate-50 rounded-xl p-4">
              <h4 className="font-semibold text-slate-800 mb-3">数值 → 颜色映射</h4>
              <div className="space-y-2">
                {[0, 0.25, 0.5, 0.75, 1.0].map((value) => {
                  const index = Math.floor(value * (gradientColors.length - 1));
                  const color = gradientColors[index];
                  return (
                    <div key={value} className="flex items-center gap-3">
                      <div className="w-20 text-right font-mono text-sm">{value.toFixed(2)}</div>
                      <div className="text-slate-400">→</div>
                      <div 
                        className="w-16 h-8 rounded border-2 border-white shadow"
                        style={{ backgroundColor: color }}
                      />
                      <div className="flex-1 font-mono text-xs text-slate-600">{color}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 色谱信息 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-xs text-blue-700 mb-1">类别</div>
                <div className="font-semibold text-blue-900">{currentColormap?.category}</div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-xs text-green-700 mb-1">颜色数量</div>
                <div className="font-semibold text-green-900">{gradientColors.length}</div>
              </div>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-2">🎨 探索建议</h4>
              <ul className="space-y-1 text-sm text-amber-800">
                <li>• 点击下方色谱卡片，切换不同的colormap</li>
                <li>• Sequential（顺序型）：适合单调数据</li>
                <li>• Diverging（发散型）：适合有中心值的数据</li>
                <li>• Cyclic（循环型）：适合周期性数据</li>
              </ul>
            </div>
          </div>

          {/* 色谱选择区域 */}
          <div className="space-y-4">
            {/* 类别筛选 */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterCategory === cat
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat === 'all' ? '全部' : cat}
                </button>
              ))}
            </div>

            {/* 色谱网格 */}
            <div className="max-h-[600px] overflow-y-auto pr-2 space-y-2">
              {filteredColormaps.map((cm) => {
                const colors = generateGradient(cm.name, 20);
                return (
                  <motion.button
                    key={cm.name}
                    onClick={() => setSelectedColormap(cm.name)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedColormap === cm.name
                        ? 'ring-2 ring-purple-500 bg-purple-50'
                        : 'hover:bg-slate-50 border border-slate-200'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="font-semibold text-slate-800">{cm.name}</div>
                      <div className="text-xs text-slate-500">{cm.category}</div>
                    </div>
                    <div 
                      className="h-6 rounded"
                      style={{
                        background: `linear-gradient(to right, ${colors.join(', ')})`
                      }}
                    />
                    <div className="text-xs text-slate-600 mt-1">{cm.description}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-xl">
          <h4 className="font-semibold text-slate-800 mb-3">💻 Matplotlib Colormap 使用</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="font-semibold text-slate-700">获取色谱</div>
              <code className="block bg-slate-800 text-green-400 p-2 rounded text-xs">
                import matplotlib.pyplot as plt<br/>
                cmap = plt.get_cmap(&apos;{selectedColormap}&apos;)<br/>
                color = cmap(0.5)  # 获取中间颜色
              </code>
            </div>
            <div className="space-y-2">
              <div className="font-semibold text-slate-700">数值映射</div>
              <code className="block bg-slate-800 text-green-400 p-2 rounded text-xs">
                from matplotlib.colors import Normalize<br/>
                norm = Normalize(vmin=0, vmax=100)<br/>
                colors = cmap(norm(data))
              </code>
            </div>
          </div>
          <div className="mt-3 p-3 bg-blue-50 rounded text-sm text-blue-800">
            <strong>💡 关键概念：</strong>
            Colormap是从[0,1]到RGBA颜色的映射函数。输入标准化数值，输出对应颜色。
          </div>
        </div>

        {/* 应用场景 */}
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
            <div className="text-2xl mb-2">📊</div>
            <div className="font-semibold text-slate-800 mb-1">Sequential</div>
            <div className="text-xs text-slate-600">
              用于单调递增/递减数据：温度、高度、密度等
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-red-50 to-yellow-50 rounded-lg">
            <div className="text-2xl mb-2">🎯</div>
            <div className="font-semibold text-slate-800 mb-1">Diverging</div>
            <div className="text-xs text-slate-600">
              用于有中心值的数据：偏差、相关系数、异常检测
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <div className="text-2xl mb-2">🔄</div>
            <div className="font-semibold text-slate-800 mb-1">Cyclic</div>
            <div className="text-xs text-slate-600">
              用于周期性数据：角度、相位、时间（小时）
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ColormapExplorer;
