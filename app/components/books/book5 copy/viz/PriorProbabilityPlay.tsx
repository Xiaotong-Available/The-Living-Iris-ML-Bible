'use client';
import { useState } from 'react';

export default function PriorProbabilityPlay() {
  const [count1, setCount1] = useState(50);
  const [count2, setCount2] = useState(50);
  const [count3, setCount3] = useState(50);
  const [showFormula, setShowFormula] = useState(true);

  const totalCount = count1 + count2 + count3;
  const prior1 = count1 / totalCount;
  const prior2 = count2 / totalCount;
  const prior3 = count3 / totalCount;

  const maxCount = Math.max(count1, count2, count3, 60);

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃搳 鍏堥獙姒傜巼锛氶涪灏捐姳鍒嗙被鍗犳瘮
        </h3>
        <p className="text-sm text-slate-500">Prior Probability: Class Proportions</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-3 text-sm">鏍锋湰鏁伴噺璋冩暣</h4>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs text-red-600 block mb-1 font-bold">
              C鈧?(Setosa): {count1} 涓牱鏈?
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={count1}
              onChange={(e) => setCount1(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-xs text-green-600 block mb-1 font-bold">
              C鈧?(Versicolor): {count2} 涓牱鏈?
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={count2}
              onChange={(e) => setCount2(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-xs text-purple-600 block mb-1 font-bold">
              C鈧?(Virginica): {count3} 涓牱鏈?
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={count3}
              onChange={(e) => setCount3(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="bg-slate-100 rounded p-3 text-center">
            <div className="text-sm font-bold text-slate-700">
              鎬绘牱鏈暟: {totalCount}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCount1(50);
                setCount2(50);
                setCount3(50);
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-bold transition"
            >
              閲嶇疆涓洪涪灏捐姳鏁版嵁 (50/50/50)
            </button>
            <label className="flex items-center gap-2 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={showFormula}
                onChange={(e) => setShowFormula(e.target.checked)}
                className="w-4 h-4"
              />
              <span>鏄剧ず鍏紡</span>
            </label>
          </div>
        </div>
      </div>

      {/* Formula */}
      {showFormula && (
        <div className="mb-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4 border-2 border-green-300">
          <h4 className="font-bold text-green-800 mb-3 text-sm">馃搻 鍏紡2锛氬厛楠屾鐜囪绠?/h4>
          <div className="bg-white rounded-lg p-4">
            <div className="font-mono text-center text-sm mb-3">
              p<sub>Y</sub>(C<sub>k</sub>) = count(C<sub>k</sub>) / count(total)
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs text-center">
              <div className="bg-red-50 rounded p-2">
                <div className="font-bold text-red-700">C鈧?/div>
                <div className="font-mono">{count1} / {totalCount}</div>
                <div className="font-bold text-red-700">= {prior1.toFixed(4)}</div>
              </div>
              <div className="bg-green-50 rounded p-2">
                <div className="font-bold text-green-700">C鈧?/div>
                <div className="font-mono">{count2} / {totalCount}</div>
                <div className="font-bold text-green-700">= {prior2.toFixed(4)}</div>
              </div>
              <div className="bg-purple-50 rounded p-2">
                <div className="font-bold text-purple-700">C鈧?/div>
                <div className="font-mono">{count3} / {totalCount}</div>
                <div className="font-bold text-purple-700">= {prior3.toFixed(4)}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Visualization */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Frequency Count Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            棰戞暟 (Count)
          </h4>
          
          <svg width="100%" height="300" viewBox="0 0 350 300" preserveAspectRatio="xMidYMid meet">
            {/* Background */}
            <rect width="350" height="300" fill="#fafafa" />
            
            {/* Grid lines */}
            {[0, 1, 2, 3, 4, 5].map(i => (
              <line key={`grid-${i}`} x1="50" y1={250 - i * 40} x2="330" y2={250 - i * 40} stroke="#e5e7eb" strokeWidth="0.5" />
            ))}
            
            {/* Axes */}
            <line x1="50" y1="250" x2="330" y2="250" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="30" x2="50" y2="250" stroke="#475569" strokeWidth="2" />
            
            {/* Bars */}
            {/* C1 */}
            <rect
              x="80"
              y={250 - (count1 / maxCount) * 200}
              width="50"
              height={(count1 / maxCount) * 200}
              fill="#ef4444"
              opacity="0.8"
            />
            <text x="105" y={240 - (count1 / maxCount) * 200} fontSize="14" fill="#ef4444" textAnchor="middle" fontWeight="bold">
              {count1}
            </text>
            
            {/* C2 */}
            <rect
              x="150"
              y={250 - (count2 / maxCount) * 200}
              width="50"
              height={(count2 / maxCount) * 200}
              fill="#10b981"
              opacity="0.8"
            />
            <text x="175" y={240 - (count2 / maxCount) * 200} fontSize="14" fill="#10b981" textAnchor="middle" fontWeight="bold">
              {count2}
            </text>
            
            {/* C3 */}
            <rect
              x="220"
              y={250 - (count3 / maxCount) * 200}
              width="50"
              height={(count3 / maxCount) * 200}
              fill="#8b5cf6"
              opacity="0.8"
            />
            <text x="245" y={240 - (count3 / maxCount) * 200} fontSize="14" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
              {count3}
            </text>
            
            {/* X-axis labels */}
            <text x="105" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            <text x="175" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            <text x="245" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            
            {/* Y-axis label */}
            <text x="15" y="150" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 15 150)">
              Count
            </text>
            
            {/* Y-axis ticks */}
            {[0, 20, 40, 60, 80, 100].map((val, idx) => {
              if (val <= maxCount) {
                const y = 250 - (val / maxCount) * 200;
                return (
                  <g key={`y-${val}`}>
                    <line x1="45" y1={y} x2="50" y2={y} stroke="#475569" strokeWidth="1" />
                    <text x="40" y={y + 4} fontSize="10" fill="#64748b" textAnchor="end">{val}</text>
                  </g>
                );
              }
              return null;
            })}
          </svg>
        </div>

        {/* Prior Probability Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-4 text-center">
            鍏堥獙姒傜巼 p<sub>Y</sub>(C<sub>k</sub>)
          </h4>
          
          <svg width="100%" height="300" viewBox="0 0 350 300" preserveAspectRatio="xMidYMid meet">
            {/* Background */}
            <rect width="350" height="300" fill="#fafafa" />
            
            {/* Grid lines */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val, i) => (
              <line key={`grid-${i}`} x1="50" y1={250 - val * 200} x2="330" y2={250 - val * 200} stroke="#e5e7eb" strokeWidth="0.5" />
            ))}
            
            {/* Axes */}
            <line x1="50" y1="250" x2="330" y2="250" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="30" x2="50" y2="250" stroke="#475569" strokeWidth="2" />
            
            {/* Bars */}
            {/* C1 */}
            <rect
              x="80"
              y={250 - prior1 * 200}
              width="50"
              height={prior1 * 200}
              fill="#ef4444"
              opacity="0.8"
            />
            <text x="105" y={240 - prior1 * 200} fontSize="12" fill="#ef4444" textAnchor="middle" fontWeight="bold">
              {prior1.toFixed(3)}
            </text>
            
            {/* C2 */}
            <rect
              x="150"
              y={250 - prior2 * 200}
              width="50"
              height={prior2 * 200}
              fill="#10b981"
              opacity="0.8"
            />
            <text x="175" y={240 - prior2 * 200} fontSize="12" fill="#10b981" textAnchor="middle" fontWeight="bold">
              {prior2.toFixed(3)}
            </text>
            
            {/* C3 */}
            <rect
              x="220"
              y={250 - prior3 * 200}
              width="50"
              height={prior3 * 200}
              fill="#8b5cf6"
              opacity="0.8"
            />
            <text x="245" y={240 - prior3 * 200} fontSize="12" fill="#8b5cf6" textAnchor="middle" fontWeight="bold">
              {prior3.toFixed(3)}
            </text>
            
            {/* X-axis labels */}
            <text x="105" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            <text x="175" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            <text x="245" y="270" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">C鈧?/text>
            
            {/* Y-axis label */}
            <text x="15" y="150" fontSize="12" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 15 150)">
              Probability
            </text>
            
            {/* Y-axis ticks */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((val) => {
              const y = 250 - val * 200;
              return (
                <g key={`y-${val}`}>
                  <line x1="45" y1={y} x2="50" y2={y} stroke="#475569" strokeWidth="1" />
                  <text x="40" y={y + 4} fontSize="10" fill="#64748b" textAnchor="end">{val.toFixed(1)}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Iris Data Highlight */}
      {count1 === 50 && count2 === 50 && count3 === 50 && (
        <div className="mt-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4 border-2 border-blue-300">
          <div className="flex items-start gap-3">
            <span className="text-2xl">鉁?/span>
            <div>
              <h4 className="font-bold text-blue-800 mb-2">楦㈠熬鑺辨暟鎹泦鐨勫厛楠屾鐜?/h4>
              <div className="text-blue-900/80 text-sm">
                <div className="bg-white rounded p-3 mb-2">
                  <strong>鍏紡3</strong>锛歱<sub>Y</sub>(C<sub>k</sub>) = 50/150 = 1/3, k = 1,2,3
                </div>
                <div className="text-xs">
                  瀵逛簬楦㈠熬鑺辨暟鎹紝姣忎竴绫绘爣绛剧殑鏍锋湰鏁版嵁閮芥槸<strong>50</strong>锛?br/>
                  鍥犳涓夌被鏍囩鐨勫厛楠屾鐜囬兘鏄?strong>1/3 鈮?0.333</strong>銆?
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sum Check */}
      <div className="mt-6 bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
        <div className="flex items-start gap-3">
          <span className="text-2xl">鈿栵笍</span>
          <div>
            <h4 className="font-bold text-amber-800 mb-2">姒傜巼鍜屼负1</h4>
            <div className="bg-white rounded p-3">
              <div className="font-mono text-center text-sm mb-2">
                危 p<sub>Y</sub>(C<sub>k</sub>) = {prior1.toFixed(4)} + {prior2.toFixed(4)} + {prior3.toFixed(4)} = {(prior1 + prior2 + prior3).toFixed(4)}
              </div>
              <div className="text-xs text-center text-amber-700">
                {Math.abs((prior1 + prior2 + prior3) - 1.0) < 0.0001 ? (
                  <span className="text-green-600 font-bold">鉁?姒傜巼鍜岀瓑浜?锛堝綊涓€鍖栵級</span>
                ) : (
                  <span>鎵€鏈夌被鍒殑鍏堥獙姒傜巼涔嬪拰蹇呴』涓?</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
          <div className="font-bold text-green-800 mb-2 text-sm">鍏堥獙姒傜巼瀹氫箟</div>
          <div className="text-xs text-green-700 space-y-1">
            鈥?<strong>鎻忚堪</strong>锛氭牱鏈泦鍚堜腑C<sub>k</sub>绫绘牱鏈崰姣?br/>
            鈥?<strong>绫诲瀷</strong>锛氭鐜囪川閲忓嚱鏁?PMF锛圷鏄鏁ｉ殢鏈哄彉閲忥級<br/>
            鈥?<strong>璁＄畻</strong>锛歝ount(C<sub>k</sub>) / count(total)<br/>
            鈥?<strong>褰掍竴鍖?/strong>锛毼?p<sub>Y</sub>(C<sub>k</sub>) = 1
          </div>
        </div>

        <div className="bg-emerald-50 rounded-lg p-4 border-2 border-emerald-200">
          <div className="font-bold text-emerald-800 mb-2 text-sm">楦㈠熬鑺辨暟鎹?/div>
          <div className="text-xs text-emerald-700 space-y-1">
            鈥?<strong>鎬绘牱鏈?/strong>锛?50涓?br/>
            鈥?<strong>姣忕被鏍锋湰</strong>锛?0涓紙鍧囪　鏁版嵁闆嗭級<br/>
            鈥?<strong>鍏堥獙姒傜巼</strong>锛氶兘鏄?/3 = 0.333<br/>
            鈥?<strong>鐗圭偣</strong>锛氫笁绫绘牱鏈暟閲忕浉绛夛紝鏃犲亸
          </div>
        </div>
      </div>
    </div>
  );
}
