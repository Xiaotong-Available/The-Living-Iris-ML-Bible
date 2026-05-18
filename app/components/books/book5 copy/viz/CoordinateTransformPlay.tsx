'use client';
import React, { useState, useMemo } from 'react';

export default function CoordinateTransformPlay() {
  const [showOriginal, setShowOriginal] = useState(true);
  const [showTransformed, setShowTransformed] = useState(true);
  const [angle, setAngle] = useState(30);

  // 鐢熸垚鍘熷鏁版嵁锛堢浉鍏虫暟鎹級
  const originalData = useMemo(() => {
    const points = [];
    const n = 60;
    for (let i = 0; i < n; i++) {
      const t = (Math.random() - 0.5) * 6;
      const noise = (Math.random() - 0.5) * 1.5;
      const x = t;
      const y = 0.7 * t + noise;
      points.push({ x, y });
    }
    return points;
  }, []);

  // 璁＄畻鍙樻崲鍚庣殑鏁版嵁锛堟棆杞級
  const transformedData = useMemo(() => {
    const theta = -angle * Math.PI / 180;
    return originalData.map(p => ({
      x: p.x * Math.cos(theta) - p.y * Math.sin(theta),
      y: p.x * Math.sin(theta) + p.y * Math.cos(theta)
    }));
  }, [originalData, angle]);

  // 璁＄畻鏁版嵁缁熻
  const statistics = useMemo(() => {
    const calcStats = (data: Array<{ x: number; y: number }>) => {
      const xVals = data.map(p => p.x);
      const yVals = data.map(p => p.y);
      
      const xMean = xVals.reduce((a, b) => a + b, 0) / xVals.length;
      const yMean = yVals.reduce((a, b) => a + b, 0) / yVals.length;
      
      const xVar = xVals.reduce((sum, x) => sum + Math.pow(x - xMean, 2), 0) / (xVals.length - 1);
      const yVar = yVals.reduce((sum, y) => sum + Math.pow(y - yMean, 2), 0) / (yVals.length - 1);
      
      const xStd = Math.sqrt(xVar);
      const yStd = Math.sqrt(yVar);
      
      return { xStd, yStd };
    };
    
    return {
      original: calcStats(originalData),
      transformed: calcStats(transformedData)
    };
  }, [originalData, transformedData]);

  // SVG閰嶇疆
  const width = 350;
  const height = 350;
  const scale = 25;
  const centerX = width / 2;
  const centerY = height / 2;

  const projectX = (x: number) => centerX + x * scale;
  const projectY = (y: number) => centerY - y * scale;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃攧 鍧愭爣绯诲彉鎹細涓や釜瑙掑害鐪嬫暟鎹?
        </h3>
        <p className="text-sm text-slate-600">
          涓绘垚鍒嗗垎鏋愬氨鏄湪涓嶅悓鍧愭爣绯讳腑瑙傚療鍚屼竴缁勬暟鎹?
        </p>
      </div>

      {/* 瑙掑害鎺у埗 */}
      <div className="mb-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
        <label className="text-sm font-medium text-slate-700 mb-2 block">
          鏃嬭浆瑙掑害锛堝潗鏍囩郴鍙樻崲锛?
        </label>
        <input
          type="range"
          min="0"
          max="90"
          step="5"
          value={angle}
          onChange={(e) => setAngle(parseInt(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-lg"
        />
        <div className="text-center mt-2 font-bold text-blue-600">
          胃 = {angle}掳
        </div>
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-600 font-medium">鍘熷鍧愭爣绯?/div>
          <div className="text-sm text-slate-700 mt-1">
            <div>蟽_x = {statistics.original.xStd.toFixed(2)}</div>
            <div>蟽_y = {statistics.original.yStd.toFixed(2)}</div>
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-600 font-medium">涓绘垚鍒嗗潗鏍囩郴</div>
          <div className="text-sm text-slate-700 mt-1">
            <div>蟽_z鈧?= {statistics.transformed.xStd.toFixed(2)}</div>
            <div>蟽_z鈧?= {statistics.transformed.yStd.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* 鍙岃鍥?*/}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {/* 鍘熷鍧愭爣绯?*/}
        <div>
          <div className="text-center text-sm font-bold text-purple-600 mb-2">
            (a) 鍘熷鍧愭爣绯?
          </div>
          <svg width={width} height={height} className="border-2 border-purple-200 rounded-lg bg-gradient-to-br from-purple-50 to-white">
            {/* 缃戞牸 */}
            {[-4, -2, 0, 2, 4].map(val => (
              <g key={val} opacity="0.3">
                <line
                  x1={projectX(val)}
                  y1={projectY(-5)}
                  x2={projectX(val)}
                  y2={projectY(5)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <line
                  x1={projectX(-5)}
                  y1={projectY(val)}
                  x2={projectX(5)}
                  y2={projectY(val)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 鍧愭爣杞?*/}
            <line
              x1={projectX(-5)}
              y1={projectY(0)}
              x2={projectX(5)}
              y2={projectY(0)}
              stroke="#8b5cf6"
              strokeWidth="2"
            />
            <line
              x1={projectX(0)}
              y1={projectY(-5)}
              x2={projectX(0)}
              y2={projectY(5)}
              stroke="#8b5cf6"
              strokeWidth="2"
            />

            {/* 鏁版嵁鐐?*/}
            {showOriginal && originalData.map((p, i) => (
              <circle
                key={i}
                cx={projectX(p.x)}
                cy={projectY(p.y)}
                r="3"
                fill="#8b5cf6"
                opacity="0.6"
              />
            ))}

            {/* 鏍囩 */}
            <text x={projectX(4.5)} y={projectY(0) + 20} className="text-xs fill-purple-600 font-medium">
              x鈧?
            </text>
            <text x={projectX(0) - 20} y={projectY(4.5)} className="text-xs fill-purple-600 font-medium">
              x鈧?
            </text>
          </svg>
        </div>

        {/* 涓绘垚鍒嗗潗鏍囩郴 */}
        <div>
          <div className="text-center text-sm font-bold text-blue-600 mb-2">
            (b) 涓绘垚鍒嗗潗鏍囩郴
          </div>
          <svg width={width} height={height} className="border-2 border-blue-200 rounded-lg bg-gradient-to-br from-blue-50 to-white">
            {/* 缃戞牸 */}
            {[-4, -2, 0, 2, 4].map(val => (
              <g key={val} opacity="0.3">
                <line
                  x1={projectX(val)}
                  y1={projectY(-5)}
                  x2={projectX(val)}
                  y2={projectY(5)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <line
                  x1={projectX(-5)}
                  y1={projectY(val)}
                  x2={projectX(5)}
                  y2={projectY(val)}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* 鍧愭爣杞?*/}
            <line
              x1={projectX(-5)}
              y1={projectY(0)}
              x2={projectX(5)}
              y2={projectY(0)}
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <line
              x1={projectX(0)}
              y1={projectY(-5)}
              x2={projectX(0)}
              y2={projectY(5)}
              stroke="#3b82f6"
              strokeWidth="2"
            />

            {/* 鏁版嵁鐐?*/}
            {showTransformed && transformedData.map((p, i) => (
              <circle
                key={i}
                cx={projectX(p.x)}
                cy={projectY(p.y)}
                r="3"
                fill="#3b82f6"
                opacity="0.6"
              />
            ))}

            {/* 鏍囩 */}
            <text x={projectX(4.5)} y={projectY(0) + 20} className="text-xs fill-blue-600 font-medium">
              z鈧?(PC1)
            </text>
            <text x={projectX(0) - 30} y={projectY(4.5)} className="text-xs fill-blue-600 font-medium">
              z鈧?(PC2)
            </text>
          </svg>
        </div>
      </div>

      {/* 鎺у埗鎸夐挳 */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showOriginal ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showOriginal ? '鉁? : '鈼?} 鏄剧ず鍘熷鏁版嵁
        </button>
        <button
          onClick={() => setShowTransformed(!showTransformed)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            showTransformed ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {showTransformed ? '鉁? : '鈼?} 鏄剧ず鍙樻崲鏁版嵁
        </button>
      </div>

      {/* 瑙ｉ噴璇存槑 */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-bold text-purple-800 mb-2">馃搳 鍘熷鍧愭爣绯?(x鈧? x鈧?</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?鏁版嵁鍛?strong>鍊炬枩</strong>鍒嗗竷</li>
            <li>鈥?涓や釜鏂瑰悜鐨勬爣鍑嗗樊<strong>鐩歌繎</strong></li>
            <li>鈥?x鈧佸拰x鈧備箣闂村瓨鍦?strong>鐩稿叧鎬?/strong></li>
            <li>鈥?闅句互鐩磋鍒ゆ柇涓昏鍙樺寲鏂瑰悜</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-blue-800 mb-2">馃幆 涓绘垚鍒嗗潗鏍囩郴 (z鈧? z鈧?</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>鈥?鏁版嵁娌?strong>鍧愭爣杞?/strong>瀵归綈</li>
            <li>鈥?z鈧佹柟鍚戞爣鍑嗗樊<strong>鏈€澶?/strong></li>
            <li>鈥?z鈧傛柟鍚戞爣鍑嗗樊<strong>鏈€灏?/strong></li>
            <li>鈥?z鈧佸拰z鈧?strong>涓嶇浉鍏?/strong>锛堢嫭绔嬶級</li>
          </ul>
        </div>
      </div>

      {/* 鍏抽敭娲炲療 */}
      <div className="mt-4 bg-gradient-to-r from-green-50 to-teal-50 border-l-4 border-green-500 p-4 rounded-r-lg">
        <h4 className="font-bold text-green-800 mb-2">馃挕 鏍稿績娲炲療</h4>
        <p className="text-sm text-slate-700">
          涓绘垚鍒嗗垎鏋愭湰璐ㄤ笂鏄?strong>鍧愭爣绯绘棆杞?/strong>銆傚湪鍘熷鍧愭爣绯讳腑锛屾暟鎹湅璧锋潵寰堝鏉傦紱浣嗗湪涓绘垚鍒嗗潗鏍囩郴涓紝鏁版嵁鐨勪富瑕佸彉鍖栨柟鍚戝彉寰楁竻鏅帮細
        </p>
        <ul className="text-sm text-slate-700 space-y-1 mt-2 ml-4">
          <li>鈥?<strong>z鈧佹柟鍚?/strong>锛氭暟鎹彉鍖栨渶澶э紝淇濈暀鏈€澶氫俊鎭?/li>
          <li>鈥?<strong>z鈧傛柟鍚?/strong>锛氭暟鎹彉鍖栨渶灏忥紝鍙互鑸嶅純</li>
          <li>鈥?鍚屾牱鐨勬暟鎹紝<strong>涓嶅悓鐨勮搴?/strong>锛屼笉鍚岀殑鐞嗚В锛?/li>
        </ul>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浣跨敤鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>璋冩暣鏃嬭浆瑙掑害锛岃瀵熸暟鎹湪涓や釜鍧愭爣绯讳腑鐨勫垎甯?/li>
          <li>娉ㄦ剰鏍囧噯宸殑鍙樺寲锛氬師濮嬪潗鏍囩郴涓浉杩戯紝涓绘垚鍒嗗潗鏍囩郴涓樊寮傚ぇ</li>
          <li>褰撹搴︾害绛変簬鏁版嵁鐨勫€炬枩瑙掑害鏃讹紝鍙樻崲鏁堟灉鏈€鏄庢樉</li>
        </ul>
      </div>
    </div>
  );
}
