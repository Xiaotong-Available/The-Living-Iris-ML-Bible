'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RidgeConstraintView() {
  const [constraintC, setConstraintC] = useState(0.5);
  const [viewMode, setViewMode] = useState<'single' | 'sequence' | 'mountain'>('single');
  const [rotationX, setRotationX] = useState(60);
  const [rotationZ, setRotationZ] = useState(30);

  // 3D投影函数
  const project3D = (x: number, y: number, z: number) => {
    const angleX = (rotationX * Math.PI) / 180;
    const angleZ = (rotationZ * Math.PI) / 180;

    const y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
    const z1 = y * Math.sin(angleX) + z * Math.cos(angleX);

    const x2 = x * Math.cos(angleZ) - y1 * Math.sin(angleZ);
    const y2 = x * Math.sin(angleZ) + y1 * Math.cos(angleZ);

    return { x: x2, y: y2 };
  };

  // 生成山岭3D网格
  const generateRidgeMountain = () => {
    const meshLines: React.ReactElement[] = [];
    const range = 3;
    const step = 0.2;
    let pathIndex = 0;

    // αI矩阵的"山岭"形状：对角线上有尖峰
    const mountainFunc = (i: number, j: number, alpha: number = 1) => {
      if (Math.abs(i - j) < 0.1) {
        return alpha; // 对角线上的山岭
      }
      return 0; // 非对角线为0
    };

    // 横向网格线
    for (let j = -range; j <= range; j += step) {
      const points: { x: number; y: number }[] = [];
      for (let i = -range; i <= range; i += step) {
        const z = mountainFunc(i, j, constraintC * 2);
        const projected = project3D(i * 60, j * 60, z * 80);
        points.push(projected);
      }
      const pathD = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      meshLines.push(
        <path
          key={`h-${pathIndex++}`}
          d={pathD}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1"
          opacity="0.6"
        />
      );
    }

    // 纵向网格线
    for (let i = -range; i <= range; i += step) {
      const points: { x: number; y: number }[] = [];
      for (let j = -range; j <= range; j += step) {
        const z = mountainFunc(i, j, constraintC * 2);
        const projected = project3D(i * 60, j * 60, z * 80);
        points.push(projected);
      }
      const pathD = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      meshLines.push(
        <path
          key={`v-${pathIndex++}`}
          d={pathD}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1"
          opacity="0.6"
        />
      );
    }

    return meshLines;
  };

  return (
    <div className="space-y-6">
      {/* 视图模式选择 */}
      <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
        <div className="grid grid-cols-3 gap-3">
          {[
            { mode: 'single' as const, label: '图11: 约束角度', icon: '🎯' },
            { mode: 'sequence' as const, label: '图12: c值序列', icon: '📊' },
            { mode: 'mountain' as const, label: '图13: αI山岭', icon: '⛰️' }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`p-3 rounded-lg border-2 transition-all ${
                viewMode === item.mode
                  ? 'bg-gradient-to-br from-blue-100 to-sky-100 border-blue-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className={`text-sm font-semibold ${viewMode === item.mode ? 'text-blue-900' : 'text-gray-700'}`}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* c参数控制 */}
      {(viewMode === 'single' || viewMode === 'mountain') && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl p-4 border-2 border-blue-200"
        >
          <label className="text-sm font-semibold text-blue-900 mb-2 block">
            约束参数 c = {constraintC.toFixed(2)} (圆半径 = √c = {Math.sqrt(constraintC).toFixed(2)})
          </label>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.05"
            value={constraintC}
            onChange={(e) => setConstraintC(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-blue-700 mt-1">
            <span>小约束圆</span>
            <span>大约束圆</span>
          </div>
        </motion.div>
      )}

      {/* 主可视化区域 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 border-2 border-slate-300"
        >
          {/* 图11: 约束角度看岭回归 */}
          {viewMode === 'single' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图11. 约束角度看岭回归</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="600" height="600" viewBox="0 0 600 600">
                  {/* 坐标轴 */}
                  <line x1="50" y1="550" x2="550" y2="550" stroke="#64748b" strokeWidth="2" />
                  <line x1="50" y1="50" x2="50" y2="550" stroke="#64748b" strokeWidth="2" />
                  <text x="530" y="570" fontSize="16" fill="#64748b" fontWeight="bold">b₁</text>
                  <text x="30" y="70" fontSize="16" fill="#64748b" fontWeight="bold">b₂</text>
                  
                  {/* 原点标记 */}
                  <circle cx="50" cy="550" r="4" fill="#3b82f6" />
                  <text x="60" y="565" fontSize="13" fill="#3b82f6" fontWeight="bold">(0,0)</text>

                  {/* L2约束圆 */}
                  <motion.circle
                    cx="50"
                    cy="550"
                    r={Math.sqrt(constraintC) * 150}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    opacity="0.7"
                    initial={{ r: 0 }}
                    animate={{ r: Math.sqrt(constraintC) * 150 }}
                    transition={{ duration: 0.5 }}
                  />
                  <text
                    x={50 + Math.sqrt(constraintC) * 150 * 0.7}
                    y={550 - Math.sqrt(constraintC) * 150 * 0.7}
                    fontSize="14"
                    fill="#10b981"
                    fontWeight="bold"
                  >
                    ||b||² ≤ c
                  </text>
                  <text
                    x={50 + Math.sqrt(constraintC) * 150 + 10}
                    y="555"
                    fontSize="13"
                    fill="#10b981"
                  >
                    r = √c
                  </text>

                  {/* OLS椭圆等高线 */}
                  {[2, 3, 4, 5, 6].map(level => (
                    <ellipse
                      key={level}
                      cx="300"
                      cy="250"
                      rx={40 + level * 25}
                      ry={30 + level * 18}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                      opacity={0.5}
                      transform="rotate(-30, 300, 250)"
                    />
                  ))}
                  
                  {/* OLS解 */}
                  <circle cx="300" cy="250" r="5" fill="#ef4444" />
                  <text x="310" y="245" fontSize="14" fill="#ef4444" fontWeight="bold">OLS解</text>

                  {/* 岭回归解（相切点） */}
                  <motion.circle
                    cx={50 + Math.sqrt(constraintC) * 150 * 0.85}
                    cy={550 - Math.sqrt(constraintC) * 150 * 0.53}
                    r="6"
                    fill="#f59e0b"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.5, 1] }}
                    transition={{ duration: 0.6 }}
                  />
                  <text
                    x={50 + Math.sqrt(constraintC) * 150 * 0.85 + 10}
                    y={550 - Math.sqrt(constraintC) * 150 * 0.53 - 10}
                    fontSize="14"
                    fill="#f59e0b"
                    fontWeight="bold"
                  >
                    岭解
                  </text>

                  {/* 切线（虚线） */}
                  <line
                    x1={50 + Math.sqrt(constraintC) * 150 * 0.85 - 80}
                    y1={550 - Math.sqrt(constraintC) * 150 * 0.53 + 50}
                    x2={50 + Math.sqrt(constraintC) * 150 * 0.85 + 80}
                    y2={550 - Math.sqrt(constraintC) * 150 * 0.53 - 50}
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.6"
                  />

                  {/* 径向箭头 */}
                  <defs>
                    <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
                    </marker>
                  </defs>
                  <line
                    x1="50"
                    y1="550"
                    x2={50 + Math.sqrt(constraintC) * 150 * 0.85}
                    y2={550 - Math.sqrt(constraintC) * 150 * 0.53}
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    markerEnd="url(#arrowhead2)"
                  />
                </svg>

                <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="text-sm text-blue-900 space-y-2">
                    <div>
                      <strong>约束优化形式：</strong>
                      <div className="bg-white p-2 rounded mt-1 font-mono text-xs">
                        argmin ||y - Xb||²<br />
                        subject to: ||b||² - c ≤ 0
                      </div>
                    </div>
                    <div>
                      <strong>几何解释：</strong>
                      <br />
                      • <span className="text-green-600">绿色圆</span>：L2约束区域 ||b||² ≤ c（半径√c）
                      <br />
                      • <span className="text-red-600">红色椭圆</span>：OLS损失函数等高线
                      <br />
                      • <span className="text-orange-600">橙色点</span>：岭回归解 = 约束圆与最小等高线椭圆的相切点
                      <br />
                      • c越小，约束圆越小，岭解越接近原点（系数收缩更强）
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 图12: c值变化序列 */}
          {viewMode === 'sequence' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图12. c取不同值时，岭回归优化解位置变化</h4>
              
              <div className="grid grid-cols-2 gap-4">
                {[0.3, 0.6, 1.0, 1.5].map((cVal, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-lg p-4 border-2 border-slate-200"
                  >
                    <div className="text-sm font-bold text-center mb-2 text-slate-700">
                      c = {cVal.toFixed(1)} (半径 √c = {Math.sqrt(cVal).toFixed(2)})
                    </div>
                    <svg width="280" height="280" viewBox="0 0 280 280">
                      {/* 坐标轴 */}
                      <line x1="20" y1="260" x2="260" y2="260" stroke="#94a3b8" strokeWidth="1.5" />
                      <line x1="20" y1="20" x2="20" y2="260" stroke="#94a3b8" strokeWidth="1.5" />
                      
                      {/* 约束圆 */}
                      <circle
                        cx="20"
                        cy="260"
                        r={Math.sqrt(cVal) * 100}
                        fill="#10b981"
                        opacity="0.1"
                      />
                      <circle
                        cx="20"
                        cy="260"
                        r={Math.sqrt(cVal) * 100}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.5"
                      />

                      {/* OLS椭圆 */}
                      {[2, 3, 4].map(level => (
                        <ellipse
                          key={level}
                          cx="140"
                          cy="130"
                          rx={25 + level * 18}
                          ry={18 + level * 13}
                          fill="none"
                          stroke="#ef4444"
                          strokeWidth="1.5"
                          opacity={0.5}
                          transform="rotate(-30, 140, 130)"
                        />
                      ))}

                      {/* OLS解 */}
                      <circle cx="140" cy="130" r="3" fill="#ef4444" />

                      {/* 岭解 */}
                      <circle
                        cx={20 + Math.sqrt(cVal) * 100 * 0.85}
                        cy={260 - Math.sqrt(cVal) * 100 * 0.53}
                        r="4"
                        fill="#f59e0b"
                      />

                      {/* 径向指示 */}
                      <line
                        x1="20"
                        y1="260"
                        x2={20 + Math.sqrt(cVal) * 100 * 0.85}
                        y2={260 - Math.sqrt(cVal) * 100 * 0.53}
                        stroke="#f59e0b"
                        strokeWidth="2"
                        opacity="0.6"
                      />
                    </svg>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>观察趋势：</strong>
                  c增大 → 约束圆半径√c增大 → 岭解远离原点 → 接近OLS解
                  <br />
                  <strong>极限情况：</strong>
                  c → ∞ 时，岭解 → OLS解（无约束）；c → 0 时，岭解 → 原点（完全收缩）
                </div>
              </div>
            </div>
          )}

          {/* 图13: αI山岭3D可视化 */}
          {viewMode === 'mountain' && (
            <div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">图13. αI对角矩阵引入岭"山岭"</h4>
              
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <svg width="700" height="500" viewBox="-250 -280 500 500">
                  {/* 山岭3D网格 */}
                  <g>
                    {generateRidgeMountain()}
                  </g>

                  {/* 坐标轴 */}
                  <g>
                    {(() => {
                      const origin = project3D(0, 0, 0);
                      const xAxis = project3D(200, 0, 0);
                      const yAxis = project3D(0, 200, 0);
                      const zAxis = project3D(0, 0, 150);
                      return (
                        <>
                          <line x1={origin.x} y1={origin.y} x2={xAxis.x} y2={xAxis.y} stroke="#94a3b8" strokeWidth="2" />
                          <line x1={origin.x} y1={origin.y} x2={yAxis.x} y2={yAxis.y} stroke="#94a3b8" strokeWidth="2" />
                          <line x1={origin.x} y1={origin.y} x2={zAxis.x} y2={zAxis.y} stroke="#94a3b8" strokeWidth="2" />
                          <text x={xAxis.x + 15} y={xAxis.y + 5} fontSize="16" fill="#64748b" fontWeight="bold">i (行)</text>
                          <text x={yAxis.x + 15} y={yAxis.y + 5} fontSize="16" fill="#64748b" fontWeight="bold">j (列)</text>
                          <text x={zAxis.x + 10} y={zAxis.y - 10} fontSize="16" fill="#64748b" fontWeight="bold">α</text>
                        </>
                      );
                    })()}
                  </g>

                  {/* 对角线标注 */}
                  {(() => {
                    const diag1 = project3D(-180, -180, 0);
                    const diag2 = project3D(180, 180, 0);
                    return (
                      <line
                        x1={diag1.x}
                        y1={diag1.y}
                        x2={diag2.x}
                        y2={diag2.y}
                        stroke="#ef4444"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    );
                  })()}
                </svg>

                <div className="mt-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <div className="text-sm text-purple-900 space-y-2">
                    <div>
                      <strong>矩阵形式：</strong>
                      <div className="bg-white p-3 rounded mt-1 font-mono text-xs">
                        αI = α × 单位矩阵 = 
                        <div className="ml-4 mt-1">
                          ⎡ α  0  0  ... 0 ⎤<br />
                          ⎢ 0  α  0  ... 0 ⎥<br />
                          ⎢ 0  0  α  ... 0 ⎥<br />
                          ⎣ 0  0  0  ... α ⎦
                        </div>
                      </div>
                    </div>
                    <div>
                      <strong>几何意义：</strong>
                      <br />
                      • 对角线上：值为α（形成"山岭"）
                      <br />
                      • 非对角线：值为0（形成"山谷"）
                      <br />
                      • 这种结构使得 b^T(αI)b = α||b||²，实现L2惩罚
                    </div>
                    <div>
                      <strong>岭回归解析解：</strong>
                      <div className="bg-white p-2 rounded mt-1 font-mono text-xs">
                        b = (X^T X + αI)^(-1) X^T y
                      </div>
                      相比OLS的 b = (X^T X)^(-1) X^T y，在X^T X上加入αI使矩阵更稳定（可逆性）
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 底部总结 */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border-2 border-indigo-300">
        <h4 className="text-lg font-bold text-indigo-900 mb-3">🎯 约束优化视角的关键洞察</h4>
        
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-3 border border-blue-200">
            <div className="font-semibold text-blue-900 mb-1">📐 几何解释</div>
            <div className="text-blue-800">
              • 岭回归 = 在L2球约束下最小化OLS损失
              <br />
              • 解在约束圆与等高线椭圆的相切点
              <br />
              • c ↔ α：约束半径√c与惩罚系数α等价
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-3 border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">🔢 代数解释</div>
            <div className="text-purple-800">
              • αI矩阵在对角线上形成"山岭"
              <br />
              • X^T X + αI改善条件数，避免奇异
              <br />
              • α为0时αI消失，对角线无山岭
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
