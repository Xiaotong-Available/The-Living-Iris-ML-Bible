'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const ColorPickerLab = () => {
  const [selectedColor, setSelectedColor] = useState({ r: 0.5, g: 0.5, b: 0.5 });
  const [hoveredColor, setHoveredColor] = useState<{ r: number; g: number; b: number } | null>(null);
  const [colorMode, setColorMode] = useState<'RGB' | 'HSV'>('RGB');
  const [showFeedback, setShowFeedback] = useState(false);
  const [colorHistory, setColorHistory] = useState<Array<{ r: number; g: number; b: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // RGB ↔ HSV 转换
  const rgbToHsv = (r: number, g: number, b: number) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;

    let h = 0;
    if (delta !== 0) {
      if (max === r) h = 60 * (((g - b) / delta) % 6);
      else if (max === g) h = 60 * ((b - r) / delta + 2);
      else h = 60 * ((r - g) / delta + 4);
    }
    if (h < 0) h += 360;

    const s = max === 0 ? 0 : delta / max;
    const v = max;

    return { h, s, v };
  };

  const hsvToRgb = (h: number, s: number, v: number) => {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;

    let r = 0, g = 0, b = 0;
    if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
    else if (h >= 60 && h < 120) { r = x; g = c; b = 0; }
    else if (h >= 120 && h < 180) { r = 0; g = c; b = x; }
    else if (h >= 180 && h < 240) { r = 0; g = x; b = c; }
    else if (h >= 240 && h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }

    return { r: r + m, g: g + m, b: b + m };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (n: number) => {
      const hex = Math.round(n * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  // 颜色类型智能识别
  const identifyColorType = (r: number, g: number, b: number) => {
    const { h, s, v } = rgbToHsv(r, g, b);
    const types: string[] = [];

    // 温度分类
    if (h >= 0 && h < 60) types.push('🔥 暖色调（红-黄）');
    else if (h >= 60 && h < 180) types.push('🌿 冷色调（绿-青）');
    else if (h >= 180 && h < 300) types.push('❄️ 冷色调（蓝-紫）');
    else types.push('🔥 暖色调（紫-红）');

    // 饱和度分类
    if (s < 0.2) types.push('🎨 低饱和（灰度系）');
    else if (s < 0.6) types.push('🎨 中饱和（柔和色）');
    else types.push('🎨 高饱和（鲜艳色）');

    // 明度分类
    if (v < 0.3) types.push('🌑 暗色系');
    else if (v < 0.7) types.push('🌓 中间色');
    else types.push('☀️ 亮色系');

    // 特殊识别
    if (s < 0.1 && v > 0.9) types.push('⚪ 接近白色');
    if (s < 0.1 && v < 0.1) types.push('⚫ 接近黑色');
    if (Math.abs(r - g) < 0.1 && Math.abs(g - b) < 0.1) types.push('⚪⚫ 灰度色');

    return types;
  };

  // 绘制颜色空间画布
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    if (colorMode === 'RGB') {
      // RGB色彩空间（R-G平面，B固定在selectedColor.b）
      for (let i = 0; i < width; i++) {
        for (let j = 0; j < height; j++) {
          const r = i / width;
          const g = 1 - j / height;
          const b = selectedColor.b;
          ctx.fillStyle = rgbToHex(r, g, b);
          ctx.fillRect(i, j, 1, 1);
        }
      }
    } else {
      // HSV色彩空间（极坐标）
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.min(width, height) / 2;

      for (let i = 0; i < width; i++) {
        for (let j = 0; j < height; j++) {
          const dx = i - centerX;
          const dy = j - centerY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance <= maxRadius) {
            const angle = Math.atan2(dy, dx);
            const h = ((angle * 180 / Math.PI) + 360) % 360;
            const s = distance / maxRadius;
            const v = rgbToHsv(selectedColor.r, selectedColor.g, selectedColor.b).v;
            
            const rgb = hsvToRgb(h, s, v);
            ctx.fillStyle = rgbToHex(rgb.r, rgb.g, rgb.b);
            ctx.fillRect(i, j, 1, 1);
          }
        }
      }
    }
  }, [selectedColor, colorMode]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    if (colorMode === 'RGB') {
      const r = x / canvas.width;
      const g = 1 - y / canvas.height;
      const b = selectedColor.b;
      setSelectedColor({ r, g, b });
    } else {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const dx = x - centerX;
      const dy = y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxRadius = Math.min(canvas.width, canvas.height) / 2;

      if (distance <= maxRadius) {
        const angle = Math.atan2(dy, dx);
        const h = ((angle * 180 / Math.PI) + 360) % 360;
        const s = distance / maxRadius;
        const v = rgbToHsv(selectedColor.r, selectedColor.g, selectedColor.b).v;
        const rgb = hsvToRgb(h, s, v);
        setSelectedColor(rgb);
      }
    }

    // 即时反馈动画
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 500);

    // 添加到历史
    setColorHistory(prev => [...prev.slice(-4), selectedColor]);
  };

  const currentHsv = rgbToHsv(selectedColor.r, selectedColor.g, selectedColor.b);
  const colorTypes = identifyColorType(selectedColor.r, selectedColor.g, selectedColor.b);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🎨 色彩实验室（Color Picker Lab）</CardTitle>
        <p className="text-sm text-slate-600">
          通过直接操作体验RGB和HSV色彩空间的转换关系
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 交互画布区域 */}
          <div className="space-y-4">
            {/* 模式切换 */}
            <div className="flex gap-2">
              {(['RGB', 'HSV'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setColorMode(mode)}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                    colorMode === mode
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {mode} 空间
                </button>
              ))}
            </div>

            {/* 画布 */}
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={300}
                height={300}
                onClick={handleCanvasClick}
                className="border-2 border-slate-300 rounded-lg cursor-crosshair w-full"
                style={{ aspectRatio: '1/1' }}
              />
              
              {/* 即时反馈动画 */}
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 1 }}
                    exit={{ scale: 2, opacity: 0 }}
                    className="absolute inset-0 rounded-lg border-4 border-green-400 pointer-events-none"
                  />
                )}
              </AnimatePresence>

              {/* 操作提示 */}
              <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                💡 点击画布选择颜色
              </div>
            </div>

            {/* 探索建议 */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">🧪 探索建议</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• 尝试在RGB空间中选择不同位置，观察HSV值的变化</li>
                <li>• 切换到HSV空间，体验极坐标取色的感觉</li>
                <li>• 调整B滑块（RGB模式）或V滑块（HSV模式），观察平面变化</li>
                <li>• 看看能否创造出"纯色"（高饱和度+高明度）</li>
              </ul>
            </div>
          </div>

          {/* 实时数据显示区域 */}
          <div className="space-y-4">
            {/* 当前颜色大样 */}
            <motion.div
              animate={{ backgroundColor: rgbToHex(selectedColor.r, selectedColor.g, selectedColor.b) }}
              transition={{ duration: 0.3 }}
              className="h-32 rounded-xl border-4 border-white shadow-2xl"
            />

            {/* RGB数值 */}
            <div className="bg-red-50 p-4 rounded-lg">
              <h4 className="font-semibold text-red-900 mb-3">RGB 数值</h4>
              <div className="space-y-2">
                {[
                  { label: 'R', value: selectedColor.r, color: 'red', key: 'r' as const },
                  { label: 'G', value: selectedColor.g, color: 'green', key: 'g' as const },
                  { label: 'B', value: selectedColor.b, color: 'blue', key: 'b' as const },
                ].map(({ label, value, color, key }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold">{label}</span>
                      <span className="font-mono">{value.toFixed(3)}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={value}
                      onChange={(e) => {
                        setSelectedColor({ ...selectedColor, [key]: parseFloat(e.target.value) });
                        setShowFeedback(true);
                        setTimeout(() => setShowFeedback(false), 300);
                      }}
                      className="w-full"
                      style={{
                        accentColor: color === 'red' ? '#ef4444' : color === 'green' ? '#22c55e' : '#3b82f6'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* HSV数值 */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-3">HSV 数值</h4>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-xs text-blue-700 mb-1">Hue</div>
                  <div className="text-lg font-bold text-blue-900">{currentHsv.h.toFixed(0)}°</div>
                </div>
                <div>
                  <div className="text-xs text-blue-700 mb-1">Saturation</div>
                  <div className="text-lg font-bold text-blue-900">{currentHsv.s.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-blue-700 mb-1">Value</div>
                  <div className="text-lg font-bold text-blue-900">{currentHsv.v.toFixed(2)}</div>
                </div>
              </div>
            </div>

            {/* 智能识别 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg"
            >
              <h4 className="font-semibold text-amber-900 mb-2">🔍 智能识别</h4>
              <div className="space-y-1">
                {colorTypes.map((type, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-sm text-amber-800 bg-white/50 px-3 py-1 rounded"
                  >
                    {type}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 颜色历史 */}
            {colorHistory.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">📚 颜色历史</h4>
                <div className="flex gap-2">
                  {colorHistory.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedColor(color);
                        setShowFeedback(true);
                        setTimeout(() => setShowFeedback(false), 300);
                      }}
                      className="w-12 h-12 rounded-lg border-2 border-white shadow hover:scale-110 transition-transform"
                      style={{ backgroundColor: rgbToHex(color.r, color.g, color.b) }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* HEX值 */}
            <div className="bg-slate-100 p-3 rounded-lg text-center">
              <div className="text-xs text-slate-600 mb-1">HEX 颜色值</div>
              <div className="text-2xl font-mono font-bold text-slate-800">
                {rgbToHex(selectedColor.r, selectedColor.g, selectedColor.b)}
              </div>
            </div>
          </div>
        </div>

        {/* 公式推导说明 */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-6 bg-indigo-50 rounded-xl border-2 border-indigo-200"
        >
          <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📐 RGB ↔ HSV 转换公式</h4>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg">
              <h5 className="font-semibold text-indigo-800 mb-3">RGB → HSV</h5>
              <div className="space-y-2 text-sm text-indigo-900 font-mono">
                <div className="p-2 bg-indigo-50 rounded">
                  <div>max = max(R, G, B)</div>
                  <div>min = min(R, G, B)</div>
                  <div>Δ = max - min</div>
                </div>
                <div className="p-2 bg-indigo-50 rounded">
                  <div className="font-bold">V = max</div>
                </div>
                <div className="p-2 bg-indigo-50 rounded">
                  <div className="font-bold">S = Δ / max (if max ≠ 0)</div>
                </div>
                <div className="p-2 bg-indigo-50 rounded">
                  <div className="font-bold">H = 60° × {'{'}分段函数{'}'}</div>
                  <div className="text-xs mt-1 text-indigo-700">
                    根据max是R/G/B来决定
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h5 className="font-semibold text-indigo-800 mb-3">HSV → RGB</h5>
              <div className="space-y-2 text-sm text-indigo-900 font-mono">
                <div className="p-2 bg-indigo-50 rounded">
                  <div>C = V × S</div>
                  <div>X = C × (1 - |((H/60°) mod 2) - 1|)</div>
                  <div>m = V - C</div>
                </div>
                <div className="p-2 bg-indigo-50 rounded">
                  <div className="font-bold">(R&apos;, G&apos;, B&apos;) = {'{'}根据H分段{'}'}</div>
                  <div className="text-xs mt-1 text-indigo-700">
                    H的6个区间对应不同组合
                  </div>
                </div>
                <div className="p-2 bg-indigo-50 rounded">
                  <div className="font-bold">(R, G, B) = (R&apos;+m, G&apos;+m, B&apos;+m)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-white rounded-lg text-sm text-indigo-800">
            <strong>💡 关键洞察：</strong>
            RGB是"硬件空间"（显示器像素），HSV是"感知空间"（符合人类直觉）。
            Hue代表"什么颜色"，Saturation代表"纯不纯"，Value代表"亮不亮"。
          </div>
        </motion.div>
      </CardContent>
    </Card>
  );
};

export default ColorPickerLab;
