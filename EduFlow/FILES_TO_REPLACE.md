# 教案库替换 - 文件清单

## ✅ 已完成配置（无需替换）

以下文件已经正确配置，指向新的教案库 `teaching_outputs/lesson_library`：

### 1. 核心生成器
- ✅ `app/agents/_e2e_generator.py`
  - `LIBRARY_BASE` 已配置为 `teaching_outputs/lesson_library`
  - 新教案会自动保存到此目录

### 2. API 路由
- ✅ `app/routes/library.py`
  - `LIBRARY_DIR` 已配置为 `teaching_outputs/lesson_library`
  - 所有 API 端点都指向新教案库

### 3. 主应用
- ✅ `app/main.py`
  - 已集成 `library_router`
  - API 路由：`/library/*`

### 4. 索引系统
- ✅ `app/agents/_build_library_index.py`
  - `LIBRARY_DIR` 已配置为 `teaching_outputs/lesson_library`
  - 生成统一索引文件

### 5. 前端浏览器
- ✅ `teaching_outputs/lesson_library/browse.html`
  - 简化版浏览器，直接读取本地索引
  - 添加了缓存破坏机制
  
- ✅ `teaching_outputs/lesson_library/index.html`
  - 完整版浏览器，支持筛选功能
  - 优先使用 API，失败时降级到本地索引

### 6. 文档
- ✅ `teaching_outputs/lesson_library/README.md`
  - 教案库使用说明
  - API 文档

---

## 🎯 无需替换任何文件！

**重要说明：** 
- 所有核心文件已经正确配置
- 新教案生成器已经指向 `lesson_library`
- API 和前端都已经连接到新教案库
- 系统已经可以正常工作

---

## 📝 使用新教案库的方法

### 1. 生成新教案
```bash
# 使用端到端生成器（推荐）
python app/agents/_e2e_generator.py --topic "新主题" --learner undergrad_cs --output new_topic

# 使用配置文件
python app/agents/_e2e_generator.py --config topics/my_config.json
```

**输出位置：** `teaching_outputs/lesson_library/new_topic/`

### 2. 更新索引
```bash
# 生成新教案后，运行此命令更新索引
python app/agents/_build_library_index.py
```

**索引文件：** `teaching_outputs/lesson_library/library_index.json`

### 3. 启动服务
```bash
# 启动 FastAPI 后端
uvicorn app.main:app --reload --port 8000

# 启动简单 HTTP 服务器（用于访问前端）
python -m http.server 8080 --directory teaching_outputs/lesson_library
```

### 4. 访问教案库

#### 方式 1：浏览器（推荐）
- **简化版**：http://localhost:8080/browse.html
- **完整版**：http://localhost:8080/index.html

#### 方式 2：API
- **API 文档**：http://localhost:8000/docs
- **课程列表**：http://localhost:8000/library/lessons
- **统计信息**：http://localhost:8000/library/stats
- **课程详情**：http://localhost:8000/library/lessons/{lesson_id}

#### 方式 3：直接访问 HTML
- 例如：http://localhost:8080/graph_neural_networks/01_analogical_transfer.html

---

## 📊 当前教案库状态

### 课程列表（7 个课程，83 个算子）

1. **贝叶斯推断：从先验到后验** (`bayesian_inference`)
   - 17 个算子，7 个 HTML 页面

2. **图神经网络消息传递：从直觉到实现** (`graph_neural_networks`)
   - 10 个算子，10 个 HTML 页面

3. **信息论基础：熵、互信息与KL散度** (`information_theory`)
   - 17 个算子，16 个 HTML 页面

4. **从卷纸到数据降维：流形学习入门** (`manifold_learning`)
   - 11 个算子，11 个 HTML 页面

5. **从直觉到代码：MCMC采样方法深度解析** (`mcmc_sampling`)
   - 9 个算子，9 个 HTML 页面

6. **从零到一：策略梯度方法深度解析与实现** (`policy_gradient_rl`)
   - 10 个算子，10 个 HTML 页面

7. **SVD与PCA：矩阵分解的几何直觉** (`svd_pca`)
   - 9 个算子，9 个 HTML 页面

---

## 🔧 可选：测试脚本更新

以下测试脚本可以选择性更新（不影响主要功能）：

### 测试脚本（可选更新）
- `app/agents/_test_sectional.py` - 单个算子测试
- `app/agents/_retry_v2.py` - 重试失败的算子
- `app/agents/v2_e2e_test.py` - 端到端测试
- `app/agents/_regen_one.py` - 重新生成单个算子
- `app/agents/_regen_three.py` - 重新生成多个算子

**更新方法：** 将这些脚本中的 `OUTPUT_DIR` 改为指向 `lesson_library` 下的相应子目录。

---

## ✅ 验证清单

完成以下步骤，确认教案库已正确配置：

- [x] 1. 生成新教案到 `lesson_library`
- [x] 2. 运行索引生成器，更新 `library_index.json`
- [x] 3. 启动 FastAPI 后端（端口 8000）
- [x] 4. 启动 HTTP 服务器（端口 8080）
- [x] 5. 访问浏览器：http://localhost:8080/browse.html
- [x] 6. 验证所有课程都能正常显示
- [x] 7. 点击"查看"链接，确认能打开完整的 HTML 页面
- [x] 8. 测试 API：http://localhost:8000/docs

---

## 🎉 总结

**所有配置已完成，无需替换任何文件！**

新的教案库系统已经完全集成到 EduFlow 中：
- ✅ 新教案自动保存到 `lesson_library`
- ✅ 统一的索引系统
- ✅ 完整的 API 接口
- ✅ 美观的前端浏览器
- ✅ 支持继续生成和保存新教案

**下一步：** 直接使用 `_e2e_generator.py` 生成新教案即可！
