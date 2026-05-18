'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

interface ColorNode {
  position: number;
  color: string;
  name: string;
}

const CustomColormapBuilder = () => {
  const [nodes, setNodes] = useState<ColorNode[]>([
    { position: 0.0, color: '#00008b', name: 'darkblue' },
    { position: 0.5, color: '#ffffff', name: 'white' },
    { position: 1.0, color: '#ff00ff', name: 'magenta' },
  ]);
  const [selectedPreset, setSelectedPreset] = useState('custom');

  const presets: Record<string, ColorNode[]> = {
    'plum_blossom': [
      { position: 0.0, color: '#00008b', name: 'darkblue' },
      { position: 0.25, color: '#87ceeb', name: 'skyblue' },
      { position: 0.5, color: '#ffffff', name: 'white' },
      { position: 0.75, color: '#ffc0cb', name: 'pink' },
      { position: 1.0, color: '#ff00ff', name: 'magenta' },
    ],
    'rgb_cyclic': [
      { position: 0.0, color: '#ff0000', name: 'red' },
      { position: 0.33, color: '#00ff00', name: 'green' },
      { position: 0.67, color: '#0000ff', name: 'blue' },
      { position: 1.0, color: '#ff0000', name: 'red' },
    ],
    'cmy_cyclic': [
      { position: 0.0, color: '#00ffff', name: 'cyan' },
      { position: 0.33, color: '#ff00ff', name: 'magenta' },
      { position: 0.67, color: '#ffff00', name: 'yellow' },
      { position: 1.0, color: '#00ffff', name: 'cyan' },
    ],
  };

  const generateGradient = (nodeList: ColorNode[]) => {
    const steps = 100;
    const colors = [];
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      // 找到相邻的两个节点
      let leftNode = nodeList[0];
      let rightNode = nodeList[nodeList.length - 1];
      for (let j = 0; j < nodeList.length - 1; j++) {
        if (t >= nodeList[j].position && t <= nodeList[j + 1].position) {
          leftNode = nodeList[j];
          rightNode = nodeList[j + 1];
          break;
        }
      }
      // 线性插值
      const localT = (t - leftNode.position) / (rightNode.position - leftNode.position);
      const color = interpolateColor(leftNode.color, rightNode.color, localT);
      colors.push(color);
    }
    return colors;
  };

  const interpolateColor = (color1: string, color2: string, t: number) => {
    const r1 = parseInt(color1.slice(1, 3), 16);
    const g1 = parseInt(color1.slice(3, 5), 16);
    const b1 = parseInt(color1.slice(5, 7), 16);
    const r2 = parseInt(color2.slice(1, 3), 16);
    const g2 = parseInt(color2.slice(3, 5), 16);
    const b2 = parseInt(color2.slice(5, 7), 16);
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  };

  const addNode = () => {
    const newPosition = 0.5;
    setNodes([...nodes, { position: newPosition, color: '#808080', name: 'gray' }].sort((a, b) => a.position - b.position));
  };

  const removeNode = (index: number) => {
    if (nodes.length > 2) {
      setNodes(nodes.filter((_, i) => i !== index));
    }
  };

  const updateNode = (index: number, field: keyof ColorNode, value: any) => {
    const newNodes = [...nodes];
    newNodes[index] = { ...newNodes[index], [field]: value };
    setNodes(newNodes.sort((a, b) => a.position - b.position));
  };

  const loadPreset = (presetName: string) => {
    if (presets[presetName]) {
      setNodes(presets[presetName]);
      setSelectedPreset(presetName);
    }
  };

  const gradientColors = generateGradient(nodes);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>6.6 自定义色谱构建器（Custom Colormap Builder）</CardTitle>
        <p className="text-sm text-slate-600">
          使用LinearSegmentedColormap创建自定义连续色谱
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 预览区域 */}
          <div className="space-y-4">
            {/* 色谱大样 */}
            <motion.div
              key={nodes.map(n => n.position + n.color).join()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-32 rounded-xl overflow-hidden shadow-lg"
              style={{
                background: `linear-gradient(to right, ${gradientColors.join(', ')})`
              }}
            />

            {/* 节点标记 */}
            <div className="relative h-16 bg-slate-100 rounded-lg">
              {nodes.map((node, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    position: 'absolute',
                    left: `${node.position * 100}%`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-full border-4 border-white shadow-lg cursor-pointer"
                    style={{ backgroundColor: node.color }}
                  />
                  <div className="text-xs text-center mt-1 font-mono">{node.position.toFixed(2)}</div>
                </motion.div>
              ))}
            </div>

            {/* 预设方案 */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">预设方案</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(presets).map(preset => (
                  <button
                    key={preset}
                    onClick={() => loadPreset(preset)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      selectedPreset === preset
                        ? 'bg-purple-500 text-white'
                        : 'bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    {preset === 'plum_blossom' && '梅花盛开'}
                    {preset === 'rgb_cyclic' && 'RGB循环'}
                    {preset === 'cmy_cyclic' && 'CMY循环'}
                  </button>
                ))}
              </div>
            </div>

            {/* 说明 */}
            <div className="p-4 bg-indigo-50 rounded-lg text-sm">
              <h4 className="font-semibold text-indigo-900 mb-2">🎨 色谱设计原则</h4>
              <ul className="space-y-1 text-indigo-800 text-xs">
                <li>• <strong>均匀节点</strong>：适合对称数据（如偏差）</li>
                <li>• <strong>不均匀节点</strong>：强调特定范围（如离群值）</li>
                <li>• <strong>循环色谱</strong>：首尾颜色相同，用于周期数据</li>
                <li>• <strong>白色中心</strong>：适合发散型数据，0值显示为白色</li>
              </ul>
            </div>
          </div>

          {/* 控制区域 */}
          <div className="space-y-4">
            {/* 节点列表 */}
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-sm">颜色节点</h4>
                <button
                  onClick={addNode}
                  className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                >
                  + 添加节点
                </button>
              </div>

              <AnimatePresence>
                {nodes.map((node, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-slate-50 p-3 rounded-lg space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-10 h-10 rounded border-2 border-white shadow"
                        style={{ backgroundColor: node.color }}
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-slate-600 w-16">位置:</label>
                          <input
                            type="number"
                            min="0"
                            max="1"
                            step="0.01"
                            value={node.position}
                            onChange={(e) => updateNode(i, 'position', parseFloat(e.target.value))}
                            className="flex-1 px-2 py-1 border rounded text-sm"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="text-xs text-slate-600 w-16">颜色:</label>
                          <input
                            type="color"
                            value={node.color}
                            onChange={(e) => updateNode(i, 'color', e.target.value)}
                            className="w-12 h-6 rounded border cursor-pointer"
                          />
                          <input
                            type="text"
                            value={node.color}
                            onChange={(e) => updateNode(i, 'color', e.target.value)}
                            className="flex-1 px-2 py-1 border rounded text-xs font-mono"
                          />
                        </div>
                      </div>
                      {nodes.length > 2 && (
                        <button
                          onClick={() => removeNode(i)}
                          className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                        >
                          删除
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Python代码生成 */}
            <div className="p-4 bg-slate-800 text-green-400 rounded-lg text-xs overflow-x-auto">
              <div className="font-bold mb-2 text-white">Python代码</div>
              <pre>
{`from matplotlib.colors import LinearSegmentedColormap

list_nodes = [${nodes.map(n => n.position.toFixed(2)).join(', ')}]
list_colors = [${nodes.map(n => `'${n.color}'`).join(', ')}]

custom_cmap = LinearSegmentedColormap.from_list(
    "custom_colormap",
    list(zip(list_nodes, list_colors))
)`}
              </pre>
            </div>
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-6 p-4 bg-slate-50 rounded-xl">
          <h4 className="font-semibold text-slate-800 mb-3">💻 LinearSegmentedColormap 原理</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong className="text-slate-700">关键参数</strong>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                <li>• <code>list_nodes</code>: 位置列表 [0, 1] 范围</li>
                <li>• <code>list_colors</code>: 颜色列表（RGB/名称/Hex）</li>
                <li>• 节点之间使用<strong>线性插值</strong></li>
              </ul>
            </div>
            <div>
              <strong className="text-slate-700">应用场景</strong>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                <li>• 品牌色定制热力图</li>
                <li>• 科学可视化（特定颜色表示特定含义）</li>
                <li>• 提升数据可读性</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomColormapBuilder;
