'use client';
import { useState } from 'react';

// 鍔ㄧ墿绗煎瓙绀轰緥鏁版嵁 - 灞曠ず鏂瑰樊鍒嗚В
const animalData = {
  chickens: { 
    count: 6, 
    weights: [1.8, 2.0, 2.1, 1.9, 2.2, 2.0], 
    color: '#f59e0b' 
  },
  rabbits: { 
    count: 4, 
    weights: [3.8, 4.2, 4.0, 4.0], 
    color: '#8b5cf6' 
  }
};

export default function ConditionalVariancePlay() {
  const [showDecomposition, setShowDecomposition] = useState(false);

  // 璁＄畻缁熻閲?
  const chickenMean = animalData.chickens.weights.reduce((a, b) => a + b, 0) / animalData.chickens.count;
  const rabbitMean = animalData.rabbits.weights.reduce((a, b) => a + b, 0) / animalData.rabbits.count;
  
  const totalCount = animalData.chickens.count + animalData.rabbits.count;
  const chickenProp = animalData.chickens.count / totalCount;
  const rabbitProp = animalData.rabbits.count / totalCount;
  const totalMean = chickenMean * chickenProp + rabbitMean * rabbitProp;

  // 璁＄畻鏉′欢鏂瑰樊
  const chickenVar = animalData.chickens.weights.reduce((acc, w) => 
    acc + Math.pow(w - chickenMean, 2), 0) / animalData.chickens.count;
  const rabbitVar = animalData.rabbits.weights.reduce((acc, w) => 
    acc + Math.pow(w - rabbitMean, 2), 0) / animalData.rabbits.count;

  // E[var(Y|X)] - 鏉′欢鏂瑰樊鐨勬湡鏈涳紙瀛愰泦鍐呴儴宸紓锛?
  const expCondVar = chickenVar * chickenProp + rabbitVar * rabbitProp;

  // var[E(Y|X)] - 鏉′欢鏈熸湜鐨勬柟宸紙瀛愰泦涔嬮棿宸紓锛?
  const varCondExp = Math.pow(chickenMean - totalMean, 2) * chickenProp + 
                     Math.pow(rabbitMean - totalMean, 2) * rabbitProp;

  // 鎬讳綋鏂瑰樊锛堝叏鏂瑰樊瀹氱悊锛?
  const totalVar = expCondVar + varCondExp;

  // 楠岃瘉锛氱洿鎺ヨ绠楁€讳綋鏂瑰樊
  const allWeights = [...animalData.chickens.weights, ...animalData.rabbits.weights];
  const totalVarDirect = allWeights.reduce((acc, w) => 
    acc + Math.pow(w - totalMean, 2), 0) / totalCount;

  const width = 600, height = 300;
  const margin = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const maxWeight = 5;
  const scaleX = (w: number) => margin.left + (w / maxWeight) * chartW;
  const scaleY = (idx: number, total: number) => margin.top + (idx / total) * chartH;

  return (
    <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">馃搳 鏉′欢鏂瑰樊 (Conditional Variance)</h3>
        <p className="text-sm text-slate-500">鐞嗚В鏉′欢鏂瑰樊涓庡叏鏂瑰樊瀹氱悊</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 宸︿晶锛氱粺璁￠噺 */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">鏉′欢鏂瑰樊</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-amber-700">var(浣撻噸 | 楦?</span>
                <span className="font-bold text-amber-900">{chickenVar.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-700">var(浣撻噸 | 鍏?</span>
                <span className="font-bold text-purple-900">{rabbitVar.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowDecomposition(!showDecomposition)}
            className={`w-full px-4 py-2 rounded-lg text-sm transition ${
              showDecomposition ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {showDecomposition ? '闅愯棌鍒嗚В' : '鏄剧ず鏂瑰樊鍒嗚В'}
          </button>

          {/* 鍏ㄦ柟宸畾鐞嗗垎瑙?*/}
          <div className="bg-violet-100 rounded-lg p-4">
            <div className="text-sm font-medium text-violet-800 mb-2">鍏ㄦ柟宸畾鐞?/div>
            <div className="text-xs text-violet-700 font-mono mb-2">
              var(Y) = E[var(Y|X)] + var[E(Y|X)]
            </div>
            {showDecomposition && (
              <div className="space-y-3 text-xs">
                <div className="bg-white rounded p-2">
                  <div className="text-violet-600 font-medium mb-1">瀛愰泦鍐呴儴宸紓</div>
                  <div className="font-mono text-violet-700">
                    E[var(Y|X)] = {expCondVar.toFixed(4)}
                  </div>
                  <div className="text-xs text-violet-500 mt-1">
                    = {chickenVar.toFixed(4)} 脳 60% + {rabbitVar.toFixed(4)} 脳 40%
                  </div>
                </div>
                <div className="bg-white rounded p-2">
                  <div className="text-fuchsia-600 font-medium mb-1">瀛愰泦涔嬮棿宸紓</div>
                  <div className="font-mono text-fuchsia-700">
                    var[E(Y|X)] = {varCondExp.toFixed(4)}
                  </div>
                </div>
                <div className="bg-white rounded p-2 border-2 border-violet-300">
                  <div className="text-violet-800 font-bold mb-1">鎬绘柟宸?/div>
                  <div className="font-mono text-violet-900">
                    var(Y) = {totalVar.toFixed(4)}
                  </div>
                  <div className="text-xs text-violet-600 mt-1">
                    楠岃瘉 = {totalVarDirect.toFixed(4)} 鉁?
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-fuchsia-100 rounded-lg p-4">
            <div className="text-sm font-medium text-fuchsia-800 mb-2">鏍囧噯宸?/div>
            <div className="text-xs text-fuchsia-700 space-y-1">
              <div>蟽(浣撻噸 | 楦? = {Math.sqrt(chickenVar).toFixed(3)}</div>
              <div>蟽(浣撻噸 | 鍏? = {Math.sqrt(rabbitVar).toFixed(3)}</div>
              <div className="font-bold">蟽(鎬讳綋) = {Math.sqrt(totalVar).toFixed(3)}</div>
            </div>
          </div>
        </div>

        {/* 鍙充晶锛氬彲瑙嗗寲 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-700 mb-2 text-center">
              鏂瑰樊鍒嗚В鍙鍖?
            </div>
            
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
              {/* Grid */}
              <defs>
                <pattern id="grid-var" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={margin.left} y={margin.top} width={chartW} height={chartH} fill="url(#grid-var)" />

              {/* 楦＄殑鏁版嵁鐐瑰拰鏂瑰樊鑼冨洿 */}
              {animalData.chickens.weights.map((w, i) => (
                <g key={`chicken-${i}`}>
                  <circle
                    cx={scaleX(w)}
                    cy={scaleY(i, animalData.chickens.count)}
                    r={6}
                    fill={animalData.chickens.color}
                    opacity={0.7}
                  />
                  {/* 鍋忓樊绾?*/}
                  <line
                    x1={scaleX(chickenMean)}
                    y1={scaleY(i, animalData.chickens.count)}
                    x2={scaleX(w)}
                    y2={scaleY(i, animalData.chickens.count)}
                    stroke={animalData.chickens.color}
                    strokeWidth={1}
                    strokeDasharray="2,2"
                    opacity={0.5}
                  />
                </g>
              ))}

              {/* 鍏旂殑鏁版嵁鐐瑰拰鏂瑰樊鑼冨洿 */}
              {animalData.rabbits.weights.map((w, i) => (
                <g key={`rabbit-${i}`}>
                  <circle
                    cx={scaleX(w)}
                    cy={scaleY(i + 6, totalCount)}
                    r={6}
                    fill={animalData.rabbits.color}
                    opacity={0.7}
                  />
                  {/* 鍋忓樊绾?*/}
                  <line
                    x1={scaleX(rabbitMean)}
                    y1={scaleY(i + 6, totalCount)}
                    x2={scaleX(w)}
                    y2={scaleY(i + 6, totalCount)}
                    stroke={animalData.rabbits.color}
                    strokeWidth={1}
                    strokeDasharray="2,2"
                    opacity={0.5}
                  />
                </g>
              ))}

              {/* 鏉′欢鏈熸湜绾?- 楦?*/}
              <line
                x1={scaleX(chickenMean)}
                y1={margin.top}
                x2={scaleX(chickenMean)}
                y2={margin.top + chartH * 0.5}
                stroke={animalData.chickens.color}
                strokeWidth={3}
              />

              {/* 鏉′欢鏈熸湜绾?- 鍏?*/}
              <line
                x1={scaleX(rabbitMean)}
                y1={margin.top + chartH * 0.5}
                x2={scaleX(rabbitMean)}
                y2={margin.top + chartH}
                stroke={animalData.rabbits.color}
                strokeWidth={3}
              />

              {/* 鎬讳綋鏈熸湜绾?*/}
              <line
                x1={scaleX(totalMean)}
                y1={margin.top}
                x2={scaleX(totalMean)}
                y2={margin.top + chartH}
                stroke="#c026d3"
                strokeWidth={2}
                strokeDasharray="4,4"
              />

              {/* 鏉′欢鏈熸湜鍒版€讳綋鏈熸湜鐨勫亸宸紙瀛愰泦涔嬮棿宸紓锛?*/}
              {showDecomposition && (
                <>
                  <line
                    x1={scaleX(chickenMean)}
                    y1={margin.top + 10}
                    x2={scaleX(totalMean)}
                    y2={margin.top + 10}
                    stroke="#c026d3"
                    strokeWidth={4}
                    opacity={0.6}
                  />
                  <line
                    x1={scaleX(rabbitMean)}
                    y1={margin.top + chartH - 10}
                    x2={scaleX(totalMean)}
                    y2={margin.top + chartH - 10}
                    stroke="#c026d3"
                    strokeWidth={4}
                    opacity={0.6}
                  />
                </>
              )}

              {/* Axes */}
              <line x1={margin.left} y1={margin.top + chartH} x2={margin.left + chartW} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />
              <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + chartH} stroke="#64748b" strokeWidth={1.5} />

              {/* Axis labels */}
              {[0, 1, 2, 3, 4, 5].map(v => (
                <g key={v}>
                  <line x1={scaleX(v)} y1={margin.top + chartH} x2={scaleX(v)} y2={margin.top + chartH + 5} stroke="#64748b" />
                  <text x={scaleX(v)} y={margin.top + chartH + 18} textAnchor="middle" fontSize="10" fill="#64748b">{v}</text>
                </g>
              ))}

              <text x={margin.left + chartW / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#374151">浣撻噸 (kg)</text>
            </svg>
          </div>

          {/* 瑙ｉ噴 */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-violet-50 rounded-lg p-3">
              <div className="text-sm font-medium text-violet-700 mb-1">馃摝 瀛愰泦鍐呴儴宸紓</div>
              <div className="text-xs text-violet-600">
                E[var(Y|X)]<br/>
                楦″拰鍏斿悇鑷殑鏂瑰樊锛堣櫄绾匡級
              </div>
            </div>
            <div className="bg-fuchsia-50 rounded-lg p-3">
              <div className="text-sm font-medium text-fuchsia-700 mb-1">鈫旓笍 瀛愰泦涔嬮棿宸紓</div>
              <div className="text-xs text-fuchsia-600">
                var[E(Y|X)]<br/>
                鏉′欢鏈熸湜涓庢€讳綋鏈熸湜鐨勫亸宸?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>鍏ㄦ柟宸畾鐞?/strong>灏嗘€讳綋鏂瑰樊鍒嗚В涓轰袱閮ㄥ垎锛?
        <strong>鏉′欢鏂瑰樊鐨勬湡鏈?/strong>锛堝瓙闆嗗唴閮ㄥ樊寮傦級+ <strong>鏉′欢鏈熸湜鐨勬柟宸?/strong>锛堝瓙闆嗕箣闂村樊寮傦級銆?
        鏈緥锛歿expCondVar.toFixed(4)} + {varCondExp.toFixed(4)} = {totalVar.toFixed(4)}
      </div>
    </div>
  );
}
