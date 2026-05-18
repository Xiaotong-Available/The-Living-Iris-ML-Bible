'use client';
import { useState, useMemo } from 'react';

export default function EvidenceFactorPlay() {
  const [bandwidth, setBandwidth] = useState(0.3);
  const [showJoint1, setShowJoint1] = useState(true);
  const [showJoint2, setShowJoint2] = useState(true);
  const [showJoint3, setShowJoint3] = useState(true);
  const [showEvidence, setShowEvidence] = useState(true);

  // Simulate iris sepal length data
  const irisData = useMemo(() => {
    const c1: number[] = [];
    const c2: number[] = [];
    const c3: number[] = [];
    
    for (let i = 0; i < 50; i++) {
      c1.push(4.5 + Math.random() * 1.0);
      c2.push(5.4 + Math.random() * 1.0);
      c3.push(6.1 + Math.random() * 1.0);
    }
    
    return { c1, c2, c3 };
  }, []);

  // Gaussian kernel for KDE
  const gaussianKernel = (x: number, xi: number, h: number) => {
    const z = (x - xi) / h;
    return (1 / (Math.sqrt(2 * Math.PI) * h)) * Math.exp(-0.5 * z * z);
  };

  // KDE estimate
  const kdeEstimate = (x: number, data: number[], h: number) => {
    let sum = 0;
    for (const xi of data) {
      sum += gaussianKernel(x, xi, h);
    }
    return sum / data.length;
  };

  // Likelihood
  const likelihood1 = (x: number) => kdeEstimate(x, irisData.c1, bandwidth);
  const likelihood2 = (x: number) => kdeEstimate(x, irisData.c2, bandwidth);
  const likelihood3 = (x: number) => kdeEstimate(x, irisData.c3, bandwidth);

  // Prior
  const prior1 = 1 / 3;
  const prior2 = 1 / 3;
  const prior3 = 1 / 3;

  // Joint
  const joint1 = (x: number) => likelihood1(x) * prior1;
  const joint2 = (x: number) => likelihood2(x) * prior2;
  const joint3 = (x: number) => likelihood3(x) * prior3;

  // Evidence: sum of all joints
  const evidence = (x: number) => joint1(x) + joint2(x) + joint3(x);

  // Generate curve data
  const xRange = useMemo(() => {
    const points: number[] = [];
    for (let x = 4.0; x <= 8.0; x += 0.02) {
      points.push(x);
    }
    return points;
  }, []);

  const curveData = useMemo(() => {
    return xRange.map(x => ({
      x,
      j1: joint1(x),
      j2: joint2(x),
      j3: joint3(x),
      e: evidence(x),
    }));
  }, [xRange, bandwidth, irisData]);

  const maxValue = Math.max(...curveData.map(d => d.e));

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          馃攳 璇佹嵁鍥犲瓙锛氬拰鍒嗙被鏃犲叧
        </h3>
        <p className="text-sm text-slate-500">Evidence Factor: Independent of Classification</p>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">甯﹀ h</h4>
          <div>
            <label className="text-xs text-slate-600 block mb-1">
              h = {bandwidth.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="0.6"
              step="0.05"
              value={bandwidth}
              onChange={(e) => setBandwidth(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-bold text-slate-700 mb-3 text-sm">鏄剧ず閫夐」</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint1} onChange={(e) => setShowJoint1(e.target.checked)} className="w-3 h-3" />
              <span>鑱斿悎 C鈧?/span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint2} onChange={(e) => setShowJoint2(e.target.checked)} className="w-3 h-3" />
              <span>鑱斿悎 C鈧?/span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showJoint3} onChange={(e) => setShowJoint3(e.target.checked)} className="w-3 h-3" />
              <span>鑱斿悎 C鈧?/span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showEvidence} onChange={(e) => setShowEvidence(e.target.checked)} className="w-3 h-3" />
              <span>璇佹嵁鍥犲瓙</span>
            </label>
          </div>
        </div>
      </div>

      {/* Formula */}
      <div className="mb-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-4 border-2 border-amber-300">
        <h4 className="font-bold text-amber-800 mb-3 text-sm">馃搻 鍏紡5-6锛氳瘉鎹洜瀛愯绠楋紙鍏ㄦ鐜囧畾鐞嗭級</h4>
        <div className="bg-white rounded-lg p-4">
          <div className="font-mono text-center text-sm mb-3">
            f<sub>X</sub>(x) = 危<sub>k=1</sub><sup>3</sup> f<sub>X,Y</sub>(x,C<sub>k</sub>)
          </div>
          <div className="text-center text-xs text-amber-700 mb-3">
            灞曞紑涓猴細
          </div>
          <div className="font-mono text-center text-xs bg-amber-50 rounded p-3">
            f<sub>X</sub>(x) = f<sub>X,Y</sub>(x,C鈧? + f<sub>X,Y</sub>(x,C鈧? + f<sub>X,Y</sub>(x,C鈧?
          </div>
          <div className="mt-3 text-xs text-center text-amber-700">
            璇佹嵁鍥犲瓙 = 涓変釜鑱斿悎姒傜巼涔嬪拰
          </div>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h4 className="font-bold text-slate-700 mb-4 text-center">
          鍥?锛氬彔鍔犺仈鍚堟鐜囨洸绾匡紝浼扮畻璇佹嵁鍥犲瓙姒傜巼瀵嗗害鍑芥暟
        </h4>
        
        <svg width="100%" height="450" viewBox="0 0 700 450" preserveAspectRatio="xMidYMid meet">
          <defs>
            <pattern id="grid-evidence" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f0f0f0" strokeWidth="0.5"/>
            </pattern>
            <linearGradient id="gradient-evidence" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          <rect width="700" height="450" fill="url(#grid-evidence)" />
          
          {/* Axes */}
          <line x1="60" y1="400" x2="660" y2="400" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="400" stroke="#475569" strokeWidth="2" />
          
          {/* Joint curves */}
          {showJoint1 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j1 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#ef4444"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {showJoint2 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j2 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#10b981"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {showJoint3 && (
            <path
              d={curveData.map((d, i) => {
                const x = 60 + ((d.x - 4) / 4) * 600;
                const y = 400 - (d.j3 / maxValue) * 350;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              stroke="#8b5cf6"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          )}
          
          {/* Evidence curve with fill */}
          {showEvidence && (
            <>
              <path
                d={`M 60 400 ${curveData.map((d, i) => {
                  const x = 60 + ((d.x - 4) / 4) * 600;
                  const y = 400 - (d.e / maxValue) * 350;
                  return `L ${x} ${y}`;
                }).join(' ')} L 660 400 Z`}
                fill="url(#gradient-evidence)"
              />
              <path
                d={curveData.map((d, i) => {
                  const x = 60 + ((d.x - 4) / 4) * 600;
                  const y = 400 - (d.e / maxValue) * 350;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                stroke="#f59e0b"
                strokeWidth="4"
                fill="none"
              />
            </>
          )}
          
          {/* Labels */}
          <text x="360" y="435" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold">
            Sepal length, x (cm)
          </text>
          <text x="25" y="215" fontSize="13" fill="#64748b" textAnchor="middle" fontWeight="bold" transform="rotate(-90 25 215)">
            PDF
          </text>
          
          {/* X-axis ticks */}
          {[4, 5, 6, 7, 8].map(val => {
            const x = 60 + ((val - 4) / 4) * 600;
            return (
              <g key={`x-${val}`}>
                <line x1={x} y1="400" x2={x} y2="408" stroke="#475569" strokeWidth="1" />
                <text x={x} y="423" fontSize="11" fill="#64748b" textAnchor="middle">{val}</text>
              </g>
            );
          })}
          
          {/* Legend */}
          <g transform="translate(500, 50)">
            <text x="0" y="0" fontSize="11" fill="#64748b" fontWeight="bold">鏇茬嚎:</text>
            {showJoint1 && (
              <>
                <line x1="0" y1="18" x2="30" y2="18" stroke="#ef4444" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="22" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C鈧?</text>
              </>
            )}
            {showJoint2 && (
              <>
                <line x1="0" y1="35" x2="30" y2="35" stroke="#10b981" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="39" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C鈧?</text>
              </>
            )}
            {showJoint3 && (
              <>
                <line x1="0" y1="52" x2="30" y2="52" stroke="#8b5cf6" strokeWidth="2" opacity="0.6"/>
                <text x="35" y="56" fontSize="10" fill="#64748b">f<tspan fontSize="8" baselineShift="sub">X,Y</tspan>(x,C鈧?</text>
              </>
            )}
            {showEvidence && (
              <>
                <line x1="0" y1="72" x2="30" y2="72" stroke="#f59e0b" strokeWidth="4"/>
                <text x="35" y="76" fontSize="10" fill="#f59e0b" fontWeight="bold">f<tspan fontSize="8" baselineShift="sub">X</tspan>(x) Evidence</text>
              </>
            )}
          </g>
          
          {/* Annotations */}
          <text x="150" y="80" fontSize="11" fill="#ef4444" opacity="0.8">
            鑱斿悎C鈧?
          </text>
          <text x="350" y="120" fontSize="11" fill="#10b981" opacity="0.8">
            鑱斿悎C鈧?
          </text>
          <text x="550" y="100" fontSize="11" fill="#8b5cf6" opacity="0.8">
            鑱斿悎C鈧?
          </text>
          {showEvidence && (
            <text x="320" y="180" fontSize="13" fill="#f59e0b" fontWeight="bold">
              璇佹嵁鍥犲瓙 = 涓夋潯鏇茬嚎鍙犲姞
            </text>
          )}
          
          {/* Area annotation */}
          {showEvidence && (
            <text x="580" y="350" fontSize="10" fill="#f59e0b" fontWeight="bold">
              Area = 1
            </text>
          )}
        </svg>
      </div>

      {/* Key Insights */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-200">
          <div className="font-bold text-amber-800 mb-2 text-sm">璇佹嵁鍥犲瓙瀹氫箟</div>
          <div className="text-xs text-amber-700 space-y-1">
            鈥?<strong>杈圭紭姒傜巼瀵嗗害鍑芥暟</strong><br/>
            鈥?X鐨勮竟缂楶DF锛宖<sub>X</sub>(x)<br/>
            鈥?<strong>鍜屽垎绫绘棤鍏?/strong><br/>
            鈥?浠呬唬琛ㄨ姳钀奸暱搴︾殑鍒嗗竷
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
          <div className="font-bold text-orange-800 mb-2 text-sm">鍏ㄦ鐜囧畾鐞?/div>
          <div className="text-xs text-orange-700 space-y-1">
            鈥?C鈧併€丆鈧傘€丆鈧冧笉鐩稿鍒嗙被<br/>
            鈥?瀵规牱鏈┖闂次╁舰鎴愬垎鍓?br/>
            鈥?f<sub>X</sub>(x) = 危 f<sub>X,Y</sub>(x,C<sub>k</sub>)<br/>
            鈥?涓夋潯鑱斿悎鏇茬嚎鐩稿姞
          </div>
        </div>
      </div>

      {/* Properties */}
      <div className="mt-6 bg-white rounded-lg p-4 border-2 border-amber-300">
        <div className="font-bold text-slate-700 mb-2 text-sm">馃搳 璇佹嵁鍥犲瓙鐨勬€ц川</div>
        <div className="text-sm text-slate-600 space-y-2">
          <div className="bg-amber-50 rounded p-3">
            <strong>1. 鏄鐜囧瘑搴﹀嚱鏁?/strong><br/>
            f<sub>X</sub>(x) 涔熸槸PDF锛屾弿杩版墍鏈夐涪灏捐姳锛堜笉鍒嗙被锛夌殑鑺辫惣闀垮害鍒嗗竷
          </div>
          <div className="bg-orange-50 rounded p-3">
            <strong>2. 闈㈢Н涓?</strong><br/>
            鈭?f<sub>X</sub>(x)dx = 1锛堟墍鏈夋鐜囧瘑搴︾殑鎬诲拰锛?
          </div>
          <div className="bg-amber-50 rounded p-3">
            <strong>3. 褰掍竴鍖栧洜瀛?/strong><br/>
            鍦ㄨ礉鍙舵柉鍏紡涓紝f<sub>X</sub>(x)瀵硅仈鍚堟鐜囪繘琛屽綊涓€鍖栵紝寰楀埌鍚庨獙姒傜巼
          </div>
          <div className="bg-orange-50 rounded p-3">
            <strong>4. 涓庡垎绫绘棤鍏?/strong><br/>
            璇佹嵁鍥犲瓙瀵规墍鏈夌被鍒獵<sub>k</sub>閮界浉鍚岋紝鍥犳鍦╝rgmax鎿嶄綔鏃跺彲浠ュ拷鐣?
          </div>
        </div>
      </div>

      {/* Formula Box */}
      <div className="mt-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border-2 border-cyan-300">
        <div className="font-bold text-cyan-800 mb-2 text-sm">馃敆 涓庡叏姒傜巼瀹氱悊鐨勫叧绯?/div>
        <div className="bg-white rounded p-3 text-xs text-cyan-700">
          <strong>鍏ㄦ鐜囧畾鐞嗭細</strong><br/>
          濡傛灉 C鈧併€丆鈧傘€丆鈧?鏄牱鏈┖闂?惟 鐨勪竴涓垎鍓诧紙浜掍笉鐩稿涓斿畬澶囷級锛屽垯锛?br/>
          <div className="font-mono text-center my-2 text-sm">
            f<sub>X</sub>(x) = 危<sub>k=1</sub><sup>3</sup> f<sub>X,Y</sub>(x,C<sub>k</sub>) = 危<sub>k=1</sub><sup>3</sup> [f<sub>X|Y</sub>(x|C<sub>k</sub>) 路 p<sub>Y</sub>(C<sub>k</sub>)]
          </div>
          <div className="text-center">
            涔熷氨鏄锛?strong>浼肩劧姒傜巼</strong>鍜?strong>鍏堥獙姒傜巼</strong>鍙互鐢ㄦ潵浼扮畻<strong>璇佹嵁鍥犲瓙</strong>銆?
          </div>
        </div>
      </div>
    </div>
  );
}
