'use client';
import { useState } from 'react';

export default function ConicTransformPlay() {
  const [step, setStep] = useState<'original' | 'translate' | 'rotate' | 'standard'>('original');

  // Example: 2x² + 4xy + 2y² - 4x - 4y + 1 = 0
  // This is a degenerate parabola that can be transformed to standard form
  
  // For demo, use: x² + xy + y² - 2x - 2y + 1 = 0
  // Center: solve gradient = 0
  const centerX = 1, centerY = 1;
  
  // Rotation angle: tan(2θ) = B/(A-C) = 1/0 → θ = 45°
  const rotAngle = 45;

  const steps = [
    { 
      key: 'original', 
      name: '原始方程', 
      equation: 'x² + xy + y² - 2x - 2y + 1 = 0',
      desc: '一般形式，含线性项和交叉项'
    },
    { 
      key: 'translate', 
      name: '平移', 
      equation: "(x'-1)² + (x'-1)(y'-1) + (y'-1)² = 0",
      desc: '移到中心 (1,1)，消去线性项'
    },
    { 
      key: 'rotate', 
      name: '旋转 45°', 
      equation: "x''² + y''² = const",
      desc: '消去交叉项 xy'
    },
    { 
      key: 'standard', 
      name: '标准形式', 
      equation: '(x²/a²) + (y²/b²) = 1',
      desc: '最简形式，主轴对齐坐标轴'
    }
  ];

  const currentStep = steps.find(s => s.key === step)!;
  const stepIndex = steps.findIndex(s => s.key === step);

  const scale = 40;
  const cx = 150, cy = 150;

  const toScreen = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale
  });

  return (
    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">🎮 圆锥曲线化简步骤</h3>
        <p className="text-sm text-slate-500">平移 → 旋转 → 标准形式</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-3">变换步骤</div>
            <div className="flex gap-1">
              {steps.map((s, i) => (
                <button key={s.key} onClick={() => setStep(s.key as any)}
                  className={`flex-1 py-2 text-xs rounded-lg font-medium transition ${
                    step === s.key ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1 px-1">
              <span>原始</span>
              <span>平移</span>
              <span>旋转</span>
              <span>标准</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-rose-400 to-pink-400 rounded-lg p-4 text-white">
            <div className="text-sm opacity-90">步骤 {stepIndex + 1}: {currentStep.name}</div>
            <div className="font-mono text-sm mt-2 bg-white/20 rounded p-2">
              {currentStep.equation}
            </div>
            <div className="text-xs opacity-80 mt-2">{currentStep.desc}</div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换详解</div>
            <div className="space-y-2 text-xs">
              <div className={`p-2 rounded ${stepIndex >= 1 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                <span className={stepIndex >= 1 ? 'text-emerald-600' : 'text-slate-400'}>
                  {stepIndex >= 1 ? '✓' : '○'}
                </span>
                {' '}平移到中心 ({centerX}, {centerY})
              </div>
              <div className={`p-2 rounded ${stepIndex >= 2 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                <span className={stepIndex >= 2 ? 'text-emerald-600' : 'text-slate-400'}>
                  {stepIndex >= 2 ? '✓' : '○'}
                </span>
                {' '}旋转 {rotAngle}° 消去 xy 项
              </div>
              <div className={`p-2 rounded ${stepIndex >= 3 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                <span className={stepIndex >= 3 ? 'text-emerald-600' : 'text-slate-400'}>
                  {stepIndex >= 3 ? '✓' : '○'}
                </span>
                {' '}缩放得到标准形式
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2">变换矩阵</div>
            <div className="text-xs font-mono text-slate-600 bg-slate-50 rounded p-2">
              {step === 'original' && '无变换'}
              {step === 'translate' && "T: (x,y) → (x-1, y-1)"}
              {step === 'rotate' && "R: cos45° = sin45° = √2/2"}
              {step === 'standard' && "组合: R·T·(x,y)"}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <svg viewBox="0 0 300 300" className="w-full">
            <defs>
              <pattern id="gridCT" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#gridCT)" />

            {/* Original axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#94a3b8" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="280" stroke="#94a3b8" strokeWidth="1" />

            {/* Show transformation based on step */}
            {step === 'original' && (
              <>
                {/* Original ellipse at (1,1) tilted */}
                <ellipse cx={toScreen(1, 1).x} cy={toScreen(1, 1).y}
                  rx="50" ry="30" fill="#f43f5e20" stroke="#f43f5e" strokeWidth="2"
                  transform={`rotate(-45 ${toScreen(1, 1).x} ${toScreen(1, 1).y})`} />
                <circle cx={toScreen(1, 1).x} cy={toScreen(1, 1).y} r="4" fill="#f43f5e" />
                <text x={toScreen(1.3, 1.3).x} y={toScreen(1.3, 1.3).y} fontSize="10" fill="#f43f5e">中心</text>
              </>
            )}

            {step === 'translate' && (
              <>
                {/* Translated to origin, still tilted */}
                <ellipse cx={cx} cy={cy}
                  rx="50" ry="30" fill="#f43f5e20" stroke="#f43f5e" strokeWidth="2"
                  transform={`rotate(-45 ${cx} ${cy})`} />
                <circle cx={cx} cy={cy} r="4" fill="#f43f5e" />
                {/* Show translation arrow */}
                <line x1={toScreen(1, 1).x} y1={toScreen(1, 1).y}
                  x2={cx} y2={cy}
                  stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
              </>
            )}

            {step === 'rotate' && (
              <>
                {/* Rotated, axes aligned */}
                <ellipse cx={cx} cy={cy}
                  rx="50" ry="30" fill="#f43f5e20" stroke="#f43f5e" strokeWidth="2" />
                {/* Show rotated axes */}
                <line x1={cx - 80} y1={cy} x2={cx + 80} y2={cy}
                  stroke="#8b5cf6" strokeWidth="2" />
                <line x1={cx} y1={cy - 60} x2={cx} y2={cy + 60}
                  stroke="#8b5cf6" strokeWidth="2" />
                <text x={cx + 85} y={cy} fontSize="10" fill="#8b5cf6">a</text>
                <text x={cx + 5} y={cy - 65} fontSize="10" fill="#8b5cf6">b</text>
              </>
            )}

            {step === 'standard' && (
              <>
                {/* Standard form with labeled axes */}
                <ellipse cx={cx} cy={cy}
                  rx="60" ry="40" fill="#10b98120" stroke="#10b981" strokeWidth="3" />
                <line x1={cx - 60} y1={cy} x2={cx + 60} y2={cy}
                  stroke="#ef4444" strokeWidth="2" />
                <line x1={cx} y1={cy - 40} x2={cx} y2={cy + 40}
                  stroke="#3b82f6" strokeWidth="2" />
                <text x={cx + 65} y={cy + 5} fontSize="12" fill="#ef4444" fontWeight="600">a</text>
                <text x={cx + 5} y={cy - 45} fontSize="12" fill="#3b82f6" fontWeight="600">b</text>
                <circle cx={cx} cy={cy} r="4" fill="#374151" />
              </>
            )}

            <circle cx={cx} cy={cy} r="3" fill="#374151" />
          </svg>
          <div className="text-xs text-center text-slate-500 mt-2">
            {step === 'original' && '原始：中心偏移，轴倾斜'}
            {step === 'translate' && '平移：中心移到原点'}
            {step === 'rotate' && '旋转：主轴与坐标轴对齐'}
            {step === 'standard' && '标准：x²/a² + y²/b² = 1'}
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-3 text-sm text-slate-600">
        <strong>化简流程</strong>：一般方程 → 配方得中心 → 平移到原点 → 旋转消 xy → 标准形式。
      </div>
    </div>
  );
}
