# EduFlow 启动脚本
# 启动后端 API 服务并打开教案库浏览器

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  EduFlow 教案生成器启动脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查是否在正确的目录
if (-not (Test-Path "app\main.py")) {
    Write-Host "❌ 错误：请在 EduFlow 项目根目录下运行此脚本" -ForegroundColor Red
    exit 1
}

# 1. 重新构建教案库索引
Write-Host "📚 正在构建教案库索引..." -ForegroundColor Yellow
python app\agents\_build_library_index.py
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  索引构建失败，但继续启动服务..." -ForegroundColor Yellow
}
Write-Host ""

# 2. 启动 FastAPI 后端服务
Write-Host "🚀 正在启动 FastAPI 后端服务..." -ForegroundColor Green
Write-Host "   端口: 8000" -ForegroundColor Gray
Write-Host "   API 文档: http://localhost:8000/docs" -ForegroundColor Gray
Write-Host "   教案库 API: http://localhost:8000/library/" -ForegroundColor Gray
Write-Host ""

# 启动后端（后台运行）
Start-Process powershell -ArgumentList "-NoExit", "-Command", "uvicorn app.main:app --reload --port 8000"

# 等待服务启动
Write-Host "⏳ 等待服务启动..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# 3. 打开教案库浏览器
Write-Host "🌐 正在打开教案库浏览器..." -ForegroundColor Green
Start-Process "http://localhost:8000/library/"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ EduFlow 已启动！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 访问地址：" -ForegroundColor White
Write-Host "   - 教案库首页: http://localhost:8000/library/" -ForegroundColor Cyan
Write-Host "   - API 文档: http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host "   - 课程列表 API: http://localhost:8000/library/lessons" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 提示：" -ForegroundColor White
Write-Host "   - 按 Ctrl+C 停止后端服务" -ForegroundColor Gray
Write-Host "   - 修改代码后会自动重载" -ForegroundColor Gray
Write-Host ""
