'use client';
import React, { useState, useMemo } from 'react';

type DataPattern = 'good' | 'nonlinear' | 'heteroscedastic' | 'outliers';

export default function ResidualDiagnosticsPlay() {
  const [pattern, setPattern] = useState<DataPattern>('good');
  const [activeChart, setActiveChart] = useState<'residual' | 'qq' | 'histogram' | 'scale'>('residual');

  // 鐢熸垚涓嶅悓妯″紡鐨勬暟鎹?
  const generateData = useMemo(() => {
    const n = 50;
    const points = [];
    
    for (let i = 0; i < n; i++) {
      const x = (i / n) * 10;
      let y, residual;
      
      switch (pattern) {
        case 'good':
          // 鑹ソ鐨勭嚎鎬у叧绯?
          y = 2 * x + 5 + (Math.random() - 0.5) * 2;
          residual = y - (2 * x + 5);
          break;
        case 'nonlinear':
          // 闈炵嚎鎬у叧绯?
          const yTrue = 0.5 * x * x - 2 * x + 5;
          y = yTrue + (Math.random() - 0.5) * 2;
          residual = y - (2 * x + 5); // 鐢ㄧ嚎鎬ф嫙鍚?
          break;
        case 'heteroscedastic':
          // 寮傛柟宸?
          const variance = 0.3 + x * 0.3;
          y = 2 * x + 5 + (Math.random() - 0.5) * 2 * variance;
          residual = y - (2 * x + 5);
          break;
        case 'outliers':
          // 鏈夊紓甯稿€?
          y = 2 * x + 5 + (Math.random() - 0.5) * 2;
          // 娣诲姞鍑犱釜寮傚父鍊?
          if (i === 10 || i === 30 || i === 45) {
            y += (Math.random() > 0.5 ? 8 : -8);
          }
          residual = y - (2 * x + 5);
          break;
      }
      
      const fitted = 2 * x + 5;
      points.push({ x, y, fitted, residual });
    }
    
    return points;
  }, [pattern]);

  // 鏍囧噯鍖栨畫宸?
  const standardizedResiduals = useMemo(() => {
    const residuals = generateData.map(p => p.residual);
    const mean = residuals.reduce((a, b) => a + b, 0) / residuals.length;
    const variance = residuals.reduce((a, b) => a + (b - mean) ** 2, 0) / residuals.length;
    const std = Math.sqrt(variance);
    return residuals.map(r => (r - mean) / std);
  }, [generateData]);

  // QQ鍥剧悊璁哄垎浣嶆暟
  const qqData = useMemo(() => {
    const sorted = [...standardizedResiduals].sort((a, b) => a - b);
    return sorted.map((actual, i) => {
      const theoretical = -3 + (6 * i) / (sorted.length - 1);
      return { theoretical, actual };
    });
  }, [standardizedResiduals]);

  // SVG灏哄
  const width = 350;
  const height = 300;
  const margin = { top: 30, right: 20, bottom: 40, left: 50 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // 鑾峰彇妯″紡鎻忚堪
  const getPatternInfo = () => {
    switch (pattern) {
      case 'good':
        return {
          name: '鉁?鑹ソ妯″瀷',
          color: 'green',
          issues: '鏃犳槑鏄鹃棶棰?,
          description: '娈嬪樊闅忔満鍒嗗竷锛屾弧瓒冲亣璁?
        };
      case 'nonlinear':
        return {
          name: '馃搱 闈炵嚎鎬?,
          color: 'orange',
          issues: '娈嬪樊鍛堟洸绾挎ā寮?,
          description: '闇€瑕佹坊鍔犲椤瑰紡椤规垨鍙樻崲'
        };
      case 'heteroscedastic':
        return {
          name: '馃搳 寮傛柟宸?,
          color: 'red',
          issues: '娈嬪樊鏂瑰樊闅廥澧炲ぇ',
          description: '鑰冭檻瀵筜鍙栧鏁版垨鍔犳潈鏈€灏忎簩涔?
        };
      case 'outliers':
        return {
          name: '猸?寮傚父鍊?,
          color: 'purple',
          issues: '瀛樺湪鏋佺娈嬪樊',
          description: '妫€鏌ユ暟鎹川閲忔垨浣跨敤绋冲仴鍥炲綊'
        };
    }
  };

  const patternInfo = getPatternInfo();

  // 娈嬪樊vs鎷熷悎鍊煎浘
  const ResidualPlot = () => {
    const xScale = (x: number) => margin.left + (x / 10) * plotWidth;
    const yScale = (y: number) => margin.top + plotHeight / 2 - (y / 10) * (plotHeight / 2);

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 缃戞牸 */}
        <g>
          {[-5, 0, 5].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 闆剁嚎 */}
        <line
          x1={margin.left}
          y1={yScale(0)}
          x2={width - margin.right}
          y2={yScale(0)}
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />

        {/* 鍧愭爣杞?*/}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 鏁版嵁鐐?*/}
        {generateData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.x)}
            cy={yScale(p.residual)}
            r="4"
            fill="#3b82f6"
            opacity="0.6"
          />
        ))}

        {/* 鏍囩 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          鎷熷悎鍊?
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          娈嬪樊
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          娈嬪樊 vs 鎷熷悎鍊?
        </text>
      </svg>
    );
  };

  // QQ鍥?
  const QQPlot = () => {
    const xScale = (x: number) => margin.left + ((x + 3) / 6) * plotWidth;
    const yScale = (y: number) => height - margin.bottom - ((y + 3) / 6) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 缃戞牸 */}
        <g>
          {[-2, 0, 2].map(val => (
            <React.Fragment key={val}>
              <line
                x1={xScale(val)}
                y1={margin.top}
                x2={xScale(val)}
                y2={height - margin.bottom}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
              <line
                x1={margin.left}
                y1={yScale(val)}
                x2={width - margin.right}
                y2={yScale(val)}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
            </React.Fragment>
          ))}
        </g>

        {/* 45搴﹀弬鑰冪嚎 */}
        <line
          x1={xScale(-3)}
          y1={yScale(-3)}
          x2={xScale(3)}
          y2={yScale(3)}
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="5,5"
        />

        {/* 鍧愭爣杞?*/}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 鏁版嵁鐐?*/}
        {qqData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.theoretical)}
            cy={yScale(p.actual)}
            r="4"
            fill="#8b5cf6"
            opacity="0.6"
          />
        ))}

        {/* 鏍囩 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          鐞嗚鍒嗕綅鏁?
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          鏍锋湰鍒嗕綅鏁?
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          Q-Q鍥?
        </text>
      </svg>
    );
  };

  // 娈嬪樊鐩存柟鍥?
  const HistogramPlot = () => {
    const bins = 10;
    const min = Math.min(...standardizedResiduals);
    const max = Math.max(...standardizedResiduals);
    const binWidth = (max - min) / bins;
    
    const histogram = Array(bins).fill(0);
    standardizedResiduals.forEach(r => {
      const binIndex = Math.min(Math.floor((r - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });
    
    const maxCount = Math.max(...histogram);
    const xScale = (x: number) => margin.left + ((x - min) / (max - min)) * plotWidth;
    const yScale = (count: number) => height - margin.bottom - (count / maxCount) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 鍧愭爣杞?*/}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 鏌辩姸鍥?*/}
        {histogram.map((count, i) => {
          const x1 = xScale(min + i * binWidth);
          const x2 = xScale(min + (i + 1) * binWidth);
          const barHeight = (count / maxCount) * plotHeight;
          
          return (
            <rect
              key={i}
              x={x1}
              y={height - margin.bottom - barHeight}
              width={x2 - x1 - 2}
              height={barHeight}
              fill="#10b981"
              opacity="0.7"
              stroke="#059669"
              strokeWidth="1"
            />
          );
        })}

        {/* 姝ｆ€佹洸绾匡紙绠€鍖栵級 */}
        <path
          d={Array.from({ length: 50 }, (_, i) => {
            const x = min + (i / 49) * (max - min);
            const gaussian = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
            const y = height - margin.bottom - (gaussian * maxCount * 2.5) * (plotHeight / maxCount);
            return `${i === 0 ? 'M' : 'L'} ${xScale(x)} ${y}`;
          }).join(' ')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
        />

        {/* 鏍囩 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          鏍囧噯鍖栨畫宸?
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          棰戞暟
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          娈嬪樊鐩存柟鍥?
        </text>
      </svg>
    );
  };

  // Scale-Location鍥?
  const ScaleLocationPlot = () => {
    const sqrtAbsResiduals = standardizedResiduals.map(r => Math.sqrt(Math.abs(r)));
    const xScale = (x: number) => margin.left + (x / 10) * plotWidth;
    const yScale = (y: number) => height - margin.bottom - (y / 2) * plotHeight;

    return (
      <svg width={width} height={height} className="bg-white rounded-lg border border-slate-200">
        {/* 缃戞牸 */}
        <g>
          {[0, 0.5, 1, 1.5].map(y => (
            <line
              key={`hgrid-${y}`}
              x1={margin.left}
              y1={yScale(y)}
              x2={width - margin.right}
              y2={yScale(y)}
              stroke="#f0f0f0"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* 鍧愭爣杞?*/}
        <line
          x1={margin.left}
          y1={margin.top}
          x2={margin.left}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />
        <line
          x1={margin.left}
          y1={height - margin.bottom}
          x2={width - margin.right}
          y2={height - margin.bottom}
          stroke="#333"
          strokeWidth="1.5"
        />

        {/* 鏁版嵁鐐?*/}
        {generateData.map((p, i) => (
          <circle
            key={i}
            cx={xScale(p.x)}
            cy={yScale(sqrtAbsResiduals[i])}
            r="4"
            fill="#f59e0b"
            opacity="0.6"
          />
        ))}

        {/* 鏍囩 */}
        <text x={width / 2} y={height - 5} textAnchor="middle" className="text-xs fill-slate-600">
          鎷熷悎鍊?
        </text>
        <text
          x={15}
          y={height / 2}
          textAnchor="middle"
          transform={`rotate(-90, 15, ${height / 2})`}
          className="text-xs fill-slate-600"
        >
          鈭殀鏍囧噯鍖栨畫宸畖
        </text>
        <text x={width / 2} y={20} textAnchor="middle" className="text-sm fill-slate-700 font-bold">
          Scale-Location鍥?
        </text>
      </svg>
    );
  };

  const charts = {
    residual: <ResidualPlot />,
    qq: <QQPlot />,
    histogram: <HistogramPlot />,
    scale: <ScaleLocationPlot />
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃攳 娈嬪樊璇婃柇锛?绉嶈瘖鏂浘
        </h3>
        <p className="text-sm text-slate-600">
          鍒囨崲涓嶅悓鏁版嵁妯″紡锛岃瀵熸畫宸浘濡備綍鎻ず妯″瀷闂
        </p>
      </div>

      {/* 鏁版嵁妯″紡閫夋嫨 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        {(['good', 'nonlinear', 'heteroscedastic', 'outliers'] as DataPattern[]).map(p => {
          const info = { good: '鉁?鑹ソ', nonlinear: '馃搱 闈炵嚎鎬?, heteroscedastic: '馃搳 寮傛柟宸?, outliers: '猸?寮傚父鍊? }[p];
          return (
            <button
              key={p}
              onClick={() => setPattern(p)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                pattern === p
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {info}
            </button>
          );
        })}
      </div>

      {/* 褰撳墠妯″紡淇℃伅 */}
      <div className={
        pattern === 'good' ? 'bg-green-50 border border-green-200 rounded-lg p-3 mb-4' :
        pattern === 'nonlinear' ? 'bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4' :
        pattern === 'heteroscedastic' ? 'bg-red-50 border border-red-200 rounded-lg p-3 mb-4' :
        'bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4'
      }>
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <div className={
              pattern === 'good' ? 'font-bold text-green-800 mb-1' :
              pattern === 'nonlinear' ? 'font-bold text-orange-800 mb-1' :
              pattern === 'heteroscedastic' ? 'font-bold text-red-800 mb-1' :
              'font-bold text-purple-800 mb-1'
            }>{patternInfo.name}</div>
            <div className={
              pattern === 'good' ? 'text-xs text-green-700' :
              pattern === 'nonlinear' ? 'text-xs text-orange-700' :
              pattern === 'heteroscedastic' ? 'text-xs text-red-700' :
              'text-xs text-purple-700'
            }>
              <strong>闂锛?/strong>{patternInfo.issues}<br />
              <strong>寤鸿锛?/strong>{patternInfo.description}
            </div>
          </div>
        </div>
      </div>

      {/* 璇婃柇鍥鹃€夋嫨 */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[
          { key: 'residual', label: '娈嬪樊vs鎷熷悎鍊?, icon: '馃搲' },
          { key: 'qq', label: 'Q-Q鍥?, icon: '馃搳' },
          { key: 'histogram', label: '鐩存柟鍥?, icon: '馃摱' },
          { key: 'scale', label: 'Scale-Location', icon: '馃搹' }
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setActiveChart(key as typeof activeChart)}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeChart === key
                ? 'bg-purple-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {/* 涓诲浘琛ㄥ尯鍩?*/}
      <div className="flex justify-center mb-4">
        {charts[activeChart]}
      </div>

      {/* 璇婃柇璇存槑 */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="font-bold text-blue-800 text-sm mb-2">鉁?濂芥ā寮?/div>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>鈥?<strong>娈嬪樊鍥?/strong>锛氶殢鏈哄垎甯冨湪0闄勮繎</li>
            <li>鈥?<strong>Q-Q鍥?/strong>锛氱偣鍦?5掳绾夸笂</li>
            <li>鈥?<strong>鐩存柟鍥?/strong>锛氶挓褰紙姝ｆ€侊級</li>
            <li>鈥?<strong>S-L鍥?/strong>锛氭按骞虫棤瓒嬪娍</li>
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="font-bold text-red-800 text-sm mb-2">鉂?鍧忔ā寮?/div>
          <ul className="text-xs text-red-700 space-y-1">
            <li>鈥?<strong>闈炵嚎鎬?/strong>锛氭畫宸憟鏇茬嚎</li>
            <li>鈥?<strong>寮傛柟宸?/strong>锛氭墖褰㈡墿鏁?/li>
            <li>鈥?<strong>闈炴鎬?/strong>锛歈-Q鍥惧亸绂?/li>
            <li>鈥?<strong>寮傚父鍊?/strong>锛氭瀬绔偣</li>
          </ul>
        </div>
      </div>

      {/* 璇存槑 */}
      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>浣跨敤鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>鍒囨崲鏁版嵁妯″紡锛岃瀵熶笉鍚岄棶棰樺湪4绉嶈瘖鏂浘涓殑琛ㄧ幇</li>
          <li>鑹ソ妯″瀷锛氭墍鏈夊浘閮芥樉绀虹悊鎯虫ā寮?/li>
          <li>鏈夐棶棰樼殑妯″瀷锛氳嚦灏戜竴绉嶅浘浼氭樉绀哄紓甯?/li>
          <li>瀹為檯搴旂敤锛氬悓鏃舵煡鐪嬪涓瘖鏂浘锛岀患鍚堝垽鏂?/li>
        </ul>
      </div>
    </div>
  );
}
