# EduFlow 教案库使用指南

## 📚 教案库概览

教案库位于 `teaching_outputs/lesson_library/`，所有生成的教案都会自动保存到这里，并且**索引会自动更新**。

---

## 🚀 生成新教案

### 基本用法

```bash
cd EduFlow
python app/agents/_e2e_generator.py --topic "你的主题" --output topic_name
```

### 示例

```bash
# 生成一个关于"注意力机制"的教案
python app/agents/_e2e_generator.py --topic "注意力机制" --output attention_mechanism

# 指定学习者类型
python app/agents/_e2e_generator.py --topic "卷积神经网络" --learner undergrad_cs --output cnn
```

### ✅ 自动功能

生成完成后，系统会**自动**：
1. ✅ 保存教案到 `lesson_library/topic_name/`
2. ✅ 生成 IR 文件和 HTML 文件
3. ✅ 创建 `meta.json` 元数据文件
4. ✅ **自动更新教案库索引** `library_index.json`
5. ✅ 前端页面立即显示新教案（刷新浏览器即可）

**不需要手动运行任何索引更新命令！**

---

## 🗑️ 删除教案

### 使用删除脚本（推荐）

```bash
cd EduFlow

# 列出所有教案
python app/agents/_delete_lesson.py --list

# 删除单个教案
python app/agents/_delete_lesson.py bayesian_inference

# 批量删除多个教案
python app/agents/_delete_lesson.py lesson1 lesson2 lesson3

# 跳过确认直接删除
python app/agents/_delete_lesson.py lesson_id --yes
```

### ✅ 自动功能

删除完成后，系统会**自动**：
1. ✅ 删除教案目录及所有文件
2. ✅ **自动更新教案库索引**
3. ✅ 前端页面立即反映删除（刷新浏览器即可）

### 手动删除（不推荐）

如果你手动删除了教案目录，需要手动更新索引：

```bash
python app/agents/_build_library_index.py
```

---

## 🔍 查看教案

### 方法 1：Web 界面（推荐）

1. 启动 Next.js 服务器：
   ```bash
   cd d:\visualize-ml-book4
   npm run dev
   ```

2. 访问教案列表：
   ```
   http://localhost:8501/eduflow/lessons
   ```

3. 点击教案卡片查看详情

### 方法 2：静态浏览器

直接在浏览器中打开：
```
d:\visualize-ml-book4\EduFlow\teaching_outputs\lesson_library\browse.html
```

### 方法 3：FastAPI 后端

1. 启动 EduFlow 后端：
   ```bash
   cd EduFlow
   python app/main.py
   ```

2. 访问 API：
   ```
   http://localhost:8000/library/lessons
   ```

---

## 📊 教案库结构

```
teaching_outputs/lesson_library/
├── library_index.json          # 索引文件（自动生成和更新）
├── browse.html                 # 静态浏览器页面
├── bayesian_inference/         # 教案目录
│   ├── meta.json              # 元数据
│   ├── 01_*.html              # HTML 文件
│   ├── 01_*_ir.json           # IR 文件
│   └── ...
├── graph_neural_networks/
└── ...
```

---

## 🔄 索引更新机制

### 自动更新（推荐）

索引会在以下情况**自动更新**：

1. ✅ 使用 `_e2e_generator.py` 生成新教案后
2. ✅ 使用 `_delete_lesson.py` 删除教案后

**你不需要做任何额外操作！**

### 手动更新（仅在必要时）

如果你手动修改了教案目录，可以手动更新索引：

```bash
cd EduFlow
python app/agents/_build_library_index.py
```

---

## 🎯 常见问题

### Q1: 生成新教案后前端看不到？

**A:** 刷新浏览器页面（Ctrl+R 或 F5）。索引已经自动更新，只需要刷新页面即可。

### Q2: 删除教案后前端还显示？

**A:** 
1. 如果使用了 `_delete_lesson.py` 脚本，刷新浏览器即可
2. 如果手动删除了目录，运行 `python app/agents/_build_library_index.py` 更新索引

### Q3: 如何查看所有教案？

**A:** 运行 `python app/agents/_delete_lesson.py --list`

### Q4: 索引文件在哪里？

**A:** `teaching_outputs/lesson_library/library_index.json`

### Q5: 前端页面一直转圈打不开？

**A:** 
1. 检查 Next.js 服务器是否正常启动
2. 查看浏览器控制台（F12）是否有错误
3. 尝试访问测试页面：`http://localhost:8501/test`
4. 重启服务器：停止（Ctrl+C）后重新运行 `npm run dev`

---

## 📝 最佳实践

1. ✅ **使用脚本操作教案**
   - 生成：`_e2e_generator.py`
   - 删除：`_delete_lesson.py`
   - 这样索引会自动更新

2. ✅ **避免手动操作**
   - 不要手动删除教案目录
   - 不要手动编辑 `library_index.json`

3. ✅ **定期检查索引**
   - 如果前端显示不正常，运行 `_build_library_index.py` 重建索引

4. ✅ **使用 Web 界面**
   - Web 界面提供最佳的浏览和交互体验
   - 支持查看教案详情、HTML 组件等

---

## 🔗 相关文件

- **生成器**: `app/agents/_e2e_generator.py`
- **删除脚本**: `app/agents/_delete_lesson.py`
- **索引构建器**: `app/agents/_build_library_index.py`
- **FastAPI 路由**: `app/routes/library.py`
- **Next.js API**: `app/api/lessons/list/route.ts`

---

## 📞 需要帮助？

如果遇到问题，请检查：

1. 教案库目录是否存在：`teaching_outputs/lesson_library/`
2. 索引文件是否存在：`library_index.json`
3. Next.js 服务器是否正常运行
4. 浏览器控制台是否有错误信息

---

**最后更新**: 2026-02-23
