# 教案库迁移清单

## 目标
将 EduFlow 教案生成器的输出路径统一到 `teaching_outputs/lesson_library`，确保新旧教案都在同一个库中管理。

## 已完成的工作

### 1. 教案库索引系统 ✅
- `app/agents/_build_library_index.py` - 索引生成脚本
- `teaching_outputs/lesson_library/library_index.json` - 统一索引文件

### 2. API 路由 ✅
- `app/routes/library.py` - 教案库 API
- `app/main.py` - 已集成 library_router

### 3. 前端浏览器 ✅
- `teaching_outputs/lesson_library/browse.html` - 简化版浏览器
- `teaching_outputs/lesson_library/index.html` - 完整版浏览器（支持筛选）

### 4. 端到端生成器 ✅
- `app/agents/_e2e_generator.py` - 已配置 LIBRARY_BASE 指向 lesson_library

## 需要修改的文件

### 核心配置文件
1. ✅ `app/agents/_e2e_generator.py` - 已正确配置
2. ⏳ `app/config.py` - 添加教案库路径配置
3. ⏳ `app/routes/library.py` - 确认路径配置

### 测试和工具脚本（可选）
- `app/agents/_test_sectional.py` - 测试脚本
- `app/agents/_retry_v2.py` - 重试脚本
- `app/agents/v2_e2e_test.py` - 端到端测试

## 新教案生成流程

### 使用端到端生成器
```bash
# 生成新教案（自动保存到 lesson_library）
python app/agents/_e2e_generator.py --topic "新主题" --learner undergrad_cs --output new_topic_name

# 使用配置文件
python app/agents/_e2e_generator.py --config topics/my_topic.json
```

### 更新索引
```bash
# 生成新教案后，更新索引
python app/agents/_build_library_index.py
```

### 访问教案库
- 浏览器：http://localhost:8080/browse.html
- API：http://localhost:8000/library/

## 文件路径说明

### 教案库根目录
```
teaching_outputs/lesson_library/
├── library_index.json          # 统一索引
├── browse.html                 # 简化版浏览器
├── index.html                  # 完整版浏览器
├── README.md                   # 使用说明
├── bayesian_inference/         # 课程1
├── graph_neural_networks/      # 课程2
├── information_theory/         # 课程3
├── manifold_learning/          # 课程4
├── mcmc_sampling/              # 课程5
├── policy_gradient_rl/         # 课程6
└── svd_pca/                    # 课程7
```

### 每个课程目录结构
```
course_name/
├── meta.json                   # 课程元数据
├── 01_operator_name.html       # 算子HTML
├── 01_operator_name_ir.json    # 算子IR
├── 02_operator_name.html
├── 02_operator_name_ir.json
└── ...
```

## 注意事项

1. **新教案自动保存到 lesson_library**
   - 使用 `_e2e_generator.py` 生成的教案会自动保存到 `lesson_library` 目录
   - 通过 `--output` 参数指定子目录名称

2. **生成后需要更新索引**
   - 运行 `_build_library_index.py` 重新生成索引
   - 浏览器会自动加载最新索引（带时间戳参数）

3. **API 访问**
   - FastAPI 后端提供完整的 RESTful API
   - 支持按专业、难度筛选课程
   - 支持访问 HTML 和 IR 文件

4. **前端浏览**
   - `browse.html` - 简单可靠，直接读取本地索引
   - `index.html` - 功能完整，支持筛选和统计

## 迁移完成标志

✅ 所有新教案生成到 `lesson_library`
✅ 索引系统正常工作
✅ API 路由正确配置
✅ 前端浏览器正常显示
✅ 支持继续生成和保存新教案
