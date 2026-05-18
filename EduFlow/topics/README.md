# 知识主题库批量生成指南

## 📚 知识主题组织

已将您提供的知识主题整理为 **17个大类，100+主题**：

### 统计学习 (Statistical Learning)
- MLE/MAP/PAC Learning
- ELBO/变分推断
- EM算法/GMM/HMM
- 最大熵/广义矩估计
- 损失函数设计

### 回归与贝叶斯方法 (Regression and Bayesian Methods)
- 线性回归/岭回归/Lasso
- 贝叶斯线性回归
- 高斯过程回归

### 序列模型与滤波 (Sequential Models and Filtering)
- 卡尔曼滤波
- 粒子滤波
- 狄利克雷过程

### MCMC与采样 (MCMC and Sampling)
- Metropolis-Hastings
- Gibbs采样/切片采样
- PageRank算法

### 树搜索与优化 (Tree Search and Optimization)
- DFS/BFS/A*/MCTS
- 模拟退火/分支定界

### 核方法与SVM (Kernel Methods and SVM)
- 核密度估计
- SVM/核函数理论

### 降维 (Dimensionality Reduction)
- SVD/PCA/CCA/PLS/NCA

### 统计检验 (Statistical Tests)
- LDA/QDA/ANOVA
- t检验/F检验/卡方检验

### 距离度量 (Distance Metrics)
- Wasserstein距离

### 数学基础 - 变换 (Math Basics - Transforms)
- 快速傅里叶变换
- 泰勒级数

### 数学基础 - 线性代数 (Math Basics - Linear Algebra)
- 理解矩阵
- 四个子空间
- 矩阵分解全景

### 数学基础 - 微积分 (Math Basics - Calculus)
- 微积分的本质
- 向量微积分/矩阵微积分
- 拉格朗日乘数法/对偶理论

### 里程碑AI - 对比学习 (Milestone AI - Contrastive Learning)
- SimCLR/MoCo/InfoNCE

### 里程碑AI - 流形学习 (Milestone AI - Manifold Learning)
- t-SNE/UMAP/ISOMAP/LLE

### 里程碑AI - 自编码器 (Milestone AI - Autoencoders)
- VAE/VQ-VAE/MAE

### 里程碑AI - 扩散模型 (Milestone AI - Diffusion Models)
- DDPM/DDIM/Stable Diffusion

### 里程碑AI - GAN (Milestone AI - GANs)
- WGAN/StyleGAN

### 里程碑AI - 图神经网络 (Milestone AI - GNN)
- GCN/GraphSage/GAT/node2vec

### 里程碑AI - NLP (Milestone AI - NLP)
- Word2vec/Transformer/BERT/GPT

### 里程碑AI - 强化学习 (Milestone AI - RL)
- DQN/DDPG/SAC

### Python工具包 (Python Packages)
- NumPy/Pandas/PyTorch
- Matplotlib/Seaborn/Plotly
- Streamlit/collections/itertools

---

## 🚀 批量生成命令

### 1. 查看所有主题

```bash
cd EduFlow
python batch_generate.py --list-categories
python batch_generate.py --list-topics
```

### 2. 预览模式（推荐先运行）

```bash
# 预览所有主题的生成计划
python batch_generate.py --all --dry-run

# 预览特定分类
python batch_generate.py --category "Statistical Learning" --dry-run
```

### 3. 生成特定主题

```bash
# 生成单个主题
python batch_generate.py --topics "最大似然估计与最大后验估计"

# 生成多个主题
python batch_generate.py --topics "变分推断与ELBO" "期望最大化算法" "高斯混合模型"
```

### 4. 生成特定分类

```bash
# 生成统计学习分类下的所有主题
python batch_generate.py --category "Statistical Learning"

# 生成数学基础分类
python batch_generate.py --category "Math Basics - Linear Algebra"

# 生成Python工具包
python batch_generate.py --category "Python - Data Science"
```

### 5. 生成所有主题（耗时较长）

```bash
# 串行生成（推荐，避免并发导致的LLM限流）
python batch_generate.py --all

# 并发生成（4个线程，加速但可能触发API限流）
python batch_generate.py --all --parallel 4
```

---

## 📁 生成结果位置

所有生成的教案保存在：

```
EduFlow/teaching_outputs/lesson_library/
├── 最大似然估计与最大后验估计/
│   ├── 01_instantiation_ir.json
│   ├── 01_instantiation.html
│   ├── 02_analogy_ir.json
│   ├── 02_analogy.html
│   ├── ...
│   └── meta.json
├── 变分推断与ELBO/
│   └── ...
└── batch_report.json  # 批量生成报告
```

---

## 🎯 推荐生成顺序

### 阶段1：核心基础（20个主题）
建议先生成这些基础主题，它们是后续主题的依赖：

```bash
# 数学基础
python batch_generate.py --category "Math Basics - Linear Algebra"
python batch_generate.py --category "Math Basics - Calculus"

# 统计学习基础
python batch_generate.py --topics \
  "最大似然估计与最大后验估计" \
  "伯努利分布与交叉熵" \
  "线性回归与正则化" \
  "损失函数设计"
```

### 阶段2：进阶方法（30个主题）
```bash
python batch_generate.py --category "Statistical Learning"
python batch_generate.py --category "MCMC and Sampling"
python batch_generate.py --category "Dimensionality Reduction"
```

### 阶段3：深度学习（30个主题）
```bash
python batch_generate.py --category "Milestone AI - NLP"
python batch_generate.py --category "Milestone AI - Diffusion Models"
python batch_generate.py --category "Milestone AI - GNN"
```

### 阶段4：实用工具（20个主题）
```bash
python batch_generate.py --category "Python - Data Science"
python batch_generate.py --category "Python - Visualization"
```

---

## ⚙️ 配置说明

### 学习者画像（learner_preset）

主题配置中的 `learner_preset` 控制难度和呈现方式：

- **`undergrad_cs`**: 本科计算机学生（大部分主题）
- **`grad_cs`**: 研究生水平（高级主题如变分推断、MCMC）
- **`phd`**: 博士水平（理论深度如对偶理论、狄利克雷过程）

### 自定义主题

编辑 `ml_knowledge_base.json`：

```json
{
  "topic": "你的主题名称",
  "topic_context": "详细的主题背景描述，包括核心概念、公式、应用场景",
  "learner_preset": "undergrad_cs",
  "keywords": ["关键词1", "关键词2"]
}
```

---

## 📊 生成报告

每次批量生成后会自动生成报告：

```bash
cat teaching_outputs/batch_report.json
```

报告包含：
- 时间戳
- 成功/失败统计
- 每个主题的详细结果
- 错误信息（如果有）

---

## 🔧 高级用法

### 仅生成IR（不编译HTML）

修改 `batch_generate.py` 中的 `run_e2e` 调用，注释掉HTML编译部分。

### 自定义算子序列

在主题配置中添加 `operators` 字段：

```json
{
  "topic": "贝叶斯推断",
  "operators": ["definition", "instantiation", "visualization", "application"]
}
```

### 并发控制

API限流时降低并发数：

```bash
python batch_generate.py --all --parallel 2
```

---

## 📝 注意事项

1. **生成时间**：每个主题约需 5-10 分钟（取决于算子数量）
2. **Token消耗**：每个主题约消耗 50k-100k tokens
3. **API限流**：使用 `--parallel 1`（串行）避免触发智谱AI限流
4. **磁盘空间**：每个主题约占用 500KB-2MB
5. **前端生成 vs 批量生成**：
   - 前端生成（`save_to_library=false`）→ 仅保存到数据库
   - 批量生成（默认）→ 保存到 `lesson_library/` 文件系统

---

## 🎉 快速开始

```bash
# 1. 查看所有分类
python batch_generate.py --list-categories

# 2. 预览特定分类的生成计划
python batch_generate.py --category "Statistical Learning" --dry-run

# 3. 实际生成
python batch_generate.py --category "Statistical Learning"

# 4. 查看生成结果
ls teaching_outputs/lesson_library/
```

祝生成顺利！🚀
