'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type WorkflowStep = 'centering' | 'eigendecomp' | 'complete';

const KPCAWorkflow: React.FC = () => {
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>('centering');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">⚙️</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">KPCA工作流程</h3>
            <p className="text-slate-500">核中心化与特征值分解</p>
          </div>
        </div>
      </div>

      <div className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
        <h4 className="text-lg font-bold text-indigo-800 mb-3">KPCA完整步骤</h4>
        <div className="grid md:grid-cols-5 gap-3 text-xs">
          {[
            { num: '①', title: '选择核函数', desc: '高斯/多项式/Sigmoid' },
            { num: '②', title: '构建核矩阵', desc: 'K(xⁱ, xʲ)' },
            { num: '③', title: '核中心化', desc: 'Kc = MKMᵀ' },
            { num: '④', title: '特征值分解', desc: 'Kc = WDWᵀ' },
            { num: '⑤', title: '选择主成分', desc: '前p个特征向量' }
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-lg p-3 border border-indigo-200">
              <div className="text-2xl text-center mb-2">{step.num}</div>
              <div className="font-semibold text-indigo-700 text-center mb-1">{step.title}</div>
              <div className="text-slate-600 text-center">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { id: 'centering' as WorkflowStep, name: '核中心化', desc: '图8' },
          { id: 'eigendecomp' as WorkflowStep, name: '特征值分解', desc: '图9' },
          { id: 'complete' as WorkflowStep, name: '完整流程', desc: '总结' }
        ].map((step) => (
          <button
            key={step.id}
            onClick={() => setWorkflowStep(step.id)}
            className={`px-4 py-3 rounded-lg text-left transition-all ${
              workflowStep === step.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md scale-105'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <div className="font-semibold text-sm">{step.name}</div>
            <div className="text-xs opacity-80">{step.desc}</div>
          </button>
        ))}
      </div>

      {workflowStep === 'centering' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border-2 border-cyan-200">
            <h4 className="text-lg font-bold text-cyan-800 mb-4">图8：高斯核中心化</h4>
            
            <svg width="100%" height="280" viewBox="0 0 800 280">
              {/* K矩阵 */}
              <rect x="80" y="100" width="100" height="100" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="130" y="145" textAnchor="middle" className="text-xl font-bold fill-green-700">K</text>
              <text x="130" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="130" y="185" textAnchor="middle" className="text-xs fill-green-600">高斯核矩阵</text>

              <text x="210" y="155" textAnchor="middle" className="text-2xl fill-slate-700">→</text>

              {/* 中心化矩阵M */}
              <rect x="250" y="50" width="80" height="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="290" y="75" textAnchor="middle" className="text-base font-bold fill-amber-700">M</text>
              
              <rect x="250" y="110" width="80" height="80" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="290" y="145" textAnchor="middle" className="text-base font-bold fill-green-700">K</text>
              
              <rect x="250" y="210" width="80" height="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="290" y="235" textAnchor="middle" className="text-base font-bold fill-amber-700">Mᵀ</text>

              {/* @ 符号 */}
              <text x="350" y="75" textAnchor="middle" className="text-lg fill-slate-700">@</text>
              <text x="350" y="155" textAnchor="middle" className="text-lg fill-slate-700">@</text>
              <text x="350" y="235" textAnchor="middle" className="text-lg fill-slate-700">@</text>

              <text x="390" y="155" textAnchor="middle" className="text-2xl fill-slate-700">=</text>

              {/* Kc */}
              <rect x="430" y="100" width="100" height="100" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="4" />
              <text x="480" y="145" textAnchor="middle" className="text-xl font-bold fill-indigo-700">Kc</text>
              <text x="480" y="165" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="480" y="185" textAnchor="middle" className="text-xs fill-indigo-600">中心化核矩阵</text>

              {/* 中心化矩阵公式 */}
              <rect x="570" y="80" width="190" height="140" fill="#fef9c3" stroke="#facc15" strokeWidth="1" strokeDasharray="3,3" rx="4" />
              <text x="665" y="105" textAnchor="middle" className="text-sm font-bold fill-amber-800">中心化矩阵M</text>
              <text x="665" y="130" textAnchor="middle" className="text-xs fill-slate-700">
                M = I - (1/n)·11ᵀ
              </text>
              <text x="665" y="150" textAnchor="middle" className="text-xs fill-slate-600">
                • I: n×n 单位矩阵
              </text>
              <text x="665" y="170" textAnchor="middle" className="text-xs fill-slate-600">
                • 11ᵀ: 全1矩阵
              </text>
              <text x="665" y="190" textAnchor="middle" className="text-xs fill-slate-600">
                • M对称: Mᵀ = M
              </text>
              <text x="665" y="210" textAnchor="middle" className="text-xs fill-amber-700 font-semibold">
                行列同时去均值
              </text>
            </svg>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="text-sm font-semibold text-cyan-700 mb-3">公式(6)：中心化矩阵</div>
                <div className="font-mono text-xs bg-cyan-50 p-3 rounded space-y-2">
                  <div>M = I - (1/n)·11ᵀ</div>
                  <div className="text-slate-600">
                    11ᵀ 是 n×n 矩阵，每个元素为 1/n
                  </div>
                </div>
                
                <div className="text-sm font-semibold text-cyan-700 mt-4 mb-2">公式(7-8)：中心化过程</div>
                <div className="font-mono text-xs bg-cyan-50 p-3 rounded space-y-1">
                  <div>① 列中心化: K_col = MK</div>
                  <div>② 行中心化: Kc = K_col·Mᵀ</div>
                  <div>③ 合并: Kc = MKMᵀ</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-cyan-200">
                <div className="text-sm font-semibold text-cyan-700 mb-3">公式(9)：展开形式</div>
                <div className="font-mono text-xs bg-cyan-50 p-3 rounded space-y-2">
                  <div>Kc = (I - (1/n)·11ᵀ)·K·(I - (1/n)·11ᵀ)</div>
                  <div className="mt-2 text-slate-600">展开后:</div>
                  <div>= K - (1/n)·11ᵀK - (1/n)·K11ᵀ + (1/n²)·11ᵀK11ᵀ</div>
                </div>
                
                <div className="mt-4 text-xs text-slate-700 bg-cyan-50 p-3 rounded">
                  <strong className="text-cyan-700">中心化的目的：</strong><br/>
                  确保核矩阵的每行、每列均值都为0，<br/>
                  这样才能正确进行PCA（PCA假设数据已中心化）
                </div>
              </div>
            </div>

            <div className="mt-4 bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded-r-lg">
              <p className="text-sm text-cyan-900">
                <strong>🔄 为什么需要中心化：</strong>
                PCA假设数据已经中心化（均值为0）。在核空间中，我们无法直接访问映射后的数据φ(x)，
                只能通过核矩阵K间接操作。因此需要对K进行中心化，相当于在核空间中对数据去均值。
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {workflowStep === 'eigendecomp' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-200">
            <h4 className="text-lg font-bold text-indigo-800 mb-4">图9：中心化核矩阵的特征值分解</h4>
            
            <svg width="100%" height="300" viewBox="0 0 800 300">
              {/* Kc矩阵 */}
              <rect x="100" y="100" width="120" height="120" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="4" />
              <text x="160" y="155" textAnchor="middle" className="text-xl font-bold fill-indigo-700">Kc</text>
              <text x="160" y="180" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>

              <text x="250" y="165" textAnchor="middle" className="text-2xl fill-slate-700">=</text>

              {/* W矩阵 */}
              <rect x="300" y="100" width="90" height="120" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="345" y="155" textAnchor="middle" className="text-lg font-bold fill-purple-700">W</text>
              <text x="345" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="345" y="195" textAnchor="middle" className="text-xs fill-purple-600">特征向量</text>

              <text x="415" y="165" textAnchor="middle" className="text-xl fill-slate-700">@</text>

              {/* D矩阵 */}
              <rect x="450" y="110" width="100" height="100" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="500" y="155" textAnchor="middle" className="text-lg font-bold fill-amber-700">D</text>
              <text x="500" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              <text x="500" y="195" textAnchor="middle" className="text-xs fill-amber-600">特征值</text>

              <text x="575" y="165" textAnchor="middle" className="text-xl fill-slate-700">@</text>

              {/* Wᵀ矩阵 */}
              <rect x="600" y="110" width="80" height="100" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="640" y="155" textAnchor="middle" className="text-base font-bold fill-purple-700">Wᵀ</text>
              <text x="640" y="175" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>

              {/* D对角矩阵可视化 */}
              <g transform="translate(455, 230)">
                <text x="45" y="-5" textAnchor="middle" className="text-xs fill-amber-700 font-semibold">
                  对角矩阵D
                </text>
                {[0, 1, 2, 3].map(i => (
                  <g key={i}>
                    <rect x={i * 22} y={i * 12} width="18" height="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
                    <text x={i * 22 + 9} y={i * 12 + 8} textAnchor="middle" className="text-xs fill-white font-bold">
                      d{i + 1}
                    </text>
                  </g>
                ))}
              </g>

              {/* 排序说明 */}
              <rect x="100" y="240" width="180" height="50" fill="#fef2f2" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" rx="4" />
              <text x="190" y="260" textAnchor="middle" className="text-xs font-bold fill-red-700">
                特征值降序排列
              </text>
              <text x="190" y="278" textAnchor="middle" className="text-xs fill-slate-700">
                d₁ ≥ d₂ ≥ d₃ ≥ ... ≥ dₙ
              </text>
            </svg>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-3">特征向量W</div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• W的每列wⱼ是特征向量</div>
                  <div>• 对应特征值dⱼ</div>
                  <div>• 特征向量正交: WᵀW = I</div>
                  <div className="mt-2 p-2 bg-indigo-50 rounded">
                    <strong className="text-indigo-700">关键：</strong><br/>
                    W直接作为因子得分！<br/>
                    无需额外投影XV
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-3">特征值D</div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• D对角矩阵</div>
                  <div>• 对角元素dⱼ为特征值</div>
                  <div>• 从大到小排序</div>
                  <div className="mt-2 p-2 bg-indigo-50 rounded">
                    <strong className="text-indigo-700">解释：</strong><br/>
                    dⱼ表示第j个主成分<br/>
                    解释的方差大小
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-indigo-200">
                <div className="text-sm font-semibold text-indigo-700 mb-3">选择主成分</div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>• 取前p个特征向量</div>
                  <div>• w₁, w₂, ..., wₚ</div>
                  <div>• p由累计方差解释率决定</div>
                  <div className="mt-2 p-2 bg-indigo-50 rounded">
                    <strong className="text-indigo-700">结果：</strong><br/>
                    p维因子得分矩阵<br/>
                    实现非线性降维
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
              <p className="text-sm text-indigo-900">
                <strong>💡 与普通PCA的对比：</strong>
                普通PCA对XᵀX分解得V，需Z=XV投影。KPCA对Kc分解直接得W作为因子得分，
                无需显式投影，因为核技巧已隐式完成了映射φ(x)和内积计算！
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {workflowStep === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6 border-2 border-pink-200">
            <h4 className="text-lg font-bold text-pink-800 mb-4">KPCA完整流程总结</h4>
            
            <svg width="100%" height="400" viewBox="0 0 800 400">
              {/* 原始数据X */}
              <rect x="50" y="50" width="80" height="60" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="4" />
              <text x="90" y="75" textAnchor="middle" className="text-sm font-bold fill-blue-700">X</text>
              <text x="90" y="92" textAnchor="middle" className="text-xs fill-slate-600">n × D</text>
              
              <path d="M 90 120 L 90 150" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow1)" />
              <text x="100" y="140" className="text-xs fill-green-700 font-semibold">选核函数</text>

              {/* 距离矩阵 */}
              <rect x="50" y="160" width="80" height="60" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="90" y="185" textAnchor="middle" className="text-xs font-bold fill-amber-700">||xⁱ-xʲ||²</text>
              <text x="90" y="202" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              
              <path d="M 130 190 L 180 190" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow1)" />
              <text x="155" y="180" textAnchor="middle" className="text-xs fill-green-700 font-semibold">高斯核</text>

              {/* 核矩阵K */}
              <rect x="190" y="160" width="80" height="60" fill="#dcfce7" stroke="#10b981" strokeWidth="2" rx="4" />
              <text x="230" y="185" textAnchor="middle" className="text-sm font-bold fill-green-700">K</text>
              <text x="230" y="202" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              
              <path d="M 230 230 L 230 260" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow1)" />
              <text x="240" y="250" className="text-xs fill-green-700 font-semibold">MKMᵀ</text>

              {/* 中心化Kc */}
              <rect x="190" y="270" width="80" height="60" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" rx="4" />
              <text x="230" y="295" textAnchor="middle" className="text-sm font-bold fill-indigo-700">Kc</text>
              <text x="230" y="312" textAnchor="middle" className="text-xs fill-slate-600">n × n</text>
              
              <path d="M 270 300 L 320 300" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow1)" />
              <text x="295" y="290" textAnchor="middle" className="text-xs fill-green-700 font-semibold">特征值分解</text>

              {/* W和D */}
              <rect x="330" y="250" width="70" height="50" fill="#ddd6fe" stroke="#8b5cf6" strokeWidth="2" rx="4" />
              <text x="365" y="275" textAnchor="middle" className="text-sm font-bold fill-purple-700">W</text>
              <text x="365" y="290" textAnchor="middle" className="text-xs fill-slate-600">特征向量</text>
              
              <rect x="330" y="310" width="70" height="40" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" rx="4" />
              <text x="365" y="333" textAnchor="middle" className="text-xs font-bold fill-amber-700">D</text>
              
              <path d="M 400 280 L 450 280" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow1)" />
              <text x="425" y="270" textAnchor="middle" className="text-xs fill-green-700 font-semibold">选前p个</text>

              {/* 因子得分 */}
              <rect x="460" y="260" width="90" height="60" fill="#fecaca" stroke="#ef4444" strokeWidth="2" rx="4" />
              <text x="505" y="285" textAnchor="middle" className="text-sm font-bold fill-red-700">W[:, :p]</text>
              <text x="505" y="302" textAnchor="middle" className="text-xs fill-slate-600">n × p</text>
              <text x="505" y="317" textAnchor="middle" className="text-xs fill-red-600 font-semibold">因子得分</text>

              {/* 对比框 */}
              <rect x="580" y="100" width="200" height="250" fill="#fef9c3" stroke="#facc15" strokeWidth="2" strokeDasharray="5,5" rx="4" />
              <text x="680" y="130" textAnchor="middle" className="text-sm font-bold fill-amber-800">
                vs 普通PCA
              </text>
              
              <g transform="translate(590, 150)">
                <text x="0" y="0" className="text-xs fill-slate-700 font-semibold">普通PCA:</text>
                <text x="0" y="20" className="text-xs fill-slate-600">① XᵀX → V</text>
                <text x="0" y="40" className="text-xs fill-slate-600">② Z = XV</text>
                <text x="0" y="60" className="text-xs fill-slate-600">③ 线性投影</text>
                
                <line x1="0" y1="75" x2="180" y2="75" stroke="#94a3b8" strokeWidth="1" />
                
                <text x="0" y="95" className="text-xs fill-slate-700 font-semibold">核PCA:</text>
                <text x="0" y="115" className="text-xs fill-slate-600">① Kc → W</text>
                <text x="0" y="135" className="text-xs fill-slate-600">② W直接是因子得分</text>
                <text x="0" y="155" className="text-xs fill-green-600 font-semibold">③ 非线性映射</text>
                
                <line x1="0" y1="170" x2="180" y2="170" stroke="#94a3b8" strokeWidth="1" />
                
                <text x="0" y="190" className="text-xs fill-red-600 font-bold">核技巧避免显式φ(x)</text>
              </g>

              <defs>
                <marker id="arrow1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                </marker>
              </defs>
            </svg>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-pink-200">
                <div className="text-sm font-semibold text-pink-700 mb-3">关键公式</div>
                <div className="font-mono text-xs bg-pink-50 p-3 rounded space-y-2">
                  <div>1. K(xⁱ, xʲ) = exp(-γ·||xⁱ-xʲ||²)</div>
                  <div>2. M = I - (1/n)·11ᵀ</div>
                  <div>3. Kc = MKMᵀ</div>
                  <div>4. Kc = WDWᵀ</div>
                  <div>5. 因子得分 = W[:, :p]</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-pink-200">
                <div className="text-sm font-semibold text-pink-700 mb-3">KPCA优势</div>
                <div className="text-xs text-slate-700 space-y-2">
                  <div>✅ <strong>处理非线性：</strong>通过核函数映射到高维</div>
                  <div>✅ <strong>避免维度灾难：</strong>不显式计算φ(x)</div>
                  <div>✅ <strong>灵活性：</strong>多种核函数可选</div>
                  <div>✅ <strong>直接结果：</strong>W即为投影结果</div>
                  <div className="mt-2 p-2 bg-pink-50 rounded">
                    <strong className="text-pink-700">适用场景：</strong><br/>
                    环形、球形等非线性可分数据
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
            <p className="text-sm text-purple-900">
              <strong>🎯 核心要点：</strong>
              KPCA通过核技巧K(xⁱ, xʲ) = φ(xⁱ)·φ(xʲ)，在不显式计算映射φ的情况下，
              完成高维空间的PCA。中心化核矩阵Kc的特征向量W直接作为降维后的结果，
              实现了对非线性数据的有效降维和特征提取。
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default KPCAWorkflow;
