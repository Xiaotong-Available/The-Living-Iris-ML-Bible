'use client';
import React, { useState, useMemo } from 'react';

export default function DataMatrixOperations() {
  const [n, setN] = useState(6);
  const [D, setD] = useState(3);
  const [showOperation, setShowOperation] = useState<'original' | 'center' | 'standardize' | 'gram' | 'covariance' | 'correlation'>('original');

  const data = useMemo(() => {
    const result = [];
    for (let i = 0; i < n; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        row.push(Math.sin(i * 0.5 + j) * 2 + Math.cos(i + j * 0.3) * 3 + (j + 1) * 2);
      }
      result.push(row);
    }
    return result;
  }, [n, D]);

  const centroid = useMemo(() => {
    const result = [];
    for (let j = 0; j < D; j++) {
      let sum = 0;
      for (let i = 0; i < n; i++) {
        sum += data[i][j];
      }
      result.push(sum / n);
    }
    return result;
  }, [data, n, D]);

  const centeredData = useMemo(() => {
    return data.map(row => row.map((val, j) => val - centroid[j]));
  }, [data, centroid]);

  const stdDev = useMemo(() => {
    return centroid.map((_, j) => {
      const variance = data.reduce((sum, row) => sum + Math.pow(row[j] - centroid[j], 2), 0) / (n - 1);
      return Math.sqrt(variance);
    });
  }, [data, centroid, n]);

  const standardizedData = useMemo(() => {
    return data.map(row => row.map((val, j) => (val - centroid[j]) / stdDev[j]));
  }, [data, centroid, stdDev]);

  const gramMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) {
          sum += data[k][i] * data[k][j];
        }
        row.push(sum);
      }
      result.push(row);
    }
    return result;
  }, [data, n, D]);

  const covarianceMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) {
          sum += (data[k][i] - centroid[i]) * (data[k][j] - centroid[j]);
        }
        row.push(sum / (n - 1));
      }
      result.push(row);
    }
    return result;
  }, [data, centroid, n, D]);

  const correlationMatrix = useMemo(() => {
    const result = [];
    for (let i = 0; i < D; i++) {
      const row = [];
      for (let j = 0; j < D; j++) {
        row.push(covarianceMatrix[i][j] / (stdDev[i] * stdDev[j]));
      }
      result.push(row);
    }
    return result;
  }, [covarianceMatrix, stdDev, D]);

  const getDisplayMatrix = () => {
    switch (showOperation) {
      case 'original': return data;
      case 'center': return centeredData;
      case 'standardize': return standardizedData;
      case 'gram': return gramMatrix;
      case 'covariance': return covarianceMatrix;
      case 'correlation': return correlationMatrix;
    }
  };

  const displayMatrix = getDisplayMatrix();
  const isSquare = showOperation === 'gram' || showOperation === 'covariance' || showOperation === 'correlation';

  const getColor = (value: number) => {
    if (showOperation === 'correlation') {
      const intensity = Math.abs(value);
      return value > 0 
        ? `rgba(239, 68, 68, ${intensity})` 
        : `rgba(59, 130, 246, ${intensity})`;
    }
    const max = Math.max(...displayMatrix.flat().map(v => Math.abs(v)));
    const normalized = value / max;
    if (normalized > 0) {
      return `rgba(239, 68, 68, ${Math.abs(normalized) * 0.7})`;
    } else {
      return `rgba(59, 130, 246, ${Math.abs(normalized) * 0.7})`;
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          馃搳 鏁版嵁鐭╅樀鎿嶄綔婕旂ず
        </h3>
        <p className="text-sm text-slate-600">
          浜や簰寮忔帰绱㈡暟鎹煩闃电殑鍚勭鎿嶄綔
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            鏍锋湰鏁?n
          </label>
          <input
            type="range"
            min="4"
            max="10"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            n = {n}
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-3">
          <label className="text-xs font-medium text-slate-700 block mb-1">
            鐗瑰緛鏁?D
          </label>
          <input
            type="range"
            min="2"
            max="5"
            value={D}
            onChange={(e) => setD(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded"
          />
          <div className="text-center mt-1 text-sm font-bold text-slate-700">
            D = {D}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        {[
          { key: 'original', label: '鍘熷鏁版嵁', desc: 'X', color: 'gray' },
          { key: 'center', label: '涓績鍖?, desc: 'X - 渭', color: 'blue' },
          { key: 'standardize', label: '鏍囧噯鍖?, desc: '(X-渭)/蟽', color: 'green' },
          { key: 'gram', label: '鏍兼媺濮嗙煩闃?, desc: 'X岬€X', color: 'purple' },
          { key: 'covariance', label: '鍗忔柟宸?, desc: '危', color: 'orange' },
          { key: 'correlation', label: '鐩稿叧绯绘暟', desc: '蟻', color: 'red' }
        ].map(({ key, label, desc, color }) => (
          <button
            key={key}
            onClick={() => setShowOperation(key as any)}
            className={`py-2 px-2 rounded-lg text-xs font-medium transition-all ${
              showOperation === key
                ? color === 'gray' ? 'bg-gray-500 text-white shadow-md' :
                  color === 'blue' ? 'bg-blue-500 text-white shadow-md' :
                  color === 'green' ? 'bg-green-500 text-white shadow-md' :
                  color === 'purple' ? 'bg-purple-500 text-white shadow-md' :
                  color === 'orange' ? 'bg-orange-500 text-white shadow-md' :
                  'bg-red-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="font-bold">{label}</div>
            <div className="text-xs opacity-75">{desc}</div>
          </button>
        ))}
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-4 overflow-x-auto">
        <div className="flex justify-center">
          <table className="border-collapse">
            <tbody>
              {displayMatrix.map((row, i) => (
                <tr key={i}>
                  {row.map((val, j) => (
                    <td
                      key={j}
                      className="border border-slate-300 px-2 py-1 text-center font-mono text-xs"
                      style={{ 
                        backgroundColor: getColor(val),
                        minWidth: '50px'
                      }}
                    >
                      {val.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-slate-600 text-center mt-2">
          鐭╅樀褰㈢姸: {displayMatrix.length} 脳 {displayMatrix[0].length}
          {isSquare && ' (鏂归樀)'}
        </div>
      </div>

      <div className={`rounded-xl p-4 ${
        showOperation === 'original' ? 'bg-gray-50 border border-gray-200' :
        showOperation === 'center' ? 'bg-blue-50 border border-blue-200' :
        showOperation === 'standardize' ? 'bg-green-50 border border-green-200' :
        showOperation === 'gram' ? 'bg-purple-50 border border-purple-200' :
        showOperation === 'covariance' ? 'bg-orange-50 border border-orange-200' :
        'bg-red-50 border border-red-200'
      }`}>
        <h4 className="font-bold mb-2 text-slate-800">
          {showOperation === 'original' && '馃搵 鍘熷鏁版嵁鐭╅樀 X'}
          {showOperation === 'center' && '馃幆 涓績鍖栨暟鎹?}
          {showOperation === 'standardize' && '馃搹 鏍囧噯鍖栨暟鎹?}
          {showOperation === 'gram' && '馃敺 鏍兼媺濮嗙煩闃?X岬€X'}
          {showOperation === 'covariance' && '馃搳 鍗忔柟宸煩闃?危'}
          {showOperation === 'correlation' && '馃敆 鐩稿叧绯绘暟鐭╅樀 蟻'}
        </h4>
        <div className="text-sm text-slate-700 space-y-1">
          {showOperation === 'original' && (
            <>
              <p>鈥?鏁版嵁鐭╅樀 X 鐨勫舰鐘朵负 n脳D = {n}脳{D}</p>
              <p>鈥?姣忎竴琛屼唬琛ㄤ竴涓牱鏈紝姣忎竴鍒椾唬琛ㄤ竴涓壒寰?/p>
              <p>鈥?璐ㄥ績 渭 = [{centroid.map(v => v.toFixed(2)).join(', ')}]</p>
            </>
          )}
          {showOperation === 'center' && (
            <>
              <p>鈥?涓績鍖栵細姣忎釜鐗瑰緛鍑忓幓璇ョ壒寰佺殑鍧囧€?/p>
              <p>鈥?X_centered = X - 渭</p>
              <p>鈥?涓績鍖栧悗鐨勬暟鎹川蹇冧负 [0, 0, ...]</p>
            </>
          )}
          {showOperation === 'standardize' && (
            <>
              <p>鈥?鏍囧噯鍖栵細(X - 渭) / 蟽</p>
              <p>鈥?鏍囧噯宸?蟽 = [{stdDev.map(v => v.toFixed(2)).join(', ')}]</p>
              <p>鈥?鏍囧噯鍖栧悗锛氬潎鍊间负0锛屾爣鍑嗗樊涓?</p>
            </>
          )}
          {showOperation === 'gram' && (
            <>
              <p>鈥?鏍兼媺濮嗙煩闃?G = X岬€X锛屽舰鐘朵负 D脳D = {D}脳{D}</p>
              <p>鈥?瀵硅鍏冪礌 G岬⑨耽 = 鐗瑰緛i鐨勫钩鏂瑰拰</p>
              <p>鈥?闈炲瑙掑厓绱?G岬⑩奔 = 鐗瑰緛i鍜宩鐨勫唴绉?/p>
            </>
          )}
          {showOperation === 'covariance' && (
            <>
              <p>鈥?鍗忔柟宸煩闃?危 = (X-渭)岬€(X-渭) / (n-1)</p>
              <p>鈥?瀵硅鍏冪礌 危岬⑨耽 = 鐗瑰緛i鐨勬柟宸?/p>
              <p>鈥?闈炲瑙掑厓绱?危岬⑩奔 = 鐗瑰緛i鍜宩鐨勫崗鏂瑰樊</p>
              <p>鈥?瀵圭О鐭╅樀銆佸崐姝ｅ畾</p>
            </>
          )}
          {showOperation === 'correlation' && (
            <>
              <p>鈥?鐩稿叧绯绘暟 蟻岬⑩奔 = 危岬⑩奔 / (蟽岬?脳 蟽獗?</p>
              <p>鈥?鍙栧€艰寖鍥达細-1 鈮?蟻岬⑩奔 鈮?1</p>
              <p>鈥?瀵硅鍏冪礌鎭掍负1锛堣嚜鐩稿叧锛?/p>
              <p>鈥?绾㈣壊=姝ｇ浉鍏筹紝钃濊壊=璐熺浉鍏?/p>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">
        <p>馃挕 <strong>鎿嶄綔鎻愮ず</strong>锛?/p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>璋冩暣鏍锋湰鏁板拰鐗瑰緛鏁拌瀵熺煩闃靛舰鐘跺彉鍖?/li>
          <li>鍒囨崲涓嶅悓鎿嶄綔鏌ョ湅鍚勭鐭╅樀璁＄畻缁撴灉</li>
          <li>棰滆壊娣辨祬浠ｈ〃鏁板€煎ぇ灏忥紝绾㈣壊涓烘鍊硷紝钃濊壊涓鸿礋鍊?/li>
        </ul>
      </div>
    </div>
  );
}
