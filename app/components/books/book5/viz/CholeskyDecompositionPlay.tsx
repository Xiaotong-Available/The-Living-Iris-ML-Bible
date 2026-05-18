'use client';
import { useState } from 'react';

export default function CholeskyDecompositionPlay() {
  const [viewMode, setViewMode] = useState<'decomposition' | 'generation' | 'comparison'>('decomposition');

  // Iris covariance matrix
  const Sigma = [
    [0.686, -0.042, 1.274, 0.516],
    [-0.042, 0.190, -0.330, -0.122],
    [1.274, -0.330, 3.116, 1.296],
    [0.516, -0.122, 1.296, 0.581]
  ];

  // Cholesky decomposition: L (lower triangular)
  const L = [
    [0.828, 0, 0, 0],
    [-0.051, 0.434, 0, 0],
    [1.538, -0.703, 0.989, 0],
    [0.623, -0.192, 0.662, 0.164]
  ];

  // R = L^T (upper triangular)
  const R = [
    [0.828, -0.051, 1.538, 0.623],
    [0, 0.434, -0.703, -0.192],
    [0, 0, 0.989, 0.662],
    [0, 0, 0, 0.164]
  ];

  // Verify: L @ L^T should equal Sigma
  const multiplyMatrices = (A: number[][], B: number[][]) => {
    const result: number[][] = [];
    for (let i = 0; i < A.length; i++) {
      result[i] = [];
      for (let j = 0; j < B[0].length; j++) {
        let sum = 0;
        for (let k = 0; k < A[0].length; k++) {
          sum += A[i][k] * B[k][j];
        }
        result[i][j] = sum;
      }
    }
    return result;
  };

  const verifiedSigma = multiplyMatrices(L, R);

  const renderMatrix = (matrix: number[][], label: string, color: string, highlight: string = 'none') => {
    const maxVal = Math.max(...matrix.flat().map(Math.abs));
    return (
      <div className={`bg-${color}-50 rounded-lg p-3`}>
        <div className={`text-xs font-bold text-${color}-700 mb-2 text-center`}>{label}</div>
        <div className="font-mono text-[10px]">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-[2px] justify-center">
              {row.map((val, j) => {
                const isLower = highlight === 'lower' && i >= j;
                const isUpper = highlight === 'upper' && i <= j;
                const isDiag = i === j;
                return (
                  <div 
                    key={j} 
                    className={`w-12 text-center rounded p-1 ${
                      (isLower || isUpper) && isDiag ? 'ring-2 ring-yellow-400' : ''
                    }`}
                    style={{
                      backgroundColor: val === 0 ? '#f8fafc' : 
                        (isLower || isUpper) ? 
                          `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.6 + 0.4})` :
                          `rgba(${color === 'blue' ? '59, 130, 246' : color === 'green' ? '34, 197, 94' : '168, 85, 247'}, ${Math.abs(val) / maxVal * 0.3 + 0.1})`,
                      color: Math.abs(val) > 0.5 && (isLower || isUpper || val !== 0) ? '#ffffff' : '#1e293b'
                    }}
                  >
                    {val.toFixed(3)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 my-6 shadow-sm">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">
          🔺 Cholesky分解：列向量坐标
        </h3>
        <p className="text-sm text-slate-500">Cholesky Decomposition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-bold text-slate-700 mb-3">显示内容</h4>
            <div className="space-y-2">
              <button
                onClick={() => setViewMode('decomposition')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'decomposition'
                    ? 'bg-green-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cholesky分解
              </button>
              <button
                onClick={() => setViewMode('generation')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'generation'
                    ? 'bg-blue-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                生成随机数
              </button>
              <button
                onClick={() => setViewMode('comparison')}
                className={`w-full px-3 py-2 rounded text-xs ${
                  viewMode === 'comparison'
                    ? 'bg-purple-500 text-white font-semibold' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                与EVD对比
              </button>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4">
            <div className="text-xs text-green-700 space-y-2">
              <div><strong>公式52：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                Σ = LL^T = R^T R
              </div>
              <div className="mt-2">
                • L：下三角矩阵<br/>
                • R = L^T：上三角<br/>
                • 列向量坐标
              </div>
            </div>
          </div>

          <div className="bg-blue-100 rounded-lg p-4">
            <div className="text-xs text-blue-700 space-y-2">
              <div><strong>公式54-55：</strong></div>
              <div className="font-mono bg-white rounded p-2 text-[10px]">
                X = ZR + E(X)
              </div>
              <div className="mt-2">
                从标准正态Z<br/>
                生成特定协方差X
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div className="lg:col-span-3">
          {viewMode === 'decomposition' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  Cholesky分解：Σ = LL^T = R^T R
                </div>

                <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
                  {renderMatrix(Sigma, 'Σ', 'purple', 'none')}
                  <div className="text-2xl text-slate-400">=</div>
                  {renderMatrix(L, 'L (下三角)', 'green', 'lower')}
                  <div className="text-2xl text-slate-400">@</div>
                  {renderMatrix(R, 'L^T = R (上三角)', 'blue', 'upper')}
                </div>

                <div className="bg-amber-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm text-center">验证分解结果</div>
                  <div className="flex items-center justify-center gap-2">
                    {renderMatrix(verifiedSigma, 'L @ L^T', 'green', 'none')}
                    <div className="text-xl text-green-600">≈</div>
                    {renderMatrix(Sigma, 'Σ (原始)', 'purple', 'none')}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">下三角矩阵L</div>
                    <div className="text-xs text-green-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        • 对角线及以下有值<br/>
                        • 对角线以上全为0<br/>
                        • 唯一分解（对角线元素为正）
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>几何意义：</strong><br/>
                        列向量坐标系统<br/>
                        描述椭圆的方向和尺度
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">上三角矩阵R</div>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div className="bg-white rounded p-2">
                        • R = L^T<br/>
                        • 对角线及以上有值<br/>
                        • 对角线以下全为0
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>应用：</strong><br/>
                        生成相关随机数<br/>
                        数值稳定性好
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-purple-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">Cholesky分解的特点</div>
                  <div className="text-xs text-purple-600 space-y-1">
                    <div>• 只适用于<strong>正定矩阵</strong>（所有特征值 &gt; 0）</div>
                    <div>• 分解<strong>唯一</strong>（规定对角线元素为正）</div>
                    <div>• 计算效率高，约为特征值分解的<strong>一半</strong></div>
                    <div>• 数值稳定性好</div>
                    <div>• 《矩阵力量》第12、24章有详细几何解释</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'generation' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  从标准正态分布生成具有特定协方差的随机数
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                  <div className="font-bold text-blue-700 mb-2 text-sm text-center">生成过程（公式54）</div>
                  <div className="space-y-3">
                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-blue-600 mb-1 text-xs">步骤1：生成标准正态数据Z</div>
                      <div className="text-xs text-slate-600">
                        • Z的每个随机变量服从标准正态分布N(0, 1)<br/>
                        • 各变量相互独立（IID）<br/>
                        • Z的协方差矩阵为单位矩阵I
                      </div>
                      <div className="font-mono bg-blue-50 rounded p-2 mt-2 text-[10px]">
                        Z ~ N(0, I)<br/>
                        Σ_Z = I
                      </div>
                    </div>

                    <div className="text-center text-2xl text-blue-400">↓</div>

                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-cyan-600 mb-1 text-xs">步骤2：线性变换</div>
                      <div className="text-xs text-slate-600">
                        通过Cholesky分解得到的R矩阵进行变换：
                      </div>
                      <div className="font-mono bg-cyan-50 rounded p-2 mt-2 text-center text-xs">
                        X = ZR + E(X)
                      </div>
                      <div className="text-xs text-slate-600 mt-2">
                        • ZR：线性变换引入相关性<br/>
                        • E(X)：平移到目标均值
                      </div>
                    </div>

                    <div className="text-center text-2xl text-green-400">↓</div>

                    <div className="bg-white rounded p-3">
                      <div className="font-bold text-green-600 mb-1 text-xs">步骤3：得到目标分布X</div>
                      <div className="text-xs text-slate-600">
                        X具有期望的协方差矩阵Σ：
                      </div>
                      <div className="font-mono bg-green-50 rounded p-2 mt-2 text-center text-xs">
                        Σ_X = R^T R
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4">
                  <div className="font-bold text-purple-700 mb-2 text-sm">推导X的协方差矩阵（公式55）</div>
                  <div className="font-mono text-xs space-y-1 text-purple-600">
                    <div className="bg-white rounded p-2">
                      Σ = (X - E(X))(X - E(X))^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = (ZR)(ZR)^T / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T Z^T ZR / (n-1)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T (Z^T Z / (n-1)) R
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T I R  (因为Σ_Z = I)
                    </div>
                    <div className="bg-white rounded p-2">
                      = R^T R = Σ ✓
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-amber-50 rounded-lg p-4">
                  <div className="font-bold text-amber-700 mb-2 text-sm">应用场景</div>
                  <div className="text-xs text-amber-600 space-y-1">
                    <div>• 生成满足特定相关性的<strong>模拟数据</strong></div>
                    <div>• <strong>蒙特卡洛模拟</strong>中的随机数生成</div>
                    <div>• 多元高斯分布的<strong>采样</strong></div>
                    <div>• 金融中的<strong>风险建模</strong></div>
                    <div>• 本书第15章将展开讲解</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'comparison' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-sm font-medium text-slate-700 mb-4 text-center">
                  Cholesky分解 vs 特征值分解
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                    <div className="font-bold text-green-700 mb-2 text-sm">Cholesky分解</div>
                    <div className="text-xs text-green-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2 text-center">
                        Σ = LL^T = R^T R
                      </div>
                      <div className="grid md:grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>L矩阵：</strong><br/>
                          • 下三角<br/>
                          • 非正交<br/>
                          • 对角线为正
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>R矩阵：</strong><br/>
                          • 上三角<br/>
                          • 非正交<br/>
                          • R = L^T
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>优点：</strong><br/>
                        • 计算速度快（约EVD的一半）<br/>
                        • 数值稳定<br/>
                        • 适合生成随机数<br/>
                        • 列向量坐标系统
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>限制：</strong><br/>
                        • 只适用于正定矩阵<br/>
                        • 不提供主成分方向
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4">
                    <div className="font-bold text-purple-700 mb-2 text-sm">特征值分解（EVD）</div>
                    <div className="text-xs text-purple-600 space-y-2">
                      <div className="font-mono bg-white rounded p-2 text-center">
                        Σ = VΛV^T
                      </div>
                      <div className="grid md:grid-cols-2 gap-2 mt-2">
                        <div className="bg-white rounded p-2">
                          <strong>V矩阵：</strong><br/>
                          • 正交矩阵<br/>
                          • 特征向量<br/>
                          • 旋转作用
                        </div>
                        <div className="bg-white rounded p-2">
                          <strong>Λ矩阵：</strong><br/>
                          • 对角矩阵<br/>
                          • 特征值<br/>
                          • 缩放作用
                        </div>
                      </div>
                      <div className="bg-white rounded p-2 mt-2">
                        <strong>优点：</strong><br/>
                        • 提供主成分方向<br/>
                        • 揭示数据内在结构<br/>
                        • 适用于PCA降维<br/>
                        • 几何意义清晰
                      </div>
                      <div className="bg-white rounded p-2">
                        <strong>应用：</strong><br/>
                        • 主成分分析<br/>
                        • 降维<br/>
                        • 特征提取
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4">
                    <div className="font-bold text-blue-700 mb-2 text-sm">使用建议</div>
                    <div className="text-xs text-blue-600 space-y-2">
                      <div className="bg-white rounded p-3">
                        <strong>选择Cholesky分解：</strong><br/>
                        • 需要生成相关随机数<br/>
                        • 求解线性方程组<br/>
                        • 需要快速计算<br/>
                        • 不关心主成分方向
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>选择特征值分解：</strong><br/>
                        • 需要主成分方向<br/>
                        • PCA降维<br/>
                        • 理解数据结构<br/>
                        • 特征提取
                      </div>
                      <div className="bg-white rounded p-3">
                        <strong>共同点：</strong><br/>
                        • 都能分解协方差矩阵<br/>
                        • 都要求矩阵正定<br/>
                        • 都能用于多元高斯分布
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-white rounded-lg p-4 text-sm text-slate-600">
        <strong>关键观察：</strong>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li><strong>三角分解</strong> — Σ = LL^T = R^T R，L下三角，R上三角</li>
          <li><strong>唯一分解</strong> — 对角线元素为正时，分解唯一</li>
          <li><strong>生成随机数</strong> — X = ZR + E(X)，从标准正态生成特定协方差</li>
          <li><strong>推导验证</strong> — Σ = R^T(Z^T Z/(n-1))R = R^T R</li>
          <li><strong>计算效率</strong> — 约为特征值分解的一半</li>
          <li><strong>列向量坐标</strong> — L的列向量构成坐标系统</li>
        </ul>
      </div>
    </div>
  );
}
