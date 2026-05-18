# 贡献指南

感谢你对鸢尾花书项目的关注！我们欢迎各种形式的贡献。

## 🤝 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议，请：

1. 在 GitHub Issues 中搜索，确保问题未被报告
2. 创建新 Issue，提供详细信息：
   - 问题描述
   - 复现步骤
   - 期望行为
   - 实际行为
   - 系统环境（OS、Node.js 版本、浏览器等）
   - 截图或错误日志（如有）

### 提交代码

1. **Fork 项目**
   ```bash
   # 在 GitHub 上点击 Fork 按钮
   ```

2. **克隆你的 Fork**
   ```bash
   git clone https://github.com/your-username/visualize-ml-book4.git
   cd visualize-ml-book4
   ```

3. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

4. **进行修改**
   - 遵循现有代码风格
   - 添加必要的注释
   - 确保代码可以正常运行

5. **提交更改**
   ```bash
   git add .
   git commit -m "feat: 添加新功能描述"
   # 或
   git commit -m "fix: 修复某个bug"
   ```

6. **推送到你的 Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **创建 Pull Request**
   - 在 GitHub 上打开你的 Fork
   - 点击 "New Pull Request"
   - 填写 PR 描述，说明你的更改

## 📝 代码规范

### TypeScript/React

- 使用 TypeScript 类型注解
- 组件使用函数式组件 + Hooks
- 遵循 React 最佳实践
- CSS 使用 Tailwind CSS

### 提交信息

遵循 Conventional Commits 规范：

- `feat:` 新功能
- `fix:` Bug 修复
- `docs:` 文档更新
- `style:` 代码格式（不影响功能）
- `refactor:` 重构
- `perf:` 性能优化
- `test:` 测试相关
- `chore:` 构建/工具相关

示例：
```
feat: 添加新的可视化组件用于展示决策树
fix: 修复移动端布局问题
docs: 更新安装指南
```

### 可视化组件开发

如果你要添加新的可视化组件：

1. 在 `app/components/` 下创建组件文件
2. 使用 Framer Motion 实现动画效果
3. 确保响应式设计
4. 添加交互说明（如有）
5. 在相应章节页面中引用

### 教学内容贡献

如果你想改进教学内容：

1. 确保内容准确性
2. 保持语言简洁易懂
3. 提供实际示例
4. 添加可视化辅助理解

## 🧪 测试

在提交 PR 前，请确保：

```bash
# 安装依赖
npm install

# 启动开发服务器，测试功能
npm run dev

# 构建生产版本，检查是否有错误
npm run build
```

## 📋 开发环境设置

1. **Node.js**: 确保使用 >= 18.0.0
2. **编辑器**: 推荐 VS Code + TypeScript 插件
3. **Git**: 配置好用户名和邮箱

## 🌟 贡献类型

我们欢迎以下类型的贡献：

- **Bug 修复**: 修复现有问题
- **新功能**: 添加新的可视化组件或功能
- **性能优化**: 提升加载速度、渲染性能
- **文档改进**: 完善 README、添加注释
- **国际化**: 添加其他语言支持
- **无障碍**: 改进可访问性
- **测试**: 添加单元测试或集成测试

## ❓ 需要帮助？

如果你在贡献过程中遇到问题：

1. 查看已有的 Issues 和 Discussions
2. 在 Issue 中提问
3. 联系维护者

## 📜 行为准则

请保持：

- 尊重所有贡献者
- 提供建设性反馈
- 接受不同观点
- 专注于对项目最有利的事情

## 🎉 致谢

所有贡献者的名字将列在项目的 CONTRIBUTORS.md 文件中（如果你希望的话）。

感谢你的贡献！
