# 鸢尾花书 - 本地部署指南

> 这是一份面向中文用户的简化部署指南

## 🎯 两种使用模式

### 模式 1：仅浏览书籍（推荐新手）

✅ **无需任何配置**，只需 3 步：

```bash
# 1. 安装依赖
npm install

# 2. 启动服务
npm run dev

# 3. 打开浏览器访问
# http://localhost:8501
```

✅ 可以访问的内容：
- 7本鸢尾花书籍的完整内容：
  - 编程不难、可视之美、数学要素、矩阵力量、统计至简、降维之美、神经网络
- 数百个交互式可视化组件
- 所有章节和示例

❌ 无法使用的功能：
- 智能教案生成器
- 教案库管理

---

### 模式 2：完整功能（包含教案生成）

需要额外配置 Python 后端服务。

#### 第一步：启动前端

```bash
npm install
npm run dev
```

#### 第二步：启动 EduFlow 后端

```bash
# 新开一个终端窗口
cd EduFlow

# 安装 Python 依赖（首次需要）
pip install -r requirements.txt

# 配置 API Key
# 在 EduFlow/.env 文件中设置：
# ZHIPU_API_KEY="你的智谱API密钥"

# 启动后端服务
python app.py
```

#### 第三步：配置环境变量

在项目根目录创建 `.env.local` 文件：

```bash
EDUFLOW_SERVICE_URL="http://localhost:8000"
```

重启前端服务，现在可以使用教案生成器了！

---

## 🗄️ 数据库配置（可选）

如果需要持久化保存教案，可以配置 PostgreSQL 数据库：

```bash
# 1. 安装 PostgreSQL（如果未安装）

# 2. 在 .env.local 中配置数据库连接
DATABASE_URL="postgresql://用户名:密码@localhost:5432/eduflow_db"

# 3. 初始化数据库
npm run db:generate
npm run db:push
```

**注意**：不配置数据库也可以使用，只是教案不会持久化保存。

---

## 📱 访问地址

启动成功后，在浏览器访问：

- **首页**: http://localhost:8501
- **Book 1**: http://localhost:8501/book1
- **教案生成器**: http://localhost:8501/eduflow/generate
- **教案库**: http://localhost:8501/eduflow/library

---

## ⚠️ 常见问题

### 1. 端口被占用

如果 8501 端口已被占用，使用其他端口：

```bash
npm run dev:3000  # 使用 3000 端口
```

### 2. npm install 速度慢

使用国内镜像：

```bash
npm config set registry https://registry.npmmirror.com
npm install
```

### 3. Python 依赖安装失败

确保 Python 版本 >= 3.8：

```bash
python --version
```

如果版本过低，请升级 Python。

### 4. 教案生成一直转圈

检查：
1. EduFlow 后端是否启动（访问 http://localhost:8000 应该有响应）
2. API Key 是否配置正确
3. 网络连接是否正常

---

## 🎓 使用技巧

### 浏览书籍
- 每个章节的可视化组件都可以交互
- 尝试拖拽、调整参数，观察变化
- 没有任何使用限制

### 生成教案
- 主题：输入你想讲解的知识点，如"线性回归"
- 学情：选择学生的基础水平
- 节点数：建议 3-5 个（生成速度更快）
- 生成时间：通常 5-15 分钟

---

## 💡 最小化安装

如果只想快速体验书籍内容：

```bash
# 1. 克隆或下载项目
git clone <项目地址>

# 2. 安装并运行
cd visualize-ml-book4
npm install
npm run dev

# 3. 浏览器访问 http://localhost:8501
```

完成！无需其他任何配置。

---

## 🔧 系统要求

- **必需**: Node.js >= 18
- **可选**: Python >= 3.8（仅教案生成需要）
- **可选**: PostgreSQL >= 14（仅数据持久化需要）

---

## 📞 获取帮助

遇到问题？
1. 查看上方"常见问题"部分
2. 在 GitHub 提交 Issue
3. 检查终端的错误信息

祝使用愉快！ 🎉
