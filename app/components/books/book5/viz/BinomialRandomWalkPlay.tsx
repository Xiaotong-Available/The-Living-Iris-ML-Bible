'use client';
import { useState, useEffect } from 'react';

export default function BinomialRandomWalkPlay() {
  const [probability, setProbability] = useState(0.5);
  const [pathCount, setPathCount] = useState(100);
  const [steps, setSteps] = useState(20);
  const [paths, setPaths] = useState<number[][]>([]);
  const [distribution, setDistribution] = useState<{[key: number]: number}>({});
  
  // Generate random walks
  const generatePaths = () => {
    const newPaths: number[][] = [];
    const endPositions: {[key: number]: number} = {};
    
    for (let i = 0; i < pathCount; i++) {
      const path = [0]; // Start at position 0
      let position = 0;
      
      for (let step = 0; step < steps; step++) {
        // Random decision: up (1) or down (-1)
        const goUp = Math.random() < probability;
        position += goUp ? 1 : -1;
        path.push(position);
      }
      
      newPaths.push(path);
      
      // Count end position
      endPositions[position] = (endPositions[position] || 0) + 1;
    }
    
    setPaths(newPaths);
    setDistribution(endPositions);
  };
  
  useEffect(() => {
    generatePaths();
  }, [probability, pathCount, steps]);
  
  // Calculate statistics
  const endPositions = paths.map(path => path[path.length - 1]);
  const avgPosition = endPositions.reduce((sum, pos) => sum + pos, 0) / endPositions.length;
  const minPos = Math.min(...endPositions);
  const maxPos = Math.max(...endPositions);
  
  // Get distribution for histogram
  const distributionData = Object.entries(distribution).map(([pos, count]) => ({
    position: parseInt(pos),
    count,
    probability: count / pathCount
  })).sort((a, b) => a.position - b.position);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🌲 二项分布随机漫步
        </h3>
        <p className="text-sm text-slate-500">Binomial Random Walk on Binary Tree</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">向上概率 p</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                p = {probability.toFixed(1)}
              </label>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.1"
                value={probability}
                onChange={(e) => setProbability(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2">
                {[0.4, 0.5, 0.6].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProbability(p)}
                    className={`px-2 py-1 rounded text-xs ${
                      probability === p
                        ? 'bg-blue-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {p.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">路径数量 n</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                n = {pathCount.toLocaleString()}
              </label>
              <input
                type="range"
                min="10"
                max="5000"
                step="10"
                value={pathCount}
                onChange={(e) => setPathCount(Number(e.target.value))}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2">
                {[50, 100, 5000].map((n) => (
                  <button
                    key={n}
                    onClick={() => setPathCount(n)}
                    className={`px-2 py-1 rounded text-xs ${
                      pathCount === n
                        ? 'bg-indigo-500 text-white font-semibold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {n.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">步数</h4>
            <div className="space-y-2">
              <label className="text-xs text-slate-600 block">
                步数 = {steps}
              </label>
              <input
                type="range"
                min="10"
                max="50"
                step="1"
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <button
            onClick={generatePaths}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition"
          >
            🔄 重新模拟
          </button>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-1">
              <div><strong>平均终点：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-center">
                {avgPosition.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="font-bold text-blue-700 mb-3 text-sm">问题描述（图14）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-blue-600 space-y-2">
                  <p>
                    "鸢尾花书"《数学要素》第20章讲过在<strong>二叉树规定的网格行走</strong>的例子。
                  </p>
                  <div className="bg-blue-50 rounded p-3">
                    <strong>规则：</strong><br/>
                    登山者在二叉树始点或中间节点时，都会面临"向上"或"向下"抉择。<br/>
                    通过<strong>抛硬币</strong>来决定每一步的行走路径：<br/>
                    • 正面 → 向右上走（+1）<br/>
                    • 反面 → 向右下走（-1）
                  </div>
                </div>
              </div>
            </div>

            {/* Random Walk Paths */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-bold text-purple-700 mb-3 text-sm">随机行走路径（图15/17/19）</div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-purple-600 mb-3">
                  显示前{Math.min(20, pathCount)}条路径，当前p = {probability.toFixed(1)}
                </div>
                
                <div className="h-64 overflow-hidden relative bg-slate-50 rounded">
                  <svg width="100%" height="100%" viewBox={`0 0 ${steps + 2} ${Math.max(Math.abs(minPos), Math.abs(maxPos)) * 2 + 4}`} preserveAspectRatio="xMidYMid meet">
                    {/* Grid lines */}
                    <line x1="0" y1={Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2} x2={steps + 2} y2={Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2} stroke="#94a3b8" strokeWidth="0.05" strokeDasharray="0.2,0.2" />
                    
                    {/* Random walk paths */}
                    {paths.slice(0, 20).map((path, idx) => (
                      <polyline
                        key={idx}
                        points={path.map((pos, step) => `${step + 1},${Math.max(Math.abs(minPos), Math.abs(maxPos)) + 2 - pos}`).join(' ')}
                        fill="none"
                        stroke={`hsl(${(idx * 360) / 20}, 70%, 50%)`}
                        strokeWidth="0.1"
                        opacity="0.6"
                      />
                    ))}
                  </svg>
                </div>
                
                <div className="text-xs text-center mt-2 text-slate-500">
                  乍一看很难发现任何规律...
                </div>
              </div>
            </div>

            {/* Distribution */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-300">
              <div className="font-bold text-green-700 mb-3 text-sm">
                终点位置分布（图16/18/20）- 第{steps}步时
              </div>
              
              <div className="bg-white rounded p-4">
                <div className="text-xs text-green-600 mb-3">
                  路径数 n = {pathCount.toLocaleString()}，向上概率 p = {probability.toFixed(1)}
                </div>
                
                <div className="h-48">
                  {distributionData.length > 0 && (
                    <div className="flex items-end justify-center gap-0.5 h-full">
                      {distributionData.map((d) => (
                        <div key={d.position} className="flex flex-col items-center justify-end flex-1 max-w-8">
                          <div
                            className="bg-gradient-to-t from-green-500 to-emerald-400 w-full rounded-t"
                            style={{ height: `${(d.probability / Math.max(...distributionData.map(x => x.probability))) * 100}%` }}
                            title={`位置${d.position}: ${d.count}次 (${(d.probability * 100).toFixed(1)}%)`}
                          />
                          <div className="text-[8px] text-slate-500 mt-1">{d.position}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="text-xs text-center mt-3 text-green-700 bg-green-50 rounded p-2">
                  <strong>观察：</strong>登山者到达终点的位置呈现<strong>类似二项分布</strong>规律
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border-2 border-amber-300">
              <div className="font-bold text-amber-700 mb-3 text-sm">统计分析</div>
              
              <div className="grid md:grid-cols-4 gap-3">
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">路径数</div>
                  <div className="font-mono text-lg">{pathCount.toLocaleString()}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">平均终点</div>
                  <div className="font-mono text-lg">{avgPosition.toFixed(2)}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">最小位置</div>
                  <div className="font-mono text-lg">{minPos}</div>
                </div>
                <div className="bg-white rounded p-3 text-center">
                  <div className="text-xs text-amber-600 mb-1">最大位置</div>
                  <div className="font-mono text-lg">{maxPos}</div>
                </div>
              </div>
            </div>

            {/* Probability Analysis */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 border-2 border-indigo-300">
              <div className="font-bold text-indigo-700 mb-3 text-sm">不同概率p的影响</div>
              
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-blue-600 mb-2 text-xs">p = 0.5（图15-16）</div>
                  <div className="text-xs text-blue-600">
                    <div className="bg-blue-50 rounded p-2">
                      • 向上和向下概率相等<br/>
                      • 登山者大概率到达<strong>中部</strong><br/>
                      • 分布以0为中心对称
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-purple-600 mb-2 text-xs">p = 0.6（图17-18）</div>
                  <div className="text-xs text-purple-600">
                    <div className="bg-purple-50 rounded p-2">
                      • 向上概率更大<br/>
                      • 登山者倾向到达<strong>上方</strong><br/>
                      • 分布中心偏向正值
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded p-3">
                  <div className="font-bold text-pink-600 mb-2 text-xs">p = 0.4（图19-20）</div>
                  <div className="text-xs text-pink-600">
                    <div className="bg-pink-50 rounded p-2">
                      • 向下概率更大<br/>
                      • 登山者倾向到达<strong>下方</strong><br/>
                      • 分布中心偏向负值
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Observations */}
            <div className="bg-cyan-50 rounded-lg p-4">
              <div className="font-bold text-cyan-700 mb-3 text-sm">📊 关键观察</div>
              <div className="text-xs text-cyan-600 space-y-2">
                <div className="bg-white rounded p-3">
                  <strong>图15：</strong>若干条二叉树随机行走路径，p = 0.5<br/>
                  乍一看很难发现任何规律
                </div>
                <div className="bg-white rounded p-3">
                  <strong>图16：</strong>不断增大随机行走的路径数n<br/>
                  (a) n=50, (b) n=100, (c) n=5000<br/>
                  发现登山者到达终点的位置呈现<strong>类似二项分布</strong>规律
                </div>
                <div className="bg-white rounded p-3">
                  <strong>观察图16(c)：</strong>当p=0.5时，<br/>
                  登山者大概率会到达二叉树网格终点<strong>中部</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>核心要点：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>二叉树行走</strong> — 每步向上或向下，通过抛硬币决定</li>
          <li><strong>随机性</strong> — 单条路径看似杂乱无章</li>
          <li><strong>二项分布</strong> — 大量路径后，终点位置呈现二项分布</li>
          <li><strong>概率影响</strong> — p=0.5对称，p&gt;0.5偏上，p&lt;0.5偏下</li>
          <li><strong>大数定律</strong> — 路径数n越大，分布规律越明显</li>
          <li><strong>数学要素联系</strong> — 第20章二叉树路径问题的延伸</li>
        </ul>
      </div>
    </div>
  );
}
