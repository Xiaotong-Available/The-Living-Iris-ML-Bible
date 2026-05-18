'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type GramView = 'first' | 'second' | 'svd';

const PCAReview: React.FC = () => {
  const [gramView, setGramView] = useState<GramView>('first');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">🔄</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">从PCA说起</h3>
            <p className="text-slate-500">两个格拉姆矩阵与奇异值分解</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <p className="text-sm text-blue-900">
          <strong>📐 关键回顾：</strong>
          矩阵X有两个格拉姆矩阵：XᵀX (D×D) 和 XXᵀ (n×n)。
          两者特征值分解的结果通过SVD联系起来。KPCA的核心思路来自于第二个格拉姆矩阵XXᵀ！
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { id: 'first' as GramView, name: '第一个格拉姆矩阵', icon: '①' },
          { id: 'second' as GramView, name: '第二个格拉姆矩阵', icon: '②' },
          { id: 'svd' as GramView, name: 'SVD联系', icon: '🔗' }
        ].map((view) => (
          <button
            key={view.id}
            onClick={() => setGramView(view.id)}
            className={`px-4 py-3 rounded-lg text-left transition-all ${
              gramView === view.id
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{view.icon}</span>
              <span className="font-semibold text-sm">{view.name}</span>
            </div>
          </button>
        ))}
      </div>

      {gramView === 'first' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
            <h4 className="text-lg font-bold text-green-800 mb-4">图2：第一个格拉姆矩阵 XᵀX 特征值分解</h4>
            
            <svg width="100%" height="300" viewBox="0 0 800 300">
              {/* X矩阵 */}
              <rect x="50" y="80" width="80" height="140" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="90" y="155" textAnchor="middle" className="text-base font-bold fill-blue-700">X</text>
              <text x="90" y="235" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>

              {/* XᵀX */}
              <text x="160" y="155" textAnchor="middle" className="text-2xl fill-slate-700">→</text>
              
              <rect x="190" y="100" width="60" height="100" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" rx="4" />
              <text x="220" y="145" textAnchor="middle" className="text-sm font-bold fill-blue-700">Xᵀ</text>
              <text x="220" y="165" textAnchor="middle" className="text-xs fill-slate-600">D × n</text>
              
              <text x="270" y="155" textAnchor="middle" className="text-xl fill-slate-700">@</text>
              
              <rect x="300" y="80" width="80" height="140" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="340" y="145" textAnchor="middle" className="text-base font-bold fill-blue-700">X</text>
              <text x="340" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <text x="405" y="155" textAnchor="middle" className="text-2xl fill-slate-700">=</text>
              
              <rect x="440" y="100" width="100" height="100" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="490" y="145" textAnchor="middle" className="text-base font-bold fill-green-700">XᵀX</text>
              <text x="490" y="165" textAnchor="middle" className="text-xs fill-slate-600">D × D</text>

              {/* 特征值分解 */}
              <path d="M 490 210 L 490 240" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowPurple)" />
              <text x="510" y="230" className="text-xs fill-purple-700 font-semibold">特征值分解</text>

              {/* VΛVᵀ */}
              <rect x="250" y="250" width="60" height="40" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="280" y="275" textAnchor="middle" className="text-sm font-bold fill-purple-700">V</text>
              
              <rect x="330" y="250" width="60" height="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="360" y="275" textAnchor="middle" className="text-sm font-bold fill-amber-700">Λ</text>
              
              <rect x="410" y="250" width="60" height="40" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="440" y="275" textAnchor="middle" className="text-sm font-bold fill-purple-700">Vᵀ</text>

              <text x="490" y="275" textAnchor="middle" className="text-xs fill-slate-600">载荷矩阵V</text>
              
              <defs>
                <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
                </marker>
              </defs>
            </svg>

            <div className="mt-4 bg-white rounded-lg p-4 border border-green-200">
              <div className="text-sm space-y-2">
                <div><strong className="text-green-700">公式(1)：</strong><code className="font-mono text-xs bg-green-100 px-2 py-1 rounded">XᵀX = VΛVᵀ</code></div>
                <div className="text-xs text-slate-700">
                  • V: 主成分载荷，每列vⱼ为主成分方向<br/>
                  • Λ: 对角矩阵，对角元素λⱼ为特征值<br/>
                  • 因子得分：<code className="font-mono bg-slate-100 px-1 rounded">Z = XV</code>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {gramView === 'second' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200">
            <h4 className="text-lg font-bold text-orange-800 mb-4">图3：第二个格拉姆矩阵 XXᵀ 特征值分解</h4>
            
            <svg width="100%" height="320" viewBox="0 0 800 320">
              {/* XXᵀ */}
              <rect x="80" y="80" width="80" height="140" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="120" y="145" textAnchor="middle" className="text-base font-bold fill-blue-700">X</text>
              <text x="120" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <text x="185" y="155" textAnchor="middle" className="text-xl fill-slate-700">@</text>
              
              <rect x="210" y="100" width="60" height="100" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" rx="4" />
              <text x="240" y="145" textAnchor="middle" className="text-sm font-bold fill-blue-700">Xᵀ</text>
              <text x="240" y="165" textAnchor="middle" className="text-xs fill-slate-600">D × n</text>
              
              <text x="295" y="155" textAnchor="middle" className="text-2xl fill-slate-700">=</text>
              
              <rect x="330" y="80" width="140" height="140" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="400" y="145" textAnchor="middle" className="text-base font-bold fill-amber-700">XXᵀ</text>
              <text x="400" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>

              {/* 线性核解释 */}
              <rect x="500" y="100" width="250" height="100" fill="#fef2f2" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" rx="4" />
              <text x="625" y="125" textAnchor="middle" className="text-xs font-bold fill-red-700">线性核矩阵</text>
              <text x="625" y="145" textAnchor="middle" className="text-xs fill-slate-700">
                每个元素: x⁽ⁱ⁾ · x⁽ʲ⁾
              </text>
              <text x="625" y="165" textAnchor="middle" className="text-xs fill-slate-700">
                内积 = 相似度度量
              </text>
              <text x="625" y="185" textAnchor="middle" className="text-xs fill-red-600 font-semibold">
                KPCA核心思路！
              </text>

              {/* 特征值分解 */}
              <path d="M 400 230 L 400 260" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowPurple2)" />
              <text x="420" y="250" className="text-xs fill-purple-700 font-semibold">特征值分解</text>

              {/* UΛUᵀ */}
              <rect x="200" y="270" width="60" height="40" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="230" y="295" textAnchor="middle" className="text-sm font-bold fill-purple-700">U</text>
              
              <rect x="280" y="270" width="60" height="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="310" y="295" textAnchor="middle" className="text-sm font-bold fill-amber-700">Λ</text>
              
              <rect x="360" y="270" width="60" height="40" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="390" y="295" textAnchor="middle" className="text-sm font-bold fill-purple-700">Uᵀ</text>

              <text x="440" y="295" textAnchor="middle" className="text-xs fill-slate-600">左奇异向量U</text>
              
              <defs>
                <marker id="arrowPurple2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
                </marker>
              </defs>
            </svg>

            <div className="mt-4 bg-white rounded-lg p-4 border border-orange-200">
              <div className="text-sm space-y-2">
                <div><strong className="text-orange-700">公式(5)：</strong><code className="font-mono text-xs bg-orange-100 px-2 py-1 rounded">XXᵀ = UΛUᵀ</code></div>
                <div className="text-xs text-slate-700">
                  • U: 左奇异向量，每列uⱼ为单位向量<br/>
                  • Λ: 与XᵀX相同的非零特征值（λ₃~ₙ = 0）<br/>
                  • 因子得分：<code className="font-mono bg-slate-100 px-1 rounded">Z = US</code>（S为奇异值矩阵）
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
            <p className="text-sm text-red-900">
              <strong>🔑 关键洞察：</strong>
              XXᵀ是线性核矩阵，每个元素是样本间内积。KPCA将其替换为核函数K(xⁱ, xʲ)，
              从而在高维空间隐式计算内积，处理非线性结构！
            </p>
          </div>
        </motion.div>
      )}

      {gramView === 'svd' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
            <h4 className="text-lg font-bold text-purple-800 mb-4">图4：奇异值分解联系两个格拉姆矩阵</h4>
            
            <svg width="100%" height="250" viewBox="0 0 800 250">
              {/* X = USVᵀ */}
              <rect x="100" y="80" width="100" height="90" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="150" y="120" textAnchor="middle" className="text-xl font-bold fill-blue-700">X</text>
              <text x="150" y="145" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <text x="225" y="130" textAnchor="middle" className="text-2xl fill-slate-700">=</text>
              
              <rect x="260" y="80" width="90" height="90" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="305" y="120" textAnchor="middle" className="text-lg font-bold fill-purple-700">U</text>
              <text x="305" y="145" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <text x="370" y="130" textAnchor="middle" className="text-xl fill-slate-700">@</text>
              
              <rect x="400" y="90" width="80" height="70" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="440" y="120" textAnchor="middle" className="text-lg font-bold fill-amber-700">S</text>
              <text x="440" y="140" textAnchor="middle" className="text-xs fill-slate-600">D × D</text>
              
              <text x="500" y="130" textAnchor="middle" className="text-xl fill-slate-700">@</text>
              
              <rect x="530" y="90" width="80" height="70" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="570" y="120" textAnchor="middle" className="text-lg font-bold fill-amber-700">Vᵀ</text>
              <text x="570" y="140" textAnchor="middle" className="text-xs fill-slate-600">D × D</text>

              {/* 连接线和标注 */}
              <path d="M 305 50 L 305 80" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrowUp)" />
              <text x="310" y="45" className="text-xs fill-purple-700 font-semibold">来自XXᵀ</text>
              
              <path d="M 570 50 L 570 90" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrowUp2)" />
              <text x="575" y="45" className="text-xs fill-amber-700 font-semibold">来自XᵀX</text>

              {/* S对角矩阵可视化 */}
              <g transform="translate(440, 180)">
                {[0, 1, 2].map(i => (
                  <g key={i}>
                    <rect x={i * 25} y={i * 15} width="20" height="12" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
                    <text x={i * 25 + 10} y={i * 15 + 9} textAnchor="middle" className="text-xs fill-white font-bold">
                      s{i + 1}
                    </text>
                  </g>
                ))}
                <text x="40" y="60" textAnchor="middle" className="text-xs fill-slate-600">奇异值</text>
              </g>

              <defs>
                <marker id="arrowUp" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
                  <polygon points="0 10, 5 0, 10 10" fill="#8b5cf6" />
                </marker>
                <marker id="arrowUp2" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
                  <polygon points="0 10, 5 0, 10 10" fill="#f59e0b" />
                </marker>
              </defs>
            </svg>

            <div className="mt-4 grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-3 border border-purple-200">
                <div className="text-sm font-semibold text-purple-700 mb-2">XᵀX分解</div>
                <div className="text-xs text-slate-700">
                  XᵀX = VΛVᵀ<br/>
                  → 得到载荷V<br/>
                  → Λ = S²
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-2">XXᵀ分解</div>
                <div className="text-xs text-slate-700">
                  XXᵀ = UΛUᵀ<br/>
                  → 得到U<br/>
                  → 相同Λ（除0）
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-pink-200">
                <div className="text-sm font-semibold text-pink-700 mb-2">SVD联系</div>
                <div className="text-xs text-slate-700">
                  X = USVᵀ<br/>
                  → 因子得分Z = US<br/>
                  → ||zⱼ|| = sⱼ
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
            <p className="text-sm text-purple-900">
              <strong>🔗 SVD的作用：</strong>
              SVD将两个格拉姆矩阵的特征值分解统一起来。
              公式(3) Z = US 直接从U获得因子得分，无需显式计算V和投影XV。
              这为KPCA提供了直接从核矩阵获得投影结果的思路！
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PCAReview;
