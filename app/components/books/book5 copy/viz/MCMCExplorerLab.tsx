'use client';
import { useState, useEffect, useRef } from 'react';

interface Sample {
  theta: number;
  accepted: boolean;
  step: number;
}

export default function MCMCExplorerLab() {
  const [sigma, setSigma] = useState<number>(1.0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [samples, setSamples] = useState<Sample[]>([{ theta: 0, accepted: true, step: 0 }]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [burnIn, setBurnIn] = useState<number>(100);
  const [showBurnIn, setShowBurnIn] = useState<boolean>(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 鐩爣鍒嗗竷锛氭爣鍑嗘鎬?N(0,1)
  const targetPDF = (theta: number) => {
    return Math.exp(-theta * theta / 2) / Math.sqrt(2 * Math.PI);
  };

  // MH绠楁硶鍗曟
  const mcmcStep = () => {
    const current = samples[samples.length - 1].theta;
    
    // 鎻愯锛氶殢鏈烘父璧?
    const proposal = current + (Math.random() - 0.5) * 2 * sigma;
    
    // 璁＄畻鎺ュ彈姒傜巼
    const ratio = targetPDF(proposal) / targetPDF(current);
    const alpha = Math.min(1, ratio);
    
    // 鎺ュ彈/鎷掔粷
    const u = Math.random();
    const accepted = u < alpha;
    const newTheta = accepted ? proposal : current;
    
    const newSample: Sample = {
      theta: newTheta,
      accepted: accepted,
      step: currentStep + 1
    };
    
    setSamples(prev => [...prev, newSample]);
    setCurrentStep(prev => prev + 1);
  };

  // 鑷姩杩愯
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (currentStep < 1000) {
          mcmcStep();
        } else {
          setIsRunning(false);
        }
      }, 50);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, currentStep]);

  // 閲嶇疆
  const handleReset = () => {
    setIsRunning(false);
    setSamples([{ theta: 0, accepted: true, step: 0 }]);
    setCurrentStep(0);
  };

  // 璁＄畻鎺ュ彈鐜?
  const acceptanceRate = samples.filter(s => s.accepted).length / Math.max(1, samples.length);
  
  // 鏈夋晥鏍锋湰锛堝幓闄urn-in锛?
  const effectiveSamples = samples.filter(s => s.step >= burnIn);
  
  // 鐩存柟鍥炬暟鎹?
  const histogramBins = 40;
  const histogramRange = 4;
  const histogram = new Array(histogramBins).fill(0);
  effectiveSamples.forEach(s => {
    const binIndex = Math.floor(((s.theta + histogramRange) / (2 * histogramRange)) * histogramBins);
    if (binIndex >= 0 && binIndex < histogramBins) {
      histogram[binIndex]++;
    }
  });
  const maxCount = Math.max(...histogram, 1);

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 border-2 border-cyan-200 shadow-lg">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <span className="text-3xl">馃敩</span>
          MCMC鎺㈢储瀹為獙瀹?MCMC Explorer Lab
        </h3>
        <p className="text-slate-600 mt-2">瀹炴椂妯℃嫙Metropolis-Hastings绠楁硶锛岃瀵熼噰鏍疯繃绋?/p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-5 shadow-md mb-6">
        <h4 className="font-bold text-slate-700 mb-4">鎺у埗闈㈡澘</h4>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* 姝ラ暱鎺у埗 */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              鎻愯鍒嗗竷姝ラ暱 蟽 = {sigma.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={sigma}
              onChange={(e) => setSigma(Number(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
              disabled={isRunning}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.1锛堝皬姝ラ暱锛?/span>
              <span>3.0锛堝ぇ姝ラ暱锛?/span>
            </div>
          </div>

          {/* Burn-in鎺у埗 */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Burn-in鏈?= {burnIn}
            </label>
            <input
              type="range"
              min="0"
              max="500"
              step="50"
              value={burnIn}
              onChange={(e) => setBurnIn(Number(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer"
              disabled={isRunning}
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0</span>
              <span>500</span>
            </div>
          </div>
        </div>

        {/* 鎸夐挳缁?*/}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setIsRunning(!isRunning)}
            disabled={currentStep >= 1000}
            className={`flex-1 px-4 py-2 rounded-lg font-bold text-white transition-colors ${
              isRunning
                ? 'bg-red-500 hover:bg-red-600'
                : currentStep >= 1000
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isRunning ? '鈴革笍 鏆傚仠' : currentStep >= 1000 ? '鉁?瀹屾垚' : '鈻讹笍 寮€濮?缁х画'}
          </button>
          
          <button
            onClick={mcmcStep}
            disabled={isRunning || currentStep >= 1000}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
          >
            鉃★笍 鍗曟
          </button>
          
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
          >
            馃攧 閲嶇疆
          </button>
          
          <button
            onClick={() => setShowBurnIn(!showBurnIn)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showBurnIn
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-white text-orange-500 border-2 border-orange-500 hover:bg-orange-50'
            }`}
          >
            {showBurnIn ? '闅愯棌' : '鏄剧ず'} Burn-in
          </button>
        </div>
      </div>

      {/* 缁熻淇℃伅 */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
          <div className="text-sm text-blue-600 mb-1">褰撳墠姝ユ暟</div>
          <div className="text-2xl font-bold text-blue-800">{currentStep}</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
          <div className="text-sm text-green-600 mb-1">鎺ュ彈鐜?/div>
          <div className="text-2xl font-bold text-green-800">{(acceptanceRate * 100).toFixed(1)}%</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
          <div className="text-sm text-purple-600 mb-1">褰撳墠浣嶇疆 胃</div>
          <div className="text-2xl font-bold text-purple-800">
            {samples[samples.length - 1].theta.toFixed(3)}
          </div>
        </div>
        
        <div className="bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
          <div className="text-sm text-orange-600 mb-1">鏈夋晥鏍锋湰鏁?/div>
          <div className="text-2xl font-bold text-orange-800">{effectiveSamples.length}</div>
        </div>
      </div>

      {/* 鍙鍖栧尯鍩?*/}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 杞ㄨ抗鍥?*/}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-slate-700 mb-3">杞ㄨ抗鍥?(Trace Plot)</h4>
          
          <svg viewBox="0 0 400 300" className="w-full h-auto border border-slate-200 rounded">
            {/* 鍧愭爣杞?*/}
            <line x1="40" y1="250" x2="380" y2="250" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="40" y1="250" x2="40" y2="30" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* 鏍囩 */}
            <text x="210" y="285" fill="#475569" fontSize="12" textAnchor="middle">杩唬姝ユ暟</text>
            <text x="15" y="140" fill="#475569" fontSize="12" transform="rotate(-90 15 140)">胃 鍊?/text>
            
            {/* Burn-in鍖哄煙 */}
            {showBurnIn && burnIn > 0 && (
              <rect
                x="40"
                y="30"
                width={Math.min((burnIn / 1000) * 340, 340)}
                height="220"
                fill="#fed7aa"
                opacity="0.3"
              />
            )}
            
            {/* 杞ㄨ抗绾?*/}
            {samples.slice(0, -1).map((sample, i) => {
              if (i === 0) return null;
              const x1 = 40 + ((samples[i-1].step / 1000) * 340);
              const y1 = 250 - ((samples[i-1].theta + 4) / 8) * 220;
              const x2 = 40 + ((sample.step / 1000) * 340);
              const y2 = 250 - ((sample.theta + 4) / 8) * 220;
              
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={Math.max(30, Math.min(250, y1))}
                  x2={x2}
                  y2={Math.max(30, Math.min(250, y2))}
                  stroke={sample.accepted ? '#3b82f6' : '#ef4444'}
                  strokeWidth="1"
                  opacity="0.6"
                />
              );
            })}
            
            {/* 褰撳墠鐐?*/}
            {currentStep > 0 && (
              <circle
                cx={40 + ((currentStep / 1000) * 340)}
                cy={250 - ((samples[samples.length - 1].theta + 4) / 8) * 220}
                r="4"
                fill="#8b5cf6"
                stroke="white"
                strokeWidth="2"
              />
            )}
          </svg>
          
          <div className="mt-3 flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-500"></div>
              <span>鎺ュ彈</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-red-500"></div>
              <span>鎷掔粷</span>
            </div>
            {showBurnIn && (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-300 opacity-50"></div>
                <span>Burn-in鏈?/span>
              </div>
            )}
          </div>
        </div>

        {/* 鐩存柟鍥?*/}
        <div className="bg-white rounded-xl p-5 shadow-md">
          <h4 className="font-bold text-slate-700 mb-3">鏍锋湰鍒嗗竷 (鍘婚櫎Burn-in)</h4>
          
          <svg viewBox="0 0 400 300" className="w-full h-auto border border-slate-200 rounded">
            {/* 鍧愭爣杞?*/}
            <line x1="40" y1="250" x2="380" y2="250" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="40" y1="250" x2="40" y2="30" stroke="#cbd5e1" strokeWidth="2" />
            
            {/* 鏍囩 */}
            <text x="210" y="285" fill="#475569" fontSize="12" textAnchor="middle">胃 鍊?/text>
            <text x="15" y="140" fill="#475569" fontSize="12" transform="rotate(-90 15 140)">棰戞暟</text>
            
            {/* 鐩爣PDF锛堟爣鍑嗘鎬侊級 */}
            {Array.from({ length: 100 }).map((_, i) => {
              const theta = -histogramRange + (i / 99) * 2 * histogramRange;
              const pdf = targetPDF(theta);
              const x = 40 + ((theta + histogramRange) / (2 * histogramRange)) * 340;
              const y = 250 - (pdf / 0.4) * 220;
              
              if (i === 0) return null;
              const thetaPrev = -histogramRange + ((i-1) / 99) * 2 * histogramRange;
              const pdfPrev = targetPDF(thetaPrev);
              const xPrev = 40 + ((thetaPrev + histogramRange) / (2 * histogramRange)) * 340;
              const yPrev = 250 - (pdfPrev / 0.4) * 220;
              
              return (
                <line
                  key={i}
                  x1={xPrev}
                  y1={yPrev}
                  x2={x}
                  y2={y}
                  stroke="#ef4444"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
              );
            })}
            
            {/* 鐩存柟鍥炬煴 */}
            {histogram.map((count, i) => {
              const x = 40 + (i / histogramBins) * 340;
              const barWidth = 340 / histogramBins;
              const height = (count / maxCount) * 220;
              
              return (
                <rect
                  key={i}
                  x={x}
                  y={250 - height}
                  width={barWidth - 1}
                  height={height}
                  fill="#3b82f6"
                  opacity="0.6"
                />
              );
            })}
          </svg>
          
          <div className="mt-3 flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 opacity-60"></div>
              <span>MCMC鏍锋湰</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-red-500" style={{ borderTop: '2px dashed #ef4444' }}></div>
              <span>鐩爣鍒嗗竷N(0,1)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 鎺㈢储寤鸿 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-l-4 border-blue-500">
        <div className="flex items-start gap-2">
          <span className="text-xl">馃挕</span>
          <div>
            <div className="font-bold text-blue-800 mb-1 text-sm">鎺㈢储寤鸿</div>
            <ul className="text-blue-900 text-xs space-y-1">
              <li>鈥?灏濊瘯涓嶅悓鐨勏冨€硷細瑙傚療姝ラ暱濡備綍褰卞搷鎺ュ彈鐜囧拰鏀舵暃閫熷害</li>
              <li>鈥?蟽澶皬锛氭帴鍙楃巼楂樹絾鎺㈢储鎱紙灏忕姝ワ級</li>
              <li>鈥?蟽澶ぇ锛氭帴鍙楃巼浣庝笖鏀舵暃鎱紙涔辫烦锛?/li>
              <li>鈥?鏈€浼樝冿細鎺ュ彈鐜囩害40%-60%锛堢粡楠屾硶鍒欙級</li>
              <li>鈥?瑙傚療burn-in鏈燂細鍓嶆湡鏍锋湰涓嶄唬琛ㄧ洰鏍囧垎甯?/li>
              <li>鈥?妫€鏌ョ洿鏂瑰浘锛氫笌绾㈣壊铏氱嚎锛堢洰鏍嘝DF锛夋槸鍚﹀惢鍚堬紵</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
