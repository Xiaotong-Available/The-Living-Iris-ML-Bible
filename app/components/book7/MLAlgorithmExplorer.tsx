'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Algorithm {
  name: string;
  category: string;
  description: string;
  example: string;
  icon: string;
  color: string;
}

const algorithms: Algorithm[] = [
  { name: '线性回归', category: 'regression', description: '预测连续数值', example: '房价预测', icon: '📈', color: 'from-blue-500 to-cyan-500' },
  { name: '多元回归', category: 'regression', description: '多特征预测', example: '股价预测', icon: '📊', color: 'from-cyan-500 to-teal-500' },
  { name: '正则化回归', category: 'regression', description: '防止过拟合', example: '岭回归/Lasso', icon: '⚖️', color: 'from-teal-500 to-green-500' },
  { name: '贝叶斯回归', category: 'regression', description: '概率预测', example: '不确定性量化', icon: '🎲', color: 'from-green-500 to-emerald-500' },
  
  { name: 'KNN', category: 'classification', description: 'K近邻分类', example: '手写识别', icon: '🎯', color: 'from-orange-500 to-red-500' },
  { name: '朴素贝叶斯', category: 'classification', description: '概率分类', example: '垃圾邮件过滤', icon: '📧', color: 'from-red-500 to-rose-500' },
  { name: 'SVM', category: 'classification', description: '最大间隔分类', example: '人脸识别', icon: '✂️', color: 'from-rose-500 to-pink-500' },
  { name: '决策树', category: 'classification', description: '规则分类', example: '信贷审批', icon: '🌳', color: 'from-pink-500 to-fuchsia-500' },
  
  { name: 'PCA', category: 'dimension', description: '主成分分析', example: '数据压缩', icon: '🔄', color: 'from-purple-500 to-violet-500' },
  { name: '核PCA', category: 'dimension', description: '非线性降维', example: '流形学习', icon: '🌀', color: 'from-violet-500 to-indigo-500' },
  { name: 'CCA', category: 'dimension', description: '典型相关分析', example: '多视角学习', icon: '🔗', color: 'from-indigo-500 to-blue-500' },
  
  { name: 'K-Means', category: 'clustering', description: 'K均值聚类', example: '客户分群', icon: '🎨', color: 'from-yellow-500 to-amber-500' },
  { name: 'GMM', category: 'clustering', description: '高斯混合模型', example: '图像分割', icon: '🌈', color: 'from-amber-500 to-orange-500' },
  { name: '层次聚类', category: 'clustering', description: '树状聚类', example: '基因分类', icon: '🌲', color: 'from-lime-500 to-green-500' },
  { name: '谱聚类', category: 'clustering', description: '图论聚类', example: '社交网络', icon: '🔵', color: 'from-emerald-500 to-teal-500' },
];

const categories = [
  { id: 'all', name: '全部算法', icon: '🤖', color: 'bg-slate-600', count: 15 },
  { id: 'regression', name: '回归', icon: '📈', color: 'bg-blue-600', count: 4 },
  { id: 'classification', name: '分类', icon: '🎯', color: 'bg-red-600', count: 4 },
  { id: 'dimension', name: '降维', icon: '🔄', color: 'bg-purple-600', count: 3 },
  { id: 'clustering', name: '聚类', icon: '🎨', color: 'bg-yellow-600', count: 4 },
];

export default function MLAlgorithmExplorer() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<Algorithm | null>(null);

  const filteredAlgorithms = selectedCategory === 'all' 
    ? algorithms 
    : algorithms.filter(alg => alg.category === selectedCategory);

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border-2 border-blue-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white mb-1">
          🤖 机器学习算法导航
        </h3>
        <p className="text-blue-100 text-sm">
          探索四大类算法：回归、分类、降维、聚类
        </p>
      </div>

      <div className="p-6">
        {/* 分类筛选 */}
        <div className="mb-6 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedAlgorithm(null);
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedCategory === cat.id
                  ? `${cat.color} text-white shadow-lg`
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.name}
              <span className="ml-2 text-xs opacity-75">({cat.count})</span>
            </motion.button>
          ))}
        </div>

        {/* 算法网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <AnimatePresence mode="popLayout">
            {filteredAlgorithms.map((alg) => (
              <motion.div
                key={alg.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setSelectedAlgorithm(alg)}
                className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                  selectedAlgorithm?.name === alg.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className={`h-1 bg-gradient-to-r ${alg.color} rounded-full mb-3`} />
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{alg.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 mb-1">{alg.name}</h4>
                    <p className="text-sm text-slate-600 mb-2">{alg.description}</p>
                    <div className="text-xs text-slate-500">
                      💡 {alg.example}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* 详细信息 */}
        <AnimatePresence>
          {selectedAlgorithm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200"
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl">{selectedAlgorithm.icon}</span>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold text-blue-900 mb-2">
                    {selectedAlgorithm.name}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-semibold text-blue-700 mb-1">算法类别</div>
                      <div className="text-slate-700">
                        {categories.find(c => c.id === selectedAlgorithm.category)?.name}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-blue-700 mb-1">典型应用</div>
                      <div className="text-slate-700">{selectedAlgorithm.example}</div>
                    </div>
                    <div className="md:col-span-2">
                      <div className="font-semibold text-blue-700 mb-1">算法特点</div>
                      <div className="text-slate-700">{selectedAlgorithm.description}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 探索建议 */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-bold text-yellow-900 mb-1">探索建议</div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• 点击分类按钮筛选不同类型的算法</li>
                <li>• 点击算法卡片查看详细信息</li>
                <li>• 观察每类算法的共同特征和应用场景</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
