# EduFlow 开发服务器启动脚本
# 自动清理旧进程，避免连接堆积

Write-Host "🚀 启动 EduFlow 开发服务器..." -ForegroundColor Cyan
Write-Host ""

# 检查并终止占用 8501 端口的进程
Write-Host "🔍 检查端口 8501..." -ForegroundColor Yellow
$connections = netstat -ano | Select-String ":8501.*LISTENING"

if ($connections) {
    $pid = ($connections -split '\s+')[-1]
    Write-Host "⚠️  发现旧进程 (PID: $pid)，正在终止..." -ForegroundColor Yellow
    try {
        taskkill /F /PID $pid 2>$null
        Write-Host "✅ 旧进程已终止" -ForegroundColor Green
        Start-Sleep -Seconds 2
    } catch {
        Write-Host "⚠️  无法终止进程，可能已经停止" -ForegroundColor Yellow
    }
} else {
    Write-Host "✅ 端口 8501 空闲" -ForegroundColor Green
}

Write-Host ""

# 清理 .next 缓存（可选，如果遇到问题可以取消注释）
# Write-Host "🧹 清理缓存..." -ForegroundColor Yellow
# Remove-Item -Path .next -Recurse -Force -ErrorAction SilentlyContinue
# Write-Host "✅ 缓存已清理" -ForegroundColor Green
# Write-Host ""

# 启动开发服务器
Write-Host "🎯 启动 Next.js 开发服务器..." -ForegroundColor Cyan
Write-Host "   访问地址: http://localhost:8501" -ForegroundColor Green
Write-Host "   教案列表: http://localhost:8501/eduflow/lessons" -ForegroundColor Green
Write-Host ""
Write-Host "💡 提示: 按 Ctrl+C 停止服务器" -ForegroundColor Gray
Write-Host ""

npm run dev
