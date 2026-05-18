# 部署指南

本文档介绍如何将鸢尾花书项目部署到不同的环境。

## 本地开发部署

参考 [QUICK_START.md](./QUICK_START.md)

---

## 生产环境部署

### 选项 1: Vercel 部署（推荐）

Vercel 是 Next.js 的官方托管平台，部署非常简单。

#### 步骤：

1. **Fork 项目到你的 GitHub**

2. **登录 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录

3. **导入项目**
   - 点击 "New Project"
   - 选择你 Fork 的仓库
   - 点击 "Import"

4. **配置环境变量**
   在 Vercel 项目设置中添加：
   ```
   DATABASE_URL=你的PostgreSQL连接字符串
   EDUFLOW_SERVICE_URL=你的后端服务地址
   ```

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成

6. **访问**
   - Vercel 会自动分配一个域名
   - 也可以绑定自定义域名

**注意**：
- 免费版有使用限制
- EduFlow 后端需要单独部署

---

### 选项 2: Docker 部署

#### 前端 Dockerfile

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 8501
CMD ["node", "server.js"]
```

#### docker-compose.yml

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "8501:8501"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/eduflow
      - EDUFLOW_SERVICE_URL=http://eduflow:8000
    depends_on:
      - db
      - eduflow
  
  db:
    image: postgres:14
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
      - POSTGRES_DB=eduflow
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  eduflow:
    build: ./EduFlow
    ports:
      - "8000:8000"
    environment:
      - ZHIPU_API_KEY=${ZHIPU_API_KEY}

volumes:
  postgres_data:
```

#### 运行

```bash
docker-compose up -d
```

---

### 选项 3: 传统服务器部署

#### 1. 准备服务器

- Ubuntu 20.04+ 或 CentOS 7+
- 至少 2GB 内存
- Node.js 18+
- PostgreSQL 14+
- Nginx（可选，用于反向代理）

#### 2. 安装依赖

```bash
# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# 安装 PM2（进程管理器）
sudo npm install -g pm2
```

#### 3. 克隆项目

```bash
git clone <你的仓库地址>
cd visualize-ml-book4
```

#### 4. 配置环境变量

```bash
cp .env.example .env.local
# 编辑 .env.local，填入生产环境配置
```

#### 5. 构建项目

```bash
npm install
npm run build
```

#### 6. 启动服务

```bash
# 使用 PM2 启动
pm2 start npm --name "visualize-ml" -- start
pm2 save
pm2 startup
```

#### 7. 配置 Nginx（可选）

创建 `/etc/nginx/sites-available/visualize-ml`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8501;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/visualize-ml /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## EduFlow 后端部署

### 使用 Gunicorn + Supervisor

#### 1. 安装依赖

```bash
cd EduFlow
pip install -r requirements.txt
pip install gunicorn
```

#### 2. 创建 Supervisor 配置

`/etc/supervisor/conf.d/eduflow.conf`:

```ini
[program:eduflow]
directory=/path/to/visualize-ml-book4/EduFlow
command=/usr/bin/gunicorn -w 4 -b 0.0.0.0:8000 app:app
user=www-data
autostart=true
autorestart=true
stderr_logfile=/var/log/eduflow.err.log
stdout_logfile=/var/log/eduflow.out.log
environment=ZHIPU_API_KEY="your-api-key"
```

#### 3. 启动服务

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start eduflow
```

---

## 数据库迁移

### 初始化数据库

```bash
npm run db:generate
npm run db:push
```

### 备份数据库

```bash
pg_dump -U user -d eduflow_db > backup.sql
```

### 恢复数据库

```bash
psql -U user -d eduflow_db < backup.sql
```

---

## 监控和日志

### 查看 PM2 日志

```bash
pm2 logs visualize-ml
```

### 查看 Nginx 日志

```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### 性能监控

```bash
pm2 monit
```

---

## 常见问题

### 1. 构建失败

检查 Node.js 版本：
```bash
node --version  # 应该 >= 18
```

### 2. 数据库连接失败

检查 PostgreSQL 服务状态：
```bash
sudo systemctl status postgresql
```

### 3. 端口被占用

更改端口或停止占用进程：
```bash
# 查找占用进程
lsof -i :8501

# 停止进程
kill -9 <PID>
```

---

## 性能优化建议

1. **启用 Gzip 压缩**（Nginx）
2. **使用 CDN** 加速静态资源
3. **配置缓存策略**
4. **数据库索引优化**
5. **使用 Redis** 缓存热点数据（可选）

---

## 安全建议

1. **使用 HTTPS**（Let's Encrypt）
2. **设置防火墙规则**
3. **定期更新依赖**
4. **备份数据库**
5. **限制 API 访问频率**

---

需要帮助？查看 [FAQ](./README.md#常见问题) 或提交 [Issue](https://github.com/yourusername/visualize-ml-book4/issues)
