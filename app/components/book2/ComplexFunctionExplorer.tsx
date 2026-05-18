'use client';

import React, { useState, useMemo } from 'react';

type FunctionType = 'rotation' | 'polynomial' | 'reciprocal' | 'sqrt' | 'sin' | 'power' | 'exp' | 'log';

export default function ComplexFunctionExplorer() {
  const [functionType, setFunctionType] = useState<FunctionType>('rotation');
  const [parameter, setParameter] = useState(2);

  const { inputGrid, outputGrid, functionName, formula } = useMemo(() => {
    const resolution = 80;
    const range = 2;
    const input: { x: number; y: number; arg: number }[] = [];
    const output: { x: number; y: number; arg: number; mod: number }[] = [];

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const re = -range + (2 * range * i) / (resolution - 1);
        const im = -range + (2 * range * j) / (resolution - 1);
        
        if (Math.abs(re) < 0.01 && Math.abs(im) < 0.01) continue; // 避免原点

        const z = { re, im };
        let w = { re: 0, im: 0 };

        switch (functionType) {
          case 'rotation': {
            const angle = Math.PI / 6;
            w.re = z.re * Math.cos(angle) - z.im * Math.sin(angle);
            w.im = z.re * Math.sin(angle) + z.im * Math.cos(angle);
            break;
          }
          case 'polynomial': {
            const n = parameter;
            const r = Math.sqrt(z.re * z.re + z.im * z.im);
            const theta = Math.atan2(z.im, z.re);
            const rn = Math.pow(r, n);
            w.re = rn * Math.cos(n * theta);
            w.im = rn * Math.sin(n * theta);
            break;
          }
          case 'reciprocal': {
            const denom = z.re * z.re + z.im * z.im;
            w.re = z.re / denom;
            w.im = -z.im / denom;
            break;
          }
          case 'sqrt': {
            const r = Math.sqrt(Math.sqrt(z.re * z.re + z.im * z.im));
            const theta = Math.atan2(z.im, z.re) / 2;
            w.re = r * Math.cos(theta);
            w.im = r * Math.sin(theta);
            break;
          }
          case 'sin': {
            w.re = Math.sin(z.re) * Math.cosh(z.im);
            w.im = Math.cos(z.re) * Math.sinh(z.im);
            break;
          }
          case 'power': {
            const r = Math.sqrt(z.re * z.re + z.im * z.im);
            const theta = Math.atan2(z.im, z.re);
            const logr = Math.log(r);
            const rz = Math.exp(z.re * logr - z.im * theta);
            const thetaz = z.im * logr + z.re * theta;
            w.re = rz * Math.cos(thetaz);
            w.im = rz * Math.sin(thetaz);
            break;
          }
          case 'exp': {
            const er = Math.exp(z.re);
            w.re = er * Math.cos(z.im);
            w.im = er * Math.sin(z.im);
            break;
          }
          case 'log': {
            const r = Math.sqrt(z.re * z.re + z.im * z.im);
            const theta = Math.atan2(z.im, z.re);
            w.re = Math.log(r);
            w.im = theta;
            break;
          }
        }

        const inputArg = Math.atan2(z.im, z.re);
        input.push({ x: z.re, y: z.im, arg: inputArg });

        const outputArg = Math.atan2(w.im, w.re);
        const outputMod = Math.sqrt(w.re * w.re + w.im * w.im);
        
        if (isFinite(w.re) && isFinite(w.im) && outputMod < 10) {
          output.push({ x: w.re, y: w.im, arg: outputArg, mod: outputMod });
        }
      }
    }

    let fname = '';
    let fformula = '';
    switch (functionType) {
      case 'rotation':
        fname = '旋转变换';
        fformula = 'w = z · e^(iπ/6)';
        break;
      case 'polynomial':
        fname = `多项式 z^${parameter}`;
        fformula = `w = z^${parameter}`;
        break;
      case 'reciprocal':
        fname = '倒数';
        fformula = 'w = 1/z';
        break;
      case 'sqrt':
        fname = '平方根';
        fformula = 'w = √z';
        break;
      case 'sin':
        fname = '正弦函数';
        fformula = 'w = sin(z)';
        break;
      case 'power':
        fname = '自乘幂';
        fformula = 'w = z^z';
        break;
      case 'exp':
        fname = '指数函数';
        fformula = 'w = e^z';
        break;
      case 'log':
        fname = '对数函数';
        fformula = 'w = log(z)';
        break;
    }

    return { inputGrid: input, outputGrid: output, functionName: fname, formula: fformula };
  }, [functionType, parameter]);

  const getArgColor = (arg: number) => {
    const hue = ((arg / Math.PI) * 180 + 180) % 360;
    return `hsl(${hue}, 70%, 50%)`;
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 mb-4">🌀 复数函数变换</h3>
        <p className="text-slate-600 text-sm">
          复变函数w = f(z)将输入复平面上的点映射到输出复平面。
          通过域着色法观察函数如何变换复平面的结构。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">函数类型</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setFunctionType('rotation')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'rotation' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                旋转
              </button>
              <button onClick={() => setFunctionType('polynomial')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'polynomial' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-700'}`}>
                多项式
              </button>
              <button onClick={() => setFunctionType('reciprocal')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'reciprocal' ? 'bg-cyan-500 text-white' : 'bg-cyan-100 text-cyan-700'}`}>
                倒数
              </button>
              <button onClick={() => setFunctionType('sqrt')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'sqrt' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700'}`}>
                平方根
              </button>
              <button onClick={() => setFunctionType('sin')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'sin' ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                正弦
              </button>
              <button onClick={() => setFunctionType('power')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'power' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-700'}`}>
                自乘幂
              </button>
              <button onClick={() => setFunctionType('exp')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'exp' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700'}`}>
                指数
              </button>
              <button onClick={() => setFunctionType('log')} className={`px-2 py-1.5 rounded text-xs font-medium ${functionType === 'log' ? 'bg-indigo-500 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                对数
              </button>
            </div>
          </div>

          {functionType === 'polynomial' && (
            <div>
              <label className="text-sm font-medium text-slate-700">
                幂次 n: {parameter}
              </label>
              <input
                type="range"
                min="2"
                max="6"
                step="1"
                value={parameter}
                onChange={(e) => setParameter(Number(e.target.value))}
                className="w-full"
              />
            </div>
          )}
        </div>

        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
          <h4 className="text-sm font-semibold text-purple-900 mb-2">{functionName}</h4>
          <div className="text-xs font-mono text-purple-800 mb-3">{formula}</div>
          <div className="text-xs text-purple-700 space-y-1">
            {functionType === 'rotation' && <p>将所有点绕原点旋转π/6（30°）角度</p>}
            {functionType === 'polynomial' && <p>z^n将平面"绕原点n次"，辐角乘以n</p>}
            {functionType === 'reciprocal' && <p>反演变换，将内部映射到外部</p>}
            {functionType === 'sqrt' && <p>平方根是多值函数，主值分支</p>}
            {functionType === 'sin' && <p>复正弦函数，周期为2π</p>}
            {functionType === 'power' && <p>z^z是复数的自乘幂，产生复杂图案</p>}
            {functionType === 'exp' && <p>e^z将水平线映射为射线</p>}
            {functionType === 'log' && <p>对数是指数的逆函数</p>}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2 text-center">输入平面 z = x + yi</h4>
          <svg width="100%" height="300" viewBox="-220 -220 440 440" className="border border-slate-300 rounded-lg bg-white">
            <line x1="-200" y1="0" x2="200" y2="0" stroke="#333" strokeWidth="1.5" />
            <line x1="0" y1="-200" x2="0" y2="200" stroke="#333" strokeWidth="1.5" />
            
            {inputGrid.map((p, idx) => {
              const scale = 50;
              const size = 5;
              return (
                <rect
                  key={`input-${idx}`}
                  x={p.x * scale - size / 2}
                  y={-p.y * scale - size / 2}
                  width={size}
                  height={size}
                  fill={getArgColor(p.arg)}
                  opacity="0.8"
                />
              );
            })}

            {Array.from({ length: 9 }, (_, i) => {
              const val = -2 + i * 0.5;
              return (
                <React.Fragment key={`grid-${i}`}>
                  <line x1={val * 50} y1="-200" x2={val * 50} y2="200" stroke="#000" strokeWidth="0.3" opacity="0.3" />
                  <line x1="-200" y1={-val * 50} x2="200" y2={-val * 50} stroke="#000" strokeWidth="0.3" opacity="0.3" />
                </React.Fragment>
              );
            })}
          </svg>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2 text-center">输出平面 w = f(z)</h4>
          <svg width="100%" height="300" viewBox="-220 -220 440 440" className="border border-slate-300 rounded-lg bg-white">
            <line x1="-200" y1="0" x2="200" y2="0" stroke="#333" strokeWidth="1.5" />
            <line x1="0" y1="-200" x2="0" y2="200" stroke="#333" strokeWidth="1.5" />
            
            {outputGrid.map((p, idx) => {
              const scale = 50;
              const size = 5;
              const x = p.x * scale;
              const y = -p.y * scale;
              
              if (Math.abs(x) > 200 || Math.abs(y) > 200) return null;
              
              return (
                <rect
                  key={`output-${idx}`}
                  x={x - size / 2}
                  y={y - size / 2}
                  width={size}
                  height={size}
                  fill={getArgColor(p.arg)}
                  opacity="0.8"
                />
              );
            })}

            {Array.from({ length: 9 }, (_, i) => {
              const val = -2 + i * 0.5;
              return (
                <React.Fragment key={`grid-out-${i}`}>
                  <line x1={val * 50} y1="-200" x2={val * 50} y2="200" stroke="#000" strokeWidth="0.3" opacity="0.2" />
                  <line x1="-200" y1={-val * 50} x2="200" y2={-val * 50} stroke="#000" strokeWidth="0.3" opacity="0.2" />
                </React.Fragment>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">🔄 保角映射</h4>
          <p className="text-sm text-blue-800">
            解析函数（除奇点外）是保角的，即保持角度不变。
            两条曲线的交角在变换后保持不变。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg">
          <h4 className="font-semibold text-cyan-900 mb-2">🎨 域着色</h4>
          <p className="text-sm text-cyan-800">
            颜色编码辐角，观察网格如何变形。
            相同颜色的点在变换前有相同的辐角。
          </p>
        </div>
        <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 rounded-lg">
          <h4 className="font-semibold text-teal-900 mb-2">🌐 奇点</h4>
          <p className="text-sm text-teal-800">
            奇点处函数不解析（如1/z在z=0）。
            奇点附近颜色快速变化，出现螺旋图案。
          </p>
        </div>
      </div>
    </div>
  );
}
