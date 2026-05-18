'use client';
import { useState, useMemo } from 'react';

export default function AcceptanceRatioVisualizer() {
  const [currentTheta, setCurrentTheta] = useState<number>(0);
  const [proposalTheta, setProposalTheta] = useState<number>(1.5);
  const [showFormula, setShowFormula] = useState<boolean>(false);

  // 鐩爣鍒嗗竷锛氭爣鍑嗘鎬?N(0,1)
  const targetPDF = (theta: number) => {
    return Math.exp(-theta * theta / 2) / Math.sqrt(2 * Math.PI);
  };

  // 璁＄畻褰撳墠鍊煎拰鎻愯鍊肩殑PDF
  const piCurrent = targetPDF(currentTheta);
  const piProposal = targetPDF(proposalTheta);
  
  // 璁＄畻鎺ュ彈姒傜巼
  const ratio = piProposal / piCurrent;
  const alpha = Math.min(1, ratio);

  // 鐢熸垚PDF鏇茬嚎鏁版嵁
  const pdfCurveData = useMemo(() => {
    const points: { theta: number; pdf: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const theta = -4 + (i / 100) * 8;
      points.push({ theta, pdf: targetPDF(theta) });
    }
    return points;
  }, []);

  // 鍒ゆ柇鏄ソ鐐硅繕鏄潖鐐?
  const isBetterPoint = ratio >= 1;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="text-3xl">馃搻</span>
            鎺ュ彈姒傜巼鍙鍖栧櫒 Acceptance Ratio Visualizer
          </h3>
          <p className="text-slate-600 mt-2">鐞嗚ВMH绠楁硶鐨勬牳蹇冿細鎺ュ彈姒傜巼伪鐨勫嚑浣曟剰涔?/p>
        </div>
        <button
          onClick={() => setShowFormula(!showFormula)}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors text-sm"
        >
          {showFormula ? '闅愯棌' : '鏄剧ず'}鍏紡鎺ㄥ
        </button>
      </div>

      {/* 浜や簰鎺у埗 */}
      <div className="bg-white rounded-xl p-5 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-4">鎷栧姩婊戝潡鎺㈢储涓嶅悓浣嶇疆鐨勬帴鍙楁鐜?/h4>
        
        <div className="space-y-6">
          {/* 褰撳墠浣嶇疆 */}
          <div>
            <label className="block text-sm font-medium text-blue-700 mb-2">
              褰撳墠浣嶇疆 胃鈧?= {currentTheta.toFixed(2)}
            </label>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.1"
              value={currentTheta}
              onChange={(e) => setCurrentTheta(Number(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-3</span>
              <span>0</span>
              <span>3</span>
            </div>
          </div>

          {/* 鎻愯浣嶇疆 */}
          <div>
            <label className="block text-sm font-medium text-green-700 mb-2">
              鎻愯浣嶇疆 胃' = {proposalTheta.toFixed(2)}
            </label>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.1"
              value={proposalTheta}
              onChange={(e) => setProposalTheta(Number(e.target.value))}
              className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>-3</span>
              <span>0</span>
              <span>3</span>
            </div>
          </div>
        </div>
      </div>

      {/* 鍙鍖栦富鍥?*/}
      <div className="bg-white rounded-xl p-5 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-3">鐩爣鍒嗗竷 蟺(胃) = N(0, 1)</h4>
        
        <svg viewBox="0 0 600 350" className="w-full h-auto border border-slate-200 rounded">
          {/* 鍧愭爣杞?*/}
          <line x1="50" y1="300" x2="570" y2="300" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="50" y1="300" x2="50" y2="30" stroke="#cbd5e1" strokeWidth="2" />
          
          {/* 鏍囩 */}
          <text x="310" y="335" fill="#475569" fontSize="14" textAnchor="middle">胃</text>
          <text x="20" y="165" fill="#475569" fontSize="14" transform="rotate(-90 20 165)">蟺(胃)</text>
          
          {/* X杞村埢搴?*/}
          {[-4, -2, 0, 2, 4].map(val => {
            const x = 50 + ((val + 4) / 8) * 520;
            return (
              <g key={val}>
                <line x1={x} y1="300" x2={x} y2="305" stroke="#64748b" strokeWidth="1" />
                <text x={x} y="320" fill="#64748b" fontSize="11" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* PDF鏇茬嚎 */}
          <path
            d={pdfCurveData.map((p, i) => {
              const x = 50 + ((p.theta + 4) / 8) * 520;
              const y = 300 - (p.pdf / 0.4) * 250;
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
          />
          
          {/* 褰撳墠鐐?*/}
          <g>
            <line
              x1={50 + ((currentTheta + 4) / 8) * 520}
              y1="300"
              x2={50 + ((currentTheta + 4) / 8) * 520}
              y2={300 - (piCurrent / 0.4) * 250}
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <circle
              cx={50 + ((currentTheta + 4) / 8) * 520}
              cy={300 - (piCurrent / 0.4) * 250}
              r="6"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
            />
            <text
              x={50 + ((currentTheta + 4) / 8) * 520}
              y={300 - (piCurrent / 0.4) * 250 - 15}
              fill="#3b82f6"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              胃鈧?
            </text>
          </g>
          
          {/* 鎻愯鐐?*/}
          <g>
            <line
              x1={50 + ((proposalTheta + 4) / 8) * 520}
              y1="300"
              x2={50 + ((proposalTheta + 4) / 8) * 520}
              y2={300 - (piProposal / 0.4) * 250}
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="4,4"
            />
            <circle
              cx={50 + ((proposalTheta + 4) / 8) * 520}
              cy={300 - (piProposal / 0.4) * 250}
              r="6"
              fill="#10b981"
              stroke="white"
              strokeWidth="2"
            />
            <text
              x={50 + ((proposalTheta + 4) / 8) * 520}
              y={300 - (piProposal / 0.4) * 250 - 15}
              fill="#10b981"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              胃'
            </text>
          </g>
        </svg>
      </div>

      {/* 璁＄畻缁撴灉灞曠ず */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 宸︿晶锛氭鐜囧€?*/}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
          <h4 className="font-bold text-blue-800 mb-4 text-center">姒傜巼瀵嗗害鍊?/h4>
          
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-blue-600 mb-1">褰撳墠浣嶇疆</div>
              <div className="font-mono text-lg text-blue-800">
                蟺(胃鈧? = 蟺({currentTheta.toFixed(2)}) = {piCurrent.toFixed(4)}
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-green-600 mb-1">鎻愯浣嶇疆</div>
              <div className="font-mono text-lg text-green-800">
                蟺(胃') = 蟺({proposalTheta.toFixed(2)}) = {piProposal.toFixed(4)}
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-purple-600 mb-1">姒傜巼姣斿€?/div>
              <div className="font-mono text-lg text-purple-800">
                R = 蟺(胃') / 蟺(胃鈧? = {ratio.toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* 鍙充晶锛氭帴鍙楁鐜?*/}
        <div className={`rounded-xl p-5 border-2 ${
          isBetterPoint 
            ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
            : 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200'
        }`}>
          <h4 className={`font-bold mb-4 text-center ${
            isBetterPoint ? 'text-green-800' : 'text-orange-800'
          }`}>
            鎺ュ彈姒傜巼
          </h4>
          
          <div className="bg-white rounded-lg p-6 mb-4">
            <div className="text-center">
              <div className="text-sm text-slate-600 mb-2">伪 = min{'{'}1, R{'}'}</div>
              <div className={`text-5xl font-bold ${
                isBetterPoint ? 'text-green-600' : 'text-orange-600'
              }`}>
                {(alpha * 100).toFixed(1)}%
              </div>
            </div>
            
            {/* 杩涘害鏉″彲瑙嗗寲 */}
            <div className="mt-4 bg-slate-200 rounded-full h-6 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isBetterPoint ? 'bg-green-500' : 'bg-orange-500'
                }`}
                style={{ width: `${alpha * 100}%` }}
              />
            </div>
          </div>
          
          <div className={`rounded-lg p-4 ${
            isBetterPoint ? 'bg-green-100' : 'bg-orange-100'
          }`}>
            <div className={`font-bold mb-2 text-sm ${
              isBetterPoint ? 'text-green-800' : 'text-orange-800'
            }`}>
              {isBetterPoint ? '鉁?鏇村ソ鐨勭偣锛圧 鈮?1锛? : '鈿狅笍 杈冨樊鐨勭偣锛圧 < 1锛?}
            </div>
            <div className={`text-xs ${
              isBetterPoint ? 'text-green-700' : 'text-orange-700'
            }`}>
              {isBetterPoint 
                ? '鎻愯鐐圭殑姒傜巼瀵嗗害鏇撮珮锛屛?= 1锛屾€绘槸鎺ュ彈锛? 
                : `鎻愯鐐圭殑姒傜巼瀵嗗害杈冧綆锛屛?= ${(alpha * 100).toFixed(1)}%锛屼互姒傜巼伪鎺ュ彈`
              }
            </div>
          </div>
        </div>
      </div>

      {/* 鍏紡鎺ㄥ锛堝彲鎶樺彔锛?*/}
      {showFormula && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-indigo-200">
          <h4 className="font-bold text-indigo-800 mb-4 text-center">馃摎 鍏紡鎺ㄥ姝ラ</h4>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">姝ラ1锛氳绠楁鐜囨瘮</div>
              <div className="font-mono text-sm text-slate-700 bg-slate-50 p-3 rounded">
                R = 蟺(胃') / 蟺(胃鈧? 脳 q(胃鈧渱胃') / q(胃'|胃鈧?
              </div>
              <div className="text-xs text-slate-600 mt-2">
                瀵逛簬瀵圭О鎻愯鍒嗗竷锛堝闅忔満娓歌蛋锛夛紝q(胃鈧渱胃') = q(胃'|胃鈧?锛岀浜岄」=1
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">姝ラ2锛氱畝鍖栵紙瀵圭О鎯呭喌锛?/div>
              <div className="font-mono text-sm text-slate-700 bg-slate-50 p-3 rounded">
                R = 蟺(胃') / 蟺(胃鈧? = {piProposal.toFixed(4)} / {piCurrent.toFixed(4)} = {ratio.toFixed(4)}
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">姝ラ3锛氳绠楁帴鍙楁鐜?/div>
              <div className="font-mono text-sm text-slate-700 bg-slate-50 p-3 rounded">
                伪 = min{'{'}1, R{'}'} = min{'{'}1, {ratio.toFixed(4)}{'}'} = {alpha.toFixed(4)}
              </div>
              <div className="text-xs text-slate-600 mt-2">
                {isBetterPoint 
                  ? '鍥犱负R 鈮?1锛屾墍浠ノ?= 1锛屾柊鐐逛竴瀹氳鎺ュ彈'
                  : `鍥犱负R < 1锛屾墍浠ノ?= R = ${alpha.toFixed(4)}锛屾柊鐐逛互${(alpha*100).toFixed(1)}%鐨勬鐜囪鎺ュ彈`
                }
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="font-bold text-indigo-700 mb-2 text-sm">姝ラ4锛氭帴鍙?鎷掔粷鍐崇瓥</div>
              <div className="text-xs text-slate-700 space-y-2">
                <div className="bg-slate-50 p-3 rounded">
                  鈥?鐢熸垚闅忔満鏁?u ~ Uniform(0, 1)
                </div>
                <div className="bg-slate-50 p-3 rounded">
                  鈥?濡傛灉 u {'<'} 伪 = {alpha.toFixed(4)}锛?strong className="text-green-600">鎺ュ彈</strong> 胃' 浣滀负鏂版牱鏈?
                </div>
                <div className="bg-slate-50 p-3 rounded">
                  鈥?鍚﹀垯锛?strong className="text-red-600">鎷掔粷</strong> 胃'锛屼繚鎸佸湪 胃鈧?
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 鍏抽敭娲炲療 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-l-4 border-green-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">鉁?/span>
            <div>
              <div className="font-bold text-green-800 mb-1 text-sm">鍊惧悜濂界偣锛堣椽濠級</div>
              <div className="text-green-900 text-xs">
                褰撐?姣斘糕倻濂斤紙蟺(胃')鏇村ぇ锛夋椂锛孯 鈮?1锛屛?= 1<br/>
                <strong>鎬绘槸鎺ュ彈</strong>鏇村ソ鐨勭偣锛屽儚"鐖北"涓€鏍峰線楂樺璧?
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border-l-4 border-orange-500">
          <div className="flex items-start gap-2">
            <span className="text-xl">鈿?/span>
            <div>
              <div className="font-bold text-orange-800 mb-1 text-sm">鍏佽鍧忕偣锛堟帰绱級</div>
              <div className="text-orange-900 text-xs">
                褰撐?姣斘糕倻宸紙蟺(胃')鏇村皬锛夋椂锛孯 {'<'} 1锛屛?= R<br/>
                <strong>浠ユ鐜囄辨帴鍙?/strong>杈冨樊鐨勭偣锛屼繚鎸佹帰绱㈣兘鍔涳紝閬垮厤鍥板湪灞€閮?
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-500">
        <div className="flex items-start gap-2">
          <span className="text-xl">馃挕</span>
          <div>
            <div className="font-bold text-purple-800 mb-1 text-sm">鎺㈢储寤鸿</div>
            <ul className="text-purple-900 text-xs space-y-1">
              <li>鈥?鎷栧姩婊戝潡锛岃瀵熚卞浣曢殢胃鈧滃拰胃'鍙樺寲</li>
              <li>鈥?灏濊瘯璁┪?杩滅宄板€硷紙0锛夛細伪鍙樺皬锛屾帴鍙楁鐜囬檷浣?/li>
              <li>鈥?灏濊瘯璁┪?闈犺繎宄板€硷細伪鍙樺ぇ锛屾洿瀹规槗鎺ュ彈</li>
              <li>鈥?鐞嗚В"鍊惧悜楂樻鐜囧尯鍩燂紝浣嗕笉瀹屽叏璐┆"鐨勫钩琛?/li>
              <li>鈥?鐐瑰嚮"鏄剧ず鍏紡鎺ㄥ"锛岀悊瑙ｆ瘡涓€姝ョ殑鏁板鎺ㄧ悊</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
