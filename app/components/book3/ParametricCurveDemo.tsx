'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

type CurveType = 'circle' | 'ellipse' | 'lissajous' | 'cycloid';

const ParametricCurveDemo = () => {
  const [curveType, setCurveType] = useState<CurveType>('circle');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const totalSteps = 100;

  React.useEffect(() => {
    if (isPlaying && currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 30 / speed);
      return () => clearTimeout(timer);
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, speed]);

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  // 生成参数曲线点
  const generatePoints = () => {
    const points: { t: number; x: number; y: number }[] = [];
    const maxT = 2 * Math.PI;
    
    for (let i = 0; i <= currentStep; i++) {
      const t = (maxT * i) / totalSteps;
      let x = 0, y = 0;
      
      switch (curveType) {
        case 'circle':
          x = Math.cos(t);
          y = Math.sin(t);
          break;
        case 'ellipse':
          x = 2 * Math.cos(t);
          y = Math.sin(t);
          break;
        case 'lissajous':
          x = Math.cos(3 * t);
          y = Math.sin(2 * t);
          break;
        case 'cycloid':
          const r = 0.5;
          x = r * (t - Math.sin(t));
          y = r * (1 - Math.cos(t));
          break;
      }
      
      points.push({ t, x, y });
    }
    return points;
  };

  const points = generatePoints();
  const currentPoint = points[points.length - 1];

  // SVG参数
  const width = 500;
  const height = 500;
  const padding = 40;
  const scale = curveType === 'cycloid' ? 60 : 120;
  const centerX = curveType === 'cycloid' ? padding + 20 : width / 2;
  const centerY = height / 2;

  const toSvgX = (x: number) => centerX + x * scale;
  const toSvgY = (y: number) => centerY - y * scale;

  const getCurveInfo = () => {
    switch (curveType) {
      case 'circle':
        return {
          name: '单位圆',
          equations: ['x = cos(t)', 'y = sin(t)'],
          description: '半径为1的圆',
          color: '#3b82f6',
          domain: 't ∈ [0, 2π]'
        };
      case 'ellipse':
        return {
          name: '椭圆',
          equations: ['x = 2cos(t)', 'y = sin(t)'],
          description: '长轴为4，短轴为2的椭圆',
          color: '#22c55e',
          domain: 't ∈ [0, 2π]'
        };
      case 'lissajous':
        return {
          name: '利萨如曲线',
          equations: ['x = cos(3t)', 'y = sin(2t)'],
          description: '频率比为3:2的振动合成',
          color: '#ec4899',
          domain: 't ∈ [0, 2π]'
        };
      case 'cycloid':
        return {
          name: '摆线',
          equations: ['x = r(t - sin(t))', 'y = r(1 - cos(t))'],
          description: '圆在直线上滚动时的轨迹',
          color: '#f97316',
          domain: 't ∈ [0, 2π]'
        };
    }
  };

  const curveInfo = getCurveInfo();

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          参数方程
        </h3>
        <p className="text-slate-600">
          用参数t统一表示x和y，观察曲线的参数化轨迹
        </p>
      </div>

      {/* 曲线类型选择 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => {
            setCurveType('circle');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'circle'
              ? 'bg-blue-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          单位圆
        </button>
        <button
          onClick={() => {
            setCurveType('ellipse');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'ellipse'
              ? 'bg-green-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          椭圆
        </button>
        <button
          onClick={() => {
            setCurveType('lissajous');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'lissajous'
              ? 'bg-pink-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          利萨如曲线
        </button>
        <button
          onClick={() => {
            setCurveType('cycloid');
            handleReset();
          }}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            curveType === 'cycloid'
              ? 'bg-orange-600 text-white scale-105'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          摆线
        </button>
      </div>

      {/* 控制面板 */}
      <div className="mb-6 flex flex-wrap items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentStep >= totalSteps}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            currentStep >= totalSteps
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          {isPlaying ? '暂停' : currentStep >= totalSteps ? '已完成' : '播放'}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold"
        >
          重置
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">速度:</span>
          {[0.5, 1, 2].map(s => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="ml-auto text-sm text-slate-600">
          t进度: {currentStep} / {totalSteps}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 曲线图 */}
        <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
          <svg width={width} height={height} className="border border-slate-200 rounded">
            {/* 网格 */}
            {curveType !== 'cycloid' ? (
              <>
                {Array.from({ length: 9 }, (_, i) => i - 4).map(val => (
                  <g key={`grid-${val}`}>
                    <line
                      x1={toSvgX(val)}
                      y1={padding}
                      x2={toSvgX(val)}
                      y2={height - padding}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <line
                      x1={padding}
                      y1={toSvgY(val)}
                      x2={width - padding}
                      y2={toSvgY(val)}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </g>
                ))}
              </>
            ) : (
              <line
                x1={padding}
                y1={toSvgY(0)}
                x2={width - padding}
                y2={toSvgY(0)}
                stroke="#e2e8f0"
                strokeWidth="2"
              />
            )}

            {/* 坐标轴 */}
            <line
              x1={toSvgX(0)}
              y1={padding}
              x2={toSvgX(0)}
              y2={height - padding}
              stroke="#1e293b"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={toSvgY(0)}
              x2={width - padding}
              y2={toSvgY(0)}
              stroke="#1e293b"
              strokeWidth="2"
            />

            {/* 曲线 */}
            {points.length > 1 && (
              <motion.path
                d={`M ${points.map(p => 
                  `${toSvgX(p.x)},${toSvgY(p.y)}`
                ).join(' L ')}`}
                stroke={curveInfo.color}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* 当前点 */}
            {currentPoint && (
              <motion.circle
                cx={toSvgX(currentPoint.x)}
                cy={toSvgY(currentPoint.y)}
                r="6"
                fill="#ef4444"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
            )}

            {/* 轴标签 */}
            <text
              x={width - padding + 10}
              y={toSvgY(0) + 4}
              fontSize="14"
              fill="#1e293b"
              fontWeight="bold"
            >
              x
            </text>
            <text
              x={toSvgX(0) + 4}
              y={padding - 10}
              fontSize="14"
              fill="#1e293b"
              fontWeight="bold"
            >
              y
            </text>
          </svg>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">
              {curveInfo.name}
            </h4>
            <div className="space-y-2">
              <div className="bg-white p-3 rounded">
                <div className="font-mono text-sm" style={{ color: curveInfo.color }}>
                  {curveInfo.equations[0]}
                </div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-mono text-sm" style={{ color: curveInfo.color }}>
                  {curveInfo.equations[1]}
                </div>
              </div>
              <div className="bg-white p-3 rounded text-xs text-slate-600">
                {curveInfo.domain}
              </div>
            </div>
            <p className="text-sm text-slate-700 mt-3">{curveInfo.description}</p>
          </div>

          {currentPoint && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300 p-4 rounded-lg"
            >
              <h4 className="text-sm font-semibold text-purple-900 mb-3">当前点</h4>
              <div className="space-y-2">
                <div className="bg-white p-3 rounded">
                  <div className="text-xs text-slate-600 mb-1">参数</div>
                  <div className="font-mono font-bold text-purple-700">
                    t = {currentPoint.t.toFixed(3)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-2 rounded">
                    <div className="text-xs text-slate-600">x坐标</div>
                    <div className="font-mono text-sm font-bold text-blue-700">
                      {currentPoint.x.toFixed(3)}
                    </div>
                  </div>
                  <div className="bg-white p-2 rounded">
                    <div className="text-xs text-slate-600">y坐标</div>
                    <div className="font-mono text-sm font-bold text-blue-700">
                      {currentPoint.y.toFixed(3)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-green-900 mb-3">参数方程优势</h4>
            <div className="space-y-2 text-xs text-green-800">
              <div className="bg-white p-2 rounded">
                <strong>统一表示：</strong> x和y都由参数t决定
              </div>
              <div className="bg-white p-2 rounded">
                <strong>描述运动：</strong> t可理解为时间，展示轨迹
              </div>
              <div className="bg-white p-2 rounded">
                <strong>表达能力：</strong> 可描述普通方程难以表达的曲线
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-orange-900 mb-2">应用</h4>
            <div className="text-xs text-orange-800 space-y-1">
              {curveType === 'circle' && '• 三角函数、单位圆、复数'}
              {curveType === 'ellipse' && '• 行星轨道、物理振动'}
              {curveType === 'lissajous' && '• 示波器图形、波的叠加'}
              {curveType === 'cycloid' && '• 最速降线问题、齿轮设计'}
            </div>
          </div>
        </div>
      </div>

      {/* 说明 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-900">
        <strong>💡 参数方程：</strong>
        参数方程用第三个变量（参数）来同时表示x和y，形式为x=f(t)，y=g(t)。
        这种表示法不仅便于描述曲线，还能直观展示点在曲线上的运动过程。
      </div>
    </div>
  );
};

export default ParametricCurveDemo;
