# 快速开始指南

> 5分钟快速体验鸢尾花书

## 最简安装（仅浏览书籍）

```bash
# 1. 克隆项目
git clone <项目地址>
cd visualize-ml-book4

# 2. 安装依赖
npm install

# 3. 启动服务
npm run dev

# 4. 浏览器打开 http://localhost:8501
```

**就这么简单！** 现在你可以：
- ✅ 浏览 7 本鸢尾花书籍（编程不难、可视之美、数学要素、矩阵力量、统计至简、降维之美、神经网络）
- ✅ 体验数百个交互式可视化组件
- ✅ 无需任何额外配置

---

## 添加教案生成功能（可选）

如果你想使用智能教案生成器：

### 步骤 1：获取并配置 API Key

支持两种 LLM 提供商（二选一）：

| 提供商 | 注册地址 | 免费额度 | 推荐模型 |
|--------|----------|----------|----------|
| **智谱 AI**（推荐） | [open.bigmodel.cn](https://open.bigmodel.cn/) | 新用户赠送 | glm-4.5 |
| OpenAI | [platform.openai.com](https://platform.openai.com/) | 需付费 | gpt-4o-mini |

在 `EduFlow/` 目录下创建 `.env` 文件：

```bash
# 智谱 AI（推荐）
ZHIPU_API_KEY="your-zhipu-api-key"

# 或者使用 OpenAI
# OPENAI_API_KEY="sk-your-openai-key"
```

> 💡 **提示**：智谱 AI 新用户注册即赠送免费额度，足够体验教案生成。更多配置项见 [README.md 配置说明](./README.md#%EF%B8%8F-配置说明)。

### 步骤 2：启动 EduFlow 后端

```bash
cd EduFlow
pip install -r requirements.txt
python app.py
# 后端将在 http://localhost:8000 启动
```

### 步骤 3：配置前端连接

在项目根目录创建 `.env.local` 文件：

```bash
EDUFLOW_SERVICE_URL="http://localhost:8000"
```

### 步骤 4：重启前端

```bash
npm run dev
# 访问 http://localhost:8501/eduflow/generate 开始生成教案
```

---

## 常见问题

### Q: npm install 很慢？

使用国内镜像：
```bash
npm config set registry https://registry.npmmirror.com
npm install
```

### Q: 端口被占用？

使用其他端口：
```bash
npm run dev:3000  # 使用 3000 端口
```

### Q: Python 找不到？

确保已安装 Python 3.8+：
```bash
python --version  # Windows
python3 --version # macOS/Linux
```

---

## 下一步

- 📖 阅读完整 [README.md](./README.md)
- 📱 查看 [中文部署指南](./README_CN.md)
- 🤝 参与 [贡献](./CONTRIBUTING.md)

---

## 最小系统要求

- **Node.js**: 18.0 或更高
- **浏览器**: Chrome、Firefox、Safari、Edge 最新版
- **内存**: 至少 2GB 可用

可选（教案生成）:
- **Python**: 3.8 或更高
- **网络**: 稳定的互联网连接（访问 LLM API）

---

## 技术栈

- **前端**: Next.js 16 + React 19 + TypeScript
- **样式**: Tailwind CSS + Framer Motion
- **可视化**: Plotly.js + Recharts + Chart.js
- **后端**: Python + FastAPI
- **数据库**: PostgreSQL + Prisma ORM

---

开始探索吧！ 🚀
