# 🌸 鸢尾花书 (Visualize ML)

> **让机器学习像翻阅图画书一样简单**  
> 从 Python 编程到神经网络，7本书 × 200+ 章节 × 数百个交互式可视化，打造全新的沉浸式学习体验

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)

---

## ✨ 为什么选择鸢尾花书？

### � 不只是教材，而是**可以玩的知识世界**

传统教材：静态图表 + 抽象公式 = 😴  
鸢尾花书：**动态可视化 + 实时交互 + 即时反馈** = 🚀

**想象一下：**
- 🎨 拖动滑块，实时观察正态分布从"瘦高"变"矮胖"
- 🔢 旋转三维矩阵，从不同视角理解线性变换
- 🧠 逐步播放神经网络训练过程，看梯度如何"流动"
- 📊 操作数据点，瞬间看到均值、方差、偏度的变化

### 🎯 7本书，一站式机器学习旅程

| 书籍 | 主题 | 适合人群 | 状态 |
|------|------|----------|------|
| 📘 **编程不难** | Python零基础入门 | 完全新手 | 🚧 开发中 |
| 🎨 **可视之美** | 数据可视化的艺术与科学 | 所有人 | ✅ 36章 |
| 📐 **数学要素** | 从加减乘除到微积分 | 数学基础薄弱者 | ✅ 30章 |
| 🔢 **矩阵力量** | 线性代数的几何意义 | 机器学习入门者 | ✅ 30章 |
| 📊 **统计至简** | 概率统计可视化讲解 | 数据分析爱好者 | ✅ 25章 |
| 🌌 **降维之美** | PCA、t-SNE等降维技术 | 进阶学习者 | ✅ 27章 |
| 🧠 **神经网络** | 从感知机到深度学习 | AI研究者 | ✅ 26章 |

### 革命性的学习体验

#### 1️⃣ **交互式可视化** - 让抽象概念变得触手可及
- 🎮 **200+ 互动组件**：不是看，而是"玩"数学和算法
- ⚡ **即时反馈**：调整参数 → 看到变化 → 理解原理，闭环学习
- 🎬 **动画揭示过程**：不只展示结果，更演示"推导过程"和"算法流程"

**案例：**
- **统计实验室**：拖拽数据点，8个统计量实时更新
- **路径行走动画**：逐步演示图遍历过程，而非静态结果
- **分布变形器**：4个滑块控制均值/方差/偏度/峰度，曲线实时变形

### 真实界面截图

以下截图均来自项目本地真实运行页面，不是设计稿：

<p align="center">
  <img src="./public/images/readme/statistics-lab.png" alt="统计章节中的真实交互组件截图" width="48%" />
  <img src="./public/images/readme/distribution-morpher.png" alt="分布变形器与公式推导交互截图" width="48%" />
</p>

<p align="center">
  <img src="./public/images/readme/path-walking-demo.png" alt="图结构与路径探索交互截图" width="48%" />
  <img src="./public/images/readme/covariance-play.png" alt="鸢尾花协方差与相关性矩阵交互截图" width="48%" />
</p>

- **统计实验室**：拖拽数据点后，均值、中位数、标准差等统计量会立即变化
- **分布变形器**：通过滑块调节均值、标准差、偏度，观察分布曲线实时变形
- **路径行走动画**：用步进式动画展示图论中的 Walk / Trail / Path / Cycle 区别
- **协方差与相关性矩阵**：基于鸢尾花四个特征的关系矩阵，直观看到强相关、弱相关与变量联动结构
 
#### 2️⃣ **智能教案生成器 (EduFlow)** - AI 赋能教育创作
- 🤖 **输入知识点 → 自动生成完整教案**：5-15分钟生成结构化教学内容
- 🧠 **符合认知负荷理论**：将复杂知识拆解为小步骤，从具体案例到抽象概念，层层递进降低认知门槛
- 📚 **多种教学算子**：引入、演示、推导、总结、拓展，覆盖完整教学流程
- 🎨 **自动可视化**：为每个教学节点生成交互式 HTML 页面
- 💾 **教案库管理**：保存、分享、评分，构建知识社区

**适用场景：**
- 📖 教师备课：快速生成教学材料
- 🎓 自学者：定制个性化学习路径
- 👥 团队培训：标准化技术分享内容

### 🎁 完全免费 & 开源
- ✅ 无需注册登录，克隆即用
- ✅ 本地部署，数据隐私
- ✅ ISC 许可证，商用友好
- ✅ 持续更新，社区驱动

## 🚀 3分钟快速开始

### 最简安装（仅需 Node.js ≥ 18）

```bash
# 1. 克隆项目
git clone https://github.com/yourusername/visualize-ml-book4.git
cd visualize-ml-book4

# 2. 安装并启动
npm install
npm run dev

# 3. 打开浏览器
# 🎉 访问 http://localhost:8501 开始探索！
```

**就这么简单！** 无需配置数据库，无需注册账号，立即体验：
- ✅ 7本完整书籍内容
- ✅ 200+ 个交互式可视化
- ✅ 所有章节和示例代码

---

### 进阶功能：启用 AI 教案生成器（可选）

如果需要使用教案生成功能，参考 [完整安装指南](./QUICK_START.md#添加教案生成功能可选)

## 🎮 使用指南

### 📚 探索交互式书籍

**首页 → 选择书籍 → 进入章节 → 动手探索**

```
🌸 首页
 ├─ 📘 编程不难      → Ch01: 变量与数据类型
 ├─ 🎨 可视之美      → Ch15: 图遍历动画
 ├─ 📐 数学要素      → Ch08: 布朗运动模拟
 ├─ 🔢 矩阵力量      → Ch12: 特征值分解可视化
 ├─ 📊 统计至简      → Ch02: 统计实验室
 ├─ 🌌 降维之美      → Ch20: t-SNE 降维过程
 └─ 🧠 神经网络      → Ch10: 反向传播动画
```

**💡 学习技巧：**
- 🖱️ **别只看，多动手**：每个组件都可以交互，试试拖动、点击、调整参数
- ⏯️ **控制动画节奏**：大多数动画支持播放/暂停/调速/重置
- 🔄 **反复实验**：改变参数，观察结果，建立直觉

---

### 🤖 AI 教案生成器使用流程

**从想法到教案，只需 3 步：**

```mermaid
graph LR
    A[输入知识点] --> B[AI生成教案]
    B --> C[获得交互式教学页面]
    
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e9
```

#### 步骤 1：配置教学需求
访问 `/eduflow/generate`，填写：
- 📝 **主题**：例如"线性回归原理"
- 👥 **学情**：高中/本科/研究生，数学基础强/中/弱
- ⚙️ **设置**：节点数(3-7)、时长(30-90分钟)、风格(严谨/通俗/探究式)

#### 步骤 2：AI 生成（5-15分钟）
后台自动完成：
- 🧠 分析知识点，规划教学步骤
- 📊 为每个步骤生成可视化
- 🎨 编译成交互式 HTML 页面

#### 步骤 3：查看和分享
- 📖 在教案库浏览生成结果
- ⭐ 为教案评分
- 💬 留下学习心得

## ⚙️ 配置说明

### 仅浏览书籍模式（零配置）

如果只想浏览鸢尾花书籍和交互组件，**无需任何配置**：

```bash
npm install
npm run dev
```

### 完整功能模式（含 AI 教案生成）

#### 第一步：配置 LLM API Key

在 `EduFlow/` 目录下创建 `.env` 文件：

```bash
# === LLM API Key 配置（二选一） ===

# 方式一：智谱 AI（推荐，国内访问稳定）
# 注册地址：https://open.bigmodel.cn/
ZHIPU_API_KEY="your-zhipu-api-key"

# 方式二：OpenAI 或兼容 API
# OPENAI_API_KEY="sk-your-openai-key"

# === 模型配置（可选，有默认值） ===

# 智谱 AI 默认使用 glm-4.5，OpenAI 默认使用 gpt-4o-mini
# PLANNER_MODEL="glm-4.5"        # 教学规划模型
# HTML_MODEL="glm-4.5"           # HTML 生成模型

# === 高级配置（一般无需修改） ===

# ZHIPU_MAX_TOKENS="8192"        # 最大输出 token 数
# ENABLE_MOCK_MODE="0"           # 设为 1 可在无 API Key 时使用 mock 数据
# ENABLE_LLM_CACHE="1"           # LLM 响应缓存（加速重复请求）
# ENABLE_RATE_LIMIT="0"          # 限流开关（单用户无需开启）
```

> **💡 提示**：智谱 AI 新用户注册即赠送免费额度，足够体验教案生成功能。

#### 第二步：启动 EduFlow 后端

```bash
cd EduFlow
pip install -r requirements.txt
python app.py
# 后端将在 http://localhost:8000 启动
```

#### 第三步：配置前端连接

在项目根目录创建 `.env.local`：

```bash
# EduFlow 后端地址
EDUFLOW_SERVICE_URL="http://localhost:8000"

# 数据库（可选，不配置则教案不会持久化到数据库）
# DATABASE_URL="postgresql://user:password@localhost:5432/eduflow_db"
```

#### 第四步：重启前端

```bash
npm run dev
# 访问 http://localhost:8501/eduflow/generate 开始生成教案
```

### API Key 获取指南

| 提供商 | 注册地址 | 免费额度 | 推荐模型 |
|--------|----------|----------|----------|
| 智谱 AI | [open.bigmodel.cn](https://open.bigmodel.cn/) | 新用户赠送 | glm-4.5 |
| OpenAI | [platform.openai.com](https://platform.openai.com/) | 需付费 | gpt-4o-mini |
| 其他兼容 API | 各平台官网 | 视平台而定 | 设置 OPENAI_API_KEY 即可 |

> **🔒 安全提醒**：API Key 存放在 `.env` 文件中，该文件已被 `.gitignore` 忽略，不会被提交到代码仓库。

## 🛠️ 开发脚本

```bash
# 开发模式（端口 8501）
npm run dev

# 开发模式（端口 3000）
npm run dev:3000

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 数据库操作
npm run db:generate    # 生成 Prisma Client
npm run db:push        # 推送数据库 schema
npm run db:studio      # 打开 Prisma Studio
```

## 📁 项目结构

```
visualize-ml-book4/
├── app/                    # Next.js 应用目录
│   ├── book1-7/           # 7本书的页面和组件
│   ├── components/        # 共享的可视化组件
│   ├── eduflow/          # 教案生成器页面
│   └── api/              # API 路由
├── EduFlow/              # Python 后端服务（教案生成）
├── books/                # 书籍的静态资源
├── prisma/               # 数据库 schema
├── public/               # 静态文件
└── lib/                  # 工具函数和服务
```

## ❓ 常见问题

### Q: 启动后看不到内容？
A: 检查是否成功启动开发服务器，访问 http://localhost:8501

### Q: 教案生成失败？
A: 确保：
1. EduFlow 后端服务已启动（`http://localhost:8000`）
2. 已配置有效的 API Key（智谱 AI 或其他 LLM）
3. 网络连接正常

### Q: 数据库连接失败？
A: 如果不需要教案持久化，可以忽略数据库错误。如需使用，请确保：
1. PostgreSQL 服务已启动
2. `.env.local` 中的 `DATABASE_URL` 配置正确
3. 已运行 `npm run db:push`

### Q: 部分可视化组件显示异常？
A: 确保浏览器支持现代 JavaScript 特性，推荐使用 Chrome、Edge、Firefox 最新版本

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

本项目采用 ISC 许可证。

## 🙏 致谢

- 鸢尾花书系列原作者
- 所有开源依赖的维护者
- 社区贡献者

## 📧 联系方式

如有问题或建议，请通过 GitHub Issues 联系。
