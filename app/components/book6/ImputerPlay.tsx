'use client';
import React, { useMemo, useState } from 'react';

function isNa(v: any) { return v === null || Number.isNaN(v); }

export default function ImputerPlay() {
  const [strategy, setStrategy] = useState<'mean' | 'median' | 'constant' | 'drop'>('mean');
  const [fillValue, setFillValue] = useState<number>(0);
  const [missingRate, setMissingRate] = useState(0.4);
  const [seed, setSeed] = useState(42);

  // 生成带缺失值的鸢尾花数据
  const originalData = useMemo(() => {
    const base = [
      [5.1, 3.5, 1.4, 0.2],
      [4.9, 3.0, 1.4, 0.2],
      [4.7, 3.2, 1.3, 0.2],
      [7.0, 3.2, 4.7, 1.4],
      [6.4, 3.2, 4.5, 1.5],
      [6.3, 3.3, 6.0, 2.5],
      [5.8, 2.7, 5.1, 1.9],
      [6.5, 3.0, 5.2, 2.0],
    ];
    let rng = seed;
    return base.map((row, i) => ({
      Index: i,
      SepalLength: ((rng = (rng * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) < missingRate ? null : row[0],
      SepalWidth: ((rng = (rng * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) < missingRate ? null : row[1],
      PetalLength: ((rng = (rng * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) < missingRate ? null : row[2],
      PetalWidth: ((rng = (rng * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) < missingRate ? null : row[3],
    }));
  }, [missingRate, seed]);

  const { result, stats } = useMemo(() => {
    const cols = ['SepalLength', 'SepalWidth', 'PetalLength', 'PetalWidth'] as const;
    const colStats: any = {};

    // 计算统计量
    for (const c of cols) {
      const vals = originalData.map(r => (r as any)[c]).filter(v => !isNa(v)).map(Number);
      const mean = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
      vals.sort((a, b) => a - b);
      const mid = Math.floor(vals.length / 2);
      const median = vals.length ? (vals.length % 2 ? vals[mid] : (vals[mid - 1] + vals[mid]) / 2) : 0;
      colStats[c] = { mean, median, constant: fillValue, vals: vals.length };
    }

    if (strategy === 'drop') {
      const filtered = originalData.filter(r => ![r.SepalLength, r.SepalWidth, r.PetalLength, r.PetalWidth].some(isNa));
      return { result: filtered, stats: colStats };
    }

    const imputed = originalData.map(r => {
      const out: any = { ...r };
      for (const c of cols) {
        if (isNa(out[c])) {
          out[c] = colStats[c][strategy];
        }
      }
      return out;
    });

    return { result: imputed, stats: colStats };
  }, [originalData, strategy, fillValue]);

  const missingCount = useMemo(() => {
    return originalData.reduce((sum, row) => 
      sum + [row.SepalLength, row.SepalWidth, row.PetalLength, row.PetalWidth].filter(isNa).length, 0);
  }, [originalData]);

  const renderTable = (data: any[], title: string, highlight: boolean = false) => (
    <div className={`rounded-xl p-4 border-2 ${
      highlight ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300' : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="text-sm font-semibold text-slate-700 mb-3">{title}</div>
      <div className="overflow-auto" style={{ maxHeight: '300px' }}>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-slate-100">
              <th className="p-2 text-left">#</th>
              <th className="p-2 text-left">花萼长</th>
              <th className="p-2 text-left">花萼宽</th>
              <th className="p-2 text-left">花瓣长</th>
              <th className="p-2 text-left">花瓣宽</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b border-slate-200">
                <td className="p-2 font-mono">{row.Index}</td>
                <td className={`p-2 font-mono ${
                  isNa(originalData[row.Index]?.SepalLength) && !isNa(row.SepalLength) 
                    ? 'bg-yellow-100 font-bold text-green-700' 
                    : isNa(row.SepalLength) ? 'text-red-500' : ''
                }`}>
                  {isNa(row.SepalLength) ? 'NaN' : row.SepalLength.toFixed(2)}
                </td>
                <td className={`p-2 font-mono ${
                  isNa(originalData[row.Index]?.SepalWidth) && !isNa(row.SepalWidth) 
                    ? 'bg-yellow-100 font-bold text-green-700' 
                    : isNa(row.SepalWidth) ? 'text-red-500' : ''
                }`}>
                  {isNa(row.SepalWidth) ? 'NaN' : row.SepalWidth.toFixed(2)}
                </td>
                <td className={`p-2 font-mono ${
                  isNa(originalData[row.Index]?.PetalLength) && !isNa(row.PetalLength) 
                    ? 'bg-yellow-100 font-bold text-green-700' 
                    : isNa(row.PetalLength) ? 'text-red-500' : ''
                }`}>
                  {isNa(row.PetalLength) ? 'NaN' : row.PetalLength.toFixed(2)}
                </td>
                <td className={`p-2 font-mono ${
                  isNa(originalData[row.Index]?.PetalWidth) && !isNa(row.PetalWidth) 
                    ? 'bg-yellow-100 font-bold text-green-700' 
                    : isNa(row.PetalWidth) ? 'text-red-500' : ''
                }`}>
                  {isNa(row.PetalWidth) ? 'NaN' : row.PetalWidth.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">🧪</span>
        <div>
          <h3 className="text-xl font-bold text-blue-800">插补策略实验室</h3>
          <p className="text-sm text-blue-600">交互式探索不同插补方法的效果</p>
        </div>
      </div>

      {/* 控制面板 */}
      <div className="bg-white rounded-xl p-4 mb-4">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              缺失率：{(missingRate * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.05}
              value={missingRate}
              onChange={(e) => setMissingRate(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              随机种子
            </label>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700 mb-2 block">插补策略</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { value: 'mean', label: '均值填补', icon: '📊', desc: '用列均值填充' },
              { value: 'median', label: '中位数填补', icon: '📈', desc: '用列中位数填充' },
              { value: 'constant', label: '常数填补', icon: '🔢', desc: '用固定值填充' },
              { value: 'drop', label: '删除行', icon: '🗑️', desc: '删除含NaN的行' },
            ].map(({ value, label, icon, desc }) => (
              <button
                key={value}
                onClick={() => setStrategy(value as any)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  strategy === value
                    ? 'bg-blue-100 border-blue-500'
                    : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span>{icon}</span>
                  <span className="text-sm font-semibold">{label}</span>
                </div>
                <div className="text-xs text-slate-500">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        {strategy === 'constant' && (
          <div className="mt-4">
            <label className="text-sm font-semibold text-slate-700 mb-2 block">
              填充值：{fillValue}
            </label>
            <input
              type="number"
              value={fillValue}
              onChange={(e) => setFillValue(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              step={0.1}
            />
          </div>
        )}
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white rounded-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 mb-1">原始样本数</div>
          <div className="text-2xl font-bold text-slate-800">{originalData.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-red-200">
          <div className="text-xs text-red-600 mb-1">缺失值总数</div>
          <div className="text-2xl font-bold text-red-800">{missingCount}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-green-200">
          <div className="text-xs text-green-600 mb-1">插补后样本数</div>
          <div className="text-2xl font-bold text-green-800">{result.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-blue-200">
          <div className="text-xs text-blue-600 mb-1">当前策略</div>
          <div className="text-lg font-bold text-blue-800">
            {strategy === 'mean' && '均值'}
            {strategy === 'median' && '中位数'}
            {strategy === 'constant' && '常数'}
            {strategy === 'drop' && '删除'}
          </div>
        </div>
      </div>

      {/* 数据对比 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {renderTable(originalData, '原始数据（含缺失值）')}
        {renderTable(result, '插补后数据', true)}
      </div>

      {/* 插补统计信息 */}
      {strategy !== 'drop' && (
        <div className="bg-white rounded-xl p-4 mb-4">
          <div className="text-sm font-semibold text-slate-700 mb-3">各特征插补值</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { key: 'SepalLength', name: '花萼长度' },
              { key: 'SepalWidth', name: '花萼宽度' },
              { key: 'PetalLength', name: '花瓣长度' },
              { key: 'PetalWidth', name: '花瓣宽度' },
            ].map(({ key, name }) => (
              <div key={key} className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-600 mb-2">{name}</div>
                <div className="text-lg font-bold text-blue-800">
                  {stats[key][strategy].toFixed(3)}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  基于 {stats[key].vals} 个有效值
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 探索建议 */}
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="text-sm font-bold text-blue-800 mb-2">🧪 探索建议</div>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• 切换不同插补策略，观察黄色高亮的填充值变化</li>
          <li>• 调整缺失率，观察不同策略在高/低缺失率下的表现</li>
          <li>• 对比均值和中位数策略的差异（中位数对异常值更稳健）</li>
          <li>• 思考：删除行策略在什么情况下会导致信息损失？</li>
        </ul>
      </div>
    </div>
  );
}


