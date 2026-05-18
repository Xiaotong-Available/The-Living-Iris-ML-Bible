'use client';
import React, { useState, useMemo } from 'react';

export default function EllipseGeometryPlay() {
  const [showPCs, setShowPCs] = useState(true);
  const [showTangent, setShowTangent] = useState(true);
  const [showConditional, setShowConditional] = useState(false);
  const [ellipseAngle, setEllipseAngle] = useState(30);

  // 妞渾鍙傛暟
  const centerX = 300;
  const centerY = 250;
  const a = 120; // 闀垮崐杞?
  const b = 60;  // 鐭崐杞?
  const angle = ellipseAngle * Math.PI / 180;

  // 璁＄畻鏃嬭浆鍚庣殑妞渾涓婄殑鐐?
  const getEllipsePoint = (t: number) => {
    const x = a * Math.cos(t);
    const y = b * Math.sin(t);
    // 鏃嬭浆
    const xr = x * Math.cos(angle) - y * Math.sin(angle);
    const yr = x * Math.sin(angle) + y * Math.cos(angle);
    return { x: centerX + xr, y: centerY + yr };
  };

  // 鐢熸垚妞渾璺緞
  const ellipsePath = useMemo(() => {
    const points = [];
    for (let t = 0; t <= 2 * Math.PI; t += 0.05) {
      points.push(getEllipsePoint(t));
    }
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  }, [angle]);

  // 涓绘垚鍒嗘柟鍚?
  const pc1 = useMemo(() => ({
    x1: centerX - a * Math.cos(angle),
    y1: centerY - a * Math.sin(angle),
    x2: centerX + a * Math.cos(angle),
    y2: centerY + a * Math.sin(angle)
  }), [angle]);

  const pc2 = useMemo(() => ({
    x1: centerX + b * Math.sin(angle),
    y1: centerY - b * Math.cos(angle),
    x2: centerX - b * Math.sin(angle),
    y2: centerY + b * Math.cos(angle)
  }), [angle]);

  // 鍒囩偣锛堟爣鍑嗗樊鐭╁舰涓庢き鍦嗙殑鍒囩偣锛?
  const tangentPoints = useMemo(() => {
    return [
      getEllipsePoint(0),                    // A (鍙?
      getEllipsePoint(Math.PI / 2),          // B (涓?
      getEllipsePoint(Math.PI),              // C (宸?
      getEllipsePoint(3 * Math.PI / 2)       // D (涓?
    ];
  }, [angle]);

  // 鐢熸垚闅忔満鏁版嵁鐐癸紙娌挎き鍦嗗垎甯冿級
  const dataPoints = useMemo(() => {
    const points = [];
    const n = 80;
    for (let i = 0; i < n; i++) {
      const t = Math.random() * 2 * Math.PI;
      const r = 0.4 + Math.random() * 0.6;
      const x = r * a * Math.cos(t);
      const y = r * b * Math.sin(t);
      const xr = x * Math.cos(angle) - y * Math.sin(angle);
      const yr = x * Math.sin(angle) + y * Math.cos(angle);
      points.push({ x: centerX + xr, y: centerY + yr });
    }
    return points;
  }, [angle]);

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          猸?鍑犱綍瑙嗚锛氭き鍦嗕笌涓绘垚鍒嗙殑鍏崇郴
        </h3>
        <p className="text-sm text-slate-600">
          鍗忔柟宸き鍦嗙殑闀胯酱鍜岀煭杞村搴斾富鎴愬垎鏂瑰悜
        </p>
      </div>

      {/* 妞渾瑙掑害鎺у埗 */}
      <div className="mb-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
        <label className="text-sm font-medium text-slate-700 mb-2 block">
          妞渾鏃嬭浆瑙掑害锛堜富鎴愬垎鏂瑰悜锛?
        </label>
        <input
          type="range"
          min="0"
          max="90"
          step="5"
          value={ellipseAngle}
          onChange={(e) => setEllipseAngle(parseInt(e.target.value))}
          className="w-full h-2 bg-purple-200 rounded-lg"
        />
        <div className="text-center mt-2 font-bold text-purple-600">
          瑙掑害 = {ellipseAngle}掳
        </div>
      </div>

      {/* SVG鍙鍖?*/}
      <svg width="600" height="500" className="border-2 border-slate-200 rounded-lg bg-gradient-to-br from-slate-50 to-white">
        {/* 鏍囧噯宸煩褰紙铏氱嚎锛?*/}
        {showTangent && (
          <rect
            x={centerX - a * Math.cos(angle) - 5}
            y={centerY - b * Math.cos(angle) - 5}
            width={(a * Math.cos(angle) + b * Math.sin(angle)) * 2 + 10}
            height={(b * Math.cos(angle) + a * Math.sin(angle)) * 2 + 10}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="5,5"
            transform={`rotate(${ellipseAngle}, ${centerX}, ${centerY})`}
          />
        )}

        {/* 鏁版嵁鐐?*/}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3"
            fill="#8b5cf6"
            opacity="0.4"
          />
        ))}

        {/* 鍗忔柟宸き鍦?*/}
        <path
          d={ellipsePath}
          fill="rgba(147, 51, 234, 0.1)"
          stroke="#8b5cf6"
          strokeWidth="3"
        />

        {/* 璐ㄥ績 */}
        <circle cx={centerX} cy={centerY} r="6" fill="#ef4444" />
        <text x={centerX + 12} y={centerY - 8} className="text-sm font-bold fill-red-600">
          渭 (璐ㄥ績)
        </text>

        {/* 涓绘垚鍒嗘柟鍚?*/}
        {showPCs && (
          <>
            {/* PC1 (闀胯酱) */}
            <line
              x1={pc1.x1}
              y1={pc1.y1}
              x2={pc1.x2}
              y2={pc1.y2}
              stroke="#ef4444"
              strokeWidth="3"
              markerEnd="url(#arrowRed)"
            />
            <text
              x={pc1.x2 + 10}
              y={pc1.y2}
              className="text-sm font-bold fill-red-600"
            >
              PC1 (闀胯酱)
            </text>

            {/* PC2 (鐭酱) */}
            <line
              x1={pc2.x1}
              y1={pc2.y1}
              x2={pc2.x2}
              y2={pc2.y2}
              stroke="#3b82f6"
              strokeWidth="3"
              markerEnd="url(#arrowBlue)"
            />
            <text
              x={pc2.x2 - 70}
              y={pc2.y2 - 10}
              className="text-sm font-bold fill-blue-600"
            >
              PC2 (鐭酱)
            </text>
          </>
        )}

        {/* 鍒囩偣鍜屽瑙掔嚎 */}
        {showTangent && tangentPoints.length === 4 && (
          <>
            {/* 鍒囩偣 */}
            {tangentPoints.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="5" fill="#10b981" stroke="white" strokeWidth="2" />
                <text x={p.x + 10} y={p.y - 10} className="text-xs font-bold fill-green-600">
                  {['A', 'B', 'C', 'D'][i]}
                </text>
              </g>
            ))}

            {/* 瀵硅绾?AC 鍜?BD */}
            {showConditional && (
              <>
                <line
                  x1={tangentPoints[0].x}
                  y1={tangentPoints[0].y}
                  x2={tangentPoints[2].x}
                  y2={tangentPoints[2].y}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
                <line
                  x1={tangentPoints[1].x}
                  y1={tangentPoints[1].y}
                  x2={tangentPoints[3].x}
                  y2={tangentPoints[3].y}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
              </>
            )}
          </>
        )}

        {/* 绠ご瀹氫箟 */}
        <defs>
          <marker
            id="arrowRed"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
          </marker>
          <marker
            id="arrowBlue"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
          </marker>
        </defs>

        {/* 鏍囬 */}
        <text x="300" y="30" textAnchor="middle" className="text-lg font-bold fill-slate-800">
          鍗忔柟宸き鍦嗕笌涓绘垚鍒?
        </text>
      </svg>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setShowPCs(!showPCs)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showPCs ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showPCs ? '鉁? : '鈼?} 鏄剧ず涓绘垚鍒?
        </button>
        <button
          onClick={() => setShowTangent(!showTangent)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showTangent ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showTangent ? '鉁? : '鈼?} 鏄剧ず鍒囩偣
        </button>
        <button
          onClick={() => setShowConditional(!showConditional)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showConditional ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
          disabled={!showTangent}
        >
          {showConditional ? '鉁? : '鈼?} 鏄剧ず鏉′欢鏈熸湜
        </button>
      </div>

      {/* 瑙ｉ噴璇存槑 */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-bold text-red-800 mb-2">馃敶 绗竴涓绘垚鍒?(PC1)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?娌跨潃妞渾鐨?strong>闀胯酱</strong>鏂瑰悜</li>
            <li>鈥?鏁版嵁鍦ㄦ鏂瑰悜涓?strong>鏂瑰樊鏈€澶?/strong></li>
            <li>鈥?闀垮害 鈭?鈭毼烩倎锛堟渶澶х壒寰佸€硷級</li>
            <li>鈥?瑙ｉ噴鏈€澶氱殑鏁版嵁鍙樺紓</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃數 绗簩涓绘垚鍒?(PC2)</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?娌跨潃妞渾鐨?strong>鐭酱</strong>鏂瑰悜</li>
            <li>鈥?涓嶱C1<strong>姝ｄ氦</strong></li>
            <li>鈥?闀垮害 鈭?鈭毼烩倐锛堟澶х壒寰佸€硷級</li>
            <li>鈥?瑙ｉ噴鍓╀綑鐨勬瑕佸彉寮?/li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-bold text-green-800 mb-2">馃煝 鍒囩偣涓庢爣鍑嗗樊</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?妞渾涓幝毕冩爣鍑嗗樊鐭╁舰<strong>鐩稿垏</strong></li>
            <li>鈥?鍥涗釜鍒囩偣锛欰銆丅銆丆銆丏</li>
            <li>鈥?瀵硅绾緼C锛氱粰瀹歺鈧傛椂x鈧佺殑鏉′欢鏈熸湜</li>
            <li>鈥?瀵硅绾緽D锛氱粰瀹歺鈧佹椂x鈧傜殑鏉′欢鏈熸湜</li>
          </ul>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">猸?妞渾鍙傛暟</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?<strong>涓績</strong>锛氳川蹇?渭锛堟暟鎹潎鍊硷級</li>
            <li>鈥?<strong>褰㈢姸</strong>锛氱敱鍗忔柟宸煩闃滴ｅ喅瀹?/li>
            <li>鈥?<strong>鏂瑰悜</strong>锛氱壒寰佸悜閲忔柟鍚?/li>
            <li>鈥?<strong>澶у皬</strong>锛氱壒寰佸€煎ぇ灏?/li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>鏍稿績瑕佺偣</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鍗忔柟宸き鍦嗙洿瑙傚睍绀轰簡鏁版嵁鐨勫垎甯冨舰鐘跺拰鏂瑰悜</li>
          <li>妞渾鐨勯暱杞存寚鍚戞暟鎹?strong>鍙樺寲鏈€澶?/strong>鐨勬柟鍚戯紙PC1锛?/li>
          <li>妞渾鐨勭煭杞存寚鍚戞暟鎹?strong>鍙樺寲鏈€灏?/strong>鐨勬柟鍚戯紙PC2锛?/li>
          <li>鏃嬭浆婊戝潡鏀瑰彉妞渾瑙掑害锛岃瀵熶富鎴愬垎鏂瑰悜鐨勫彉鍖?/li>
        </ul>
      </div>
    </div>
  );
}
